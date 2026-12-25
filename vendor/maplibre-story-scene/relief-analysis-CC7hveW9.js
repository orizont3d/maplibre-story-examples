import { Br as e, Hr as t, Rr as n, zr as r } from "./fx-BVC9kUCe.js";
var i = (e, t, n) => e * 256 + t + n / 256 - 32768;
function a(e, t, n) {
	let r = Math.PI - 2 * Math.PI * (t + .5) / 2 ** e;
	return 40075016.686 * Math.cos(Math.atan(Math.sinh(r))) / (2 ** e * n);
}
var o = [
	1,
	2,
	4,
	8,
	16
], s = [
	[1, 0],
	[1, 1],
	[0, 1],
	[-1, 1],
	[-1, 0],
	[-1, -1],
	[0, -1],
	[1, -1]
];
function c(e, t, n, r) {
	let i = new Float32Array(t * n), a = new Float32Array(t * n), o = (r, i) => e[Math.min(n - 1, Math.max(0, i)) * t + Math.min(t - 1, Math.max(0, r))];
	for (let e = 0; e < n; e++) for (let n = 0; n < t; n++) {
		let s = o(n - 1, e - 1), c = o(n, e - 1), l = o(n + 1, e - 1), u = o(n - 1, e), d = o(n + 1, e), f = o(n - 1, e + 1), p = o(n, e + 1), m = o(n + 1, e + 1), h = (l + 2 * d + m - (s + 2 * u + f)) / (8 * r), g = (f + 2 * p + m - (s + 2 * c + l)) / (8 * r), _ = e * t + n;
		i[_] = Math.atan(Math.hypot(h, g)) * 180 / Math.PI, a[_] = h === 0 && g === 0 ? -1 : (Math.atan2(-h, g) * 180 / Math.PI + 360) % 360;
	}
	return {
		slope: i,
		aspect: a
	};
}
var l = (e) => [
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16)), u = t.map(([e, t]) => [e, ...l(t)]), d = n.map(l), f = l(r);
function p(e, t) {
	let n = new Uint8ClampedArray(e.length * 4);
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = t === "slope" ? (u.find(([e]) => i < e) ?? u[u.length - 1]).slice(1) : i < 0 ? f : d[Math.round(i / 45) % 8];
		n.set([
			a[0],
			a[1],
			a[2],
			255
		], r * 4);
	}
	return n;
}
var m = 9, h = [
	228,
	222,
	208
], g = [
	44,
	123,
	182
], _ = [
	200,
	64,
	44
], v = [
	255,
	255,
	255
];
function y(e, t, n) {
	let r = Math.max(-1, Math.min(1, e / (t * t) * 400)), i = r >= 0 ? S(v, g, r) : S(v, _, -r), a = 1 - .65 * Math.min(1, n / 45);
	return i.map((e) => Math.round(e * a));
}
var b = [
	224,
	214,
	184
], x = (e, t, n, r, i) => e[Math.min(n - 1, Math.max(0, i)) * t + Math.min(t - 1, Math.max(0, r))], S = (e, t, n) => e.map((e, r) => Math.round(e + (t[r] - e) * Math.min(1, Math.max(0, n)))), C = (e) => e >= 14 ? 10 : e >= 13 ? 20 : e >= 12 ? 50 : e >= 10 ? 100 : 200, w = () => Object.fromEntries([
	9,
	10,
	12,
	13,
	14
].map((e) => [e, [C(e), C(e) * 5]]));
function T(t, n, r, i, a, u, g = [0, 0]) {
	let _ = new Uint8ClampedArray(r * i * 4), v = (e, t, n = 255) => _.set([
		t[0],
		t[1],
		t[2],
		n
	], e * 4);
	if (t === "slope" || t === "aspect") return p(c(n, r, i, a)[t], t);
	if (t === "aspect-slope") {
		let { slope: e, aspect: t } = c(n, r, i, a);
		for (let n = 0; n < e.length; n++) v(n, t[n] < 0 ? f : S(f, d[Math.round(t[n] / 45) % 8], e[n] / 30));
		return _;
	}
	if (t === "contours") {
		let e = C(u);
		for (let t = 0; t < i; t++) for (let a = 0; a < r; a++) {
			let o = Math.floor(x(n, r, i, a, t) / e), s = Math.floor(x(n, r, i, a + 1, t) / e), c = Math.floor(x(n, r, i, a, t + 1) / e);
			if (o === s && o === c) continue;
			let l = Math.max(o, s, c) % 5 == 0;
			v(t * r + a, l ? [
				92,
				64,
				40
			] : [
				140,
				104,
				72
			], l ? 235 : 170);
		}
		return _;
	}
	if (t === "tri") {
		for (let e = 0; e < i; e++) for (let t = 0; t < r; t++) {
			let a = x(n, r, i, t, e), o = 0;
			for (let s = -1; s <= 1; s++) for (let c = -1; c <= 1; c++) o += Math.abs(x(n, r, i, t + c, e + s) - a);
			let s = o / 8;
			v(e * r + t, S([
				255,
				247,
				236
			], [
				127,
				0,
				0
			], s / 25), Math.round(60 + 195 * Math.min(1, s / 25)));
		}
		return _;
	}
	if (t === "tpi") {
		let e = Math.max(2, Math.round(150 / a));
		for (let t = 0; t < i; t++) for (let a = 0; a < r; a++) {
			let o = 0, s = 0;
			for (let c = -e; c <= e; c += Math.max(1, e >> 2)) for (let l = -e; l <= e; l += Math.max(1, e >> 2)) (l || c) && (o += x(n, r, i, a + l, t + c), s++);
			let c = x(n, r, i, a, t) - o / s;
			v(t * r + a, c >= 0 ? S([
				245,
				245,
				245
			], [
				166,
				97,
				26
			], c / 30) : S([
				245,
				245,
				245
			], [
				1,
				102,
				144
			], -c / 30));
		}
		return _;
	}
	if (t === "tanaka") {
		let e = C(u), { aspect: t } = c(n, r, i, a);
		for (let a = 0; a < i; a++) for (let o = 0; o < r; o++) {
			let s = a * r + o, c = x(n, r, i, o, a), l = Math.floor(c / e), u = Math.round(90 + 110 * Math.min(1, Math.max(0, l * e / 1500)));
			if (v(s, [
				u,
				u,
				u + 6
			]), l !== Math.floor(x(n, r, i, o + 1, a) / e) || l !== Math.floor(x(n, r, i, o, a + 1) / e)) {
				let e = t[s] < 0 ? 0 : Math.cos((t[s] - 315) * Math.PI / 180);
				v(s, e >= 0 ? S([
					u,
					u,
					u
				], [
					255,
					255,
					255
				], .4 + .6 * e) : S([
					u,
					u,
					u
				], [
					20,
					20,
					30
				], .4 - .6 * e));
			}
		}
		return _;
	}
	if (t === "svf") {
		let e = o, t = s;
		for (let o = 0; o < i; o++) for (let s = 0; s < r; s++) {
			let c = x(n, r, i, s, o), l = 0;
			for (let [u, d] of t) {
				let t = 0;
				for (let l of e) {
					let e = s + u * l, f = o + d * l;
					if (e < 0 || f < 0 || e >= r || f >= i) break;
					t = Math.max(t, Math.atan2(n[f * r + e] - c, l * a * Math.hypot(u, d)));
				}
				l += 1 - Math.sin(t);
			}
			let u = Math.round(255 * Math.min(1, Math.max(0, (l / 8 - .6) / .4)));
			v(o * r + s, [
				u,
				u,
				u
			]);
		}
		return _;
	}
	if (t === "hachures") {
		let { slope: e, aspect: t } = c(n, r, i, a);
		for (let n = 3; n < i; n += 6) for (let a = 3; a < r; a += 6) {
			let o = n * r + a;
			if (e[o] < 3 || t[o] < 0) continue;
			let s = Math.min(6, 1.5 + e[o] / 6), c = t[o] * Math.PI / 180, l = Math.min(255, 90 + e[o] * 5), u = Math.sin(c), d = -Math.cos(c);
			for (let e = -s / 2; e <= s / 2; e += .5) {
				let t = Math.round(a + u * e), o = Math.round(n + d * e);
				t >= 0 && o >= 0 && t < r && o < i && v(o * r + t, [
					70,
					50,
					30
				], l);
			}
		}
		return _;
	}
	if (t === "swiss") {
		let { slope: e, aspect: t } = c(n, r, i, a), o = 45 * Math.PI / 180;
		for (let a = 0; a < i; a++) for (let s = 0; s < r; s++) {
			let c = a * r + s, l = e[c] * Math.PI / 180, u = t[c] < 0 ? 0 : t[c] * Math.PI / 180, d = Math.max(0, Math.cos(l) * Math.sin(o) + Math.sin(l) * Math.cos(o) * Math.cos(u - 315 * Math.PI / 180)), f = Math.min(1, Math.max(0, x(n, r, i, s, a) / 1800)), p = S([
				184,
				200,
				208
			], [
				240,
				230,
				200
			], f), m = 1 - (.35 + .35 * f) * (1 - d / Math.sin(o + 1e-6));
			v(c, p.map((e) => Math.round(Math.min(255, e * Math.max(.35, m)))));
		}
		return _;
	}
	if (t === "rock") {
		let { slope: e } = c(n, r, i, a);
		for (let t = 0; t < e.length; t++) {
			let n = Math.min(1, Math.max(0, (e[t] - 28) / 14));
			n > 0 && v(t, b, Math.round(235 * n * n * (3 - 2 * n)));
		}
		return _;
	}
	if (t === "geomorphons") {
		let t = [
			[1, 0],
			[1, 1],
			[0, 1],
			[-1, 1],
			[-1, 0],
			[-1, -1],
			[0, -1],
			[1, -1]
		], o = Math.tan(Math.PI / 180), s = e.map((e) => l(e.color)), c = (t) => e.findIndex((e) => e.id === t);
		for (let e = 0; e < i; e++) for (let l = 0; l < r; l++) {
			let u = x(n, r, i, l, e), d = 0, f = 0;
			for (let [s, c] of t) {
				let t = -Infinity, p = Infinity;
				for (let o = 1; o <= 10; o++) {
					let d = l + s * o, f = e + c * o;
					if (d < 0 || f < 0 || d >= r || f >= i) break;
					let m = (n[f * r + d] - u) / (o * a * Math.hypot(s, c));
					t = Math.max(t, m), p = Math.min(p, m);
				}
				t !== -Infinity && (t > o && -p <= t ? d++ : p < -o && f++);
			}
			let p = d === 0 && f === 0 ? "flat" : d === 0 && f >= 6 ? "peak" : d <= 1 && f >= 5 ? "ridge" : d === 0 ? "shoulder" : f === 0 && d >= 6 ? "pit" : f <= 1 && d >= 5 ? "valley" : f === 0 ? "footslope" : f >= d + 3 ? "spur" : d >= f + 3 ? "hollow" : "slope";
			v(e * r + l, s[c(p)]);
		}
		return _;
	}
	if (t === "hexes") {
		let e = m, t = Math.sqrt(3), o = (e, t) => {
			let o = Math.round(e - g[0]), s = Math.round(t - g[1]), c = (x(n, r, i, o + 2, s) - x(n, r, i, o - 2, s)) / (4 * a), l = (x(n, r, i, o, s + 2) - x(n, r, i, o, s - 2)) / (4 * a), u = [
				-c,
				l,
				1
			], d = Math.hypot(u[0], u[1], u[2]);
			return Math.max(.25, Math.min(1, (u[0] * -.5 + u[1] * .5 + u[2] * .707) / d / .85));
		}, s = /* @__PURE__ */ new Map();
		for (let n = 0; n < i; n++) for (let i = 0; i < r; i++) {
			let a = i + g[0], c = n + g[1], l = (t / 3 * a - c / 3) / e, u = 2 / 3 * c / e, d = Math.round(l), f = Math.round(u), p = Math.round(-l - u), m = Math.abs(d - l), _ = Math.abs(f - u), y = Math.abs(p + l + u);
			m > _ && m > y ? d = -f - p : _ > y && (f = -d - p);
			let b = e * t * (d + f / 2), x = e * 1.5 * f, S = `${d},${f}`, C = s.get(S);
			C === void 0 && (C = o(b, x), s.set(S, C));
			let w = (Math.max(Math.abs(l - d), Math.abs(u - f), Math.abs(-l - u - (-d - f))) > .45 ? .78 : 1) * C;
			v(n * r + i, h.map((e) => Math.round(e * w)));
		}
		return _;
	}
	if (t === "cs") {
		let { slope: e } = c(n, r, i, a);
		for (let t = 0; t < i; t++) for (let o = 0; o < r; o++) {
			let s = t * r + o;
			v(s, y(x(n, r, i, o + 1, t) + x(n, r, i, o - 1, t) + x(n, r, i, o, t + 1) + x(n, r, i, o, t - 1) - 4 * x(n, r, i, o, t), a, e[s]));
		}
		return _;
	}
	for (let e = 0; e < i; e++) for (let t = 0; t < r; t++) {
		let o = (x(n, r, i, t + 1, e) + x(n, r, i, t - 1, e) + x(n, r, i, t, e + 1) + x(n, r, i, t, e - 1) - 4 * x(n, r, i, t, e)) / (a * a), s = Math.round(128 - Math.max(-1, Math.min(1, o * 400)) * 127);
		v(e * r + t, [
			s,
			s,
			s
		]);
	}
	return _;
}
export { a as i, T as n, i as r, w as t };
