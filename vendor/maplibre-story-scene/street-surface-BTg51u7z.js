var e = {
	enabled: !1,
	fromZoom: 19,
	range: 320,
	kerbHeight: .14,
	slab: .5,
	gloss: 1,
	wear: 1,
	walkWidth: 1.75,
	asphalt: "#6a6d70",
	footway: "#9c968c",
	kerb: "#a09c94",
	paint: "#ebe7dc",
	roundabouts: [],
	profiles: [],
	lanes: ""
}, t = {
	centre: 1,
	lanes: 2,
	edges: 4,
	solid: 8
}, n = {
	on: 3,
	off: 6
}, r = {
	window: 30,
	turnDeg: 9,
	junction: 15
};
function i(e, t = [], n = r) {
	let i = e.length;
	if (i < 2) return [];
	let a = [0], o = [];
	for (let t = 1; t < i; t++) {
		let n = e[t][0] - e[t - 1][0], r = e[t][1] - e[t - 1][1];
		a.push(a[t - 1] + Math.hypot(n, r)), o.push(Math.atan2(r, n));
	}
	let s = Array(i).fill(0);
	for (let e = 1; e < i - 1; e++) {
		if (a[e] - a[e - 1] < 1e-6 || a[e + 1] - a[e] < 1e-6) continue;
		let t = o[e] - o[e - 1];
		for (; t > Math.PI;) t -= 2 * Math.PI;
		for (; t < -Math.PI;) t += 2 * Math.PI;
		s[e] = Math.abs(t) * 180 / Math.PI;
	}
	let c = n.window / 2, l = [];
	for (let e = 0; e < i - 1; e++) {
		let r = (a[e] + a[e + 1]) / 2, o = 0, u = !1;
		for (let l = 0; l < i; l++) {
			let i = Math.abs(a[l] - r);
			i < c && (o += s[l]), t[l] && Math.min(Math.abs(a[l] - a[e]), Math.abs(a[l] - a[e + 1]), i) <= n.junction && (u = !0);
		}
		l.push(u || o > n.turnDeg);
	}
	return l;
}
function a(e, t, n, r, i = Math.min(e, 2.5), a = .5) {
	if (t <= 0) return {
		hw: e,
		left: 0,
		right: 0
	};
	let o = Math.max(Math.min(e, Math.min(n, r) - t), Math.min(i, e)), s = (n) => {
		let r = Math.min(n, e + t) - o;
		return r >= a ? r : 0;
	};
	return {
		hw: o,
		left: s(n),
		right: s(r)
	};
}
var o = class {
	cells = /* @__PURE__ */ new Map();
	edges = [];
	cell;
	constructor(e, t = 8) {
		this.cell = t;
		for (let n of e) for (let e = 1; e < n.length; e++) {
			let [r, i] = n[e - 1], [a, o] = n[e], s = this.edges.length / 4;
			this.edges.push(r, i, a, o);
			let c = Math.floor(Math.min(r, a) / t), l = Math.floor(Math.max(r, a) / t), u = Math.floor(Math.min(i, o) / t), d = Math.floor(Math.max(i, o) / t);
			for (let e = c; e <= l; e++) for (let t = u; t <= d; t++) {
				let n = `${e}:${t}`, r = this.cells.get(n);
				r ? r.push(s) : this.cells.set(n, [s]);
			}
		}
	}
	get size() {
		return this.edges.length / 4;
	}
	ray(e, t, n, r, i) {
		let a = this.cell, o = Math.floor(Math.min(e, e + n * i) / a), s = Math.floor(Math.max(e, e + n * i) / a), c = Math.floor(Math.min(t, t + r * i) / a), l = Math.floor(Math.max(t, t + r * i) / a), u = Infinity, d = this.edges;
		for (let a = o; a <= s; a++) for (let o = c; o <= l; o++) for (let s of this.cells.get(`${a}:${o}`) ?? []) {
			let a = d[s * 4], o = d[s * 4 + 1], c = d[s * 4 + 2] - a, l = d[s * 4 + 3] - o, f = n * l - r * c;
			if (Math.abs(f) < 1e-12) continue;
			let p = ((a - e) * l - (o - t) * c) / f, m = ((a - e) * r - (o - t) * n) / f;
			p >= 0 && p <= i && m >= 0 && m <= 1 && p < u && (u = p);
		}
		return u;
	}
}, s = class {
	cells = /* @__PURE__ */ new Map();
	rings = [];
	cell;
	constructor(e, t = 25) {
		this.cell = t;
		for (let n of e) {
			if (n.length < 3) continue;
			let e = this.rings.length;
			this.rings.push(n);
			let r = n.map((e) => e[0]), i = n.map((e) => e[1]);
			for (let n = Math.floor(Math.min(...r) / t); n <= Math.floor(Math.max(...r) / t); n++) for (let r = Math.floor(Math.min(...i) / t); r <= Math.floor(Math.max(...i) / t); r++) {
				let t = `${n}:${r}`, i = this.cells.get(t);
				i ? i.push(e) : this.cells.set(t, [e]);
			}
		}
	}
	get size() {
		return this.rings.length;
	}
	has(e, t) {
		for (let n of this.cells.get(`${Math.floor(e / this.cell)}:${Math.floor(t / this.cell)}`) ?? []) {
			let r = this.rings[n], i = !1;
			for (let n = 0, a = r.length - 1; n < r.length; a = n++) r[n][1] > t != r[a][1] > t && e < (r[a][0] - r[n][0]) * (t - r[n][1]) / (r[a][1] - r[n][1]) + r[n][0] && (i = !i);
			if (i) return !0;
		}
		return !1;
	}
};
function c(e, t, n, r, i = .1, o = null) {
	let s = e.length, c = [], l = [], u = [], d = t + n + .5;
	for (let i = 0; i < s; i++) {
		let o = e[Math.max(0, i - 1)], f = e[Math.min(s - 1, i + 1)], p = Math.hypot(f[0] - o[0], f[1] - o[1]) || 1, m = -(f[1] - o[1]) / p, h = (f[0] - o[0]) / p, [g, _] = e[i], v = r ? r.ray(g, _, m, h, d) : Infinity, y = r ? r.ray(g, _, -m, -h, d) : Infinity, b = a(t, n, v, y);
		c.push(b.hw), l.push(v), u.push(y);
	}
	let f = (t) => Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]);
	for (let e = 1; e < s; e++) c[e] = Math.min(c[e], c[e - 1] + i * f(e));
	for (let e = s - 2; e >= 0; e--) c[e] = Math.min(c[e], c[e + 1] + i * f(e + 1));
	let p = (e, r) => {
		if (n <= 0) return 0;
		let i = Math.min(e, t + n) - r;
		return i >= .5 ? i : 0;
	}, m = (t, r) => {
		if (!o) return !1;
		let i = e[Math.max(0, t - 1)], a = e[Math.min(s - 1, t + 1)], l = Math.hypot(a[0] - i[0], a[1] - i[1]) || 1, u = r * (c[t] + n / 2);
		return o.has(e[t][0] - (a[1] - i[1]) / l * u, e[t][1] + (a[0] - i[0]) / l * u);
	};
	return {
		hw: c,
		left: l.map((e, t) => m(t, 1) ? 0 : p(e, c[t])),
		right: u.map((e, t) => m(t, -1) ? 0 : p(e, c[t]))
	};
}
function l(e, t = 6) {
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (r > 0) {
			let a = e[r - 1], o = Math.ceil(Math.hypot(i[0] - a[0], i[1] - a[1]) / t);
			for (let e = 1; e < o; e++) n.push([a[0] + (i[0] - a[0]) * e / o, a[1] + (i[1] - a[1]) * e / o]);
		}
		n.push(i);
	}
	return n;
}
var u = 1.2, d = .12;
function f() {
	return {
		pos: [],
		nrm: [],
		road: [],
		line: [],
		dir: []
	};
}
function p(e) {
	return {
		positions: new Float32Array(e.pos),
		normals: new Float32Array(e.nrm),
		road: new Float32Array(e.road),
		line: new Float32Array(e.line),
		dir: new Float32Array(e.dir),
		count: e.pos.length / 3
	};
}
function m(n, r = e.kerbHeight, i = []) {
	let a = f(), o = f(), s = (e, t, n, r, i, a) => {
		for (let o of [
			0,
			1,
			2,
			2,
			1,
			3
		]) {
			let s = t[o];
			e.pos.push(s[0], s[1], s[2]), e.nrm.push(...n), e.road.push(s[3], s[4], s[5]), e.line.push(...o < 2 ? r : i), e.dir.push(...a);
		}
	};
	for (let e of n) {
		let n = e.coords, i = e.width / 2, c = e.footway, l = (t) => e.hw?.[t] ?? i, u = (t, n) => (n > 0 ? e.walkL?.[t] : e.walkR?.[t]) ?? c, f = 0;
		for (let p = 0; p < n.length - 1; p++) {
			let [m, h] = n[p], [g, _] = n[p + 1], v = Math.hypot(g - m, _ - h);
			if (v < .05) continue;
			let y = (g - m) / v, b = (_ - h) / v, x = -b, S = y, C = (e.z?.[p] ?? 0) + d, w = (e.z?.[p + 1] ?? 0) + d, T = i + c, E = (t, n) => {
				let r = t === 0 ? p : p + 1, i = e.z?.[r] ?? 0, a = e.zSide?.[r];
				return !a || T <= 0 ? 0 : ((n >= 0 ? a[0] : a[1]) - i) * Math.min(1, Math.abs(n) / T);
			}, D = (e, t, n) => {
				let r = e === 0 ? m : g, i = e === 0 ? h : _, a = (e === 0 ? C : w) + E(e, t) + n;
				return [
					r + x * t,
					i + S * t,
					a,
					e === 0 ? f : f + v,
					t,
					n
				];
			}, O = [y, b], k = l(p), A = l(p + 1), j = e.off?.[p] ? 0 : e.marks | (e.solid?.[p] ? t.solid : 0), M = (t, n) => [
				2 * t,
				n,
				j,
				e.seed
			], N = Math.max(u(p, 1), u(p, -1)), P = Math.max(u(p + 1, 1), u(p + 1, -1));
			s(a, [
				D(0, -k, 0),
				D(0, k, 0),
				D(1, -A, 0),
				D(1, A, 0)
			], [
				0,
				0,
				1
			], M(k, N), M(A, P), O);
			for (let e of [-1, 1]) {
				let t = u(p, e), n = u(p + 1, e);
				if (t <= 0 && n <= 0) continue;
				let i = e * k, a = e * A, c = e * (k + t), l = e * (A + n), d = M(k, t), f = M(A, n);
				s(o, [
					D(0, i, 0),
					D(0, i, r),
					D(1, a, 0),
					D(1, a, r)
				], [
					-e * x,
					-e * S,
					0
				], d, f, O), s(o, [
					D(0, i, r),
					D(0, c, r),
					D(1, a, r),
					D(1, l, r)
				], [
					0,
					0,
					1
				], d, f, O);
			}
			f += v;
		}
	}
	for (let e of i) {
		let t = e.z + d, n = [
			u,
			0,
			0,
			.5
		];
		for (let r = 0; r < e.ring.length; r++) {
			let i = e.ring[r], o = e.ring[(r + 1) % e.ring.length], s = e.zRing[r] + d, c = e.zRing[(r + 1) % e.ring.length] + d;
			for (let [r, l, u] of [
				[
					e.x,
					e.y,
					t
				],
				[
					i[0],
					i[1],
					s
				],
				[
					o[0],
					o[1],
					c
				]
			]) a.pos.push(r, l, u), a.nrm.push(0, 0, 1), a.road.push(r, l, 0), a.line.push(...n), a.dir.push(1, 0);
		}
	}
	return {
		road: p(a),
		walk: p(o)
	};
}
function h(e, t = 8) {
	let n = /* @__PURE__ */ new Map();
	for (let r = 0; r + 9 <= e.length; r += 9) {
		let i = [
			e[r],
			e[r + 3],
			e[r + 6]
		], a = [
			e[r + 1],
			e[r + 4],
			e[r + 7]
		], o = Math.floor(Math.min(...i) / t), s = Math.floor(Math.max(...i) / t), c = Math.floor(Math.min(...a) / t), l = Math.floor(Math.max(...a) / t);
		for (let e = o; e <= s; e++) for (let t = c; t <= l; t++) {
			let i = `${e},${t}`, a = n.get(i);
			a ? a.push(r) : n.set(i, [r]);
		}
	}
	return {
		cell: t,
		bins: n,
		positions: e
	};
}
function g(e, t, n) {
	let r = e.positions, i = null;
	for (let a of e.bins.get(`${Math.floor(t / e.cell)},${Math.floor(n / e.cell)}`) ?? []) {
		let e = r[a], o = r[a + 1], s = r[a + 3], c = r[a + 4], l = r[a + 6], u = r[a + 7], d = (c - u) * (e - l) + (l - s) * (o - u);
		if (Math.abs(d) < 1e-9) continue;
		let f = ((c - u) * (t - l) + (l - s) * (n - u)) / d, p = ((u - o) * (t - l) + (e - l) * (n - u)) / d, m = 1 - f - p;
		if (f < -1e-6 || p < -1e-6 || m < -1e-6) continue;
		let h = f * r[a + 2] + p * r[a + 5] + m * r[a + 8];
		(i === null || h > i) && (i = h);
	}
	return i;
}
var _ = {
	cap: 30,
	pad: 1,
	rampDeg: 30,
	snap: 2
}, v = (e, t) => `${e[0].toFixed(t)},${e[1].toFixed(t)}`;
function y(e, t, n) {
	let r = Math.sin(n), i = Math.cos(n);
	if (r < 1e-6) return i > 0 ? Infinity : 0;
	let a = (t + e * Math.abs(i)) / r;
	return i >= 0 ? a : Math.min(a, e * r / -i);
}
function b(e) {
	let t = e.map((e, t) => t).sort((t, n) => e[t][0] - e[n][0] || e[t][1] - e[n][1]), n = (t, n, r) => (e[n][0] - e[t][0]) * (e[r][1] - e[t][1]) - (e[n][1] - e[t][1]) * (e[r][0] - e[t][0]), r = [], i = [];
	for (let e of t) {
		for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], e) <= 1e-9;) r.pop();
		r.push(e);
	}
	for (let e = t.length - 1; e >= 0; e--) {
		let r = t[e];
		for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], r) <= 1e-9;) i.pop();
		i.push(r);
	}
	return r.slice(0, -1).concat(i.slice(0, -1));
}
function x(e, t, n) {
	let r = !1;
	for (let i = 0, a = e.length - 1; i < e.length; a = i++) e[i][1] > n != e[a][1] > n && t < (e[a][0] - e[i][0]) * (n - e[i][1]) / (e[a][1] - e[i][1]) + e[i][0] && (r = !r);
	return r;
}
function S(e, t = _) {
	let n = /* @__PURE__ */ new Map();
	e.forEach((e, r) => {
		let i = e.coords;
		i.forEach((e, a) => {
			let o = v(e, t.snap), s = n.get(o) ?? [];
			a > 0 && s.push({
				line: r,
				at: a,
				step: -1
			}), a < i.length - 1 && s.push({
				line: r,
				at: a,
				step: 1
			}), n.set(o, s);
		});
	});
	let r = [];
	for (let i of n.values()) {
		if (i.length < 3) continue;
		let n = i.map((t) => {
			let n = e[t.line], r = n.coords, i = [r[t.at]], a = [n.z?.[t.at] ?? 0], o = [n.hw?.[t.at] ?? n.width / 2];
			for (let e = t.at + t.step; e >= 0 && e < r.length; e += t.step) i.push(r[e]), a.push(n.z?.[e] ?? 0), o.push(n.hw?.[e] ?? n.width / 2);
			let s = [1, 0];
			for (let e = 1; e < i.length; e++) {
				let t = i[e][0] - i[0][0], n = i[e][1] - i[0][1], r = Math.hypot(t, n);
				if (r > .05) {
					s = [t / r, n / r];
					break;
				}
			}
			return {
				path: i,
				zs: a,
				hs: o,
				d: s,
				h: o[0]
			};
		}), a = Math.PI, o = [n[0].path[0]], s = [n[0].zs[0]];
		n.forEach((e, r) => {
			let i = 0;
			n.forEach((t, n) => {
				if (r === n) return;
				let o = Math.acos(Math.max(-1, Math.min(1, e.d[0] * t.d[0] + e.d[1] * t.d[1])));
				a = Math.min(a, o), i = Math.max(i, y(e.h, t.h, o));
			}), i = Math.min(t.cap, i + t.pad);
			let c = i, l = 1, u = e.path[0], d = e.zs[0], f = e.h, p = e.d;
			for (; l < e.path.length; l++) {
				let t = e.path[l], n = Math.hypot(t[0] - u[0], t[1] - u[1]);
				if (!(n < 1e-9)) {
					if (p = [(t[0] - u[0]) / n, (t[1] - u[1]) / n], n >= c) {
						let r = c / n;
						u = [u[0] + (t[0] - u[0]) * r, u[1] + (t[1] - u[1]) * r], d += (e.zs[l] - d) * r, f += (e.hs[l] - f) * r, c = 0;
						break;
					}
					c -= n, u = t, d = e.zs[l], f = e.hs[l];
				}
			}
			let m = -p[1], h = p[0];
			o.push([u[0] + m * f, u[1] + h * f], [u[0] - m * f, u[1] - h * f]), s.push(d, d);
		});
		let c = b(o);
		if (c.length < 3) continue;
		let [l, u] = n[0].path[0];
		r.push({
			x: l,
			y: u,
			z: n[0].zs[0],
			ring: c.map((e) => o[e]),
			zRing: c.map((e) => s[e]),
			ramp: a < t.rampDeg * Math.PI / 180
		});
	}
	return r;
}
var C = class {
	cells = /* @__PURE__ */ new Map();
	cell;
	constructor(e, t = 20) {
		this.cell = t, e.forEach((e, n) => {
			let r = Infinity, i = -Infinity, a = Infinity, o = -Infinity;
			for (let [t, n] of e) r = Math.min(r, t), i = Math.max(i, t), a = Math.min(a, n), o = Math.max(o, n);
			for (let e = Math.floor(r / t); e <= Math.floor(i / t); e++) for (let r = Math.floor(a / t); r <= Math.floor(o / t); r++) {
				let t = `${e}:${r}`, i = this.cells.get(t);
				i ? i.push(n) : this.cells.set(t, [n]);
			}
		});
	}
	near(e, t, n, r) {
		let i = this.cell, a = /* @__PURE__ */ new Set();
		for (let o = Math.floor(Math.min(e, n) / i); o <= Math.floor(Math.max(e, n) / i); o++) for (let e = Math.floor(Math.min(t, r) / i); e <= Math.floor(Math.max(t, r) / i); e++) for (let t of this.cells.get(`${o}:${e}`) ?? []) a.add(t);
		return a;
	}
};
function w(e, t, n = _.snap) {
	let r = /* @__PURE__ */ new Map();
	e.forEach((e, t) => e.coords.forEach((e) => {
		let i = v(e, n), a = r.get(i) ?? /* @__PURE__ */ new Set();
		a.add(t), r.set(i, a);
	}));
	let i = e.map(() => /* @__PURE__ */ new Set());
	for (let e of r.values()) if (e.size > 1) for (let t of e) for (let n of e) i[t].add(n);
	let a = [], o = [];
	for (let e of t) a.push(e.ring), o.push(-1);
	let s = [];
	e.forEach((e, t) => {
		for (let n = 0; n < e.coords.length - 1; n++) s.push({
			line: t,
			a: e.coords[n],
			b: e.coords[n + 1],
			h0: e.hw?.[n] ?? e.width / 2,
			h1: e.hw?.[n + 1] ?? e.width / 2
		});
	});
	let c = e.reduce((e, t) => Math.max(e, ...t.hw ?? [t.width / 2]), 0);
	for (let e of s) {
		let t = e.b[0] - e.a[0], n = e.b[1] - e.a[1], r = Math.hypot(t, n);
		if (r < .05) continue;
		let i = t / r, s = n / r, l = -s, u = i, d = c, f = [e.a[0] - i * d, e.a[1] - s * d], p = [e.b[0] + i * d, e.b[1] + s * d];
		a.push([
			[f[0] + l * (e.h0 + d), f[1] + u * (e.h0 + d)],
			[f[0] - l * (e.h0 + d), f[1] - u * (e.h0 + d)],
			[p[0] - l * (e.h1 + d), p[1] - u * (e.h1 + d)],
			[p[0] + l * (e.h1 + d), p[1] + u * (e.h1 + d)]
		]), o.push(e.line);
	}
	let l = /* @__PURE__ */ new Map();
	{
		let e = t.length;
		for (let t of s) Math.hypot(t.b[0] - t.a[0], t.b[1] - t.a[1]) < .05 || l.set(e++, t);
	}
	let u = new C(a), d = (e, t, n, r) => {
		let i = e.b[0] - e.a[0], a = e.b[1] - e.a[1], o = i * i + a * a, s = ((t - e.a[0]) * i + (n - e.a[1]) * a) / o;
		if (s < 0 || s > 1) return !1;
		let c = Math.sqrt(o);
		return Math.abs(((t - e.a[0]) * -a + (n - e.a[1]) * i) / c) < e.h0 + (e.h1 - e.h0) * s + r;
	};
	return e.map((e, t) => {
		if (!e.marks) return e;
		let n = e.coords, r = n.length, s = (t) => e.hw?.[t] ?? e.width / 2, c = [], f = [], p = [], m = [], h = [], g = [], _ = [], v = [], y = (e, t, n) => (e ?? 0) + ((t ?? 0) - (e ?? 0)) * n, b = (t, i) => {
			let a = Math.min(r - 1, t + 1);
			c.push([n[t][0] + (n[a][0] - n[t][0]) * i, n[t][1] + (n[a][1] - n[t][1]) * i]), e.z && f.push(y(e.z[t], e.z[a], i)), e.zSide && p.push([y(e.zSide[t]?.[0], e.zSide[a]?.[0], i), y(e.zSide[t]?.[1], e.zSide[a]?.[1], i)]), m.push(s(t) + (s(a) - s(t)) * i), e.walkL && h.push(y(e.walkL[t], e.walkL[a], i)), e.walkR && g.push(y(e.walkR[t], e.walkR[a], i));
		}, S = !1;
		for (let c = 0; c < r - 1; c++) {
			let [r, f] = n[c], [p, m] = n[c + 1], h = [...u.near(r, f, p, m)].filter((e) => o[e] !== t && !(o[e] >= 0 && i[t].has(o[e]))), g = [0, 1], y = (s(c) + s(c + 1)) / 2;
			for (let e of h) {
				let t = l.get(e), n = a[e];
				if (t) {
					let e = t.b[0] - t.a[0], r = t.b[1] - t.a[1], i = Math.hypot(e, r), a = e / i, o = -(r / i), s = a;
					n = [
						[t.a[0] + o * (t.h0 + y), t.a[1] + s * (t.h0 + y)],
						[t.a[0] - o * (t.h0 + y), t.a[1] - s * (t.h0 + y)],
						[t.b[0] - o * (t.h1 + y), t.b[1] - s * (t.h1 + y)],
						[t.b[0] + o * (t.h1 + y), t.b[1] + s * (t.h1 + y)]
					];
				}
				for (let e = 0; e < n.length; e++) {
					let [t, i] = n[e], [a, o] = n[(e + 1) % n.length], s = a - t, c = o - i, l = p - r, u = m - f, d = l * c - u * s;
					if (Math.abs(d) < 1e-12) continue;
					let h = ((t - r) * c - (i - f) * s) / d, _ = ((t - r) * u - (i - f) * l) / d;
					h > 1e-6 && h < 1 - 1e-6 && _ >= 0 && _ <= 1 && g.push(h);
				}
			}
			g.sort((e, t) => e - t);
			for (let t = 0; t < g.length - 1; t++) {
				if (g[t + 1] - g[t] < 1e-6) continue;
				b(c, g[t]);
				let n = (g[t] + g[t + 1]) / 2, i = r + (p - r) * n, o = f + (m - f) * n, s = h.some((e) => {
					let t = l.get(e);
					return t ? d(t, i, o, y) : x(a[e], i, o);
				});
				s && (S = !0), v.push(s), _.push(e.solid?.[c] ?? !1);
			}
		}
		return b(r - 1, 0), S ? {
			...e,
			coords: c,
			z: e.z ? f : void 0,
			zSide: e.zSide ? p : void 0,
			hw: m,
			walkL: e.walkL ? h : void 0,
			walkR: e.walkR ? g : void 0,
			solid: e.solid ? _ : void 0,
			off: v
		} : e;
	});
}
function T(e, t, n, r = 48) {
	let i = t.r + t.hw, a = (e) => Math.hypot(e[0] - t.x, e[1] - t.y), o = [];
	for (let t of e) {
		let e = t.coords;
		if (!e.some((e) => a(e) < i + 6)) {
			o.push(t);
			continue;
		}
		let n = e.slice(0, -1).map((t, n) => !(a(t) < i - .3 && a(e[n + 1]) < i - .3)), r = 0;
		for (; r < n.length;) {
			if (!n[r]) {
				r++;
				continue;
			}
			let s = r;
			for (; s < n.length && n[s];) s++;
			let c = (e) => e?.slice(r, s + 1), l = (e) => e?.slice(r, s), u = e.slice(r, s + 1), d = u.map((e) => a(e) < i + 3), f = {
				...t,
				coords: u,
				z: c(t.z),
				zSide: c(t.zSide),
				hw: c(t.hw),
				solid: l(t.solid),
				walkL: (c(t.walkL) ?? u.map(() => t.footway)).map((e, t) => d[t] ? 0 : e),
				walkR: (c(t.walkR) ?? u.map(() => t.footway)).map((e, t) => d[t] ? 0 : e),
				off: u.slice(0, -1).map((e, n) => (l(t.off)?.[n] ?? !1) || a(e) < i + 2 || a(u[n + 1]) < i + 2)
			};
			u.length > 1 && o.push(f), r = s;
		}
	}
	let s = [];
	for (let e = 0; e <= r; e++) {
		let n = 2 * Math.PI * e / r;
		s.push([t.x + Math.cos(n) * t.r, t.y + Math.sin(n) * t.r]);
	}
	let c = s.map(([e, t]) => n(e, t) + .015), l = Math.max(0, t.r - t.hw - .05);
	return o.push({
		coords: s,
		z: c,
		width: 2 * t.hw,
		footway: 0,
		marks: 0,
		seed: .37,
		hw: s.map(() => t.hw),
		walkL: s.map(() => l),
		walkR: s.map(() => 0)
	}), o;
}
export { e as a, i as c, S as d, c as f, T as h, t as i, w as l, h as m, n, d as o, g as p, o as r, m as s, s as t, l as u };
