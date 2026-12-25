import { t as e } from "./cars-CCbss3M2.js";
import { c as t, s as n } from "./roads-DcyxyM3N.js";
var r = Math.PI / 180, i = .6435011087932844, a = 1080;
function o(e, t, n, o, s) {
	let c = s ?? (o < 89 ? t / Math.cos(o * r) : 40), l = c * Math.sin(o * r), u = -c * Math.cos(o * r), d = n * r, f = e[1] + l * Math.cos(d) / 110540, p = e[0] + l * Math.sin(d) / (111320 * Math.cos(e[1] * r)), m = c / (.5 * a / Math.tan(i / 2));
	return [
		p,
		f,
		Math.log2(78271.51696 * Math.cos(f * r) / m),
		(n + 360) % 360,
		o,
		Math.max(0, t + u)
	];
}
function s(e, t) {
	t[2] > e.getMaxZoom() && e.setMaxZoom(24), t[4] > e.getMaxPitch() && e.setMaxPitch(Math.min(120, Math.ceil(t[4]) + 5));
}
var c = 6371008.8, l = (e) => e * Math.PI / 180;
function u(e, t) {
	let n = l(t[1] - e[1]), r = l(t[0] - e[0]), i = Math.sin(n / 2) ** 2 + Math.cos(l(e[1])) * Math.cos(l(t[1])) * Math.sin(r / 2) ** 2;
	return 2 * c * Math.asin(Math.min(1, Math.sqrt(i)));
}
function d(e, t) {
	let n = Math.sin(l(t[0] - e[0])) * Math.cos(l(t[1])), r = Math.cos(l(e[1])) * Math.sin(l(t[1])) - Math.sin(l(e[1])) * Math.cos(l(t[1])) * Math.cos(l(t[0] - e[0]));
	return (Math.atan2(n, r) * 180 / Math.PI + 360) % 360;
}
function f(e) {
	let t = [0];
	for (let n = 1; n < e.length; n++) t.push(t[n - 1] + u(e[n - 1], e[n]));
	return t;
}
function p(e, t, n) {
	let r = t[t.length - 1], i = Math.max(0, Math.min(r, n)), a = 1;
	for (; a < t.length - 1 && t[a] < i;) a++;
	let o = t[a] - t[a - 1] || 1, s = (i - t[a - 1]) / o, c = e[a - 1], l = e[a];
	return {
		point: [c[0] + (l[0] - c[0]) * s, c[1] + (l[1] - c[1]) * s],
		heading: d(c, l),
		index: a
	};
}
function m(e) {
	let t = [];
	for (let n of e) for (let e of n) {
		let n = t[t.length - 1];
		(!n || n[0] !== e[0] || n[1] !== e[1]) && t.push(e);
	}
	return t;
}
var h = Math.PI / 180, g = (e, t, n) => Math.max(t, Math.min(n, e));
function _(e, t, n) {
	let r = Math.cos(e[1] * h) * 111320;
	return [(t - e[0]) * r, (n - e[1]) * 111320];
}
function v(e, t, n) {
	let r = Math.cos(e[1] * h) * 111320;
	return [e[0] + t / r, e[1] + n / 111320];
}
var y = {
	car: {
		height: 110,
		pitch: 72,
		ahead: 14,
		below: 0
	},
	plane: {
		height: 160,
		pitch: 55,
		ahead: 0,
		below: 7
	},
	bike: {
		height: 9,
		pitch: 70,
		ahead: 4,
		below: 0
	}
};
structuredClone(y);
var b = .6435011087932844;
function x(e, t, n, r, i = b) {
	let a = e / Math.cos(t * h) / (.5 * r / Math.tan(i / 2));
	return Math.log2(78271.51696 * Math.cos(n * h) / a);
}
function S(e, t, n, r = 1080, i = 0, a = y[n]) {
	let o = n === "plane" ? Math.max(0, e.alt - i) : 0, s = a.height + o, c = a.ahead;
	if (n === "plane") {
		let e = 90 - a.pitch, t = a.height / Math.tan((e + a.below) * h);
		c = s * Math.tan(a.pitch * h) - t;
	}
	let [l, u] = v(t, e.x + Math.sin(e.heading * h) * c, e.y + Math.cos(e.heading * h) * c);
	return {
		lng: l,
		lat: u,
		zoom: g(x(s, a.pitch, u, r), 10, 24),
		bearing: e.heading,
		pitch: a.pitch
	};
}
function C(e, t, n = .1) {
	let r = e.length;
	if (r < 2) return {
		positions: /* @__PURE__ */ new Float32Array(),
		alphas: /* @__PURE__ */ new Float32Array()
	};
	let i = [], a = [], o = (n) => {
		let i = e[Math.max(0, n - 1)], a = e[Math.min(r - 1, n + 1)], o = a.x - i.x, s = a.y - i.y, c = Math.hypot(o, s) || 1;
		return [-s / c * t / 2, o / c * t / 2];
	};
	for (let t = 0; t < r - 1; t++) {
		let [s, c] = o(t), [l, u] = o(t + 1), d = e[t], f = e[t + 1], p = t / (r - 1), m = (t + 1) / (r - 1), h = [
			[
				d.x + s,
				d.y + c,
				d.alt + n,
				p
			],
			[
				d.x - s,
				d.y - c,
				d.alt + n,
				p
			],
			[
				f.x + l,
				f.y + u,
				f.alt + n,
				m
			],
			[
				f.x + l,
				f.y + u,
				f.alt + n,
				m
			],
			[
				d.x - s,
				d.y - c,
				d.alt + n,
				p
			],
			[
				f.x - l,
				f.y - u,
				f.alt + n,
				m
			]
		];
		for (let [e, t, n, r] of h) i.push(e, t, n), a.push(r);
	}
	return {
		positions: new Float32Array(i),
		alphas: new Float32Array(a)
	};
}
var w = Math.PI / 180, T = 110540, E = (e) => 111320 * Math.cos(e * w), D = 1080, ee = .35, O = .55, k = {
	chase: {
		fov: 56,
		back: 4.8,
		height: 2.05,
		side: 0,
		ahead: 5.2,
		lookHeight: 1.35
	},
	action: {
		fov: 60,
		back: 2.8,
		height: .92,
		side: .95,
		ahead: 3.2,
		lookHeight: 1.05
	}
}, A = (e) => ({
	...k[e.mode ?? "chase"],
	maxPitch: 84,
	...Object.fromEntries(Object.entries(e).filter(([e, t]) => e !== "mode" && typeof t == "number"))
}), j = .09;
function M(e, t, n) {
	let r = Math.min(e.length, t.length), i = E(e[0][1]), a = (t) => Math.hypot((e[t + 1][0] - e[t][0]) * i, (e[t + 1][1] - e[t][1]) * T), o = (t) => {
		let n = t;
		for (; n >= 0 && a(n) < j;) n--;
		if (n < 0) for (n = t + 1; n < r - 1 && a(n) < j;) n++;
		return n < 0 || n >= r - 1 ? 0 : (Math.atan2((e[n + 1][0] - e[n][0]) * i, (e[n + 1][1] - e[n][1]) * T) / w + 360) % 360;
	};
	if (r < 2) return {
		lng: e[0][0],
		lat: e[0][1],
		bearing: 0,
		speed: 0,
		s: 0
	};
	let s = 0, c = 0;
	for (; s < r - 2 && t[s + 1] <= n;) c += a(s), s++;
	let l = Math.max(1e-9, t[s + 1] - t[s]), u = Math.min(1, Math.max(0, (n - t[s]) / l)), d = a(s), f = n >= t[0] && n <= t[r - 1];
	return {
		lng: e[s][0] + (e[s + 1][0] - e[s][0]) * u,
		lat: e[s][1] + (e[s + 1][1] - e[s][1]) * u,
		bearing: o(s),
		speed: f ? d / l : 0,
		s: c + d * u
	};
}
var N = /* @__PURE__ */ new WeakMap(), P = 1 / 60;
function te(e, t, n, r) {
	let i = t * w, a = Math.sin(i), o = Math.cos(i);
	n[0] = -a * e.back + o * e.side, n[1] = -o * e.back - a * e.side, n[2] = Math.max(O, e.height), r[0] = a * e.ahead, r[1] = o * e.ahead, r[2] = e.lookHeight;
}
function F(e, t, n, r) {
	let i = N.get(e);
	if (i) return i;
	let a = A(t), o = Math.ceil(Math.max(0, r) / P) + 2;
	i = {
		dt: P,
		n: o,
		off: new Float64Array(o * 3),
		look: new Float64Array(o * 3),
		v: new Float64Array(o),
		at: new Float64Array(o * 2)
	};
	let s = 1 - Math.exp(-.016666666666666666 * (t.smoothPos ?? 0)), c = 0, l = 0, u = /* @__PURE__ */ new Float64Array(3), d = /* @__PURE__ */ new Float64Array(3), f = /* @__PURE__ */ new Float64Array(3), p = /* @__PURE__ */ new Float64Array(3), m = 1 - Math.exp(-.016666666666666666 * (t.followRate ?? 8.5)), h = 1 - Math.exp(-.05), g = 0;
	for (let e = 0; e < o; e++) {
		let r = n(e * P);
		if (te(a, r.bearing, u, d), e === 0) f.set(u), p.set(d), g = Math.abs(r.speed), c = r.lng, l = r.lat;
		else {
			for (let e = 0; e < 3; e++) f[e] += (u[e] - f[e]) * m, p[e] += (d[e] - p[e]) * m;
			g += (Math.abs(r.speed) - g) * h, t.smoothPos ? (c += (r.lng - c) * s, l += (r.lat - l) * s) : (c = r.lng, l = r.lat);
		}
		i.at[e * 2] = c, i.at[e * 2 + 1] = l, i.off.set(f, e * 3), i.look.set(p, e * 3), i.v[e] = g;
	}
	return N.set(e, i), i;
}
var I = (e, t, n, r, i) => {
	let a = Math.min(e.n - 1, Math.max(0, r / e.dt)), o = Math.min(e.n - 2, Math.floor(a)), s = a - o;
	return t[o * n + i] + (t[(o + 1) * n + i] - t[o * n + i]) * s;
};
function L(e, t, n, r, i) {
	let a = F(e, t, n, i);
	return A(t).fov + Math.min(14, I(a, a.v, 1, r, 0) * ee);
}
function R(e, t, n, r, i) {
	let a = F(e, t, n, i);
	return {
		eye: [
			I(a, a.off, 3, r, 0),
			I(a, a.off, 3, r, 1),
			Math.max(O, I(a, a.off, 3, r, 2))
		],
		look: [
			I(a, a.look, 3, r, 0),
			I(a, a.look, 3, r, 1),
			I(a, a.look, 3, r, 2)
		]
	};
}
function z(e, t, n, r, i) {
	let a = n(r), o = R(e, t, n, r, i), s = A(t), c = F(e, t, n, i), l = t.smoothPos ? {
		...a,
		lng: I(c, c.at, 2, r, 0),
		lat: I(c, c.at, 2, r, 1)
	} : a, u = o.look[0] - o.eye[0], d = o.look[1] - o.eye[1], f = o.look[2] - o.eye[2], p = Math.hypot(u, d), m = p > 1e-6 ? (Math.atan2(u, d) / w + 360) % 360 : l.bearing, h = Math.min(s.maxPitch, Math.max(0, Math.atan2(p, -f) / w)), g = o.eye[2] * Math.tan(h * w), _ = m * w, v = E(l.lat), y = l.lng + (o.eye[0] + Math.sin(_) * g) / v, b = l.lat + (o.eye[1] + Math.cos(_) * g) / T;
	return [
		y,
		b,
		x(o.eye[2], h, b, D, L(e, t, n, r, i) * w),
		m,
		h
	];
}
var B = 110540, V = (e) => 111320 * Math.cos(e * Math.PI / 180), H = 1.75, U = (r) => e.speed * n(t(r)).pace;
function W(e, t, n = H) {
	let r = V(e[0][1]), i = Math.max(0, t);
	for (let t = 1; t < e.length; t++) {
		let [a, o] = e[t - 1], [s, c] = e[t], l = (s - a) * r, u = (c - o) * B, d = Math.hypot(l, u);
		if (i <= d || t === e.length - 1) {
			let e = d > 0 ? Math.min(1, i / d) : 0, t = d > 0 ? l / d : 0, f = d > 0 ? u / d : 1;
			return {
				lng: a + (s - a) * e + f * n / r,
				lat: o + (c - o) * e + -t * n / B,
				bearing: (Math.atan2(t, f) * 180 / Math.PI + 360) % 360
			};
		}
		i -= d;
	}
	return {
		lng: e[0][0],
		lat: e[0][1],
		bearing: 0
	};
}
var G = (e) => e ? Number(e.slice(11, 13)) + Number(e.slice(14, 16)) / 60 : 12, K = (e, t, n) => e.times ? M(e.line, e.times, t) : W(e.line, Math.max(0, t) * (e.speed ?? U(n)), e.lane);
function q(e, t, n) {
	return e.times ? M(e.line, e.times, t) : {
		...W(e.line, Math.max(0, t) * (e.speed ?? U(n)), e.lane),
		speed: e.speed ?? U(n)
	};
}
var ne = (e, t, n, r = 12) => {
	if (!e?.chase) return;
	let i = L(e, e.chase, (t) => q(e, t, r), t, n);
	if (!e.land) return i;
	let a = Math.min(1, Math.max(0, (t - e.land.at) / Math.max(.001, e.land.seconds))), o = a * a * (3 - 2 * a);
	return i + (36.87 - i) * o;
};
function J(e, t, n) {
	let r = (e) => e;
	if (!e.easeIn) return r(n);
	let i = Math.min(1, Math.max(0, t / Math.max(.001, e.easeIn.seconds))), a = i * i * (3 - 2 * i);
	if (a >= 1) return r(n);
	let o = e.easeIn.from, s = (n[3] - o[3] + 540) % 360 - 180, c = o[5] ?? 0, l = n[5] ?? 0, u = [
		o[0] + (n[0] - o[0]) * a,
		o[1] + (n[1] - o[1]) * a,
		o[2] + (n[2] - o[2]) * a,
		(o[3] + s * a + 360) % 360,
		o[4] + (n[4] - o[4]) * a
	];
	return (o[5] !== void 0 || n[5] !== void 0) && u.push(c + (l - c) * a), r(u);
}
var Y = /* @__PURE__ */ new WeakMap();
function re(e, t) {
	let n = e.eye, r = Y.get(e.line);
	r || (r = f(e.line), Y.set(e.line, r));
	let i = r[r.length - 1] ?? 0, a = Math.min(i, Math.max(0, t) * (e.speed ?? 1.4)), s = p(e.line, r, Math.max(0, a - 6)).point, c = p(e.line, r, Math.min(i, a + 10)).point, l = d(s, c), u = p(e.line, r, a).point, m = l * Math.PI / 180, h = u[1] * Math.PI / 180;
	return o([u[0] - Math.sin(m) * n.behind / (111320 * Math.cos(h)), u[1] - Math.cos(m) * n.behind / 110540], n.height, l, n.pitch);
}
function ie(e, t, n, r) {
	if (e.hold && e.land && e.land.freeze && t >= e.land.at) {
		let i = e.chase ? z(e, e.chase, (t) => q(e, t, r), e.land.at, n) : Z(e, e.land.at, n, r);
		return J(e, t, X(i, [
			i[0],
			i[1],
			e.hold[2],
			i[3],
			e.hold[4]
		], e.land, t));
	}
	return e.hold && e.land ? J(e, t, X(e.chase ? z(e, e.chase, (t) => q(e, t, r), t, n) : Z(e, t, n, r), e.hold, e.land, t)) : e.hold ? J(e, t, e.hold) : e.eye ? J(e, t, re(e, t)) : e.chase ? J(e, t, z(e, e.chase, (t) => q(e, t, r), t, n)) : J(e, t, Z(e, t, n, r));
}
function X(e, t, n, r) {
	let i = Math.min(1, Math.max(0, (r - n.at) / Math.max(.001, n.seconds))), a = i * i * (3 - 2 * i);
	if (n.curve && a > 0) return se(e, t, a);
	let o = (t[3] - e[3] + 540) % 360 - 180;
	return [
		e[0] + (t[0] - e[0]) * a,
		e[1] + (t[1] - e[1]) * a,
		e[2] + (t[2] - e[2]) * a,
		(e[3] + o * a + 360) % 360,
		e[4] + (t[4] - e[4]) * a
	];
}
function Z(e, t, n, r) {
	let i = K(e, t, r), a = (e.orbit ?? 0) * Math.min(1, Math.max(0, t / Math.max(.001, n))) + Q(e, t), o = e.ahead ?? 0, s = i.bearing * Math.PI / 180;
	return o && (i.lng += Math.sin(s) * o / V(i.lat), i.lat += Math.cos(s) * o / B), [
		i.lng,
		i.lat,
		e.zoom ?? 18,
		e.north ? a : (i.bearing + a + 360) % 360,
		e.pitch ?? 62
	];
}
function Q(e, t) {
	if (!e.turnIn) return 0;
	let n = Math.min(1, Math.max(0, t / Math.max(.001, e.turnIn.seconds)));
	return e.turnIn.deg * (1 - n * n * (3 - 2 * n));
}
var $ = null, ae = (e) => {
	$ = e;
}, oe = () => $;
function se(e, t, n) {
	let r = (e, t) => [(e + 180) / 360, (1 - Math.log(Math.tan(Math.PI / 4 + t * Math.PI / 360)) / Math.PI) / 2], i = (e, t) => [e * 360 - 180, 360 / Math.PI * Math.atan(Math.exp(Math.PI * (1 - 2 * t))) - 90], a = e[2], o = t[2], s = 512 * 2 ** a, [c, l] = r(e[0], e[1]), [u, d] = r(t[0], t[1]), f = Math.hypot((u - c) * s, (d - l) * s), p = 1e3, m = p / 2 ** (o - a), h = 1.42, g = h * h, _ = (t[3] - e[3] + 540) % 360 - 180, v = (e[3] + _ * n + 360) % 360, y = e[4] + (t[4] - e[4]) * n, b, x;
	if (f < 1e-6) x = a + (o - a) * n, b = 1;
	else {
		let e = (e) => (m * m - p * p + (e ? -1 : 1) * g * g * f * f) / (2 * (e ? m : p) * g * f), t = (t) => Math.log(Math.sqrt(e(t) * e(t) + 1) - e(t)), r = t(0), i = n * ((t(1) - r) / h), o = Math.cosh(r) / Math.cosh(r + h * i);
		b = p * ((Math.cosh(r) * Math.tanh(r + h * i) - Math.sinh(r)) / g) / f, x = a + Math.log2(1 / o);
	}
	let [S, C] = i(c + (u - c) * b, l + (d - l) * b);
	return [
		S,
		C,
		n >= 1 ? o : x,
		v,
		y
	];
}
export { f as _, U as a, s as b, G as c, M as d, y as f, _ as g, v as h, ne as i, ae as l, C as m, W as n, oe as o, S as p, ie as r, K as s, H as t, Q as u, m as v, p as y };
