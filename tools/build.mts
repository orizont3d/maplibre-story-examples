// Builds the examples from a source city's stories (a local checkout, read only, given by OPENCITY_DIR):
//   stories/<place>/<id>.story.json   a maplibre-story story (camera, texts, layer states per step)
//   places/<place>/layers.json        the MapLibre sources and layers of the modules the stories use, with their legends
//   docs/CONFIGURARE.md               what each story asks for that the story format does not cover yet
// Run: OPENCITY_DIR=... node --experimental-strip-types tools/build.mts [place]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { publicStory } from './public-story.mjs';

const SRC = process.env.OPENCITY_DIR;
if (!SRC || !existsSync(join(SRC, 'stories'))) { console.error('OPENCITY_DIR must point to the source checkout'); process.exit(1); }
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PLACE = process.argv[2] ?? 'cluj-napoca';

type Lang = 'en' | 'ro';
type Txt = Partial<Record<Lang, string>> | string | undefined;
const json = (p: string) => JSON.parse(readFileSync(p, 'utf8'));

// the theme with its parents merged in (extends), as the source viewer resolves it
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const merge = (a: unknown, b: unknown): unknown => (isObj(a) && isObj(b) ? Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, k in b ? merge(a[k], b[k]) : a[k]])) : b ?? a);
const themeCache = new Map<string, any>();
function theme(id: string): any {
  if (themeCache.has(id)) return themeCache.get(id);
  const p = join(SRC!, 'themes', id, 'theme.json');
  if (!existsSync(p)) return null;
  const raw = json(p);
  const t = raw.extends ? merge(theme(raw.extends), raw) : raw;
  themeCache.set(id, t);
  return t;
}

// the source's public cut (apps/viewer/scripts/public-story-cut.ts, the public app's own): the place's sources marked
// `private: true`, the credits only they carry and the steps that stand on them (tools/public-export/example.json
// `storyEdits`) are left out of what the page is built from; a source without it stops the build (tools/check.mjs 7)
const CUT_FILE = join(SRC, 'apps', 'viewer', 'scripts', 'public-story-cut.ts');
if (!existsSync(CUT_FILE)) { console.error(`the source has no public cut (${CUT_FILE}): nothing written`); process.exit(1); }
const cut = await import(pathToFileURL(CUT_FILE).href);
const cutConfig = cut.readCutConfig(), cutContext = cut.repoContext(SRC);
const place = cut.cutPlace(json(join(SRC, 'places', PLACE, 'place.json')));
// the source's own note cleaner (tools/public-export/live-notes.mjs, never copied here): a working note left in a text
// is reworded or dropped as in the public app; a source without it stops the build (tools/check.mjs 8)
const NOTES_FILE = join(SRC, 'tools', 'public-export', 'live-notes.mjs');
if (!existsSync(NOTES_FILE)) { console.error(`the source has no note cleaner (${NOTES_FILE}): nothing written`); process.exit(1); }
const { cleanStory } = await import(pathToFileURL(NOTES_FILE).href);
// only the campaign's days (tools/days.json): one story per day, the one its clip was made from (day 20 is
// 20-hexagoane-cluj-stil and day 24 24-trafic-floresti-cluj, the posted clips; the other variants stay in the source)
const DAYS: string[] = json(join(ROOT, 'tools', 'days.json'))[PLACE] ?? [];
const storyFiles = readdirSync(join(SRC, 'stories')).filter((f) => f.endsWith('.json') && DAYS.includes(f.replace(/\.json$/, ''))).sort();
if (storyFiles.length !== DAYS.length) throw new Error(`stories missing in the source: ${DAYS.filter((d) => !storyFiles.includes(`${d}.json`)).join(', ')}`);
const cutStories = new Map<string, any>(), cutProblems: string[] = [];
for (const f of storyFiles) {
  const r = cut.cutStory(json(join(SRC, 'stories', f)), { ...cutContext, edit: cutConfig.storyEdits[f.replace(/\.json$/, '')] });
  cutProblems.push(...r.problems.map((x: string) => `${f}: ${x}`));
  cutStories.set(f, r.story);
}
if (cutProblems.length) { console.error(`the public cut fails, nothing written:\n${cutProblems.map((x) => `  ${x}`).join('\n')}`); process.exit(1); }

const modCache = new Map<string, any>();
async function mod(id: string): Promise<{ m: any; error?: string }> {
  if (modCache.has(id)) return modCache.get(id);
  const p = join(SRC!, 'modules', id, 'index.ts');
  let out: { m: any; error?: string };
  if (!existsSync(p)) out = { m: null, error: 'no module file' };
  else try { out = { m: (await import(pathToFileURL(p).href)).default }; } catch (e) { out = { m: null, error: String((e as Error).message).split('\n')[0] }; }
  modCache.set(id, out);
  return out;
}

const report: string[] = [];
const sources: Record<string, unknown> = {};
const layers: Record<string, unknown[]> = {};
const legends: Record<string, unknown> = {};
const modTitle: Record<string, unknown> = {};
const failed = new Map<string, string>();
// the page's own changes over the source: one file with the OpenCity app's (vendor/story-page/, from its
// packages/story-scene; tools/vendor.sh); a missing file stops the build
const OVERRIDES_FILE = join(ROOT, 'vendor', 'story-page', 'page-overrides.json');
if (!existsSync(OVERRIDES_FILE)) throw new Error(`the page's overrides are missing: ${OVERRIDES_FILE} (tools/vendor.sh)`);
const OVERRIDES: { legends?: Record<string, Record<string, object>>; steps?: Record<string, Record<string, object>>; paint?: Record<string, object> } =
  JSON.parse(readFileSync(OVERRIDES_FILE, 'utf8'))[PLACE] ?? {};
const KNOWN = new Set(['cam', 'duration', 'text', 'title', 'modules', 'fly', 'credits', 'sub', 'short', 'hold', 'theme', 'clip']);

// MapLibre's limits: zoom 0 to 24, pitch 0 to 85; a camera of the source engine past them is brought inside and reported
const clamped: string[] = [];
const cam = (c: number[], where: string) => {
  const zoom = Math.min(24, Math.max(0, c[2]!)), pitch = Math.min(85, Math.max(0, c[4] ?? 0));
  if (zoom !== c[2] || pitch !== (c[4] ?? 0)) clamped.push(`${where}: zoom ${c[2]} -> ${zoom}, pitch ${c[4] ?? 0} -> ${pitch}`);
  return { center: [c[0], c[1]], zoom, bearing: c[3] ?? 0, pitch };
};
const credit = (keys: string[] | undefined, lang: Lang) => (keys ?? []).map((k) => place.credits?.[k]?.[lang] ?? place.credits?.[k]?.en ?? place.credits?.[k] ?? k).filter((x: unknown) => typeof x === 'string');

// the numbers in the texts ({transit.line_numbers}), filled from the place's manifest as the source viewer does
const { fillNumbers } = await import(pathToFileURL(join(SRC, 'packages/data/src/manifest.ts')).href);
const manifestPath = join(SRC, 'data', PLACE, 'manifest.json');
const manifest = existsSync(manifestPath) ? json(manifestPath) : null;
const fill = (t: Txt): Txt => {
  if (!t) return t;
  if (typeof t === 'string') return fillNumbers(t, manifest, 'en');
  return Object.fromEntries(Object.entries(t).map(([l, v]) => [l, typeof v === 'string' ? fillNumbers(v, manifest, l as Lang) : v]));
};
// the step's body as the source shows it: the text without its title repeated at its start
const body = (text: Txt, title: Txt): Txt => {
  if (!text || typeof text === 'string' || !title || typeof title === 'string') return text;
  return Object.fromEntries(Object.entries(text).map(([l, v]) => {
    const tl = (title as Record<string, string>)[l]; if (!tl || typeof v !== 'string') return [l, v];
    const rest = v.replace(new RegExp(`^${tl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[:.\\-]\\s*`, 'i'), '');
    return [l, rest === v ? v : rest.charAt(0).toUpperCase() + rest.slice(1)];
  }));
};
const musicCredits: string[] = [];

for (const f of storyFiles) {
  const s = cutStories.get(f);
  if (!Array.isArray(s.steps)) continue;
  const all = new Set<string>(s.modules ?? []);
  for (const st of s.steps) for (const m of st.modules ?? []) all.add(m);
  const th = theme(s.theme) ?? theme('civic');
  for (const id of all) {
    if (layers[id] || failed.has(id)) continue;
    const { m, error } = await mod(id);
    if (!m) { failed.set(id, error ?? 'no default export'); continue; }
    try {
      const ls = (m.layers?.(th) ?? []).map((l: any) => ({ ...l, id: `${id}::${l.id}`, layout: { ...(l.layout ?? {}), visibility: 'none' } }));
      // the page's own paint over a layer's (page-overrides.json `paint`, by layer id)
      for (const l of ls) if (OVERRIDES.paint?.[l.id]) l.paint = { ...(l.paint ?? {}), ...OVERRIDES.paint[l.id] };
      layers[id] = ls;
      for (const l of ls) if (l.source && !sources[l.source] && place.sources?.[l.source]) sources[l.source] = place.sources[l.source];
      try { legends[id] = m.legend?.(th, undefined, place) ?? []; } catch { legends[id] = []; }
      modTitle[id] = m.title;
    } catch (e) { failed.set(id, `layers(): ${String((e as Error).message).split('\n')[0]}`); }
  }
  // the story: each step shows its modules (the step's own list, else the story's) and hides the rest
  const ids = [...all].filter((id) => layers[id]);
  const extra = new Map<string, number>();
  const steps = s.steps.map((st: any) => {
    for (const k of Object.keys(st)) if (!KNOWN.has(k)) extra.set(k, (extra.get(k) ?? 0) + 1);
    const on = new Set<string>(st.modules ?? s.modules ?? []);
    const lv: Record<string, { visible: boolean }> = {};
    for (const id of ids) for (const l of layers[id] as any[]) lv[l.id] = { visible: on.has(id) };
    const dur = st.duration ?? 6;
    const text = fill(body(st.text as Txt, st.title as Txt)), sub = fill(st.sub as Txt);
    // the text on the clip's frame, as the source's Play shows it: a story told in short lines says each line from its
    // second in the step to the next line (or its own end); the others show the step's short sentence
    const overlay: Record<string, unknown>[] = [];
    if (s.clip?.text === 'short' && Array.isArray(st.short) && st.short.length) {
      const lines = st.short as { text: Txt; sub?: Txt; at?: number; to?: number }[];
      const ats = lines.map((ln, j) => Math.min(ln.at ?? (j * dur) / lines.length, Math.max(0, dur - 0.5)));
      lines.forEach((ln, j) => {
        const start = ats[j]!, end = Math.min(ln.to ?? Infinity, ats[j + 1] ?? dur);
        overlay.push({ kind: j === 0 ? 'headline' : 'line', text: fill(ln.text), ...(start > 0 ? { start: +start.toFixed(2) } : {}), ...(end < dur ? { end: +end.toFixed(2) } : {}) });
        if (ln.sub) overlay.push({ kind: 'line', text: fill(ln.sub), ...(start > 0 ? { start: +start.toFixed(2) } : {}), ...(end < dur ? { end: +end.toFixed(2) } : {}) });
      });
    } else if (sub) overlay.push({ kind: 'headline', text: sub });
    const cr = { en: credit(st.credits, 'en').join('; '), ro: credit(st.credits, 'ro').join('; ') };
    if (cr.en) overlay.push({ kind: 'source', text: { en: `Source: ${cr.en}`, ro: `Sursa: ${cr.ro}` } });
    return {
      camera: cam(st.cam, `${s.id} step ${s.steps.indexOf(st) + 1}`), duration: dur, ...(st.fly ? { flight: st.fly } : {}),
      title: fill(st.title ?? s.title), text, layers: lv, ...(overlay.length ? { 'x-overlay': overlay } : {}),
      ...(st.clip === false ? { 'x-video': false } : {}),
      // what the step asks of the effects (fx and the step's other parts the format has no field for yet), kept whole:
      // an effect plugin reads its own name here, the same in the page and in the video
      ...(st.fx ? { 'x-effects': st.fx } : {}),
      ...Object.fromEntries(Object.keys(st).filter((k) => !KNOWN.has(k) && k !== 'fx').map((k) => [`x-${k}`, st[k]])),
      'x-modules': [...on],
    };
  });
  // the clip's music, from the local music folder (music/, not in the repo), with its credit
  const mu = s.clip?.music as { file?: string; credit?: string; license?: string } | undefined;
  const audio = mu?.file ? { src: `music/${mu.file.split('/').pop()}`, credit: mu.credit ?? '', license: mu.license ?? '' } : null;
  if (audio) musicCredits.push(`| ${s.id} | ${audio.src} | ${audio.credit} | ${audio.license} |`);
  const out = { $schema: 'https://orizont3d.com/schemas/story/v1.json', version: 1, id: s.id, title: fill(s.title), 'x-layers': 'after-flight', 'x-place': PLACE, 'x-theme': s.theme ?? null, ...(audio ? { 'x-audio': audio } : {}), 'x-modules': ids,
    ...Object.fromEntries(['cover', 'card', 'effects', 'projection', 't', 'cartouche', 'flyOutLabels', 'flags'].filter((k) => s[k] !== undefined).map((k) => [`x-${k}`, s[k]])),
    ...(s.clip ? { 'x-clip': Object.fromEntries(Object.entries(s.clip).filter(([k]) => k !== 'music')) } : {}),
    steps };
  mkdirSync(join(ROOT, 'stories', PLACE), { recursive: true });
  // a module of this story that could not be read would leave its layers out: stop before writing (fail closed)
  const lost = [...all].filter((id) => failed.has(id));
  if (lost.length) { console.error(`${s.id}: modules could not be read, nothing more written:\n` + lost.map((k) => `  ${k}: ${failed.get(k)}`).join('\n') + '\nRun with --import ./tools/register.mjs (see README).'); process.exit(1); }
  // the page's own changes over the source (page-overrides.json): kept through every build
  for (const [i, patch] of Object.entries(OVERRIDES.steps?.[s.id] ?? {})) if ((out as any).steps?.[+i]) Object.assign((out as any).steps[+i], patch);
  // the served form: the authoring notes beside the steps left out (tools/public-story.mjs), the notes in a text cleaned
  writeFileSync(join(ROOT, 'stories', PLACE, `${s.id}.story.json`), JSON.stringify(cleanStory(publicStory(out)), null, 2) + '\n');
  const missing = [...all].filter((id) => !layers[id]);
  report.push(`| ${s.id} | ${s.steps.length} | ${ids.length}/${all.size} | ${missing.join(', ') || '-'} | ${[...extra].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', ') || '-'} |`);
}

// a quiet base map from the place's own files (no tile service): water, streets, the city's boundary
const basemap = {
  background: '#f3f2ef',
  sources: Object.fromEntries(['water', 'streets', 'boundary'].filter((k) => place.sources?.[k]).map((k) => [k, place.sources[k]])),
  layers: [
    ...(place.sources?.water ? [
      { id: 'base::water-areas', type: 'fill', source: 'water', 'source-layer': 'areas', paint: { 'fill-color': '#cfdde6' } },
      { id: 'base::water-lines', type: 'line', source: 'water', 'source-layer': 'lines', paint: { 'line-color': '#b5cbd8', 'line-width': 1.2 } }] : []),
    ...(place.sources?.streets ? [{ id: 'base::streets', type: 'line', source: 'streets', 'source-layer': 'streets', paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 11, 0.4, 16, 3] } }] : []),
    ...(place.sources?.boundary ? [{ id: 'base::boundary', type: 'line', source: 'boundary', paint: { 'line-color': '#6b6a73', 'line-width': 1.2, 'line-dasharray': [3, 2] } }] : []),
  ],
};
const index: unknown[] = [];
for (const f of readdirSync(join(ROOT, 'stories', PLACE)).filter((x) => x.endsWith('.story.json')).sort()) {
  const st = json(join(ROOT, 'stories', PLACE, f));
  index.push({ id: `${PLACE}/${st.id}`, title: st.title, steps: st.steps.length, seconds: Math.round(st.steps.reduce((a: number, x: any) => a + (x.duration ?? 0), 0)) });
}
writeFileSync(join(ROOT, 'stories', PLACE, 'index.json'), JSON.stringify(index, null, 1) + '\n');
mkdirSync(join(ROOT, 'places', PLACE), { recursive: true });
for (const [id, items] of Object.entries(OVERRIDES.legends ?? {})) for (const [i, patch] of Object.entries(items)) { const it = (legends[id] as any[] | undefined)?.[+i]; if (it) Object.assign(it, patch); }
// a module that could not be read would leave its layers out of every story that uses it: stop, write nothing (18 dec:
// a build without tools/register.mjs dropped the 3D buildings from 20 stories)
if (failed.size) { console.error(`${failed.size} modules could not be read, nothing written:\n` + [...failed].map(([k, v]) => `  ${k}: ${v}`).join('\n') + '\nRun with --import ./tools/register.mjs (see README).'); process.exit(1); }
writeFileSync(join(ROOT, 'places', PLACE, 'layers.json'), JSON.stringify({ place: { id: place.id, name: place.name, center: place.center, bbox: place.bbox }, basemap, sources, layers, legends, titles: modTitle }, null, 1) + '\n');
writeFileSync(join(ROOT, 'docs', 'CONFIGURARE.md'), `# Ce cer povestile (${PLACE}), generat de tools/build.mts\n\n` +
  `| Poveste | Pasi | Module convertite | Module care nu s-au putut citi | Campuri pe pasi neconvertite (de cate ori) |\n|---|---|---|---|---|\n${report.join('\n')}\n\n` +
  `## Muzica clipurilor (din music/, local, nu in repo)\n| poveste | fisier | credit | licenta |\n|---|---|---|---|\n${musicCredits.join('\n')}\n\n## Camere in afara limitelor MapLibre (aduse in limite)\n${clamped.map((x) => `- ${x}`).join('\n') || '-'}\n\n## Module care nu s-au putut citi\n${[...failed].map(([k, v]) => `- ${k}: ${v}`).join('\n') || '-'}\n`);
console.log(`${storyFiles.length} stories, ${Object.keys(layers).length} modules, ${failed.size} failed, ${Object.keys(sources).length} sources`);
