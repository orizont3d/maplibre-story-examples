import { t as e } from "./data-B5gVUXGp.js";
import { $r as t, Xr as n, Zr as r, ei as i, ii as a, ni as o, oi as s, r as c, ri as l, ti as u } from "./fx-BVC9kUCe.js";
import "./style-layers-BHgiFSu0.js";
import { n as d } from "./anim-clock-CYCznRoQ.js";
import { d as f } from "./atmosphere-DsO45wM7.js";
import { n as p } from "./fx-off-BNtySoDK.js";
import { C as m, g as h } from "./volumes-BjjabKIt.js";
import { t as g } from "./road-effects-rvFU1T7k.js";
import { n as _ } from "./clock-BLo60cKJ.js";
function v(e, t, n) {
	e.getLayer(t) && e.removeLayer(t), n.delete(e);
}
var y = (t) => fetch(e(t)).then((e) => e.ok ? e.json() : null).catch(() => null), b = /* @__PURE__ */ new WeakMap();
async function x(e, t, n, r) {
	let i = c(n).lightMap;
	m.get(e)?.setPoolBlend?.(i.enabled && i.roadLamps);
	let o = b.get(e);
	if (!i.enabled || p("lightMap") || !t.sources.lamps) {
		v(e, "look:light-map", b);
		return;
	}
	let s = a(i, n.ui?.sun ?? "#ffd166"), l = h(n, f(t, g(e).time));
	if (o) {
		o.setLook(i, s, l), e.getLayer(o.id) || e.addLayer(o, r);
		return;
	}
	let u = await y(t.sources.lamps.url);
	if (!u?.features.length || b.get(e) || !e.getStyle()) return;
	let { LightMapLayer: d } = await import("./light-map-layer-CaAzKHtT.js"), _ = new d(u.features.map((e) => ({
		lng: e.geometry.coordinates[0],
		lat: e.geometry.coordinates[1],
		light: e.properties.light
	})), i, s);
	_.setLook(i, s, l), e.addLayer(_, r), b.set(e, _);
}
var S = "look:pressed-zone", C = /* @__PURE__ */ new Map();
function w(e) {
	let t = e.getStyle()?.layers.map((e) => e.id) ?? [], n = t.indexOf(S), r = Math.max(t.indexOf("fx:park-hero-green"), t.indexOf("fx:park-asphalt"));
	n >= 0 && r > n && e.moveLayer(S, t[r + 1]);
}
var T = /* @__PURE__ */ new WeakSet();
async function E(e, t, n, r) {
	let i = c(n).pressedZone;
	if (!i.enabled || p("pressedZone") || !i.src) {
		e.getLayer(S) && e.removeLayer(S), e.getSource(S) && e.removeSource(S);
		return;
	}
	if (!C.has(i.src)) {
		let e = await y(i.src), t = [];
		for (let n of e?.features ?? []) {
			let e = n.geometry;
			if (e.type === "Polygon") t.push(e.coordinates[0]);
			else if (e.type === "MultiPolygon") for (let n of e.coordinates) t.push(n[0]);
		}
		C.set(i.src, t);
	}
	let a = C.get(i.src);
	if (!a.length || !e.getStyle()) return;
	let s = l(a, f(t, g(e).time).azimuth, i.mode), u = a[0][0][1], d = (e) => o(i.width, e, u), m = [
		"interpolate",
		["exponential", 2],
		["zoom"],
		10,
		d(10),
		22,
		d(22)
	], h = [
		"interpolate",
		["exponential", 2],
		["zoom"],
		10,
		d(10) / 2,
		22,
		d(22) / 2
	];
	e.getSource(S) ? e.getSource(S).setData(s) : e.addSource(S, {
		type: "geojson",
		data: s
	}), e.getLayer(S) ? (e.setPaintProperty(S, "line-opacity", [
		"*",
		i.strength,
		["get", "weight"]
	]), e.setPaintProperty(S, "line-width", m), e.setPaintProperty(S, "line-offset", h)) : e.addLayer({
		id: S,
		type: "line",
		source: S,
		layout: { "line-cap": "round" },
		paint: {
			"line-color": [
				"case",
				[
					"<",
					["get", "tone"],
					0
				],
				"#0b0d12",
				"#fff1dc"
			],
			"line-opacity": [
				"*",
				i.strength,
				["get", "weight"]
			],
			"line-width": m,
			"line-offset": h,
			"line-blur": [
				"*",
				.7,
				m
			]
		}
	}, r), T.has(e) || (T.add(e), e.on("styledata", () => w(e))), w(e);
}
var D = "look:contact-shadow";
function O(e, t, n) {
	let r = c(n).contactShadow, i = `${t.id}/buildings`;
	if (!r.enabled || p("contactShadow") || !e.getSource(i)) {
		e.getLayer(D) && e.removeLayer(D);
		return;
	}
	let a = u(r, t.center[1]);
	if (e.getLayer(D)) for (let [t, n] of Object.entries(a)) e.setPaintProperty(D, t, n);
	else {
		let t = e.getStyle().layers.find((e) => e.type === "fill-extrusion" && e["source-layer"] === "buildings")?.id;
		e.addLayer({
			id: D,
			type: "line",
			source: i,
			"source-layer": "buildings",
			minzoom: 13,
			layout: { "line-join": "round" },
			paint: a
		}, t);
	}
}
var k = /* @__PURE__ */ new WeakMap();
async function A(e, t, n) {
	let r = c(n).bokeh, i = k.get(e);
	if (!r.enabled || p("bokeh") || !t.sources.lamps) {
		v(e, "look:bokeh", k);
		return;
	}
	let a = h(n, f(t, g(e).time));
	if (i) {
		i.setLook(r, a), e.getLayer(i.id) || e.addLayer(i);
		return;
	}
	let o = await y(t.sources.lamps.url);
	if (!o?.features.length || k.get(e) || !e.getStyle()) return;
	let { BokehLayer: s } = await import("./bokeh-layer-BFy7Z6Fo.js"), l = new s(o.features.map((e) => ({
		lng: e.geometry.coordinates[0],
		lat: e.geometry.coordinates[1],
		light: e.properties.light,
		h: 8
	})), n.ui?.sun ?? "#ffd166");
	l.setLook(r, a), e.addLayer(l), k.set(e, l);
}
var j = /* @__PURE__ */ new WeakMap();
async function M(e, t) {
	let n = c(t).filmLens, r = j.get(e);
	if (!n.enabled) {
		v(e, "look:film-lens", j);
		return;
	}
	if (r) {
		r.setLook(n), e.getLayer(r.id) ? e.moveLayer(r.id) : e.addLayer(r);
		return;
	}
	let { FilmLensLayer: i } = await import("./film-lens-layer-BlJvfnwa.js");
	if (j.get(e) || !e.getStyle()) return;
	let a = new i(n);
	e.addLayer(a), j.set(e, a), e.on("styledata", () => {
		let t = e.getStyle()?.layers;
		j.get(e) === a && e.getLayer(a.id) && t && t[t.length - 1].id !== a.id && e.moveLayer(a.id);
	});
}
var N = "look:neon-streets";
function P(e, t, n) {
	let r = c(n).neonStreets, a = e.getStyle()?.layers.find((e) => e.type === "line" && e["source-layer"] === "transportation" && !e.id.startsWith("fx:") && !e.id.startsWith("od:") && !e.id.startsWith("look:"));
	if (!r.enabled || p("neonStreets") || !a) {
		e.getLayer(N) && e.removeLayer(N);
		return;
	}
	let o = i(r, n.ui?.sun ?? "#ffd166", h(n, f(t, g(e).time)), t.center[1]);
	if (!e.getLayer(N)) e.addLayer({
		id: N,
		type: "line",
		source: a.source,
		"source-layer": "transportation",
		filter: [
			"match",
			["get", "class"],
			[
				"motorway",
				"trunk",
				"primary",
				"secondary",
				"tertiary",
				"minor",
				"service"
			],
			!0,
			!1
		],
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: o
	}, a.id);
	else for (let [t, n] of Object.entries(o)) e.setPaintProperty(N, t, n);
}
var F = /* @__PURE__ */ new WeakMap(), I = (e) => e.getLayer("look:film-lens") ? "look:film-lens" : void 0;
async function L(e, t) {
	let n = c(t).farFocus, r = F.get(e);
	if (!n.enabled) {
		v(e, "look:far-focus", F);
		return;
	}
	if (r) {
		r.setLook(n), e.getLayer(r.id) ? e.moveLayer(r.id, I(e)) : e.addLayer(r, I(e));
		return;
	}
	let { FarFocusLayer: i } = await import("./far-focus-layer-COsMXKB0.js");
	if (F.get(e) || !e.getStyle()) return;
	let a = new i(n);
	e.addLayer(a, I(e)), F.set(e, a);
}
var R = /* @__PURE__ */ new WeakMap();
async function z(e, t) {
	let n = c(t).titlePass, r = R.get(e);
	if (!n.enabled) {
		v(e, "look:title-pass", R);
		return;
	}
	if (r) {
		e.getLayer(r.id) || e.addLayer(r);
		return;
	}
	let { TitlePassLayer: i } = await import("./title-pass-layer-DrDPphaA.js");
	if (R.get(e) || !e.getStyle()) return;
	let a = new i();
	e.addLayer(a), R.set(e, a);
}
var B = "look:lamp-sky", V = /* @__PURE__ */ new Map();
async function H(e, t, n, i) {
	let a = c(n).lampSky;
	if (!a.enabled || p("lampSky") || !t.sources.lamps) {
		for (let t of [`${B}:lines`, `${B}:stars`]) e.getLayer(t) && e.removeLayer(t);
		e.getSource(B) && e.removeSource(B);
		return;
	}
	let o = `${t.id}|${a.link}`;
	if (!V.has(o)) {
		let e = await y(t.sources.lamps.url);
		V.set(o, r((e?.features ?? []).map((e) => e.geometry.coordinates), a.link));
	}
	if (!e.getStyle()) return;
	let s = V.get(o);
	e.getSource(B) ? e.getSource(B).setData(s) : e.addSource(B, {
		type: "geojson",
		data: s
	});
	let l = h(n, f(t, g(e).time)), u = a.opacity * Math.max(.35, l);
	e.getLayer(`${B}:lines`) ? (e.setPaintProperty(`${B}:lines`, "line-color", a.line), e.setPaintProperty(`${B}:lines`, "line-opacity", u)) : e.addLayer({
		id: `${B}:lines`,
		type: "line",
		source: B,
		filter: [
			"==",
			["get", "kind"],
			"line"
		],
		paint: {
			"line-color": a.line,
			"line-width": .8,
			"line-opacity": u
		}
	}, i), e.getLayer(`${B}:stars`) ? e.setPaintProperty(`${B}:stars`, "circle-color", a.star) : e.addLayer({
		id: `${B}:stars`,
		type: "circle",
		source: B,
		filter: [
			"==",
			["get", "kind"],
			"star"
		],
		paint: {
			"circle-color": a.star,
			"circle-radius": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				1.2,
				16,
				2.4,
				19,
				4
			],
			"circle-blur": .35,
			"circle-pitch-alignment": "map"
		}
	}, i);
}
var U = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ new WeakMap();
async function G(e, t) {
	let n = c(t).shapeReveal;
	if (!n.enabled || !n.src) {
		v(e, "look:shape-reveal", U);
		return;
	}
	let r = e.getLayer("look:far-focus") ? "look:far-focus" : I(e), i = U.get(e);
	if (i && W.get(e) === n.src) {
		e.getLayer(i.id) || e.addLayer(i, r);
		return;
	}
	if (i && v(e, "look:shape-reveal", U), !C.has(n.src)) {
		let e = (await y(n.src))?.features[0]?.geometry;
		C.set(n.src, e?.type === "Polygon" ? [e.coordinates[0]] : e?.type === "MultiPolygon" ? [e.coordinates[0][0]] : []);
	}
	let a = C.get(n.src)?.[0];
	if (!a || U.get(e) || !e.getStyle()) return;
	let { ShapeRevealLayer: o } = await import("./shape-reveal-layer-BnDW8yQW.js"), s = new o(a);
	e.addLayer(s, r), U.set(e, s), W.set(e, n.src);
}
async function K(e, r, i, a) {
	let o = c(i);
	_({
		lightsOn: o.lightsOn,
		titlePass: o.titlePass,
		shapeReveal: o.shapeReveal
	}), !o.lightsOn.enabled && !d() && s(1), await x(e, r, i, a), await E(e, r, i, a), O(e, r, i), await A(e, r, i), P(e, r, i), t(o.bounce), n(o.rooms), e.triggerRepaint(), await M(e, i), await L(e, i), await z(e, i), await H(e, r, i, a), await G(e, i);
}
export { K as setEffectLooks };
