import { r as e } from "./fx-C6A3OkC5.js";
import { n as t, r as n } from "./building-look-DAJu8qf3.js";
import { t as r } from "./green-roof-bfcbuFdX.js";
var i = {
	enabled: !1,
	share: .25,
	color: "#d9733f",
	rest: "#efe3c8",
	cap: .6,
	unknown: !0,
	landmarks: {},
	green: null,
	greenOnly: !1
};
function a(e) {
	let t = e?.roofColors ?? {};
	return {
		...i,
		...t,
		landmarks: {
			...i.landmarks,
			...t.landmarks ?? {}
		}
	};
}
var o = "0123456789abcdef", s = (e) => Math.round(Math.min(1, Math.max(0, e)) * 16), c = [
	"coalesce",
	["get", "id"],
	""
], l = [
	"concat",
	"z",
	c
], u = [
	"index-of",
	["downcase", [
		"slice",
		l,
		[
			"-",
			["length", l],
			1
		]
	]],
	o
], d = [
	"coalesce",
	["get", "h"],
	[
		"case",
		[
			"all",
			[
				"==",
				["get", "roof_src"],
				"inferred"
			],
			[
				"match",
				["get", "roof"],
				[...n],
				!0,
				!1
			]
		],
		t,
		9
	]
];
function f(e, t, i) {
	let a = [];
	e.unknown || a.push([
		"!=",
		["get", "h"],
		null
	]), t > 0 && a.push([
		"<",
		[
			"coalesce",
			["get", "h"],
			0
		],
		t
	]), i && a.push(["!", [
		"match",
		["get", "roof"],
		[...n],
		!0,
		!1
	]]), e.green && e.greenOnly && a.push(r);
	let o = a.length ? ["all", ...a] : ["boolean", !0], l = [
		"case",
		[
			"all",
			[
				">=",
				u,
				0
			],
			[
				"<",
				u,
				s(e.share)
			]
		],
		e.color,
		e.rest
	], f = Object.entries(e.landmarks), p = e.green ? [
		"case",
		r,
		e.green,
		l
	] : l;
	return {
		filter: o,
		color: f.length ? [
			"match",
			c,
			...f.flat(),
			p
		] : p,
		base: d,
		height: [
			"+",
			d,
			e.cap
		]
	};
}
var p = "fx:roof-colors";
function m(t, n, r, i) {
	let o = a(r.fx), s = `${n.id}/buildings`;
	if (!o.enabled || !t.getSource(s) || !(t.getLayer("cladiri-3d") || t.getLayer("od:cladiri-3d"))) {
		t.getLayer("fx:roof-colors") && t.removeLayer(p);
		return;
	}
	let c = e(r), l = f(o, c.extrusion.glass?.fromH ?? 0, c.roofs.enabled), u = c.extrusion.fromZoom ?? 0, d = u > 0 && !(o.green && o.greenOnly) ? [
		"interpolate",
		["linear"],
		["zoom"],
		u - .6,
		0,
		u,
		1
	] : 1;
	t.getLayer("fx:roof-colors") && t.removeLayer(p), t.addLayer({
		id: p,
		type: "fill-extrusion",
		source: s,
		"source-layer": "buildings",
		filter: l.filter,
		paint: {
			"fill-extrusion-color": l.color,
			"fill-extrusion-base": l.base,
			"fill-extrusion-height": l.height,
			"fill-extrusion-opacity": d,
			"fill-extrusion-vertical-gradient": !1
		}
	}, i);
}
export { m as setRoofColors };
