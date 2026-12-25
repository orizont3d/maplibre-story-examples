import { t as e } from "./data-B5gVUXGp.js";
import { c as t, i as n, l as r, n as i, t as a } from "./wind-grid-C4VfqK3t.js";
var o = /* @__PURE__ */ new Map();
async function s(o, s) {
	let c = await fetch(e(r(o, s)));
	if (!c.ok) return null;
	let l = await c.json();
	if (!l || !Array.isArray(l.frames) || !l.frames.length) return null;
	let u = await Promise.all(l.frames.map(async (r) => {
		let a = await fetch(e(t(o, s, String(r.id))));
		if (!a.ok) return null;
		let c = await i(new Uint8Array(await a.arrayBuffer()));
		return c.width === l.grid?.width && c.height === l.grid?.height ? n(r, c) : null;
	}));
	return a(l, u);
}
function c(e, t) {
	let n = `${e}/${t}`, r = o.get(n);
	return r || (r = s(e, t).catch(() => null), o.set(n, r), r.then((e) => {
		e || o.delete(n);
	})), r;
}
export { c as loadWindGrid };
