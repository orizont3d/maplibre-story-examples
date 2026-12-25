import { a as e } from "./noise-waves-D7E9ndXQ.js";
import { o as t } from "./noise-volume-C3cuZMv5.js";
var n = 16e4, r = 1.5, i = .06, a = (() => {
	let t = -99;
	for (let n = 0; n < 24; n += .25) t = Math.max(t, e(n));
	return t;
})();
function o(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = e, { from: n, to: r } = t, i = t.seconds ?? 10;
	return typeof n != "number" || typeof r != "number" || typeof i != "number" || ![
		n,
		r,
		i
	].every(Number.isFinite) ? null : t.look === "particles" ? {
		from: n,
		to: r,
		seconds: Math.max(0, i),
		look: "particles"
	} : {
		from: n,
		to: r,
		seconds: Math.max(0, i)
	};
}
function s(e, t, n = !1) {
	if (n || t <= 0) return 1;
	let r = Math.min(1, Math.max(0, e / t));
	return r * r * r * (r * (r * 6 - 15) + 10);
}
function c(t, n) {
	let r = e(t.from), i = e(t.to), a = Math.min(1, Math.max(0, n));
	return r * (1 - a) + i * a;
}
function l(e, t) {
	let n = (Math.imul(e | 0, 73856093) ^ Math.imul(t | 0, 19349663)) >>> 0;
	return n = Math.imul(n ^ n >>> 15, 2246822519) >>> 0, n = Math.imul(n ^ n >>> 13, 3266489917) >>> 0, ((n ^ n >>> 16) >>> 0) / 4294967296;
}
function u(e, r, i = n, o = 50) {
	let s = [], c = [], u = 0, d = 0;
	for (let n = 0; n < e.count; n++) {
		let i = t(e.road[n], e.other[n], a);
		if (i < o) continue;
		let l = Math.max(0, i - o) * Math.max(0, r.perDb);
		s.push(n), c.push(l), u += l, d += 1 + Math.min(23, Math.round(l));
	}
	let f = d > i && u > 0 ? Math.max(0, i - s.length) / u : 1, p = new Uint16Array(s.length), m = 0;
	for (let t = 0; t < s.length; t++) {
		let n = s[t], r = f < 1 ? Math.floor(c[t] * f + l(e.i[n], e.j[n])) : Math.round(c[t]);
		p[t] = 1 + Math.min(23, r), m += p[t];
	}
	return {
		cells: Int32Array.from(s),
		counts: p,
		total: m,
		wanted: d,
		scale: Math.min(1, f)
	};
}
function d(e, n) {
	let r = n.total, i = {
		count: r,
		x: new Float32Array(r),
		y: new Float32Array(r),
		road: new Float32Array(r),
		other: new Float32Array(r),
		top: new Float32Array(r),
		rank: new Float32Array(r),
		u: new Float32Array(r),
		seed: new Float32Array(r),
		cell: new Int32Array(r)
	}, o = 0;
	for (let r = 0; r < n.cells.length; r++) {
		let s = n.cells[r], c = n.counts[r], u = e.i[s], d = e.j[s], f = t(e.road[s], e.other[s], a);
		for (let t = 0; t < c; t++, o++) {
			let n = (e) => l(u * 31 + t * 7919 + e, d * 17 + t * 104729 + e * 13), r = t === 0 ? .6 : 1.2;
			i.x[o] = (u + .5 + (n(1) - .5) * r) * e.cell, i.y[o] = (d + .5 + (n(2) - .5) * r) * e.cell, i.road[o] = e.road[s], i.other[o] = e.other[s], i.top[o] = f, i.rank[o] = t === 0 ? 0 : t / c, i.u[o] = t === 0 ? n(3) * .18 : .15 + .85 * n(3) ** 1.3, i.seed[o] = n(4), i.cell[o] = s;
		}
	}
	return i;
}
var f = (e) => (Math.round(e / 45) % 8 + 8) % 8;
function p(e, t) {
	if (t === null) return f(e);
	let n = ((e - t * 45) % 360 + 540) % 360 - 180;
	return Math.abs(n) > 30 ? f(e) : t;
}
function m(e, t, n = 25) {
	let r = t * 45 * Math.PI / 180, i = Math.sin(r), a = Math.cos(r), o = new Int32Array(e.count), s = Infinity, c = -Infinity;
	for (let t = 0; t < e.count; t++) {
		let r = Math.floor((e.x[t] * i + e.y[t] * a) / n);
		o[t] = r, r < s && (s = r), r > c && (c = r);
	}
	let l = new Uint32Array(e.count);
	if (!e.count) return l;
	let u = new Uint32Array(c - s + 2);
	for (let t = 0; t < e.count; t++) u[c - o[t] + 1]++;
	for (let e = 1; e < u.length; e++) u[e] += u[e - 1];
	for (let t = 0; t < e.count; t++) l[u[c - o[t]]++] = t;
	return l;
}
var h = .45, g = `
float sHash(vec2 c) {
  uint h = (uint(int(c.x)) * 73856093u) ^ (uint(int(c.y)) * 19349663u);
  h = (h ^ (h >> 15)) * 2246822519u;
  h = (h ^ (h >> 13)) * 3266489917u;
  return float(h ^ (h >> 16)) / 4294967296.0;
}
float sNoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = sHash(i), b = sHash(i + vec2(1.0, 0.0)), c = sHash(i + vec2(0.0, 1.0)), d = sHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}
float sFbm(vec2 p, float t) {
  return (sNoise(p + vec2(0.31, 0.17) * t) * 0.5 + sNoise(p * 2.03 + vec2(17.3, 9.1) + vec2(-0.23, 0.41) * t) * 0.25) / 0.75;
}
vec2 sCurl(vec2 p, float t) {
  const float e = 0.08;
  float a = sFbm(p, t);
  return vec2(sFbm(p + vec2(0.0, e), t) - a, a - sFbm(p + vec2(e, 0.0), t)) / e;
}
/** xy: metres east and north; z: the factor on the height. */
vec3 sMotion(vec2 at, float u, float db, float seconds, float drift) {
  if (drift <= 0.0) return vec3(0.0, 0.0, 1.0);
  float ag = clamp((db - ${50 .toFixed(1)}) / 30.0, 0.0, 1.0), t = seconds * ${h};
  vec2 p = (at + u * vec2(37.0, -23.0)) / ${180 .toFixed(1)};
  vec2 flow = sCurl(p, t) + 0.35 * ag * sCurl(p * 3.1 + vec2(5.3, 2.9), t * 2.6);
  float breath = 1.0 + drift * (0.1 + 0.18 * ag) * (2.0 * sNoise(p * 0.6 + vec2(71.3 + t * 0.5, 13.7 - t * 0.35)) - 1.0);
  return vec3(drift * (3.0 + 15.0 * ag) * flow, breath);
}`;
export { i as a, d as c, p as d, u as f, a as i, m as l, h as n, s as o, o as p, r, c as s, g as t, l as u };
