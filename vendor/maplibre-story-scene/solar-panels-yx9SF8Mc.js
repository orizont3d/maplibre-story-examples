import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { t } from "./data-12-ixFeH.js";
import { r as n } from "./fx-C6A3OkC5.js";
import { C as r, g as i, h as a, y as o } from "./facade-real-DEufsJdp.js";
import { d as s } from "./volumes-DeAY5zQN.js";
import { i as c, n as l } from "./ez-trees-B_YENdiD.js";
import { t as u } from "./energie-CKBRNrng.js";
import "./style-layers-DNDs6EFU.js";
import { t as d } from "./anim-clock-CcNz7O9S.js";
import { o as f } from "./tree-lod-B7-bAm81.js";
import { d as p, l as m } from "./atmosphere-D9yDpNKd.js";
import { a as h } from "./sun-shadows-CmI-hC3i.js";
var g = /* @__PURE__ */ e({
	SOLAR_PANELS_LAYER: () => _,
	applySolarPanels: () => Q,
	heroCapGold: () => H,
	heroOnTop: () => F,
	paintCap: () => U,
	pregrowTerrace: () => R
}), _ = "three:solar-panels", v = "fx:hero-terrace", y = "fx:hero-terrace", b = "three:hero-terrace-trees", x = "fx:hero-roof-cap", S = "fx:hero-roof-cap", C = "#59626d", w = .2, T = "fx:hero-parapet", E = "fx:hero-parapet", D = "#5d7a4c", O = .35, k = .45, A = {
	...l,
	enabled: !0,
	height: [3, 4.5],
	max: 60
}, j = "three:hero-clouds", M = [
	S,
	E,
	y,
	b,
	_
], N = /* @__PURE__ */ new WeakSet(), P = !1;
function F(e) {
	if (P || !e.getStyle()) return;
	let t = e.getLayersOrder?.() ?? [], n = M.filter((t) => e.getLayer(t));
	if (n.length && t.length && t.slice(-n.length).join("|") !== n.join("|")) {
		P = !0;
		try {
			for (let t of n) e.moveLayer(t);
		} finally {
			P = !1;
		}
	}
}
function I(e) {
	N.has(e) || (N.add(e), e.on("styledata", () => F(e)));
}
var L = null;
function R() {
	return L ??= import("./grow-async-C1xmmR98.js").then((e) => e.growVariants(A.variants.map((e, t) => ({
		name: e,
		seed: A.seed + t,
		detail: A.detail
	})), 12e3)).catch(() => void 0), L;
}
function z(e) {
	for (let t of [
		b,
		y,
		S,
		E,
		j
	]) e.getLayer(t) && e.removeLayer(t);
	W.delete(e);
	for (let t of [
		v,
		x,
		T
	]) e.getSource(t) && e.removeSource(t);
}
function B(e) {
	return r(e).cap === "gold" ? u[e.mode === "dark" ? "dark" : "light"] : n(e).extrusion.color || C;
}
var V = C;
function H(e, t) {
	if (!e.getLayer(S)) return;
	let n = t ? u.dark : V;
	e.getPaintProperty(S, "fill-extrusion-color") !== n && e.setPaintProperty(S, "fill-extrusion-color", n);
}
function U(e, t) {
	V = n(t).extrusion.color || C, e.getLayer(S) && e.setPaintProperty(S, "fill-extrusion-color", B(t)), e.getLayer(E) && e.setPaintProperty(E, "fill-extrusion-color", n(t).extrusion.color || C);
}
var W = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap();
async function K(e, t, n) {
	if (W.has(e) || e.getLayer(j)) return;
	let { HeroCloudsLayer: r, HERO_CLOUDS_BEARING: i } = await import("./hero-clouds-layer-C491C4VI.js");
	if (W.has(e) || !e.getStyle()) return;
	let a = new r(t.center, i), o = G.get(e);
	o && a.setTint(...o), W.set(e, a), e.addLayer(a, n && e.getLayer(n) ? n : void 0);
}
async function q(e, t, r, i) {
	if (K(e, t, r), !e.getStyle()) return;
	let o = t.h ?? 9;
	if (!e.getLayer(S) && t.rings.length) {
		let n = (e) => {
			let n = e.map(([e, n]) => a(e, n, t.center));
			return [...n, n[0]];
		};
		e.addSource(x, {
			type: "geojson",
			data: {
				type: "Feature",
				properties: {},
				geometry: {
					type: "Polygon",
					coordinates: t.rings.map((e) => n(e))
				}
			}
		}), e.addLayer({
			id: S,
			type: "fill-extrusion",
			source: x,
			paint: {
				"fill-extrusion-color": i ? B(i) : C,
				"fill-extrusion-base": o - .05,
				"fill-extrusion-height": o + w,
				"fill-extrusion-opacity": 1
			}
		}, r && e.getLayer(r) ? r : void 0);
	}
	if (!e.getLayer(E) && t.parapet?.length && (e.addSource(T, {
		type: "geojson",
		data: {
			type: "Feature",
			properties: {},
			geometry: {
				type: "MultiPolygon",
				coordinates: t.parapet
			}
		}
	}), e.addLayer({
		id: E,
		type: "fill-extrusion",
		source: T,
		paint: {
			"fill-extrusion-color": i && n(i).extrusion.color || C,
			"fill-extrusion-base": o,
			"fill-extrusion-height": o + (t.parapetH ?? .9),
			"fill-extrusion-opacity": 1
		}
	}, r && e.getLayer(r) ? r : void 0)), !t.terrace?.length || e.getLayer(y) || (e.addSource(v, {
		type: "geojson",
		data: {
			type: "Feature",
			properties: {},
			geometry: {
				type: "Polygon",
				coordinates: t.terrace
			}
		}
	}), e.addLayer({
		id: y,
		type: "fill-extrusion",
		source: v,
		paint: {
			"fill-extrusion-color": D,
			"fill-extrusion-base": o,
			"fill-extrusion-height": o + O,
			"fill-extrusion-opacity": 1
		}
	}, r && e.getLayer(r) ? r : void 0), !t.trees?.length)) return;
	let [{ EzTreesLayer: s }] = await Promise.all([import("./ez-trees-layer-DlS0Oo36.js").then((e) => e.n), R()]);
	if (!e.getStyle() || e.getLayer(b) || !e.getLayer(y)) return;
	let [l, u] = A.height, d = t.trees.map(([e, t], n) => ({
		lng: e,
		lat: t,
		z: o + k,
		variant: n % A.variants.length,
		h: l + (u - l) * c(n, 12, 11),
		rot: 6.283 * c(n, 7, 3)
	}));
	e.addLayer(new s(b, d, A, f(void 0)), r && e.getLayer(r) ? r : void 0);
}
var J = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new WeakMap(), X = /* @__PURE__ */ new Map();
function Z(e) {
	let n = X.get(e.id);
	if (!n) {
		let r = e.sources["hero-roof"]?.url ?? `data/${e.id}/hero-roof.geojson`;
		n = fetch(t(r)).then((e) => e.ok ? e.json() : null).then(i).catch(() => null), X.set(e.id, n);
	}
	return n;
}
async function Q(e, t, n, i, a) {
	let c = r(n), l = {};
	Y.set(e, l);
	let u = J.get(e), f = () => {
		e.getLayer("three:solar-panels") && e.removeLayer(_), z(e);
	};
	if (u && u.place !== t.id && (f(), u.layer.dispose(), J.delete(e), o(null)), !c.enabled) {
		f();
		return;
	}
	let g = d(), v = "", y = (r) => {
		let a = h.get(e) ?? i(), o = a ?? "";
		if (o === v) return;
		v = o;
		let c = p(t, a), l = m(n, c);
		r.setSun(s(c.azimuth, c.altitude), c.altitude, c.day), r.setSky(l.horizon, l.sky), G.set(e, [l.horizon, c.day]), W.get(e)?.setTint(l.horizon, c.day);
	}, b = J.get(e);
	if (b) {
		b.layer.setLook(c), v = "", y(b.layer), b.layer.onFrame = () => y(b.layer), !e.getLayer("three:solar-panels") && e.getStyle() && (b.layer.restart(g), e.addLayer(b.layer, a && e.getLayer(a) ? a : void 0)), Z(t).then((t) => {
			t && Y.get(e) === l && q(e, t, a, n).then(() => {
				U(e, n), F(e);
			});
		}), I(e), F(e);
		return;
	}
	let [{ SolarPanelsLayer: x }, S] = await Promise.all([import("./solar-panels-layer-B7aKlAA-.js"), Z(t)]);
	if (!S || Y.get(e) !== l || J.get(e) || !e.getStyle()) {
		S || console.info(`solar panels: ${t.id}, hero-roof.geojson MISSING (pipeline step hero-roof)`);
		return;
	}
	let C = new x(S, c, g);
	y(C), C.onFrame = () => y(C), console.info(`solar panels: ${t.id}, ${S.name ?? S.id}, ${C.count} modules drawn (file: ${S.modules ?? "no count"}), ${c.orientation}${S.rotation ? ` (rows turned ${S.rotation}°)` : ""}, tilt ${C.drawn.tilt}, pitch ${C.drawn.pitch.toFixed(2)} m, roof at ${S.h ?? "unknown height"} m`), e.addLayer(C, a && e.getLayer(a) ? a : void 0), J.set(e, {
		place: t.id,
		layer: C
	}), q(e, S, a, n).then(() => {
		U(e, n), F(e);
	}), I(e), F(e), o(() => e.triggerRepaint());
}
export { g as n, H as t };
