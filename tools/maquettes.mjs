// The place's landmark models (the maquette files the scene engine reads beside the page, at
// places/<place>/<file>): copied from the source city (OPENCITY_DIR, read only) through the source's own public cleaner
// (its tools/public-export/live-notes.mjs, the one its public build passes them through), so they are the files the
// public app ships, their decimals cut to 7 (OpenStreetMap's own precision, about 1 cm: the source's 15 digits carry
// nothing more). A place without them is skipped; a file that still holds a working note after the cleaner fails.
// Outlines from OpenStreetMap (ODbL, credited in the page's footer); the rest is the author's own work (CC BY 4.0).
// Run: OPENCITY_DIR=... node tools/maquettes.mjs [place]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SRC = process.env.OPENCITY_DIR;
if (!SRC || !existsSync(join(SRC, 'tools', 'public-export', 'live-notes.mjs'))) { console.error('OPENCITY_DIR must point to the source checkout (its tools/public-export/live-notes.mjs)'); process.exit(1); }
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PLACE = process.argv[2] ?? 'cluj-napoca';
/** The scene engine's maquette files, in the order it reads them (apps/viewer/src/three/maquette-files.ts). */
const FILES = ['maquettes.json', 'field-maquettes.json', 'osm-maquettes.json'];

const { liveNotesPlugin, NOTE_FOUND } = await import(pathToFileURL(join(SRC, 'tools', 'public-export', 'live-notes.mjs')).href);
const clean = liveNotesPlugin();
let copied = 0;
for (const f of FILES) {
  const from = join(SRC, 'places', PLACE, f);
  if (!existsSync(from)) continue;
  const src = readFileSync(from, 'utf8');
  const data = JSON.parse(clean.transform(src, from)?.code ?? src);
  if (!Array.isArray(data.maquettes)) { console.error(`${from}: no maquettes list`); process.exit(1); }
  // 7 decimals, as OpenStreetMap keeps its coordinates (about 1 cm)
  const out = JSON.stringify(data, (_k, v) => (typeof v === 'number' && !Number.isInteger(v) ? Number(v.toFixed(7)) : v), 1) + '\n';
  if (NOTE_FOUND.test(out)) { console.error(`${PLACE}/${f}: a working note is left after the cleaner`); process.exit(1); }
  writeFileSync(join(ROOT, 'places', PLACE, f), out);
  copied++;
  console.log(`places/${PLACE}/${f}: ${data.maquettes.length} maquettes`);
}
if (!copied) console.log(`${PLACE}: no maquette files in the source`);
