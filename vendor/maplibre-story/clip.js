const record = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : null);
/**
 * The story as its Video plays it (`x-clip`). Throws, with the field's path, when `x-clip` names a step the story does
 * not have, a duration that is not above zero or shorter than the step's flight, or steps out of the story's order.
 */
export function videoStory(story) {
    const own = record(story['x-clip']);
    const format = typeof own?.format === 'string' && /^\d+x\d+$/.test(own.format) ? own.format : null;
    const named = Array.isArray(own?.steps) ? own.steps : [];
    if (!named.length)
        return { story, steps: story.steps.map((_, i) => i), format };
    const at = (c, path) => {
        const k = Number(c?.step), st = Number.isInteger(k) ? story.steps[k - 1] : undefined;
        if (!st)
            throw new Error(`${path}.step: the story has no step ${String(c?.step)}`);
        const duration = Number(c.duration);
        if (!(duration > 0))
            throw new Error(`${path}.duration: must be above zero`);
        return { st, index: k - 1, duration };
    };
    const steps = [], index = [];
    named.forEach((c, n) => {
        const path = `x-clip.steps[${n}]`, { st, index: i, duration } = at(c, path);
        if (n > 0 && i <= index[n - 1])
            throw new Error(`${path}.step: the steps keep the story's order`);
        if ((st.flight ?? 0) > duration)
            throw new Error(`${path}.duration: ${duration} s is shorter than the step's flight of ${st.flight} s`);
        steps.push({ ...st, duration });
        index.push(i);
    });
    const end = record(own?.closing);
    if (end) {
        const { st, index: i, duration } = at(end, 'x-clip.closing');
        if (end.text === undefined)
            throw new Error('x-clip.closing.text: the closing frame needs its text');
        const flight = end.flight === undefined ? st.flight : Number(end.flight);
        if ((flight ?? 0) > duration)
            throw new Error(`x-clip.closing.duration: ${duration} s is shorter than the flight of ${flight} s`);
        const zones = st['x-overlay'] ?? [];
        const has = (kind) => zones.some((z) => z.kind === kind);
        // the step's own zones, with the conclusion as the headline and the Video's sources as the source line
        const closing = [
            ...zones.map((z) => (z.kind === 'headline' ? { ...z, text: end.text } : z.kind === 'source' && end.source !== undefined ? { ...z, text: end.source } : z)),
            ...(has('headline') ? [] : [{ kind: 'headline', text: end.text }]),
            ...(has('source') || end.source === undefined ? [] : [{ kind: 'source', text: end.source }]),
        ];
        steps.push({ ...st, duration, ...(flight === undefined ? {} : { flight }), 'x-overlay': closing });
        index.push(i);
    }
    return { story: { ...story, steps }, steps: index, format };
}
