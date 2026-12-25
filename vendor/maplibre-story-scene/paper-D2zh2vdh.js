function e(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t ^= t >>> 15, t = Math.imul(t, 2246822507), t ^= t >>> 13, t >>> 0;
}
function t(e) {
	let t = e >>> 0;
	return function() {
		t = t + 1831565813 | 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function n(...n) {
	return t(e(n.join("|")));
}
function r(e) {
	let t = 0;
	for (; t === 0;) t = e();
	return Math.sqrt(-2 * Math.log(t)) * Math.cos(2 * Math.PI * e());
}
function i(e, t, n) {
	return t + (n - t) * e();
}
function a(e, t) {
	return t[Math.floor(e() * t.length) % t.length];
}
function o(e, t, n) {
	let r = e ^ Math.imul(t, 374761393) ^ Math.imul(n, 668265263);
	return r = Math.imul(r ^ r >>> 13, 1274126177), r ^= r >>> 16, (r >>> 0) / 4294967296;
}
var s = (e) => e * e * (3 - 2 * e);
function c(e, t, n, r = 0) {
	let i = Math.floor(t), a = Math.floor(n), c = s(t - i), l = s(n - a), u = i, d = i + 1, f = a, p = a + 1;
	r && (u = (u % r + r) % r, d = (d % r + r) % r, f = (f % r + r) % r, p = (p % r + r) % r);
	let m = o(e, u, f), h = o(e, d, f), g = o(e, u, p), _ = o(e, d, p);
	return m + (h - m) * c + (g - m) * l + (m - h - g + _) * c * l;
}
function l(e, t, n, r = 4, i = 0) {
	let a = 0, o = .5, s = 0, l = 1;
	for (let u = 0; u < r; u++) a += o * c(e + u * 1013, t * l, n * l, i ? i * l : 0), s += o, o *= .5, l *= 2;
	return a / s;
}
var u = [
	245,
	238,
	224
];
function d(e, n) {
	let r = new Uint8ClampedArray(n * n * 4), i = t(e);
	for (let t = 0; t < n; t++) for (let a = 0; a < n; a++) {
		let o = a / n * 6, s = t / n * 6, d = l(e, o, s, 4, 6) - .5, f = c(e + 3, o * 14, s * 14, 84) - .5, p = i() - .5, m = d * 7 + f * 9 + p * 5, h = (t * n + a) * 4;
		r[h] = u[0] + m, r[h + 1] = u[1] + m, r[h + 2] = u[2] + m * 1.1, r[h + 3] = 255;
	}
	return r;
}
function f(e, n) {
	let r = new Uint8ClampedArray(n * n * 4), i = t(e + 1);
	for (let t = 0; t < n; t++) for (let a = 0; a < n; a++) {
		let o = a / n * 4, s = t / n * 4, u = c(e + 3, o * 21, s * 21, 84), d = l(e + 8, o * 3, s * 3, 2, 12), f = Math.max(0, u * d * 1.9 - .55) + (i() < .012 ? .5 : 0), p = (t * n + a) * 4;
		r[p] = 70, r[p + 1] = 66, r[p + 2] = 60, r[p + 3] = Math.min(255, f * 255);
	}
	return r;
}
function p(e, t, n) {
	let r = e.createCanvas(n, n), i = r.getContext("2d"), a = i.createImageData(n, n);
	return a.data.set(t), i.putImageData(a, 0, 0), r;
}
export { c as a, a as c, l as i, i as l, d as n, r as o, p as r, e as s, f as t, n as u };
