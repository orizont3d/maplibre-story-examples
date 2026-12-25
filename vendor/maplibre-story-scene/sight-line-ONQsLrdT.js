import { r as e } from "./fx-BVC9kUCe.js";
import { n as t, t as n } from "./anim-clock-CYCznRoQ.js";
import { i as r } from "./perf-BRiEd4e3.js";
import { n as i, o as a, r as o, t as s } from "./sight-scan-KJa7hQTm.js";
import { computeSight as c } from "./sight-profile-C8GXOdEa.js";
import { t as l } from "./frame-cap-iHRzfy7X.js";
var u = "fx:sight-line", d = "fx:sight-line-seen", f = "fx:sight-line-scan", p = "fx:sight-line-hidden", m = "fx:sight-line-ends", h = "fx:sight-target", g = "fx:sight-eye-halo", _ = "fx:sight-eye", v = [
	m,
	p,
	f,
	d,
	h
], y = /* @__PURE__ */ new WeakMap(), b = /* @__PURE__ */ new WeakMap(), x = (e, t) => {
	let n = [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16));
	return `rgba(${n[0]},${n[1]},${n[2]},${t})`;
};
function S(e) {
	b.get(e)?.(), b.delete(e), s(null);
	for (let t of [
		...v,
		_,
		g
	]) e.getLayer(t) && e.removeLayer(t);
	e.getSource(u) && e.removeSource(u);
}
async function C(C, w, T, E) {
	let D = e(T).sightLine, O = {};
	y.set(C, O), b.get(C)?.(), b.delete(C);
	let k = w.viewpoints?.[0], A = k?.probes?.find((e) => e.id === D.probe), j = w.sources.terrain;
	if (!D.enabled || !k || !A && !D.eyeOnly || j?.kind !== "raster-dem") {
		S(C);
		return;
	}
	let M = [k.lon, k.lat], N = E && C.getLayer(E) ? E : void 0, P = D.color || T.palette.accent, F = D.eyeColor || P, I = (e) => {
		C.getSource(u) ? C.getSource(u).setData(e) : C.addSource(u, {
			type: "geojson",
			data: e,
			lineMetrics: !0
		});
		let t = [
			"==",
			["get", "part"],
			"eye"
		];
		C.getLayer(g) ? C.setPaintProperty(g, "circle-color", F) : C.addLayer({
			id: g,
			type: "circle",
			source: u,
			filter: t,
			paint: {
				"circle-radius": D.eyeRadius * D.eyeHalo,
				"circle-color": F,
				"circle-opacity": .28,
				"circle-blur": .7
			}
		}, N), C.getLayer(_) ? C.setPaintProperty(_, "circle-color", F) : C.addLayer({
			id: _,
			type: "circle",
			source: u,
			filter: t,
			paint: {
				"circle-radius": D.eyeRadius,
				"circle-color": F,
				"circle-stroke-color": "#ffffff",
				"circle-stroke-width": 2.5
			}
		}, N);
	}, L = {
		type: "Feature",
		properties: { part: "eye" },
		geometry: {
			type: "Point",
			coordinates: M
		}
	};
	if (!A || D.eyeOnly) {
		b.get(C)?.(), b.delete(C), s(null);
		for (let e of v) C.getLayer(e) && C.removeLayer(e);
		I({
			type: "FeatureCollection",
			features: [L]
		});
		return;
	}
	let R = [A.lon, A.lat], z = performance.now(), B = (await c(w, D.probe, D.zoom))?.result ?? null;
	if (r("sight line", performance.now() - z), y.get(C) !== O || !C.getStyle()) return;
	if (!B) {
		S(C);
		return;
	}
	let V = B.blockedAt === null ? R : [M[0] + (R[0] - M[0]) * (B.blockedAt / B.dist), M[1] + (R[1] - M[1]) * (B.blockedAt / B.dist)];
	I({
		type: "FeatureCollection",
		features: [
			{
				type: "Feature",
				properties: { part: "seen" },
				geometry: {
					type: "LineString",
					coordinates: [M, V]
				}
			},
			...B.seen ? [] : [{
				type: "Feature",
				properties: { part: "hidden" },
				geometry: {
					type: "LineString",
					coordinates: [V, R]
				}
			}],
			{
				type: "Feature",
				properties: { part: "end" },
				geometry: {
					type: "Point",
					coordinates: R
				}
			},
			L
		]
	});
	let H = [
		"==",
		["get", "part"],
		"seen"
	];
	C.getLayer(d) ? (C.setPaintProperty(d, "line-color", P), C.setPaintProperty(d, "line-opacity", D.opacity * (D.scan ? .35 : 1))) : C.addLayer({
		id: d,
		type: "line",
		source: u,
		filter: H,
		layout: { "line-cap": "round" },
		paint: {
			"line-color": P,
			"line-width": D.width,
			"line-opacity": D.opacity * (D.scan ? .35 : 1)
		}
	}, N), D.scan ? C.getLayer(f) || C.addLayer({
		id: f,
		type: "line",
		source: u,
		filter: H,
		layout: { "line-cap": "round" },
		paint: {
			"line-width": D.width * 2,
			"line-blur": D.width * .6,
			"line-opacity": D.opacity,
			"line-gradient": i(0, D.head, P, x(P, D.tail))
		}
	}, N) : C.getLayer(f) && C.removeLayer(f), C.getLayer(p) || C.addLayer({
		id: p,
		type: "line",
		source: u,
		filter: [
			"==",
			["get", "part"],
			"hidden"
		],
		paint: {
			"line-color": "#e5484d",
			"line-width": D.width,
			"line-opacity": D.opacity,
			"line-dasharray": [2, 1.5]
		}
	}, N), C.getLayer(m) ? C.setPaintProperty(m, "circle-color", P) : C.addLayer({
		id: m,
		type: "circle",
		source: u,
		filter: [
			"==",
			["get", "part"],
			"end"
		],
		paint: {
			"circle-radius": D.width + 2,
			"circle-color": P,
			"circle-stroke-color": "#ffffff",
			"circle-stroke-width": 1.5
		}
	}, N);
	let U = D.targetColor || P;
	D.target && C.getSource("buildings") ? C.getLayer(h) ? (C.setFilter(h, [
		"==",
		["get", "id"],
		D.target
	]), C.setPaintProperty(h, "fill-extrusion-color", U)) : C.addLayer({
		id: h,
		type: "fill-extrusion",
		source: "buildings",
		"source-layer": "buildings",
		minzoom: 12,
		filter: [
			"==",
			["get", "id"],
			D.target
		],
		paint: {
			"fill-extrusion-color": U,
			"fill-extrusion-height": [
				"coalesce",
				["get", "h"],
				9
			],
			"fill-extrusion-base": [
				"coalesce",
				["get", "base"],
				0
			],
			"fill-extrusion-opacity": 1,
			"fill-extrusion-vertical-gradient": !0
		}
	}, N) : C.getLayer(h) && C.removeLayer(h);
	for (let e of [g, _]) C.getLayer(e) && C.moveLayer(e, N);
	if (console.info(`sight line: ${D.probe} ${B.seen ? "seen" : `hidden, blocked at ${Math.round(B.blockedAt)} m`} of ${Math.round(B.dist)} m (Terrain Tiles z${D.zoom}, bare ground)${D.target ? `, target ${D.target}` : ""}`), !D.scan) return;
	let W = x(P, D.tail), G = (e) => {
		C.getLayer(f) && C.setPaintProperty(f, "line-gradient", i(o(e, D.period), D.head, P, W));
	};
	if (s(G), t()) {
		G(a() ?? 0);
		return;
	}
	let K = n(), q = 0, J = !1, Y = -1, X = () => {
		if (J) return;
		let e = n() - K;
		a() === null && e - Y >= .1 && (G(e), Y = e, l(C)), q = requestAnimationFrame(X);
	};
	X(), b.set(C, () => {
		J || cancelAnimationFrame(q), J = !0;
	});
}
export { C as setSightLine };
