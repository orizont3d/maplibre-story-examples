import { t as e } from "./data-B5gVUXGp.js";
import { n as t, r as n, s as r } from "./park-grow-ylLz9SUk.js";
import { r as i } from "./style-layers-BHgiFSu0.js";
import { m as a } from "./streets-CRbaab_m.js";
import { c as o, s } from "./inside-park-Bh1XNlCo.js";
var c, l = () => import("./dist-CysrP2CY.js").then((e) => c = e);
function u(e, t, n = c) {
	let r = ["!", ["within", {
		type: "MultiPolygon",
		coordinates: t.map((e) => e.map((e) => y(e, 25)))
	}]];
	return e == null ? r : [
		"all",
		!n || n.expression.isExpressionFilter(e) ? e : n.convertFilter(e),
		r
	];
}
function d(e) {
	let t = a(e);
	return t ? e.getLayersOrder().filter((n) => {
		let r = e.getLayer(n);
		return r?.type === "line" && r.source === t && r.sourceLayer === "transportation";
	}) : [];
}
function f(e) {
	let t = a(e);
	return t ? e.getLayersOrder().filter((n) => {
		let r = e.getLayer(n);
		return (r?.type === "fill" || r?.type === "fill-extrusion") && r.source === t && !!r.sourceLayer && !/water|building/i.test(r.sourceLayer);
	}) : [];
}
var p = /* @__PURE__ */ new WeakMap(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new WeakMap();
function g(e, t) {
	let n = p.get(e) ?? /* @__PURE__ */ new Map();
	for (let r of [...d(e), ...f(e)]) {
		if (n.has(r)) continue;
		let i = e.getFilter(r);
		n.set(r, i), e.setFilter(r, u(i, t));
	}
	p.set(e, n);
}
function _(e) {
	let t = p.get(e);
	if (t) {
		for (let [n, r] of t) e.getLayer(n) && e.setFilter(n, r ?? null);
		p.delete(e);
	}
}
function v(t, n) {
	let r = n ?? "";
	if (h.get(t) === r) {
		n && p.has(t) && m.get(n)?.then((e) => {
			h.get(t) === r && e.length && g(t, e);
		});
		return;
	}
	if (h.set(t, r), _(t), !n) {
		o([]);
		return;
	}
	let i = m.get(n);
	i || (i = Promise.all([fetch(e(n)).then((e) => e.json()).then(s), l()]).then(([e]) => e).catch(() => []), m.set(n, i)), i.then((e) => {
		h.get(t) === r && t.getStyle() && (o(e), e.length && g(t, e));
	});
}
function y(e, t) {
	let n = e.length, r = e.reduce((e, t) => e + t[0], 0) / n, i = e.reduce((e, t) => e + t[1], 0) / n, a = 111320 * Math.cos(i * Math.PI / 180);
	return e.map(([e, n]) => {
		let o = (e - r) * a, s = (n - i) * 110540, c = Math.hypot(o, s) || 1, l = (c + t) / c;
		return [r + (e - r) * l, i + (n - i) * l];
	});
}
var b = "fx:park-landmark", x = "fx:park-hero", S = "fx:park-asphalt", C = "fx:park-hero-green", w = "fx:park-city", T = "fx:park-city-glow", E = "fx:park-square", D = "fx:park-square-line", O = "fx:park-square-label", k = "fx:park-alleys";
function A(e) {
	if (!e.getStyle()) return;
	let t = /* @__PURE__ */ new Set([
		S,
		C,
		k
	]), n = e.getLayersOrder().find((n) => {
		let r = e.getLayer(n)?.type;
		return !t.has(n) && (r === "fill-extrusion" || r === "custom" || r === "symbol");
	});
	for (let t of [
		S,
		C,
		k
	]) e.getLayer(t) && e.moveLayer(t, n);
}
var j = /* @__PURE__ */ new WeakMap(), M = /* @__PURE__ */ new WeakMap(), N = {
	asphalt: "#6f6d68",
	park: "#6fae5c",
	city: "#7dff5c",
	square: "#2f7d32"
};
function P(a, o) {
	let s = "";
	n((n) => {
		let c = o();
		if (!a.getStyle() || !c?.sources.utopia) return;
		let l = [
			S,
			C,
			w,
			T,
			E,
			D,
			O,
			b
		];
		if (!n) {
			v(a, null), j.set(a, !1);
			for (let e of l) a.getLayer(e) && a.setLayoutProperty(e, "visibility", "none");
			return;
		}
		let u = t(n, c.id);
		v(a, u && n.dropStreets && n.hero >= .5 && n.asphalt < .5 ? u : null);
		let d = u ? e(u) : {
			type: "FeatureCollection",
			features: []
		}, f = u ?? "";
		a.getSource(x) ? s !== f && (a.getSource(x).setData(d), s = f) : (a.addSource(x, {
			type: "geojson",
			data: d
		}), s = f), i(a, c, "utopia");
		let p = `${c.id}/utopia`;
		if (!a.getLayer(w)) {
			j.set(a, !1), a.addLayer({
				id: w,
				type: "fill",
				source: p,
				"source-layer": "candidates",
				filter: [
					"==",
					["get", "kind"],
					"parking"
				],
				paint: {
					"fill-color": N.city,
					"fill-opacity": 0
				}
			}), a.addLayer({
				id: T,
				type: "line",
				source: p,
				"source-layer": "candidates",
				filter: [
					"==",
					["get", "kind"],
					"parking"
				],
				paint: {
					"line-color": N.city,
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						11,
						3,
						13,
						2.5,
						16,
						1.5
					],
					"line-blur": 1.5,
					"line-opacity": 0
				}
			}), a.addLayer({
				id: S,
				type: "fill",
				source: x,
				paint: {
					"fill-color": N.asphalt,
					"fill-opacity": 0
				}
			}), a.addLayer({
				id: C,
				type: "fill",
				source: x,
				paint: {
					"fill-color": N.park,
					"fill-opacity": 0
				}
			});
			let e = n.side, t = 23.66, i = 46.745, o = {
				type: "FeatureCollection",
				features: e ? [{
					type: "Feature",
					properties: {},
					geometry: {
						type: "Polygon",
						coordinates: [r(t, i, e)]
					}
				}] : []
			};
			a.getSource(E) ? a.getSource(E).setData(o) : a.addSource(E, {
				type: "geojson",
				data: o
			});
			let s = {
				type: "FeatureCollection",
				features: e ? [{
					type: "Feature",
					properties: {},
					geometry: {
						type: "Point",
						coordinates: [t, i]
					}
				}] : []
			};
			a.getSource(O) ? a.getSource(O).setData(s) : a.addSource(O, {
				type: "geojson",
				data: s
			}), a.addLayer({
				id: E,
				type: "fill",
				source: E,
				paint: {
					"fill-color": N.square,
					"fill-opacity": 0
				}
			}), a.addLayer({
				id: D,
				type: "line",
				source: E,
				paint: {
					"line-color": N.square,
					"line-width": 2,
					"line-opacity": 0
				}
			}), a.addLayer({
				id: O,
				type: "symbol",
				source: O,
				layout: {
					"text-field": "",
					"text-size": 14,
					"text-font": ["Noto Sans Regular"],
					"text-allow-overlap": !0
				},
				paint: {
					"text-color": "#1b3d1d",
					"text-halo-color": "#ffffff",
					"text-halo-width": 1.6,
					"text-opacity": 0
				}
			});
		}
		a.getLayer(b) || (M.delete(a), a.getSource(b) || a.addSource(b, {
			type: "geojson",
			data: {
				type: "FeatureCollection",
				features: []
			}
		}), a.addLayer({
			id: b,
			type: "symbol",
			source: b,
			layout: {
				"text-field": ["get", "t"],
				"text-size": 13,
				"text-font": ["Noto Sans Regular"],
				"text-allow-overlap": !0
			},
			paint: {
				"text-color": "#3a3a3a",
				"text-halo-color": "#ffffff",
				"text-halo-width": 1.4,
				"text-opacity": .85
			}
		}));
		let m = n.landmark ? `${n.landmark.text}|${n.landmark.at.join(",")}` : "";
		M.get(a) !== m && (M.set(a, m), a.getSource(b).setData({
			type: "FeatureCollection",
			features: n.landmark ? [{
				type: "Feature",
				properties: { t: n.landmark.text },
				geometry: {
					type: "Point",
					coordinates: n.landmark.at
				}
			}] : []
		}));
		for (let e of l) a.setLayoutProperty(e, "visibility", "visible");
		j.get(a) || (j.set(a, !0), A(a)), a.setPaintProperty(S, "fill-color", n.accent || N.asphalt), a.setPaintProperty(S, "fill-opacity", .85 * n.asphalt), a.setPaintProperty(C, "fill-opacity", n.hero), a.setPaintProperty(w, "fill-color", n.cityColor || N.city), a.setPaintProperty(T, "line-color", n.cityColor || N.city), a.setPaintProperty(w, "fill-opacity", .9 * n.city), a.setPaintProperty(T, "line-opacity", n.city), a.setPaintProperty(E, "fill-opacity", .45 * n.square), a.setPaintProperty(D, "line-opacity", n.square), a.setPaintProperty(O, "text-opacity", n.square), a.setLayoutProperty(O, "text-field", n.label);
	});
}
export { A as n, P as r, k as t };
