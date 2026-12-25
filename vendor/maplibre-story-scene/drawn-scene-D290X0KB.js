import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { t } from "./data-B5gVUXGp.js";
import { n } from "./drawn-reveal-BAnuamut.js";
import { r } from "./style-layers-BHgiFSu0.js";
import { r as i, t as a } from "./tiles-bIZonZFb.js";
import { r as o } from "./view-queries-BfASG5Fq.js";
function s(e) {
	return {
		own: [
			e.strokesFrom,
			e.marksFrom,
			e.buildingsFrom
		].filter((e) => !!e && e !== "none"),
		buildings: !e.buildingsFrom && !e.strokesFrom,
		trees: !e.marksFrom
	};
}
var c = /* @__PURE__ */ e({
	DRAWN_TREES: () => l,
	drawnCapOf: () => d,
	drawnFromOf: () => u,
	drawnInputOf: () => h,
	drawnSourcesReady: () => p,
	ensureDrawnTrees: () => _,
	evenly: () => m,
	setDrawnSources: () => g
}), l = {
	mapped: "fx:drawn:trees",
	canopy: "fx:drawn:canopy"
};
function u(e) {
	return {
		buildings: e.buildingsFrom || void 0,
		marks: e.marksFrom || void 0,
		strokes: e.strokesFrom || void 0,
		treesAsSigns: e.treesAsSigns
	};
}
var d = (e) => e.buildingsFlat || e.buildingsMono ? 8e4 : 5e3;
function f(e, t) {
	let n = /* @__PURE__ */ new Set(), r = [];
	for (let i of e.querySourceFeatures(t)) {
		let e = i.geometry, t = String(i.id ?? JSON.stringify(e.coordinates).slice(0, 48));
		n.has(t) || (n.add(t), r.push(i));
	}
	return r;
}
function p(e, t, n) {
	if (!e || !e.getStyle()) return !1;
	if (n.strokesFrom) {
		let r = `${t}/${n.strokesFrom}`;
		if (!e.getSource(r) || !e.isSourceLoaded(r)) return !1;
	}
	if (n.marksFrom && n.marksFrom !== "none") {
		let r = `${t}/${n.marksFrom}`;
		if (!e.getSource(r) || !e.isSourceLoaded(r)) return !1;
	}
	if (n.trace !== !1 && !n.buildingsFrom && !n.strokesFrom) {
		let n = `${t}/buildings`;
		if (!e.getSource(n) || !e.isSourceLoaded(n)) return !1;
		let r = Math.floor(e.getZoom());
		return e.querySourceFeatures(n, { sourceLayer: "buildings" }).some((e) => e._z === r || e._z === r + 1);
	}
	return !0;
}
function m(e, t) {
	if (e.length <= t) return e;
	let n = e.length / t, r = [];
	for (let i = 0; i < t; i++) r.push(e[Math.floor(i * n)]);
	return r;
}
function h(e, t, r = 12e3, s = {}) {
	let c = e.getContainer(), u = c.clientWidth, d = c.clientHeight, p = e.getBounds(), h = (t) => t.map(([t, n]) => {
		let r = e.project([t, n]);
		return [r.x, r.y];
	}), g = (e) => e.some(([e, t]) => e >= -u * .1 && e <= u * 1.1 && t >= -d * .1 && t <= d * 1.1), _ = s.strokes ? {
		roads: [],
		water: [],
		green: [],
		greenClass: []
	} : o(e, [
		p.getWest(),
		p.getSouth(),
		p.getEast(),
		p.getNorth()
	]), v = _.roads.map((e) => ({
		line: h(e.line),
		cls: e.cls
	})).filter((e) => g(e.line));
	if (s.strokes) {
		let n = `${t}/${s.strokes}`;
		if (e.getSource(n)) for (let t of f(e, n)) {
			if (t.geometry.type !== "LineString") continue;
			let e = h(t.geometry.coordinates);
			g(e) && v.push({
				line: e,
				cls: Number(t.properties?.len_m) > 800 ? "primary" : "sheet",
				rank: Number(t.properties?.rank ?? v.length)
			});
		}
	}
	let y = _.water.map(h).filter(g), b = _.green.map((e, t) => ({
		ring: h(e),
		cls: _.greenClass[t] ?? ""
	})).filter((e) => g(e.ring)), x = b.map((e) => e.ring), S = b.map((e) => e.cls), C = [], w = s.buildings === "none" ? "" : `${t}/${s.buildings ?? "buildings"}`;
	if (w && e.getSource(w)) {
		let t = [];
		for (let n of s.buildings ? f(e, w) : a(e, w, "buildings")) {
			let e = typeof n.properties?.year == "number" && n.properties.year > 0 ? n.properties.year : null;
			for (let r of i(n.geometry)) {
				let i = h(r[0]);
				g(i) && t.push({
					ring: i,
					year: e,
					id: String(n.properties?.id ?? n.id ?? t.length)
				});
			}
		}
		if (C.push(...m(t, r)), typeof window < "u" && window.__odPerfOn) {
			let n = e.querySourceFeatures(w, s.buildings ? void 0 : { sourceLayer: "buildings" }), r = {};
			for (let e of n) {
				let t = String(e._z ?? "none");
				r[t] = (r[t] || 0) + 1;
			}
			window.__odBuildings = {
				key: w,
				loaded: e.isSourceLoaded(w),
				raw: n.length,
				byZ: r,
				onScreen: t.length,
				kept: C.length,
				zoom: Math.round(e.getZoom() * 100) / 100,
				w: u,
				h: d
			};
		}
	} else typeof window < "u" && window.__odPerfOn && (window.__odBuildings = {
		key: w,
		missing: !0
	});
	let T = 40075016.686 * Math.cos(e.getCenter().lat * Math.PI / 180) / (512 * 2 ** e.getZoom()), E = [], D = [], O = [];
	if (s.marks) {
		let i = `${t}/${s.marks}`;
		if (e.getSource(i)) for (let t of f(e, i)) {
			if (t.geometry.type !== "Point") continue;
			let [e, n] = h([t.geometry.coordinates])[0];
			if (e < -20 || e > u + 20 || n < -20 || n > d + 20) continue;
			let i = u / 1920;
			if (t.properties?.kind === "tree") E.length < 12e3 && E.push({
				p: [e, n],
				r: Math.max(2.5 / T, 3.2 * i),
				mapped: !0,
				symbol: !0,
				id: `m${E.length}`
			});
			else if (!s.buildings && C.length < r) {
				let t = Math.max(5 / T, 2.4 * i), r = [
					[e - t, n - t],
					[e + t, n - t],
					[e + t, n + t],
					[e - t, n + t],
					[e - t, n - t]
				];
				C.push({
					ring: r,
					year: null,
					id: `h${C.length}`
				}), O.push({
					ring: r,
					id: `h${O.length}`
				});
			}
		}
		let a = Math.max(6, 45 / T), o = /* @__PURE__ */ new Map();
		for (let e of E) {
			let t = `${Math.floor(e.p[0] / a)}:${Math.floor(e.p[1] / a)}`;
			o.set(t, (o.get(t) ?? 0) + 1);
		}
		let c = /* @__PURE__ */ new Set();
		for (let [e, t] of o) if (t >= 2) {
			let [t, n] = e.split(":").map(Number);
			for (let e of [
				-1,
				0,
				1
			]) for (let r of [
				-1,
				0,
				1
			]) c.add(`${t + e}:${n + r}`);
		}
		for (let e of c) {
			let [t, r] = e.split(":").map(Number), i = t * a, o = r * a;
			if (D.length >= 6e3) break;
			D.push({
				ring: [
					[i, o],
					[i + a, o],
					[i + a, o + a],
					[i, o + a],
					[i, o]
				],
				color: (t + r) % 3 == 0 ? n.orchardB : n.orchard
			});
		}
		return {
			w: u,
			h: d,
			roads: v,
			buildings: C,
			water: y,
			green: x,
			greenClass: S,
			trees: E,
			fields: D,
			houses: O,
			mpp: T
		};
	}
	for (let [t, n] of [[l.mapped, !0], [l.canopy, !1]]) if (e.getSource(t)) for (let r of a(e, t, "trees")) {
		if (E.length >= (s.treesAsSigns && n ? 3e4 : 8e3) || r.geometry.type !== "Point") continue;
		let [e, t] = h([r.geometry.coordinates])[0];
		if (e < -20 || e > u + 20 || t < -20 || t > d + 20) continue;
		let i = n ? 3.5 : Math.min(7, Math.max(2.5, (r.properties?.h ?? 12) * .25));
		s.treesAsSigns && n ? E.push({
			p: [e, t],
			r: Math.max(2.5 / T, 3),
			mapped: !0,
			symbol: !0,
			id: `${n ? "t" : "c"}${r.id ?? E.length}`
		}) : E.push({
			p: [e, t],
			r: i / T,
			mapped: n,
			id: `${n ? "t" : "c"}${r.id ?? E.length}`
		});
	}
	return {
		w: u,
		h: d,
		roads: v,
		buildings: C,
		water: y,
		green: x,
		greenClass: S,
		trees: E,
		mpp: T
	};
}
function g(e, t, n) {
	if (!e.getStyle() || !n.enabled) return;
	let i = s(n);
	for (let n of i.own) {
		if (!t.sources[n]) continue;
		r(e, t, n);
		let i = `${t.id}/${n}`, a = `fx:drawn-src:${n}`;
		e.getSource(i) && !e.getLayer(a) && e.addLayer({
			id: a,
			type: "circle",
			source: i,
			paint: {
				"circle-opacity": 0,
				"circle-radius": .1,
				"circle-stroke-width": 0
			}
		});
	}
	if (i.buildings && t.sources.buildings) {
		r(e, t, "buildings");
		let n = `${t.id}/buildings`, i = "fx:drawn-src:buildings";
		e.getSource(n) && !e.getLayer(i) && e.addLayer({
			id: i,
			type: "fill",
			source: n,
			"source-layer": "buildings",
			paint: { "fill-opacity": 0 }
		});
	}
	i.trees && _(e, t);
}
function _(e, n) {
	if (!e.getStyle()) return;
	let r = [[l.mapped, n.sources.trees?.kind === "pmtiles" ? `pmtiles://${t(n.sources.trees.url)}` : void 0], [l.canopy, n.sources["trees-canopy"]?.kind === "pmtiles" ? `pmtiles://${t(n.sources["trees-canopy"].url)}` : void 0]];
	for (let [t, n] of r) if (n && !e.getSource(t)) try {
		e.addSource(t, {
			type: "vector",
			url: n
		}), e.addLayer({
			id: t,
			type: "circle",
			source: t,
			"source-layer": "trees",
			minzoom: 13,
			paint: {
				"circle-opacity": 0,
				"circle-radius": 1
			}
		});
	} catch {}
}
export { p as a, h as i, d as n, c as o, u as r, g as s, l as t };
