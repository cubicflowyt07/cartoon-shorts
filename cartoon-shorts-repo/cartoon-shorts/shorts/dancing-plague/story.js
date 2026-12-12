// Shot plan for "The Town That Couldn't Stop Dancing" - timed to voice (66.88 s, 30 fps, 2006 frames).
// Phrase times (s) come from work_tight/phrases.json (timing.py). Edit shots here, never the engine, when timing changes.
export const FPS = 30, TOTAL = 2006, DECK = 0;
export const SHOTS = [
  { id: 'hook', a: 0, b: 95, light: 'hot', d: 'hook' },          // In fifteen eighteen, a town danced for days and couldn't stop.
  { id: 'july', a: 96, b: 180, light: 'hot', d: 0 },             // It's July in Strasbourg, and the heat is brutal.
  { id: 'famine', a: 181, b: 271, light: 'dull', d: 7 },         // Three years of famine ...
  { id: 'steps', a: 272, b: 338, light: 'hot', d: 6 },           // A woman named Frau Troffea steps into the street
  { id: 'start', a: 339, b: 398, light: 'hot', d: 9 },           // and starts to dance.
  { id: 'nomusic', a: 399, b: 449, light: 'hot', d: 0 },         // No music. No party.
  { id: 'justdance', a: 450, b: 485, light: 'hot', d: 11 },      // She just dances.
  { id: 'husband', a: 486, b: 531, light: 'hot', d: 8 },         // Her husband begs her to stop.
  { id: 'cant', a: 532, b: 554, light: 'hot', d: 12 },           // She can't.
  { id: 'collapse', a: 555, b: 640, light: 'hot', d: 5 },        // She dances until she collapses, then gets up and does it again,
  { id: 'feet', a: 641, b: 692, light: 'hot', d: 10 },           // on swollen, bloody feet.
  { id: 'week', a: 693, b: 772, light: 'hot', d: 0 },            // Within a week, about three dozen neighbors have joined her.
  { id: 'august', a: 773, b: 870, light: 'hot', d: 0 },          // By August, historians count anywhere from fifty to four hundred.
  { id: 'dfall', a: 871, b: 905, light: 'dull', d: 4 },          // Dancers collapse.
  { id: 'died', a: 906, b: 941, light: 'dusk', d: 7 },           // Some may have died.
  { id: 'priests', a: 942, b: 1015, light: 'dull', d: 6 },       // The priests blame an angry saint named Vitus.
  { id: 'council', a: 1016, b: 1079, light: 'day', d: 5 },       // But the council listens to the doctors instead.
  { id: 'hotblood', a: 1080, b: 1131, light: 'day', d: 9 },      // The doctors blame hot blood.
  { id: 'cure', a: 1132, b: 1170, light: 'day', d: 12 },         // So what's the cure?
  { id: 'sweat', a: 1171, b: 1245, light: 'day', d: 8 },         // You see, they decide the dancers just need to sweat it out.
  { id: 'stage', a: 1246, b: 1292, light: 'day', d: 0 },         // So the council builds a stage.
  { id: 'music', a: 1293, b: 1332, light: 'day', d: 9 },         // They hire musicians.
  { id: 'pros', a: 1333, b: 1420, light: 'day', d: 'pros' },     // They even hire professional dancers to keep everyone moving.
  { id: 'gather', a: 1421, b: 1448, light: 'day', d: 0 },        // Crowds gather.
  { id: 'more', a: 1449, b: 1483, light: 'day', d: 0 },          // More people join in.
  { id: 'worst', a: 1484, b: 1537, light: 'day', d: 10 },        // It's the worst cure imaginable.
  { id: 'ban', a: 1538, b: 1612, light: 'day', d: 6 },           // Finally, the council bans the music and the dancing.
  { id: 'wagons', a: 1613, b: 1700, light: 'day', d: 3 },        // The dancers are loaded onto wagons and sent to a saint's shrine,
  { id: 'shoes', a: 1701, b: 1754, light: 'golden', d: 7 },      // where priests give them red shoes.
  { id: 'sept', a: 1755, b: 1811, light: 'golden', d: 3 },       // By September, the dancing stops.
  { id: 'hist', a: 1812, b: 1895, light: 'study', d: 7 },        // Historians still argue about why it ever started.
  { id: 'one', a: 1896, b: 1946, light: 'study', d: 11 },        // But most agree on one thing.
  { id: 'floor', a: 1947, b: 2005, light: 'day', d: 8 },      // The cure for dancing was a dance floor.
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;

// ---------- lights ----------
const base = { fogNear: 60, fogFar: 900, waterDeep: '#2c6c8c', waterShal: '#5aaec4', glint: '#effaff', vig: 0.22, shadowExt: 24 };
export const LIGHTS = {
  hot: { ...base, az: 150, el: 58, sky: '#cfe0f6', ground: '#9a8a64', hemi: 1.2, sun: '#fff0d0', sunI: 2.7, fog: '#f1e6c8', skyTop: '#3f8de0', skyHor: '#f0e3c2', sat: 1.16, gain: '#fff3dc' },
  day: { ...base, az: 140, el: 46, sky: '#c4d6f2', ground: '#8a8262', hemi: 1.15, sun: '#fff1dc', sunI: 2.5, fog: '#cadcf0', skyTop: '#3f80d4', skyHor: '#c3daf2', sat: 1.1 },
  dull: { ...base, az: 140, el: 40, sky: '#c3c7d2', ground: '#7d7766', hemi: 1.35, sun: '#e9e5dc', sunI: 1.5, fog: '#c9ccd4', fogNear: 40, fogFar: 500, skyTop: '#8c97aa', skyHor: '#c9ccd4', sat: 0.82, vig: 0.3 },
  dusk: { ...base, az: 200, el: 18, sky: '#aebbdc', ground: '#7a7280', hemi: 1.55, sun: '#c8d8f6', sunI: 2.6, fog: '#8d9cc4', fogNear: 35, fogFar: 420, skyTop: '#3d4f8a', skyHor: '#9aa8d0', sat: 0.9, gain: '#e3ecff', vig: 0.32 },
  golden: { ...base, az: 8, el: 9, sky: '#9a90c8', ground: '#6a4c40', hemi: 1.0, sun: '#ffb46c', sunI: 2.9, fog: '#f0b88c', fogNear: 60, fogFar: 760, skyTop: '#6f6eb0', skyHor: '#ffc27e', sunDisc: '#fff0c8', sunSize: 0.0035, sat: 1.12, gain: '#fff2e2', vig: 0.26 },
  study: { ...base, az: 120, el: 50, sky: '#f3dcb0', ground: '#6a5236', hemi: 1.25, sun: '#ffe3b0', sunI: 2.0, fog: '#e6c99a', fogNear: 30, fogFar: 300, skyTop: '#d9b87c', skyHor: '#ead2a2', sat: 1.08, gain: '#fff0d6', vig: 0.3, shadowExt: 12 },
};
export const lightFor = (S, f) => {
  const L = { ...LIGHTS[S.light] };
  if (S.id === 'hook') L.shadowExt = lerp(8, 40, smooth(ramp(f, 14, 58)));
  if (S.id === 'floor') { L.gain = '#ffe3c0'; L.sat = 1.15; L.vig = 0.32; }
  if (S.id === 'sept') { L.el = lerp(9, 4, ramp(f, 1755, 1811)); }
  if (S.id === 'study' || S.id === 'hist' || S.id === 'one') L.shadowExt = 10;
  return L;
};

// ---------- the dance centre drifts from Troffea's street into the square ----------
export const SP = [-15.5, 0, 1.2];
export const cX = (f) => lerp(SP[0], -1, smooth(ramp(f, 693, 880)));
export const cZ = (f) => lerp(SP[2], 4, smooth(ramp(f, 693, 880)));
const rc = (f, d) => [cX(f) + d[0], d[1], cZ(f) + d[2]];   // point relative to the dance centre at frame f

// ---------- cameras ----------
// keys: { f, pos, look, fov, roll }. Smootherstep glides between keys; every hold creeps.
const CAMS = {
  hook: [
    { f: 0, pos: [-15.2, 1.52, 4.5], look: [-15.5, 1.5, 1.2], fov: 30 }, { f: 20, pos: [-15.0, 1.52, 4.3], look: [-15.5, 1.5, 1.2], fov: 29 },
    { f: 66, pos: [-6, 5.2, 21], look: [-12, 3.2, -2], fov: 46 }, { f: 95, pos: [-5.5, 5.4, 21.5], look: [-12, 3.2, -2], fov: 45 },
  ],
  july: [
    { f: 96, pos: [2, 1.6, 20], look: [-3, 7, -40], fov: 44 }, { f: 138, pos: [2.5, 1.4, 19], look: [-8, 26, -40], fov: 48 }, { f: 180, pos: [3, 1.2, 17.5], look: [-12.5, 50, -35], fov: 54 },
  ],
  famine: [
    { f: 181, pos: [10, 1.5, 13.5], look: [15.2, 1.35, 6.2], fov: 40 }, { f: 228, pos: [11.2, 1.45, 11.6], look: [15.2, 1.3, 6.3], fov: 36 },
    { f: 255, pos: [8.6, 1.4, 13.2], look: [5.2, 1.2, 9], fov: 36 }, { f: 271, pos: [8.2, 1.4, 13.2], look: [5.0, 1.2, 9], fov: 35 },
  ],
  steps: [
    { f: 272, pos: [-12.0, 1.5, 6.2], look: [-18.8, 1.4, 0.8], fov: 38 }, { f: 338, pos: [-12.6, 1.5, 5.2], look: [-16.8, 1.4, 1.2], fov: 34 },
  ],
  start: [
    { f: 339, pos: [-12.5, 1.5, 5.6], look: [-15.5, 1.4, 1.2], fov: 34 }, { f: 398, pos: [-14.2, 1.5, 3.9], look: [-15.5, 1.45, 1.2], fov: 27 },
  ],
  nomusic: [
    { f: 399, pos: [-6.5, 0.8, 10.5], look: [-15.5, 1.3, 1.2], fov: 44 }, { f: 449, pos: [-7.5, 0.9, 9.5], look: [-15.5, 1.3, 1.2], fov: 42 },
  ],
  justdance: [
    { f: 450, pos: [-13.3, 1.5, 4.3], look: [-15.5, 1.45, 1.2], fov: 26 }, { f: 485, pos: [-13.9, 1.5, 3.8], look: [-15.5, 1.45, 1.2], fov: 24 },
  ],
  husband: [
    { f: 486, pos: [-11.2, 1.4, 6.8], look: [-15.0, 1.4, 1.8], fov: 38 }, { f: 531, pos: [-12.2, 1.4, 5.6], look: [-15.0, 1.4, 1.8], fov: 33 },
  ],
  cant: [
    { f: 532, pos: [-14.0, 1.46, 3.3], look: [-15.5, 1.5, 1.2], fov: 22 }, { f: 554, pos: [-14.4, 1.46, 3.0], look: [-15.5, 1.5, 1.2], fov: 20 },
  ],
  collapse: [
    { f: 555, pos: [-10.2, 1.2, 7.2], look: [-15.5, 0.9, 1.2], fov: 40 }, { f: 600, pos: [-10.5, 0.9, 6.6], look: [-15.5, 0.6, 1.2], fov: 38 },
    { f: 640, pos: [-11.5, 1.2, 6.2], look: [-15.5, 1.0, 1.2], fov: 36 },
  ],
  feet: [
    { f: 641, pos: [-14.4, 0.55, 3.5], look: [-15.5, 0.3, 1.4], fov: 42 }, { f: 692, pos: [-14.8, 0.45, 3.0], look: [-15.5, 0.28, 1.4], fov: 38 },
  ],
  week: [
    { f: 693, pos: rc(693, [5.5, 1.6, 6.5]), look: rc(693, [0, 1.4, 0.3]), fov: 42 }, { f: 735, pos: rc(735, [3, 3.4, 12]), look: rc(735, [0, 1.6, 0]), fov: 48 }, { f: 772, pos: rc(772, [2, 4.8, 19]), look: rc(772, [0, 1.6, -1]), fov: 50 },
  ],
  august: [
    { f: 773, pos: rc(773, [4, 5.4, 15]), look: rc(773, [0, 1.2, -1]), fov: 58 }, { f: 870, pos: rc(870, [6, 7.8, 17.5]), look: rc(870, [0, 1.0, -1]), fov: 58 },
  ],
  dfall: [
    { f: 871, pos: rc(871, [4, 1.4, 10]), look: rc(871, [0, 0.9, -1]), fov: 42 }, { f: 905, pos: rc(905, [3.5, 1.2, 8.5]), look: rc(905, [0, 0.7, -1]), fov: 38 },
  ],
  died: [
    { f: 906, pos: [2.4, 1.5, 10.2], look: [-0.3, 0.7, 5.4], fov: 42 }, { f: 941, pos: [1.4, 1.1, 8.6], look: [-0.4, 0.45, 5.3], fov: 36 },
  ],
  priests: [
    { f: 942, pos: [6.4, 1.5, 6.6], look: [6.4, 1.55, -2.5], fov: 46 }, { f: 1015, pos: [6.4, 1.55, 5.6], look: [6.4, 1.6, -2.5], fov: 42 },
  ],
  council: [
    { f: 1016, pos: [6.4, 1.55, 5.6], look: [6.4, 1.6, -2.5], fov: 42 }, { f: 1034, pos: [6.4, 1.55, 5.6], look: [6.4, 1.6, -2.5], fov: 42 },
    { f: 1046, pos: [15.7, 1.6, 8.8], look: [15.7, 1.55, -2], fov: 46 }, { f: 1079, pos: [15.7, 1.6, 8.0], look: [15.7, 1.55, -2], fov: 44 },
  ],
  hotblood: [
    { f: 1080, pos: [12.4, 1.6, 4.4], look: [14.9, 1.55, -1.8], fov: 38 }, { f: 1131, pos: [13.0, 1.6, 3.6], look: [14.9, 1.55, -1.8], fov: 34 },
  ],
  cure: [
    { f: 1132, pos: [12.8, 1.6, 2.4], look: [14.1, 1.55, -1.8], fov: 28 }, { f: 1140, pos: [13.3, 1.62, 0.8], look: [14.1, 1.6, -1.8], fov: 24, roll: 4 }, { f: 1170, pos: [13.4, 1.62, 0.6], look: [14.1, 1.6, -1.8], fov: 22, roll: 5 },
  ],
  sweat: [
    { f: 1171, pos: [11.0, 1.5, 4.2], look: [15.2, 1.4, -1.6], fov: 40 }, { f: 1245, pos: [12.0, 1.5, 3.2], look: [15.2, 1.4, -1.6], fov: 36 },
  ],
  stage: [
    { f: 1246, pos: [-15, 3.2, 16], look: [0, 2, -12], fov: 48 }, { f: 1292, pos: [-7, 3.4, 15], look: [0, 2.2, -12], fov: 46 },
  ],
  music: [
    { f: 1293, pos: [0.5, 2.4, -6.6], look: [0, 2.1, -14], fov: 36 }, { f: 1332, pos: [0.3, 2.4, -7.2], look: [0, 2.1, -14], fov: 33 },
  ],
  pros: [
    { f: 1333, pos: [-5, 3.2, -1.5], look: [-2.2, 2.0, -14.4], fov: 38 }, { f: 1380, pos: [0, 3.2, -1.5], look: [0, 2.0, -14.4], fov: 38 }, { f: 1420, pos: [5, 3.2, -1.5], look: [2.2, 2.0, -14.4], fov: 38 },
  ],
  gather: [
    { f: 1421, pos: [0, 3.0, -8.5], look: [0, 1.4, 12], fov: 48 }, { f: 1448, pos: [0.5, 3.2, -8.5], look: [0, 1.4, 12], fov: 48 },
  ],
  more: [
    { f: 1449, pos: [9, 6.4, 10.5], look: [-1, 0.8, 2], fov: 52 }, { f: 1483, pos: [8.2, 5.8, 9.6], look: [-1, 0.8, 2], fov: 52 },
  ],
  worst: [
    { f: 1484, pos: [12.8, 1.55, 2.6], look: [14.1, 1.5, -1.8], fov: 32 }, { f: 1537, pos: [13.0, 1.55, 2.0], look: [14.1, 1.5, -1.8], fov: 28, roll: -4 },
  ],
  ban: [
    { f: 1538, pos: [10.0, 1.6, 1.6], look: [11.8, 1.4, -1.8], fov: 34 }, { f: 1575, pos: [10.2, 1.6, 1.3], look: [11.8, 1.4, -1.8], fov: 32 },
    { f: 1578, pos: [0, 3.6, -2.2], look: [0, 1.9, -14.4], fov: 46 }, { f: 1612, pos: [0.4, 3.7, -2.4], look: [0, 1.9, -14.4], fov: 45 },
  ],
  wagons: [
    { f: 1613, pos: [-12, 1.4, 13], look: [-9, 1.6, 4], fov: 42 }, { f: 1700, pos: [34, 1.5, 13], look: [31, 1.6, 4], fov: 40 },
  ],
  shoes: [
    { f: 1701, pos: [103.5, 6.3, 13], look: [113.5, 6.8, 3.5], fov: 46 }, { f: 1722, pos: [108.6, 6.9, 9.6], look: [112.0, 6.7, 4.6], fov: 40 }, { f: 1754, pos: [109.0, 6.9, 8.8], look: [111.9, 6.7, 4.6], fov: 34 },
  ],
  sept: [
    { f: 1755, pos: [100, 6.2, 19], look: [108, 6.2, 4], fov: 44 }, { f: 1811, pos: [95, 6.5, 30], look: [106, 5.6, 4], fov: 48 },
  ],
  hist: [
    { f: 1812, pos: [300, 1.9, 4.2], look: [298.4, 1.5, -0.6], fov: 38 }, { f: 1838, pos: [300, 1.9, 4.0], look: [298.4, 1.5, -0.6], fov: 36 },
    { f: 1852, pos: [300, 1.9, 4.0], look: [301.6, 1.5, -0.6], fov: 36 }, { f: 1895, pos: [300, 1.8, 3.4], look: [301.6, 1.5, -0.6], fov: 32 },
  ],
  one: [
    { f: 1896, pos: [299.4, 1.55, 2.8], look: [298.6, 1.55, -0.4], fov: 30 }, { f: 1946, pos: [299.0, 1.6, 1.9], look: [298.6, 1.6, -0.4], fov: 22 },
  ],
  floor: [
    { f: 1947, pos: [0, 3.0, -4.6], look: [0, 1.0, -14], fov: 42 }, { f: 1985, pos: [0.1, 1.9, -9.6], look: [0, 1.15, -13.6], fov: 30 }, { f: 2005, pos: [0.1, 1.7, -10.6], look: [0, 1.15, -13.6], fov: 26 },
  ],
};
const KICKS = [{ f: 535, a: 0.05 }, { f: 603, a: 0.06 }, { f: 872, a: 0.05 }, { f: 988, a: 0.05 }, { f: 1139, a: 0.06 }, { f: 1488, a: 0.05 }, { f: 1560, a: 0.07 }, { f: 2001, a: 0.07 }];
export const camAt = (f) => {
  const S = shotAt(f), K = CAMS[S.id];
  let c;
  if (f <= K[0].f) c = { ...K[0] };
  else if (f >= K[K.length - 1].f) c = { ...K[K.length - 1] };
  else for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) {
    const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll || 0, b.roll || 0, t) };
  }
  for (const k of KICKS) { const d = f - k.f; if (d >= 0 && d < 7) { const s = (d % 2 ? -1 : 1) * k.a * (1 - d / 7); c.look = [c.look[0], c.look[1] + s * 3, c.look[2] + s * 2]; c.roll = (c.roll || 0) + s * 20; } }
  // white flashes: lightning, and the jump to the study
  c.flash = f >= 985 && f < 991 ? (1 - (f - 985) / 6) * 0.9 : f >= 1812 && f < 1818 ? (1 - (f - 1812) / 6) * 0.85 : f >= 1701 && f < 1705 ? 0.5 * (1 - (f - 1701) / 4) : 0;
  c.shadowAt = S.id === 'hist' || S.id === 'one' ? [300, 1.4, -1] : S.id === 'shoes' || S.id === 'sept' ? [108, 2, 4] : S.id === 'wagons' ? [c.look[0], 1, 4] : S.id === 'priests' || S.id === 'council' || S.id === 'hotblood' || S.id === 'cure' || S.id === 'sweat' || S.id === 'worst' || S.id === 'ban' ? [10, 1, -1] : S.id === 'music' || S.id === 'pros' || S.id === 'stage' || S.id === 'floor' || S.id === 'gather' ? [0, 1, -10] : [cX(f), 1, cZ(f)];
  return c;
};

// ---------- lens ----------
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const dofAt = (f) => {
  const S = shotAt(f), C = camAt(f), fo = dist(C.pos, C.look);
  if (S.d === 'hook') return { focus: fo, cinf: lerp(13, 0, smooth(ramp(f, 16, 52))) };
  if (S.d === 'pros') return { focus: lerp(dist(C.pos, [-2, 1.9, -14]), dist(C.pos, [cX(f), 1.4, -9]), smooth(ramp(f, 1385, 1410))), cinf: 7 };
  return { focus: fo, cinf: S.d || 0 };
};

// ---------- world state ----------
export const wagonX = (f, i) => (f < 1613 ? null : -8 + (f - 1613) * 0.45 - i * 6.5);
export const worldAt = (f) => ({
  stage: f < 1246 ? 0 : f < 1292 ? (f - 1246) / 44 : f < 1613 ? 1 : f >= 1947 ? 1 : 1,
  wagons: [wagonX(f, 0), wagonX(f, 1)],
});

// ---------- actors (2D cards) ----------
const blinkAt = (f, seed) => { const per = 38 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const R = (T, who, o, pos, extra = {}) => ({ key: who + JSON.stringify(o), draw: (p) => T.romanFront(p, who, o), x: pos[0], y: pos[1], z: pos[2], ...extra });
const gh = (x, z) => Math.max(0, -6 + 11.56 * Math.sqrt(Math.max(0, 1 - ((x - 118) ** 2 + (z - 2.5) ** 2) / 1156)));   // height of the shrine hill
const dn = (f, seed, tired = 0) => {
  const ph = f * (0.22 + (seed % 5) * 0.012) + seed, up = Math.sin(ph) > 0;
  return { tilt: q(Math.sin(ph) * (6 - tired * 3), 0), headTilt: q(Math.sin(ph * 0.5) * 4, 0), bob: q(Math.abs(Math.sin(ph)) * (0.035 - tired * 0.015), 2), step: q((ph / 6.283) % 1, 1), L: up ? 'up' : 'hip', R: up ? 'hip' : 'up' };
};
const CROWD = ['townA', 'townB', 'townC', 'townD', 'townE', 'townF', 'townG', 'townH'];

// ---- hand-drawn props (design space 600x1000, centred on (300,500)) ----
const INK = '#1c1522';
const E_ = (g, x, y, rx, ry, fill, lw = 8, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, 6.2832); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } g.restore(); };
const RC = (g, x, y, w, h, fill, lw = 8, r = 10) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
const PL = (g, pts, fill, lw = 8) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fillStyle = fill; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); } };
const PROPS = {
  drop: (g) => { g.beginPath(); g.moveTo(300, 430); g.bezierCurveTo(240, 520, 245, 590, 300, 595); g.bezierCurveTo(355, 590, 360, 520, 300, 430); g.fillStyle = '#8fd0ff'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); E_(g, 278, 540, 10, 22, '#ffffff', 0, 0.3); },
  steam: (g) => { E_(g, 250, 560, 70, 56, '#f4f4f8'); E_(g, 340, 530, 80, 62, '#f4f4f8'); E_(g, 295, 460, 62, 50, '#ffffff'); },
  q: (g) => { g.font = 'bold 620px Georgia'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = INK; g.strokeText('?', 300, 700); g.fillStyle = '#f2d24a'; g.fillText('?', 300, 700); },
  note: (g) => { g.font = 'bold 520px serif'; g.textAlign = 'center'; g.lineWidth = 20; g.strokeStyle = INK; g.strokeText('\u266A', 300, 700); g.fillStyle = '#fff3c8'; g.fillText('\u266A', 300, 700); },
  drum: (g) => { E_(g, 300, 640, 150, 52, '#a63a2c'); RC(g, 150, 430, 300, 210, '#b8402f', 8, 4); RC(g, 150, 520, 300, 32, '#d9b24a', 6, 0); E_(g, 300, 430, 150, 52, '#ecdcb4'); },
  horn: (g) => { PL(g, [[110, 600], [150, 540], [420, 450], [440, 400], [540, 330], [560, 470], [470, 520], [440, 500], [170, 650]], '#d9b24a'); E_(g, 548, 400, 28, 78, '#b88f2c', 8, 0.25); },
  bolt: (g) => { PL(g, [[345, 30], [240, 400], [330, 400], [215, 800], [440, 340], [340, 340], [430, 30]], '#fffbd0', 10); },
  decree: (g) => { RC(g, 110, 330, 380, 330, '#efe3bf', 8, 6); for (let i = 0; i < 6; i++) { g.fillStyle = '#6a5a3a'; g.fillRect(150, 380 + i * 36, 300 - (i % 3) * 40, 8); } },
  seal: (g) => { E_(g, 300, 500, 120, 96, '#a8262c', 10); E_(g, 300, 500, 62, 50, '#7a1a20', 6); },
  stamp: (g) => { RC(g, 262, 120, 76, 250, '#7a5434', 8, 14); RC(g, 200, 360, 200, 70, '#5a3a24', 8, 12); },
  plinth: (g) => { RC(g, 80, 480, 440, 40, '#b9b9b3', 8, 6); RC(g, 110, 520, 380, 420, '#a8a8a2', 8, 4); },
  dust: (g) => { E_(g, 220, 560, 90, 64, '#d8c8a4', 0); E_(g, 330, 520, 110, 80, '#e4d6b4', 0); E_(g, 410, 580, 80, 58, '#cdbb94', 0); E_(g, 300, 470, 80, 56, '#efe3c4', 0); },
  shoe: (g) => { PL(g, [[140, 610], [150, 500], [250, 430], [330, 505], [450, 525], [510, 600], [490, 655], [140, 655]], '#c8222c', 9); RC(g, 130, 645, 380, 30, '#3b2a20', 7, 4); E_(g, 380, 545, 20, 15, '#e9c45a', 6); },
  shoes: (g) => { g.save(); g.translate(-90, 20); g.scale(0.72, 0.72); PROPS.shoe(g); g.restore(); g.save(); g.translate(210, -40); g.scale(0.72, 0.72); PROPS.shoe(g); g.restore(); },
  feet: (g, ph) => { for (const [fx, up] of [[210, ph > 0 ? 40 : 0], [390, ph > 0 ? 0 : 40]]) { const y = 560 - up; E_(g, fx, y + 70, 80, 120, '#f0c9a5', 9); E_(g, fx - 6, y + 120, 52, 60, '#c0392b', 0, 0.2); E_(g, fx + 20, y + 40, 24, 30, '#a82a25', 0);
    for (let k = 0; k < 5; k++) E_(g, fx - 56 + k * 28, y - 38 + Math.abs(k - 2) * 8, 17, 21, '#f0c9a5', 7); RC(g, fx - 70, y + 50, 140, 34, '#efe7d2', 7, 8); E_(g, fx + 10, y + 66, 12, 10, '#c0392b', 0); } },
};
const FXLIST = [];
export const fxAt = () => FXLIST;

export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [];
  const tint = { hot: '#fff4e0', dull: '#e8e8ee', dusk: '#cfd8f0', golden: '#ffe2c8', study: '#ffe8c8', day: '#ffffff' }[S.light];
  const A = (who, o, pos, extra = {}) => out.push(R(T, who, { seed: 3, blink: blinkAt(f, o.seed || 3), ...o }, pos, { tint, ...extra }));
  const prop = (name, pos, s = 1, extra = {}, arg) => out.push({ key: 'p' + name + (arg ?? ''), draw: (p) => PROPS[name](p.g, arg), x: pos[0], y: pos[1] - 1.07 * s, z: pos[2], s, blob: false, shadow: false, order: 4, tint, ...extra });
  const TR = (o, pos = SP, extra = {}) => A('troffea', { seed: 41, ...o }, pos, extra);
  const dance = (tired = 0, o = {}) => ({ expr: tired > 0.6 ? 'pained' : 'neutral', ...dn(f, 41, tired), ...o });
  const drop = (pos, k = 0) => { const t = ((f + k * 9) % 26) / 26; prop('drop', [pos[0], pos[1] - t * 0.9, pos[2]], 0.22 + 0.08 * (1 - t), { alpha: 1 - t * t }); };
  // crowd around the dance centre; fall = {at, mod} makes every `mod`-th dancer collapse and stay down
  const crowd = (n, t0, gap, cfg = {}) => {
    const { cx = cX(f), cz = cZ(f), rad = 1.5, tired = 0, fall = null, still = false, popF = 8, skip = 0 } = cfg;
    for (let i = skip; i < n; i++) {
      const born = t0 + (i - skip) * gap; if (f < born) continue;
      const ang = i * 2.399963, r = rad * Math.sqrt(i + 1), x = cx + Math.cos(ang) * r * 1.3, z = cz + Math.sin(ang) * r * 0.85;
      const k = Math.min(1, (f - born) / popF), pop = k < 1 ? 1 + 0.2 * Math.sin(k * Math.PI) : 1, who = CROWD[i % CROWD.length], seed = 60 + i;
      let o = { seed, expr: still ? 'stern' : tired > 0.6 ? (i % 3 ? 'pained' : 'dazed') : 'neutral', ...(still ? { L: 'hang', R: 'hang' } : dn(f, seed, tired)) }, ex = { s: (0.94 + (i % 5) * 0.03) * pop }, y = 0;
      if (fall && i % fall.mod === fall.mod - 1) { const tf = (f - (fall.at + (i % 7) * 3)) / 10;
        if (tf > 0) { const kk = Math.min(1, tf); o = { seed, expr: 'dazed', L: 'hang', R: 'hang' }; ex = { ...ex, roll: kk * 1.45 * (i % 2 ? 1 : -1) }; y = 0.16 * kk; } }
      A(who, o, [x, y, z], ex);
    }
  };
  switch (S.id) {
    case 'hook': { TR(dance(0.2)); drop([SP[0] + 0.12, 1.75, SP[2] + 0.35]); crowd(10, -8, 4, { cx: SP[0], cz: SP[2], rad: 1.6 }); break; }
    case 'july': {
      A('townB', { seed: 71, expr: 'pained', L: 'wave', R: 'hang', wv: q(f * 0.45, 1), headTilt: q(3 * Math.sin(f * 0.2), 1) }, [1.5, 0, 14.2]); drop([1.4, 1.7, 14.3], 1);
      A('townG', { seed: 72, expr: 'nervous', L: 'cheek', R: 'hang', look: -0.4 }, [-2.0, 0, 12.2]); A('townD', { seed: 73, expr: 'pained', L: 'cheek', R: 'hang', tilt: q(3 * Math.sin(f * 0.15), 1) }, [4.2, 0, 9]); drop([4.1, 1.75, 9], 2);
      break; }
    case 'famine': {
      A('townE', { seed: 81, expr: 'nervous', L: 'hang', R: 'hang', headTilt: q(5 * Math.sin(f * 0.1), 1) }, [15.7, 0, 6.5]);
      A('townB', { seed: 82, expr: 'pained', L: 'hang', R: 'hang', tilt: q(9 + 2 * Math.sin(f * 0.12), 1), look: 0.3 }, [4.6, 0, 9]); A('townF', { seed: 83, expr: 'stern', L: 'belly', R: 'belly', look: -0.5 }, [10.4, 0, 8.4]);
      break; }
    case 'steps': {
      const mv = smooth(ramp(f, 276, 334)), x = lerp(-19.4, -16.2, mv), moving = f > 276 && f < 334;
      TR({ expr: 'neutral', facing: 1, step: moving ? q((f * 0.09) % 1, 1) : 0, L: 'hang', R: 'hang', bob: moving ? q(Math.abs(Math.sin(f * 0.28)) * 0.02, 2) : 0 }, [x, 0, lerp(0.7, 1.2, mv)]);
      A('townA', { seed: 84, expr: 'nervous', L: 'hang', R: 'hang', look: -0.6 }, [-11.5, 0, -2.2]); A('townC', { seed: 85, expr: 'nervous', L: 'cheek', R: 'hang', look: -0.6 }, [-13.5, 0, -4.5]);
      break; }
    case 'start': { TR(f < 352 ? { expr: 'neutral', L: 'hang', R: 'hang' } : dance(0)); A('townA', { seed: 84, expr: 'nervous', L: 'hang', R: 'hang', look: -0.6 }, [-12, 0, 6]); if (f > 360) drop([SP[0] + 0.1, 1.75, SP[2] + 0.35]); break; }
    case 'nomusic': {
      TR(dance(0)); A('townA', { seed: 84, expr: 'nervous', L: 'hang', R: 'hang', look: -0.6 }, [-18.5, 0, 7]); A('townC', { seed: 85, expr: 'nervous', L: 'cheek', R: 'hang', look: -0.6 }, [-12, 0, -3.2]);
      A('townF', { seed: 86, expr: 'stern', L: 'belly', R: 'belly', look: -0.5 }, [-9.5, 0, 4]); prop('drum', [-9.4, 0.52, -0.5], 0.45, { alpha: 1 }); break; }
    case 'justdance': { TR(dance(0.3)); drop([SP[0] + 0.12, 1.75, SP[2] + 0.35]); drop([SP[0] - 0.14, 1.7, SP[2] + 0.35], 2); break; }
    case 'husband': {
      TR(dance(0.3)); A('husband', { seed: 51, expr: 'nervous', L: 'reach', R: 'lift', lift: q(0.5 + 0.5 * Math.sin(f * 0.3), 1), tilt: q(2 * Math.sin(f * 0.3), 1), look: 0.5 }, [-14.1, 0, 2.5]); break; }
    case 'cant': { TR(dance(0.5, { expr: 'pained' })); break; }
    case 'collapse': {
      const ft = f < 590 ? 0 : f < 606 ? smooth(ramp(f, 590, 606)) : f < 620 ? 1 : 1 - smooth(ramp(f, 620, 634));
      const o = ft > 0 ? { expr: f > 614 ? 'pained' : 'dazed', L: 'hang', R: 'hang' } : dance(0.6);
      TR(o, [SP[0] + ft * 0.3, 0.17 * ft, SP[2]], { roll: ft * 1.45 });
      A('husband', { seed: 51, expr: f >= 590 ? 'shock' : 'nervous', L: 'cheek', R: 'cheek', look: 0.4 }, [-13.9, 0, 2.4]);
      if (f >= 600 && f < 616) prop('dust', [SP[0] + 0.4, 0.25, SP[2] + 0.2], 0.55, { alpha: 1 - ramp(f, 600, 616) }); break; }
    case 'feet': { const ph = Math.sin(f * 0.42) > 0 ? 1 : -1; prop('feet', [SP[0], 0.3, SP[2] + 0.2], 0.5, {}, ph); if (f % 14 < 3) prop('dust', [SP[0] + (f % 3) * 0.2, 0.08, SP[2] + 0.3], 0.3, { alpha: 0.7 }); break; }
    case 'week': { TR(dance(0.2), [cX(f), 0, cZ(f)]); crowd(24, 693, 3, { rad: 1.5, skip: 1 }); break; }
    case 'august': { TR(dance(0.5), [cX(f), 0, cZ(f)]); crowd(36, 700, 2.5, { rad: 1.28, tired: 0.5, skip: 1 }); break; }
    case 'dfall': { TR(dance(0.8), [cX(f), 0, cZ(f)]); crowd(36, 0, 0, { rad: 1.28, tired: 0.9, skip: 1, fall: { at: 872, mod: 3 } }); break; }
    case 'died': {
      A('townB', { seed: 92, expr: 'dazed', L: 'hang', R: 'hang' }, [0.7, 0.16, 5], { roll: 1.5 });
      A('townC', { seed: 93, expr: 'stern', L: 'hang', R: 'hang', look: -0.5, headTilt: 6 }, [1.6, 0, 5.4]); A('townH', { seed: 94, expr: 'stern', L: 'hang', R: 'hang', look: 0.5 }, [-1.9, 0, 6.0]);
      crowd(16, 0, 0, { rad: 1.7, still: true, skip: 3, cx: -1, cz: 2 }); break; }
    case 'priests': case 'council': {
      const sw = S.id === 'priests' ? 0 : 1;
      prop('plinth', [6.3, 0.6, -3.5], 0.62, {}); A('statue', { seed: 95, expr: 'stubborn', L: 'cross', R: 'cross' }, [6.3, 0.62, -3.5], { s: 1.25, tint: '#eceaf2' });
      A('priest', { seed: 96, expr: 'stern', L: 'point', R: 'hang', look: 0.5, headTilt: q(3 * Math.sin(f * 0.3), 1) }, [4.2, 0, -1.7]); A('priest', { seed: 97, expr: S.id === 'priests' ? 'shock' : 'stern', L: 'hang', R: 'point', look: -0.4 }, [8.5, 0, -1.9]); A('priest', { seed: 98, expr: 'stern', L: 'cross', R: 'cross' }, [6.4, 0, -0.9]);
      if (S.id === 'priests' && f >= 978 && f < 992) prop('bolt', [7.0, 2.6, -4.6], 2.0, { alpha: 1 - ramp(f, 984, 992) });
      if (sw) { const lk = f < 1040 ? -0.8 : 0.7; A('council', { seed: 101, expr: 'stern', L: 'hang', R: 'belly', look: lk }, [13.6, 0, -1.7]); A('council', { seed: 102, expr: 'stern', L: 'belly', R: 'belly', look: lk }, [15.0, 0, -1.95]);
        A('doctor', { seed: 103, expr: 'neutral', L: 'hang', R: 'hang', look: lk, bob: f > 1050 ? q(Math.abs(Math.sin(f * 0.3)) * 0.02, 2) : 0 }, [16.6, 0, -1.8]); A('doctor', { seed: 104, expr: 'neutral', L: 'hang', R: 'hang', look: lk }, [17.9, 0, -2.2]); }
      break; }
    case 'hotblood': {
      A('doctor', { seed: 103, expr: 'stern', L: 'point', R: 'belly', look: 0.6, headTilt: q(3 * Math.sin(f * 0.2), 1) }, [14.1, 0, -1.8]); A('doctor', { seed: 104, expr: 'neutral', L: 'hang', R: 'hang', look: 0.4 }, [12.4, 0, -2.3]);
      A('townC', { seed: 105, expr: 'pained', ...dn(f, 105, 0.6) }, [15.7, 0, -1.4], { tint: '#ffb8a8' }); prop('steam', [15.7, 2.3 + ((f % 30) / 30) * 0.4, -1.4], 0.45, { alpha: 1 - (f % 30) / 40 });
      crowd(8, 0, 0, { cx: 16.5, cz: -4.6, rad: 1.0, tired: 0.7, skip: 5 }); break; }
    case 'cure': {
      A('doctor', { seed: 103, expr: 'squint', L: 'hang', R: 'cheek', look: 0.2, headTilt: q(5 * Math.sin(f * 0.15), 1) }, [14.0, 0, -1.8]);
      if (f >= 1146) { const k = smooth(ramp(f, 1146, 1154)); prop('q', [14.9, 2.5 + 0.1 * Math.sin(f * 0.2), -1.8], 0.9 * (0.4 + 0.6 * k), {}); } break; }
    case 'sweat': {
      A('townD', { seed: 105, expr: 'pained', ...dn(f, 105, 0.7) }, [15.4, 0, -1.2]); drop([15.5, 1.75, -1.1]); drop([15.3, 1.7, -1.1], 2);
      const nod = q(Math.abs(Math.sin(f * 0.22)) * 0.03, 2); A('doctor', { seed: 103, expr: 'smile_closed', L: 'hang', R: 'belly', bob: nod, headTilt: 3 }, [13.4, 0, -1.8]); A('doctor', { seed: 104, expr: 'smile_closed', L: 'point', R: 'hang', bob: q(nod * 0.8, 2) }, [17.2, 0, -1.9]); break; }
    case 'stage': {
      const k = (f - 1246) / 44; const hit = Math.abs(Math.sin(f * 0.5));
      A('workA', { seed: 111, expr: 'neutral', L: 'lift', R: 'reach', lift: q(hit, 1) }, [-4.2, 0, -9.2]); A('workB', { seed: 112, expr: 'stern', L: 'reach', R: 'lift', lift: q(1 - hit, 1) }, [4.4, 0, -9.3]); A('workA', { seed: 113, expr: 'neutral', L: 'lift', R: 'hang', bob: q(hit * 0.02, 2) }, [0.4, 0, -9.6]);
      if (f % 6 < 3) prop('dust', [(f % 3 - 1) * 4, 0.3, -11.4], 0.5, { alpha: 0.5 }); break; }
    case 'music': {
      const b = Math.sin(f * 0.45) > 0;
      A('musician', { seed: 121, expr: 'grin', L: b ? 'lift' : 'hang', R: b ? 'hang' : 'lift', bob: q(Math.abs(Math.sin(f * 0.45)) * 0.02, 2) }, [-2.3, 1.0, -14.3]); A('musician', { seed: 122, expr: 'smile', L: 'reach', R: 'lift', lift: q(b ? 1 : 0.2, 1), bob: q(Math.abs(Math.sin(f * 0.45 + 1)) * 0.02, 2) }, [0, 1.0, -14.7]); A('musician', { seed: 123, expr: 'grin', L: 'lift', R: b ? 'hang' : 'lift' }, [2.3, 1.0, -14.3]);
      prop('drum', [0, 1.55, -13.9], 0.5, {}); prop('horn', [-2.0, 2.05, -13.9], 0.5, {}); prop('note', [1.2 + 0.2 * Math.sin(f * 0.2), 2.6 + ((f % 40) / 40) * 0.6, -13.9], 0.4, { alpha: 1 - (f % 40) / 50 }); break; }
    case 'pros': {
      A('proA', { seed: 131, expr: 'grin', ...dn(f, 131, 0) }, [-2.4, 1.0, -14.3], { s: 1.04 }); A('proB', { seed: 132, expr: 'laugh', ...dn(f + 5, 132, 0) }, [2.2, 1.0, -14.4], { s: 1.04 }); A('proA', { seed: 133, expr: 'grin', ...dn(f + 9, 133, 0) }, [0, 1.0, -15.2], { s: 1.04, tint: '#fff2ff' });
      A('musician', { seed: 121, expr: 'grin', L: 'lift', R: 'hang' }, [-4.0, 1.0, -15.8]); A('musician', { seed: 123, expr: 'grin', L: 'hang', R: 'lift' }, [4.0, 1.0, -15.8]);
      TR(dance(0.7), [cX(f) + 0.4, 0, -6.6]); crowd(14, 0, 0, { cx: -1, cz: -6.2, rad: 0.8, tired: 0.7, skip: 1 }); break; }
    case 'gather': case 'more': {
      TR(dance(0.7), [cX(f), 0, cZ(f)]); crowd(24, 0, 0, { rad: 1.28, tired: 0.7, skip: 1 });
      const n = 12; for (let i = 0; i < n; i++) { const side = i % 2 ? 1 : -1, sx = side * 19, sz = 16 - i * 2.5, ang = (24 + i) * 2.399963, r = 1.28 * Math.sqrt(25 + i), ex = cX(f) + Math.cos(ang) * r * 1.3, ez = cZ(f) + Math.sin(ang) * r * 0.85;
        const t = S.id === 'more' ? 1 : smooth(ramp(f, 1421 + i * 1.5, 1447)), x = lerp(sx, ex, t), z = lerp(sz, ez, t), moving = t > 0 && t < 1, seed = 160 + i;
        A(CROWD[(i + 3) % 8], { seed, expr: 'neutral', ...(moving ? { step: q((f * 0.2 + i) % 1, 1), L: 'hang', R: 'hang', facing: -side } : dn(f, seed, 0.6)) }, [x, 0, z]); } break; }
    case 'worst': {
      A('doctor', { seed: 103, expr: 'shock', L: 'cheek', R: 'cheek', headTilt: q(4 * Math.sin(f * 0.6), 1) }, [14.1, 0, -1.8]);
      A('townC', { seed: 105, expr: 'laugh', ...dn(f, 105, 0) }, [12.6, 0, -3.4]); A('townD', { seed: 106, expr: 'grin', ...dn(f + 4, 106, 0) }, [15.9, 0, -3.8]); A('townG', { seed: 107, expr: 'grin', ...dn(f + 8, 107, 0) }, [17.4, 0, -2.8]); break; }
    case 'ban': {
      if (f < 1576) { const st = smooth(ramp(f, 1548, 1558)), up = 1 - smooth(ramp(f, 1558, 1566));
        A('council', { seed: 101, expr: f < 1558 ? 'stern' : 'smile_closed', L: 'reach', R: 'hang', lift: q(f < 1558 ? st : up, 1) }, [11.8, 0, -1.9]);
        prop('decree', [11.8, 1.1, -1.3], 0.7, {}); if (f >= 1558) prop('seal', [11.85, 1.2, -1.28], 0.28, {}); if (f < 1562) prop('stamp', [11.85, 1.9 - st * 0.55, -1.25], 0.6, {}); }
      else { const t = smooth(ramp(f, 1580, 1612));
        [[-2.3, -9], [0, -9.6], [2.3, 9]].forEach(([x0, s], i) => A('musician', { seed: 121 + i, expr: 'stern', L: 'hang', R: 'hang', step: q((f * 0.2 + i) % 1, 1), facing: i === 0 ? -1 : 1 }, [x0 + (i === 0 ? -1 : i === 1 ? 0.6 : 1) * t * 3.4, 1.0, -14.3 + (i === 1 ? t * 2.4 : 0)]));
        TR(dance(0.8), [cX(f), 0, -8]); crowd(16, 0, 0, { cx: -1, cz: -6, rad: 0.9, tired: 0.8, skip: 1 }); }
      break; }
    case 'wagons': {
      for (let i = 0; i < 2; i++) { const wx = wagonX(f, i); if (wx === null) continue; for (let k = 0; k < 5; k++) { const seed = 170 + i * 7 + k; A(CROWD[(k + i * 3) % 8], { seed, expr: k % 2 ? 'pained' : 'dazed', ...dn(f, seed, 0.8) }, [wx + (k - 2) * 0.62, 1.1, 4 - i * 3.4 + ((k % 2) ? 0.15 : -0.15)], { s: 0.82 }); } }
      TR(dance(0.8), [wagonX(f, 0) - 0.3, 1.1, 4.35], { s: 0.9 });
      [-6, 2, 11, 19, 27, 35].forEach((x, i) => A(CROWD[(i * 3) % 8], { seed: 190 + i, expr: 'nervous', L: i % 2 ? 'cheek' : 'hang', R: 'hang', look: 0.3 }, [x, 0, -1.6 - (i % 2) * 0.9])); break; }
    case 'shoes': {
      const t = smooth(ramp(f, 1716, 1742)), px = 112.6, dx = 111.0;
      A('priest', { seed: 96, expr: 'smile_closed', L: 'reach', R: 'hang', lift: q(0.35 + 0.45 * t, 1) }, [px, gh(px, 4.4), 4.4]); A('priest', { seed: 97, expr: 'stern', L: 'cross', R: 'cross' }, [114.6, gh(114.6, 5.8), 5.8]);
      A('townC', { seed: 105, expr: t > 0.5 ? 'relief' : 'pained', L: 'hang', R: 'hang', tilt: q(6 - 6 * t, 1) }, [dx, gh(dx, 4.6), 4.6]);
      if (t < 0.75) prop('shoes', [lerp(px - 0.5, dx + 0.6, t), gh(px, 4.4) + 1.15 + 0.15 * Math.sin(t * 3.14), 4.5], 0.7, {}); else prop('shoes', [dx, gh(dx, 4.6) + 0.12, 4.9], 0.34, {}); break; }
    case 'sept': {
      for (let i = 0; i < 12; i++) { const ang = i * 2.399963, r = 1.2 * Math.sqrt(i + 1) + 0.8, x = 108 + Math.cos(ang) * r * 1.4, z = 4 + Math.sin(ang) * r;
        A(CROWD[i % 8], { seed: 200 + i, expr: 'relief', L: 'hang', R: 'hang', tilt: q(10 * Math.sin(i * 1.7), 0), headTilt: q(8 * Math.cos(i), 0) }, [x, gh(x, z), z]); prop('shoes', [x, gh(x, z) + 0.1, z + 0.3], 0.18, {}); } break; }
    case 'hist': {
      const talk = (Math.floor(f / 9) % 2) === 0, who = f < 1846;
      A('scholar', { seed: 211, expr: who && talk ? 'laugh' : 'stubborn', L: 'point', R: 'hip', tilt: q(3 * Math.sin(f * 0.3), 1), look: 0.6 }, [298.4, 0, -0.4]); A('scholar', { seed: 212, expr: !who && talk ? 'laugh' : 'stern', L: 'hip', R: 'point', tilt: q(-3 * Math.sin(f * 0.3), 1), look: -0.6 }, [301.6, 0, -0.4], { tint: '#fff0e4' }); break; }
    case 'one': {
      A('scholar', { seed: 211, expr: 'neutral', L: 'up', R: 'hip', look: 0.3, headTilt: -3 }, [298.6, 0, -0.4]); A('scholar', { seed: 212, expr: 'stern', L: 'hip', R: 'hang', look: -0.6 }, [301.8, 0, -1.2]); break; }
    case 'floor': {
      const tipK = f < 1999 ? 0 : Math.min(1, (f - 1999) / 4), rr = -tipK * 1.35, dd = 1.07 * 0.8;
      prop('shoe', [dd * Math.sin(rr), 1.2 - dd * Math.cos(rr) + dd, -13.6], 0.8, { roll: rr }); prop('shoe', [-1.7, 1.15, -14.3], 0.4, { roll: 0.9 }); prop('shoe', [1.9, 1.15, -14.5], 0.4, { roll: -1.1 });
      prop('drum', [-3.2, 1.35, -15.4], 0.4, { roll: 0.5 }); prop('horn', [3.4, 1.15, -15.2], 0.4, { roll: -0.3 }); break; }
  }
  return out;
};
