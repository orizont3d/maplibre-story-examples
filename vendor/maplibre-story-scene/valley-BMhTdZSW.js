import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { n as t, o as n } from "./contour-rise-eiaPnf_n.js";
import { n as r } from "./fx-off-lvSz9sae.js";
import { t as i } from "./opacity-scale-CxCQbT6s.js";
var a = /* @__PURE__ */ new WeakMap();
function o(e, t) {
	a.set(e, t);
}
var s = (e) => a.get(e) ?? null, c = /* @__PURE__ */ e({
	applyValley: () => h,
	readsFeatures: () => p,
	reapplyValley: () => _,
	setShade: () => y,
	valleyNow: () => m,
	valleyTerrain: () => v
}), l = (e, t) => t === "background" || t === "hillshade" || e.startsWith("fx:contour") || e === "fx:suburb", u = {
	line: ["line-opacity"],
	circle: ["circle-opacity", "circle-stroke-opacity"],
	symbol: ["text-opacity", "icon-opacity"],
	fill: ["fill-opacity"],
	"fill-extrusion": ["fill-extrusion-opacity"],
	raster: ["raster-opacity"],
	heatmap: ["heatmap-opacity"],
	"color-relief": ["color-relief-opacity"]
}, d = /* @__PURE__ */ new WeakMap(), f = /* @__PURE__ */ new WeakMap(), p = (e) => Array.isArray(e) && /\["(get|has|feature-state|geometry-type|id|properties|in)"/.test(JSON.stringify(e));
function m(e) {
	let r = t();
	if (!e?.enabled || !(e.rise > 0) || r === null) return null;
	let i = n(r, e);
	return {
		others: i.others,
		terrain: e.grow ? i.terrain : 1
	};
}
function h(e, t, n) {
	if (!e.getStyle()) return;
	let r = d.get(e);
	if (!r) {
		if (t >= 1 && n >= 1) return;
		r = {
			others: 1,
			terrain: 1,
			kept: /* @__PURE__ */ new Map(),
			wrote: /* @__PURE__ */ new Map(),
			hidden: /* @__PURE__ */ new Set(),
			faded: !1
		}, d.set(e, r);
	}
	if (r.others = t, r.terrain = n, t >= 1 && !r.faded) b(e, n), g(e, n), n >= 1 && d.delete(e);
	else {
		t < 1 && !r.faded && (r.kept.clear(), r.wrote.clear(), r.faded = !0);
		for (let n of e.getLayersOrder()) {
			let a = {
				id: n,
				type: e.getLayer(n)?.type
			};
			if (!a.type || l(a.id, a.type)) continue;
			let o = a.type === "custom" ? t < .5 : t <= .01, s = o && (a.type === "custom" || a.type === "symbol");
			if (s !== r.hidden.has(a.id) && (!s || e.getLayoutProperty(a.id, "visibility") !== "none") && (e.setLayoutProperty(a.id, "visibility", s ? "none" : "visible"), s ? r.hidden.add(a.id) : r.hidden.delete(a.id)), a.type !== "custom") for (let n of u[a.type] ?? []) {
				let s = `${a.id}|${n}`, c = e.getPaintProperty(a.id, n);
				(!r.kept.has(s) || r.wrote.has(s) && r.wrote.get(s) !== JSON.stringify(c ?? null)) && r.kept.set(s, c);
				let l = r.kept.get(s), u = t >= 1 ? l : o ? 0 : i(l, p(l) ? Math.round(t * 10) / 10 : t);
				try {
					e.setPaintProperty(a.id, n, u), r.wrote.set(s, JSON.stringify(e.getPaintProperty(a.id, n) ?? null));
				} catch {}
			}
		}
		t >= 1 && (r.faded = !1, r.kept.clear(), r.wrote.clear(), r.hidden.clear()), b(e, n), g(e, n), t >= 1 && n >= 1 && d.delete(e);
	}
}
function g(e, t) {
	let n = s(e);
	if (!n) return;
	let i = e.getTerrain(), a = n.exaggeration * t;
	t <= 0 || r("terrain") ? i && e.setTerrain(null) : (!i || Math.abs((i.exaggeration ?? 0) - a) > 1e-4) && e.setTerrain({
		source: n.source,
		exaggeration: a
	});
}
function _(e) {
	let t = d.get(e);
	t && h(e, t.others, t.terrain);
}
var v = (e) => d.get(e)?.terrain ?? 1;
function y(e, t, n) {
	let r = f.get(e) ?? /* @__PURE__ */ new Map();
	f.set(e, r), r.set(t, n), e.setPaintProperty(t, "hillshade-exaggeration", i(n, v(e)));
}
function b(e, t) {
	for (let n of e.getStyle().layers) {
		if (n.type !== "hillshade") continue;
		let r = f.get(e)?.get(n.id) ?? e.getPaintProperty(n.id, "hillshade-exaggeration") ?? .5;
		if (!f.get(e)?.has(n.id)) {
			let t = f.get(e) ?? /* @__PURE__ */ new Map();
			t.set(n.id, r), f.set(e, t);
		}
		e.setPaintProperty(n.id, "hillshade-exaggeration", i(r, t));
	}
}
export { c as a, m as i, _ as n, o, y as r, h as t };
