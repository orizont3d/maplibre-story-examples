// The page's own checks, no browser: `node tools/check.mjs [place]`. Exit 1 on any failure.
// 1. The stories folder holds the days of tools/days.json and nothing else (the index lists every file in it).
// 2. Days 20 and 24 are the posted clips' stories (20-hexagoane-cluj-stil, 24-trafic-floresti-cluj).
// 3. The feature switches a story asks for (`x-flags`) reach the page: day 20's hex board, day 26's flood water.
// 4. Day 30 in the reading: each card its own title, no hold on a map that does not move, and every drawing it shows
//    is found by the page's day-drawings.js (vendor/story-page/) and is one of the sheet's stroke files (read in data/, when it is there).
// 5. Names: no `x-giant` in a story, and none of the names of the source's export gate
//    (OPENCITY_DIR/tools/public-export/terms.json, its "names" errors) in any file of the repository, outside the files
//    that gate allows (LICENSE, THIRD_PARTY.md...) and the place's credits in the scene engine. Without OPENCITY_DIR or
//    that list the check fails.
// 6. The scene engine carries only the page's stories (the days of tools/days.json): no draft.
// 7. No data source the source marks as not public (`private: true` in its places/<place>/place.json), nor a credit
//    only such sources carry: not its file, not its credit, not a figure of it in the page's stories, a place's layers
//    or the scene engine (the source's public cut leaves them out, as in the public app). Without OPENCITY_DIR it fails.
// 8. No working note in the served files (the source's own note detector, tools/public-export/live-notes.mjs NOTE_FOUND,
//    never copied here): the stories, the places, the page's code and the scene engine. Without OPENCITY_DIR it fails.
// 9. Each page's import map comes before any module preload and any module script (a browser ignores it otherwise: on
//    25 Dec story.html was blank, its map after the scene's preload), and every bare name a page's modules import
//    (the page's own scripts, the files they import, the vendored ones) resolves through that map to a file here.
//    The modules are read with the source's lexer (its es-module-lexer, installed with its app); without it it fails.
// 11. The legend draws each entry as the map draws it: a line with a line, a point with a dot, an area with a square (the
//    source's gate, OPENCITY_DIR/packages/story-scene/src/legend-kinds.mjs, on this place's stories and layers.json).
//    A mismatch fails, and a mark a story draws itself whose entry declares no kind; without OPENCITY_DIR it fails.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { stepDrawings } from '../vendor/story-page/day-drawings.js';
import { SHOWN_RULE, SHOWN_STORY_ONLY, VIDEO_PANELS, shownStepsProblems } from '../vendor/maplibre-story/layout/story-settings.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PLACE = process.argv[2] ?? 'cluj-napoca';
const json = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
const fails = [];
const check = (ok, what) => { if (!ok) fails.push(what); };

const days = json('tools/days.json')[PLACE];
check(Array.isArray(days) && days.length > 0, `tools/days.json has no list for ${PLACE}`);
const files = readdirSync(join(ROOT, 'stories', PLACE)).filter((f) => f.endsWith('.story.json')).map((f) => f.replace(/\.story\.json$/, '')).sort();
for (const d of days ?? []) check(files.includes(d), `${d}: in tools/days.json, no stories/${PLACE}/${d}.story.json`);
for (const f of files) check((days ?? []).includes(f), `stories/${PLACE}/${f}.story.json: not a day of tools/days.json (a stale story the index would list)`);
const index = json(`stories/${PLACE}/index.json`);
check(index.length === files.length && index.every((e) => files.includes(e.id.split('/').pop())), `stories/${PLACE}/index.json does not list exactly the stories of the folder`);

if (PLACE === 'cluj-napoca') {
  for (const [day, id] of [['20', '20-hexagoane-cluj-stil'], ['24', '24-trafic-floresti-cluj']]) {
    check(days.filter((d) => d.startsWith(`${day}-`)).join() === id, `day ${day} is ${days.filter((d) => d.startsWith(`${day}-`)).join() || 'missing'}, the posted clip is ${id}`);
  }
  const flags = (id) => (existsSync(join(ROOT, 'stories', PLACE, `${id}.story.json`)) ? json(`stories/${PLACE}/${id}.story.json`)['x-flags'] ?? [] : []);
  check(flags('20-hexagoane-cluj-stil').includes('zi20-tabla'), '20-hexagoane-cluj-stil: no x-flags zi20-tabla (the hex board of the clip)');
  check(flags('26-ape-cluj').includes('apa-z26'), '26-ape-cluj: no x-flags apa-z26 (the flood water of the clip)');
  const html = readFileSync(join(ROOT, 'story.html'), 'utf8');
  check(/raw\["x-flags"\]/.test(html) && html.indexOf('raw["x-flags"]') < html.indexOf('import("./vendor/maplibre-story-scene/scene.js")'), 'story.html: the flags must go into the link before the scene engine is loaded');
  check(!/^\s*import \{ mountScene \}/m.test(html), 'story.html: the scene engine is imported statically (it would read the link before the flags are in it)');

  const s30 = json(`stories/${PLACE}/30-generic-cluj.story.json`);
  for (const lang of ['en', 'ro']) {
    const titles = s30.steps.map((s) => s.title?.[lang] ?? '');
    check(new Set(titles).size === titles.length && titles.every(Boolean), `day 30 (${lang}): the cards do not each have their own title`);
  }
  check(s30.steps.every((s) => s['x-hold'] === 0), 'day 30: a card holds the scroll on a map that does not move (x-hold must be 0)');
  const drawn = stepDrawings(s30, 'en');
  check(drawn.length === s30.steps.filter((s) => s['x-endTitle']?.drawing || s['x-endTitle']?.group).length && drawn.length >= 14, `day 30: ${drawn.length} cards with drawings`);
  for (const st of drawn) for (const it of st.items) {
    check(/^data\/cluj-napoca\/z30\/strokes-\d{2}\.geojson$/.test(it.src), `day 30 step ${st.i + 1}: ${it.src} is not a stroke file of the sheet`);
    if (existsSync(join(ROOT, 'data'))) check(existsSync(join(ROOT, it.src)), `day 30 step ${st.i + 1}: ${it.src} is missing in data/`);
    if (st.items.length > 1) check(it.label && it.note, `day 30 step ${st.i + 1}: a day of the group without its label or note`);
  }
}

// 5. the names of the source's export gate list (the same list, never copied here)
{
  const terms = process.env.OPENCITY_DIR ? join(process.env.OPENCITY_DIR, 'tools', 'public-export', 'terms.json') : '';
  const rows = terms && existsSync(terms) ? (JSON.parse(readFileSync(terms, 'utf8')).terms ?? []).filter((r) => Array.isArray(r) && r[0] === 'error' && r[4] === 'names') : [];
  check(rows.length > 0, `no list of names: set OPENCITY_DIR to the source checkout (its tools/public-export/terms.json, "names" errors)${terms ? `; read ${terms}` : ''}`);
  const names = rows.map((r) => ({ re: new RegExp(r[1], `g${(r[3] ?? '').replace(/g/g, '')}`), allow: r[5] ? new RegExp(r[5]) : null }));
  const listed = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
  check(listed.length > 0, 'no files listed by git');
  const BIN = /\.(woff2?|ttf|otf|png|jpe?g|webp|gif|ico|ktx2|basis|glb|gltf|bin|wasm|mp3|ogg|pmtiles|pdf)$/i;
  for (const f of listed) {
    const p = join(ROOT, f);
    if (BIN.test(f) || !existsSync(p) || !statSync(p).isFile()) continue;
    let text = readFileSync(p, 'utf8');
    if (/\.story\.json$/.test(f)) {
      const st = JSON.parse(text);
      check(!('x-giant' in st), `${f}: an x-giant field`);
      // a music licence names the licence and the track's id, never where its proof is kept (tools/public-story.mjs)
      check(!/certificate in |\S\/\S|\.txt\b/.test(st['x-audio']?.license ?? ''), `${f}: the music licence names a file (${st['x-audio']?.license})`);
    }
    if (f === 'vendor/maplibre-story-scene/scene.js') {
      // the places' credits (an asset's author, as the place's own credit file may name it) are the engine's place.json
      const st = text.indexOf('\tstories: {\n'), pl = text.indexOf('\n\tplaces: {', st), mo = text.indexOf('\n\tmodules: {', pl);
      check(st >= 0 && pl > st && mo > pl, `${f}: its content (stories, places, modules) not found`);
      if (st >= 0 && pl > st && mo > pl) {
        const storyPart = text.slice(st, text.indexOf('\n\tthemes: {', st));
        check(!/\n\t\t\tgiant: \{/.test(storyPart), `${f}: a story with its giant field`);
        const bundled = [...storyPart.matchAll(/\n\t\t"([0-9a-z-]+)": \{\n\t\t\tid: "\1"/g)].map((m) => m[1]);
        const pageDays = Object.values(json('tools/days.json')).flat();
        const extra = bundled.filter((id) => !pageDays.includes(id));
        check(bundled.length > 0 && extra.length === 0, `${f}: ${bundled.length} stories, ${extra.length} not of the page (a draft in the public engine): ${extra.join(', ')}`);
        text = text.slice(0, pl) + text.slice(mo);
      }
    }
    for (const { re, allow } of names) {
      if (allow && allow.test(f)) continue;
      const hits = [...new Set(text.match(re) ?? [])];
      check(hits.length === 0, `${f}: a name of the source's list (${hits.slice(0, 4).join(', ')})`);
    }
  }
}

// 7. the sources the source marks as not public, and the credits only they carry (the source's public cut)
{
  const placesDir = process.env.OPENCITY_DIR ? join(process.env.OPENCITY_DIR, 'places') : '';
  check(!!placesDir && existsSync(placesDir), 'no places to read the private sources from: set OPENCITY_DIR to the source checkout');
  const needles = [];
  for (const place of Object.keys(json('tools/days.json'))) {
    const pf = placesDir ? join(placesDir, place, 'place.json') : '';
    if (!pf || !existsSync(pf)) { check(false, `no ${pf || `places/${place}/place.json`} in the source`); continue; }
    const src = JSON.parse(readFileSync(pf, 'utf8'));
    const entries = Object.entries(src.sources ?? {});
    const open = new Set(entries.filter(([, s]) => s?.private !== true).map(([, s]) => s?.credit).filter(Boolean));
    for (const [id, s] of entries.filter(([, s]) => s?.private === true)) {
      const file = s.file ?? s.url;
      if (file) needles.push({ what: `the file of ${id}`, re: new RegExp(file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) });
      needles.push({ what: `a figure of ${id}`, re: new RegExp(`\\{${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.`) });
      if (s.credit && !open.has(s.credit)) {
        const c = s.credit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        // a credit list or a source's credit (in JSON or in the bundle), or the credit's own entry; a module's code may name it
        needles.push({ what: `the credit ${s.credit}`, re: new RegExp(`"?credits?"?:\\s*(\\[[^\\]]*)?"${c}"|"${c}":\\s*\\{`) });
      }
    }
  }
  const served = execFileSync('git', ['ls-files', '-co', '--exclude-standard', 'stories', 'places', 'vendor/maplibre-story-scene'], { cwd: ROOT, encoding: 'utf8' })
    .split('\n').filter((f) => /\.(json|js)$/.test(f));
  check(served.length > 0, 'no stories, places or scene engine files listed by git');
  for (const f of served) {
    const text = readFileSync(join(ROOT, f), 'utf8');
    for (const n of needles) check(!n.re.test(text), `${f}: ${n.what} (a source the source does not publish)`);
  }
}

// 8. the working notes, by the source's own detector
{
  const notesFile = process.env.OPENCITY_DIR ? join(process.env.OPENCITY_DIR, 'tools', 'public-export', 'live-notes.mjs') : '';
  const detector = notesFile && existsSync(notesFile) ? (await import(pathToFileURL(notesFile).href)).NOTE_FOUND : null;
  check(detector instanceof RegExp, `no note detector: set OPENCITY_DIR to the source checkout (its tools/public-export/live-notes.mjs)`);
  if (detector instanceof RegExp) {
    const re = new RegExp(detector.source, detector.flags.replace('g', ''));
    const served = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' }).split('\n')
      .filter((f) => /\.(json|js|mjs|mts|css|html|md)$/.test(f));
    for (const f of served) {
      const text = readFileSync(join(ROOT, f), 'utf8'), m = re.exec(text);
      check(!m, `${f}: a working note (${m ? text.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' ') : ''})`);
    }
  }
}

// 9. the import map: first, and every bare name through it
{
  const lexerFile = process.env.OPENCITY_DIR ? ['node_modules', 'apps/viewer/node_modules'].map((d) => join(process.env.OPENCITY_DIR, d, 'es-module-lexer', 'dist', 'lexer.js')).find((f) => existsSync(f)) : '';
  const lexer = lexerFile ? await import(pathToFileURL(lexerFile).href) : null;
  check(!!lexer, 'no module lexer: set OPENCITY_DIR to the source checkout, installed (its es-module-lexer)');
  if (lexer) {
    await lexer.init;
    const problems = (pages, read) => importMapProblems(pages, read, lexer.parse);
    // the rule's own proof: a page with its map after a preload, and one with a name its map does not have, both fail
    const sample = { 'a.html': '<link rel="modulepreload" href="m.js"><script type="importmap">{"imports":{"x":"./m.js"}}</script><script type="module">import "x";</script>',
      'b.html': '<script type="importmap">{"imports":{"x/":"./v/"}}</script><script type="module">import { y } from "y"; import "./m.js";</script>', 'm.js': 'export const m = 1;' };
    const seen = problems(['a.html', 'b.html'], (f) => sample[f] ?? null);
    check(seen.some((p) => p.startsWith('a.html') && /after/.test(p)) && seen.some((p) => p.startsWith('b.html') && /"y"/.test(p)), `the import map rule misses its own sample (${seen.join('; ')})`);
    const pages = readdirSync(ROOT).filter((f) => f.endsWith('.html'));
    check(pages.includes('story.html'), 'no story.html to read');
    for (const p of problems(pages, (f) => (existsSync(join(ROOT, f)) ? readFileSync(join(ROOT, f), 'utf8') : null))) check(false, p);
  }
}

/** What is wrong with the pages' import maps: one after a module preload or a module script, or a bare name a page's
 *  modules import that the page's map does not resolve to a file. `read(path)`: a file's text, or null. */
function importMapProblems(pages, read, parse) {
  const out = [];
  const dirOf = (f) => (f.includes('/') ? f.slice(0, f.lastIndexOf('/') + 1) : '');
  const norm = (p) => { const parts = []; for (const s of p.split('/')) { if (s === '..') parts.pop(); else if (s !== '.' && s !== '') parts.push(s); } return parts.join('/'); };
  for (const page of pages) {
    const html = read(page);
    if (html == null) { out.push(`${page}: not found`); continue; }
    const maps = [...html.matchAll(/<script\s+type=["']importmap["'][^>]*>([\s\S]*?)<\/script>/g)];
    if (maps.length > 1) out.push(`${page}: ${maps.length} import maps (one only)`);
    const at = maps[0]?.index ?? -1;
    const firstModule = Math.min(...[/<link\s[^>]*rel=["']modulepreload["']/, /<script\s[^>]*type=["']module["']/].map((re) => { const m = re.exec(html); return m ? m.index : Infinity; }));
    if (at >= 0 && firstModule < at) out.push(`${page}: the import map comes after a module preload or a module script (the browser ignores it)`);
    let imports = {};
    if (maps[0]) { try { imports = JSON.parse(maps[0][1]).imports ?? {}; } catch { out.push(`${page}: the import map is not valid JSON`); } }
    const resolveBare = (spec) => {
      if (imports[spec]) return norm(imports[spec]);
      const key = Object.keys(imports).filter((k) => k.endsWith('/') && spec.startsWith(k)).sort((a, b) => b.length - a.length)[0];
      return key ? norm(imports[key] + spec.slice(key.length)) : null;
    };
    // the page's modules: its inline module scripts, its module sources and preloads, then every file they import
    const todo = [], done = new Set();
    for (const m of html.matchAll(/<script\s([^>]*)type=["']module["']([^>]*)>([\s\S]*?)<\/script>/g)) {
      const src = /src=["']([^"']+)["']/.exec(m[1] + m[2])?.[1];
      if (src) todo.push(norm(src)); else todo.push({ inline: m[3], from: page });
    }
    for (const m of html.matchAll(/<link\s[^>]*rel=["']modulepreload["'][^>]*>/g)) { const href = /href=["']([^"']+)["']/.exec(m[0])?.[1]; if (href) todo.push(norm(href)); }
    while (todo.length) {
      const it = todo.pop();
      const file = typeof it === 'string' ? it : null;
      if (file && done.has(file)) continue;
      if (file) done.add(file);
      const text = file ? read(file) : it.inline;
      if (text == null) { out.push(`${page}: ${file} is imported and not there`); continue; }
      let specs;
      try { specs = parse(text)[0].map((i) => i.n).filter((n) => typeof n === 'string'); } catch (e) { out.push(`${page}: ${file ?? 'its module script'} does not parse (${e.message})`); continue; }
      for (const spec of specs) {
        if (/^(https?:|data:|blob:)/.test(spec)) continue;
        if (/^\.{0,2}\//.test(spec)) { todo.push(norm((spec.startsWith('/') ? '' : dirOf(file ?? page)) + spec)); continue; }
        const to = resolveBare(spec);
        if (!to) out.push(`${page}: "${spec}" (imported by ${file ?? 'its module script'}) is not in the page's import map`);
        else todo.push(to);
      }
    }
  }
  return out;
}

// 25 Dec: a reader sees the steps the posted Video plays and the checked ones (vendor/maplibre-story/layout/story-settings.js,
// the source's shared settings, the one rule of the page and the scene engine): the source's story files of this
// place's days pass its gate, and the scene engine carries the rule (an engine built before it shows every step, and the
// page, which follows its engine, shows them too)
{
  const src = process.env.OPENCITY_DIR ? join(process.env.OPENCITY_DIR, 'stories') : '';
  check(!!src && existsSync(src), 'no story files to read the steps from: set OPENCITY_DIR to the source checkout (its stories/)');
  if (src && existsSync(src)) {
    const stories = days.filter((id) => existsSync(join(src, `${id}.json`))).map((id) => ({ ...JSON.parse(readFileSync(join(src, `${id}.json`), 'utf8')), id }));
    check(stories.length === days.length, `steps: ${days.length - stories.length} days of tools/days.json have no story file in ${src}`);
    const ofDays = (o) => Object.fromEntries(Object.entries(o).filter(([id]) => days.includes(id)));
    // the steps the Video played, and the panels of a card it showed (VIDEO_PANELS), for this place's days
    for (const p of shownStepsProblems(stories, ofDays(SHOWN_STORY_ONLY), ofDays(VIDEO_PANELS))) check(false, `steps: ${p}`);
  }
  const engineDir = join(ROOT, 'vendor', 'maplibre-story-scene');
  const engine = existsSync(engineDir) && readdirSync(engineDir).filter((f) => f.endsWith('.js')).some((f) => readFileSync(join(engineDir, f), 'utf8').includes(SHOWN_RULE));
  const storyOnly = files.filter((id) => json(`stories/${PLACE}/${id}.story.json`).steps.some((st) => st['x-video'] === false));
  check(engine || !storyOnly.length, `steps: the scene engine (vendor/maplibre-story-scene) shows the steps the Video leaves out (${storyOnly.join(', ')}): it was built before ${SHOWN_RULE}; rebuild it from the source's public export`);
}

// 11. the legend's symbols follow the geometry (the source's gate)
{
  const gate = process.env.OPENCITY_DIR ? join(process.env.OPENCITY_DIR, 'packages', 'story-scene', 'src', 'legend-kinds.mjs') : '';
  const lk = gate && existsSync(gate) ? await import(pathToFileURL(gate).href) : null;
  check(!!lk, `no legend gate: set OPENCITY_DIR to the source checkout (its packages/story-scene/src/legend-kinds.mjs)${gate ? `; read ${gate}` : ''}`);
  if (lk) {
    const stories = files.map((id) => lk.fromLibraryStory(json(`stories/${PLACE}/${id}.story.json`)));
    const { fail } = lk.legendKindProblems(stories, { [PLACE]: json(`places/${PLACE}/layers.json`) });
    for (const f of fail) check(false, `legend: ${f}`);
  }
}

if (fails.length) { console.error(`FAIL (${fails.length})\n${fails.map((f) => `  ${f}`).join('\n')}`); process.exit(1); }
console.log(`PASS ${PLACE}: ${files.length} stories, the days of tools/days.json`);
