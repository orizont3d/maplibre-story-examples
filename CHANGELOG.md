# Changelog

All notable changes to these examples are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- On a phone a story reads over the map: the map fills the screen, the step cards pass over it as they are scrolled, and
  the title, Play and "Layers and legend" sit in a bar at the top that folds. One finger scrolls the story, two move the
  map. The page itself stays still, so scrolling back up no longer reloads it (maplibre-story's layout, vendored).

### Fixed

- The scene engine keeps the same empty tuning and opacity on every render: a new object each time could render the scene
  again with nothing moving.
- A story opened in a browser without WebGL2 says so, and what to do (a recent browser with hardware acceleration on),
  instead of asking for a reload that cannot help. The message is also in Romanian (`?lang=ro`).
- Video in Firefox: a step's map arrived late or not at all (day 2, "The lines"), because the marks, the route drawing
  itself and the space kept free under the cards were set again at every frame, and the map's tiles waited behind them.
  Now a mark with nothing to draw is left alone, and the route and the cards wait for their last change to be drawn.
- Day 2, "The valley under the lines", in Story and in Video: the transit lines and the streets keep their tiles while the
  contours draw alone; they were dropped then and read again, so the map stood nearly black when they should come back.
- The sources of day 21 name the photographers of the photos shown.
- Every legend entry says its symbol: the tram, bus and train lines are drawn with a line, the services and the trees
  with a dot, the hidden canal dashed; they were shown as squares. A layer's title with nothing under it is left out.
- The landmark models (St Michael's Church, the Orthodox Cathedral, the National Theatre, the Tailors' Bastion, the
  Reformed Church, the statue and the square's objects) are back on days 14 and 28: the scene engine reads them at run
  time beside the page (`places/cluj-napoca/`), where `tools/maquettes.mjs` copies them from the source through its
  public cleaner. Outlines from OpenStreetMap (ODbL).
- "Layers and legend" draws a line with a short line in its color, width and dash, a point with a dot and an area with
  a square (maplibre-story's layout with the legend fix); the stories' keys and the place's legends say each entry's
  kind, and `tools/check.mjs` checks it (check 11).
- The reading of day 21 draws the ride's GPS line as the step scrolls (the whole line at once with reduced motion), its
  legend rows as in the Video, and the GoPro film in the step's card, muted, with its controls and caption.

## [0.1.0] - 2026-12-25

First public release.

### Added

- The first page (`index.html`): the 30 days of the #30DayMapChallenge 2026 on an interactive globe, a ring of cards
  around it; a card opens its day's story. It opens and holds on Cluj-Napoca, with its light and its name. The ordered
  list of the 30 days comes first and stays without WebGL, on a phone, with `?view=list`, and when the globe cannot run.
  Reduced motion keeps the globe still. In English and Romanian (`?lang=ro`).
- Thirty map stories, one for each day: 29 of Cluj-Napoca and one of Florești, each a `story.json` that follows the
  published story format and is played by one page (`story.html`) with `@orizont3d/maplibre-story` 0.1.0.
- Story and Video on every story: the text panel with its steps, Play, keyboard controls, a text version for screen
  readers, and a Video mode that plays the story as a short film; the "Layers and legend" box.
- Scene effects from `@orizont3d/maplibre-story-scene`: relief, light and sky by the hour, night, trees, charts,
  transitions and an ending on a globe.
- `starter/`: a story on any static host with no build; copy the folder and edit `story.json`.
- `tools/`: a local server with range requests (`tools/serve.py`) and the examples' checks (`tools/check.mjs`).
- Every source credited in its story; the code under MIT, the stories' texts under CC BY 4.0, the data under the license
  of its source.
