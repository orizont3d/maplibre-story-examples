import { a as e } from "./noise-waves-D7E9ndXQ.js";
var t = {
	enabled: !1,
	form: "cloud",
	cumulusColumn: 3,
	sparkleScale: .3,
	sparkleGlow: !1,
	sparkleGlowSize: 6,
	fogOnly: !1,
	fogPerDb: 0,
	riseSeconds: 0,
	cloudPerDb: 4.5,
	cloudDensity: .01,
	cloudSteps: 80,
	cloudMaxAlpha: .55,
	cloudPeakFrom: 70,
	cloudPeakX: 3.5,
	cumulusDensity: .03,
	cumulusSteps: 64,
	cumulusLightSteps: 5,
	cumulusLightStep: 12,
	cumulusErosion: .7,
	cumulusNoiseScale: 220,
	cumulusPeakDb: 72,
	cumulusAmbient: .35,
	cumulusGain: 1.1,
	cumulusPhase: .3,
	cumulusAbsorb: 1,
	cumulusPowder: .6,
	cumulusHalfRes: !0,
	cumulusDrift: 0,
	base: 48,
	metresPerDb: 3,
	opacity: .2,
	slice: 8,
	perDb: .18,
	size: 64,
	softness: 3.2
}, n = [
	8,
	13,
	18,
	23
], r = n.map((t) => e(t));
function i(e) {
	let t = (e % 24 + 24) % 24, i = n.length;
	for (let e = 0; e < i; e++) {
		let a = n[e], o = (n[(e + 1) % i] - a + 24) % 24, s = (t - a + 24) % 24;
		if (s <= o) return r[e] + (r[(e + 1) % i] - r[e]) * (o ? s / o : 0);
	}
	return r[0];
}
function a(e, t, n) {
	return 10 * Math.log10(10 ** ((e + n) / 10) + 10 ** (t / 10));
}
var o = [
	[45, "#4bd1a0"],
	[55, "#c9d94a"],
	[62, "#f2b134"],
	[67, "#f26b3a"],
	[72, "#e5484d"],
	[80, "#b4186b"]
];
function s(e) {
	let t = (e) => [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), n = o;
	if (e <= n[0][0]) return t(n[0][1]);
	for (let r = 1; r < n.length; r++) if (e <= n[r][0]) {
		let i = (e - n[r - 1][0]) / (n[r][0] - n[r - 1][0]), a = t(n[r - 1][1]), o = t(n[r][1]);
		return [
			0,
			1,
			2
		].map((e) => a[e] + (o[e] - a[e]) * i);
	}
	return t(n[n.length - 1][1]);
}
var c = (e, t) => Math.max(0, e - t.base) * t.metresPerDb;
function l(e, t) {
	let n = new Int16Array(t), r = Math.min(e.count, Math.floor(n.length / 5)), i = {
		...e,
		count: r,
		i: new Int16Array(r),
		j: new Int16Array(r),
		roof: new Float32Array(r),
		road: new Float32Array(r),
		other: new Float32Array(r)
	};
	for (let e = 0; e < r; e++) i.i[e] = n[e * 5], i.j[e] = n[e * 5 + 1], i.roof[e] = n[e * 5 + 2] / 10, i.road[e] = n[e * 5 + 3] / 10, i.other[e] = n[e * 5 + 4] / 10;
	return i;
}
var u = (e, t) => [e.origin[0] + (e.i[t] + .5) * e.cell / e.kx, e.origin[1] + (e.j[t] + .5) * e.cell / e.ky];
function d(e, t) {
	let n = t.cloudPerDb, r = t.cloudPeakFrom;
	return e <= 45 ? 0 : e <= r ? (e - 45) * n : (r - 45) * n + (e - r) * n * t.cloudPeakX;
}
export { u as a, c, s as d, o as i, i as l, r as n, a as o, t as r, d as s, n as t, l as u };
