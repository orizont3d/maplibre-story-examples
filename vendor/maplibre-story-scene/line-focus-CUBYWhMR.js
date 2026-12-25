import { t as e } from "./data-B5gVUXGp.js";
import { t } from "./opacity-scale-CdMYlFBK.js";
import { a as n, o as r } from "./streets-CRbaab_m.js";
import { t as i } from "./layer-dump-CY1EuHNi.js";
import { n as a, r as o } from "./line-focus-BUjuXlJF.js";
import { a as s } from "./race-morph-DBpv4E3o.js";
var c = "od:transport-statii", l = "od:transport", u = "od:transport-halo", d = "od:transport-casing", f = "#ffd98a", p = .74, m = "#3fb950", h = "#5cf06a", g = "#b8f25e", _ = /* @__PURE__ */ new WeakMap();
function v(e, t, n) {
	let r = _.get(e) ?? /* @__PURE__ */ new Map();
	_.set(e, r);
	let i = `${t}|${n}`, a = e.getPaintProperty(t, n), o = r.get(i);
	return !o || o.wrote !== JSON.stringify(a ?? null) ? (r.set(i, {
		own: a,
		wrote: JSON.stringify(a ?? null)
	}), a) : o.own;
}
function y(e, t, n, r) {
	try {
		e.setPaintProperty(t, n, r);
	} catch {
		return;
	}
	let i = _.get(e)?.get(`${t}|${n}`);
	i && (i.wrote = JSON.stringify(e.getPaintProperty(t, n) ?? null));
}
function b(e) {
	let t = _.get(e);
	if (t) {
		for (let [n, r] of t) {
			let [t, i] = n.split("|");
			if (e.getLayer(t)) try {
				e.setPaintProperty(t, i, r.own);
			} catch {}
		}
		_.delete(e);
	}
}
var x = (e, t, n) => {
	let r = (e) => [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)), i = r(e), a = r(t);
	return `#${i.map((e, t) => Math.round(e + (a[t] - e) * n).toString(16).padStart(2, "0")).join("")}`;
}, S = "fx:focus-glow", C = "fx:focus-casing", w = "fx:focus-core", T = [
	S,
	C,
	w
], E = (e, t) => [
	"interpolate",
	["linear"],
	["zoom"],
	10,
	e,
	15,
	t
];
function D(e, t, n) {
	let r = e.getLayer(l);
	if (!e.getLayer(w)) {
		let t = e.getLayersOrder(), n = t[t.indexOf(l) + 1], i = {
			source: r.source,
			"source-layer": r.sourceLayer ?? r["source-layer"] ?? "lines",
			layout: {
				"line-cap": "round",
				"line-join": "round"
			}
		};
		e.addLayer({
			id: S,
			type: "line",
			...i,
			paint: {
				"line-color": g,
				"line-width": E(3 * 2.4, 9 * 2.4),
				"line-blur": E(4, 10),
				"line-opacity": 0
			}
		}, n), e.addLayer({
			id: C,
			type: "line",
			...i,
			paint: {
				"line-color": e.getPaintProperty(d, "line-color") ?? "#040e14",
				"line-width": E(2.2 * 1.8, 9),
				"line-opacity": 0
			}
		}, n), e.addLayer({
			id: w,
			type: "line",
			...i,
			paint: {
				"line-color": h,
				"line-width": E(1.8, 5.4),
				"line-opacity": 0
			}
		}, n);
	}
	for (let r of T) e.setFilter(r, [
		"==",
		["get", "mode"],
		t
	]), e.setLayoutProperty(r, "visibility", n > 0 ? "visible" : "none");
	e.setPaintProperty(S, "line-opacity", .6 * n), e.setPaintProperty(S, "line-color", x(m, g, n)), e.setPaintProperty(C, "line-opacity", .85 * n), e.setPaintProperty(w, "line-opacity", .95 * n), e.setPaintProperty(w, "line-color", x(m, h, n));
}
var O = "fx:hectare-cell";
function k(e, t) {
	let n = t?.cell ?? 0;
	if (n <= 0) for (let t of [O, `${O}-glow`]) e.getLayer(t) && e.setPaintProperty(t, "line-opacity", 0);
	else e.getSource(O) || e.addSource(O, {
		type: "geojson",
		data: {
			type: "Feature",
			properties: {},
			geometry: {
				type: "Polygon",
				coordinates: [[...t.ring, t.ring[0]]]
			}
		}
	}), e.getLayer(`${O}-glow`) || e.addLayer({
		id: `${O}-glow`,
		type: "line",
		source: O,
		layout: { "line-join": "miter" },
		paint: {
			"line-color": "#f4fbff",
			"line-width": 12,
			"line-blur": 8,
			"line-opacity": 0
		}
	}), e.getLayer(O) || e.addLayer({
		id: O,
		type: "line",
		source: O,
		layout: { "line-join": "miter" },
		paint: {
			"line-color": "#ffffff",
			"line-width": 3,
			"line-opacity": 0
		}
	}), e.setPaintProperty(`${O}-glow`, "line-opacity", .55 * n), e.setPaintProperty(O, "line-opacity", n);
}
var A = "fx:spot-area";
function j(e, t) {
	let n = t?.area ?? 0, r = [
		`${A}-dim`,
		`${A}-hatch`,
		`${A}-glow`,
		A
	];
	if (n <= 0) {
		for (let t of r) {
			let n = e.getLayer(t);
			n && e.setPaintProperty(t, n.type === "fill" ? "fill-opacity" : "line-opacity", 0);
		}
		return;
	}
	if (!e.getSource(A)) {
		let n = [...t.areaRing, t.areaRing[0]];
		e.addSource(A, {
			type: "geojson",
			data: {
				type: "Feature",
				properties: {},
				geometry: {
					type: "Polygon",
					coordinates: [[
						[-180, -85],
						[180, -85],
						[180, 85],
						[-180, 85],
						[-180, -85]
					], n.slice().reverse()]
				}
			}
		}), e.addSource(`${A}-line`, {
			type: "geojson",
			lineMetrics: !0,
			data: {
				type: "Feature",
				properties: {},
				geometry: {
					type: "LineString",
					coordinates: n
				}
			}
		}), e.addLayer({
			id: `${A}-dim`,
			type: "fill",
			source: A,
			paint: {
				"fill-color": "#000000",
				"fill-opacity": 0
			}
		}), e.addLayer({
			id: `${A}-glow`,
			type: "line",
			source: `${A}-line`,
			layout: { "line-join": "round" },
			paint: {
				"line-gradient": [
					"step",
					["line-progress"],
					"#f4fbff",
					1,
					"#f4fbff"
				],
				"line-width": 14,
				"line-blur": 10,
				"line-opacity": 0
			}
		}), e.addLayer({
			id: A,
			type: "line",
			source: `${A}-line`,
			layout: { "line-join": "round" },
			paint: {
				"line-gradient": [
					"step",
					["line-progress"],
					"#ffffff",
					1,
					"#ffffff"
				],
				"line-width": 2.5,
				"line-opacity": 0
			}
		});
	}
	e.setPaintProperty(`${A}-dim`, "fill-opacity", (t.areaDim ?? .35) * n);
	let i = e.getLayer("od:crestere");
	t.areaHatch && i?.source && !e.getLayer(`${A}-hatch`) && e.addLayer({
		id: `${A}-hatch`,
		type: "fill",
		source: i.source,
		"source-layer": "growth",
		filter: [
			"all",
			[
				">",
				["get", "epoch"],
				2e3
			],
			["within", {
				type: "Polygon",
				coordinates: [[...t.areaRing, t.areaRing[0]]]
			}]
		],
		paint: {
			"fill-pattern": "hatch:f4fbff",
			"fill-opacity": 0
		}
	}, A), e.getLayer(`${A}-hatch`) && e.setPaintProperty(`${A}-hatch`, "fill-opacity", t.areaHatch ? .8 * n : 0), e.setPaintProperty(`${A}-glow`, "line-opacity", .5 * n), e.setPaintProperty(A, "line-opacity", .95 * n);
	let a = Math.round((t.areaDraw ?? 1) * 100) / 100;
	for (let [t, n] of [[A, "#ffffff"], [`${A}-glow`, "#f4fbff"]]) e.setPaintProperty(t, "line-gradient", a >= 1 ? [
		"step",
		["line-progress"],
		n,
		1,
		n
	] : [
		"step",
		["line-progress"],
		n,
		Math.max(1e-4, a),
		"rgba(255,255,255,0)"
	]);
}
var M = "fx:unit-outline", N = 8, P = "fx:unit-shares", F = null, I = "";
function L(t) {
	let n = U?.id;
	return n ? F?.place === n ? F.map : (I !== n && (I = n, fetch(e(`data/${n}/manifest.json`)).then((e) => e.ok ? e.json() : null).catch(() => null).then((e) => {
		F = {
			place: n,
			map: s(e)
		};
		let r = a();
		r && t.getStyle() && Y(t, r);
	})), null) : null;
}
function R(e, t) {
	let n = (t?.outlines ?? []).filter((e) => e.label && (e.note || e.name)), r = n.some((e) => !e.note || e.note.includes("{shares}")) ? L(e) : null, i = (e) => e.note ? e.note.includes("{shares}") ? r?.get(e.name) ? e.note.replace("{shares}", r.get(e.name)) : void 0 : e.note : r?.get(e.name), a = n.filter((e) => i(e)).map((e) => ({
		type: "Feature",
		properties: {
			t: i(e),
			n: +!!e.note,
			o: Math.round(e.o * 20) / 20,
			b: +!!e.newest,
			c: e.note ? "#f4fbff" : e.colour ?? "#f4fbff"
		},
		geometry: {
			type: "Point",
			coordinates: e.label
		}
	})), o = {
		type: "FeatureCollection",
		features: a
	}, s = JSON.stringify(a.map((e) => [e.properties, e.geometry.coordinates])), c = e.getSource(P);
	if (c) c._key !== s && (c.setData?.(o), c._key = s);
	else {
		if (!a.length) return;
		e.addSource(P, {
			type: "geojson",
			data: o
		}), e.getSource(P)._key = s, e.addLayer({
			id: P,
			type: "symbol",
			source: P,
			layout: {
				"text-field": ["get", "t"],
				"text-font": ["Noto Sans Bold"],
				"text-size": [
					"case",
					[
						"==",
						["get", "n"],
						1
					],
					17,
					15
				],
				"text-offset": [
					"case",
					[
						"==",
						["get", "n"],
						1
					],
					["literal", [0, 0]],
					["literal", [0, 1.5]]
				],
				"text-anchor": [
					"case",
					[
						"==",
						["get", "n"],
						1
					],
					"center",
					"top"
				],
				"text-max-width": 16,
				"text-line-height": 1.3,
				"text-allow-overlap": !0,
				"text-ignore-placement": !0
			},
			paint: {
				"text-color": ["get", "c"],
				"text-halo-color": "#05070c",
				"text-halo-width": [
					"case",
					[
						"==",
						["get", "n"],
						1
					],
					3,
					2
				],
				"text-halo-blur": .5,
				"text-opacity": [
					"*",
					["get", "o"],
					[
						"case",
						[
							"==",
							["get", "b"],
							1
						],
						1,
						.8
					]
				]
			}
		});
	}
}
function z(e, t) {
	let r = t?.outlines ?? [];
	for (let t = 0; t < N; t++) {
		let i = r[t], a = `${M}-${t}`;
		if (!i || !i.ring) {
			for (let t of [a, `${a}-glow`]) e.getLayer(t) && e.setPaintProperty(t, "line-opacity", 0);
			continue;
		}
		let o = {
			type: "Feature",
			properties: {},
			geometry: {
				type: "LineString",
				coordinates: [...i.ring, i.ring[0]]
			}
		}, s = JSON.stringify(i.ring), c = e.getSource(a);
		if (c) c._key !== s && (c.setData?.(o), c._key = s);
		else {
			e.addSource(a, {
				type: "geojson",
				lineMetrics: !0,
				data: o
			}), e.getSource(a)._key = s;
			let t = n(e);
			e.addLayer({
				id: `${a}-glow`,
				type: "line",
				source: a,
				layout: { "line-join": "round" },
				paint: {
					"line-gradient": [
						"step",
						["line-progress"],
						"#f4fbff",
						1,
						"#f4fbff"
					],
					"line-width": 16,
					"line-blur": 12,
					"line-opacity": 0
				}
			}, t), e.addLayer({
				id: a,
				type: "line",
				source: a,
				layout: { "line-join": "round" },
				paint: {
					"line-gradient": [
						"step",
						["line-progress"],
						"#ffffff",
						1,
						"#ffffff"
					],
					"line-width": 3,
					"line-blur": 2,
					"line-opacity": 0
				}
			}, t);
		}
		let l = i.colour ?? "#f4fbff", u = Math.round(i.draw * 50) / 50, d = Math.round(i.o * 50) / 50;
		for (let t of [a, `${a}-glow`]) e.setPaintProperty(t, "line-gradient", u >= 1 ? [
			"step",
			["line-progress"],
			l,
			1,
			l
		] : [
			"step",
			["line-progress"],
			l,
			Math.max(1e-4, u),
			"rgba(255,255,255,0)"
		]);
		e.setPaintProperty(`${a}-glow`, "line-opacity", (i.newest ? .55 : i.label ? .4 : .3) * d), e.setPaintProperty(a, "line-opacity", (i.newest ? .95 : i.label ? .7 : .5) * d);
	}
	R(e, t);
}
var B = "fx:growth-ring", V = [
	"#3e4a68",
	"#8a6f8c",
	"#c4523b"
], H = [
	"before_1975",
	"to_2000",
	"to_2020"
], U = null;
function W(t, i) {
	let a = i?.rings, o = U?.sources;
	if (!a) for (let e = 0; e < 3; e++) for (let n of [`${B}-${e}`, `${B}-line-${e}`]) t.getLayer(n) && t.setPaintProperty(n, n.includes("-line-") ? "line-opacity" : "fill-opacity", 0);
	else if (o?.["growth-rings"] && o["growth-rings-lines"]) {
		if (!t.getSource(B)) {
			t.addSource(B, {
				type: "geojson",
				data: e(o["growth-rings"].url)
			}), t.addSource(`${B}-lines`, {
				type: "geojson",
				data: e(o["growth-rings-lines"].url),
				lineMetrics: !0
			});
			let i = n(t), a = r(t);
			for (let e of [
				2,
				1,
				0
			]) t.addLayer({
				id: `${B}-${e}`,
				type: "fill",
				source: B,
				filter: [
					"==",
					["get", "class"],
					H[e]
				],
				paint: {
					"fill-color": V[e],
					"fill-opacity": 0
				}
			}, a);
			for (let e of [
				2,
				1,
				0
			]) t.addLayer({
				id: `${B}-line-${e}`,
				type: "line",
				source: `${B}-lines`,
				filter: [
					"==",
					["get", "class"],
					H[e]
				],
				layout: { "line-join": "round" },
				paint: {
					"line-width": 1.4,
					"line-opacity": 0,
					"line-gradient": [
						"step",
						["line-progress"],
						"#e6edf3",
						1,
						"#e6edf3"
					]
				}
			}, i);
		}
		for (let e = 0; e < 3; e++) {
			t.setPaintProperty(`${B}-${e}`, "fill-opacity", .82 * a.o[e]), t.setPaintProperty(`${B}-line-${e}`, "line-opacity", a.lines === !1 ? 0 : .7 * a.o[e]);
			let n = Math.round(a.d[e] * 50) / 50;
			t.setPaintProperty(`${B}-line-${e}`, "line-gradient", n >= 1 ? [
				"step",
				["line-progress"],
				"#e6edf3",
				1,
				"#e6edf3"
			] : [
				"step",
				["line-progress"],
				"#e6edf3",
				Math.max(1e-4, n),
				"rgba(230,237,243,0)"
			]);
		}
	}
}
var G = "fx:reach";
function K(e, t) {
	let n = 111320 * Math.cos(e[1] * Math.PI / 180), r = [];
	for (let i = 0; i <= 48; i++) {
		let a = i / 48 * 2 * Math.PI;
		r.push([e[0] + t * Math.cos(a) / n, e[1] + t * Math.sin(a) / 110540]);
	}
	return r;
}
var q = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n];
function J(e, t) {
	let i = t?.reach, a = {
		disc: `${G}-disc`,
		discLine: `${G}-disc-line`,
		stops: `${G}-stops`,
		far: `${G}-far`,
		farGlow: `${G}-far-glow`,
		line: `${G}-line`,
		lineCase: `${G}-line-case`,
		text: `${G}-text`
	};
	if (!i) {
		if (e.getLayer(a.disc)) for (let [t, n] of [
			[a.disc, "fill-opacity"],
			[a.discLine, "line-opacity"],
			[a.stops, "circle-opacity"],
			[a.stops, "circle-stroke-opacity"],
			[a.far, "fill-opacity"],
			[a.farGlow, "line-opacity"],
			[a.line, "line-opacity"],
			[a.lineCase, "line-opacity"],
			[a.text, "text-opacity"]
		]) e.setPaintProperty(t, n, 0);
		return;
	}
	let o = (e) => ({
		type: "FeatureCollection",
		features: e
	}), s = o(i.stops.map((e) => ({
		type: "Feature",
		properties: {},
		geometry: {
			type: "Polygon",
			coordinates: [K(e, i.radius)]
		}
	}))), c = o(i.stops.map((e) => ({
		type: "Feature",
		properties: {},
		geometry: {
			type: "Point",
			coordinates: e
		}
	}))), l = o(i.far.map((e, t) => ({
		type: "Feature",
		properties: {
			o: (i.cells[t]?.o ?? 1) * i.o,
			h: i.cells[t]?.h ?? 0
		},
		geometry: {
			type: "Polygon",
			coordinates: [[...e, e[0]]]
		}
	}))), u = (t, n, r) => {
		let i = e.getSource(t);
		return i ? (i._key !== r && (i.setData?.(n), i._key = r), !1) : (e.addSource(t, {
			type: "geojson",
			data: n
		}), e.getSource(t)._key = r, !0);
	}, d = JSON.stringify([
		i.stops,
		i.radius,
		i.far.length,
		i.far[0]
	]), f = u(a.disc, s, d);
	u(a.stops, c, d), u(a.far, l, `${d}|${i.o}|${JSON.stringify(i.cells)}`);
	let p = i.line, m = p ? q(p.from, p.to, Math.max(.001, p.draw)) : null;
	if (u(a.line, o(p ? [{
		type: "Feature",
		properties: {},
		geometry: {
			type: "LineString",
			coordinates: [p.from, m]
		}
	}] : []), JSON.stringify([p?.from, m])), u(a.text, o(p?.text ? [{
		type: "Feature",
		properties: { t: p.text },
		geometry: {
			type: "Point",
			coordinates: p.to
		}
	}] : []), JSON.stringify([p?.to, p?.text])), f) {
		let t = n(e), o = r(e);
		e.addLayer({
			id: a.disc,
			type: "fill",
			source: a.disc,
			paint: {
				"fill-color": "#6fd3ff",
				"fill-opacity": 0
			}
		}, o), e.addLayer({
			id: a.far,
			type: "fill",
			source: a.far,
			paint: {
				"fill-color": i.colour,
				"fill-opacity": 0
			}
		}, o), e.addLayer({
			id: a.farGlow,
			type: "line",
			source: a.far,
			layout: { "line-join": "round" },
			paint: {
				"line-color": i.colour,
				"line-width": 9,
				"line-blur": 7,
				"line-opacity": 0
			}
		}, t), e.addLayer({
			id: a.discLine,
			type: "line",
			source: a.disc,
			layout: { "line-join": "round" },
			paint: {
				"line-color": "#9be7ff",
				"line-width": 1.6,
				"line-dasharray": [2, 1.6],
				"line-opacity": 0
			}
		}, t), e.addLayer({
			id: a.stops,
			type: "circle",
			source: a.stops,
			paint: {
				"circle-radius": 5,
				"circle-color": "#e9fbff",
				"circle-stroke-color": "#05070c",
				"circle-stroke-width": 1.5,
				"circle-opacity": 0,
				"circle-stroke-opacity": 0,
				"circle-pitch-alignment": "viewport"
			}
		}, t), e.addLayer({
			id: a.lineCase,
			type: "line",
			source: a.line,
			layout: { "line-cap": "round" },
			paint: {
				"line-color": "#05070c",
				"line-width": 5,
				"line-opacity": 0
			}
		}, t), e.addLayer({
			id: a.line,
			type: "line",
			source: a.line,
			layout: { "line-cap": "butt" },
			paint: {
				"line-color": "#ffffff",
				"line-width": 3,
				"line-dasharray": [1.6, 1.2],
				"line-opacity": 0
			}
		}, t), e.addLayer({
			id: a.text,
			type: "symbol",
			source: a.text,
			layout: {
				"text-field": ["get", "t"],
				"text-font": ["Noto Sans Bold"],
				"text-size": 17,
				"text-anchor": "bottom",
				"text-offset": [0, -.8],
				"text-max-width": 14,
				"text-allow-overlap": !0,
				"text-ignore-placement": !0
			},
			paint: {
				"text-color": "#ffffff",
				"text-halo-color": "#05070c",
				"text-halo-width": 3,
				"text-halo-blur": .5,
				"text-opacity": 0
			}
		});
	}
	let h = i.o, g = x(i.colour, "#ffd9b8", .55);
	e.setPaintProperty(a.disc, "fill-opacity", .1 * h), e.setPaintProperty(a.discLine, "line-opacity", .85 * h), e.setPaintProperty(a.stops, "circle-opacity", h), e.setPaintProperty(a.stops, "circle-stroke-opacity", h), e.setPaintProperty(a.far, "fill-color", [
		"interpolate",
		["linear"],
		["get", "h"],
		0,
		i.colour,
		1,
		g
	]), e.setPaintProperty(a.far, "fill-opacity", [
		"*",
		.92,
		["get", "o"]
	]), e.setPaintProperty(a.farGlow, "line-color", [
		"interpolate",
		["linear"],
		["get", "h"],
		0,
		i.colour,
		1,
		g
	]), e.setPaintProperty(a.farGlow, "line-opacity", [
		"*",
		["get", "o"],
		[
			"+",
			.2,
			[
				"*",
				.6,
				["get", "h"]
			]
		]
	]), e.setPaintProperty(a.line, "line-opacity", p ? h : 0), e.setPaintProperty(a.lineCase, "line-opacity", p ? .6 * h : 0), e.setPaintProperty(a.text, "text-opacity", p ? p.textO * h : 0);
}
function Y(e, n) {
	if (!e.getStyle() || (J(e, n), W(e, n), k(e, n), j(e, n), z(e, n), !e.getLayer(l))) return;
	if (!n) {
		b(e);
		for (let t of T) e.getLayer(t) && e.setLayoutProperty(t, "visibility", "none");
		return;
	}
	if (e.getLayer(c)) {
		let r = n.stops, i = v(e, c, "circle-radius"), a = v(e, c, "circle-stroke-width"), o = v(e, c, "circle-stroke-color"), s = v(e, c, "circle-color");
		y(e, c, "circle-radius", r > 0 ? t(i, 1 + .8 * r) : i), y(e, c, "circle-stroke-width", r > 0 ? t(a ?? 1, 1 + 1.2 * r) : a), y(e, c, "circle-stroke-color", r > 0 && typeof o == "string" && o.startsWith("#") ? x(o.slice(0, 7), f, r) : o), y(e, c, "circle-color", r > 0 && typeof s == "string" && s.startsWith("#") ? x(s.slice(0, 7), f, .7 * r) : s);
	}
	let r = n.mode ? Math.round(n.k * 20) / 20 : 0, a = n.mode ?? "";
	for (let n of [
		l,
		u,
		d
	]) {
		if (!e.getLayer(n)) continue;
		let i = v(e, n, "line-opacity");
		y(e, n, "line-opacity", r > 0 ? t(i, 1 - p * r) : i);
	}
	if (a) D(e, a, r);
	else for (let t of T) e.getLayer(t) && e.setLayoutProperty(t, "visibility", "none");
	n.stops >= .99 && i(e, "stops-lit", { focus: n }), r >= 1 && i(e, "trolleybus-forward", { focus: n });
}
function X(e, t) {
	t && (U = t), o((t) => Y(e, t));
	let n = a();
	n && Y(e, n);
}
export { X as wireFocus };
