var e = [
	.55,
	.7,
	.85,
	1
], t = 111320;
function n(e, n = 2048, r = 30) {
	let i = Infinity, a = Infinity, o = -Infinity, s = -Infinity;
	for (let t of e.edges) for (let [e, n] of t.coords) i = Math.min(i, e), o = Math.max(o, e), a = Math.min(a, n), s = Math.max(s, n);
	let c = new Uint8Array(n * n * 2);
	if (!(o >= i)) return {
		box: [
			0,
			0,
			0,
			0
		],
		size: n,
		data: c
	};
	let l = t * Math.cos((a + s) / 2 * Math.PI / 180), u = r + 1;
	i -= u / l, o += u / l, a -= u / t, s += u / t;
	let d = (o - i) * l, f = (s - a) * t, p = d / n, m = f / n, h = new Float32Array(n * n).fill(Infinity);
	return e.edges.forEach((e, o) => {
		for (let s = 0; s < e.coords.length - 1; s++) {
			let u = (e.coords[s][0] - i) * l, d = (e.coords[s][1] - a) * t, f = (e.coords[s + 1][0] - i) * l, g = (e.coords[s + 1][1] - a) * t, _ = f - u, v = g - d, y = _ * _ + v * v, b = Math.max(0, Math.floor((Math.min(u, f) - r) / p)), x = Math.min(n - 1, Math.floor((Math.max(u, f) + r) / p)), S = Math.max(0, Math.floor((Math.min(d, g) - r) / m)), C = Math.min(n - 1, Math.floor((Math.max(d, g) + r) / m));
			for (let e = S; e <= C; e++) for (let t = b; t <= x; t++) {
				let i = (t + .5) * p, a = (e + .5) * m, s = y > 1e-9 ? Math.min(1, Math.max(0, ((i - u) * _ + (a - d) * v) / y)) : 0, l = Math.hypot(i - (u + s * _), a - (d + s * v)), f = e * n + t;
				l <= r && l < h[f] && (h[f] = l, c[f * 2] = o + 1 & 255, c[f * 2 + 1] = o + 1 >> 8);
			}
		}
	}), {
		box: [
			i,
			a,
			o,
			s
		],
		size: n,
		data: c
	};
}
function r(e) {
	let t = new Map(e.edges.map((e, t) => [e.id, t]));
	return Int32Array.from(e.edges, (e) => t.get(e.id.startsWith("-") ? e.id.slice(1) : `-${e.id}`) ?? -1);
}
var i = (e, t) => e > 0 ? 1 + (e >= t[2] ? 3 : e >= t[1] ? 2 : +(e >= t[0])) : 0;
function a(e, t, n, r, a) {
	if (!(t >= e.t0 && t <= e.t0 + e.n * e.step) || e.n < 1) return -1;
	let o = Math.min(e.n - 1, Math.floor((t - e.t0) / e.step));
	for (let t = 0; t < e.edges; t++) {
		let s = i(e.load[t * e.n + o], n), c = r[t];
		a[t] = c >= 0 ? Math.max(s, i(e.load[c * e.n + o], n)) : s;
	}
	return o;
}
var o = /* @__PURE__ */ new WeakMap(), s = (e, t) => {
	t ? o.set(e, t) : o.delete(e);
}, c = (e) => e ? o.get(e)?.() : void 0, l = `
uniform sampler2D uLoadMap; uniform sampler2D uLoadTex; uniform vec4 uLoadBox; uniform vec2 uLoadDim; uniform vec3 uLoadCols[4]; uniform float uLoadOn;
vec4 loadLight(vec2 p) {
  vec2 q = clamp((p - uLoadBox.xy) / max(vec2(1e-3), uLoadBox.zw - uLoadBox.xy), 0.0, 1.0);
  vec2 e = floor(texture2D(uLoadMap, q).rg * 255.0 + 0.5);
  float idx = e.x + e.y * 256.0;
  float i = max(0.0, idx - 1.0);
  float k = floor(texture2D(uLoadTex, (vec2(mod(i, uLoadDim.x), floor(i / uLoadDim.x)) + 0.5) / uLoadDim).r * 255.0 + 0.5) * step(0.5, idx) * uLoadOn;
  vec3 c = k < 1.5 ? uLoadCols[0] : k < 2.5 ? uLoadCols[1] : k < 3.5 ? uLoadCols[2] : uLoadCols[3];
  float w = k < 0.5 ? 0.0 : k < 1.5 ? ${e[0].toFixed(2)} : k < 2.5 ? ${e[1].toFixed(2)} : k < 3.5 ? ${e[2].toFixed(2)} : ${e[3].toFixed(2)};
  return vec4(c, w);
}`;
export { s as a, c as i, r as n, n as o, a as r, l as t };
