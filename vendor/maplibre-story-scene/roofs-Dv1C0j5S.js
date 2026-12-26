import { a as e, p as t } from "./building-look-DAJu8qf3.js";
import { jn as n, tr as r } from "./three.module-DNVJTf8V.js";
function i(e) {
	let t = null, n = Infinity, r = e.length - 1;
	for (let i = 0; i < r; i++) {
		let a = e[i + 1][0] - e[i][0], o = e[i + 1][1] - e[i][1], s = Math.hypot(a, o);
		if (s < 1e-6) continue;
		let c = a / s, l = o / s, u = Infinity, d = -Infinity, f = Infinity, p = -Infinity;
		for (let t = 0; t < r; t++) {
			let n = e[t][0] * c + e[t][1] * l, r = -e[t][0] * l + e[t][1] * c;
			u = Math.min(u, n), d = Math.max(d, n), f = Math.min(f, r), p = Math.max(p, r);
		}
		let m = (d - u) * (p - f);
		if (m < n - 1e-9) {
			n = m;
			let e = (u + d) / 2, r = (f + p) / 2, i = d - u >= p - f;
			t = {
				cx: e * c - r * l,
				cy: e * l + r * c,
				ux: i ? c : -l,
				uy: i ? l : c,
				L: Math.max(d - u, p - f) / 2,
				W: Math.min(d - u, p - f) / 2
			};
		}
	}
	return t ?? {
		cx: 0,
		cy: 0,
		ux: 1,
		uy: 0,
		L: 0,
		W: 0
	};
}
function a(e, t, n, r) {
	return r ? [[
		e * 2.4,
		t * 2.4,
		n * 2.4
	], [
		e * .5333,
		t * .5333,
		n * .5333 + .4667
	]] : [[
		e,
		t,
		n
	]];
}
function o(e, t, n) {
	let r = n || 1, i = t || 1, o = (e = !1) => [...a(0, -1 / r, 1, e), ...a(0, 1 / r, 1, e)], s = (e, t = !1) => [...a(-1 / r, 0, e, t), ...a(1 / r, 0, e, t)];
	switch (e) {
		case "gabled": return o();
		case "hipped": return [...o(), ...s(i / r)];
		case "half-hipped": return [...o(), ...s(.5 + i / r)];
		case "pyramidal": return [
			[
				0,
				-1 / r,
				1
			],
			[
				0,
				1 / r,
				1
			],
			[
				-1 / i,
				0,
				1
			],
			[
				1 / i,
				0,
				1
			]
		];
		case "skillion": return [[
			0,
			1 / (2 * r),
			.5
		]];
		case "gambrel": return o(!0);
		case "mansard": return [...o(!0), ...s(i / r, !0)];
		case "round": return [
			-.95,
			-.8,
			-.6,
			-.35,
			0,
			.35,
			.6,
			.8,
			.95
		].map((e) => {
			let t = Math.sqrt(1 - e * e);
			return [
				0,
				-e / t / r,
				t + e * e / t
			];
		});
		case "dome":
		case "onion": {
			let e = [[
				0,
				0,
				1
			]];
			for (let [t, n] of [
				[.35, 8],
				[.65, 12],
				[.85, 16],
				[.96, 20]
			]) for (let a = 0; a < n; a++) {
				let o = t * Math.cos(2 * Math.PI * a / n), s = t * Math.sin(2 * Math.PI * a / n), c = Math.sqrt(1 - t * t);
				e.push([
					-o / c / i,
					-s / c / r,
					c + (o * o + s * s) / c
				]);
			}
			return e;
		}
		default: return [];
	}
}
var s = (e, t, n) => e[0] * t + e[1] * n + e[2];
function c(e, t) {
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = e[(r + 1) % e.length], o = t(i[0], i[1]), s = t(a[0], a[1]);
		if (o <= 0 && n.push(i), o < 0 && s > 0 || o > 0 && s < 0) {
			let e = o / (o - s);
			n.push([i[0] + e * (a[0] - i[0]), i[1] + e * (a[1] - i[1])]);
		}
	}
	return n;
}
function l(a, l, u, d, f = {
	positions: [],
	kinds: [],
	uvs: []
}, p) {
	if (a.length < 4 || u <= 0 || !e(d)) return f;
	let m = p ?? i(a), h = o(t(d) ?? d, m.L, m.W);
	if (!h.length || m.W < .5) return f;
	let g = (e, t) => {
		let n = e - m.cx, r = t - m.cy;
		return [n * m.ux + r * m.uy, -n * m.uy + r * m.ux];
	}, _ = (e, t) => [m.cx + e * m.ux - t * m.uy, m.cy + e * m.uy + t * m.ux], v = (e, t) => {
		let n = Infinity;
		for (let r of h) n = Math.min(n, s(r, e, t));
		return Math.max(0, Math.min(1, n));
	}, y = a.slice(0, -1).map(([e, t]) => g(e, t)), b = [];
	try {
		b = n.triangulateShape(y.map(([e, t]) => new r(e, t)), []);
	} catch {
		b = [];
	}
	let x = (e, t, n, r, i, a) => {
		let [o, s] = _(e, t);
		f.positions.push(o, s, n), f.kinds.push(r), f.uvs.push(i, a);
	};
	for (let e of b) {
		let t = e.map((e) => y[e]);
		for (let e = 0; e < h.length; e++) {
			let n = t;
			for (let t = 0; t < h.length && n.length >= 3; t++) {
				if (t === e) continue;
				let r = h[e], i = h[t];
				n = c(n, (e, t) => s(r, e, t) - s(i, e, t) - 1e-9);
			}
			if (n.length < 3) continue;
			let r = (t, n) => l + u * Math.max(0, Math.min(1, s(h[e], t, n))), [i, a] = h[e], o = Math.hypot(i, a), d = (e, t) => o < 1e-9 ? [e, t] : [(-a * e + i * t) / o, -(i * e + a * t) / o * Math.hypot(1, u * o)];
			for (let e = 1; e < n.length - 1; e++) for (let [t, i] of [
				n[0],
				n[e],
				n[e + 1]
			]) x(t, i, r(t, i), 0, ...d(t, i));
		}
	}
	for (let e = 0; e < y.length; e++) {
		let [t, n] = y[e], [r, i] = y[(e + 1) % y.length], a = [0, 1];
		for (let e = 0; e < h.length; e++) {
			let o = s(h[e], t, n), c = s(h[e], r, i);
			o > 0 != c > 0 && a.push(o / (o - c));
			for (let l = e + 1; l < h.length; l++) {
				let e = o - s(h[l], t, n), u = c - s(h[l], r, i);
				e > 0 != u > 0 && a.push(e / (e - u));
			}
		}
		a.sort((e, t) => e - t);
		let o = Math.hypot(r - t, i - n);
		for (let e = 0; e < a.length - 1; e++) {
			let s = a[e], c = a[e + 1];
			if (c - s < 1e-6) continue;
			let d = t + s * (r - t), f = n + s * (i - n), p = t + c * (r - t), m = n + c * (i - n), h = u * v(d, f), g = u * v(p, m);
			if (!(h < .02 && g < .02)) for (let [e, t, n, r] of [
				[
					d,
					f,
					0,
					s
				],
				[
					p,
					m,
					0,
					c
				],
				[
					p,
					m,
					g,
					c
				],
				[
					d,
					f,
					0,
					s
				],
				[
					p,
					m,
					g,
					c
				],
				[
					d,
					f,
					h,
					s
				]
			]) x(e, t, l + n, 1, r * o, l + n);
		}
	}
	return f;
}
function u(e, t, a = {
	positions: [],
	kinds: [],
	uvs: []
}) {
	if (e.length < 4) return a;
	let o = i(e), s = e.slice(0, -1), c = [];
	try {
		c = n.triangulateShape(s.map(([e, t]) => new r(e, t)), []);
	} catch {
		c = [];
	}
	for (let e of c) for (let n of e) {
		let [e, r] = s[n], i = e - o.cx, c = r - o.cy;
		a.positions.push(e, r, t + .05), a.kinds.push(0), a.uvs.push(i * o.ux + c * o.uy, -i * o.uy + c * o.ux);
	}
	return a;
}
export { u as n, i as r, l as t };
