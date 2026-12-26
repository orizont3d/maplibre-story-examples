import { t as e } from "./data-12-ixFeH.js";
import { r as t } from "./fx-C6A3OkC5.js";
import { n, r } from "./along-BAyWNnlS.js";
import { n as i, t as a } from "./ribbon-draw-DwTjfB8e.js";
import { n as o } from "./esm-BUcuXUhx.js";
import { r as s } from "./style-layers-DNDs6EFU.js";
import { n as c } from "./valley-B6FlO6Iq.js";
import { r as l, t as u } from "./pbf-ek21XMTG.js";
var d = 111320;
function f(e, t) {
	let n = Math.cos(t[1] * Math.PI / 180), r = Infinity, i = 0;
	for (let a = 1; a < e.pts.length; a++) {
		let o = e.pts[a - 1], s = e.pts[a], c = (o[0] - t[0]) * n * d, l = (o[1] - t[1]) * d, u = (s[0] - o[0]) * n * d, f = (s[1] - o[1]) * d, p = u * u + f * f || 1, m = Math.max(0, Math.min(1, -(c * u + l * f) / p)), h = Math.hypot(c + u * m, l + f * m);
		h < r && (r = h, i = e.cum[a - 1] + (e.cum[a] - e.cum[a - 1]) * m);
	}
	return e.length > 0 ? Math.min(1, Math.max(0, i / e.length)) : 0;
}
function p(e, t) {
	let r = 0;
	for (let i of t) for (let t of i) {
		let i = n(e, f(e, t) * e.length), a = Math.cos(t[1] * Math.PI / 180);
		r = Math.max(r, Math.hypot((i[0] - t[0]) * a * d, (i[1] - t[1]) * d));
	}
	return r;
}
function m(e, t, n = 20) {
	let r = [], i = [];
	for (let a of t) for (let t = 1; t < a.length; t++) {
		let o = a[t - 1], s = a[t], c = Math.cos(o[1] * Math.PI / 180), l = Math.max(1, Math.ceil(Math.hypot((s[0] - o[0]) * c * d, (s[1] - o[1]) * d) / n)), u = o, p = f(e, o);
		for (let t = 1; t <= l; t++) {
			let n = [o[0] + (s[0] - o[0]) * t / l, o[1] + (s[1] - o[1]) * t / l], a = f(e, n), c = Math.min(p, a), d = Math.max(p, a);
			r.push({
				type: "Feature",
				properties: {
					m0: c,
					m1: d,
					m: (c + d) / 2
				},
				geometry: {
					type: "LineString",
					coordinates: [u, n]
				}
			}), i.push({
				type: "Feature",
				properties: { m: d },
				geometry: {
					type: "Point",
					coordinates: a >= p ? n : u
				}
			}), u = n, p = a;
		}
	}
	return {
		bits: r,
		heads: i
	};
}
function h(e, t, n) {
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
var g = "fx:transit-ribbon", _ = "fx:transit-ribbon-glow", v = "fx:transit-ribbon-casing", y = "fx:transit-ribbon-core", b = "fx:transit-ribbon-heads", x = "fx:transit-ribbon-ahead", S = "fx:transit-ribbon-head", C = "fx:transit-ribbon-dot", w = 20, T = /* @__PURE__ */ new WeakMap(), E = /* @__PURE__ */ new WeakMap(), D = /* @__PURE__ */ new WeakMap(), O = [
	"od:transport-halo",
	"od:transport-casing",
	"od:transport"
], k = (e, t, n) => {
	let r = 2 ** n, i = t * Math.PI / 180;
	return [Math.floor((e + 180) / 360 * r), Math.floor((1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * r)];
}, A = /* @__PURE__ */ new Map();
function j(t, n, r) {
	let i = `${t}|${n}|${r.pts[0].join()}|${r.pts[r.pts.length - 1].join()}`;
	return A.has(i) || A.set(i, (async () => {
		try {
			let i = new o(e(t)), a = Math.min(14, (await i.getHeader()).maxZoom), s = r.pts.map((e) => e[0]), c = r.pts.map((e) => e[1]), d = 300 / 111320, f = d / Math.cos(c[0] * Math.PI / 180), [p, m] = k(Math.min(...s) - f, Math.max(...c) + d, a), [h, g] = k(Math.max(...s) + f, Math.min(...c) - d, a), _ = [];
			for (let e = p; e <= h; e++) for (let t = m; t <= g; t++) {
				let r = await i.getZxy(a, e, t), o = r?.data ? new l(new u(new Uint8Array(r.data))).layers.lines : void 0;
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
	})()), A.get(i);
}
function M(e) {
	let t = D.get(e);
	if (t) {
		for (let [n, r] of t) e.getLayer(n) && e.setPaintProperty(n, "line-opacity", r);
		D.delete(e);
	}
}
function N(e, t) {
	if (t >= 1 || D.has(e)) return;
	let n = /* @__PURE__ */ new Map();
	for (let r of O) if (e.getLayer(r)) {
		let i = e.getPaintProperty(r, "line-opacity");
		n.set(r, i), e.setPaintProperty(r, "line-opacity", [
			"*",
			t,
			i ?? 1
		]);
	}
	D.set(e, n);
}
function P(e, n, o, l) {
	let u = t(o).routeRibbon;
	for (let t of [
		C,
		S,
		x,
		_,
		v,
		y
	]) e.getLayer(t) && e.removeLayer(t);
	for (let t of [g, b]) e.getSource(t) && e.removeSource(t);
	let d = T.get(e);
	d && (e.off("idle", d), T.delete(e)), a(null), M(e);
	let f = {};
	E.set(e, f);
	let D = !!u.walk;
	if (!u.enabled || !D && (!u.ref || !n.sources.transit)) return;
	D || s(e, n, "transit");
	let O = i();
	if (D && !O) {
		a((t) => {
			t && P(e, n, o, l);
		});
		return;
	}
	let k = {
		"line-cap": "round",
		"line-join": "round"
	}, A = (e, t) => [
		"interpolate",
		["linear"],
		["zoom"],
		12,
		e,
		17,
		t
	];
	if (e.addSource(g, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: []
		},
		lineMetrics: !0
	}), !O) {
		let t = [
			"interpolate",
			["linear"],
			["line-progress"],
			0,
			u.from,
			1,
			u.to
		];
		e.addLayer({
			id: _,
			type: "line",
			source: g,
			layout: k,
			paint: {
				"line-gradient": t,
				"line-width": A(10, 40),
				"line-blur": A(8, 30),
				"line-opacity": .45
			}
		}, l), e.addLayer({
			id: v,
			type: "line",
			source: g,
			layout: k,
			paint: {
				"line-color": o.palette.bg,
				"line-width": A(4.5, 11),
				"line-opacity": .8
			}
		}, l), e.addLayer({
			id: y,
			type: "line",
			source: g,
			layout: k,
			paint: {
				"line-gradient": t,
				"line-width": A(2.5, 8),
				"line-opacity": .95
			}
		}, l);
		let r = "", i = () => {
			let t = `${n.id}/transit`;
			if (!e.getSource(t)) return;
			let i = e.querySourceFeatures(t, {
				sourceLayer: "lines",
				filter: [
					"==",
					["to-string", ["get", "ref"]],
					u.ref
				]
			}).flatMap((e) => e.geometry.type === "LineString" ? [e.geometry.coordinates] : e.geometry.type === "MultiLineString" ? e.geometry.coordinates : []), a = JSON.stringify(i);
			a !== r && (r = a, e.getSource(g)?.setData({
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
		T.set(e, i), e.on("idle", i), i(), c(e), a((t) => {
			t && P(e, n, o, l);
		});
		return;
	}
	let F = [
		"interpolate",
		["linear"],
		["get", "m"],
		0,
		u.from,
		1,
		u.to
	];
	e.addSource(b, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: []
		}
	}), e.addLayer({
		id: x,
		type: "line",
		source: g,
		layout: k,
		paint: {
			"line-color": F,
			"line-width": A(2, 6),
			"line-opacity": u.ahead
		}
	}, l), e.addLayer({
		id: _,
		type: "line",
		source: g,
		layout: k,
		paint: {
			"line-color": F,
			"line-width": A(10, 40),
			"line-blur": A(8, 30),
			"line-opacity": .45
		}
	}, l), e.addLayer({
		id: v,
		type: "line",
		source: g,
		layout: k,
		paint: {
			"line-color": o.palette.bg,
			"line-width": A(4.5, 11),
			"line-opacity": .8
		}
	}, l), e.addLayer({
		id: y,
		type: "line",
		source: g,
		layout: k,
		paint: {
			"line-color": F,
			"line-width": A(2.5, 8),
			"line-opacity": .95
		}
	}, l), u.head > 0 && e.addLayer({
		id: S,
		type: "line",
		source: g,
		layout: k,
		paint: {
			"line-color": "#fff4e0",
			"line-width": A(6, 18),
			"line-blur": A(4, 12),
			"line-opacity": .75
		}
	}, l), e.addLayer({
		id: C,
		type: "circle",
		source: b,
		paint: {
			"circle-color": "#fff4e0",
			"circle-radius": A(9, 30),
			"circle-blur": 1,
			"circle-opacity": .6,
			"circle-pitch-alignment": "map"
		}
	}, l);
	let I = O.line, L = r(I), R = u.head / Math.max(1, L.length), z = w / Math.max(1, L.length), B = (t) => {
		if (!e.getLayer(y)) return;
		if (t && t.line !== I) {
			P(e, n, o, l);
			return;
		}
		let r = t ? t.k : null, i = h(r, R, z);
		e.setFilter(x, i.ahead), e.getLayer(S) && e.setFilter(S, i.head), e.setFilter(C, i.dot);
		for (let t of [
			_,
			v,
			y
		]) e.setFilter(t, i.done);
		r !== null && r < 1 ? N(e, u.dim) : M(e);
	};
	return a(B), B(O), c(e), (D ? Promise.resolve([I]) : j(n.sources.transit.url, u.ref, L)).then((t) => {
		if (E.get(e) !== f || !e.getSource(g)) return;
		let r = p(L, t);
		t.length && r > 150 && console.warn(`transit-ribbon: line ${u.ref} runs up to ${Math.round(r)} m off the camera's line; run npm run route-line`), t.length || console.warn(`transit-ribbon: no line ${u.ref} in ${n.sources.transit.url}`);
		let { bits: i, heads: a } = m(L, t, w);
		e.getSource(g).setData({
			type: "FeatureCollection",
			features: i
		}), e.getSource(b).setData({
			type: "FeatureCollection",
			features: a
		});
	});
}
export { P as setTransitRibbon };
