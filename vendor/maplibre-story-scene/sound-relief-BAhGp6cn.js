import { o as e } from "./noise-volume-C3cuZMv5.js";
import "./sound-legend-0Z3c8YPo.js";
var t = {
	enabled: !1,
	delay: .6,
	seconds: 3,
	height: 500,
	floorDb: 50,
	topDb: 75,
	capDb: 85,
	linesAt: 3.4,
	linesFade: .8,
	opacity: .94,
	blur: 1,
	softBands: 0,
	softLight: 0,
	wave: 9,
	waveLength: 520,
	wavePeriod: 5,
	form: "haze",
	hazeDensity: .55,
	hazeNoise: .5,
	hazeSparkles: .3,
	particleDensity: 9,
	particleSize: 2
};
function n(e) {
	let n = e?.fx?.soundRelief;
	return n && typeof n == "object" && !Array.isArray(n) ? {
		...t,
		...n
	} : { ...t };
}
var r = (e) => Math.min(1, Math.max(0, e)), i = (e) => {
	let t = r(e);
	return t * t * (3 - 2 * t);
};
function a(e, t, n = !1) {
	if (n) return {
		rise: 1,
		lines: +(t.linesAt > 0),
		time: 0
	};
	let a = t.seconds > 0 ? r((e - t.delay) / t.seconds) : +(e >= t.delay);
	return {
		rise: a * a * a * (a * (6 * a - 15) + 10),
		lines: t.linesAt > 0 ? i((e - t.linesAt) / Math.max(.01, t.linesFade)) : 0,
		time: Math.max(0, e)
	};
}
function o(e) {
	let t = e.cols ?? 0, n = e.rows ?? 0;
	if (!t || !n) for (let r = 0; r < e.count; r++) t = Math.max(t, e.i[r] + 1), n = Math.max(n, e.j[r] + 1);
	return {
		cols: t,
		rows: n
	};
}
function s(e, t, n, r) {
	let i = new Float32Array(t * n).fill(40), a = new Float32Array(t * n).fill(-99), o = new Uint8Array(t * n);
	for (let r = 0; r < e.count; r++) {
		let s = e.i[r], c = e.j[r];
		if (s < 0 || c < 0 || s >= t || c >= n) continue;
		let l = c * t + s;
		i[l] = e.road[r], a[l] = Math.max(-99, e.other[r]), o[l] = 1;
	}
	let s = [
		.25,
		.5,
		.25
	], c = new Float32Array(t * n), l = (e) => {
		for (let r = 0; r < n; r++) for (let n = 0; n < t; n++) {
			let i = 0, a = 0;
			for (let o = -1; o <= 1; o++) {
				let c = n + o;
				c < 0 || c >= t || (i += e[r * t + c] * s[o + 1], a += s[o + 1]);
			}
			c[r * t + n] = i / a;
		}
		for (let r = 0; r < n; r++) for (let i = 0; i < t; i++) {
			let a = 0, o = 0;
			for (let e = -1; e <= 1; e++) {
				let l = r + e;
				l < 0 || l >= n || (a += c[l * t + i] * s[e + 1], o += s[e + 1]);
			}
			e[r * t + i] = a / o;
		}
	};
	for (let e = 0; e < Math.max(0, Math.round(r)); e++) {
		l(i), l(a);
		let e = new Uint8Array(o);
		for (let r = 0; r < n; r++) for (let i = 0; i < t; i++) if (o[r * t + i]) for (let a = -1; a <= 1; a++) for (let o = -1; o <= 1; o++) {
			let s = i + o, c = r + a;
			s >= 0 && c >= 0 && s < t && c < n && (e[c * t + s] = 1);
		}
		o = e;
	}
	return {
		road: i,
		other: a,
		held: o
	};
}
function c(e, t, n) {
	let r = [];
	for (let i = 0; i < n - 1; i++) for (let n = 0; n < t - 1; n++) {
		let a = i * t + n, o = a + 1, s = a + t, c = s + 1;
		(e[a] || e[o] || e[s] || e[c]) && r.push(a, o, c, a, c, s);
	}
	return Uint32Array.from(r);
}
var l = [
	{
		scale: .55,
		lift: 0,
		alpha: .6
	},
	{
		scale: 1,
		lift: 0,
		alpha: 1
	},
	{
		scale: 1,
		lift: 7,
		alpha: .4
	}
], u = 15e5, d = .9, f = .15, p = .5, m = (e, t) => Math.max(0, t) * Math.min(3, Math.max(.2, (e - 46) / 10)), h = (e) => () => {
	e = e + 1831565813 | 0;
	let t = Math.imul(e ^ e >>> 15, 1 | e);
	return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
};
function g(t, n, i, a, o, s = u) {
	let c = new Float32Array(n * i), l = 0;
	for (let n = 0; n < c.length; n++) t.held[n] && (c[n] = m(e(t.road[n], t.other[n], 0), o), l += c[n]);
	let d = l > .99 * s ? .99 * s / l : 1, f = new Uint16Array(n * i), p = 0;
	for (let e = 0; e < c.length; e++) {
		if (!(c[e] > 0)) continue;
		let t = c[e] * d, n = Math.min(120, Math.floor(t + h(e * 2654435761)()));
		f[e] = n, p += n;
	}
	let g = {
		count: p,
		x: new Float32Array(p),
		y: new Float32Array(p),
		road: new Float32Array(p),
		other: new Float32Array(p),
		rank: new Float32Array(p),
		seed: new Float32Array(p)
	}, _ = (e, t, a) => {
		let o = Math.min(n - 1, Math.max(0, Math.floor(t))), s = Math.min(i - 1, Math.max(0, Math.floor(a))), c = Math.min(n - 1, o + 1), l = Math.min(i - 1, s + 1), u = r(t - o), d = r(a - s);
		return (e[s * n + o] * (1 - u) + e[s * n + c] * u) * (1 - d) + (e[l * n + o] * (1 - u) + e[l * n + c] * u) * d;
	}, v = 0;
	for (let e = 0; e < f.length; e++) {
		let r = f[e];
		if (!r) continue;
		let o = h(e * 40503 + 977), s = e % n, c = Math.floor(e / n);
		for (let e = 0; e < r; e++, v++) {
			let e = Math.min(n - .5, Math.max(-.5, s + 1.5 * (o() - .5))), r = Math.min(i - .5, Math.max(-.5, c + 1.5 * (o() - .5)));
			g.x[v] = (e + .5) * a, g.y[v] = (r + .5) * a, g.road[v] = _(t.road, e, r), g.other[v] = _(t.other, e, r), g.rank[v] = o(), g.seed[v] = o();
		}
	}
	return g;
}
var _ = null, v = null;
function y(e) {
	e !== _ && (_ = e, e !== null && v?.(e));
}
var b = () => _;
function x(e) {
	v = e;
}
export { t as a, c, y as d, n as f, d as i, g as l, a as m, f as n, o, b as p, p as r, x as s, l as t, s as u };
