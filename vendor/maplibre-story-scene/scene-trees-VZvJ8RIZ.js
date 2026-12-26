var e = {
	enabled: !1,
	groups: [],
	outline: "",
	outlinePx: 1.6,
	size: 1,
	minPx: 0,
	shade: .82,
	tonePx: 0,
	max: 1500,
	grow: 0,
	after: 0,
	startAt: 0,
	minZoom: 13.5,
	seed: 19
};
function t(t) {
	let n = (t ?? {}).sceneTrees ?? {}, r = (Array.isArray(n.groups) ? n.groups : []).filter((e) => e && typeof e.id == "string" && typeof e.crown == "string" && e.crown);
	return {
		...e,
		...n,
		groups: r
	};
}
var n = Math.PI / 180, r = 6371008.8;
function i(e, t) {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
}
var a = (e, t) => [(e[0] - t[0]) * n * Math.cos(t[1] * n) * r, (e[1] - t[1]) * n * r], o = (e, t, i) => [i[0] + e / (n * Math.cos(i[1] * n) * r), i[1] + t / (n * r)], s = (e, t) => {
	let [n, r] = a(t, e);
	return Math.hypot(n, r);
};
function c(e, t, n) {
	let r = e ?? {};
	for (let [e, n] of Object.entries(t ?? {})) if ((r[e] ?? null) !== n) return !1;
	if (n != null) {
		let e = r.months;
		if (typeof e == "string") try {
			e = JSON.parse(e);
		} catch {
			e = [];
		}
		if (!Array.isArray(e) || !e.includes(n)) return !1;
	}
	return !0;
}
function l(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = [];
	for (let a of e) {
		if (a.geometry?.type !== "Point" || !c(a.properties, t, n)) continue;
		let e = a.geometry.coordinates;
		if (!Number.isFinite(e[0]) || !Number.isFinite(e[1])) continue;
		let o = `${e[0].toFixed(6)},${e[1].toFixed(6)}`;
		r.has(o) || (r.add(o), i.push([e[0], e[1]]));
	}
	return i;
}
function u(e, t) {
	let n = [];
	for (let r of e) c(r.properties, t) && (r.geometry?.type === "Polygon" ? n.push(r.geometry.coordinates) : r.geometry?.type === "MultiPolygon" && n.push(...r.geometry.coordinates));
	return n;
}
function d(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let o = n[i][0], s = n[i][1], c = n[a][0], l = n[a][1];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
var f = (e, t) => t.length > 0 && d(e[0], e[1], t[0]) && !t.slice(1).some((t) => d(e[0], e[1], t));
function p(e, t, n, r, s, c = 19) {
	let l = Math.max(2, r), u = Math.max(l, n), d = e.map((e) => e.map((e) => e.map((e) => a(e, t)))).filter((e) => {
		let t = Infinity, n = -Infinity, r = Infinity, i = -Infinity;
		for (let [a, o] of e[0] ?? []) t = Math.min(t, a), n = Math.max(n, a), r = Math.min(r, o), i = Math.max(i, o);
		return t <= u && n >= -u && r <= u && i >= -u;
	});
	if (!d.length) return [];
	let p = Math.ceil(u / l), m = [];
	for (let e = -p; e <= p; e++) for (let t = -p; t <= p; t++) {
		let n = (t + (i(t + c, e * 1.7 + .31) - .5) * .8) * l, r = (e + (i(t * 1.3 + .77, e + c) - .5) * .8) * l, a = Math.hypot(n, r);
		a > u || d.some((e) => f([n, r], e)) && m.push({
			x: n,
			y: r,
			d: a
		});
	}
	return m.sort((e, t) => e.d - t.d || e.x - t.x || e.y - t.y), m.slice(0, Math.max(0, Math.floor(s))).map((e) => o(e.x, e.y, t));
}
function m(e, t, n) {
	if (e.length <= t) return [...e];
	let r = n ?? [e.reduce((e, t) => e + t[0], 0) / e.length, e.reduce((e, t) => e + t[1], 0) / e.length];
	return e.map((e) => ({
		p: e,
		d: s(r, e)
	})).sort((e, t) => e.d - t.d || e.p[0] - t.p[0] || e.p[1] - t.p[1]).slice(0, Math.max(0, Math.floor(t))).map((e) => e.p);
}
var h = [
	1,
	.6,
	.35,
	.2
], g = (e, t) => Math.max(1, Math.floor(e * (h[Math.min(3, Math.max(0, Math.round(t)))] ?? 1)));
function _(e, t, n, r) {
	let a = Math.abs(Math.round(e * 1e5) * 31 + Math.round(t * 1e5)) % 100003;
	return {
		lng: e,
		lat: t,
		group: n,
		seed: a,
		trunk: (1.8 + .8 * i(a, 1)) * r,
		crown: (2.1 + 1 * i(a, 2)) * r
	};
}
function v(e, t, n = 0) {
	let r = e.groups.map((n, r) => m([...t[r] ?? []], n.max ?? e.max, n.scatter?.near).map(([t, i]) => _(t, i, r, e.size * (n.size ?? 1)))), i = g(e.max, n), a = r.reduce((e, t) => e + t.length, 0);
	if (a <= i) return r.flat();
	let o = i / a;
	return r.flatMap((e) => e.slice(0, Math.max(+!!e.length, Math.floor(e.length * o))));
}
var y = (e, t, n) => t > 0 && e > 0 ? Math.max(1, t * n / (2 * e)) : 1;
function b(e, t, n) {
	if (!(n.grow > 0)) return 1;
	let r = Math.min(1, Math.max(0, (e - n.after - i(t, 3) * n.grow * .4) / (n.grow * .6)));
	return r * r * (3 - 2 * r);
}
export { t as a, p as i, l as n, v as o, u as r, y as s, b as t };
