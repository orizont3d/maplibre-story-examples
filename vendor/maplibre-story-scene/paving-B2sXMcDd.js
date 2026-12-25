import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { c as n, s as r } from "./disc-clip-D4EBz-uL.js";
var i = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakMap();
async function o(o, s, c, l) {
	let u = t(c).paving, d = s.sources.paving;
	if (!u.enabled || !d) {
		o.getLayer("three:paving") && o.removeLayer("three:paving"), a.delete(o);
		return;
	}
	let f = r(t(c));
	a.get(o) && i.get(o) !== n(f) && (o.getLayer("three:paving") && o.removeLayer("three:paving"), a.delete(o));
	let p = a.get(o);
	if (p) {
		p.setLook(u), o.getLayer("three:paving") || o.addLayer(p, l);
		return;
	}
	let { PavingLayer: m, pavedAreas: h, pavedInDisc: g } = await import("./paving-layer-BFhexoWp.js"), _ = await fetch(e(d.url)).then((e) => e.ok ? e.json() : null).catch(() => null);
	if (!_ || !o.getStyle() || a.get(o)) return;
	i.set(o, n(f));
	let v = new m(g(h(_), f), u);
	o.addLayer(v, l), a.set(o, v);
}
export { o as setPaving };
