# Starter: a map story in one folder

No build, no install. The files:

| File | What it is |
|---|---|
| `story.json` | your story: the steps, each with a camera, a title, a text and the layers it shows ([the format](https://github.com/orizont3d/maplibre-story#the-story-format-v1)) |
| `style.json` | your map: its sources (your data) and how each layer is drawn (a [MapLibre style](https://maplibre.org/maplibre-style-spec/)) |
| `data/capitals.geojson` | your data: here four points, as an example |
| `index.html` | the page: the map, the steps beside it, Tour, the keyboard |
| `lib/` | the story library ([maplibre-story](https://github.com/orizont3d/maplibre-story), MIT) |

1. Copy this folder.
2. Edit `story.json`. Editors that read JSON Schema (VS Code, for one) check it as you type, from its `$schema` line.
3. Serve the folder from any static host (GitHub Pages, Netlify, Cloudflare Pages), or locally: `npx serve .`

## Your own data

1. **Put the file in `data/`.** GeoJSON is the simplest (QGIS: right click on the layer, Export, Save Features As,
   GeoJSON, CRS EPSG:4326). Large data: [PMTiles](https://docs.protomaps.com/pmtiles/) (one file, served as is).
2. **Name it in `style.json`**, under `sources`: `"my-data": { "type": "geojson", "data": "data/your-file.geojson" }`.
   Write who made the data in `attribution`: it shows in the map's corner.
3. **Draw it**: add a layer to `layers`, with `"source": "my-data"` and a type (`circle` for points, `line`, `fill` for
   areas, `symbol` for labels). The three `my-...` layers at the end of `style.json` are examples; the
   [style reference](https://maplibre.org/maplibre-style-spec/layers/) lists every property. To draw the style by
   hand in a visual editor, open `style.json` in [Maputnik](https://maplibre.org/maputnik/).
4. **Use it in the steps**: in `story.json`, a step's `layers` names a layer of the style by its `id`, then
   `visible`, `opacity` (0 to 1) or `filter`. Here each step rings its own capital:
   `"my-capital-now": { "filter": ["==", ["get", "name"], "Berlin"] }`. A state holds from its step on.
   The story finds the map through its first lines: `"x-style": "style.json"`.

The base map here is MapLibre's demo map (countries, coastlines). Any other base map works the same way: its style
replaces `style.json`, and your source and layers go into it.

Opening `index.html` straight from the disk (`file://`) does not work: browsers do not let a page read `story.json`
that way. MapLibre GL JS comes from jsDelivr; to host it yourself, copy its files next to the page and change the two
links in `index.html`.

The relief, the light by the hour, the trees and the other effects of the 30 stories in this repository come from the
optional scene engine ([maplibre-story-scene](https://github.com/orizont3d/maplibre-story-scene)); this starter shows
the library alone.
