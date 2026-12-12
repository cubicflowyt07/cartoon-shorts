#!/usr/bin/env bash
# Build the render project for one short (CI or local):  bash cloud/build.sh <slug> [dir=build]
# SKIP_PW=1 reuses a global playwright install instead of npm-installing it.
set -euo pipefail
SLUG="${1:?slug}"; P="${2:-build}"; R="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$P/web/lib" "$P/frames"; P="$(cd "$P" && pwd)"
cp "$R"/engine/*.js "$R"/engine/index.html "$P/web/"
[ -d "$R/shorts/$SLUG/engine" ] && cp -r "$R/shorts/$SLUG/engine/." "$P/web/"   # per-short engine overrides (own world, cast, painters)
cp "$R/shorts/$SLUG/story.js" "$P/web/story.js"
cp "$R/tools/render.mjs" "$P/"
( cd /tmp && rm -rf _three && mkdir _three && cd _three && npm pack three@0.160.0 >/dev/null 2>&1 && tar xzf three-0.160.0.tgz && cp package/build/three.module.js "$P/web/lib/" )
rm -rf /tmp/_cas && git clone -q --depth 1 https://github.com/mromidev/claude-animated-shorts /tmp/_cas
node -e "const m=require('node:module'),fs=require('fs');fs.writeFileSync('$P/web/toonbase.js',m.stripTypeScriptTypes(fs.readFileSync('/tmp/_cas/templates/bridge/toon.ts','utf8'),{mode:'transform'}))"
cat "$P/web/toonbase.js" "$P/web/roman.js" > "$P/web/toon.js"
if [ "${SKIP_PW:-0}" = 1 ]; then mkdir -p "$P/node_modules"; ln -sfn "$(npm root -g)/playwright" "$P/node_modules/playwright"
else ( cd "$P" && npm init -y >/dev/null && npm i playwright >/dev/null 2>&1 && npx playwright install --with-deps chromium >/dev/null 2>&1 ); fi
echo "build ready: $P"
