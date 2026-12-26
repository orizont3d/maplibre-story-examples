import { t as e } from "./roads-CyBpTQ7C.js";
var t = [
	"motorway",
	"trunk",
	"primary"
], n = [
	"motorway",
	"trunk",
	"primary",
	"secondary"
], r = {
	centre: .15,
	lane: .12,
	edge: .12,
	crossingWidth: 3,
	stripe: .5
};
function i(e) {
	let t = e.replace("#", ""), n = parseInt(t.length === 3 ? t.split("").map((e) => e + e).join("") : t, 16);
	return [
		n >> 16 & 255,
		n >> 8 & 255,
		n & 255
	];
}
var a = (e) => `#${e.map((e) => Math.round(Math.min(255, Math.max(0, e))).toString(16).padStart(2, "0")).join("")}`;
function o(e, t, n) {
	let r = i(e), o = i(t);
	return a(r.map((e, t) => e * (1 - n) + o[t] * n));
}
function s(e) {
	let t = (e?.mode ?? "dark") === "dark", n = e?.palette.bg ?? "#040e14", r = e?.palette.ink ?? "#d2ffff", i = t ? {
		asphalt: o(n, r, .14),
		footway: o(n, r, .26),
		kerb: o(n, r, .45),
		marking: o(r, n, .4),
		markingOpacity: .9,
		grain: .12,
		lanes: !0,
		crossings: !0
	} : {
		asphalt: o(n, r, .2),
		footway: o(n, r, .1),
		kerb: o(n, r, .3),
		marking: o(r, n, .5),
		markingOpacity: .9,
		grain: .3,
		lanes: !0,
		crossings: !0
	}, a = e?.street ?? {}, s = {
		...i,
		...Object.fromEntries(Object.entries(a).filter(([, e]) => e != null))
	};
	return s.grain = Math.min(1, Math.max(0, s.grain)), s.markingOpacity = Math.min(1, Math.max(0, s.markingOpacity)), s;
}
function c(e = 64, t = 7) {
	let n = new Uint8ClampedArray(e * e * 4), r = t >>> 0, i = () => (r = r * 1664525 + 1013904223 >>> 0, r / 4294967296);
	for (let t = 0; t < e * e; t++) {
		let e = i(), r = e > .5;
		n[t * 4] = n[t * 4 + 1] = n[t * 4 + 2] = r ? 255 : 0, n[t * 4 + 3] = Math.round(Math.abs(e - .5) * 2 * 90);
	}
	return n;
}
var l = [15, 24];
function u(e, t, n) {
	return e * 2 ** t / (78271.51696 * Math.cos(n * Math.PI / 180));
}
function d(e, t) {
	return [
		"interpolate",
		["exponential", 2],
		["zoom"],
		...l.flatMap((n) => [n, u(e, n, t)])
	];
}
function f(i, a, o, s) {
	let c = (e) => d(e, o), l = [
		"match",
		["geometry-type"],
		["LineString", "MultiLineString"],
		!0,
		!1
	], u = (e) => [
		"all",
		l,
		[
			"==",
			["get", "class"],
			e
		],
		[
			"!=",
			["get", "brunnel"],
			"tunnel"
		]
	], f = [
		"interpolate",
		["linear"],
		["zoom"],
		15,
		0,
		16,
		1
	], p = [
		"interpolate",
		["linear"],
		["zoom"],
		16,
		0,
		17,
		a.markingOpacity
	], m = {
		source: i,
		"source-layer": "transportation",
		minzoom: 15,
		layout: {
			"line-cap": "round",
			"line-join": "round"
		}
	}, h = {
		source: i,
		"source-layer": "transportation",
		minzoom: 16,
		layout: {
			"line-cap": "butt",
			"line-join": "round"
		}
	}, g = Object.entries(e), _ = [];
	for (let [e, t] of g) _.push({
		id: `fx:street:footway:${e}`,
		type: "line",
		...m,
		filter: u(e),
		paint: {
			"line-color": a.footway,
			"line-width": c(t + 4),
			"line-opacity": f
		}
	});
	for (let [e, t] of g) _.push({
		id: `fx:street:kerb:${e}`,
		type: "line",
		...m,
		filter: u(e),
		paint: {
			"line-color": a.kerb,
			"line-width": c(t + .3),
			"line-opacity": f
		}
	});
	for (let [e, t] of g) _.push({
		id: `fx:street:carriageway:${e}`,
		type: "line",
		...m,
		filter: u(e),
		paint: {
			"line-color": a.asphalt,
			"line-width": c(t),
			"line-opacity": f
		}
	});
	if (s && a.grain > 0) for (let [e, t] of g) _.push({
		id: `fx:street:grain:${e}`,
		type: "line",
		...m,
		filter: u(e),
		paint: {
			"line-pattern": s,
			"line-width": c(t),
			"line-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				15,
				0,
				16,
				a.grain
			]
		}
	});
	for (let [e] of g) e !== "service" && _.push({
		id: `fx:street:centre:${e}`,
		type: "line",
		...h,
		filter: [
			"all",
			u(e),
			[
				"!=",
				["get", "oneway"],
				1
			]
		],
		paint: {
			"line-color": a.marking,
			"line-width": c(r.centre),
			"line-dasharray": [20, 20],
			"line-opacity": p
		}
	});
	if (a.lanes) for (let [e, i] of g) for (let o of [-1, 1]) {
		let s = o < 0 ? "l" : "r";
		t.includes(e) && _.push({
			id: `fx:street:lane:${e}:${s}`,
			type: "line",
			...h,
			filter: u(e),
			paint: {
				"line-color": a.marking,
				"line-width": c(r.lane),
				"line-offset": c(o * i / 4),
				"line-dasharray": [25, 25],
				"line-opacity": p
			}
		}), n.includes(e) && _.push({
			id: `fx:street:edge:${e}:${s}`,
			type: "line",
			...h,
			filter: u(e),
			paint: {
				"line-color": a.marking,
				"line-width": c(r.edge),
				"line-offset": c(o * (i / 2 - .3)),
				"line-opacity": p
			}
		});
	}
	return a.crossings && _.push({
		id: "fx:street:crossing",
		type: "line",
		...h,
		filter: [
			"all",
			l,
			[
				"==",
				["get", "subclass"],
				"crossing"
			]
		],
		paint: {
			"line-color": a.marking,
			"line-width": c(r.crossingWidth),
			"line-dasharray": [r.stripe / r.crossingWidth, r.stripe / r.crossingWidth],
			"line-opacity": p
		}
	}), _;
}
function p(t, n, r) {
	let i = [
		"match",
		["geometry-type"],
		["LineString", "MultiLineString"],
		!0,
		!1
	];
	return Object.entries(e).map(([e, a]) => ({
		id: `fx:street:wet:${e}`,
		type: "line",
		source: t,
		"source-layer": "transportation",
		minzoom: 13,
		filter: [
			"all",
			i,
			[
				"==",
				["get", "class"],
				e
			],
			[
				"!=",
				["get", "brunnel"],
				"tunnel"
			]
		],
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": "#000000",
			"line-width": d(a, n),
			"line-opacity": r
		}
	}));
}
export { u as a, p as c, c as i, t as n, f as o, l as r, s, n as t };
