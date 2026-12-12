# cartoon-shorts

Renders animated cartoon shorts frame by frame on free GitHub Actions runners (20 jobs in parallel), then joins them into one MP4.

- `shorts/<slug>/story.js` - the shot plan, cast and timing for one short; `shorts/<slug>/engine/` holds that short's own world and painters.
- `render.json` - which short to render. Changing and pushing this file starts a run (Actions tab, workflow "render-short").
- The finished silent video appears under Releases as `<slug>-silent.mp4`.
