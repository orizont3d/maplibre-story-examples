var e = (e) => Math.min(1, Math.max(0, Number.isFinite(e) ? e : 0)), t = (t, n, r) => {
	let i = e((r - t) / Math.max(1e-9, n - t));
	return i * i * (3 - 2 * i);
}, n = Math.PI / 180, r = (e) => [
	1,
	3,
	5
].map((t) => {
	let n = parseInt(e.slice(t, t + 2), 16) / 255;
	return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4;
}), i = (t) => {
	let n = e(t);
	return Math.round(255 * (n <= .0031308 ? n * 12.92 : 1.055 * n ** (1 / 2.4) - .055));
}, a = (e, t, n) => [
	e[0] + (t[0] - e[0]) * n,
	e[1] + (t[1] - e[1]) * n,
	e[2] + (t[2] - e[2]) * n
], o = {
	enabled: !0,
	eye: [23.5821454, 46.7736174],
	eyeHeight: 35,
	look: 200,
	span: 110,
	low: -26,
	high: 22,
	reach: 16e3,
	cell: 220,
	exaggeration: 2.2,
	tilt: 12,
	sunAzimuth: 238,
	sunElevation: 3,
	haze: 6500
};
function s(e) {
	let t = {
		...o,
		...e && typeof e == "object" ? e : {}
	}, n = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r, r = Array.isArray(t.eye) && t.eye.length === 2 && t.eye.every((e) => typeof e == "number" && Number.isFinite(e)) ? [t.eye[0], t.eye[1]] : [...o.eye], i = n(t.low, -60, -2, o.low);
	return {
		enabled: t.enabled !== !1,
		eye: r,
		eyeHeight: n(t.eyeHeight, 2, 600, o.eyeHeight),
		look: n(t.look, -360, 360, o.look),
		span: n(t.span, 40, 180, o.span),
		low: i,
		high: n(t.high, 4, 60, o.high),
		reach: n(t.reach, 2e3, 4e4, o.reach),
		cell: n(t.cell, 60, 1e3, o.cell),
		exaggeration: n(t.exaggeration, 1, 5, o.exaggeration),
		tilt: n(t.tilt, 0, 40, o.tilt),
		sunAzimuth: n(t.sunAzimuth, -360, 360, o.sunAzimuth),
		sunElevation: n(t.sunElevation, -5, 30, o.sunElevation),
		haze: n(t.haze, 500, 4e4, o.haze)
	};
}
var c = r("#FBC784"), l = r("#D9B0A6"), u = r("#EBAE94"), d = r("#7C86AE"), f = [
	1,
	.62,
	.28
], p = r("#59603F"), m = [
	1.25,
	.92,
	.6
], h = [
	.5,
	.48,
	.6
], g = (e, t, r, i) => Math.acos(Math.min(1, Math.max(-1, Math.sin(t * n) * Math.sin(i * n) + Math.cos(t * n) * Math.cos(i * n) * Math.cos((e - r) * n)))) / n;
function _(e, n, r) {
	let i = Math.abs((n - e.sunAzimuth + 540) % 360 - 180), o = Math.max(0, r), s = a(a(a(c, l, t(15, 95, i)), u, t(0, 9, o)), d, t(6, 30, o)), p = g(n, o, e.sunAzimuth, Math.max(0, e.sunElevation)), m = .85 * Math.exp(-((p / 7) ** 2)) + .3 * Math.exp(-((p / 30) ** 2));
	return s = [
		s[0] + m * f[0],
		s[1] + m * f[1],
		s[2] + m * f[2]
	], e.sunElevation > 0 && g(n, r, e.sunAzimuth, e.sunElevation) < .7 && (s = [
		1.6,
		1.45,
		1.1
	]), s;
}
function v(e, t) {
	let r = e(t.eye[0], t.eye[1]);
	if (!Number.isFinite(r)) return null;
	let i = 2 * Math.ceil(t.reach / t.cell) + 1, a = (i - 1) / 2, o = new Float32Array(i * i), s = 111320 * Math.cos(t.eye[1] * n), c = 0;
	for (let n = 0; n < i; n++) for (let l = 0; l < i; l++) {
		let u = e(t.eye[0] + (l - a) * t.cell / s, t.eye[1] + (n - a) * t.cell / 110574);
		Number.isFinite(u) && c++, o[n * i + l] = Number.isFinite(u) ? r + (u - r) * t.exaggeration : r;
	}
	return c > .5 * i * i ? {
		n: i,
		z: o,
		eyeZ: r + t.eyeHeight
	} : null;
}
function y(e, t, r = 1024, o = 400) {
	let s = new Uint8Array(r * o * 4), c = new Float32Array(r).fill(t.low), l = e ? v(e, t) : null, u = (e) => t.low + (e + .5) / o * (t.high - t.low), d = (e) => t.look + ((e + .5) / r - .5) * t.span, f = (e, t, n) => {
		let a = (t * r + e) * 4;
		s[a] = i(n[0]), s[a + 1] = i(n[1]), s[a + 2] = i(n[2]), s[a + 3] = 255;
	}, g = Math.max(9, t.sunElevation) * n, y = [
		Math.sin(t.sunAzimuth * n) * Math.cos(g),
		Math.cos(t.sunAzimuth * n) * Math.cos(g),
		Math.sin(g)
	];
	for (let e = 0; e < r; e++) {
		let r = d(e), i = Math.sin(r * n), s = Math.cos(r * n), g = _(t, r, 0);
		for (let n = 0; n < o; n++) f(e, n, _(t, r, u(n)));
		if (!l) continue;
		let v = (l.n - 1) / 2 * t.cell, b = 0;
		for (let r = Math.max(40, .3 * t.cell); r < t.reach && b < o; r += Math.max(5, .004 * r)) {
			let u = (r * i + v) / t.cell, d = (r * s + v) / t.cell, _ = Math.floor(u), x = Math.floor(d);
			if (_ < 0 || x < 0 || _ >= l.n - 1 || x >= l.n - 1) break;
			let S = u - _, C = d - x, w = x * l.n + _, T = l.z[w], E = l.z[w + 1], D = l.z[w + l.n], O = l.z[w + l.n + 1], k = S + C < 1, A = (k ? E - T : O - D) / t.cell, j = (k ? D - T : O - E) / t.cell, M = k ? T + (E - T) * S + (D - T) * C : O + (D - O) * (1 - S) + (E - O) * (1 - C), N = Math.atan2(M - l.eyeZ, r) / n, P = Math.min(o, Math.floor((N - t.low) / (t.high - t.low) * o) + 1);
			if (P <= b) continue;
			let F = 2.5 * A, I = 2.5 * j, L = Math.hypot(F, I, 1), R = Math.max(0, (-F * y[0] - I * y[1] + y[2]) / L), z = 1 / L, B = 1 - Math.exp(-r / t.haze), V = .4 * z, H = 2.6 * R, U = a([
				p[0] * (V * h[0] + H * m[0]),
				p[1] * (V * h[1] + H * m[1]),
				p[2] * (V * h[2] + H * m[2])
			], [
				.9 * g[0],
				.9 * g[1],
				.9 * g[2]
			], B);
			for (let t = b; t < P; t++) f(e, t, U);
			b = P, c[e] = Math.max(c[e], N);
		}
	}
	return {
		w: r,
		h: o,
		data: s,
		relief: !!l,
		ridge: c
	};
}
var b = "\nuniform sampler2D uPano; uniform float uPanoOn; uniform vec4 uPanoA; uniform vec3 uPanoB;\n/** core/window-view.ts windowViewUv: d the unit ray from the camera. uPanoA span, low, high, tilt (radians); uPanoB the wall's f.xy. */\nvec3 windowView(vec3 d) {\n  float fw = dot(d.xy, uPanoB.xy), rt = d.x * uPanoB.y - d.y * uPanoB.x, c = cos(uPanoA.w), s = sin(uPanoA.w);\n  float f2 = fw * c - d.z * s, z2 = fw * s + d.z * c;\n  vec2 uv = vec2(0.5 + atan(rt, f2) / uPanoA.x, (asin(clamp(z2, -1.0, 1.0)) - uPanoA.y) / (uPanoA.z - uPanoA.y));\n  return texture2D(uPano, clamp(uv, 0.002, 0.998)).rgb;\n}\n";
export { y as n, s as r, b as t };
