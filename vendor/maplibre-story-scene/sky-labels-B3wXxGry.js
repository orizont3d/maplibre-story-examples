import { n as e } from "./globe-math-DRWM7NY1.js";
var t = {
	enabled: !1,
	from: -4,
	full: -12,
	glow: .35,
	moonDisc: !0,
	glint: !1,
	boost: 1,
	twinkle: .15,
	figures: !1,
	realistic: !1
};
function n(e) {
	let t = Math.sin(e[0] * 127.1 + e[1] * 311.7 + e[2] * 74.7) * 43758.5453;
	return (t - Math.floor(t)) * Math.PI * 2;
}
function r(e, n = t) {
	if (!(n.from > n.full)) return +(e <= n.from);
	let r = Math.max(0, Math.min(1, (n.from - e) / (n.from - n.full)));
	return r * r * (3 - 2 * r);
}
var i = Math.PI / 180, a = (t, n) => ((e(t) + n) % 360 + 360) % 360;
function o(e, t, n, r) {
	let a = (n - e * 15) * i, o = t * i, s = r * i, c = Math.cos(o) * Math.cos(a), l = -Math.cos(o) * Math.sin(a), u = Math.sin(o);
	return [
		l,
		c * Math.cos(s) + u * Math.sin(s),
		-(-c * Math.sin(s) + u * Math.cos(s))
	];
}
var s = (e) => Math.asin(Math.max(-1, Math.min(1, e[1]))) / i;
function c(e) {
	if (e === null || Number.isNaN(e)) return 5.5;
	let t = Math.max(0, Math.min(1, (e - .04) / .5));
	return Math.round((6.4 - 3.4 * Math.sqrt(t)) * 10) / 10;
}
function l(e, t) {
	return t <= 0 ? Infinity : e + .2 * (1 / (Math.sin(t * i) + .50572 * (t + 6.07995) ** -1.6364) - 1);
}
var u = {
	enabled: !1,
	stars: 8,
	constellations: 6,
	maxMagnitude: 2.1,
	minAltitude: 12,
	separation: 6,
	starCap: 0
}, d = "#eef4ff", f = "#070a12", p = {
	star: 13,
	constellation: 12,
	gap: 9
}, m = [
	{
		name: "Sirius",
		ra: 6.7525,
		dec: -16.716,
		mag: -1.46
	},
	{
		name: "Canopus",
		ra: 6.3992,
		dec: -52.696,
		mag: -.74
	},
	{
		name: "Arcturus",
		ra: 14.261,
		dec: 19.182,
		mag: -.05
	},
	{
		name: "Vega",
		ra: 18.6156,
		dec: 38.784,
		mag: .03
	},
	{
		name: "Capella",
		ra: 5.2782,
		dec: 45.998,
		mag: .08
	},
	{
		name: "Rigel",
		ra: 5.2423,
		dec: -8.202,
		mag: .13
	},
	{
		name: "Procyon",
		ra: 7.655,
		dec: 5.225,
		mag: .34
	},
	{
		name: "Achernar",
		ra: 1.6286,
		dec: -57.237,
		mag: .46
	},
	{
		name: "Betelgeuse",
		ra: 5.9195,
		dec: 7.407,
		mag: .5
	},
	{
		name: "Hadar",
		ra: 14.0637,
		dec: -60.373,
		mag: .61
	},
	{
		name: "Altair",
		ra: 19.8464,
		dec: 8.868,
		mag: .77
	},
	{
		name: "Aldebaran",
		ra: 4.5987,
		dec: 16.509,
		mag: .85
	},
	{
		name: "Antares",
		ra: 16.4901,
		dec: -26.432,
		mag: 1.06
	},
	{
		name: "Spica",
		ra: 13.4199,
		dec: -11.161,
		mag: .98
	},
	{
		name: "Pollux",
		ra: 7.7553,
		dec: 28.026,
		mag: 1.14
	},
	{
		name: "Fomalhaut",
		ra: 22.9608,
		dec: -29.622,
		mag: 1.16
	},
	{
		name: "Deneb",
		ra: 20.6905,
		dec: 45.28,
		mag: 1.25
	},
	{
		name: "Regulus",
		ra: 10.1395,
		dec: 11.967,
		mag: 1.35
	},
	{
		name: "Adhara",
		ra: 6.9771,
		dec: -28.972,
		mag: 1.5
	},
	{
		name: "Castor",
		ra: 7.5767,
		dec: 31.888,
		mag: 1.58
	},
	{
		name: "Shaula",
		ra: 17.5601,
		dec: -37.104,
		mag: 1.62
	},
	{
		name: "Bellatrix",
		ra: 5.4189,
		dec: 6.35,
		mag: 1.64
	},
	{
		name: "Elnath",
		ra: 5.4382,
		dec: 28.608,
		mag: 1.65
	},
	{
		name: "Alnilam",
		ra: 5.6036,
		dec: -1.202,
		mag: 1.69
	},
	{
		name: "Alioth",
		ra: 12.9005,
		dec: 55.96,
		mag: 1.76
	},
	{
		name: "Dubhe",
		ra: 11.0621,
		dec: 61.751,
		mag: 1.79
	},
	{
		name: "Mirfak",
		ra: 3.4054,
		dec: 49.861,
		mag: 1.79
	},
	{
		name: "Alkaid",
		ra: 13.7923,
		dec: 49.313,
		mag: 1.85
	},
	{
		name: "Alhena",
		ra: 6.6285,
		dec: 16.399,
		mag: 1.93
	},
	{
		name: "Polaris",
		ra: 2.5303,
		dec: 89.264,
		mag: 1.97
	},
	{
		name: "Alphard",
		ra: 9.4598,
		dec: -8.659,
		mag: 1.99
	},
	{
		name: "Hamal",
		ra: 2.1196,
		dec: 23.462,
		mag: 2.01
	},
	{
		name: "Alpheratz",
		ra: .1398,
		dec: 29.09,
		mag: 2.06
	},
	{
		name: "Mirach",
		ra: 1.1622,
		dec: 35.621,
		mag: 2.07
	},
	{
		name: "Kochab",
		ra: 14.8451,
		dec: 74.155,
		mag: 2.07
	},
	{
		name: "Rasalhague",
		ra: 17.5822,
		dec: 12.56,
		mag: 2.08
	},
	{
		name: "Algol",
		ra: 3.1361,
		dec: 40.956,
		mag: 2.09
	},
	{
		name: "Denebola",
		ra: 11.8177,
		dec: 14.572,
		mag: 2.14
	},
	{
		name: "Mizar",
		ra: 13.3988,
		dec: 54.925,
		mag: 2.23
	},
	{
		name: "Schedar",
		ra: .6751,
		dec: 56.537,
		mag: 2.24
	}
], h = Math.PI / 180;
function g(e, t, n, r) {
	let i = Math.sin(t * h) * Math.sin(r * h) + Math.cos(t * h) * Math.cos(r * h) * Math.cos((e - n) * 15 * h);
	return Math.acos(Math.max(-1, Math.min(1, i))) / h;
}
var _ = (e, t) => Math.acos(Math.max(-1, Math.min(1, e[0] * t[0] + e[1] * t[1] + e[2] * t[2]))) / h;
function v(e, t, n, r) {
	let i = -1;
	for (let a = 0; a < e.count; a++) Math.abs(e.dec[a] - n) > r || g(e.ra[a], e.dec[a], t, n) > r || (i < 0 || e.mag[a] < e.mag[i]) && (i = a);
	return i;
}
function y(e, t = m) {
	let n = [];
	for (let r of t) {
		let t = v(e, r.ra, r.dec, .25);
		t >= 0 && Math.abs(e.mag[t] - r.mag) <= .5 && n.push({
			name: r.name,
			index: t
		});
	}
	return n;
}
var b = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakMap();
function S(e, t) {
	let n = x.get(e);
	n || (n = /* @__PURE__ */ new WeakMap(), x.set(e, n));
	let r = n.get(t);
	return r || (r = e.map((e) => {
		let n = Infinity;
		for (let r of e.lines) for (let [e, i] of r) {
			let r = v(t, e, i, .1);
			r >= 0 && t.mag[r] < n && (n = t.mag[r]);
		}
		return n;
	}), n.set(t, r)), r;
}
function C(e, t, n, r = u) {
	if (!r.enabled || !e) return [];
	let i = a(n.when, n.lng), d = Math.min(c(n.glow), r.starCap > 0 ? r.starCap : Infinity), f = (e) => (Math.atan2(e[0], -e[2]) / h + 360) % 360, p = (e, t) => e.magnitude - t.magnitude || (e.name < t.name ? -1 : 1), m = b.get(e);
	m || (m = y(e), b.set(e, m));
	let g = [];
	for (let t of m) {
		let a = o(e.ra[t.index], e.dec[t.index], i, n.lat), c = s(a);
		if (c < r.minAltitude) continue;
		let u = l(e.mag[t.index], c);
		u > Math.min(d, r.maxMagnitude) || g.push({
			kind: "star",
			name: t.name,
			v: a,
			altitude: c,
			azimuth: f(a),
			magnitude: u
		});
	}
	let v = [];
	if (t && r.constellations > 0) {
		let a = S(t, e);
		t.forEach((e, t) => {
			let c = o(e.label[0], e.label[1], i, n.lat), u = s(c);
			if (u < r.minAltitude) return;
			let p = l(a[t], u);
			if (!(p <= d)) return;
			let m = 0, h = 0;
			for (let t of e.lines) for (let [e, r] of t) h++, o(e, r, i, n.lat)[1] > 0 && m++;
			!h || m * 2 <= h || v.push({
				kind: "constellation",
				name: e.name,
				v: c,
				altitude: u,
				azimuth: f(c),
				magnitude: p
			});
		});
	}
	let x = [], C = (e, t) => {
		let n = 0;
		for (let i of e.sort(p)) {
			if (n >= t) break;
			x.some((e) => _(e.v, i.v) < r.separation) || (x.push(i), n++);
		}
	};
	return C(g, Math.max(0, Math.floor(r.stars))), C(v, Math.max(0, Math.floor(r.constellations))), x;
}
export { C as a, c, t as d, n as f, u as i, a as l, d as n, s as o, r as p, p as r, o as s, f as t, l as u };
