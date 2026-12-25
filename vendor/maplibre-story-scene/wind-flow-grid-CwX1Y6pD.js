import { c as e, i as t, l as n, n as r } from "./wind-flow-aXV8KyGN.js";
import { a as i, o as a, s as o } from "./wind-grid-C4VfqK3t.js";
var s = {
	flowers: {
		fill: "#CC79A7",
		line: "#A84A7F",
		reach: 25,
		carry: 125
	},
	wood: {
		fill: "#009E73",
		line: "#007A59",
		reach: 250,
		carry: 750
	},
	waste: {
		fill: "#D55E00",
		line: "#B84E00",
		reach: 450,
		carry: 1800
	},
	smog: {
		fill: "#B7A999",
		line: "#75695C",
		reach: 250,
		carry: 750
	}
}, c = {
	light: {
		ink: "#2A2D33",
		halo: "#FFFDF6",
		paper: "#F3EEE4"
	},
	dark: {
		ink: "#F1EFE9",
		halo: "#0C0E12",
		paper: "#040E14"
	}
}, l = {
	ink: "#161616",
	paper: "#F6F1E7"
};
function u(e) {
	let t = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e || "").trim());
	if (!t) return null;
	let n = t[1].length === 3 ? t[1].split("").map((e) => e + e).join("") : t[1];
	return [
		parseInt(n.slice(0, 2), 16) / 255,
		parseInt(n.slice(2, 4), 16) / 255,
		parseInt(n.slice(4, 6), 16) / 255
	];
}
function d(e, t) {
	if (e.color && u(e.color)) return e.color;
	let n = s[e.family] ?? s.smog;
	return t === "dark" ? n.fill : n.line;
}
function f(e, t, n = 0, r = 1) {
	let i = s[e.family] ?? s.smog, a = (e, t) => typeof e == "number" && Number.isFinite(e) && e > 0 ? e : t;
	return {
		color: d(e, t),
		ambient: e.ambient === !0,
		strength: Math.min(1, Math.max(0, (typeof e.strength == "number" && Number.isFinite(e.strength) ? e.strength : 1) * r)),
		reach: a(e.reach, i.reach),
		carry: a(e.carry, n > 0 ? n : i.carry)
	};
}
var p = 512, m = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, h = (e, t) => 1 - m(.5 * t, t, e), g = (e, t) => t > 0 ? 1 - m(0, t, e) : 0;
function _(e, t, n, r, i, a) {
	let o = i - n, s = a - r, c = o * o + s * s, l = c > 0 ? Math.min(1, Math.max(0, ((e - n) * o + (t - r) * s) / c)) : 0;
	return Math.hypot(e - n - l * o, t - r - l * s);
}
function v(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!(n.strength > 0) || !u(n.color)) continue;
		let e = `${n.color.toLowerCase()}|${n.reach}|${n.carry}`;
		if (!t.has(e)) {
			if (t.size >= 4) continue;
			t.set(e, []);
		}
		t.get(e).push(n);
	}
	let n = [];
	for (let e of t.values()) {
		let { color: t, reach: r, carry: i } = e[0], a = Infinity, o = Infinity, s = -Infinity, c = -Infinity, l = 0, d = (e) => {
			e[0] < a && (a = e[0]), e[0] > s && (s = e[0]), e[1] < o && (o = e[1]), e[1] > c && (c = e[1]);
		};
		for (let t of e) t.ambient && (l = Math.max(l, t.strength)), t.points.forEach(d), t.lines.forEach((e) => e.forEach(d)), t.polygons.forEach((e) => e.forEach((e) => e.forEach(d)));
		let f = {
			rgb: u(t),
			color: t,
			carry: i,
			reach: r,
			ambient: l,
			x0: 0,
			y0: 0,
			cell: 1,
			cols: 0,
			rows: 0,
			data: /* @__PURE__ */ new Float32Array()
		};
		if (Number.isFinite(a)) {
			a -= r, o -= r, s += r, c += r;
			let t = Math.max(r / 2.5, (s - a) / p, (c - o) / p), n = Math.max(2, Math.ceil((s - a) / t) + 1), i = Math.max(2, Math.ceil((c - o) / t) + 1), l = new Float32Array(n * i), u = (e, t, r) => {
				let i = t * n + e;
				r > l[i] && (l[i] = r);
			}, d = (e, s, c, l, d) => {
				let f = r + t * .5, p = Math.max(0, Math.floor((Math.min(e, c) - f - a) / t)), m = Math.min(n - 1, Math.ceil((Math.max(e, c) + f - a) / t)), g = Math.max(0, Math.floor((Math.min(s, l) - f - o) / t)), v = Math.min(i - 1, Math.ceil((Math.max(s, l) + f - o) / t));
				for (let n = g; n <= v; n++) for (let i = p; i <= m; i++) {
					let f = Math.max(0, _(a + i * t, o + n * t, e, s, c, l) - t * .5);
					f < r && u(i, n, d * h(f, r));
				}
			};
			for (let r of e) {
				for (let e of r.points) d(e[0], e[1], e[0], e[1], r.strength);
				for (let e of r.lines) for (let t = 0; t + 1 < e.length; t++) d(e[t][0], e[t][1], e[t + 1][0], e[t + 1][1], r.strength);
				for (let e of r.polygons) {
					for (let t of e) for (let e = 0; e < t.length; e++) {
						let n = t[e], i = t[(e + 1) % t.length];
						d(n[0], n[1], i[0], i[1], r.strength);
					}
					let s = Infinity, c = -Infinity;
					for (let t of e[0] ?? []) t[1] < s && (s = t[1]), t[1] > c && (c = t[1]);
					let l = [];
					for (let d = Math.max(0, Math.ceil((s - o) / t)); d <= Math.min(i - 1, Math.floor((c - o) / t)); d++) {
						let i = o + d * t;
						l.length = 0;
						for (let t of e) for (let e = 0; e < t.length; e++) {
							let n = t[e], r = t[(e + 1) % t.length];
							n[1] <= i != r[1] <= i && l.push(n[0] + (i - n[1]) / (r[1] - n[1]) * (r[0] - n[0]));
						}
						l.sort((e, t) => e - t);
						for (let e = 0; e + 1 < l.length; e += 2) for (let i = Math.max(0, Math.ceil((l[e] - a) / t)); i <= Math.min(n - 1, Math.floor((l[e + 1] - a) / t)); i++) u(i, d, r.strength);
					}
				}
			}
			f.x0 = a, f.y0 = o, f.cell = t, f.cols = n, f.rows = i, f.data = l;
		} else if (!(l > 0)) continue;
		n.push(f);
	}
	return n.length ? {
		groups: n,
		minReach: Math.min(...n.map((e) => e.reach)),
		maxCarry: Math.max(...n.map((e) => e.carry))
	} : null;
}
function y(e, t, n, r = !0) {
	let i = r ? e.ambient : 0;
	if (!e.cols) return i;
	let a = (t - e.x0) / e.cell, o = (n - e.y0) / e.cell;
	if (a < 0 || o < 0 || a > e.cols - 1 || o > e.rows - 1) return i;
	let s = Math.min(e.cols - 2, Math.floor(a)), c = Math.min(e.rows - 2, Math.floor(o)), l = a - s, u = o - c, d = c * e.cols + s, f = e.data, p = (f[d] * (1 - l) + f[d + 1] * l) * (1 - u) + (f[d + e.cols] * (1 - l) + f[d + e.cols + 1] * l) * u;
	return p > i ? p : i;
}
var b = {
	width: .85,
	gain: 1.5,
	gap: 1.5,
	from: .02,
	full: .5
};
function x(e, t, n, r = {
	ink: 1,
	color: 0,
	width: 0,
	shift: 0
}) {
	let i = b, a = Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : 0, o = (e) => n * (1 + e) + i.gap;
	if (e === "beside") {
		let e = a > i.from;
		return r.ink = 1, r.color = e ? Math.min(1, a * i.gain) : 0, r.width = e ? i.width : 0, r.shift = e ? o(i.width) : 0, r;
	}
	let s = m(0, i.full, a);
	return r.ink = 1 - s, r.color = s, r.width = s > 0 ? i.width + (1 - i.width) * s : 0, r.shift = s > 0 ? o(r.width) * (1 - s) : 0, r;
}
var S = Math.PI / 180, C = (e) => e.height / 2 / Math.tan(e.fov / 2);
function w(e, t) {
	let n = e.pitch * S, r = C(e), i = t * Math.sin(n) + r * Math.cos(n);
	return i > 1e-9 ? r * Math.cos(n) / i : Infinity;
}
function T(e, t) {
	let n = e.pitch * S, r = C(e);
	return Math.sin(n) < 1e-6 ? 0 : r * Math.cos(n) * (1 / t - 1) / Math.sin(n);
}
function E(e, t, n, r) {
	let i = t - e.cx, a = n - e.cy, o = e.pitch * S, s = C(e), c = w(e, a);
	if (!(c > 0) || c > 5.0005) return !1;
	let l = c * i, u = -s * Math.sin(o) + c * (-a * Math.cos(o) + s * Math.sin(o)), d = e.bearing * S, f = Math.cos(d), p = Math.sin(d);
	return r[0] = e.ox + (l * f + u * p) * e.mpp, r[1] = e.oy + (-l * p + u * f) * e.mpp, !0;
}
function D(e, t, n, r) {
	let i = e.bearing * S, a = Math.cos(i), o = Math.sin(i), s = (t - e.ox) / e.mpp, c = (n - e.oy) / e.mpp, l = s * a - c * o, u = s * o + c * a, d = e.pitch * S, f = C(e), p = u * Math.sin(d) + f;
	return p <= 1e-9 ? 0 : (r[0] = e.cx + f * l / p, r[1] = e.cy - f * u * Math.cos(d) / p, p / f);
}
function O(e) {
	let t = Math.sin(e.pitch * S) < 1e-6 ? 0 : Math.max(0, e.cy + T(e, 5));
	return [Math.min(t, e.height), e.height];
}
var k = Math.PI / 180, A = Math.LN2 / 2, j = .25, M = .06, N = 64, P = 40, F = [
	1,
	1.25,
	1.6,
	2.1
], I = [
	12,
	9,
	6,
	4
], L = [
	1,
	.6,
	.35,
	.2
], R = (e) => e < 0 ? 0 : e > 1 ? 1 : e, z = (e, t, n) => {
	let r = R((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function B(e, t, n, r) {
	let i = (Math.imul(e | 0, 2654435761) ^ Math.imul(t | 0, 2246822507) ^ Math.imul((n | 0) + 2135587861, 3266489909) ^ Math.imul((r | 0) + 374761393, 668265263)) >>> 0;
	return i = Math.imul(i ^ i >>> 15, 739982445), i = Math.imul(i ^ i >>> 12, 695872825), ((i ^ i >>> 15) >>> 0) / 4294967296;
}
function ee(e, t) {
	let n = Math.round(t / e.dt);
	if (!(n >= 2) || e.n < 2) return e;
	let r = Math.floor(n / 2), i = e.n, a = new Float64Array(i), o = new Float64Array(i), s = new Float64Array(i + 1), c = new Float64Array(i + 1);
	for (let t = 0; t < i; t++) {
		let n = 0, l = 0, u = 0;
		for (let a = -r; a <= r; a++) {
			let r = t + a;
			if (e.loop) r = (r % i + i) % i;
			else if (r < 0 || r >= i) continue;
			n += e.u[r], l += e.v[r], u++;
		}
		a[t] = n / u, o[t] = l / u, s[t + 1] = s[t] + a[t] * e.dt, c[t + 1] = c[t] + o[t] * e.dt;
	}
	return {
		...e,
		u: a,
		v: o,
		cumX: s,
		cumY: c
	};
}
function V(t, i, a, o = {}) {
	let s = n(t), d = Math.min(3, Math.max(0, Math.round(o.level ?? 0))), f = e({
		...s,
		travel: 1
	}, i);
	s.mode === "season" && (f = ee(f, s.smooth));
	let p = c[s.backdrop], m = u(s.color) ?? u(o.ink ?? "") ?? u(s.style === "manga" ? l.ink : p.ink), h = Math.max(1, Math.floor(Math.min(r, Math.max(1, s.maxParticles)) * L[d]));
	return {
		look: s,
		replay: f,
		dominant: a,
		level: d,
		segments: I[d],
		cap: h,
		tint: o.tint ?? null,
		ink: m,
		halo: u(s.haloColor) ?? u(p.halo),
		box: s.coverage === "box" ? {
			x: o.box?.[0] ?? 0,
			y: o.box?.[1] ?? 0,
			half: Math.max(100, s.radius)
		} : null
	};
}
function H(e, t) {
	let n = O(t), r = Math.max(1, t.width * (n[1] - n[0]));
	return Math.max(Math.max(8, e.look.spacing) * F[e.level], Math.sqrt(r / (e.cap * .7)));
}
function U(e) {
	return {
		n: e,
		x: new Float32Array(e),
		y: new Float32Array(e),
		hw: new Float32Array(e),
		a: new Float32Array(e),
		dx: 1,
		dy: 0,
		r: 0,
		g: 0,
		b: 0,
		tint: 0,
		tr: 0,
		tg: 0,
		tb: 0,
		side: 0,
		sideAlpha: 0,
		sideShift: 0,
		inkShare: 1,
		dot: 0,
		dotAlpha: 0,
		dashes: 0,
		sx: 0,
		sy: 0,
		scale: 1,
		level: 0,
		extra: !1
	};
}
var W = /* @__PURE__ */ new Float64Array(2), G = /* @__PURE__ */ new Float64Array(2);
function K(e, n, r, i = H(e, n)) {
	let a = e.look, o = Math.max(.2, a.life), s = e.box ? a.travel / te(e) : a.speed / i;
	t(e.replay, r, W);
	let c = /* @__PURE__ */ new Float64Array(65), l = /* @__PURE__ */ new Float64Array(65), u = /* @__PURE__ */ new Float64Array(65);
	for (let n = 1; n <= N; n++) t(e.replay, r - n * o / N, G), c[n] = (G[0] - W[0]) * s, l[n] = (G[1] - W[1]) * s, u[n] = u[n - 1] + Math.hypot(c[n] - c[n - 1], l[n] - l[n - 1]);
	let d = Math.max(.01, Math.min(o, a.trail)), f = q(u, d / o * N) / s / d, p = a.mode === "still" ? 1 : 1 - z(.3 * a.calmKmh, Math.max(1e-6, a.calmKmh), f);
	return {
		t: r,
		spacing: i,
		k: s,
		Dx: W[0] * s,
		Dy: W[1] * s,
		px: c,
		py: l,
		len: u,
		life: o,
		calm: p,
		kmh: f,
		walks: /* @__PURE__ */ new Map()
	};
}
var q = (e, t) => {
	let n = Math.min(63, Math.max(0, Math.floor(t))), r = Math.min(1, Math.max(0, t - n));
	return e[n] * (1 - r) + e[n + 1] * r;
}, te = (e) => Math.max(1e3 / Math.sqrt(Math.max(.01, e.look.density) * L[e.level]), 2 * Math.max(100, e.look.radius) / Math.sqrt(e.cap)), ne = (e, t, n) => t * e.mpp * n ** 1.5 / Math.sqrt(Math.cos(e.pitch * k));
function re(e, t, n) {
	let r = O(t);
	if (r[1] - r[0] < 1) return [];
	if (e.box) return [{
		L: 0,
		cell: te(e),
		row0: r[0],
		row1: r[1]
	}];
	let i = Math.sin(t.pitch * k) < 1e-6, a = Math.min(5, w(t, r[0] - t.cy)), o = w(t, r[1] + n - t.cy), s = Math.log(ne(t, n, o)) / A, c = Math.log(ne(t, n, a)) / A, l = [], u = n * t.mpp / Math.sqrt(Math.cos(t.pitch * k));
	for (let e = Math.floor(s); e <= Math.floor(c) + 1; e++) {
		let s = Math.exp(e * A);
		if (i) {
			l.push({
				L: e,
				cell: s,
				row0: r[0],
				row1: r[1]
			});
			continue;
		}
		let c = Math.max(o, (s * Math.exp(-.25 * A) / u) ** (2 / 3)), d = Math.min(a, (s * Math.exp(A) / u) ** (2 / 3));
		d > c && l.push({
			L: e,
			cell: s,
			row0: Math.max(r[0], t.cy + T(t, d) - n),
			row1: Math.min(r[1] + n, t.cy + T(t, c) + n)
		});
	}
	return l;
}
var J = /* @__PURE__ */ new Float64Array(2), Y = /* @__PURE__ */ new Float64Array(2);
function ie(e, t, n, r, i, a, o, s, c) {
	let l = n;
	for (let u of re(e, t, n)) {
		let d = [Infinity, Infinity], f = [-Infinity, -Infinity], p = !0;
		for (let [e, n] of [
			[-l, u.row0],
			[t.width + l, u.row0],
			[t.width + l, u.row1],
			[-l, u.row1]
		]) {
			if (!E(t, e, n, J)) {
				p = !1;
				break;
			}
			let a = J[0] / u.cell - r, o = J[1] / u.cell - i;
			d = [Math.min(d[0], a), Math.min(d[1], o)], f = [Math.max(f[0], a), Math.max(f[1], o)];
		}
		if (!p) continue;
		let m = Math.floor(d[0]) - 1, h = Math.ceil(f[0]) + 1, g = Math.floor(d[1]) - 1, _ = Math.ceil(f[1]) + 1;
		if (!((h - m + 1) * (_ - g + 1) > 4e5)) for (let d = g; d <= _; d++) for (let f = m; f <= h; f++) {
			s(f, d, u.L, J);
			let p = (f + J[0] + r) * u.cell, m = (d + J[1] + i) * u.cell, h = D(t, p, m, Y);
			if (!(h > 0) || h > 5 || Y[0] < -l || Y[0] > t.width + l || Y[1] < -l || Y[1] > t.height + l) continue;
			let g = 1;
			if (e.box) {
				let t = Math.min(e.box.half - Math.abs(p - e.box.x), e.box.half - Math.abs(m - e.box.y)) / (e.box.half * .12);
				if (t <= 0) continue;
				g = Math.min(1, t);
			} else {
				let e = Math.log(ne(t, n, h)) / A - u.L;
				if (e < -.25 || e >= 1) continue;
				let r = e < 0 ? (e + j) / j : e > .75 ? (1 - e) / j : 1;
				g = Math.min(1, Math.exp(-2 * Math.max(0, e) * A)) * r;
			}
			let _ = B(f, d, u.L * 16 + a, o), v = e.box ? g : R((g * 1.06 - _) / M);
			if (!(v <= .01) && !c(f, d, u, p, m, h, v)) return;
		}
	}
}
function ae(e, t, n, r) {
	let i = t * 8 + r, a = e.walks.get(i);
	if (a) return a;
	let o = Math.min(e.len[N], n.carry / t), s = o <= 1e-9 ? 0 : Math.min(P, Math.max(1, Math.ceil(o / (.6 * n.reach / t))));
	a = {
		n: s + 1,
		x: new Float64Array(s + 1),
		y: new Float64Array(s + 1),
		l: new Float64Array(s + 1),
		fade: new Float64Array(s + 1)
	};
	for (let r = 0, i = 0; r <= s; r++) {
		let c = s ? o * r / s : 0;
		for (; i < 63 && e.len[i + 1] < c;) i++;
		let l = e.len[i + 1] - e.len[i], u = l > 1e-12 ? i + Math.min(1, Math.max(0, (c - e.len[i]) / l)) : i;
		a.x[r] = q(e.px, u) * t, a.y[r] = q(e.py, u) * t, a.l[r] = c * t, a.fade[r] = g(c * t, n.carry);
	}
	return e.walks.set(i, a), a;
}
function oe(e, t, n, r, i, a, o, s = !0) {
	o.tint = 0, o.tr = o.tg = o.tb = 0;
	let c = e.tint;
	if (!c) return;
	let l = 0, u = 0;
	for (let d = 0; d < c.groups.length; d++) {
		let f = c.groups[d], p = 0, m = f.carry + f.reach;
		if (!f.cols || r < f.x0 - m || i < f.y0 - m || r > f.x0 + f.cols * f.cell + m || i > f.y0 + f.rows * f.cell + m) p = s ? f.ambient : 0;
		else if (e.look.mode === "still") p = y(f, r, i, s);
		else {
			let e = ae(t, n, f, d), o = q(t.len, Math.min(N, a / t.life * N)) * n + 1e-9;
			for (let t = 0; t < e.n && e.l[t] <= o; t++) {
				let n = y(f, r + e.x[t], i + e.y[t], s) * e.fade[t];
				n > p && (p = n);
			}
		}
		e.look.mode === "still" && (p *= .3 + .7 * z(0, Math.max(.01, e.look.accumulate), t.t)), p *= R(e.look.tintStrength), !(p <= 0) && (l += p, p > u && (u = p), o.tr += f.rgb[0] * p, o.tg += f.rgb[1] * p, o.tb += f.rgb[2] * p);
	}
	l > 0 && (o.tr /= l, o.tg /= l, o.tb /= l, o.tint = R(u));
}
var se = {
	ink: 1,
	color: 0,
	width: 0,
	shift: 0
};
function ce(e, t, n) {
	let [r, i, a] = e.ink, o = t.tint;
	if (t.side = 0, t.sideAlpha = 0, t.sideShift = 0, t.inkShare = 1, e.look.style === "manga") {
		t.r = r, t.g = i, t.b = a;
		let s = x(e.look.tintMode, o, n, se);
		t.side = s.width, t.sideAlpha = s.color, t.sideShift = s.shift, t.inkShare = s.ink;
	} else t.r = r + (t.tr - r) * o, t.g = i + (t.tg - i) * o, t.b = a + (t.tb - a) * o;
}
function le(e, t, n) {
	if (e !== "manga") return 1 - .75 * t;
	let r = Math.min(.9, Math.max(.05, n));
	return t < r ? .25 + .75 * Math.sqrt(t / r) : Math.max(0, (1 - t) / (1 - r)) ** .8;
}
function ue(e, t, n, r, i) {
	let a = e.look, o = e.segments, s = i && i.n === o + 1 ? i : U(o + 1);
	if (!e.replay.n || !e.replay.loop && (n < 0 || n > e.replay.duration)) return 0;
	let c = a.style === "manga", l = a.mode === "still", u = Math.max(.5, a.width) / 2, d = R(a.opacity), f = e.dominant ? (e.dominant.fromDeg + 180) * k : Math.PI / 2, p = 0, m = (i, m, h) => {
		let g = i.life, _ = Math.max(.01, Math.min(g, a.trail)), v = i.len[1] > 1e-9 ? [-i.px[1] / i.len[1], -i.py[1] / i.len[1]] : [Math.sin(f), Math.cos(f)];
		ie(e, t, i.spacing, i.Dx, i.Dy, 0, m, (e, t, r, i) => {
			let a = B(e, t, r * 16 + 1, m) * g, o = Math.floor((n + a) / g);
			i[0] = B(e, t, r * 16 + 2 + o * 64, m), i[1] = B(e, t, r * 16 + 3 + o * 64, m);
		}, (f, y, b, x, S, C, w) => {
			let T = b.L, E = b.cell, O = t.mpp * C;
			if (c && !h && a.bundles > 0) {
				let e = B(Math.floor(f / 3), Math.floor(y / 3), T * 16 + 7, m);
				if (w *= R(1 - a.bundles + a.bundles * (.1 + 1.9 * e * e) * 1.4), w <= .01) return !0;
			}
			let k = B(f, y, T * 16 + 1, m) * g, A = Math.floor((n + k) / g), j = n + k - A * g, M = j / g, P = z(0, .15, M) * (1 - z(.75, 1, M)) * w;
			if (P <= .01) return !0;
			let F = x, I = S;
			if (l && a.stillDrift > 0) {
				let e = 2 * Math.PI * (n / 9 + B(f, y, T * 16 + 4, m)), t = a.stillDrift * O;
				F += Math.cos(e) * t, I += Math.sin(e * .7) * t;
			}
			if (oe(e, i, E, F, I, j, s, !h), h && (s.tint < .03 || (P *= s.tint, P <= .01))) return !0;
			let L = B(f, y, T * 16 + 5 + A * 64, m), ee = B(f, y, T * 16 + 6 + A * 64, m), V = c ? R(a.variation) : 0, H = 1 + V * (ee - .5), U = Math.min(g, _ * (1 + V * 1.2 * (L - .5))), W = Math.min(U, j), G = q(i.len, W / g * N) * E / O < a.minLength;
			s.dx = v[0], s.dy = v[1], s.dashes = 0, s.dot = 0, s.dotAlpha = 0;
			let K = d * (1 - (1 - R(a.calmOpacity)) * i.calm);
			for (let e = 0; e <= o; e++) {
				let t = e / o;
				if (G) {
					let n = t * a.minLength * O;
					s.x[e] = F - v[0] * n, s.y[e] = I - v[1] * n;
				} else {
					let n = t * W / g * N;
					s.x[e] = F + q(i.px, n) * E, s.y[e] = I + q(i.py, n) * E;
				}
				c ? (s.hw[e] = u * H * le("manga", t, a.taper) * Math.sqrt(P), s.a[e] = K * Math.min(1, 2 * P)) : (s.hw[e] = u * le("comet", t, 0), s.a[e] = K * P * (1 - t) ** 1.6);
			}
			if (ce(e, s, u * H), h && c && (s.r = s.tr, s.g = s.tg, s.b = s.tb, s.side = 0, s.sideAlpha = 0, s.sideShift = 0, s.inkShare = 1), c) {
				if (G) {
					if (L < .3) {
						for (let e = 0; e <= o; e++) s.a[e] = 0;
						s.dot = u * .9 * Math.sqrt(P), s.dotAlpha = K * Math.min(1, 2 * P);
					} else s.dashes = 2;
				}
			} else {
				if (s.tint > 0) for (let e = 0; e <= o; e++) s.hw[e] *= 1 + .25 * s.tint, s.a[e] = Math.min(1, s.a[e] * (1 + .3 * s.tint));
				a.headDot > 0 && (s.dot = u * a.headDot * (1 + .25 * s.tint), s.dotAlpha = Math.min(1, K * P * (1 + .3 * s.tint)));
			}
			return D(t, F, I, Y), s.sx = Y[0], s.sy = Y[1], s.scale = C, s.level = T, s.extra = h, r(s), ++p < e.cap;
		});
	}, h = K(e, t, n);
	return m(h, a.seed | 0, !1), e.tint && !e.box && a.tintDensity > 1 && e.level < 2 && p < e.cap && m(K(e, t, n, h.spacing / Math.min(4, a.tintDensity)), (a.seed | 0) + 7919, !0), p;
}
var de = 2.6;
function fe(e, t, n, r) {
	let i = Math.max(3, e.segments), a = r && r.n === i + 1 ? r : U(i + 1);
	if (!e.dominant) return 0;
	let o = e.look, s = (e.dominant.fromDeg + 180) * k, c = Math.sin(s), l = Math.cos(s), u = H(e, t) * de, d = Math.max(.5, o.width) / 2, f = R(o.opacity), p = 0;
	return ie(e, t, u, 0, 0, 8, o.seed | 0, (e, t, n, r) => {
		r[0] = .5, r[1] = .5;
	}, (r, s, m, h, g, _, v) => {
		let b = t.mpp * _, x = u * .5 * b, S = Math.min(x * .4, d * 9 * b), C = h + c * x / 2, w = g + l * x / 2, T = C - c * S, E = w - l * S, O = h - c * x / 2, k = g - l * x / 2;
		a.dx = c, a.dy = l, a.dashes = 0, a.dot = 0, a.dotAlpha = 0;
		for (let e = 0; e <= i; e++) a.a[e] = f * v, e === 0 ? (a.x[e] = C, a.y[e] = w, a.hw[e] = 0) : e === 1 ? (a.x[e] = T, a.y[e] = E, a.hw[e] = d * 3.5) : e === 2 ? (a.x[e] = T, a.y[e] = E, a.hw[e] = d) : (a.x[e] = O, a.y[e] = k, a.hw[e] = d);
		if (a.tint = 0, a.tr = a.tg = a.tb = 0, e.tint) {
			let t = 0, n = 0;
			for (let r of e.tint.groups) {
				let e = y(r, h, g) * R(o.tintStrength);
				e > 0 && (t += e, e > n && (n = e), a.tr += r.rgb[0] * e, a.tg += r.rgb[1] * e, a.tb += r.rgb[2] * e);
			}
			t > 0 && (a.tr /= t, a.tg /= t, a.tb /= t, a.tint = R(n));
		}
		return ce(e, a, d), D(t, h, g, Y), a.sx = Y[0], a.sy = Y[1], a.scale = _, a.level = m.L, a.extra = !1, n(a), ++p < e.cap;
	}), p;
}
var pe = 40, me = .06, X = (e) => e < 0 ? 0 : e > 1 ? 1 : e, he = (e, t, n) => {
	let r = X((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function ge(e, t) {
	let n = t.frames.length;
	if (!n) return null;
	if (e.gridHour >= 0) {
		let r = i(t.frames, e.gridHour);
		return r < 0 ? null : {
			hold: r,
			rate: 0,
			last: n - 1,
			loop: !1
		};
	}
	return n < 2 ? {
		hold: 0,
		rate: 0,
		last: 0,
		loop: !1
	} : {
		hold: -1,
		rate: (n - 1) / Math.max(.1, e.gridSeconds),
		last: n - 1,
		loop: e.loop !== !1
	};
}
function _e(e, t) {
	if (e.hold >= 0) return e.hold;
	let n = t * e.rate;
	return e.loop ? (n % e.last + e.last) % e.last : Math.min(e.last, Math.max(0, n));
}
var ve = (e, t) => Math.round(_e(e, t)), ye = /* @__PURE__ */ new Float64Array(2), be = /* @__PURE__ */ new Float64Array(2);
function xe(e, t, n, r, i, a, s) {
	if (!o(e, _e(t, n), r, i, s)) return !1;
	if (a > 0) {
		let e = he(.75 * a, a, Math.hypot(s[0], s[1]));
		s[0] *= e, s[1] *= e;
	}
	return !0;
}
var Se = () => ({
	n: 0,
	x: /* @__PURE__ */ new Float64Array(26),
	y: /* @__PURE__ */ new Float64Array(26),
	t: /* @__PURE__ */ new Float64Array(26),
	l: /* @__PURE__ */ new Float64Array(26)
});
function Ce(e, t, n, r, i, a, o, s, c, l) {
	let u = c / 24, d = Math.max(0, s - o), f = Math.min(24, Math.max(1, Math.ceil(d / u - 1e-9)));
	if (l.x[0] = i, l.y[0] = a, l.t[0] = o, l.l[0] = 0, l.n = 1, !xe(e, t, o, i, a, r, ye)) return !1;
	for (let c = 0; c < f; c++) {
		let d = o + c * u, f = Math.min(u, s - d);
		if (f <= 1e-9) break;
		if (!xe(e, t, d, i, a, r, ye) || !xe(e, t, d + f / 2, i + ye[0] * n * f / 2, a + ye[1] * n * f / 2, r, be)) return !1;
		let p = i + be[0] * n * f, m = a + be[1] * n * f, h = l.n;
		l.x[h] = p, l.y[h] = m, l.t[h] = d + f, l.l[h] = l.l[h - 1] + Math.hypot(p - i, m - a), l.n = h + 1, i = p, a = m;
	}
	return !0;
}
var we = /* @__PURE__ */ new Float64Array(3);
function Te(e, t, n) {
	let r = e.n - 1, i = r;
	for (; i > 0 && e.t[i - 1] > t;) i--;
	if (i === 0 || t >= e.t[r]) {
		let i = t >= e.t[r] ? r : 0;
		n[0] = e.x[i], n[1] = e.y[i], n[2] = e.l[i];
		return;
	}
	let a = e.t[i] - e.t[i - 1], o = a > 1e-12 ? (t - e.t[i - 1]) / a : 0;
	n[0] = e.x[i - 1] + (e.x[i] - e.x[i - 1]) * o, n[1] = e.y[i - 1] + (e.y[i] - e.y[i - 1]) * o, n[2] = e.l[i - 1] + (e.l[i] - e.l[i - 1]) * o;
}
function Ee(e, t, n) {
	let r = e.n - 1, i = e.l[r] - t, a = r;
	for (; a > 0 && e.l[a - 1] > i;) a--;
	if (a === 0) {
		n[0] = e.x[0], n[1] = e.y[0];
		return;
	}
	let o = e.l[a] - e.l[a - 1], s = o > 1e-12 ? X((i - e.l[a - 1]) / o) : 1;
	n[0] = e.x[a - 1] + (e.x[a] - e.x[a - 1]) * s, n[1] = e.y[a - 1] + (e.y[a] - e.y[a - 1]) * s;
}
function De(e, t, n, r) {
	n.tint = 0, n.tr = n.tg = n.tb = 0;
	let i = e.tint;
	if (!i) return;
	let a = t.n - 1, o = t.x[a], s = t.y[a], c = t.l[a], l = 0, u = 0;
	for (let a of i.groups) {
		let i = 0, d = a.carry + a.reach;
		if (!a.cols || o < a.x0 - d || s < a.y0 - d || o > a.x0 + a.cols * a.cell + d || s > a.y0 + a.rows * a.cell + d) i = r ? a.ambient : 0;
		else {
			let e = Math.min(c, a.carry), n = e <= 1e-9 ? 0 : Math.min(pe, Math.max(1, Math.ceil(e / (.6 * a.reach))));
			for (let o = 0; o <= n; o++) {
				let s = n ? e * o / n : 0;
				Ee(t, s, we);
				let c = y(a, we[0], we[1], r) * g(s, a.carry);
				c > i && (i = c);
			}
		}
		i *= X(e.look.tintStrength), !(i <= 0) && (l += i, i > u && (u = i), n.tr += a.rgb[0] * i, n.tg += a.rgb[1] * i, n.tb += a.rgb[2] * i);
	}
	l > 0 && (n.tr /= l, n.tg /= l, n.tb /= l, n.tint = X(u));
}
function Oe(e, t, n, r, i) {
	let a = C(e), o = i - n;
	return {
		...e,
		width: r - t,
		height: o,
		cx: e.cx - t,
		cy: e.cy - n,
		fov: 2 * Math.atan(o / 2 / a)
	};
}
var ke = (e, t) => t.hold >= 0 ? e.frames[t.hold]?.maxKmh ?? 0 : e.maxKmh, Ae = /* @__PURE__ */ new Float64Array(2);
function je(e, t, n, r, i) {
	let a = Math.max(.2, e.look.life), o = n.bearing * Math.PI / 180, s = Math.cos(o), c = Math.sin(o), l = 0, u = 0, d = 0, f = 0, p = i.hold >= 0 ? i.hold : 0, m = i.hold >= 0 ? i.hold : t.frames.length - 1;
	for (let e = p; e <= m; e++) for (let n = 0; n < 4; n++) {
		let r = t.ranges[e * 4 + (n & 1)], i = t.ranges[e * 4 + 2 + (n >> 1)], a = r * s - i * c, o = r * c + i * s;
		l = Math.max(l, a), u = Math.max(u, -a), d = Math.max(d, o), f = Math.max(f, -o);
	}
	let h = Math.min(5, w(n, O(n)[0] - n.cy)), g = Math.max(.05, Math.cos(n.pitch * Math.PI / 180)), _ = (e.box ? e.look.travel / n.mpp : e.look.speed) * 1.15 * Math.sqrt(Math.max(1, h) / g) * a, v = Math.max(n.width, n.height), y = (e) => r + Math.min(v, e * _), b = -y(l), x = n.width + y(u), S = -y(f), C = n.height + y(d), T = Infinity, E = -Infinity, k = Infinity, A = -Infinity, j = !0;
	for (let e of [t.xs[0], t.xs[t.cols - 1]]) for (let r of [t.ys[0], t.ys[t.rows - 1]]) {
		let t = D(n, e, r, Ae);
		!(t > 0) || t > 5 ? j = !1 : (T = Math.min(T, Ae[0]), E = Math.max(E, Ae[0]), k = Math.min(k, Ae[1]), A = Math.max(A, Ae[1]));
	}
	return j && (b = Math.max(b, T - r), x = Math.min(x, E + r), S = Math.max(S, k - r), C = Math.min(C, A + r)), x - b > 1 && C - S > 1 ? [
		b,
		S,
		x,
		C
	] : null;
}
var Z = /* @__PURE__ */ new Float64Array(2), Q = /* @__PURE__ */ new Float64Array(2), Me = /* @__PURE__ */ new Float64Array(3), $ = Se();
function Ne(e, t, n, r, i, s) {
	let c = e.look, l = e.segments, u = s && s.n === l + 1 ? s : U(l + 1), d = ge(c, t);
	if (!d || t.cols < 2 || t.rows < 2) return 0;
	let f = c.style === "manga", p = Math.max(.2, c.life), m = Math.max(.01, Math.min(p, c.trail)), h = Math.max(.5, c.width) / 2, g = X(c.opacity), _ = Math.max(0, c.calmKmh), v = Math.max(1, me * Math.min(t.xs[t.cols - 1] - t.xs[0], t.ys[0] - t.ys[t.rows - 1])), y = (t.frames[Math.min(t.frames.length - 1, Math.max(0, ve(d, r)))]?.meta)?.stats?.meanVectorFrom, b = typeof y == "number" && Number.isFinite(y) ? (y + 180) * Math.PI / 180 : Math.PI / 2, x = 0, S = ke(t, d), C = t.xs[0], w = t.xs[t.cols - 1], T = t.ys[t.rows - 1], E = t.ys[0], O = (s, y, O) => {
		let k = je(e, t, n, s, d);
		k && ie(e, Oe(n, k[0], k[1], k[2], k[3]), s, 0, 0, 0, y, (e, t, n, i) => {
			let a = B(e, t, n * 16 + 1, y) * p, o = Math.floor((r + a) / p);
			i[0] = B(e, t, n * 16 + 2 + o * 64, y), i[1] = B(e, t, n * 16 + 3 + o * 64, y);
		}, (k, A, j, M, N, P, F) => {
			if (M < C || M > w || N < T || N > E) return !0;
			let I = j.L;
			if (f && !O && c.bundles > 0) {
				let e = B(Math.floor(k / 3), Math.floor(A / 3), I * 16 + 7, y);
				if (F *= X(1 - c.bundles + c.bundles * (.1 + 1.9 * e * e) * 1.4), F <= .01) return !0;
			}
			let L = B(k, A, I * 16 + 1, y) * p, R = Math.floor((r + L) / p), z = r + L - R * p, ee = z / p, V = he(0, .15, ee) * (1 - he(.75, 1, ee)) * F;
			if (V <= .01) return !0;
			let H = e.box ? c.travel : c.speed / s * j.cell;
			D(n, M, N, Z);
			let U = s + 1.3 * z * S * H / (n.mpp * Math.max(.2, P));
			if (Z[0] < -U || Z[0] > n.width + U || Z[1] < -U || Z[1] > n.height + U || !Ce(t, d, H, _, M, N, r - z, r, p, $)) return !0;
			let W = $.n - 1, G = $.x[W], K = $.y[W], q = D(n, G, K, Z);
			if (!(q > 0) || Z[0] < -s || Z[0] > n.width + s || Z[1] < -s || Z[1] > n.height + s || (V *= X(a(t, G, K) / v), V <= .01)) return !0;
			let te = n.mpp * q;
			if (De(e, $, u, !O), O && (u.tint < .03 || (V *= u.tint, V <= .01))) return !0;
			let ne = B(k, A, I * 16 + 5 + R * 64, y), re = B(k, A, I * 16 + 6 + R * 64, y), J = f ? X(c.variation) : 0, Y = 1 + J * (re - .5), ie = Math.min(p, m * (1 + J * 1.2 * (ne - .5))), ae = Math.min(ie, z);
			Te($, r - ae, Me);
			let oe = ($.l[W] - Me[2]) / te;
			if (!o(t, _e(d, r), G, K, Q)) return !0;
			let se = Math.hypot(Q[0], Q[1]), ue = _ > 0 ? 1 - he(.3 * _, _, se) : 0, de = oe < c.minLength, fe = se >= Math.max(1e-6, _);
			u.dx = fe ? Q[0] / se : Math.sin(b), u.dy = fe ? Q[1] / se : Math.cos(b), u.dashes = 0, u.dot = 0, u.dotAlpha = 0;
			let pe = g * (1 - (1 - X(c.calmOpacity)) * ue);
			for (let e = 0; e <= l; e++) {
				let t = e / l;
				if (de) {
					let n = t * c.minLength * te;
					u.x[e] = G - u.dx * n, u.y[e] = K - u.dy * n;
				} else Te($, r - t * ae, Me), u.x[e] = Me[0], u.y[e] = Me[1];
				f ? (u.hw[e] = h * Y * le("manga", t, c.taper) * Math.sqrt(V), u.a[e] = pe * Math.min(1, 2 * V)) : (u.hw[e] = h * le("comet", t, 0), u.a[e] = pe * V * (1 - t) ** 1.6);
			}
			if (ce(e, u, h * Y), !f && c.ramp?.length) {
				let e = Le(c.ramp, se / Math.max(1, c.rampMaxKmh ?? 108));
				u.r = e[0] + (u.tr - e[0]) * u.tint, u.g = e[1] + (u.tg - e[1]) * u.tint, u.b = e[2] + (u.tb - e[2]) * u.tint;
			}
			if (O && f && (u.r = u.tr, u.g = u.tg, u.b = u.tb, u.side = 0, u.sideAlpha = 0, u.sideShift = 0, u.inkShare = 1), f) {
				if (de) {
					if (ne < .3) {
						for (let e = 0; e <= l; e++) u.a[e] = 0;
						u.dot = h * .9 * Math.sqrt(V), u.dotAlpha = pe * Math.min(1, 2 * V);
					} else u.dashes = 2;
				}
			} else {
				if (u.tint > 0) for (let e = 0; e <= l; e++) u.hw[e] *= 1 + .25 * u.tint, u.a[e] = Math.min(1, u.a[e] * (1 + .3 * u.tint));
				c.headDot > 0 && (u.dot = h * c.headDot * (1 + .25 * u.tint), u.dotAlpha = Math.min(1, pe * V * (1 + .3 * u.tint)));
			}
			return u.sx = Z[0], u.sy = Z[1], u.scale = q, u.level = I, u.extra = O, i(u), ++x < e.cap;
		});
	}, k = H(e, n);
	return O(k, c.seed | 0, !1), e.tint && !e.box && c.tintDensity > 1 && e.level < 2 && x < e.cap && O(k / Math.min(4, c.tintDensity), (c.seed | 0) + 7919, !0), x;
}
function Pe(e, t, n, r, i, s) {
	let c = Math.max(3, e.segments), l = s && s.n === c + 1 ? s : U(c + 1), u = ge(e.look, t);
	if (!u) return 0;
	let d = e.look, f = _e(u, r), p = Math.max(0, d.calmKmh), m = H(e, n) * de, h = Math.max(.5, d.width) / 2, g = X(d.opacity), _ = Math.max(1, me * Math.min(t.xs[t.cols - 1] - t.xs[0], t.ys[0] - t.ys[t.rows - 1])), v = 0;
	return ie(e, n, m, 0, 0, 8, d.seed | 0, (e, t, n, r) => {
		r[0] = .5, r[1] = .5;
	}, (r, s, u, b, x, S, C) => {
		if (!o(t, f, b, x, Q)) return !0;
		let w = Math.hypot(Q[0], Q[1]);
		if (w < Math.max(1e-6, p)) return !0;
		let T = C * X(a(t, b, x) / _);
		if (T <= .01) return !0;
		let E = Q[0] / w, O = Q[1] / w, k = n.mpp * S, A = m * .5 * k, j = Math.min(A * .4, h * 9 * k), M = b + E * A / 2, N = x + O * A / 2, P = M - E * j, F = N - O * j, I = b - E * A / 2, L = x - O * A / 2;
		l.dx = E, l.dy = O, l.dashes = 0, l.dot = 0, l.dotAlpha = 0;
		for (let e = 0; e <= c; e++) l.a[e] = g * T, e === 0 ? (l.x[e] = M, l.y[e] = N, l.hw[e] = 0) : e === 1 ? (l.x[e] = P, l.y[e] = F, l.hw[e] = h * 3.5) : e === 2 ? (l.x[e] = P, l.y[e] = F, l.hw[e] = h) : (l.x[e] = I, l.y[e] = L, l.hw[e] = h);
		if (l.tint = 0, l.tr = l.tg = l.tb = 0, e.tint) {
			let t = 0, n = 0;
			for (let r of e.tint.groups) {
				let e = y(r, b, x) * X(d.tintStrength);
				e > 0 && (t += e, e > n && (n = e), l.tr += r.rgb[0] * e, l.tg += r.rgb[1] * e, l.tb += r.rgb[2] * e);
			}
			t > 0 && (l.tr /= t, l.tg /= t, l.tb /= t, l.tint = X(n));
		}
		return ce(e, l, h), D(n, b, x, Z), l.sx = Z[0], l.sy = Z[1], l.scale = S, l.level = u.L, l.extra = !1, i(l), ++v < e.cap;
	}), v;
}
function Fe(e) {
	return {
		set: e.set ?? "",
		day: e.day,
		frames: e.frames.length,
		model: e.model,
		resolutionKm: typeof e.resolutionKm == "number" ? e.resolutionKm : void 0,
		attribution: e.attribution,
		license: e.license,
		tier: e.tier,
		source: e.source,
		extracted: e.extracted,
		synthetic: e.synthetic === !0
	};
}
function Ie(e) {
	let t = new URLSearchParams(e), n = (t.get("windgrid") ?? "").replace(/[^a-z0-9-]/gi, "");
	if (!n) return null;
	let r = t.get("windgridHour");
	if (r === "play") return {
		grid: n,
		gridHour: -1
	};
	let i = r == null || r === "" ? NaN : Number(r);
	return Number.isInteger(i) && i >= 0 && i <= 23 ? {
		grid: n,
		gridHour: i
	} : { grid: n };
}
function Le(e, t) {
	let n = Math.min(1, Math.max(0, t)), r = (e) => [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), i = 0;
	for (; i < e.length - 2 && n > e[i + 1][0];) i++;
	let [a, o] = e[i], [s, c] = e[Math.min(e.length - 1, i + 1)], l = s > a ? Math.min(1, Math.max(0, (n - a) / (s - a))) : 0, u = r(o), d = r(c);
	return [
		u[0] + (d[0] - u[0]) * l,
		u[1] + (d[1] - u[1]) * l,
		u[2] + (d[2] - u[2]) * l
	];
}
export { fe as a, V as c, Fe as i, v as l, Ne as n, U as o, Ie as r, ue as s, Pe as t, f as u };
