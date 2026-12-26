import { n as e } from "./color-BFu_iter.js";
function t(t) {
	return e(t) ?? [
		0,
		0,
		0
	];
}
function n(e, t) {
	if (e.length === 1) return e[0];
	let n = Math.min(1, Math.max(0, t)) * (e.length - 1), r = Math.min(e.length - 2, Math.floor(n)), i = n - r, a = e[r], o = e[r + 1];
	return [
		a[0] + (o[0] - a[0]) * i,
		a[1] + (o[1] - a[1]) * i,
		a[2] + (o[2] - a[2]) * i
	];
}
function r(e) {
	let t = Infinity, n = -Infinity;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		Number.isNaN(i) || (i < t && (t = i), i > n && (n = i));
	}
	return Number.isFinite(t) ? n - t < 1 ? {
		min: t,
		max: t + 1
	} : {
		min: t,
		max: n
	} : {
		min: 0,
		max: 1
	};
}
function i(e, t, n, r, i, a, o = 1) {
	let s = new Float32Array(t * n), c = Math.PI / 180 * Math.max(15, a), l = (360 - i + 90) % 360 * (Math.PI / 180), u = (r, i) => {
		let a = e[Math.min(n - 1, Math.max(0, i)) * t + Math.min(t - 1, Math.max(0, r))];
		return Number.isNaN(a) ? 0 : a * o;
	};
	for (let e = 0; e < n; e++) for (let n = 0; n < t; n++) {
		let i = u(n - 1, e - 1), a = u(n, e - 1), o = u(n + 1, e - 1), d = u(n - 1, e), f = u(n + 1, e), p = u(n - 1, e + 1), m = u(n, e + 1), h = u(n + 1, e + 1), g = (o + 2 * f + h - (i + 2 * d + p)) / (8 * r), _ = (p + 2 * m + h - (i + 2 * a + o)) / (8 * r), v = Math.atan(Math.hypot(g, _)), y = Math.atan2(_, -g), b = Math.sin(c) * Math.cos(v) + Math.cos(c) * Math.sin(v) * Math.cos(l - y);
		s[e * t + n] = Math.min(1, Math.max(0, b));
	}
	return s;
}
function a(e, a, o, s, c, l, u = 1) {
	let { min: d, max: f } = r(e), p = c.ramp.map(t), m = i(e, a, o, s, l.azimuth, l.altitude, u), h = t(c.shadow), g = t(c.highlight), _ = () => new Uint8ClampedArray(/* @__PURE__ */ new ArrayBuffer(a * o * 4)), v = _(), y = _(), b = _();
	for (let t = 0; t < a * o; t++) {
		let r = Number.isNaN(e[t]) ? 0 : (e[t] - d) / (f - d), i = Math.round(40 + 200 * r);
		v[t * 4] = i, v[t * 4 + 1] = i, v[t * 4 + 2] = i, v[t * 4 + 3] = 255;
		let a = n(p, r);
		y[t * 4] = a[0], y[t * 4 + 1] = a[1], y[t * 4 + 2] = a[2], y[t * 4 + 3] = 255;
		let o = (m[t] - .5) * 2 * c.strength, s = o < 0 ? h : g, l = Math.abs(o);
		b[t * 4] = a[0] + (s[0] - a[0]) * l, b[t * 4 + 1] = a[1] + (s[1] - a[1]) * l, b[t * 4 + 2] = a[2] + (s[2] - a[2]) * l, b[t * 4 + 3] = 255;
	}
	return [
		v,
		y,
		b
	];
}
export { a as reliefSteps };
