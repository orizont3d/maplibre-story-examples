function e(e, t, n) {
	let r = n && e[n] || e.tau, i = r.length;
	if (!i) return 0;
	let a = Math.max(0, Math.min(i - 1, t / e.stepDt)), o = Math.min(i - 2, Math.floor(a)), s = a - o;
	return i === 1 ? r[0] : r[o] + (r[o + 1] - r[o]) * s;
}
function t(e, t) {
	let n = [], r = t / e.sample;
	for (let t of e.vehicles) {
		let i = r - t.k0, a = t.x.length;
		if (i < 0 || i > a - 1 + 1e-6) continue;
		let o = Math.min(a - 1, Math.floor(i)), s = i - o, c = Math.min(a - 1, o + 1), l = t.x[o] + (t.x[c] - t.x[o]) * s, u = t.y[o] + (t.y[c] - t.y[o]) * s, d = t.h[c] - t.h[o];
		d = ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
		let f = t.h[o] + d * s, p = (e) => e && e.length === a ? e[o] + (e[c] - e[o]) * s : 0, m = 0;
		if (t.w && t.w.length === a) {
			let e = t.w[c] - t.w[o];
			e < -Math.PI && (e += 2 * Math.PI), m = t.w[o] + e * s;
		}
		n.push({
			id: t.id,
			kind: t.kind,
			colour: t.colour,
			lng: e.origin[0] + l / e.k,
			lat: e.origin[1] + u / e.m,
			bearing: (f * 180 / Math.PI + 360) % 360,
			pitch: p(t.p),
			roll: p(t.r),
			wheel: m
		});
	}
	return n;
}
function n(e, t) {
	let n = e.signal.cycle.reduce((e, t) => Math.max(e, t[1]), 0) || 70, r = ((t + e.signal.offset) % n + n) % n;
	for (let [t, n, i] of e.signal.cycle) if (r >= t && r < n) return i;
	return "red";
}
var r = null, i = (e, t) => (e + 32768) * 65536 + (t + 32768);
function a(e) {
	if (!e) {
		r = null;
		return;
	}
	if (r?.sim === e) return;
	let t = /* @__PURE__ */ new Set();
	for (let n of e.vehicles) for (let e = 0; e < n.x.length; e++) {
		let r = Math.floor(n.x[e] / 8), a = Math.floor(n.y[e] / 8);
		for (let e = -1; e <= 1; e++) for (let n = -1; n <= 1; n++) t.add(i(r + e, a + n));
	}
	r = {
		sim: e,
		cells: t
	};
}
function o(e, t) {
	if (!r) return !1;
	let { sim: n, cells: a } = r;
	return a.has(i(Math.floor((e - n.origin[0]) * n.k / 8), Math.floor((t - n.origin[1]) * n.m / 8)));
}
var s = /* @__PURE__ */ new Map();
function c(e) {
	let t = s.get(e);
	return t || (t = fetch(e).then((e) => e.ok ? e.json() : null).catch(() => null), s.set(e, t)), t;
}
export { e as a, t as i, a as n, o, n as r, c as t };
