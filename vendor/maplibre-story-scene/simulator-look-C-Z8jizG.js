import { a as e, c as t } from "./building-look-DAJu8qf3.js";
var n = {
	enabled: !1,
	delay: .6,
	seconds: 6.5,
	radiusKm: 20,
	edge: .06,
	opacity: .38,
	ring: .55,
	mode: "radial",
	fromBearing: 0,
	source: "viewshed",
	bound: "",
	file: "",
	seenKey: "",
	head: .08,
	ringColor: ""
};
function r(e, t, n) {
	let r = 111.32 * Math.cos(t * Math.PI / 180);
	return Math.max(0, ...n.flat().map(([n, i]) => Math.hypot((n - e) * r, (i - t) * 110.574)));
}
var i = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function a(e, t) {
	return {
		front: i((e - t.delay) / Math.max(.01, t.seconds)),
		ring: i(e / Math.max(.01, t.delay))
	};
}
var o = (e) => e.delay + e.seconds;
function s(e, t, n) {
	let r = Math.max(1e-6, n.edge * n.radiusKm), a = t * (n.radiusKm + r);
	return e > n.radiusKm ? 0 : 1 - i((e - a + r) / r);
}
function c(e, t, n) {
	let r = ((e - n.fromBearing) % 360 + 360) % 360 / 360, a = Math.max(1e-6, n.edge);
	return 1 - i((r - t * (1 + a) + a) / a);
}
function l(e, t, n, r) {
	return e > r.radiusKm ? 0 : r.mode === "sweep" ? c(t, n, r) : s(e, n, r);
}
var u = 4096;
function d(e, t, n) {
	let r = t.mode === "sweep", i = r ? 1 : t.radiusKm, a = e.inside.length, o = (n) => r ? ((e.deg[n] - t.fromBearing) % 360 + 360) % 360 / 360 : e.km[n], s = (e) => Math.min(4095, Math.max(0, Math.floor(e / i * u))), c = /* @__PURE__ */ new Uint32Array(4097);
	for (let t = 0; t < a; t++) e.inside[t] && c[s(o(t)) + 1]++;
	for (let e = 1; e <= u; e++) c[e] += c[e - 1];
	let d = new Uint32Array(c[u]), f = c.slice();
	for (let t = 0; t < a; t++) e.inside[t] && (d[f[s(o(t))]++] = t);
	let p = r ? t.edge : t.edge * t.radiusKm, m = (e) => r ? e * (1 + t.edge) : e * (t.radiusKm + p), h = (t.head ?? 0) * i, g = h > 0 && !!n;
	return (r, a, u, f) => {
		let _ = u < 0 ? 0 : Math.min(m(u), m(f)) - p - h, v = u < 0 ? i : Math.max(m(u), m(f)), y = m(f) - p;
		for (let u = s(Math.max(0, _)); u <= s(Math.min(i, v)); u++) for (let i = c[u]; i < c[u + 1]; i++) {
			let s = d[i], c = l(e.km[s], e.deg[s], f, t);
			if (!g) {
				r[s * 4 + 3] = Math.round(a * c);
				continue;
			}
			let u = o(s), p = u <= y && c > 0 ? Math.max(0, 1 - (y - u) / h) : 0, m = s * 4, _ = .6 * p;
			r[m] = Math.round(n[0] + (255 - n[0]) * _), r[m + 1] = Math.round(n[1] + (255 - n[1]) * _), r[m + 2] = Math.round(n[2] + (255 - n[2]) * _), r[m + 3] = Math.round(Math.max(a * c, 242 * p * c));
		}
	};
}
function f(e, t, n, r = 192) {
	let i = n / 6371.0088, a = t * Math.PI / 180, o = e * Math.PI / 180, s = [];
	for (let e = 0; e <= r; e++) {
		let t = 2 * Math.PI * e / r, n = Math.asin(Math.sin(a) * Math.cos(i) + Math.cos(a) * Math.sin(i) * Math.cos(t)), c = o + Math.atan2(Math.sin(t) * Math.sin(i) * Math.cos(a), Math.cos(i) - Math.sin(a) * Math.sin(n));
		s.push([c * 180 / Math.PI, n * 180 / Math.PI]);
	}
	return s;
}
var p = null;
function m(e) {
	p = e;
}
var h = () => p, g = null, _ = null;
function v(e) {
	e !== g && (g = e, e !== null && _?.(e));
}
var y = () => g;
function b(e) {
	_ = e;
}
var x = {
	home: {
		classes: [
			"residential",
			"apartments",
			"house",
			"detached",
			"semidetached_house",
			"terrace",
			"dormitory",
			"bungalow"
		],
		color: "#ffc93c",
		label: {
			ro: "locuințe",
			en: "homes"
		}
	},
	office: {
		classes: ["office", "commercial"],
		color: "#3a86ff",
		label: {
			ro: "birouri",
			en: "offices"
		}
	},
	shop: {
		classes: [
			"retail",
			"supermarket",
			"kiosk",
			"shop"
		],
		color: "#ff006e",
		label: {
			ro: "magazine",
			en: "shops"
		}
	},
	industry: {
		classes: [
			"industrial",
			"warehouse",
			"factory",
			"manufacture",
			"service"
		],
		color: "#8338ec",
		label: {
			ro: "industrie, depozite",
			en: "industry, warehouses"
		}
	},
	worship: {
		classes: [
			"religious",
			"church",
			"cathedral",
			"chapel",
			"mosque",
			"synagogue",
			"temple"
		],
		color: "#fb5607",
		label: {
			ro: "lăcașuri de cult",
			en: "places of worship"
		}
	},
	school: {
		classes: [
			"education",
			"school",
			"university",
			"college",
			"kindergarten"
		],
		color: "#06d6a0",
		label: {
			ro: "școli, universități",
			en: "schools, universities"
		}
	},
	public: {
		classes: [
			"civic",
			"public",
			"government",
			"hospital",
			"medical",
			"transportation",
			"train_station",
			"sports_hall",
			"stadium"
		],
		color: "#00b4d8",
		label: {
			ro: "publice, sănătate, transport",
			en: "public, health, transport"
		}
	},
	other: {
		classes: [],
		color: "#d9d4c7",
		label: {
			ro: "altă folosință înregistrată",
			en: "another recorded use"
		}
	}
}, S = "#8f8f8f";
function C(e) {
	if (!e || e === "yes" || e === "building") return null;
	let t = e.toLowerCase();
	for (let [e, n] of Object.entries(x)) if (n.classes.includes(t)) return e;
	return "other";
}
function w() {
	return [
		"case",
		["!", ["has", "kind"]],
		S,
		[
			"in",
			["get", "kind"],
			["literal", ["yes", "building"]]
		],
		S,
		[
			"match",
			["downcase", ["get", "kind"]],
			...Object.entries(x).flatMap(([, e]) => e.classes.length ? [e.classes, e.color] : []),
			x.other.color
		]
	];
}
var T = {
	enabled: !1,
	parapet: "flat",
	parapetHeight: .9,
	parapetWidth: .3,
	cornice: .25,
	corniceHeight: .35,
	palette: "decorative",
	clutter: .5,
	near: 1500,
	minZoom: 15.5
}, E = (e, t) => [
	[0, 0],
	[0, e],
	[-t, e],
	[-t, 0]
], D = (e, t) => [
	[0, -t],
	[e, -t],
	[e, 0],
	[0, 0]
];
function O(n, r) {
	return r === "off" || e(n.roof) ? null : n.roof === "flat" ? "data" : typeof n.roof == "string" && n.roof || t(n) ? null : r === "flat" ? "decorative" : null;
}
function k(e, t, n) {
	let r = [], i = [], a = [], o = e.length - 1;
	if (o < 3 || t.length < 2) return {
		pos: r,
		nrm: i,
		along: a
	};
	let s = [];
	for (let t = 0; t < o; t++) {
		let r = e[t + 1][0] - e[t][0], i = e[t + 1][1] - e[t][1], a = Math.hypot(r, i);
		s.push(a < .05 || n?.[t] ? null : [i / a, -r / a]);
	}
	let c = (e, t) => {
		if (!e) return t;
		let n = 1 + e[0] * t[0] + e[1] * t[1];
		return n < 2 / 9 ? t : [(e[0] + t[0]) / n, (e[1] + t[1]) / n];
	};
	for (let n = 0; n < o; n++) {
		let l = s[n];
		if (!l) continue;
		let u = c(s[(n - 1 + o) % o], l), d = c(s[(n + 1) % o], l), [f, p] = e[n], [m, h] = e[n + 1], g = Math.hypot(m - f, h - p);
		for (let e = 0; e < t.length - 1; e++) {
			let [n, o] = t[e], [s, c] = t[e + 1], _ = s - n, v = c - o, y = Math.hypot(_, v);
			if (y < 1e-6) continue;
			let b = v / y, x = -_ / y, S = l[0] * b, C = l[1] * b, w = [
				f + u[0] * n,
				p + u[1] * n,
				o
			], T = [
				m + d[0] * n,
				h + d[1] * n,
				o
			], E = [
				f + u[0] * s,
				p + u[1] * s,
				c
			], D = [
				m + d[0] * s,
				h + d[1] * s,
				c
			];
			for (let [e, t] of [
				[w, 0],
				[T, g],
				[D, g],
				[w, 0],
				[D, g],
				[E, 0]
			]) r.push(e[0], e[1], e[2]), i.push(S, C, x), a.push(t);
		}
	}
	return {
		pos: r,
		nrm: i,
		along: a
	};
}
var A = {
	centre: [
		"#e9d6a3",
		"#e3c88f",
		"#efe2bf",
		"#e8cfae",
		"#dfc6a0",
		"#e6d9c2",
		"#d9c9a8",
		"#e2b98c",
		"#d7d9b8",
		"#e8c9b4",
		"#f0e6cf",
		"#d2c2a6"
	],
	blocks: [
		"#d8d4cc",
		"#cfcac0",
		"#e2dccf",
		"#c9c6c0",
		"#e6d8b8",
		"#e3cfa8",
		"#d5dcc8",
		"#e4cdb8",
		"#d0d6dc"
	],
	houses: [
		"#f0ebe0",
		"#ebe3d1",
		"#e8dcc0",
		"#f2ead6",
		"#e2d6c4",
		"#ece0cc"
	],
	works: [
		"#c4c4c0",
		"#b8bab8",
		"#cfcdc6",
		"#bfc3c6"
	],
	stone: [
		"#d9cfb8",
		"#cfc4aa",
		"#e0d6c0"
	]
}, j = (e) => e - Math.floor(e);
function M(n) {
	let r = C(typeof n.kind == "string" ? n.kind : null);
	if (r === "worship") return "stone";
	if (t(n)) return "centre";
	if (r === "industry") return "works";
	let i = typeof n.levels == "number" ? n.levels : 0;
	return (typeof n.h == "number" && n.h >= 15 || i >= 5) && (r === "home" || r === null) ? "blocks" : r === "home" || r === null && e(n.roof) || r === null ? "houses" : "centre";
}
function N(e, t, n) {
	if (n === "off") return null;
	if (typeof e.colour == "string" && /^#[0-9a-f]{6}$/i.test(e.colour)) return {
		color: e.colour,
		src: "data"
	};
	if (n !== "decorative") return null;
	let r = A[M(e)];
	return {
		color: r[Math.floor(j(t * 17.13 + .29) * r.length) % r.length],
		src: "decorative"
	};
}
function P(e, t, n = 1) {
	if (!/^#[0-9a-f]{6}$/i.test(e) || !(n > 0)) return e;
	let [r, i, a] = [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), o = Math.max(r, i, a), s = Math.min(r, i, a), c = (o + s) / 2, l = o - s, u = 0, d = 0;
	l > 1e-9 && (d = l / (1 - Math.abs(2 * c - 1)), u = o === r ? ((i - a) / l + 6) % 6 : o === i ? (a - r) / l + 2 : (r - i) / l + 4, u *= 60);
	let f = (e) => j(Math.sin(t * 12.9898 + e * 78.233) * 43758.5453) * 2 - 1, p = (u + 3.5 * n * f(.13) + 360) % 360, m = Math.min(1, Math.max(0, d * (1 + .08 * n * f(.41)))), h = Math.min(1, Math.max(0, c * (1 + .09 * n * f(.77)))), g = (1 - Math.abs(2 * h - 1)) * m, _ = g * (1 - Math.abs(p / 60 % 2 - 1)), v = h - g / 2, [y, b, x] = p < 60 ? [
		g,
		_,
		0
	] : p < 120 ? [
		_,
		g,
		0
	] : p < 180 ? [
		0,
		g,
		_
	] : p < 240 ? [
		0,
		_,
		g
	] : p < 300 ? [
		_,
		0,
		g
	] : [
		g,
		0,
		_
	];
	return "#" + [
		y,
		b,
		x
	].map((e) => Math.round((e + v) * 255).toString(16).padStart(2, "0")).join("");
}
function F(e, t) {
	if (!/^#[0-9a-f]{6}$/i.test(e)) return e;
	let n = .88 + .24 * j(t * 31.7 + .61);
	return "#" + [
		1,
		3,
		5
	].map((t) => Math.min(255, Math.round(parseInt(e.slice(t, t + 2), 16) * n)).toString(16).padStart(2, "0")).join("");
}
var I = {
	stair: "",
	unit: "#b9bcbd",
	vent: "#8d8a84"
}, L = (e, t, n) => j(Math.sin(e * 127.1 + t * 311.7 + n * 74.7) * 43758.5453);
function R(e, t, n) {
	let r = !1, i = Infinity;
	for (let a of e) for (let e = 0; e < a.length - 1; e++) {
		let [o, s] = a[e], [c, l] = a[e + 1];
		s > n != l > n && t < (c - o) * (n - s) / (l - s) + o && (r = !r);
		let u = c - o, d = l - s, f = u * u + d * d, p = f > 0 ? Math.min(1, Math.max(0, ((t - o) * u + (n - s) * d) / f)) : 0;
		i = Math.min(i, Math.hypot(t - (o + p * u), n - (s + p * d)));
	}
	return {
		inside: r,
		edge: i
	};
}
function z(e, t, n, r, i = 12, a = 7) {
	let o = [];
	if (!(r > 0) || t.size[0] < 4 || t.size[1] < 4) return o;
	let s = Math.cos(t.angle), c = Math.sin(t.angle), l = Math.min(24, Math.ceil(t.size[0] / a)), u = Math.min(24, Math.ceil(t.size[1] / a)), d = t.size[0] * t.size[1] < 150;
	for (let f = 0; f < l && o.length < i; f++) for (let l = 0; l < u && o.length < i; l++) {
		if (L(f, l, n * 91.7) > r * .45) continue;
		let i = (f + .25 + .5 * L(f + .5, l, n * 13.1)) * a, u = (l + .25 + .5 * L(f, l + .5, n * 29.3)) * a, p = t.origin[0] + i * s - u * c, m = t.origin[1] + i * c + u * s, h = R(e, p, m), g = L(f + .3, l + .7, n * 51.9), _ = !d && h.edge >= 2.5 ? {
			x: p,
			y: m,
			w: 3.2,
			d: 2.4,
			h: 2.5,
			angle: t.angle,
			kind: "stair"
		} : g < .6 ? {
			x: p,
			y: m,
			w: 1.1,
			d: .8,
			h: .8,
			angle: t.angle,
			kind: "unit"
		} : {
			x: p,
			y: m,
			w: .6,
			d: .6,
			h: 1.3,
			angle: t.angle,
			kind: "vent"
		};
		!h.inside || h.edge < 1.2 + Math.max(_.w, _.d) / 2 || (_.kind === "stair" && (d = !0), o.push(_));
	}
	return o;
}
function B(e) {
	let t = Math.cos(e.angle), n = Math.sin(e.angle), r = e.w / 2, i = e.d / 2, a = (r, i) => [e.x + r * t - i * n, e.y + r * n + i * t], o = [
		a(-r, -i),
		a(r, -i),
		a(r, i),
		a(-r, i)
	], s = [], c = [];
	for (let t = 0; t < 4; t++) {
		let [n, r] = o[t], [i, a] = o[(t + 1) % 4], l = Math.hypot(i - n, a - r), u = (a - r) / l, d = -(i - n) / l;
		for (let [t, o, l] of [
			[
				n,
				r,
				0
			],
			[
				i,
				a,
				0
			],
			[
				i,
				a,
				e.h
			],
			[
				n,
				r,
				0
			],
			[
				i,
				a,
				e.h
			],
			[
				n,
				r,
				e.h
			]
		]) s.push(t, o, l), c.push(u, d, 0);
	}
	for (let t of [
		0,
		1,
		2,
		0,
		2,
		3
	]) s.push(o[t][0], o[t][1], e.h), c.push(0, 0, 1);
	return {
		pos: s,
		nrm: c
	};
}
var V = {
	enabled: !1,
	palette: 1,
	lowH: 15,
	tallH: 45,
	windowTint: .7,
	warmShare: .22,
	coolShare: .28,
	railing: !0,
	railingHeight: .5,
	railingFromH: 9,
	railingPosts: 6,
	aviation: 1,
	aviationShare: .03,
	aviationMinH: 25,
	aviationDay: .35,
	aviationColor: "#ff2a1a",
	glassByHeight: !1,
	glassShare: .6,
	fins: 0,
	landmarks: !1,
	hud: !1
}, H = [
	{
		id: "red-brick",
		glass: !1,
		wall: "#9c4a38",
		style: 1
	},
	{
		id: "brownstone",
		glass: !1,
		wall: "#6f4a37",
		style: 1
	},
	{
		id: "limestone",
		glass: !1,
		wall: "#d6c7a8",
		style: 0
	},
	{
		id: "concrete",
		glass: !1,
		wall: "#9d9c98",
		style: 0
	},
	{
		id: "blue-glass",
		glass: !0,
		wall: "#17304e",
		style: 2
	},
	{
		id: "green-glass",
		glass: !0,
		wall: "#1d4034",
		style: 3
	}
], U = {
	low: [
		.5,
		.25,
		.15,
		.1
	],
	tall: [
		.1,
		.05,
		.55,
		.3
	],
	blueGlass: .6,
	brickRed: .65
}, W = (e) => e - Math.floor(e), G = (e) => Math.min(1, Math.max(0, e)), K = (e) => W(e * 37.71 + .293);
function q(e, t) {
	let n = t.tallH > t.lowH ? G((e - t.lowH) / (t.tallH - t.lowH)) : +(e >= t.tallH);
	return U.low.map((e, t) => e * (1 - n) + U.tall[t] * n);
}
function J(e, t) {
	let n = K(e.seed);
	if (e.glass) return n < U.blueGlass ? 4 : 5;
	if (e.brick) return n < U.brickRed ? 0 : 1;
	let r = q(e.height, t), i = 0;
	for (let e = 0; e < r.length; e++) if (i += r[e], n < i) return e;
	return r.length - 1;
}
function Y(e, t) {
	return !t.enabled || !(t.palette >= .5) || e.worship ? null : H[J({
		glass: !1,
		brick: e.material === 1,
		height: e.height,
		seed: e.seed
	}, t)].wall;
}
var X = (e) => W(e * 59.37 + .711);
function Z(e, t) {
	if (!t.enabled || !t.glassByHeight || e.tagged || e.historic || e.worship || e.drawnRoof) return !1;
	let n = t.tallH > t.lowH ? G((e.height - t.lowH) / (t.tallH - t.lowH)) : +(e.height >= t.tallH);
	return X(e.seed) < G(t.glassShare) * n;
}
function Q(e, t, n, r) {
	return r.enabled && r.railing && !!e && t >= r.railingFromH && !!n && Math.min(n[0], n[1]) >= 6;
}
var $ = .05;
function ee(e, t, n) {
	let r = -(t - $) / 2, i = r - $, a = (e) => [
		[r, e - $],
		[r, e],
		[i, e],
		[i, e - $],
		[r, e - $]
	];
	return [a(e + n), a(e + n / 2)];
}
function te(e, t, n, r, i = 60) {
	let a = [];
	for (let o = 0; o < e.length - 1 && a.length < i; o++) {
		let [s, c] = e[o], [l, u] = e[o + 1], d = l - s, f = u - c, p = Math.hypot(d, f);
		if (p < .05 || r?.[o]) continue;
		let m = d / p, h = f / p, g = t > 0 ? Math.max(1, Math.floor(p / t)) : 1, _ = p / g;
		for (let e = 0; e < g && a.length < i; e++) {
			let t = Math.min(p, e * _ + n);
			a.push({
				x: s + m * t - h * n,
				y: c + h * t + m * n,
				angle: Math.atan2(f, d)
			});
		}
	}
	return a;
}
function ne(e, t, n) {
	let r = e.filter((e) => Number.isFinite(e) && e > 0).sort((e, t) => t - e);
	if (!r.length || !(t > 0)) return Infinity;
	let i = Math.max(1, Math.round(r.length * Math.min(1, t)));
	return Math.max(n, r[i - 1]);
}
function re(e, t, n, r) {
	return r.enabled && r.aviation > 0 && n && e >= t;
}
var ie = (e) => 3 + 4 * W(e * 53.9 + .61);
export { b as A, k as C, w as D, C as E, a as F, f as I, v as L, d as M, o as N, n as O, h as P, y as R, P as S, x as T, R as _, Z as a, z as b, te as c, Y as d, T as f, N as g, D as h, ne as i, m as j, r as k, ee as l, B as m, H as n, ie as o, I as p, re as r, Q as s, V as t, J as u, O as v, S as w, F as x, E as y };
