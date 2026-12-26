import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { r as t } from "./fx-C6A3OkC5.js";
import { m as n } from "./streets-8PL3bRzj.js";
var r = /* @__PURE__ */ e({
	paintUntil: () => c,
	setStreetSurface: () => d,
	streetSurfaceOf: () => i
}), i = /* @__PURE__ */ new WeakMap(), a = "three:street-surface", o = /^fx:street:(centre|lane|edge):/, s = /* @__PURE__ */ new WeakMap();
function c(e, t) {
	let n = Math.max(17.6, t), r = Array.isArray(e) && e[0] === "interpolate" ? Number(e[e.length - 1]) : typeof e == "number" ? e : .9;
	return [
		"interpolate",
		["linear"],
		["zoom"],
		16,
		0,
		17,
		r,
		n - .5,
		r,
		n,
		0
	];
}
function l(e, t) {
	let n = s.get(e) ?? /* @__PURE__ */ new Map();
	for (let r of e.getStyle().layers) {
		if (!o.test(r.id)) continue;
		n.has(r.id) || n.set(r.id, e.getPaintProperty(r.id, "line-opacity"));
		let i = c(n.get(r.id), t);
		JSON.stringify(e.getPaintProperty(r.id, "line-opacity")) !== JSON.stringify(i) && e.setPaintProperty(r.id, "line-opacity", i);
	}
	s.set(e, n);
}
function u(e) {
	let t = s.get(e);
	if (t) {
		for (let [n, r] of t) e.getLayer(n) && e.setPaintProperty(n, "line-opacity", r);
		s.delete(e);
	}
}
async function d(e, r, s) {
	let c = t(r).streetSurface, d = i.get(e);
	if (!c?.enabled) {
		e.getLayer(a) && e.removeLayer(a), i.delete(e), u(e);
		return;
	}
	let f = n(e);
	if (!f) return;
	let p = e.getStyle().layers.find((e) => o.test(e.id))?.id ?? s;
	l(e, c.fromZoom);
	let m = t(r).realismMax;
	if (d) {
		d.setLook(c), d.setMax(m), e.getLayer(a) || e.addLayer(d, p);
		return;
	}
	let { StreetSurfaceLayer: h } = await import("./street-surface-layer-DQmwgu6K.js");
	if (i.get(e) || !e.getStyle()) return;
	let g = new h(f, c);
	g.setMax(m), e.addLayer(g, p), i.set(e, g);
}
export { r as n, i as t };
