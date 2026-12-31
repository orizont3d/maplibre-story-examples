/** x clamped to 0..1. NaN is returned as NaN. */
export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
/** Where `t` is between `start` and `end`, 0 to 1. */
export function progress(t, start, end) {
    if (end <= start)
        return t >= start ? 1 : 0;
    return clamp01((t - start) / (end - start));
}
/** Ease-out (cubic): fast, then settles; never past 1. */
export const settle = (p) => 1 - Math.pow(1 - clamp01(p), 3);
/** A number settling from `from` to `to`, rounded. */
export const countAt = (from, to, p) => Math.round(from + (to - from) * settle(p));
/** A `count` motion's number as text, the same on the page's card and on the video's frame: in the motion's
 *  `locale`, else in the page language (`lang`), else in "en-US". */
export const formatCount = (n, locale, lang) => new Intl.NumberFormat(locale ?? (lang || 'en-US')).format(n);
/** A value settling from `from` to `to`. */
export const tween = (from, to, p) => from + (to - from) * settle(p);
/** A `line-gradient` that shows the first `p` of each line. */
export function outlineGradient(p, color) {
    const q = Math.min(1, Math.max(1e-6, settle(p)));
    if (q >= 1)
        return ['step', ['line-progress'], color, 1, color];
    return ['step', ['line-progress'], color, q, 'rgba(0,0,0,0)'];
}
/** The opacity of each feature while a front moves from 0 past `max` over the values of `key`: nearest first. */
export function revealOpacity(p, max, key = 'd', fade = max / 8) {
    const front = settle(p) * (max + fade);
    return ['min', 1, ['max', 0, ['/', ['-', front, ['to-number', ['get', key], 0]], Math.max(fade, 1e-9)]]];
}
/** How many steps a revealed feature's opacity has between 0 and 1 when it is kept as a feature state. */
export const REVEAL_LEVELS = 32;
/** The opacity of one feature of a reveal whose number is `x`, in `REVEAL_LEVELS` steps: within half a step of `revealOpacity`. */
export function revealLevel(p, max, x, fade = max / 8) {
    const front = settle(p) * (max + fade);
    return Math.round(clamp01((front - (Number(x) || 0)) / Math.max(fade, 1e-9)) * REVEAL_LEVELS) / REVEAL_LEVELS;
}
/**
 * What the `reveal` motions of one map have written, so each frame writes only what changed. A new opacity expression
 * on every frame makes the map lay the layer's source out again; with the features of the source known, the same
 * opacity is kept as a feature state (`REVEAL_LEVELS` steps) and only the features whose level changed are written.
 * The features come from `features(sourceId)` when given, else from the layer's own source when it is a GeoJSON source
 * with inline data whose features have ids (or a `promoteId`). Without them the motion sets the expression, as before.
 */
export class RevealStates {
    #features;
    #modes = new Map();
    constructor(features) { this.#features = features; }
    /** The paint value that reads the states of a layer's property. */
    static paint(layer, property) { return ['coalesce', ['feature-state', `${layer}:${property}`], 0]; }
    #inline(map, source) {
        const given = this.#features?.(source);
        if (given)
            return given.every((f) => f.id !== undefined && f.id !== null) ? { features: given, ids: given.map((f) => f.id) } : null;
        const src = map.getSource?.(source);
        if (!src || src.type !== 'geojson' || typeof src.serialize !== 'function')
            return null;
        let ser;
        try {
            ser = src.serialize();
        }
        catch {
            return null;
        }
        const list = ser.data;
        if (!list || list.type !== 'FeatureCollection' || !Array.isArray(list.features) || !list.features.length)
            return null;
        const promote = typeof ser.promoteId === 'string' ? ser.promoteId : typeof src.promoteId === 'string' ? src.promoteId : null;
        const ids = list.features.map((f) => (promote ? f.properties?.[promote] : f.id));
        if (!ids.every((id) => typeof id === 'number' || typeof id === 'string'))
            return null;
        return { features: list.features, ids: ids };
    }
    /** Puts a reveal where it is at `p`. False when the features are not known: the caller sets the expression. */
    apply(map, m, p) {
        if (typeof map.setFeatureState !== 'function')
            return false;
        const layer = map.getLayer(m.layer);
        const source = typeof layer?.source === 'string' ? layer.source : null;
        if (!source)
            return false;
        const k = `${m.layer}\u0000${m.property}`, key = m.key ?? 'd';
        let mode = this.#modes.get(k);
        const given = mode && this.#features?.(source); // the host's list again: another list means other data
        if (!mode || mode.source !== source || mode.key !== key || (given && given !== mode.features)) {
            const found = this.#inline(map, source);
            if (!found) {
                this.#modes.delete(k);
                return false;
            }
            mode = { source, sourceLayer: typeof layer?.sourceLayer === 'string' ? layer.sourceLayer : undefined, ...found, key, levels: new Map() };
            this.#modes.set(k, mode);
        }
        // the paint that reads the states: set once, and again (with every state written anew) if something else replaced it
        const paint = RevealStates.paint(m.layer, m.property);
        if (!sameValue(map.getPaintProperty(m.layer, m.property), paint)) {
            map.setPaintProperty(m.layer, m.property, paint);
            mode.levels.clear();
        }
        const name = `${m.layer}:${m.property}`;
        for (let i = 0; i < mode.features.length; i++) {
            const id = mode.ids[i], level = revealLevel(p, m.max, mode.features[i].properties?.[key], m.fade);
            if (mode.levels.get(id) === level)
                continue;
            mode.levels.set(id, level);
            map.setFeatureState(mode.sourceLayer ? { source: mode.source, sourceLayer: mode.sourceLayer, id } : { source: mode.source, id }, { [name]: level });
        }
        return true;
    }
}
/** True when two paint values are the same (numbers, texts, expressions). */
export const sameValue = (a, b) => a === b || (a !== undefined && b !== undefined && JSON.stringify(a) === JSON.stringify(b));
/** The motions of a step (`x-motion`), or none. */
export const motionsOf = (step) => step['x-motion'] ?? [];
/** When the last motion of a step ends, seconds from its start (0 if none). */
export const motionEnd = (step) => motionsOf(step).reduce((a, m) => Math.max(a, m.end), 0);
/** The paint properties the motions of a story change, per layer. */
export function motionProperties(story) {
    const out = new Map();
    for (const st of story.steps)
        for (const m of motionsOf(st)) {
            if (m.type === 'count')
                continue;
            const prop = m.type === 'outline' ? 'line-gradient' : m.property;
            if (!out.has(m.layer))
                out.set(m.layer, new Set());
            out.get(m.layer).add(prop);
        }
    return out;
}
/**
 * Puts a step's motions where they are `local` seconds into the step; with `reducedMotion`, at their end. A property
 * that already has its value is not set again (a set makes the map draw a frame). With `reveal` (the states kept for
 * this map) a reveal writes only the features whose opacity changed.
 */
export function applyMotions(map, step, local, options = {}) {
    const set = (layer, property, value) => { if (!sameValue(map.getPaintProperty(layer, property), value))
        map.setPaintProperty(layer, property, value); };
    for (const m of motionsOf(step)) {
        if (m.type === 'count')
            continue;
        if (!map.getLayer(m.layer))
            continue;
        const p = options.reducedMotion ? 1 : progress(local, m.start, m.end);
        if (m.type === 'outline')
            set(m.layer, 'line-gradient', outlineGradient(p, m.color));
        else if (m.type === 'reveal') {
            if (!options.reveal?.apply(map, m, p))
                set(m.layer, m.property, revealOpacity(p, m.max, m.key, m.fade));
        }
        else
            set(m.layer, m.property, tween(m.from, m.to, p));
    }
}
/** The story with each `x-fit` box (`[[west, south], [east, north]]`) turned into a camera for this map's size. */
export function fitStory(map, story, padding = 40) {
    const m = map;
    if (typeof m.cameraForBounds !== 'function')
        return story;
    const steps = story.steps.map((s) => {
        const box = s['x-fit'];
        if (!box)
            return s;
        const cam = m.cameraForBounds(box, { padding });
        if (!cam || !cam.center || cam.zoom === undefined)
            return s;
        const c = cam.center;
        const camera = { ...s.camera, center: [c.lng, c.lat], zoom: cam.zoom };
        return { ...s, camera };
    });
    return { ...story, steps };
}
