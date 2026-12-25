import { i as e } from "./scale-D5LnHFay.js";
var t = Math.atan(.75), n = {
	enabled: !1,
	from: 22.2,
	to: 23.4,
	color: "#a19d96",
	joint: "#6c6964",
	seed: 14
}, r = .11, i = {
	whole: 12,
	gone: 30
}, a = (e) => e?.closeup;
function o(e) {
	for (let t = e.steps.length - 1; t >= 0; t--) {
		let r = e.steps[t], i = a(r.fx);
		if (!i?.enabled) continue;
		let o = r.path?.length ? r.path[r.path.length - 1] : r.cam;
		return {
			look: {
				...n,
				...i,
				enabled: !0
			},
			anchor: [o[0], o[1]]
		};
	}
	return null;
}
var s = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, c = (e, t = n) => t.to > t.from ? s(t.from, t.to, e) : +(e >= t.to), l = 2 * Math.PI * 6371008.8, u = (e) => (180 + e) / 360, d = (e) => (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e * Math.PI / 360))) / 360;
function f(e, t) {
	let n = l * Math.cos(t[1] * Math.PI / 180);
	return [(u(e[0]) - u(t[0])) * n, -(d(e[1]) - d(t[1])) * n];
}
function p(e, t) {
	if (!t || !e || e.length < 3) return 0;
	let n = c(e[2], t.look);
	if (n <= 0) return 0;
	let [r, a] = f(e, t.anchor);
	return n * (1 - s(i.whole, i.gone, Math.hypot(r, a)));
}
function m(n, r, i) {
	let a = i.fov ?? t, o = i.mapH ?? i.h, s = Math.tan(a / 2), c = e(n[1], i.zoom ?? n[2]), l = c * o / 2 / s, u = n[3] * Math.PI / 180, d = n[4] * Math.PI / 180, [p, m] = f(n, r), h = Math.sin(d), g = Math.cos(d), _ = Math.sin(u), v = Math.cos(u), y = [
		_ * h,
		v * h,
		-g
	], b = [
		v,
		-_,
		0
	], x = [
		b[1] * y[2] - b[2] * y[1],
		b[2] * y[0] - b[0] * y[2],
		b[0] * y[1] - b[1] * y[0]
	], S = s * i.h / o, C = s / (o / 2), w = i.offset ?? [0, 0];
	return {
		eye: [
			p - y[0] * l,
			m - y[1] * l,
			-y[2] * l
		],
		right: b,
		up: x,
		fwd: y,
		tan: [S * i.w / i.h, S],
		shift: [w[0] * C, -w[1] * C],
		distance: l,
		mpp: c
	};
}
function h(e, t) {
	if (!t) return [0, 0];
	let [n, i] = f(e, t), a = (e, t) => (e % t + t) % t;
	return [a(n, r), a(i, 2 * r)];
}
var g = null, _ = (e) => {
	g = e;
}, v = () => g, y = {
	n: 64,
	gap: .028,
	inset: .05,
	turn: .05,
	tilt: .0034,
	lift: .003
};
function b(e) {
	let t = e >>> 0;
	return () => {
		t = t + 1831565813 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function x(e, t = y.n) {
	let n = b(e), r = new Uint8Array(t * t * 4), i = new Uint8Array(t * t * 4), a = new Uint8Array(t * t * 4), o = (e) => Math.max(0, Math.min(255, Math.round(e * 255)));
	for (let e = 0; e < t * t; e++) {
		let t = e * 4;
		for (let e = 0; e < 4; e++) r[t + e] = o(n() ** 1.5);
		i[t] = o((n() + n()) / 2), i[t + 1] = o((n() + n()) / 2), i[t + 2] = o((n() + n()) / 2), i[t + 3] = o(n()), a[t] = o(n()), a[t + 1] = o(n()), a[t + 2] = o(.25 + .75 * n()), a[t + 3] = n() < .07 ? Math.max(1, o(n())) : 0;
	}
	let s = (e, n) => ((n % t + t) % t * t + (e % t + t) % t) * 4;
	return a[s(1, 1) + 3] = 96, a[s(1, 0) + 3] = 0, a[s(0, 0) + 3] = 0, a[s(0, 1) + 3] = 0, a[s(0, 0) + 2] = 242, a[s(-1, 1) + 2] = 230, {
		n: t,
		a: r,
		b: i,
		c: a
	};
}
export { m as a, _ as c, t as d, o as i, h as l, r as n, p as o, y as r, v as s, n as t, x as u };
