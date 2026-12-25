import { o as e } from "./noise-volume-C3cuZMv5.js";
import { i as t } from "./sound-legend-0Z3c8YPo.js";
import { i as n, u as r } from "./sound-particles-Dc7zUq7h.js";
function i(e) {
	let t = Math.min(1, Math.max(0, (e - 15) / 1.5)), n = t * t * (3 - 2 * t);
	return {
		fog: n,
		wave: 1 - n
	};
}
var a = "#4bd1a0", o = .35, s = [a, ...t.map(([, e]) => e)], c = `
uniform vec3 uBandRgb[8];
vec4 bBand(float db) {
  int k = int(clamp(floor((db - ${t[0][0].toFixed(1)}) / ${5 .toFixed(1)}) + 1.0, 0.0, 7.0));
  return vec4(uBandRgb[k], k == 0 ? ${o} : 1.0);
}`, l = 4e4, u = "\nfloat bTwinkle(float seed, float seconds, float still) {\n  if (still > 0.5) return 0.6;\n  float rate = 0.125 + 0.2 * fract(seed * 7.31);\n  float s = 0.5 + 0.5 * sin(6.28318530718 * (seed * 13.7 + rate * seconds));\n  return 0.15 + 0.85 * s * s * s;\n}";
function d(t, i = l, a = 50) {
	let o = new Float32Array(t.count), s = 0;
	for (let r = 0; r < t.count; r++) {
		let i = e(t.road[r], t.other[r], n);
		if (i < a) continue;
		let c = Math.min(1, (i - a) / 30);
		o[r] = .1 + 2.9 * c * c, s += o[r];
	}
	let c = s > i * .98 ? i * .98 / s : 1, u = [], d = [], f = [], p = [], m = [], h = [];
	for (let e = 0; e < t.count && u.length < i; e++) {
		if (o[e] <= 0) continue;
		let n = t.i[e], a = t.j[e], s = Math.min(3, Math.floor(o[e] * c + r(n + 9173, a - 4421)));
		for (let o = 0; o < s && u.length < i; o++) {
			let i = (e) => r(n * 37 + o * 6007 + e, a * 23 + o * 15013 + e * 11);
			u.push((n + i(1)) * t.cell), d.push((a + i(2)) * t.cell), f.push(t.road[e]), p.push(t.other[e]), m.push(i(3)), h.push(i(4));
		}
	}
	return {
		count: u.length,
		x: Float32Array.from(u),
		y: Float32Array.from(d),
		road: Float32Array.from(f),
		other: Float32Array.from(p),
		u: Float32Array.from(m),
		seed: Float32Array.from(h)
	};
}
var f = (e) => Math.min(1, Math.max(.3, .3 + (e - 13) / 3 * .7));
export { d as a, i, s as n, f as o, u as r, c as t };
