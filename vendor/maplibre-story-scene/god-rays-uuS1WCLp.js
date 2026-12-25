var e = {
	enabled: !1,
	intensity: .55,
	color: "#ffc58a",
	threshold: .55,
	radius: .45,
	resolution: .25,
	length: 1,
	core: 0,
	halo: 0,
	source: "sky"
};
function t(t) {
	let n = t?.fx?.godRays;
	return n && typeof n == "object" && !Array.isArray(n) ? {
		...e,
		...n
	} : { ...e };
}
var n = (e) => [
	1,
	2,
	3
].map((t) => e * 6 ** -t);
function r(e, t, n, r, i = 1e5) {
	let a = n * Math.PI / 180, o = r * Math.PI / 180, s = i * t;
	return [
		e[0] + Math.sin(a) * Math.cos(o) * s,
		e[1] - Math.cos(a) * Math.cos(o) * s,
		Math.sin(o) * s
	];
}
function i(e, t) {
	let [n, r, i] = t, a = e[0] * n + e[4] * r + e[8] * i + e[12], o = e[1] * n + e[5] * r + e[9] * i + e[13], s = e[3] * n + e[7] * r + e[11] * i + e[15];
	return s > 1e-9 ? {
		u: a / s * .5 + .5,
		v: o / s * .5 + .5,
		front: !0
	} : {
		u: .5,
		v: .5,
		front: !1
	};
}
function a(e, t) {
	if (!t.front) return 0;
	let n = (e, t, n) => {
		let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
		return r * r * (3 - 2 * r);
	}, r = Math.max(Math.max(-t.u, t.u - 1, 0), Math.max(-t.v, t.v - 1, 0));
	return n(.5, 2, e) * (1 - n(15, 35, e)) * (1 - n(0, .5, r));
}
var o = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, s = (e) => o(.5, 5, e);
function c(e, t) {
	let [n, r, i] = t, a = e[0] * n + e[4] * r + e[8] * i + e[12], o = e[1] * n + e[5] * r + e[9] * i + e[13], s = e[3] * n + e[7] * r + e[11] * i + e[15];
	return Math.abs(s) < 1e-9 ? null : {
		u: a / s * .5 + .5,
		v: o / s * .5 + .5
	};
}
function l(e, t, n, r = 0) {
	let [i, a] = t, o = n, s = e[0] * o, c = e[4] * o, l = e[0] * i + e[4] * a + e[8] * r + e[12], u = e[1] * o, d = e[5] * o, f = e[1] * i + e[5] * a + e[9] * r + e[13], p = e[3] * o, m = e[7] * o, h = e[3] * i + e[7] * a + e[11] * r + e[15], g = d * h - f * m, _ = -(u * h - f * p), v = u * m - d * p, y = s * g + c * _ + l * v;
	if (!Number.isFinite(y) || Math.abs(y) < 1e-30) return null;
	let b = 1 / y;
	return [
		g * b,
		-(c * h - l * m) * b,
		(c * f - l * d) * b,
		_ * b,
		(s * h - l * p) * b,
		-(s * f - l * u) * b,
		v * b,
		-(s * m - c * p) * b,
		(s * d - c * u) * b
	];
}
export { n as a, i as c, s as i, t as n, r as o, a as r, c as s, l as t };
