// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: Copyright (c) 2026 Alexa Cristina (MapTheClouds)
// The scene of a story on a MapLibre map the host already has (its own style, layers and data), for the story page
// (openStoryPage, story-page.js): the thing that moves the map with the reading and plays the Video. Made of the
// library's own parts:
// - the reading: one StoryPlayer on the whole story (camera, layer states, motions), moved to the time the page's
//   scroll asks for (`scroll`: a step's own moment on the first 70 % of its way, the flight to the next step on the
//   rest);
// - the Video: the story as its Video plays it (videoStory: the steps and seconds the story names in "x-clip", its
//   closing frame), on a player of its own, with the library's video view for the controls. With a `frame` (the host
//   gives the Video's frame, drawn on a canvas over the map: for example mountClipFrame of
//   @orizont3d/maplibre-story-scene) the frame carries the step's text and the map takes the frame's shape
//   ("x-clip".format); without one the view writes the step's zones itself;
// - each step's box fitted to what the page leaves free (the map's padding, `pad`), again when the window changes.
// The Video can be asked for frame by frame (`capture`), so a clip is recorded from the very page a reader plays.
import { StoryPlayer, attachVideo, VIDEO_EN, VIDEO_RO, fitStory, stepStart, flightSeconds, cameraAt, stepCamera, videoStory } from "@orizont3d/maplibre-story";
import { SHOWN_RULE, shownSteps, shownStory } from "./story-settings.js";

const inLang = (t, lang) => (typeof t === "string" ? t : t?.[lang] ?? t?.en ?? "");
const zone = (st, kind, lang) => inLang((st["x-overlay"] ?? []).find((z) => z.kind === kind)?.text, lang);

/**
 * The scene of `story` (a parsed story whose steps may carry `x-fit` boxes) on `map`.
 * - `pad(mode, step)`: the padding to fit step's box with, "read" (beside the page) or "video" (inside the frame).
 * - `north`: a control to add at the bottom right (a compass), or `true` for MapLibre's own when the page has the
 *   `maplibregl` global; `false`: none.
 * - `frame(map, story, { lang, format })`: resolves with the Video's frame over the map: `draw(seconds)`, `seconds`
 *   (how long each step stays), `resize()` and `destroy()`. `story` is the Video's story (videoStory), `format` its
 *   "x-clip".format or null.
 * The player is `scene.player`; its events ("layers", "step", "choice") are the map's. While the Video plays, the
 * listeners of "layers" and "step" hear the Video's steps, each named by its index in the story, and `index` and
 * `playing` are the Video's.
 */
export function mapScene(map, story, { lang = "en", pad, north = true, frame = null } = {}) {
  const all = story.steps.length;
  story = shownStory(story);
  const own = new StoryPlayer(map, story, { mode: "timed", lang, reducedMotion: "auto" });
  const listeners = new Set();
  const emit = (e) => { for (const l of listeners) l(e); };
  const fitted = { key: "" };
  // the boxes fitted to the map as it is now (its size, its padding): the cameras of the player's own story set again
  const refit = (mode) => {
    const el = map.getContainer(), key = JSON.stringify([mode, el.clientWidth, el.clientHeight, map.getPadding()]);
    if (key === fitted.key) return;
    fitted.key = key;
    story.steps.forEach((st) => {
      if (!st["x-fit"]) return;
      st.camera = fitStory(map, { ...story, steps: [st] }, pad(mode, st)).steps[0].camera;
    });
  };
  // the player's own timing options: its reduced motion, the map's size as the flights' viewport
  const opts = () => { const el = map.getContainer(); return { reducedMotion: own.reducedMotion, viewport: { width: el.clientWidth, height: el.clientHeight } }; };
  const flight = (i) => flightSeconds(story, i, opts());
  const holdStart = (i) => stepStart(story, i) + flight(i);
  const holdLen = (i) => Math.max(0, story.steps[i].duration - flight(i));
  let inVideo = false, video = null, turn = 0;
  const still = () => { if (own.playing) own.pause(); };
  // a step as the reading shows it at its moment `share` (0..1): its layers, its motions; the camera after it
  const lookAt = (k, share) => own.seek(Math.min(own.total, holdStart(k) + Math.min(1, Math.max(0, share)) * holdLen(k)));
  if (north === true && globalThis.maplibregl?.NavigationControl) north = new globalThis.maplibregl.NavigationControl({ showZoom: false, visualizePitch: true });
  if (north && north !== true) map.addControl(north, "bottom-right");

  // the host's listeners of the map's steps: the reading's player tells them its own, the Video's player its steps
  // under their index in the story (a host draws its own marks by the story's step, whoever plays it)
  const hooks = [];
  const tell = (type, e) => { for (const [t, cb] of hooks) if (t === type) cb(e); };
  const player = new Proxy(own, {
    get(target, key) {
      if (key === "on") return (type, cb) => { const hook = [type, cb]; hooks.push(hook); const off = target.on(type, cb); return () => { const k = hooks.indexOf(hook); if (k >= 0) hooks.splice(k, 1); off(); }; };
      if (key === "index" && video) return video.steps[video.player.index] ?? target.index;
      if (key === "playing" && video) return video.player.playing;
      const value = target[key];
      return typeof value === "function" ? value.bind(target) : value;
    },
    set(target, key, value) { target[key] = value; return true; },
  });

  // ---- the Video
  const settled = () => new Promise((res) => { const t = setTimeout(res, 3000); map.once("idle", () => { clearTimeout(t); res(); }); map.triggerRepaint(); });
  let ready = null, readyFor = null;
  const whenOpen = () => { ready ??= new Promise((res, rej) => { readyFor = { res, rej }; }); return ready; };
  const closeVideo = () => {
    const o = video; if (!o) return;
    video = null; ready = null; readyFor = null;
    const index = o.steps[o.player.index] ?? 0;
    removeEventListener("resize", o.onResize);
    o.frame?.destroy?.();
    // the Video's player puts the layers back as it found them (the reading's), then the host's marks follow the reading
    o.player.destroy(); o.view.destroy();
    o.unstage();
    inVideo = false; fitted.key = "";
    tell("layers", { index: own.index });
    emit({ type: "video", open: false, index });
  };
  const openVideo = async (from) => {
    const mine = ++turn, el = map.getContainer(), doc = el.ownerDocument, root = doc.documentElement;
    const cut = videoStory(story), capture = root.classList.contains("is-story-capture");
    // the Video takes the map as the page has it (the whole window): the frame is drawn in the shape nearest to it.
    // The shape a story names for its clip (`x-clip.format`) is the recorder's: it opens the page in a window of that
    // shape, and only then is the frame asked for it by name
    let unstage = () => {};
    if (frame) { root.classList.add("is-story-video-framed"); unstage = () => root.classList.remove("is-story-video-framed"); }
    try {
      // each step's box fitted inside the frame
      const fit = (steps) => steps.map((st) => (st["x-fit"] ? { ...st, camera: fitStory(map, { ...cut.story, steps: [st] }, pad("video", st)).steps[0].camera } : { ...st }));
      const steps = fit(cut.story.steps), vs = { ...cut.story, steps };
      const written = steps.map((st) => st.duration);
      const handle = frame ? await frame(map, vs, { lang, format: capture ? cut.format : null }) : null;
      if (mine !== turn || !inVideo) { handle?.destroy?.(); unstage(); return; }
      // the frame keeps a step for as long as its text takes to read: the map's steps play by the frame's seconds,
      // so the text and the map are always on the same step (`timing` says where the story wrote other seconds)
      const seconds = handle?.seconds?.length === steps.length ? [...handle.seconds] : written;
      steps.forEach((st, i) => { st.duration = seconds[i]; });
      const vp = new StoryPlayer(map, vs, { mode: "timed", lang, reducedMotion: "auto" });
      const at = (e) => ({ ...e, index: cut.steps[e.index] });
      vp.on("layers", (e) => tell("layers", at(e)));
      vp.on("step", (e) => { tell("step", at(e)); emit({ type: "step", index: cut.steps[e.index] }); });
      const view = attachVideo(doc.body, vs, vp, lang, lang === "ro" ? VIDEO_RO : VIDEO_EN, closeVideo, { frame: handle });
      const onResize = () => { map.resize(); const cams = fit(cut.story.steps); steps.forEach((st, i) => { st.camera = cams[i].camera; }); void handle?.resize?.(); };
      addEventListener("resize", onResize);
      video = { player: vp, view, frame: handle, steps: cut.steps, story: vs, unstage, onResize, timing: { written, frame: seconds } };
      tell("layers", { index: cut.steps[vp.index] });
      view.open();
      const k = cut.steps.findIndex((i) => i >= from);
      if (from > 0 && k > 0) vp.seek(stepStart(vs, k));
      readyFor?.res(video);
    } catch (e) {
      unstage(); inVideo = false; readyFor?.rej(e); ready = null; readyFor = null;
      emit({ type: "video", open: false, index: own.index });
      throw e;
    }
  };

  const scene = {
    map, story, player,
    shown: { rule: SHOWN_RULE, of: all, steps: shownSteps(story.id, story.steps) },
    show(i) { if (inVideo) return; refit("read"); still(); lookAt(i, 0); map.jumpTo(stepCamera(story.steps[i])); },
    // progress: steps from the start (step i and the share f of its way to the next); k: the step whose moment the map
    // draws, at its moment `share`. The camera from the progress, the look from the step.
    scroll(progress, k, share = 0) {
      if (inVideo) return;
      refit("read"); still();
      lookAt(k, share);
      const n = story.steps.length, i = Math.max(0, Math.min(n - 1, Math.floor(progress))), f = progress - i;
      map.jumpTo(f <= 0.7 || i >= n - 1 ? stepCamera(story.steps[i]) : cameraAt(story, stepStart(story, i + 1) + ((f - 0.7) / 0.3) * flight(i + 1), opts()));
    },
    video(open, from = 0) {
      if (!open) { if (video) video.view.close(); else { turn++; inVideo = false; } return; }
      if (inVideo) return;
      inVideo = true; still(); whenOpen();
      openVideo(from).catch((e) => { console.error(e); });
    },
    /**
     * The open Video, frame by frame, for a recorder: resolves once the Video is open (the page's Video button) with
     * `total` (seconds), `steps` (each one's step in the story from 1, its seconds, its title, line and source as the
     * frame writes them), `timing` (`written`: the seconds the story names, `frame`: the seconds played; a clip is
     * recorded only when they are the same) and `show(seconds)`: the map and the frame at that second, paused,
     * resolved when the map has drawn it.
     */
    async capture() {
      const o = await whenOpen();
      const vp = o.player, total = vp.total;
      const show = async (t) => {
        if (vp.playing) vp.pause();
        const at = Math.min(total - 0.001, Math.max(0, t));
        vp.seek(at); await settled(); o.frame?.draw(at);
      };
      const steps = o.story.steps.map((st, i) => ({ step: o.steps[i] + 1, seconds: st.duration, title: inLang(st.title, lang), text: zone(st, "headline", lang), source: zone(st, "source", lang) }));
      return { total, steps, timing: o.timing, format: videoStory(story).format, show };
    },
    run() {}, charts() {}, notes: () => [], relief: () => "", fill: (t) => t, epoch: () => null, year: () => null,
    buildings: () => null, pitches: () => null,
    on(cb) { listeners.add(cb); return () => listeners.delete(cb); },
    destroy() { if (video) video.view.close(); own.destroy(); listeners.clear(); },
  };
  return scene;
}
