import { n as e } from "./follow-DlhcwZEv.js";
var t = {
	enabled: !1,
	count: 6,
	height: [22, 55],
	speed: 28,
	lateral: 18
}, n = 110540, r = (e) => 111320 * Math.cos(e * Math.PI / 180), i = (e) => {
	let t = 0;
	for (let i = 1; i < e.length; i++) t += Math.hypot((e[i][0] - e[i - 1][0]) * r(e[i][1]), (e[i][1] - e[i - 1][1]) * n);
	return t;
};
function a(a, o) {
	let s = 0;
	for (let c of a.steps) {
		if (o < s + c.duration || c === a.steps[a.steps.length - 1]) {
			let a = c.fx?.flyingCars, l = a?.line ?? c.follow?.line;
			if (!a?.enabled || !l || l.length < 2) return null;
			let u = a.count ?? t.count, [d, f] = a.height ?? t.height, p = a.speed ?? t.speed, m = a.lateral ?? t.lateral, h = i(l), g = Math.max(0, o - s), _ = [];
			for (let t = 0; t < u; t++) {
				let i = t % 2 == 0 ? 1 : -1, o = (((t + .5) / u * h + i * p * g) % h + h) % h, s = e(l, o), c = s.bearing * Math.PI / 180, v = (t % 4 < 2 ? 1 : -1) * m * (.6 + .4 * (t * 7 % 5) / 4), y = d + (f - d) * (u > 1 ? t / (u - 1) : .5) + 1.2 * Math.sin(g * 1.3 + t);
				_.push({
					lng: s.lng + Math.cos(c) * v / r(s.lat),
					lat: s.lat - Math.sin(c) * v / n,
					alt: y,
					bearing: i === 1 ? s.bearing : (s.bearing + 180) % 360,
					...a.scale && a.scale !== 1 ? { scale: a.scale } : {}
				});
			}
			return _;
		}
		s += c.duration;
	}
	return null;
}
var o = null, s = null;
function c(e) {
	o = e, s?.(e);
}
function l(e) {
	s = e, e && e(o);
}
var u = {
	length: 4.6,
	halfWidth: 1,
	stations: 40,
	ring: 32,
	minTriangles: 1500,
	maxTriangles: 3e3,
	color: {
		paint: "#D3DAE2",
		pearl: "#BFD8EA",
		glass: "#1B2430",
		cyan: "#22D3EE",
		orange: "#FF8A3D"
	},
	emissive: {
		band: [.9, 1.45],
		tail: [1.1, 1.8],
		under: [.6, 1.3]
	},
	glow: {
		peak: [.1, .42],
		radius: 2.6,
		halfAt: 14
	},
	shadow: {
		strength: .42,
		halfAt: 28,
		reach: 14
	},
	groundHalf: 18
}, d = (e, t = 0) => Math.min(1, Math.max(0, e + .5 * t)), f = [
	0,
	.04,
	.12,
	.25,
	.42,
	.6,
	.78,
	.92,
	1
], p = [
	0,
	.48,
	.8,
	.95,
	1,
	.98,
	.9,
	.76,
	.66
], m = [
	.5,
	.62,
	.72,
	.92,
	1.38,
	1.3,
	1.06,
	.96,
	.92
], h = [
	.5,
	.36,
	.24,
	.16,
	.14,
	.14,
	.18,
	.26,
	.34
], g = (e, t) => {
	let n = 0;
	for (; n < f.length - 2 && t > f[n + 1];) n++;
	let r = Math.min(1, Math.max(0, (t - f[n]) / (f[n + 1] - f[n]))), i = e[Math.max(0, n - 1)], a = e[n], o = e[n + 1], s = e[Math.min(e.length - 1, n + 2)], c = f[n + 1] - f[n], l = (o - i) / (f[Math.min(f.length - 1, n + 1)] - f[Math.max(0, n - 1)]) * c, u = (s - a) / (f[Math.min(f.length - 1, n + 2)] - f[n]) * c, d = r * r, p = d * r;
	return (2 * p - 3 * d + 1) * a + (p - 2 * d + r) * l + (-2 * p + 3 * d) * o + (p - d) * u;
};
function _(e) {
	let t = u;
	return {
		w: (e < .04 ? p[1] * Math.sqrt(Math.max(0, e) / .04) : g(p, e)) * t.halfWidth,
		top: g(m, e) - .75,
		bottom: g(h, e) - .75
	};
}
function v(e = u.stations) {
	return Array.from({ length: e }, (t, n) => {
		let r = n / (e - 1);
		return Math.min(1, .65 * r + .175 * (1 - Math.cos(Math.PI * r)));
	});
}
export { v as a, c, _ as i, u as n, a as o, d as r, l as s, t };
