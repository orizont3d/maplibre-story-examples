import { Mr as e, Nr as t } from "./fx-BVC9kUCe.js";
import { m as n } from "./streets-CRbaab_m.js";
import { n as r, r as i, t as a } from "./tiles-bIZonZFb.js";
var o = 6e3;
function s(e) {
	let t = e.getContainer(), n = t.clientWidth, r = t.clientHeight, i = [[0, 0], [n, r]];
	if (e.getPitch() < 50) return i;
	let a = e.getCenter();
	for (let t = 0; t <= 20; t++) {
		let i = r * t / 20, s = e.unproject([n / 2, i]);
		if (Number.isFinite(s.lng) && Number.isFinite(s.lat) && a.distanceTo(s) < o) return [[0, i], [n, r]];
	}
	return [[0, r / 2], [n, r]];
}
function c(n, r, o) {
	let s = n.getCenter(), c = n.getBounds(), l = Math.min((c.getEast() - c.getWest()) * 111.32 * Math.cos(s.lat * Math.PI / 180), (c.getNorth() - c.getSouth()) * 110.574), u = t(s.lng, s.lat, l, o), p = `${r}/buildings`, m = [];
	if (n.getSource(p)) for (let e of a(n, p, "buildings")) {
		let t = i(e.geometry), n = typeof e.properties?.h == "number" ? e.properties.h : null;
		for (let r of t) m.push({
			id: String(e.properties?.id ?? e.id ?? ""),
			h: n,
			ring: r[0]
		});
	}
	return {
		box: u,
		buildings: e(u, m),
		strata: f(n, r, u),
		ground: d(n, u)
	};
}
var l = {
	roads: 24e3,
	water: 1500,
	green: 3e3
};
function u(e, t) {
	if (e.length <= t) return e;
	let n = e.length / t, r = [];
	for (let i = 0; i < t; i++) r.push(e[Math.floor(i * n)]);
	return r;
}
function d(e, t) {
	let o = n(e), s = {
		water: [],
		green: [],
		greenClass: [],
		roads: []
	};
	if (!o) return s;
	let c = (e) => e.some(([e, n]) => e >= t[0] && e <= t[2] && n >= t[1] && n <= t[3]), d = /* @__PURE__ */ new Set([
		"grass",
		"wood",
		"forest",
		"park",
		"meadow",
		"garden",
		"cemetery",
		"scrub",
		"farmland"
	]);
	for (let t of a(e, o, "water")) for (let e of i(t.geometry)) c(e[0]) && s.water.push(e[0]);
	for (let t of [
		"park",
		"landcover",
		"landuse"
	]) for (let n of a(e, o, t)) if (t === "park" || d.has(String(n.properties?.class ?? ""))) for (let e of i(n.geometry)) c(e[0]) && (s.green.push(e[0]), s.greenClass.push(t === "park" ? "park" : String(n.properties?.class ?? "")));
	for (let t of a(e, o, "transportation")) {
		let e = String(t.properties?.class ?? "");
		if (t.properties?.brunnel !== "tunnel" && e !== "rail" && e !== "transit") for (let n of r(t.geometry)) c(n) && s.roads.push({
			line: n,
			cls: e
		});
	}
	s.roads = u(s.roads, l.roads), s.water = u(s.water, l.water);
	let f = u(s.green.map((e, t) => ({
		r: e,
		c: s.greenClass[t]
	})), l.green);
	return s.green = f.map((e) => e.r), s.greenClass = f.map((e) => e.c), s;
}
function f(e, t, n) {
	let r = `${t}/geology`;
	if (!e.getSource(r)) return [];
	let o = /* @__PURE__ */ new Map();
	for (let t of a(e, r, "geology")) {
		let e = t.properties?.color;
		typeof e == "string" && (i(t.geometry)[0]?.[0])?.some(([e, t]) => e >= n[0] && e <= n[2] && t >= n[1] && t <= n[3]) && o.set(e, (o.get(e) ?? 0) + 1);
	}
	return [...o.entries()].sort((e, t) => t[1] - e[1]).slice(0, 6).map(([e]) => e);
}
function p(e, t, n) {
	let r = {};
	for (let i of n) {
		let n = i.requires[0], a = `${t}/${n}`;
		r[n] = e.getSource(a) ? e.isSourceLoaded(a) ? "ready" : "loading" : "queued";
	}
	return r;
}
export { p as i, s as n, d as r, c as t };
