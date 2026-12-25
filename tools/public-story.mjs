// The public form of a built story: the authoring notes the source keeps beside a step are left out of the files that
// are served. Used by tools/build.mts on every story it writes; run alone it rewrites the built stories in place:
//   node tools/public-story.mjs stories/<place>/*.story.json
//
// - `x-reversal`: a note on why a camera turn goes one way; the player does not read it.
// - an effect's `legendNone` note: the player only needs to know the step has no legend, so the note becomes a short,
//   neutral sentence (the value stays a string, as the scene and the page's legend.js read it today).
// - a music licence: the licence and its id stay; where the proof of the licence is kept is not part of the credit.
// - `x-giant`: the person who inspired a day; people who inspired a piece of work are never named in a public repository
//   (an author of copied code only in LICENSE / THIRD_PARTY, a data or asset author only in the place's credits).
import { readFileSync, writeFileSync } from 'node:fs';

const DROP_STORY_KEYS = ['x-giant'];
const DROP_STEP_KEYS = ['x-reversal'];
const LEGEND_NONE = 'This step shows no legend.';

export function publicStory(story) {
  const out = structuredClone(story);
  for (const k of DROP_STORY_KEYS) delete out[k];
  if (out?.['x-audio']?.license) out['x-audio'].license = out['x-audio'].license.replace(/;\s*(?:in YouTube Content ID:|certificate in ).*$/, '');
  for (const step of out.steps ?? []) {
    for (const k of DROP_STEP_KEYS) delete step[k];
    const fx = step['x-effects'];
    if (fx && typeof fx.legendNone === 'string') fx.legendNone = LEGEND_NONE;
  }
  return out;
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  for (const f of process.argv.slice(2)) {
    const raw = readFileSync(f, 'utf8');
    const out = JSON.stringify(publicStory(JSON.parse(raw)), null, 2) + '\n';
    if (out !== raw) { writeFileSync(f, out); console.log(`${f}: rewritten`); }
  }
}
