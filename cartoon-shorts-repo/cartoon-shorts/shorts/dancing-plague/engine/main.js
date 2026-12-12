import * as THREE from './lib/three.module.js';
import * as T from './toon.js';
import * as P from './paint.js';
import { SHOTS, TOTAL, shotAt, camAt, dofAt, LIGHTS, lightFor, actorsAt, worldAt, fxAt } from './story.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.08, 1500);
const rx = (a) => a * Math.PI / 180;

// ---------- materials ----------
const grad = (() => { const d = new Uint8Array([90, 90, 90, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (opts) => new THREE.MeshToonMaterial({ gradientMap: grad, ...opts });
const texM = (c, rx_ = 1, ry_ = 1, color = '#ffffff') => toon({ map: P.tex(c, rx_, ry_), color });
const M = {
  plank: texM(P.planks(1), 1, 6), beam: texM(P.beam(2), 1, 2), beamDark: texM(P.beam(3, [28, 36, 30]), 1, 2),
  rot: texM(P.rotten(4), 1, 1), rotB: texM(P.rotten(14), 1, 1),
  stone: texM(P.stone(4), 1, 1), stoneMoss: texM(P.mossy(P.stone(4), 5, 1.2), 1, 1),
  grass: texM(P.grass(6), 40, 40), dirt: texM(P.dirt(7), 6, 30), plaster: texM(P.plaster(8), 1, 1), plaster2: texM(P.plaster(18, 28), 1, 1),
  roof: texM(P.roof(9), 2, 2), marble: texM(P.marble(10), 1, 1), marbleTop: toon({ color: '#ece2cf' }),
  trunk: toon({ color: '#6a4a32' }), cypress: toon({ color: '#3f6b36' }), pine: toon({ color: '#5c8a3c' }), bush: toon({ color: '#6c9a42' }),
  hill: toon({ color: '#7aa64c' }), hillFar: toon({ color: '#86ad60' }), mount: toon({ color: '#8fa7b8' }), snow: toon({ color: '#f4f6fa' }),
  iron: toon({ color: '#5c5a57' }), bronze: toon({ color: '#b08a4a' }), wood: toon({ color: '#7a5434' }), door: toon({ color: '#5a3a24' }),
  window: toon({ color: '#2b2430' }), red: toon({ color: '#b8282b' }),
};
M.banner = new THREE.MeshToonMaterial({ gradientMap: grad, map: P.tex(P.banner()), alphaTest: 0.5, side: THREE.DoubleSide });
// helmet
const helmetIn = P.tex(P.helmetInside()); helmetIn.wrapS = helmetIn.wrapT = THREE.ClampToEdgeWrapping;
M.helmIn = new THREE.MeshToonMaterial({ gradientMap: grad, map: helmetIn, side: THREE.BackSide });
M.helmOut = toon({ color: '#8f8a7e' });

// ---------- ink / normal-depth contract ----------
const NOINK = 'noink'; // userData flag: never outlined (cards, fx, water handled specially)
const ndMat = new THREE.ShaderMaterial({
  vertexShader: `varying vec3 vN; varying float vD; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; gl_FragColor = vec4(n*.5+.5, vD); }`,
  side: THREE.DoubleSide,
});
const cardNd = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } },
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv=uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<.5) discard; gl_FragColor=vec4(0.,0.,0.,vD); }`,
  side: THREE.DoubleSide,
});
const waterNd = new THREE.ShaderMaterial({
  vertexShader: `varying float vD; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
  fragmentShader: `varying float vD; void main(){ gl_FragColor=vec4(.5,1.,.5,vD); }`,
});

// ---------- helpers ----------
const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene, opts = {}) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = opts.cast ?? true; m.receiveShadow = true; parent.add(m); return m;
};
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const uvScale = (geo, su, sv) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return geo; };
/** box with world-scaled UVs per face (texel density 1 tile per `t` metres) */
const tbox = (w, h, d, t = 2) => {
  const g = box(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / t, uv.getY(i) * dims[f][1] / t); }
  return g;
};

// ---------- sky ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3() }, sunCol: { value: new THREE.Color() }, sunSize: { value: 0 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sunDir, sunCol; uniform float sunSize; varying vec3 vP;
    void main(){ float h = clamp(vP.y,0.,1.); vec3 c = mix(hor, top, pow(h, .55)); if(vP.y<0.) c = hor;
      float s = dot(normalize(vP), normalize(sunDir)); c += sunCol * (smoothstep(1.-sunSize, 1.-sunSize*.6, s) + .35*pow(max(s,0.), 24.)*step(.001,sunSize));
      gl_FragColor = vec4(c,1.); }`,
}));
sky.userData.sky = true; scene.add(sky);

// ---------- lights ----------
const hemi = new THREE.HemisphereLight('#ffffff', '#ffffff', 1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2;
scene.add(sun); scene.add(sun.target);
scene.fog = new THREE.Fog('#ffffff', 40, 600);

// ---------- world: Strasbourg, July 1518 ----------
const DECK = 0;
const world = new THREE.Group(); scene.add(world);
const waterU = { t: { value: 0 }, deep: { value: new THREE.Color() }, shal: { value: new THREE.Color() }, glint: { value: new THREE.Color() } }; // unused here; keeps applyLight() unchanged
Object.assign(M, {
  cobbleG: texM(P.cobble(22), 22, 24), grassG: texM(P.grass(6), 60, 60),
  timberA: texM(P.timber(21, 42), 1, 1), timberB: texM(P.timber(23, 30), 1, 1), timberC: texM(P.timber(25, 52), 1, 1),
  sand: texM(P.stone(31, 14, 24, 63, 120, 64), 1, 1), sandDark: toon({ color: '#b98a78' }),
  rose: toon({ map: P.tex(P.rose()) }), portal: toon({ color: '#5a4a52' }), glass: toon({ color: '#6d86a6' }), cloth: toon({ color: '#e8dcc0' }), red2: toon({ color: '#a8363a' }), ox: toon({ color: '#8b5a3a' }), oxDark: toon({ color: '#5b3a24' }),
  flame: new THREE.MeshBasicMaterial({ color: '#ffd36a' }), horn: toon({ color: '#efe6cf' }), roofB: texM(P.roof(19), 2, 2),
});
const rt = P.rng(5);
const cyl = (r, h, n = 12) => new THREE.CylinderGeometry(r, r, h, n);
const slab = (cx, cz, w, d, mat, y = 0.0, rep = null) => { const m = add(new THREE.PlaneGeometry(w, d), mat, cx, y, cz, world, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
// ground: grass everywhere, cobbles in the town, dirt road east to the shrine
slab(0, 0, 1400, 1400, M.grassG, -0.06); slab(0, 0, 88, 96, M.cobbleG, 0.0);
{ const r = slab(60, 2.5, 80, 7, M.dirt, 0.025); r.material = texM(P.dirt(7), 16, 1); }
// houses: left row faces +x, right row faces -x, back row faces -z
const house = (x, z, ry, w, d, floors, mat, rh, hue) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
  let y = 0;
  for (let i = 0; i < floors; i++) { const fh = i ? 2.8 : 3.4, grow = i ? 0.8 : 0; add(tbox(w + grow, fh, d + grow, 4), mat, 0, y + fh / 2, 0, g); y += fh;
    const n = Math.max(2, Math.round(w / 3)); for (let k = 0; k < n; k++) { const wx = -w / 2 + (k + 0.5) * w / n; add(box(1.2, 1.5, 0.1), M.beamDark, wx, y - fh / 2 + 0.2, (d + grow) / 2 + 0.03, g, { cast: false }); add(box(0.95, 1.25, 0.12), M.glass, wx, y - fh / 2 + 0.2, (d + grow) / 2 + 0.08, g, { cast: false }); add(box(1.2, 0.14, 0.2), M.beamDark, wx, y - fh / 2 - 0.45, (d + grow) / 2 + 0.1, g, { cast: false }); } }
  const rf = add(new THREE.ConeGeometry(w * 0.74, rh, 4), M.roofB, 0, y + rh / 2, 0, g); rf.rotation.y = Math.PI / 4; rf.scale.z = (d + 1.6) / (w + 1.6) * 1.0; rf.scale.x = 1.12;
  return g;
};
const mats = [M.timberA, M.timberB, M.timberC];
for (let i = 0; i < 6; i++) { const z = 24 - i * 10; house(-24, z, Math.PI / 2, 8.5, 8, 2 + (i % 2), mats[i % 3], 5 + (i % 3)); if (i !== 2) house(24, z, -Math.PI / 2, 8.5, 8, 2 + ((i + 1) % 2), mats[(i + 1) % 3], 5 + ((i + 1) % 3)); }
for (let i = 0; i < 6; i++) house(-30 + i * 11, 46, Math.PI, 9, 8, 3, mats[i % 3], 6);
const hd = add(box(1.5, 2.4, 0.2), M.door, -19.9, 1.2, 0, world); // Frau Troffea's door
// the cathedral
const cath = new THREE.Group(); cath.position.set(0, 0, -46); world.add(cath);
add(tbox(40, 26, 26, 2.2), M.sand, 0, 13, 0, cath);
for (const sx of [-1, 1]) { add(tbox(12, sx < 0 ? 46 : 32, 12, 2.2), M.sand, sx * 12.5, sx < 0 ? 23 : 16, 11, cath); add(box(1.4, 6, 0.3), M.window, sx * 12.5, 14, 17.15, cath, { cast: false }); add(box(1.4, 6, 0.3), M.window, sx * 12.5, 26, 17.15, cath, { cast: false }); }
add(new THREE.ConeGeometry(5.8, 34, 8), M.sand, -12.5, 63, 11, cath); add(tbox(11, 3, 11, 2.2), M.sandDark, -12.5, 47.5, 11, cath);
add(box(8, 10, 0.6), M.portal, 0, 5, 13.2, cath, { cast: false });
{ const rw = new THREE.Mesh(new THREE.CircleGeometry(4.6, 32), M.rose); rw.position.set(0, 19, 13.15); cath.add(rw); rw.userData.nd = ndMat; }
for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) add(box(1.2, 14 - i * 3, 1.6), M.sandDark, sx * (4.6 + i * 3.4), 7 - i * 1.5, 14.4, cath);
// well, market stalls
{ const w = new THREE.Group(); w.position.set(-9, 0, -6); world.add(w); add(cyl(1.3, 1.1, 14), M.stone, 0, 0.55, 0, w); add(cyl(0.9, 0.05, 14), M.window, 0, 1.1, 0, w, { cast: false });
  for (const sx of [-1, 1]) add(box(0.2, 2.6, 0.2), M.wood, sx * 1.2, 1.9, 0, w); add(box(3, 0.2, 1.6), M.roofB, 0, 3.3, 0, w); }
const stall = (x, z, ry, col) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
  add(box(3.2, 1, 1.2), M.wood, 0, 0.5, 0, g); for (const sx of [-1, 1]) add(box(0.14, 2.6, 0.14), M.beam, sx * 1.6, 1.3, -0.5, g); add(box(3.6, 0.1, 1.8), col, 0, 2.7, -0.2, g).rotation.x = 0.18; return g; };
stall(12, -16, -0.4, M.red2); stall(-14, -20, 0.5, M.cloth); stall(15, 6, -1.6, M.cloth);
// the stage the council builds (grows with W.stage)
const stage = new THREE.Group(); stage.position.set(0, 0, -14); world.add(stage);
const stDeck = add(tbox(10, 1, 5.5, 2), M.plank, 0, 0.5, 0, stage), stPosts = [], stRoof = add(tbox(11.4, 0.2, 6.6, 3), M.red2, 0, 8, 0, stage, { cast: false });
for (const sx of [-1, 1]) for (const sz of [-1, 1]) stPosts.push(add(cyl(0.22, 4.5, 8), M.beam, sx * 4.7, 2.7, sz * 2.5, stage));
const stBanner = add(box(10, 0.9, 0.1), M.red, 0, 4.4, 2.8, stage, { cast: false }), stSteps = [0, 1, 2].map((i) => add(tbox(3, 0.33, 0.6, 2), M.plank, 0, 0.17 + i * 0.33 - 0.5 + 0.17, 3.2 - i * 0.55, stage));
// wagons with oxen (move along +x on the road)
const wagons = [];
const makeWagon = () => { const g = new THREE.Group(); world.add(g);
  add(tbox(3.8, 0.3, 1.8, 2), M.plank, 0, 0.95, 0, g); for (const sz of [-1, 1]) add(box(3.8, 0.45, 0.1), M.wood, 0, 1.3, sz * 0.9, g);
  g.userData.wheels = [-1.2, 1.2].flatMap((wx) => [-1, 1].map((sz) => { const w = add(cyl(0.55, 0.14, 14), M.wood, wx, 0.55, sz * 1.0, g); w.rotation.x = Math.PI / 2; return w; }));
  const ox = new THREE.Group(); ox.position.set(3.9, 0, 0); g.add(ox);
  add(box(2, 1.1, 0.95), M.ox, 0, 1.2, 0, ox); add(box(0.7, 0.7, 0.65), M.ox, 1.25, 1.35, 0, ox); for (const sz of [-1, 1]) { const h = add(new THREE.ConeGeometry(0.1, 0.5, 6), M.horn, 1.35, 1.9, sz * 0.38, ox); h.rotation.x = sz * 0.6; }
  for (const lx of [-0.7, 0.7]) for (const sz of [-1, 1]) add(box(0.24, 0.8, 0.24), M.oxDark, lx, 0.4, sz * 0.3, ox);
  add(box(2.2, 0.1, 0.1), M.beam, -1.3, 1.0, 0, ox);
  wagons.push(g); return g; };
makeWagon(); makeWagon();
// the shrine of Saint Vitus on its hill (east, the end of the road)
{ const hill = add(new THREE.SphereGeometry(34, 24, 12), M.hill, 118, -6, -6, world, { cast: false }); hill.scale.y = 0.34;
  const ch = new THREE.Group(); ch.position.set(118, 5.4, 2.5); world.add(ch);
  add(tbox(7, 5.2, 9, 2.2), M.sand, 0, 2.6, 0, ch); const cr = add(new THREE.ConeGeometry(6.3, 4.4, 4), M.roofB, 0, 7.4, 0, ch); cr.rotation.y = Math.PI / 4; cr.scale.z = 1.25;
  add(box(0.3, 2.2, 0.3), M.bronze, 0, 10.8, 0, ch); add(box(1.4, 0.3, 0.3), M.bronze, 0, 11.2, 0, ch); add(box(0.2, 3.2, 1.8), M.window, -3.55, 1.7, 0, ch, { cast: false });
  for (let i = 0; i < 3; i++) add(tbox(2.6, 0.3, 3, 2), M.stone, -4.4 - i * 0.7, 0.15 + (2 - i) * 0.0, 0, ch).position.y = 0.15 + (2 - i) * 0.3 - 0.0; }
// the scholars' study, far off to the side so it never shows in the square
const study = new THREE.Group(); study.position.set(300, 0, 0); world.add(study);
add(box(18, 0.2, 12), M.plank, 0, -0.1, 0, study, { cast: false }); add(tbox(18, 6, 0.5, 4), M.plaster2, 0, 3, -6, study); for (const sx of [-1, 1]) add(tbox(0.5, 6, 12, 4), M.plaster2, sx * 9, 3, 0, study);
for (let r_ = 0; r_ < 3; r_++) { add(box(8, 0.12, 0.8), M.wood, -4, 1.3 + r_ * 1.5, -5.5, study); for (let k = 0; k < 14; k++) add(box(0.34, 0.9 + rt() * 0.3, 0.55), toon({ color: ['#8a3a3a', '#3a5a8a', '#6a8a3a', '#a8823c', '#5a3a6a'][k % 5] }), -7.4 + k * 0.56, 1.8 + r_ * 1.5, -5.5, study); }
add(tbox(4, 0.14, 1.8, 2), M.wood, 0, 1.0, -1.5, study); for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(box(0.18, 1.0, 0.18), M.beam, sx * 1.8, 0.5, -1.5 + sz * 0.7, study);
for (const cx of [-1.2, 1.4]) { add(cyl(0.09, 0.5, 8), M.cloth, cx, 1.32, -1.5, study); add(new THREE.ConeGeometry(0.07, 0.2, 6), M.flame, cx, 1.67, -1.5, study, { cast: false }); }
add(box(1.4, 3.2, 0.1), M.window, 5.5, 3, -5.7, study, { cast: false });
// trees, hills, mountains (far)
for (let i = 0; i < 30; i++) { const a = rt() * 6.283, d = 70 + rt() * 40; if (Math.abs(Math.sin(a)) < 0.3 && Math.cos(a) > 0) continue; const x = Math.cos(a) * d, z = Math.sin(a) * d; add(new THREE.ConeGeometry(2.2, 7, 7), M.pine, x, 3.5, z, world); }
for (let i = 0; i < 16; i++) { const a = rt() * Math.PI * 2, d = 200 + rt() * 200; const h = add(new THREE.SphereGeometry(40 + rt() * 40, 20, 10), i % 2 ? M.hill : M.hillFar, Math.cos(a) * d, -12, Math.sin(a) * d, world, { cast: false }); h.scale.y = 0.5 + rt() * 0.3; }
for (let i = 0; i < 14; i++) { const a = rt() * Math.PI * 2, d = 560 + rt() * 200, hh = 120 + rt() * 120, r_ = 110 + rt() * 70; const g = new THREE.Group(); g.position.set(Math.cos(a) * d, -5, Math.sin(a) * d); world.add(g); add(new THREE.ConeGeometry(r_, hh, 7), M.mount, 0, hh / 2, 0, g, { cast: false }); }

// clouds: painted billboards far away (no fog, no ink)
const clouds = [];
{ const r = P.rng(90);
  for (let i = 0; i < 14; i++) {
    const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
    pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, i + 1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
    const a = r() * Math.PI * 2, d = 650 + r() * 250; m.position.set(Math.cos(a) * d, 120 + r() * 160, Math.sin(a) * d); m.scale.setScalar(160 + r() * 140);
    m.userData.ndSkip = true; m.renderOrder = -1; scene.add(m); clouds.push(m);
  } }

// ---------- cards ----------
const CW = 1200, CH = 2000, CM = 2.25; // canvas px, card height in metres (design 600x1000 -> 2.25 m)
const cardGeo = new THREE.PlaneGeometry(CM * 0.6, CM); cardGeo.translate(0, CM / 2 - CM * 0.025, 0);
const blobTex = P.tex(P.radial('20,14,30', 0.6));
class Card {
  constructor(scale = 1) {
    [this.c, this.g] = (() => { const c = document.createElement('canvas'); c.width = CW; c.height = CH; return [c, c.getContext('2d')]; })();
    this.t = new THREE.CanvasTexture(this.c); this.t.colorSpace = THREE.SRGBColorSpace; this.t.anisotropy = 4;
    this.mat = new THREE.MeshBasicMaterial({ map: this.t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, fog: true });
    this.mesh = new THREE.Mesh(cardGeo, this.mat); this.mesh.userData.nd = cardNd(this.t); this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.t, alphaTest: 0.5 });
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, fog: true }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.userData.ndSkip = true; this.blob.renderOrder = 1;
    scene.add(this.mesh); scene.add(this.blob); this.key = ''; this.mesh.visible = this.blob.visible = false;
  }
  draw(key, fn) {
    if (key === this.key) return; this.key = key;
    const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CW, CH); g.setTransform(CW / 600, 0, 0, CH / 1000, 0, 0);
    const p = new T.Pen(g); fn(p); this.t.needsUpdate = true;
  }
}
const cards = []; const getCard = (i) => cards[i] || (cards[i] = new Card());

// ---------- render targets & post ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtNd = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const rtInk = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsGeo = new THREE.PlaneGeometry(2, 2);
const fs = (mat) => { const s = new THREE.Scene(); s.add(new THREE.Mesh(fsGeo, mat)); return s; };
const inkU = { col: { value: rtColor.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, px: { value: 1.6 }, fogCol: { value: new THREE.Color() },
  sat: { value: 1.08 }, lift: { value: new THREE.Color(0, 0, 0) }, gain: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.22 }, flash: { value: 0 } };
const inkScene = fs(new THREE.ShaderMaterial({ uniforms: inkU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D col, nd; uniform vec2 res; uniform float px, sat, vig, flash; uniform vec3 fogCol, lift, gain; varying vec2 vUv;
  float edgeAt(vec2 uv, float r){
    vec4 c = texture2D(nd, uv); if (dot(c.rgb,c.rgb) < .01) return 0.; float d = c.a; vec3 n = c.rgb*2.-1.;
    float e = 0.; float rr = r * clamp(7./d, .62, 1.25);
    for (int i=0;i<16;i++){ float a = float(i)*.785398 + (i>7 ? .39 : 0.); float k = i>7 ? .5 : 1.;
      vec2 o = vec2(cos(a), sin(a))*rr*k/res; vec4 s = texture2D(nd, uv+o);
      float ds = s.a; bool card = dot(s.rgb,s.rgb) < .01;
      if (card && ds > 0.) continue;            // character cards: never outlined by the world ink
      if (card) ds = 1e4;                        // sky
      vec3 ns = s.rgb*2.-1.;
      e = max(e, smoothstep(.006, .02, (ds - d)/d));                           // depth jump, near side only
      if (!card && abs(ds-d)/d < .06) e = max(e, smoothstep(.88, .72, dot(n, ns)) * .9); // crease
    }
    return e * (1. - smoothstep(140., 520., d)*.8);
  }
  void main(){
    vec3 c = texture2D(col, vUv).rgb;
    float e = edgeAt(vUv, px);
    c = mix(c, vec3(.012,.01,.014), e);
    if (flash < -0.5) c = vec3(e);
    float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
    c = c*gain + lift;
    vec2 q = vUv-.5; c *= 1. - vig*dot(q*vec2(1.,.75), q*vec2(1.,.75))*2.2;
    c = mix(c, vec3(1.), flash);
    gl_FragColor = vec4(c,1.); }` }));
const dofU = { src: { value: rtInk.texture }, nd: { value: rtNd.texture }, res: { value: new THREE.Vector2(W, H) }, focus: { value: 5 }, cinf: { value: 0 }, near: { value: 1 } };
const dofScene = fs(new THREE.ShaderMaterial({ uniforms: dofU, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader: `uniform sampler2D src, nd; uniform vec2 res; uniform float focus, cinf, near; varying vec2 vUv;
  float coc(vec2 uv){ float d = texture2D(nd, uv).a; if (d <= 0.) d = 2000.; float k = 1. - focus/d; return k > 0. ? cinf*k : min(-k*cinf*near, cinf*1.4); }
  void main(){
    float c0 = coc(vUv);
    if (cinf < .5 || c0 < .6) { gl_FragColor = linearToOutputTexel(vec4(texture2D(src, vUv).rgb, 1.)); return; }
    vec3 acc = vec3(0.); float wsum = 0.;
    for (int i=0;i<48;i++){ float fi = float(i); float r = sqrt((fi+.5)/48.); float a = fi*2.39996;
      vec2 o = vec2(cos(a), sin(a))*r*c0/res; float cs = coc(vUv+o);
      float w = smoothstep(r*c0-1.5, r*c0+.5, cs + .5);
      acc += texture2D(src, vUv+o).rgb*w; wsum += w; }
    gl_FragColor = linearToOutputTexel(vec4(acc/max(wsum,1e-3), 1.)); }` }));
// final copy with sRGB handled by the renderer output (we render to screen with linear->sRGB in the shader chunk)
dofScene.children[0].material.toneMapped = false;

// ---------- per-frame state ----------
const tmpV = new THREE.Vector3();
function applyLight(L, f) {
  hemi.color.set(L.sky); hemi.groundColor.set(L.ground); hemi.intensity = L.hemi;
  sun.color.set(L.sun); sun.intensity = L.sunI;
  scene.fog.color.set(L.fog); scene.fog.near = L.fogNear; scene.fog.far = L.fogFar;
  skyU.top.value.set(L.skyTop); skyU.hor.value.set(L.skyHor); skyU.sunCol.value.set(L.sunDisc || '#000'); skyU.sunSize.value = L.sunSize || 0;
  inkU.sat.value = L.sat; inkU.gain.value.set(L.gain || '#ffffff'); inkU.lift.value.set(L.lift || '#000000');
  waterU.deep.value.set(L.waterDeep); waterU.shal.value.set(L.waterShal); waterU.glint.value.set(L.glint);
}
function placeSun(L, focus) {
  // sun direction from azimuth/elevation in world space
  const az = rx(L.az), el = rx(L.el); tmpV.set(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
  skyU.sunDir.value.copy(tmpV);
  sun.position.copy(focus).addScaledVector(tmpV, 80); sun.target.position.copy(focus);
  const ext = L.shadowExt || 30, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix();
}

function worldState(S, f) {
  // stage rises while the council builds it (S.stage 0..1)
  const k = S.stage, on = k > 0.001; stage.visible = on;
  if (on) {
    const t1 = clamp01(k * 2.2), t2 = clamp01(k * 2.2 - 0.5), t3 = clamp01(k * 2.2 - 1.1);
    stDeck.scale.y = Math.max(0.02, t1); stDeck.position.y = 0.5 * Math.max(0.02, t1);
    stPosts.forEach((p, i) => { const tt = clamp01(t2 * 1.4 - i * 0.12); p.scale.y = Math.max(0.01, tt); p.position.y = 1.0 + 2.2 * tt; p.visible = t1 > 0.9; });
    stRoof.position.y = 8 - 3.2 * t3 * t3 * (3 - 2 * t3) + (t3 > 0.98 ? 0 : 0); stRoof.visible = t3 > 0.001; stBanner.visible = t3 > 0.9; stSteps.forEach((s) => { s.visible = t1 > 0.95; });
  }
  // wagons roll east; wheels turn; the ox bobs
  (S.wagons || []).forEach((wx, i) => { const g = wagons[i]; if (!g) return; g.visible = wx !== null; if (wx === null) return; g.position.set(wx, Math.abs(Math.sin(f * 0.35 + i)) * 0.02, 4 - i * 3.4); g.userData.wheels.forEach((w) => { w.rotation.y = -wx * 1.1; }); });
  wagons.forEach((g, i) => { if (!(S.wagons && S.wagons[i] !== null && S.wagons[i] !== undefined)) g.visible = false; });
  waterU.t.value = f / 30;
}
const clamp01 = (x) => Math.max(0, Math.min(1, x));

function drawActors(list, cam) {
  cards.forEach((c) => { c.mesh.visible = c.blob.visible = false; });
  list.forEach((a, i) => {
    const c = getCard(i);
    c.draw(a.key, a.draw);
    c.mesh.visible = true; c.mesh.position.set(a.x, a.y, a.z);
    const s = a.s || 1; c.mesh.scale.set(s * (a.flip ? -1 : 1), s, s);
    c.mesh.rotation.set(0, Math.atan2(cam.position.x - a.x, cam.position.z - a.z) + (a.yaw || 0), a.roll || 0);
    c.mat.color.set(a.tint || '#ffffff'); c.mat.opacity = a.alpha ?? 1;
    c.mesh.castShadow = a.shadow !== false;
    c.mesh.renderOrder = a.order || 2;
    if (a.blob !== false && a.y < DECK + 0.5) { c.blob.visible = true; c.blob.position.set(a.x, (a.ground ?? DECK) + 0.02, a.z); c.blob.scale.set(0.95 * s, 0.6 * s, 1); }
  });
}

const swapForNd = (on) => {
  scene.traverse((o) => {
    if (!o.isMesh) return;
    if (on) {
      o.userData.mat0 = o.material;
      if (o.userData.ndSkip) { o.userData.vis0 = o.visible; o.visible = false; return; }
      if (o === sky || o.userData.sky) { o.userData.vis0 = o.visible; o.visible = false; return; }
      o.material = o.userData.nd || ndMat;
    } else {
      o.material = o.userData.mat0; if (o.userData.vis0 !== undefined) { o.visible = o.userData.vis0; delete o.userData.vis0; }
    }
  });
};

window.renderFrame = (f) => {
  const S = shotAt(f), L = lightFor(S, f), C = camAt(f);
  applyLight(L, f);
  camera.position.set(...C.pos); camera.up.set(0, 1, 0); camera.lookAt(...C.look); camera.rotateZ(rx(C.roll || 0));
  camera.fov = C.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const W_ = worldAt(f); worldState(W_, f);
  placeSun(L, new THREE.Vector3(...(C.shadowAt || C.look)));
  drawActors([...actorsAt(f, T), ...fxAt(f, T)], camera);
  sky.position.copy(camera.position);
  for (const c of clouds) c.quaternion.copy(camera.quaternion);
  // pass A: colour
  renderer.setRenderTarget(rtColor); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, camera);
  // pass B: normal + depth
  const fog = scene.fog; scene.fog = null; const sm = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false; renderer.shadowMap.autoUpdate = false;
  swapForNd(true); renderer.setRenderTarget(rtNd); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, camera); swapForNd(false);
  scene.fog = fog; renderer.shadowMap.enabled = sm; renderer.shadowMap.autoUpdate = true;
  if (window.DEBUG_ND) { const dm = new THREE.MeshBasicMaterial({ map: rtNd.texture }); const ds = fs(dm); renderer.setRenderTarget(null); renderer.render(ds, fsCam); return true; }
  // ink + grade
  const D = dofAt(f);
  inkU.px.value = 2.5; inkU.flash.value = window.DEBUG_E ? -1 : (C.flash || 0); inkU.vig.value = L.vig ?? 0.22;
  renderer.setRenderTarget(rtInk); renderer.render(inkScene, fsCam);
  // lens
  dofU.focus.value = D.focus; dofU.cinf.value = D.cinf; dofU.near.value = D.near ?? 1;
  renderer.setRenderTarget(null); renderer.render(dofScene, fsCam);
  return true;
};
window.TOTAL = TOTAL;
window.ready = true;
