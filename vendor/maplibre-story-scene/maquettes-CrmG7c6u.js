import { d as e, t } from "./disc-clip-CGte5u5q.js";
import { n } from "./walls-RuxT2s4J.js";
import { n as r, r as i, t as a } from "./roofs-Dv1C0j5S.js";
function o(e, t, n, r = 32) {
	let i = [];
	for (let a = 0; a <= r; a++) {
		let o = 2 * Math.PI * (a % r) / r;
		i.push([e + n * Math.cos(o), t + n * Math.sin(o)]);
	}
	return i;
}
function s(e, t, n, r) {
	let i = e.length - 1;
	if (i < 3 || n <= t) return r;
	let a = 0, o = 0;
	for (let t = 0; t < i; t++) a += e[t][0] / i, o += e[t][1] / i;
	for (let s = 0; s < i; s++) {
		let [i, c] = e[s], [l, u] = e[s + 1], d = Math.hypot(l - i, u - c), f = Math.hypot(n - t, Math.hypot((i + l) / 2 - a, (c + u) / 2 - o));
		r.positions.push(i, c, t, l, u, t, a, o, n), r.kinds.push(0, 0, 0), r.uvs.push(0, 0, d, 0, d / 2, f);
	}
	return r;
}
function c(e, t) {
	if (e.ring) return e.ring.map(([e, n]) => t(e, n));
	if (e.centre && e.radius) {
		let [n, r] = t(e.centre[0], e.centre[1]);
		return o(n, r, e.radius, Math.max(3, Math.round(e.sides ?? 32)));
	}
	return null;
}
var l = 1.06;
function u(n, r) {
	return r ? n.outline && !t(r, n.outline) || !n.volumes.length ? !1 : n.volumes.every((n) => n.ring ? t(r, n.ring) : n.centre ? t(r, [n.centre]) && e({
		centre: r.centre,
		radius: r.radius - (n.radius ?? 0)
	}, n.centre[0], n.centre[1]) : !1) : !0;
}
function d(e) {
	return e.outline ?? e.volumes.find((e) => e.ring)?.ring ?? null;
}
function f(e, t, n = l) {
	if (!(t.L > 0) || !(t.W > 0) || !e.length) return e;
	let r = e.map(([e, n]) => {
		let r = e - t.cx, i = n - t.cy;
		return [r * t.ux + i * t.uy, -r * t.uy + i * t.ux];
	}), i = (e) => {
		let t = Infinity, n = -Infinity;
		for (let i of r) t = Math.min(t, i[e]), n = Math.max(n, i[e]);
		return [t, n];
	}, [a, o] = i(0), [s, c] = i(1), u = t.L * n, d = t.W * n;
	if (a >= -u - 1e-9 && o <= u + 1e-9 && s >= -d - 1e-9 && c <= d + 1e-9) return e;
	let f = Math.min(1, o - a > 0 ? 2 * u / (o - a) : 1, c - s > 0 ? 2 * d / (c - s) : 1), p = (a + o) / 2, m = (s + c) / 2, h = (o - a) / 2 * f, g = (c - s) / 2 * f, _ = Math.max(-u + h, Math.min(u - h, p)), v = Math.max(-d + g, Math.min(d - g, m));
	return r.map(([e, n]) => {
		let r = _ + (e - p) * f, i = v + (n - m) * f;
		return [t.cx + r * t.ux - i * t.uy, t.cy + r * t.uy + i * t.ux];
	});
}
function p(e, t, o = {
	positions: [],
	kinds: [],
	uvs: []
}, l) {
	let u = l ?? c(e, t);
	if (!u) return o;
	let d = e.top - e.base, f = 0;
	e.roof === "gabled" || e.roof === "hipped" ? f = Math.min(d * .6, Math.tan((e.roofPitch ?? 30) * Math.PI / 180) * i(u).W) : e.roof === "pyramidal" ? f = d * (e.roofShare ?? .4) : e.roof === "spire" ? f = d * (e.roofShare ?? .6) : e.roof === "dome" && (f = Math.min(d, i(u).W));
	let p = e.top - f, m = n([{
		ring: u,
		height: p,
		base: e.base,
		lit: 0,
		seed: 0,
		...e.fine ? { minEdge: .02 } : {}
	}], 0);
	for (let e = 0; e < m.count; e++) o.positions.push(m.positions[e * 3], m.positions[e * 3 + 1], m.positions[e * 3 + 2]), o.kinds.push(1), o.uvs.push(m.uvs[e * 2], m.uvs[e * 2 + 1]);
	return e.roof === "flat" ? r(u, e.top - .05, o) : e.roof === "spire" ? s(u, p, e.top, o) : a(u, p, f, e.roof, o), o;
}
function m(e, t) {
	return e.filter((e) => !e.hide.some(t));
}
export { f as fitRing, u as maquetteInDisc, m as maquettesToUse, d as outlineOf, p as volumeMesh, c as volumeRing };
