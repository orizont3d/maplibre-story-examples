import { n as e } from "./color-BFu_iter.js";
var t = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], n = (e, t) => [
	e[1] * t[2] - e[2] * t[1],
	e[2] * t[0] - e[0] * t[2],
	e[0] * t[1] - e[1] * t[0]
], r = (e) => {
	let t = Math.hypot(e[0], e[1], e[2]) || 1;
	return [
		e[0] / t,
		e[1] / t,
		e[2] / t
	];
};
function i(e) {
	let t = r(e), i = r(n(Math.abs(t[2]) > .999 ? [
		0,
		1,
		0
	] : [
		0,
		0,
		1
	], t));
	return {
		right: i,
		up: r(n(t, i))
	};
}
function a(e, t = 4, n = 3e3) {
	let r = Math.min(n / t, Math.max(60, .75 * e));
	return [r, r * t];
}
function o(e, n, a, o, s) {
	let c = r(a), { right: l, up: u } = i(c), d = 2 * n / o, f = (e) => Math.round(e / d) * d, p = t(e, l), m = t(e, u), h = t(e, c), g = f(p), _ = f(m), v = [
		l[0] * g + u[0] * _ + c[0] * h,
		l[1] * g + u[1] * _ + c[1] * h,
		l[2] * g + u[2] * _ + c[2] * h
	], y = n + Math.max(0, s) + 10, b = y - (-n - 10), x = 2 * (y + h) / b - 1;
	return {
		matrix: [
			l[0] / n,
			u[0] / n,
			-2 * c[0] / b,
			0,
			l[1] / n,
			u[1] / n,
			-2 * c[1] / b,
			0,
			l[2] / n,
			u[2] / n,
			-2 * c[2] / b,
			0,
			-g / n,
			-_ / n,
			x,
			1
		],
		radius: n,
		texel: d,
		depth: b,
		centre: v
	};
}
function s(e, t, n) {
	let i = r(e);
	return Math.min(n, t / Math.max(i[2], .02));
}
function c(e, t = .05) {
	return {
		normal: t + 1.5 * e.texel,
		depth: (.15 + .5 * e.texel) / e.depth
	};
}
function l(e) {
	return e >= 1 ? e < 2 ? {
		cascades: 1,
		size: 1024
	} : null : {
		cascades: 2,
		size: 2048
	};
}
function u(e, t) {
	return t.cascades === 2 ? [e[0], e[1]] : [Math.min(e[1], 2 * e[0])];
}
var d = {
	golden: {
		sunColor: "#ffca92",
		sunIntensity: 5.8,
		hemiSky: "#9abbe6",
		hemiGround: "#c88a62",
		hemiIntensity: 1.48,
		skyTop: "#2c568c",
		skyHorizon: "#ebd1b5",
		fogColor: "#dcc5ae",
		fogDensity: 24e-5,
		interiorGlow: .48,
		envIntensity: .54,
		canyonBounce: .52,
		turbidity: 8,
		rayleigh: 2.8,
		mieCoefficient: .008,
		mieDirectionalG: .88,
		cloudDensity: .38,
		skyExposure: .148,
		nightFactor: 0
	},
	midday: {
		sunColor: "#fff5e8",
		sunIntensity: 6.6,
		hemiSky: "#aad2ff",
		hemiGround: "#b89678",
		hemiIntensity: 1.58,
		skyTop: "#225ea8",
		skyHorizon: "#c8dff5",
		fogColor: "#c6dcf2",
		fogDensity: 18e-5,
		interiorGlow: .24,
		envIntensity: .58,
		canyonBounce: .58,
		turbidity: 6.5,
		rayleigh: 2.4,
		mieCoefficient: .006,
		mieDirectionalG: .86,
		cloudDensity: .35,
		skyExposure: .142,
		nightFactor: 0
	},
	twilight: {
		sunColor: "#ff9466",
		sunIntensity: 3.1,
		hemiSky: "#4c6ca8",
		hemiGround: "#6e5048",
		hemiIntensity: .85,
		skyTop: "#102248",
		skyHorizon: "#b86b6c",
		fogColor: "#353c58",
		fogDensity: 32e-5,
		interiorGlow: 1.25,
		envIntensity: .36,
		canyonBounce: .32,
		turbidity: 9.5,
		rayleigh: 3.4,
		mieCoefficient: .01,
		mieDirectionalG: .9,
		cloudDensity: .42,
		skyExposure: .115,
		nightFactor: .28
	},
	midnight: {
		sunColor: "#8cb0e8",
		sunIntensity: 1.45,
		hemiSky: "#263a62",
		hemiGround: "#382e36",
		hemiIntensity: .72,
		skyTop: "#060c1a",
		skyHorizon: "#182640",
		fogColor: "#0c1424",
		fogDensity: 36e-5,
		interiorGlow: 1.55,
		envIntensity: .3,
		canyonBounce: .18,
		turbidity: 4,
		rayleigh: 1.5,
		mieCoefficient: .004,
		mieDirectionalG: .8,
		cloudDensity: .25,
		skyExposure: .022,
		nightFactor: .86
	}
}, f = "#0b1528", p = {
	cascades: 2,
	size: 2048,
	normalBias: .05
}, m = {
	enabled: !1,
	anchors: [
		-12,
		-2,
		6,
		20
	],
	exposure: .44,
	env: !1,
	shadows: "field",
	haze: !0
};
function h(e) {
	let t = e?.fx?.realismLight;
	if (!t || typeof t != "object" || Array.isArray(t)) return {
		...m,
		anchors: [...m.anchors]
	};
	let n = t, r = Array.isArray(n.anchors) && n.anchors.length === 4 && n.anchors.every((e) => typeof e == "number") ? [...n.anchors] : [...m.anchors];
	return {
		...m,
		...n,
		anchors: r,
		shadows: n.shadows === "csm" ? "csm" : "field"
	};
}
function g(e, t) {
	return e.shadows !== "csm" || l(t) ? e : {
		...e,
		shadows: "field"
	};
}
var _ = [
	"midnight",
	"twilight",
	"golden",
	"midday"
], v = (e) => Math.min(1, Math.max(0, e)), y = (e) => {
	let t = v(e);
	return t * t * (3 - 2 * t);
};
function b(e, t = m.anchors) {
	let n = {
		golden: 0,
		midday: 0,
		twilight: 0,
		midnight: 0
	};
	if (!(e > t[0])) return n.midnight = 1, n;
	if (e >= t[3]) return n.midday = 1, n;
	let r = 0;
	for (; r < 2 && e >= t[r + 1];) r++;
	let i = y((e - t[r]) / Math.max(1e-6, t[r + 1] - t[r]));
	return n[_[r]] = 1 - i, n[_[r + 1]] = i, n;
}
var x = (e) => {
	let t = e / 255;
	return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}, S = (e) => {
	let t = e <= .0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - .055;
	return Math.round(v(t) * 255);
};
function C(t) {
	let n = e(t) ?? [
		0,
		0,
		0
	];
	return [
		x(n[0]),
		x(n[1]),
		x(n[2])
	];
}
var w = (e) => `#${[
	0,
	1,
	2
].map((t) => S(e[t]).toString(16).padStart(2, "0")).join("")}`, T = (e) => y((e + .9) / 2.4), E = [
	"sunIntensity",
	"hemiIntensity",
	"fogDensity",
	"interiorGlow",
	"envIntensity",
	"canyonBounce",
	"turbidity",
	"rayleigh",
	"mieCoefficient",
	"mieDirectionalG",
	"cloudDensity",
	"skyExposure",
	"nightFactor"
], D = [
	"sunColor",
	"hemiSky",
	"hemiGround",
	"skyTop",
	"skyHorizon",
	"fogColor"
];
function O(e, t = m) {
	let n = b(e, t.anchors), r = _.filter((e) => n[e] > 0), i = {
		altitude: e,
		weights: n
	};
	for (let e of E) i[e] = r.reduce((t, r) => t + d[r][e] * n[r], 0);
	for (let e of D) {
		let t = [
			0,
			0,
			0
		];
		for (let i of r) {
			let r = C(d[i][e]);
			for (let e = 0; e < 3; e++) t[e] += r[e] * n[i];
		}
		i[e] = w(t);
	}
	return i.sunDirect = i.sunIntensity * T(e), i;
}
var k = (e) => ({
	sky: e.skyTop,
	horizon: e.skyHorizon,
	fog: e.fogColor
});
function A(e, t, n = .4) {
	return {
		coverage: v(typeof e == "number" && Number.isFinite(e) ? e : n),
		density: t.cloudDensity
	};
}
function j(e) {
	let t = Math.max(e[2], .015), n = Math.hypot(e[0], e[1], t) || 1;
	return [
		e[0] / n,
		e[1] / n,
		t / n
	];
}
var M = (e) => e ? e.interiorGlow / d.twilight.interiorGlow : 1, N = [
	5804542996261093e-21,
	13562911419845635e-21,
	30265902468824876e-21
], P = [
	183999185144339.78,
	277980239196605.28,
	407904795438610.94
];
function F(e, t, n) {
	let r = 1e3 * Math.max(0, 1 - Math.exp(-((1.6110731556870734 - Math.acos(Math.max(-1, Math.min(1, t[2])))) / 1.5))), i = Math.acos(Math.max(0, e[2])), a = 1 / (Math.cos(i) + .15 * (93.885 - i * 180 / Math.PI) ** -1.253), o = e[0] * t[0] + e[1] * t[1] + e[2] * t[2], s = 3 / (16 * Math.PI) * (1 + (o * .5 + .5) ** 2), c = n.mieDirectionalG, l = 1 / (4 * Math.PI) * ((1 - c * c) / (1 - 2 * c * o + c * c) ** 1.5), u = Math.min(1, Math.max(0, (1 - t[2]) ** 5)), d = [
		0,
		0,
		0
	];
	for (let e = 0; e < 3; e++) {
		let t = N[e] * n.rayleigh, i = .434 * (.2 * n.turbidity) * 1e-17 * P[e] * n.mieCoefficient, o = Math.exp(-(t * 8400 * a + i * 1250 * a)), c = r * ((t * s + i * l) / (t + i)), f = (c * (1 - o)) ** 1.5;
		f *= 1 + ((c * o) ** .5 - 1) * u, d[e] = (f + .1 * o) * .04 + [
			0,
			3e-4,
			75e-5
		][e];
	}
	return d;
}
var I = (e) => .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
function L(e, t) {
	let n = Math.hypot(t[0], t[1]) || 1, r = [
		-t[1] / n,
		t[0] / n,
		0
	], i = I(F(j([
		r[0],
		r[1],
		.04
	]), t, e)) * e.skyExposure, a = I(C(e.skyHorizon));
	return e.skyExposure * Math.min(30, Math.max(1, a / Math.max(i, 1e-6)));
}
var R = (e) => y((e - 6) / 10);
export { s as _, C as a, h as c, k as d, T as f, a as g, l as h, R as i, A as l, c as m, f as n, O as o, M as p, m as r, g as s, p as t, L as u, o as v, u as y };
