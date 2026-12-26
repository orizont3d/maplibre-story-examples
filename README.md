# maplibre-story examples: one city, thirty stories

Thirty map stories of Cluj-Napoca, one for each day of a month-long mapping challenge, each played by one page
(`story.html`) with [`@orizont3d/maplibre-story`](https://github.com/orizont3d/maplibre-story). Every story has a text
panel with its steps, Play, keyboard controls, a text version for screen readers and a Video mode that plays it as a
short film.

They are meant to be read as recipes: open one, see what it does, then open its `story.json` and see how.

## Four ways to use it

| You want | Take | How |
| --- | --- | --- |
| **A story on a portfolio or a static site**, no build | [`starter/`](starter/) | copy the folder, edit `story.json`, put it on any static host ([starter/README.md](starter/README.md)) |
| **A story inside an existing page** | the library | `mountStory(element, "story.json")` ([maplibre-story](https://github.com/orizont3d/maplibre-story)) |
| **Stories in your own app** (npm, Vite) | the library, and the scene engine if you want its effects | `StoryPlayer`, `renderStoryPage` and `validateStory` on your own MapLibre map; `mountScene` from [maplibre-story-scene](https://github.com/orizont3d/maplibre-story-scene) (Apache-2.0) |
| **A small editor of your own** | the format and the validator | the story is one JSON file with a published schema (`$schema` in every story here); `validateStory` gives each error with its path; the page shows any valid story, the scene engine the stories of the places it was built with |

Two levels of story:

| Level | What you need |
| --- | --- |
| **Plain story**: camera, text, layers of your own map style | the library alone and a `story.json` |
| **Scene story**: relief, light and sky by the hour, night, trees, charts, transitions, an ending on a globe | the library and the scene engine |

All the stories here use the scene engine, because the campaign used those effects. The story format, the page, the
steps and the controls are the library's; the effects are the engine's. Each story page links its own file
("Story file (JSON)").

## Run them

```sh
./tools/serve.py 8766
```

then open `http://127.0.0.1:8766/` (the list) or `http://127.0.0.1:8766/story.html?story=cluj-napoca/05-vederea-cluj&lang=en`.
Add `&lang=ro` for Romanian. The server answers range requests, which the video and the terrain need.

## What is where

| Path | What it holds |
| --- | --- |
| `story.html` | The one page that plays any story: `?story=<place>/<id>&lang=en` |
| `index.html` | The list of stories |
| `stories/cluj-napoca/*.story.json` | The stories, in the library's format (v1) with `x-` extensions |
| `places/cluj-napoca/` | The place: its sources and the MapLibre layers of its modules (`layers.json`), and its landmark models (`maquettes.json`, `field-maquettes.json`, `osm-maquettes.json`), which the scene engine reads beside the page |
| `vendor/story-page/` | The story page (`openStoryPage`): the steps and their cards, charts and panels, the legend box (the step's key first, the sound and power keys of days 11 and 12 as in the clips, then the layers), the click on the map, day 30's pen drawings in its cards, its stylesheet and the page's overrides. The same files the OpenCity app opens a day with (its `packages/story-scene`), copied by `tools/vendor.sh`; changed there, never here |
| `vendor/` | MapLibre GL JS, PMTiles and the library and its scene engine (built from the same OpenCity package), copied by `tools/vendor.sh` |
| `tools/` | `build.mts` (makes the stories from their sources), `check.mjs` (the page's checks before a release, no browser: `OPENCITY_DIR=/path/to/source-city node tools/check.mjs`), `vendor.sh`, `maquettes.mjs` (copies the place's landmark models from the source through its public cleaner: `OPENCITY_DIR=/path/to/source-city node tools/maquettes.mjs cluj-napoca`), `serve.py` |

## Rebuild the stories from their source

```
OPENCITY_DIR=/path/to/source-city node --experimental-strip-types --no-warnings --import ./tools/register.mjs tools/build.mts cluj-napoca
```

`tools/register.mjs` lets Node find the source's own packages; without it the build stops and writes nothing. The build
applies the source's public cut (`apps/viewer/scripts/public-story-cut.ts`): a data source the place marks as not public,
its credit and the steps that stand on it are left out, as in the public app. The page's own
changes over the source (a legend label, a step's pacing) live in `vendor/story-page/page-overrides.json` (the page's own, see above) and are applied on every build.
A story's feature switches (`x-flags`: day 20's hex board, day 26's flood water) go into the page's link before the
scene engine loads, as the clip's link carries them, so the page shows what the posted clip shows.

## The stories, day by day

| Day | Story | Steps | What to look at |
| --- | --- | --- | --- |
| 1 | Trees put on the map by people | 6 | Points grown in order, a legend that follows the step |
| 2 | The lines that hold the city together | 7 | Routes drawn as ribbons over relief, contour lines |
| 3 | The city, hectare by hectare | 4 | A grid of hectares rising from the terrain, a chart beside the map |
| 4 | Where the city gathers | 11 | Rings around services, density as relief |
| 5 | What you see from Cetățuia | 8 | A sight line from a hill, the day passing from sunrise to dusk |
| 6 | Cluj on the map of its time | 11 | Historical sheets under today's city, a drawn look |
| 7 | What's around Cluj-Napoca | 12 | A ring of towns, traffic and road lights at night |
| 8 | The Cluj-Napoca where car parks are parks | 8 | A scenario on open data, a dissolve from day into night |
| 9 | The village that became a city without noticing | 7 | Florești, next to Cluj-Napoca: census counts against modeled population, the degree of urbanization |
| 10 | Ask the map | 9 | Questions answered on the map |
| 11 | The city, eyes closed | 7 | Noise estimated by road class from open data, a sea of sound over the city |
| 12 | Follow the Energy | 9 | Sun shadows, clouds, the light of the evening |
| 13 | A walk through the old town | 11 | A walking tour with stops and a quiz |
| 14 | From the Earth to where the data stops | 12 | A scale counter from the globe down to the street |
| 15 | The water you cannot see | 11 | A cross-section of the ground, labels with leaders |
| 16 | The map people make | 16 | A legend per step, circles sized by value |
| 17 | How much of a city's light is on the map? | 10 | Night lights, stars, flights |
| 18 | What the map does not know | 6 | What is missing, revealed step by step |
| 19 | What can a map know about a city's smell? | 13 | Wind flow over the terrain, seasons |
| 20 | Two kinds of hexagon maps | 5 | A board of hexagon prisms: relief, then people |
| 21 | What to do around Cluj-Napoca | 10 | Trails and protected areas, icons by kind |
| 22 | Which map of the Earth is the true one? | 9 | Projections, a graticule, Tissot's ellipses |
| 23 | Just arrived in Cluj-Napoca. Where do you eat? | 17 | Taste as relief, walking scale |
| 24 | Why is the road full? | 15 | Moving cars on the road to Florești, a model checked against a study |
| 25 | Is this a painting, or a map? | 9 | A painted sky, wind particles |
| 26 | Where does the water reach, on the official map? | 8 | Official flood zones, water reflecting the city |
| 27 | Where is the tree shade missing? | 6 | Sun shadows of trees and buildings, a chart box |
| 28 | How does Cluj-Napoca feel, season by season? | 8 | Seasons of the trees under a glass dome, snow |
| 29 | Have you ever seen Cluj as a point cloud? | 8 | An orthophoto turned into a point cloud |
| 30 | A month of map stories, behind the scenes | 19 | The month as one story; each card shows its days' pen drawings (`&desene=lista`: one under the other, at the card's width) |

One story per day of the campaign, the one its clip was made from (the list is `tools/days.json`). Day 9 is set in Florești, the town next to Cluj-Napoca.

## The data

The stories draw on open data: OpenStreetMap (ODbL), Copernicus (terrain, Urban Atlas), Overture Maps, the official
flood maps and others. Each story names its sources on screen and in its text; the place's sources are in
`places/cluj-napoca/`. The large data files and the music are served next to the pages and are not part of the code in
this repository.

The music plays inside the stories only. Each track keeps its own license (most are under the Pixabay Content License,
one is CC0) and is named with its author in the credits at the foot of the map and on the story's closing card. The
tracks are not offered for download and are not covered by this repository's licenses.

## License

Code (`story.html`, `index.html`, `tools/`): MIT, see [LICENSE](LICENSE). The story page in `vendor/story-page/`: its layout MIT (`story-page.js`, `legend.js`, `examples.css`, `place-style.js`, `popup.js`, `page-overrides.json`), its drawn panels Apache-2.0 (`card-panels.js`, `day-drawings.js`, and `scene-plugs.js`, which `story.html` hands the page: the MIT layout imports none of them), each file saying its licence in its first lines and `LICENSES.md` listing them. The scene engine in `vendor/maplibre-story-scene/`: Apache-2.0. Their `LICENSE` beside them. The stories' texts: CC BY 4.0. The data
keeps the license of its source, named in each story.
