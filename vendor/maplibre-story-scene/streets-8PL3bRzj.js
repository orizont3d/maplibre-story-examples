import { r as e, v as t } from "./fx-C6A3OkC5.js";
import { f as n, s as r, u as i } from "./atmosphere-D9yDpNKd.js";
import { c as a, i as o, o as s, s as c } from "./street-BeqSKzbA.js";
var l = /* @__PURE__ */ new Set(["name_en", "name:en"]), u = (e, t) => Array.isArray(e) && e.length === 2 && e[0] === "get" && typeof e[1] == "string" && (t === void 0 || e[1] === t), d = (e) => u(e) && l.has(e[1]);
function f(e) {
	if (typeof e == "string") return /\{name(_en|:en)\}/.test(e) ? e.replace(/\{name(_en|:en)\}/g, "{name}") : e;
	if (Array.isArray(e)) {
		if (d(e)) return [
			"coalesce",
			["get", "name"],
			e
		];
		if (e[0] === "literal") return e;
		if (e[0] === "coalesce") {
			let t = e.slice(1).map((e) => d(e) ? e : f(e)), n = t.findIndex(d), r = t.findIndex((e) => u(e, "name"));
			if (n >= 0 && (r < 0 || r > n)) {
				let e = t.filter((e, t) => t !== r);
				return e.splice(n, 0, ["get", "name"]), ["coalesce", ...e];
			}
			return t.some((t, n) => t !== e[n + 1]) ? ["coalesce", ...t] : e;
		}
		let t = e.slice(1).map(f);
		return t.some((t, n) => t !== e[n + 1]) ? [e[0], ...t] : e;
	}
	if (e && typeof e == "object" && Array.isArray(e.stops)) {
		let t = e, n = !1, r = t.stops.map(([e, t]) => {
			let r = f(t);
			return r !== t && (n = !0), [e, r];
		});
		return n ? {
			...t,
			stops: r
		} : e;
	}
	return e;
}
var p = (e) => /^(od|fx|three)[:-]|^od-fx/.test(e);
function m(e) {
	return Object.entries(e.getStyle()?.sources ?? {}).find(([, e]) => e.type === "vector")?.[0];
}
var h = [
	"motorway",
	"trunk",
	"primary",
	"secondary",
	"tertiary",
	"minor"
], g = [
	{
		id: "fx:halo-wide",
		width: [
			11,
			5,
			14,
			14,
			17,
			34
		],
		blur: 14,
		opacity: .12,
		core: !1
	},
	{
		id: "fx:halo-mid",
		width: [
			11,
			2.5,
			14,
			6,
			17,
			14
		],
		blur: 6,
		opacity: .26,
		core: !1
	},
	{
		id: "fx:halo-core",
		width: [
			11,
			.8,
			14,
			1.6,
			17,
			3.5
		],
		blur: 1.2,
		opacity: .7,
		core: !0
	}
], _ = [
	"match",
	["get", "class"],
	[
		"motorway",
		"trunk",
		"primary"
	],
	1,
	["secondary", "tertiary"],
	.75,
	.45
], v = {
	id: "fx:halo-spill",
	width: [
		12,
		10,
		15,
		26,
		17,
		60
	],
	blur: 24
};
function y(t, i, a) {
	let o = m(t);
	if (!o || t.getLayer(g[0].id)) return;
	let s = e(a).glow;
	for (let e of g) t.addLayer({
		id: e.id,
		type: "line",
		source: o,
		"source-layer": "transportation",
		minzoom: 10,
		filter: [
			"all",
			[
				"match",
				["geometry-type"],
				["LineString", "MultiLineString"],
				!0,
				!1
			],
			[
				"match",
				["get", "class"],
				h,
				!0,
				!1
			]
		],
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": e.core ? r([n(a), "#ffffff"], [1 - s.coreWhite, s.coreWhite]) : n(a),
			"line-width": [
				"interpolate",
				["exponential", 1.5],
				["zoom"],
				...e.width.map((e, t) => t % 2 ? e * s.width : e)
			],
			"line-blur": e.blur * s.blur,
			"line-opacity": 0
		}
	}, i);
}
var b = /path|pier|rail|ferry|aerial|tunnel|transit|cable/;
function x(t, n) {
	let r = e(n).labels.streetNameSpread;
	for (let e of t.getStyle().layers) {
		if (e.type !== "symbol" || !("source-layer" in e) || !/^transportation/.test(String(e["source-layer"]))) continue;
		let n = S(e.layout, r);
		if (n) for (let [r, i] of Object.entries(n)) try {
			t.setLayoutProperty(e.id, r, i);
		} catch {}
	}
}
function S(e, t) {
	if (!e) return null;
	let n = e["symbol-placement"];
	if (!(n === "line" || Array.isArray(n) && JSON.stringify(n).includes("\"line\""))) return null;
	let r = typeof e["symbol-spacing"] == "number" ? e["symbol-spacing"] : 250;
	if (!("icon-image" in e || /"ref"/.test(JSON.stringify(e["text-field"] ?? "")))) return { "symbol-spacing": [
		"interpolate",
		["linear"],
		["zoom"],
		16,
		r,
		19,
		r * t
	] };
	let i = [
		"interpolate",
		["linear"],
		["zoom"],
		15,
		2,
		17,
		60,
		19,
		140
	];
	return {
		"symbol-spacing": [
			"interpolate",
			["linear"],
			["zoom"],
			15,
			Math.max(r, 300),
			19,
			Math.max(r, 300) * t * 2
		],
		"text-padding": i,
		..."icon-image" in e ? { "icon-padding": i } : {}
	};
}
var C = [
	"U+0000-024F",
	"U+0300-036F",
	"U+1E00-1EFF",
	"U+2000-206F",
	"U+20AC",
	"U+2122"
], w = {
	"EB Garamond Italic": [{
		url: "/fonts/ebgaramond/ebgaramond-italic.woff2",
		"unicode-range": C
	}],
	"EB Garamond Medium": [{
		url: "/fonts/ebgaramond/ebgaramond-medium.woff2",
		"unicode-range": C
	}],
	"Caveat Medium": [{
		url: "/fonts/caveat/caveat-medium.woff2",
		"unicode-range": C
	}]
};
function T(t, n) {
	let i = e(n).waterLabels;
	if (!i.enabled || !n) return;
	let a = i.font in w;
	a && typeof t.setFontFaces == "function" && t.setFontFaces(w);
	let o = i.color || (n.mode === "dark" ? r([n.palette.ink, "#8fd3f4"], [.45, .55]) : i.lightColor || r([n.palette.ink, "#2a6f97"], [.45, .55]));
	for (let e of t.getStyle().layers) {
		if (e.type !== "symbol" || !("source-layer" in e) || !/^(waterway|water_name)$/.test(String(e["source-layer"]))) continue;
		let r = e.layout?.["symbol-placement"] === "line", s = i.caps && String(e["source-layer"]) === "water_name", c = i.capsFont in w;
		t.setLayoutProperty(e.id, "text-font", s ? c ? [i.capsFont, "Noto Sans Regular"] : ["Noto Sans Regular"] : a ? [i.font, "Noto Sans Italic"] : [i.font]), t.setLayoutProperty(e.id, "text-letter-spacing", s ? i.capsSpacing : i.letterSpacing), t.setLayoutProperty(e.id, "text-transform", s ? "uppercase" : "none"), t.setLayoutProperty(e.id, "text-size", [
			"interpolate",
			["linear"],
			["zoom"],
			10,
			i.size * .8,
			14,
			i.size,
			18,
			i.size * 1.35
		]), r && (t.setLayoutProperty(e.id, "symbol-spacing", i.spacing), t.setLayoutProperty(e.id, "text-rotation-alignment", "map"), t.setLayoutProperty(e.id, "text-pitch-alignment", "viewport")), t.setPaintProperty(e.id, "text-color", o), t.setPaintProperty(e.id, "text-opacity", i.opacity), t.setPaintProperty(e.id, "text-halo-color", n.palette.bg), t.setPaintProperty(e.id, "text-halo-width", 1.3);
	}
}
var E = /* @__PURE__ */ new WeakMap();
function D(e) {
	E.delete(e);
}
function O(e, n) {
	for (let [t, n] of E.get(e) ?? []) if (e.getLayer(t)) {
		for (let [r, i] of Object.entries(n.layout)) try {
			e.setLayoutProperty(t, r, i);
		} catch {}
		if (n.filter) try {
			e.setFilter(t, n.filter.v ?? null);
		} catch {}
		n.zoom && e.setLayerZoomRange(t, n.zoom[0], n.zoom[1]);
	}
	let r = e.getStyle().layers, i = /* @__PURE__ */ new Map();
	E.set(e, i);
	let a = [...t(r, n), ...n.basemap.overrides ?? []];
	for (let t of a) {
		let n = new RegExp(t.match);
		for (let a of r) {
			if (!n.test(a.id)) continue;
			for (let [n, r] of Object.entries(t.paint ?? {})) try {
				e.setPaintProperty(a.id, n, r);
			} catch {}
			if (!t.layout && t.filter === void 0 && t.minzoom === void 0 && t.maxzoom === void 0) continue;
			let r = i.get(a.id) ?? { layout: {} };
			i.set(a.id, r);
			for (let [n, i] of Object.entries(t.layout ?? {})) try {
				n in r.layout || (r.layout[n] = e.getLayoutProperty(a.id, n)), e.setLayoutProperty(a.id, n, i);
			} catch {}
			if (t.filter !== void 0) try {
				r.filter ||= { v: e.getFilter(a.id) }, e.setFilter(a.id, t.filter);
			} catch {}
			if (t.minzoom !== void 0 || t.maxzoom !== void 0) {
				let n = a;
				r.zoom ||= [n.minzoom ?? 0, n.maxzoom ?? 24], e.setLayerZoomRange(a.id, t.minzoom ?? r.zoom[0], t.maxzoom ?? r.zoom[1]);
			}
		}
	}
	k(e);
}
function k(e) {
	for (let t of e.getStyle().layers) {
		if (t.type !== "symbol" || p(t.id)) continue;
		let n;
		try {
			n = e.getLayoutProperty(t.id, "text-field");
		} catch {
			continue;
		}
		if (n === void 0) continue;
		let r = f(n);
		if (r !== n) try {
			e.setLayoutProperty(t.id, "text-field", r);
		} catch {}
	}
}
function A(e) {
	let t = e.getStyle().layers.filter((e) => !e.id.startsWith("od:") && !e.id.startsWith("fx:"));
	return t[t.map((e) => e.type !== "symbol").lastIndexOf(!0) + 1]?.id;
}
function j(e) {
	return e.getStyle().layers.find((e) => e.type === "line" && "source-layer" in e && e["source-layer"] === "transportation" && !e.id.startsWith("fx:") && !e.id.startsWith("od:"))?.id ?? A(e);
}
function M(e) {
	for (let t of e.getStyle().layers) t.id.startsWith("fx:street:") && e.removeLayer(t.id);
}
function N(e, t, n) {
	let r = m(e);
	if (!r || e.getLayer("fx:street:carriageway:primary")) return;
	let i = c(n);
	for (let t of e.getStyle().layers) t.type !== "line" || !("source-layer" in t) || t["source-layer"] !== "transportation" || t.id.startsWith("fx:") || t.id.startsWith("od:") || b.test(t.id) || e.setLayerZoomRange(t.id, t.minzoom ?? 0, Math.min(t.maxzoom ?? 24, 16));
	let a = `od-grain-${n?.id ?? "default"}`;
	i.grain > 0 && !e.hasImage(a) && e.addImage(a, {
		width: 64,
		height: 64,
		data: o(64)
	}, { pixelRatio: 2 });
	for (let n of s(r, i, e.getCenter().lat, a)) e.addLayer(n, t);
}
function P(t, r, i) {
	let a = m(t);
	a && t.getLayer(g[0].id) && (t.getLayer(v.id) ? t.moveLayer(v.id, r) : t.addLayer({
		id: v.id,
		type: "line",
		source: a,
		"source-layer": "transportation",
		minzoom: 12,
		filter: [
			"all",
			[
				"match",
				["geometry-type"],
				["LineString", "MultiLineString"],
				!0,
				!1
			],
			[
				"match",
				["get", "class"],
				h,
				!0,
				!1
			]
		],
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": n(i),
			"line-width": [
				"interpolate",
				["exponential", 1.5],
				["zoom"],
				...v.width.map((t, n) => n % 2 ? t * e(i).glow.width : t)
			],
			"line-blur": v.blur * e(i).glow.blur,
			"line-opacity": 0
		}
	}, r));
}
var F = /* @__PURE__ */ new WeakMap(), I = (e, t) => `${Math.round(e * 100)}|${t.spill}|${t.opacity}`;
function L(t, n, r) {
	let a = 1 - i(-8, 4, n.altitude), o = e(r).glow, s = I(a, o), c = t.getLayer(v.id) ?? t.getLayer(g[0]?.id ?? ""), l = F.get(t);
	if (!(l && l.k === s && l.layer === c)) {
		F.set(t, {
			k: s,
			layer: c
		}), t.getLayer(v.id) && t.setPaintProperty(v.id, "line-opacity", [
			"*",
			Math.min(1, o.spill * a),
			_
		]);
		for (let e of g) t.getLayer(e.id) && t.setPaintProperty(e.id, "line-opacity", [
			"*",
			Math.min(1, e.opacity * o.opacity * a),
			_
		]);
	}
}
function R(e, t, n) {
	let r = m(e), i = e.getStyle()?.layers.filter((e) => e.id.startsWith("fx:street:wet:")).map((e) => e.id) ?? [];
	if (!t || !r) for (let t of i) e.removeLayer(t);
	else if (!i.length) for (let t of a(r, e.getCenter().lat, .32)) e.addLayer(t, n);
}
export { A as a, P as c, R as d, x as f, O as i, M as l, m, N as n, j as o, T as p, y as r, D as s, w as t, L as u };
