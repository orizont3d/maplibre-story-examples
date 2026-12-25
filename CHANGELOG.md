# Changelog

All notable changes to these examples are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
