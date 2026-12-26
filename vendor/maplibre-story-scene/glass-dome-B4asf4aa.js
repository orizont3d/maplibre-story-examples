import { r as e } from "./fx-C6A3OkC5.js";
import { a as t, c as n, f as r, l as i, o as a, s as o, u as s } from "./disc-clip-CGte5u5q.js";
var c = "fx:sheet-window-mask", l = /* @__PURE__ */ new WeakMap();
async function u(t, n) {
	let i = e(n), a = {
		...i.glassDome,
		hemi: [i.light.hemiSky, i.light.hemiGround]
	}, s = l.get(t), c = o(i);
	if (r(t, c), p(t, c), !a.enabled) {
		s && t.getLayer("three:glass-dome") && t.removeLayer("three:glass-dome"), l.delete(t);
		return;
	}
	if (s) {
		s.setLook(a), t.getLayer("three:glass-dome") || t.addLayer(s);
		return;
	}
	let { GlassDomeLayer: u } = await import("./glass-dome-layer-jZxRXlvZ.js");
	if (l.get(t) || !t.getStyle()) return;
	let d = new u(a);
	t.addLayer(d), l.set(t, d);
}
var d = /* @__PURE__ */ new WeakSet(), f = /* @__PURE__ */ new WeakMap();
function p(e, r) {
	if (!e.getStyle()) return;
	let o = f.get(e), l = n(r);
	if (o && o.key !== l) {
		for (let [t, n] of o.filters) e.getLayer(t) && e.setFilter(t, n ?? null);
		f.delete(e), o = void 0;
	}
	if (!r) return;
	o || (o = {
		key: l,
		filters: /* @__PURE__ */ new Map()
	}, f.set(e, o));
	let u = a(r), m = s(r), h = e.getStyle().layers, g = h.findIndex((e) => e.id === c);
	h.forEach((n, r) => {
		let i = t(n, g >= 0 && r > g);
		if (!i) return;
		let a = e.getFilter(n.id) ?? void 0, s = JSON.stringify(a ?? null);
		if (s.includes("\"distance\"") || i === "within" && s.includes(JSON.stringify(m[1]))) return;
		o.filters.has(n.id) || o.filters.set(n.id, a);
		let c = i === "within" ? m : u;
		e.setFilter(n.id, a ? [
			"all",
			a,
			c
		] : c);
	}), d.has(e) || (d.add(e), e.once("idle", () => {
		d.delete(e);
		let t = i(e);
		t && f.get(e)?.key === n(t) && p(e, t);
	}));
}
export { u as setGlassDome };
