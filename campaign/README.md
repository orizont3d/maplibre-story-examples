# The first page: the 30 days on the globe

`index.html` is the page of the #30DayMapChallenge 2026: the 30 days of the month, each opening its story in
`story.html`.

- **First, with no script:** the list of the 30 days (thumbnail, day, theme, title), each a link to
  `story.html?story=<place>/<id>&lang=en`, over a still of the globe. A phone keeps this list.
- **Then, on a wide window with WebGL:** the globe of the OpenCity start page and its ring of the 30 days, the same
  code (built from the OpenCity source, `packages/story-scene/src/start/`): the globe turns with the mouse or a finger,
  a click or Enter on a card opens its day's story, the arrow keys walk the days and turn the ring (one tab stop),
  Home and End go to day 1 and day 30. "The days as a list" opens `?view=list`. The globe opens and holds on
  Cluj-Napoca, the city of the month's stories, with its light and its name, as at the end of the clips; the name opens
  the list.
- **Reduced motion** (`prefers-reduced-motion`): nothing moves, the city's light is steady and the cards do not grow.
- **No WebGL, an error or a lost context:** the globe goes and the list stays, the still of the globe behind it.
- `?lang=ro`: in Romanian, the stories too.

| File | What it is |
| --- | --- |
| `campaign.js` | 3 KB: decides whether the globe comes (a wide window, WebGL, not `?view=list`) and loads it only then |
| `js/` | the globe, the ring and React (about 280 KB compressed), loaded after the first screen |
| `campaign.css` | the globe's and the ring's stylesheet, loaded with them |
| `LICENSE`, `THIRD_PARTY.md` | the built code's license (Apache-2.0) and the bundled packages' licenses (three, React and others), with their texts |
| `SOURCE.json` | the source files this build was made from, with their hashes (the source checks they are its own) |
| `assets/`, `start/`, `brand/` | the thumbnails, the still, the link preview, the globe's poster and the signature (copied by the build, committed with the page) |

The globe reads its textures from `textures/` (served next to the pages, as for the stories). The page, `campaign/` and
the pictures come from one build in the OpenCity source (`tools/30dmc/glob/build.mts`, with its checks in `check.mjs`
beside it: the 30 days and their links, the keyboard, reduced motion, no WebGL, a lost context, a phone, axe).

The globe's sources are credited once, at the foot of the page.
