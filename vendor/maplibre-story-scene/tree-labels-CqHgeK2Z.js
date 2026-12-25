import { s as e, u as t } from "./hex-trees-DxAgN3_N.js";
import { n } from "./tree-species-CP6giKpo.js";
function r(n, r) {
	let i = n.reduce((e, t) => Math.max(e, t.properties.species ?? 0), 0), a = /* @__PURE__ */ new Map();
	for (let t of n) {
		let { model: n } = e(t.properties.tree);
		if (n === "generic") continue;
		let r = a.get(n), i = t.properties.species ?? 0, o = r?.properties.species ?? 0;
		(!r || i > o || i === o && t.properties.id < r.properties.id) && a.set(n, t);
	}
	return [...a.entries()].map(([e, n]) => ({
		model: e,
		lng: n.geometry.coordinates[0],
		lat: n.geometry.coordinates[1],
		species: n.properties.species ?? 0,
		hM: t(n.properties.species, i, r),
		id: n.properties.id
	}));
}
var i = (e, t) => n[e]?.label?.[t] ?? (t === "ro" ? n[e]?.ro : n[e]?.en) ?? e, a = [], o = (e) => {
	a = e;
}, s = () => a, c = (e, t) => e.x < t.x + t.w && t.x < e.x + e.w && e.y < t.y + t.h && t.y < e.y + e.h, l = (e, t) => Math.max(0, Math.min(e.x + e.w, t.x + t.w) - Math.max(e.x, t.x)) * Math.max(0, Math.min(e.y + e.h, t.y + t.h) - Math.max(e.y, t.y));
function u(e, t, n, r) {
	let i = [], a = [...n], o = t * .25, s = e.map((e) => ({
		model: e.model,
		box: {
			x: e.top[0] - t * .3,
			y: e.top[1] - 4.5 * t,
			w: t * .6,
			h: 4.5 * t + t * .3
		}
	}));
	for (let n of [...e].sort((e, t) => e.top[1] - t.top[1])) {
		let e = s.filter((e) => e.model !== n.model).map((e) => e.box), u = null, d = Infinity;
		for (let i of [
			1.8,
			3,
			4.5,
			6.5,
			8.5,
			11
		]) for (let s of [1.6, 4]) for (let f of ["right", "left"]) {
			let p = s * t, m = [n.top[0] + (f === "right" ? p : -p), n.top[1] - i * t], h = {
				x: (f === "right" ? m[0] + t * .3 : m[0] - t * .3 - n.width) - o,
				y: m[1] - t * .7,
				w: n.width + 2 * o,
				h: t * 1.4
			}, g = [{
				x: n.top[0] - 1,
				y: m[1],
				w: 2,
				h: n.top[1] - m[1]
			}, {
				x: Math.min(n.top[0], m[0]),
				y: m[1] - 1,
				w: Math.abs(m[0] - n.top[0]),
				h: 2
			}], _ = h.x >= r.x && h.y >= r.y && h.x + h.w <= r.x + r.w && h.y + h.h <= r.y + r.h, v = (_ ? 0 : 1e6) + a.reduce((e, t) => e + l(h, t) + g.reduce((e, n) => e + (c(n, t) ? 50 : 0), 0), 0) + e.reduce((e, t) => e + (c(h, t) ? 30 : 0), 0) + i + s;
			if (v < d && (d = v, u = {
				model: n.model,
				text: n.text,
				top: n.top,
				end: m,
				side: f,
				box: h,
				clear: _ && a.every((e) => !c(h, e) && g.every((t) => !c(t, e))) && e.every((e) => !c(h, e))
			}), u?.clear) break;
		}
		u?.clear, u && (i.push(u), a.push(u.box));
	}
	return i;
}
export { i as a, s as i, o as n, r, u as t };
