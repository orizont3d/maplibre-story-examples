import { n as e } from "./color-BFu_iter.js";
var t = {
	enabled: !1,
	lineWidth: 1.2,
	lineColor: "#111111",
	paper: "#faf8f2",
	tone: "dots",
	toneScale: 6,
	thresholds: [
		.25,
		.55,
		.8
	]
};
function n(e, t) {
	let n = e * Math.PI / 180, r = t * Math.PI / 180;
	return [
		Math.sin(n) * Math.cos(r),
		Math.cos(n) * Math.cos(r),
		Math.sin(r)
	];
}
var r = {
	sun: 0,
	sunLobe: 6,
	sunCool: .45,
	sunWarm: "",
	sunCoolColor: "#93a7bd"
}, i = (e) => Math.min(1, Math.max(0, e)), a = (e, t, n) => {
	let r = i((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, o = (e) => a(-6, 2, e) * (1 - .6 * a(10, 45, e));
function s(e, t, n) {
	let r = i(n.sun) * o(t);
	if (r <= 0) return {
		warm: 0,
		cool: 0
	};
	let a = Math.min(1, Math.max(-1, e));
	return {
		warm: r * Math.max(a, 0) ** +Math.max(1, n.sunLobe),
		cool: r * i(n.sunCool) * Math.max(-a, 0)
	};
}
var c = (t) => e(t) ?? [
	0,
	0,
	0
], l = (e) => `#${e.map((e) => Math.round(Math.min(255, Math.max(0, e))).toString(16).padStart(2, "0")).join("")}`, u = (e, t, n) => [
	e[0] + (t[0] - e[0]) * n,
	e[1] + (t[1] - e[1]) * n,
	e[2] + (t[2] - e[2]) * n
], d = (e, t) => e.sunWarm ? l(c(e.sunWarm)) : l(u(c(t), [
	255,
	255,
	255
], .25));
function f(e, t, n, r) {
	return r.warm <= 0 && r.cool <= 0 ? e : l(u(u(c(e), c(n), r.cool), c(t), r.warm));
}
var p = (e, t, n) => Math.cos(n * Math.PI / 180) * Math.cos((e - t) * Math.PI / 180);
function m(e, t, r, a) {
	let s = a < 2 ? i(e.sun) : 0;
	return {
		dir: n(t.azimuth, t.altitude),
		warm: d(e, r),
		cool: e.sunCoolColor,
		look: [
			s,
			Math.max(1, e.sunLobe),
			i(e.sunCool),
			o(t.altitude)
		]
	};
}
function h([e, t, n]) {
	let r = (t + 90) * Math.PI / 180, i = n * Math.PI / 180;
	return [
		e * Math.cos(r) * Math.sin(i),
		-(e * Math.sin(r) * Math.sin(i)),
		e * Math.cos(i)
	];
}
var g = {
	enabled: !1,
	density: .14,
	height: 1500,
	strength: 1,
	...r
}, _ = (e) => {
	let t = 0;
	for (let n = 0; n < e.length - 1; n++) t += e[n][0] * e[n + 1][1] - e[n + 1][0] * e[n][1];
	return t / 2;
};
export { p as a, s as c, n as d, r as i, d as l, h as n, f as o, _ as r, m as s, g as t, t as u };
