import { t as e } from "./data-12-ixFeH.js";
import { r as t } from "./fx-BSrPkVf4.js";
import { n, r } from "./along-BAyWNnlS.js";
import { n as i, t as a } from "./ribbon-draw-DwTjfB8e.js";
import { n as o } from "./esm-DXgY9h21.js";
import { r as s } from "./style-layers-DEYoK-SF.js";
import { n as c } from "./anim-clock-CcNz7O9S.js";
import { n as l } from "./valley-BMhTdZSW.js";
import { r as u, t as d } from "./pbf-XXbxIHvX.js";
var f = 111320;
function p(e, t) {
	let n = Math.cos(t[1] * Math.PI / 180), r = Infinity, i = 0;
	for (let a = 1; a < e.pts.length; a++) {
		let o = e.pts[a - 1], s = e.pts[a], c = (o[0] - t[0]) * n * f, l = (o[1] - t[1]) * f, u = (s[0] - o[0]) * n * f, d = (s[1] - o[1]) * f, p = u * u + d * d || 1, m = Math.max(0, Math.min(1, -(c * u + l * d) / p)), h = Math.hypot(c + u * m, l + d * m);
		h < r && (r = h, i = e.cum[a - 1] + (e.cum[a] - e.cum[a - 1]) * m);
	}
	return e.length > 0 ? Math.min(1, Math.max(0, i / e.length)) : 0;
}
function m(e, t) {
	let r = 0;
	for (let i of t) for (let t of i) {
		let i = n(e, p(e, t) * e.length), a = Math.cos(t[1] * Math.PI / 180);
		r = Math.max(r, Math.hypot((i[0] - t[0]) * a * f, (i[1] - t[1]) * f));
	}
	return r;
}
function h(e, t, n = 20) {
	let r = [], i = [];
	for (let a of t) for (let t = 1; t < a.length; t++) {
		let o = a[t - 1], s = a[t], c = Math.cos(o[1] * Math.PI / 180), l = Math.max(1, Math.ceil(Math.hypot((s[0] - o[0]) * c * f, (s[1] - o[1]) * f) / n)), u = o, d = p(e, o);
		for (let t = 1; t <= l; t++) {
			let n = [o[0] + (s[0] - o[0]) * t / l, o[1] + (s[1] - o[1]) * t / l], a = p(e, n), c = Math.min(d, a), f = Math.max(d, a);
			r.push({
				type: "Feature",
				properties: {
					m0: c,
					m1: f,
					m: (c + f) / 2
				},
				geometry: {
					type: "LineString",
					coordinates: [u, n]
				}
			}), i.push({
				type: "Feature",
				properties: { m: f },
				geometry: {
					type: "Point",
					coordinates: a >= d ? n : u
				}
			}), u = n, d = a;
		}
	}
	return {
		bits: r,
		heads: i
	};
}
function g(e, t, n, r, i, a = 400) {
	return i || e === null || t == null || e <= 0 || e >= 1 ? !0 : n || r >= a;
}
function _(e, t, n) {
	let r = ["get", "m0"], i = ["get", "m1"], a = ["get", "m"];
	return e === null ? {
		done: ["boolean", !0],
		ahead: ["boolean", !1],
		head: ["boolean", !1],
		dot: ["boolean", !1]
	} : {
		done: [
			"<=",
			r,
			e
		],
		ahead: [
			">",
			r,
			e
		],
		head: [
			"all",
			[
				"<=",
				r,
				e
			],
			[
				">",
				i,
				e - t
			]
		],
		dot: e > 0 ? [
			"all",
			[
				"<=",
				a,
				e
			],
			[
				">",
				a,
				e - 1.5 * n
			]
		] : ["boolean", !1]
	};
}
var v = "fx:transit-ribbon", y = "fx:transit-ribbon-glow", b = "fx:transit-ribbon-casing", x = "fx:transit-ribbon-core", S = "fx:transit-ribbon-heads", C = "fx:transit-ribbon-ahead", w = "fx:transit-ribbon-head", T = "fx:transit-ribbon-dot", E = 20, D = /* @__PURE__ */ new WeakMap(), O = /* @__PURE__ */ new WeakMap(), k = /* @__PURE__ */ new WeakMap(), A = /* @__PURE__ */ new WeakMap(), j = [
	"od:transport-halo",
	"od:transport-casing",
	"od:transport"
], M = (e, t, n) => {
	let r = 2 ** n, i = t * Math.PI / 180;
	return [Math.floor((e + 180) / 360 * r), Math.floor((1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * r)];
}, N = /* @__PURE__ */ new Map();
function P(t, n, r) {
	let i = `${t}|${n}|${r.pts[0].join()}|${r.pts[r.pts.length - 1].join()}`;
	return N.has(i) || N.set(i, (async () => {
		try {
			let i = new o(e(t)), a = Math.min(14, (await i.getHeader()).maxZoom), s = r.pts.map((e) => e[0]), c = r.pts.map((e) => e[1]), l = 300 / 111320, f = l / Math.cos(c[0] * Math.PI / 180), [p, m] = M(Math.min(...s) - f, Math.max(...c) + l, a), [h, g] = M(Math.max(...s) + f, Math.min(...c) - l, a), _ = [];
			for (let e = p; e <= h; e++) for (let t = m; t <= g; t++) {
				let r = await i.getZxy(a, e, t), o = r?.data ? new u(new d(new Uint8Array(r.data))).layers.lines : void 0;
				for (let r = 0; o && r < o.length; r++) {
					let i = o.feature(r);
					if (String(i.properties.ref ?? "") !== n) continue;
					let s = i.toGeoJSON(e, t, a).geometry;
					_.push(...s.type === "LineString" ? [s.coordinates] : s.type === "MultiLineString" ? s.coordinates : []);
				}
			}
			return _;
		} catch {
			return [];
		}
	})()), N.get(i);
}
function F(e) {
	let t = A.get(e);
	if (t) {
		for (let [n, r] of t) e.getLayer(n) && e.setPaintProperty(n, "line-opacity", r);
		A.delete(e);
	}
}
function I(e, t) {
	if (t >= 1 || A.has(e)) return;
	let n = /* @__PURE__ */ new Map();
	for (let r of j) if (e.getLayer(r)) {
		let i = e.getPaintProperty(r, "line-opacity");
		n.set(r, i), e.setPaintProperty(r, "line-opacity", [
			"*",
			t,
			i ?? 1
		]);
	}
	A.set(e, n);
}
function L(e, n, o, u) {
	let d = t(o).routeRibbon;
	for (let t of [
		T,
		w,
		C,
		y,
		b,
		x
	]) e.getLayer(t) && e.removeLayer(t);
	for (let t of [v, S]) e.getSource(t) && e.removeSource(t);
	let f = D.get(e);
	f && (e.off("idle", f), D.delete(e)), a(null), clearTimeout(k.get(e)), F(e);
	let p = {};
	O.set(e, p);
	let A = !!d.walk;
	if (!d.enabled || !A && (!d.ref || !n.sources.transit)) return;
	A || s(e, n, "transit");
	let j = i();
	if (A && !j) {
		a((t) => {
			t && L(e, n, o, u);
		});
		return;
	}
	let M = {
		"line-cap": "round",
		"line-join": "round"
	}, N = (e, t) => [
		"interpolate",
		["linear"],
		["zoom"],
		12,
		e,
		17,
		t
	];
	if (e.addSource(v, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: []
		},
		lineMetrics: !0
	}), !j) {
		let t = [
			"interpolate",
			["linear"],
			["line-progress"],
			0,
			d.from,
			1,
			d.to
		];
		e.addLayer({
			id: y,
			type: "line",
			source: v,
			layout: M,
			paint: {
				"line-gradient": t,
				"line-width": N(10, 40),
				"line-blur": N(8, 30),
				"line-opacity": .45
			}
		}, u), e.addLayer({
			id: b,
			type: "line",
			source: v,
			layout: M,
			paint: {
				"line-color": o.palette.bg,
				"line-width": N(4.5, 11),
				"line-opacity": .8
			}
		}, u), e.addLayer({
			id: x,
			type: "line",
			source: v,
			layout: M,
			paint: {
				"line-gradient": t,
				"line-width": N(2.5, 8),
				"line-opacity": .95
			}
		}, u);
		let r = "", i = () => {
			let t = `${n.id}/transit`;
			if (!e.getSource(t)) return;
			let i = e.querySourceFeatures(t, {
				sourceLayer: "lines",
				filter: [
					"==",
					["to-string", ["get", "ref"]],
					d.ref
				]
			}).flatMap((e) => e.geometry.type === "LineString" ? [e.geometry.coordinates] : e.geometry.type === "MultiLineString" ? e.geometry.coordinates : []), a = JSON.stringify(i);
			a !== r && (r = a, e.getSource(v)?.setData({
				type: "FeatureCollection",
				features: i.map((e) => ({
					type: "Feature",
					geometry: {
						type: "LineString",
						coordinates: e
					},
					properties: {}
				}))
			}));
		};
		D.set(e, i), e.on("idle", i), i(), l(e), a((t) => {
			t && L(e, n, o, u);
		});
		return;
	}
	let R = [
		"interpolate",
		["linear"],
		["get", "m"],
		0,
		d.from,
		1,
		d.to
	];
	e.addSource(S, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: []
		}
	}), e.addLayer({
		id: C,
		type: "line",
		source: v,
		layout: M,
		paint: {
			"line-color": R,
			"line-width": N(2, 6),
			"line-opacity": d.ahead
		}
	}, u), e.addLayer({
		id: y,
		type: "line",
		source: v,
		layout: M,
		paint: {
			"line-color": R,
			"line-width": N(10, 40),
			"line-blur": N(8, 30),
			"line-opacity": .45
		}
	}, u), e.addLayer({
		id: b,
		type: "line",
		source: v,
		layout: M,
		paint: {
			"line-color": o.palette.bg,
			"line-width": N(4.5, 11),
			"line-opacity": .8
		}
	}, u), e.addLayer({
		id: x,
		type: "line",
		source: v,
		layout: M,
		paint: {
			"line-color": R,
			"line-width": N(2.5, 8),
			"line-opacity": .95
		}
	}, u), d.head > 0 && e.addLayer({
		id: w,
		type: "line",
		source: v,
		layout: M,
		paint: {
			"line-color": "#fff4e0",
			"line-width": N(6, 18),
			"line-blur": N(4, 12),
			"line-opacity": .75
		}
	}, u), e.addLayer({
		id: T,
		type: "circle",
		source: S,
		paint: {
			"circle-color": "#fff4e0",
			"circle-radius": N(9, 30),
			"circle-blur": 1,
			"circle-opacity": .6,
			"circle-pitch-alignment": "map"
		}
	}, u);
	let z = j.line, B = r(z), V = d.head / Math.max(1, B.length), H = E / Math.max(1, B.length), U, W = 0, G = (t) => {
		if (!e.getLayer(x)) return;
		if (t && t.line !== z) {
			L(e, n, o, u);
			return;
		}
		let r = t ? t.k : null, a = performance.now();
		if (clearTimeout(k.get(e)), !g(r, U, !!e.isSourceLoaded(v) && !!e.isSourceLoaded(S), a - W, c())) {
			k.set(e, setTimeout(() => {
				e.style && G(i());
			}, 400 - (a - W)));
			return;
		}
		U = r, W = a;
		let s = _(r, V, H);
		e.setFilter(C, s.ahead), e.getLayer(w) && e.setFilter(w, s.head), e.setFilter(T, s.dot);
		for (let t of [
			y,
			b,
			x
		]) e.setFilter(t, s.done);
		r !== null && r < 1 ? I(e, d.dim) : F(e);
	};
	return a(G), G(j), l(e), (A ? Promise.resolve([z]) : P(n.sources.transit.url, d.ref, B)).then((t) => {
		if (O.get(e) !== p || !e.getSource(v)) return;
		let r = m(B, t);
		t.length && r > 150 && console.warn(`transit-ribbon: line ${d.ref} runs up to ${Math.round(r)} m off the camera's line; run npm run route-line`), t.length || console.warn(`transit-ribbon: no line ${d.ref} in ${n.sources.transit.url}`);
		let { bits: i, heads: a } = h(B, t, E);
		e.getSource(v).setData({
			type: "FeatureCollection",
			features: i
		}), e.getSource(S).setData({
			type: "FeatureCollection",
			features: a
		});
	});
}
export { L as setTransitRibbon };
