#!/bin/sh
# Copies the browser files the examples need into vendor/ (MapLibre GL JS, PMTiles, the story library, its scene engine).
# MAPLIBRE_DIR: a folder with maplibre-gl.js / .css / LICENSE.txt; PMTILES_JS: the pmtiles UMD build;
# STORY_DIR: ../maplibre-story; SCENE_DIR: ../maplibre-story-scene (built: npm run build)
# STORY_SCENE_DIR: the OpenCity checkout's packages/story-scene (the scene's plugs of the page, the examples' place files)
set -e
cd "$(dirname "$0")/.."
mkdir -p vendor/maplibre-gl vendor/pmtiles vendor/maplibre-story
cp "$MAPLIBRE_DIR"/maplibre-gl.js "$MAPLIBRE_DIR"/maplibre-gl.css "$MAPLIBRE_DIR"/LICENSE.txt vendor/maplibre-gl/
cp "$PMTILES_JS" vendor/pmtiles/pmtiles.js
cp "$(dirname "$PMTILES_JS")/../LICENSE" vendor/pmtiles/LICENSE 2>/dev/null || true
cp -r "${STORY_DIR:-../maplibre-story}"/dist/. vendor/maplibre-story/ && find vendor/maplibre-story -name "*.d.ts*" -delete -o -name "*.map" -delete; cp "${STORY_DIR:-../maplibre-story}"/page.css vendor/maplibre-story/
# the story page layout (story.html calls its openStoryPage), with its types: the library's own files, as they are
rm -rf vendor/maplibre-story/layout && cp -r "${STORY_DIR:-../maplibre-story}"/layout vendor/maplibre-story/layout
rm -rf vendor/maplibre-story-scene && cp -r "${SCENE_DIR:-../maplibre-story-scene}"/dist vendor/maplibre-story-scene
cp "${SCENE_DIR:-../maplibre-story-scene}"/LICENSE "${SCENE_DIR:-../maplibre-story-scene}"/NOTICE "${SCENE_DIR:-../maplibre-story-scene}"/THIRD_PARTY.md vendor/maplibre-story-scene/
# the starter's own copy of the library (starter/ is copied on its own, so it carries the library with it)
rm -rf starter/lib && mkdir -p starter/lib && cp -r "${STORY_DIR:-../maplibre-story}"/dist/. starter/lib/ && rm -rf starter/lib/record
find starter/lib -name "*.d.ts*" -delete -o -name "*.map" -delete; cp "${STORY_DIR:-../maplibre-story}"/page.css "${STORY_DIR:-../maplibre-story}"/LICENSE starter/lib/
# the scene's plugs of the page (its panels, day 30's drawings) and the examples' own place files: the OpenCity app's
# own files, byte for byte (its parity gate checks)
[ -n "$STORY_SCENE_DIR" ] && [ -f "$STORY_SCENE_DIR/src/page/card-panels.js" ] || { echo "STORY_SCENE_DIR must be the OpenCity checkout's packages/story-scene" >&2; exit 1; }
rm -rf vendor/story-page && mkdir -p vendor/story-page
for f in scene-plugs.js card-panels.js day-drawings.js place-style.js popup.js page-overrides.json; do cp "$STORY_SCENE_DIR/src/page/$f" vendor/story-page/; done
cp "$STORY_SCENE_DIR"/LICENSE "$STORY_SCENE_DIR"/LICENSES.md vendor/story-page/
echo vendored
