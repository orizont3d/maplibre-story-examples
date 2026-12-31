# Browser testing

What to check by hand on the pages (`./tools/serve.py 8766`, then open the address in the README). Each change adds a
section.

## Landmark models at run time, legend symbols by geometry, the ride in the reading (26 Dec)

The scene engine reads the landmark models beside the page (`places/cluj-napoca/maquettes.json`,
`field-maquettes.json`, `osm-maquettes.json`, copied by `tools/maquettes.mjs` through the source's public cleaner); the
legend draws a line with a line and a point with a dot (maplibre-story's layout with the legend fix); the reading draws
day 21's ride. Automatic first: `OPENCITY_DIR=/path/to/source-city node tools/check.mjs cluj-napoca` and `floresti`:
both `PASS` (check 11 is the legend gate).
1. `story.html?story=cluj-napoca/28-glob-cluj` and `14-borges-cluj`: the detailed models in Piata Unirii (St Michael's
   with its tower, the statue, the lamps and planters). DevTools Network: the three maquette files load from
   `places/cluj-napoca/`, no 404.
2. `story.html?story=cluj-napoca/05-vederea-cluj&s=2`: the scan a short cyan line, the eye an orange dot.
3. `story.html?story=cluj-napoca/16-colaborativ-cluj&s=11`: the boundary a dashed line; `19-miros-cluj&s=1`: dots and
   a ring line.
4. `story.html?story=cluj-napoca/21-osm-cluj-v6&s=3`: the cyan ride line grows as the step scrolls (whole at once
   with reduced motion), "My ride, October 2024" first in "Layers and legend"; the GoPro film in the card, muted, with
   its controls (Tab, Space), its caption under it; its credit only in the footer. Video mode: the same line and words.
FAIL: a model missing that the OpenCity app shows on the same step, a line or a point drawn as a square, the film
playing by itself or with sound.

## The page layout from the story library, the engine rebuilt from the public export (25 Dec)

The page (cards, Story and Video, the dots, "Layers and legend", the shared settings) now loads from
`vendor/maplibre-story/layout/` (maplibre-story 0.1.0); `vendor/story-page/` keeps only the scene's plugs and the
place files. The scene engine (`vendor/maplibre-story-scene/`) is rebuilt from the source's public export, with the
public services only (no own mirror host), and ships its types (`scene.d.ts`). Automatic first:
`OPENCITY_DIR=/path/to/source-city node tools/check.mjs cluj-napoca` and `floresti`: both `PASS`.
1. `story.html?story=cluj-napoca/16-colaborativ-cluj&lang=ro`: 8 steps ("Pasul 1 din 8"), as in the section below
   after the rebuild; the base map and the relief draw (DevTools Network: no request to a `workers.dev` host).
2. `story.html?story=cluj-napoca/16-colaborativ-cluj&lang=en`, step 2: one relief line; step 4: "250 lei or more".
3. `story.html?story=cluj-napoca/01-copacii-cluj&lang=en`, step 5: no feature card; days 20 and 26: the relief factor
   their key says.
4. DevTools Network: no request to `vendor/story-page/story-page.js`, `legend.js`, `story-settings.js` or
   `examples.css` (they are gone); `vendor/maplibre-story/layout/story.css` loads.
FAIL: any change of look against the OpenCity app on the same day and step (other than the loading screen, the list
and the header), a step the Video leaves out, a 404 in the console.

## The card's panels, the legend's relief and numbers, the boxes over the cards (vendor/story-page/, 25 Dec)

`./tools/serve.py 8766`. Automatic first: `OPENCITY_DIR=/path/to/source-city node tools/check.mjs` (the steps line FAILS
until the scene engine is rebuilt, as in the next section; nothing else fails).
1. `http://127.0.0.1:8766/story.html?story=cluj-napoca/01-copacii-cluj&lang=en`, step 5 ("What we don't know"): the
   card has no OpenStreetMap tree card ("node ...", "Species: unknown"), as the Video had none; the step is there.
2. `?story=cluj-napoca/06-vintage-cluj&lang=en`, step 5: "Layers and legend" has one relief line, the same number as
   the map's foot ("relief ×2.6" in both); no faded line in large letters behind the box.
   `?story=cluj-napoca/20-hexagoane-cluj-stil` step 1 and `?story=cluj-napoca/26-ape-cluj` step 2: the key's own factor
   ("mean height x3", "Relief ×1.3.") once, no "relief ×" line under it.
3. `?story=cluj-napoca/16-colaborativ-cluj&lang=en`, the step "Among the largest cities": the legend says "250 lei or
   more" (a number, no `{budget_cities.b3}`).
4. The same story, step "On average": the comparison chart (497 vs 156 lei) and under it the budget shares, each in its
   own shape, nothing stretched sideways.
5. Scroll so a card passes under the "Map story" box at the top left and under the legend: nothing shows through them.
6. The same story, step "Among the largest cities", at 1280 x 720 and 2560 x 1440: the cities' bars as wide as the card,
   their names readable (12 px or more), the card taller than before; the profile panels' heights (day 21) 12 px or more.
Steps 2 and 4 need the scene engine rebuilt from the source's public export (the relief the map draws and the charts'
copies are the engine's): before it, step 2 still shows the step's own relief and step 4 the old copy.
FAIL: a panel the Video did not show, two relief lines or two numbers, a `{...}` in any text, a stretched chart, a card
seen through a box.

## Only the Video's steps in the reading (vendor/maplibre-story/layout/story-settings.js, 25 Dec)

`./tools/serve.py 8766`. Automatic first: `OPENCITY_DIR=/path/to/source-city node tools/check.mjs`. Until the scene
engine is rebuilt from the source's public export, it FAILS on purpose ("the scene engine ... shows the steps the Video
leaves out"): the engine vendored before the rule shows every step, and the page follows its engine.
1. Before the rebuild: `http://127.0.0.1:8766/story.html?story=cluj-napoca/16-colaborativ-cluj&lang=ro` shows its 16
   steps as before; DevTools console: one warning, "the scene does not hide the steps the Video leaves out".
2. After the rebuild: the same link shows 8 steps ("Pasul 1 din 8"), no "Spațiile verzi pe cartiere" card; the check
   prints `PASS`.
FAIL: a page with fewer cards than its map's steps (the page and the engine on different steps).

## No sentence twice in one card (vendor/story-page/, 25 Dec)

`./tools/serve.py 8766`. Automatic first: `OPENCITY_DIR=/path/to/source-city node tools/check.mjs` prints `PASS`.
1. `http://127.0.0.1:8766/story.html?story=cluj-napoca/18-null-cluj&lang=ro`, step 6: the bold lead says "Null nu e
   zero..." and "Știi când a fost construită o clădire? Adaugă anul în OpenStreetMap."; under it only "E o pagină pe care
   n-a scris-o încă nimeni.". `&lang=en`: only "It is a page no one has written yet.".
2. Day 23 step 12 (`?story=cluj-napoca/23-gust-cluj&lang=en`): the text no longer repeats "We counted the places. We
   drew the dish. The taste is yours to find."
3. Days 24, 25, 28: a card whose text was its lead shows the lead only, no empty paragraph under it.
FAIL: a sentence twice in one card, an empty paragraph, a sentence lost that was only in the text.

## The cards in the video's card, the step on the scroll (vendor/story-page/, 25 Dec)

1. `story.html?story=cluj-napoca/18-null-cluj&lang=ro`: the story's header card, the step cards and the legend box in
   the video's cream (its panel at 90 %), rounded, with a soft shadow; every text readable. Day 02: dark cards.
   (Until the scene engine is rebuilt the colours come from the theme's own variables: the same glass, the muted text
   and the key a little darker where they need it for contrast.)
2. Day 30, scrolling slowly through its tall cards and stopping anywhere: the resting card, the counter, the dots and
   the link say the same step.

## The import map first (story.html, 25 Dec)

1. `story.html?story=cluj-napoca/02-liniile-cluj&s=2`: the story opens (it was blank: the import map came after the
   scene's preload and the browser ignored it); the console has no "Import maps are not allowed" and no "bare
   specifier" error.
2. `index.html`: the list as before.

## The step, the year and the cards' surface (vendor/story-page/, 25 Dec)

1. `story.html?story=cluj-napoca/18-null-cluj&lang=en`, scrolled to the very end: the card "Step 6 of 6", the counter
   "06 / 06" and the sixth dot are one step; the link ends in `&s=6#step-6`. Back at the top: "01 / 06", no `s`.
2. The same story, `&s=3` in the link: the page opens on the third step (no flight from the first); scrolling writes
   `s` (from 1) and `#step-N` as you go.
3. Day 18 and day 16: no big year box over the map; the year is in the step's card ("Year on the map" / "Anul pe
   hartă"), moving with the scroll and standing still when the scroll stops. Day 3 (the epoch bar): its year in the card.
   Note: the year box off the map, the year in the cards of days 16 and 18 and the scroll driving day 18's 3D rise
   come with the scene engine's next build (`vendor/maplibre-story-scene/`); until then those two days show the box as
   before and no year in the card. Day 3's year in the card is there now.
4. Cards on the map (notes, labelled plates) and the step cards, the legend box: one background colour. Look at a light
   story (18 or 30) and a dark one (02).
5. The licence lines: each file of `vendor/story-page/` says its licence in its first lines (MIT or Apache-2.0), as
   `vendor/story-page/LICENSES.md` lists them.
6. The step cards and the legend box: a thin border all round in the theme's line colour, 8 px corners, the step card's
   left edge thicker (the key colour on the step that is on); on a phone the sheet's cards square. "Stories" at the top
   of the panel as before; the cards' panels (days 16, 21, 22, 23, 14's scale) and day 30's drawings as before.

## The story page from the shared package (vendor/story-page/)

The page's code (the steps, their cards, charts and panels, the legend box, Story and Video) now comes from
`vendor/story-page/`, the same files the OpenCity app opens a day with. Nothing should look or move differently.

1. `story.html?story=cluj-napoca/01-copacii-cluj`: the page opens as before; scrolling plays the bloom, the card's
   chart grows with it; "Layers and legend" at the top right.
2. `story.html?story=cluj-napoca/30-generic-cluj&lang=ro`: every text Romanian ("Povești", "Pasul 1 din 19", "Redă");
   day 30's handwriting font is there (the drawn captions in the cards).
3. `story.html?story=cluj-napoca/21-osm-cluj-v6`: the card panels with data as before.
4. "Play" / "Redă": the clip plays and closes back on its step.
5. The browser's console: no error, no 404 (the page's files load from `vendor/story-page/`, the font from `fonts/`).

## First version

1. `index.html` lists the 29 Cluj-Napoca stories, each with its day and title; every link opens its story.
2. Any story, in English and with `&lang=ro`: the map opens on the first step, the cards follow the steps on scroll and
   in Play; the legend shows only on the steps that have one, and the last step has none.
3. Day 12 (`12-energia-cluj`): the power lines are drawn at three widths (lines, cables, minor lines), the legend says
   "width = kind" and names no voltage; step 2 reads "The substation, in the east" (RO "Stația, în estul orașului").
4. A story with music (day 1, for instance): Play starts the track; the sound button mutes it and the choice holds on
   the next story. The track's credit is in the credits at the foot of the map and on the closing card. There is no
   download link for the track anywhere on the page.
5. The credits at the foot of the map: each credit once ("© OpenStreetMap contributors" not repeated).
6. Keyboard only: Tab reaches Play, the sound button and the map's zoom, zoom-out and whole-map buttons; the focus
   ring shows on each. With "reduce motion" on, the whole-map button moves the map at once.
7. DevTools console: no errors on load and through a whole Play; the Network tab shows no request to a missing file.

## The sound and power legends, the car parks' bar

1. Day 11 (`11-sunet-cluj`), EN and RO, every step: the legend opens with the clip's own key: the estimate's 5 dB
   bands from 45 to 80 dB with the railway line (steps 1-6; steps 2 and 6 also say "Marked on the scale: 70 dB",
   step 4 "53 dB"); the last step has no key. The noise modules below show their titles only.
2. Day 12 (`12-energia-cluj`), steps 1-6: "Power lines (OpenStreetMap)" with three gold lines of three widths (line,
   cable, minor line) and the pulses note; steps 7-8 add the roofs' swatch. No voltage anywhere.
3. Day 8 (`08-utopia-cluj`), step 4: in the green's bars, the car parks' bar is the map's green (#6fdc4f), not gray.
4. The scene's text carries no working note.

## Day 12: no city-wide roof potential in GWh on the turn

1. `story.html?story=cluj-napoca/12-energia-cluj&lang=en`, step 8 ("The turn"): the pulses flow back, the line "60% of the
   roof, 200 W/m², 1,111 kWh/kWp (PVGIS, 12° south)", then the city hall's counter; no large "GWh per year" figure.
   `&lang=ro` the same.
2. FAIL: a GWh figure or an empty figure box on that step.

## Day 24 (Florești), in the bundled scene: "in this scenario" on the level of service

The pages do not show day 24 Florești; only the copy of the app's stories inside `vendor/maplibre-story-scene/scene.js`
changes ("In this scenario, most crossings: ..." / "În acest scenariu, majoritatea: ..."). Nothing to see on the pages.

## Day 12: the turn without the removed figure's assumptions

1. `story.html?story=cluj-napoca/12-energia-cluj&lang=en`, step 8 ("The turn"): the text ends "Illustrative, not measured.";
   on screen "The city that consumes could produce.", then the city hall's counter at 6.8 s; no "60% of the roof, 200 W/m²,
   1,111 kWh/kWp" line at 2.8 s. `&lang=ro` the same.
2. FAIL: "60%", "200 W/m²" or "kWh/kWp" on that step.

## Day 12 in the bundled scene: how to read ends on the counter

Only the copy of the app's story inside `vendor/maplibre-story-scene/scene.js` changes ("The city hall's counter is a
cumulative total in MWh."); the pages do not show How to read. Nothing to see on the pages.

## Days 20 and 24 are the posted clips' stories; days 20 and 26 with their clip's switches; day 30's drawings in the cards

`./tools/serve.py 8766`, then `http://127.0.0.1:8766/`. Automatic first: `OPENCITY_DIR=/path/to/source-city node tools/check.mjs` prints `PASS cluj-napoca: 29 stories`.
1. `index.html`: day 20 is "Two kinds of hexagon maps" (5 steps), day 24 "Why is the road full?" (15 steps); "The city on
   hexagons" and "A day in the life of the network" are not in the list.
2. Day 20: `http://127.0.0.1:8766/story.html?story=cluj-napoca/20-hexagoane-cluj-stil`. The address gains `&f=zi20-tabla` as the page
   opens; Play: the tray of hexagon prisms rises (relief, then people) as in the posted clip.
3. Day 26: `http://127.0.0.1:8766/story.html?story=cluj-napoca/26-ape-cluj`. The address gains `&f=apa-z26`; on the official water steps
   the depth classes and the wet bank show as in the posted clip. A link that already has `f=` keeps it and gets the story's flag once.
4. Day 24: `http://127.0.0.1:8766/story.html?story=cluj-napoca/24-trafic-floresti-cluj`: the cars on the road to Florești, the cards
   of the posted clip; the last three cards' first lines come after the camera starts.
5. Day 30: `http://127.0.0.1:8766/story.html?story=cluj-napoca/30-generic-cluj` (and `&lang=ro`). Scroll: every card has its own
   title ("Day 1 · Points", "Days 2, 3, 4: The first sixteen days", "The answer"...); the cards of days 1, 11, 12, 15, 24, 28 show
   that day's pen drawing on the cream paper; the group cards show their 2 or 3 days side by side, each with its label in the
   hand lettering ("Day 02 · Lines") and its note under it. The scroll does not stop on a card (no hold: the map does not move).
   Day 17 (in "Days 17, 18, 19") is drawn in light ink on its night plate.
6. The same with `&desene=lista`: each drawing at the card's width, one under the other; the drawing's own words (e.g. day 3's
   "FIRST BUILT-UP / before 1975 ...") show on it, never under 12 px. In the side by side layout they show only on a drawing wide enough.
7. Keyboard and screen reader: each drawing is an image named "Day 02 · Lines: From the river outward..." (the single days by
   their alt text); its words on the drawing are not read twice. Reduced motion: nothing moves (the drawings are still).
8. DevTools Network: the stroke files `data/cluj-napoca/z30/strokes-NN.geojson` load as their cards come near, each once; no 404.
FAIL: a card with the story's title again; a drawing cut or stretched (the 16:9 frame); words overlapping each other on a
drawing; a wash that hides the ink; an error in the console.

## Only the page's stories in the scene engine

`./tools/serve.py 8766`. Automatic first: `OPENCITY_DIR=/path/to/source-city node tools/check.mjs` prints `PASS`; without
`OPENCITY_DIR` it fails (it never passes without the source).
1. The last card of any story (day 1: `http://127.0.0.1:8766/story.html?story=cluj-napoca/01-copacii-cluj`; day 19:
   `http://127.0.0.1:8766/story.html?story=cluj-napoca/19-miros-cluj`; day 9: `http://127.0.0.1:8766/story.html?story=floresti/09-urban-rural-floresti`):
   the card ends with the story's own text, no other line under it.
2. Every story still opens and plays as before (the scene engine holds only the stories of `tools/days.json`).
   DevTools console: no error on load.
3. The credits at the foot of the map still name the textures' author on day 20 (an asset's credit, kept as the license asks).

## Day 11 without the city's official noise map

`./tools/serve.py 8766`. Automatic first: `OPENCITY_DIR=/path/to/source-city node tools/check.mjs` prints `PASS` (it fails
on a source the source marks as not public, its file or its credit, in a story, a place's layers or the scene engine, and
on a working note left in any served file). Day 24's music credit names the track and its license only.
1. `http://127.0.0.1:8766/story.html?story=cluj-napoca/11-sunet-cluj&lang=en` (and `&lang=ro`): 7 steps, the last one
   "What do you hear?"; no "Grigorescu, side by side" and no "Two maps, one question" step; the index shows day 11 with 7 steps.
2. The credits at the foot of the map, on every step and in Video mode: the noise estimate and OpenStreetMap, never the
   city's noise map.
3. Video mode plays the 7 steps to the end; the cover is still "A sea of sound" (step 5).
4. DevTools Network: no request for `noise-pa` or `noise-agree`; console: no error.
FAIL: an official noise step, a credit to the city's noise map, a request for its files.

## The map arrives with the step in Video (Firefox)

`./tools/serve.py 8766`, in Firefox and in Chrome, a wide window (2560 x 1440 if possible).
1. `http://127.0.0.1:8766/story.html?story=cluj-napoca/02-liniile-cluj&lang=en`, press Video: at the start of steps 3, 4 and 6
   the map fills the frame within about two seconds; the line draws itself without stops in step 1 and 2; no label under a card.
2. Pause in the middle of the line, then play again: the line goes on from where it stopped.
3. `http://127.0.0.1:8766/story.html?story=cluj-napoca/24-trafic-floresti-cluj&lang=en` and
   `http://127.0.0.1:8766/story.html?story=cluj-napoca/25-particule-cluj&lang=en`, Video: the queues, the bars, the clicks and the
   stars appear at their own second, as before.
4. `http://127.0.0.1:8766/story.html?story=cluj-napoca/21-osm-cluj-v6&lang=en` (and `&lang=ro`): the sources end with
   "Photos: Alexa Cristina, Partonez" and the music.
5. Day 2, step 4, in Story and in Video: the contours draw alone, no street and no line under them; from about the seventh
   second the transit lines and the streets come back over fainter contours, and stay. Then step 5, then back to step 4.
FAIL: an empty or half drawn map more than two seconds into a step; a nearly black map at the end of step 4; a mark missing on
days 24 or 25; other photographers.

## A browser without WebGL2

1. Start Chrome with `--disable-3d-apis --user-data-dir=/tmp/no-webgl` and open
   `http://127.0.0.1:8766/story.html?story=cluj-napoca/13-interactiuni-cluj&lang=en` (then `&lang=ro`): the message says that
   the map needs WebGL2 and links the list of stories. The list (`index.html`) opens and works.
2. The same address with a wrong story name: the message still asks for a reload.
FAIL: an empty page, or a request to reload in the first case.

## A story on a phone

On a phone, or `./tools/serve.py 8766` and a window of 390 x 844 with touch: open day 2, day 14 and day 17 with `&lang=ro`.
1. The map fills the screen; the bar at the top shows the title, Play and the step, and opens and folds with the arrow.
2. One finger scrolls the cards over the map; two fingers move the map. Scrolling back up past the first card does not
   reload the page, and no strip shows under the map.
3. No text is cut at the right, no button lies over another, "Layers and legend" opens from the bar.
4. Turn the phone: the story stays on its step.
FAIL: a panel over half of the screen; dots over the buttons; a page that reloads; a map that keeps drawing with nothing moving.
