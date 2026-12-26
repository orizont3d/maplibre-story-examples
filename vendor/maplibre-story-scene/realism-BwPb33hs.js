import { a as e, c as t, o as n, r, s as i } from "./fx-C6A3OkC5.js";
import { r as a } from "./style-layers-DNDs6EFU.js";
import { d as o } from "./atmosphere-D9yDpNKd.js";
import { r as s } from "./realism-light-Crzegjxd.js";
import { n as c, r as l, s as u } from "./sun-shadows-CmI-hC3i.js";
import { n as d } from "./god-rays-DslcdjWE.js";
var f = {
	enabled: !1,
	ground: "#b9b48e",
	grass: "#a3ab7a",
	wood: "#6b7a4e",
	farmland: "#c2b88a",
	wetland: "#93a07c",
	sand: "#d6caa4",
	rock: "#b3ada0",
	built: "#d2cbbf",
	industrial: "#c7c2ba",
	green: "#97a877",
	park: "#8fa36c",
	shadow: "#4a4535",
	highlight: "#fbf6e8",
	accent: "#6e6650",
	opacity: 1
};
function p(e) {
	let t = e?.fx?.groundTones;
	return t && typeof t == "object" && !Array.isArray(t) ? {
		...f,
		...t
	} : { ...f };
}
var m = (e) => [
	"match",
	["get", "class"],
	"grass",
	e.grass,
	"wood",
	e.wood,
	"farmland",
	e.farmland,
	"wetland",
	e.wetland,
	"sand",
	e.sand,
	"rock",
	e.rock,
	e.grass
], h = (e) => [
	"match",
	["get", "class"],
	[
		"residential",
		"suburb",
		"neighbourhood",
		"quarter",
		"commercial",
		"retail",
		"school",
		"college",
		"university",
		"hospital",
		"kindergarten",
		"library",
		"theme_park",
		"zoo"
	],
	e.built,
	[
		"industrial",
		"garages",
		"railway",
		"military",
		"dam",
		"quarry"
	],
	e.industrial,
	[
		"cemetery",
		"stadium",
		"pitch",
		"playground",
		"track"
	],
	e.green,
	e.built
], g = [
	"grass",
	"wood",
	"farmland",
	"wetland",
	"sand",
	"rock"
], _ = "fx:ground-landuse", v = "fx:ground-landcover", y = /* @__PURE__ */ new WeakMap();
function b(e) {
	for (let t of e.getStyle()?.layers ?? []) {
		let n = t.source, r = t["source-layer"];
		if (n && (r === "water" || r === "park" || r === "landcover" || r === "landuse") && e.getSource(n)?.type === "vector") return n;
	}
	return null;
}
function x(e, t, n, r, i) {
	if (!e.getLayer(t)) return;
	let a = `${t}|${n}`, o = e.getPaintProperty(t, n), s = i.get(a);
	!s || JSON.stringify(o) !== JSON.stringify(s.set) ? i.set(a, {
		orig: o,
		set: r
	}) : s.set = r, e.setPaintProperty(t, n, r);
}
function S(e, t) {
	let n = p(t), r = y.get(e) ?? /* @__PURE__ */ new Map();
	if (y.set(e, r), !n.enabled) {
		for (let t of [v, _]) e.getLayer(t) && e.removeLayer(t);
		for (let [t, n] of r) {
			let [r, i] = t.split("|");
			e.getLayer(r) && JSON.stringify(e.getPaintProperty(r, i)) === JSON.stringify(n.set) && e.setPaintProperty(r, i, n.orig);
		}
		r.clear();
		return;
	}
	let i = e.getStyle()?.layers ?? [], a = b(e), o = i.find((e) => e.type === "background");
	o && x(e, o.id, "background-color", n.ground, r);
	let s = i[i.findIndex((e) => e.type === "background") + 1]?.id;
	a && (e.getLayer("fx:ground-landuse") ? (e.setPaintProperty(_, "fill-color", h(n)), e.setPaintProperty(_, "fill-opacity", n.opacity)) : e.addLayer({
		id: _,
		type: "fill",
		source: a,
		"source-layer": "landuse",
		paint: {
			"fill-color": h(n),
			"fill-opacity": n.opacity,
			"fill-antialias": !1
		}
	}, s), e.getLayer("fx:ground-landcover") ? (e.setPaintProperty(v, "fill-color", m(n)), e.setPaintProperty(v, "fill-opacity", n.opacity)) : e.addLayer({
		id: v,
		type: "fill",
		source: a,
		"source-layer": "landcover",
		filter: [
			"in",
			["get", "class"],
			["literal", g]
		],
		paint: {
			"fill-color": m(n),
			"fill-opacity": n.opacity,
			"fill-antialias": !1
		}
	}, e.getLayer("fx:ground-landuse") ? i[i.findIndex((e) => e.id === s)]?.id : s));
	for (let t of i) {
		if (t.type !== "fill" || t.id.startsWith("fx:") || t.id.startsWith("od:")) continue;
		let i = t["source-layer"];
		i === "park" ? x(e, t.id, "fill-color", n.park, r) : i === "landcover" ? x(e, t.id, "fill-color", m(n), r) : i === "landuse" && x(e, t.id, "fill-color", h(n), r);
	}
	for (let t of i) t.type === "hillshade" && (n.shadow && x(e, t.id, "hillshade-shadow-color", n.shadow, r), n.highlight && x(e, t.id, "hillshade-highlight-color", n.highlight, r), n.accent && x(e, t.id, "hillshade-accent-color", n.accent, r));
}
var C = /* @__PURE__ */ new WeakMap(), w = "three:god-rays";
async function T(e, t, n, r, i) {
	let a = d(n), s = () => o(t, r()), c = C.get(e);
	if (!a.enabled) {
		e.getLayer("three:god-rays") && e.removeLayer(w), C.delete(e);
		return;
	}
	if (c && e.getLayer("three:god-rays")) {
		c.setLook(a, s), e.moveLayer(w, i);
		return;
	}
	let { GodRaysLayer: l } = await import("./god-rays-layer-D433AyoW.js");
	if (!e.getStyle() || e.getLayer("three:god-rays")) return;
	let u = new l(a, s);
	e.addLayer(u, i), C.set(e, u);
}
var E = /* @__PURE__ */ new WeakMap();
function D(o, s, c) {
	let l = r(c).groundImagery, u = t(s, l);
	if (!u) {
		o.getLayer("fx:ground-imagery") && o.removeLayer(e);
		for (let [e, t] of E.get(o) ?? []) o.getLayer(e) && o.moveLayer(e, t && o.getLayer(t) ? t : void 0);
		E.delete(o);
		return;
	}
	let d = i(l);
	if (o.getLayer("fx:ground-imagery")) {
		for (let [t, n] of Object.entries(d)) JSON.stringify(o.getPaintProperty("fx:ground-imagery", t)) !== JSON.stringify(n) && o.setPaintProperty(e, t, n);
		return;
	}
	if (a(o, s, u.source), !o.getSource(u.key)) return;
	let f = o.getStyle()?.layers ?? [], { before: p, lift: m } = n(f);
	o.addLayer({
		id: e,
		type: "raster",
		source: u.key,
		minzoom: l.minZoom,
		paint: d
	}, p);
	let h = f.map((e) => e.id), g = [];
	for (let e of m) g.push([e, h[h.indexOf(e) + 1]]), o.moveLayer(e, p);
	E.set(o, g);
}
function O(e, t, n, r, i, a = !0) {
	return S(e, n), D(e, t, n), c(e, "ez-trees", u(n).trees ? () => j(e) : null), l(e, t, a ? n : k(n), r), s(e, t, n, r, i), A(n) && e.getLayer("three:height-fog") && e.moveLayer("three:height-fog", i), T(e, t, n, r, i);
}
var k = (e) => {
	let t = e.fx ?? {};
	return {
		...e,
		fx: {
			...t,
			sunShadows: {
				...t.sunShadows ?? {},
				enabled: !1
			}
		}
	};
}, A = (e) => {
	let t = e.fx?.fogHeight;
	return !!(t && t.enabled && t.aerial);
};
function j(e) {
	let t = [];
	for (let n of e.getLayersOrder?.() ?? []) {
		let r = e.getLayer(n);
		if (r?.type !== "custom") continue;
		let i = r.implementation;
		i?.roundCasters && t.push(...i.roundCasters());
	}
	return t;
}
export { O as setRealism };
