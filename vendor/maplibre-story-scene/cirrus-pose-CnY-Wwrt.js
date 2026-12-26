import { n as e } from "./follow-DNxfZVwQ.js";
var t = "classic", n = (e) => e === "cirrus" ? "cirrus" : t, r = {
	en: "Illustrative vehicle",
	ro: "Vehicul ilustrativ"
}, i = {
	wheelbase: 1.46,
	R: .33,
	tyreF: .06,
	tyreR: .07,
	tyreWF: .085,
	tyreWR: .1,
	ringR: .236,
	ringT: .012,
	bandR: .15,
	ticks: 12,
	glowR0: .15,
	glowR1: .3,
	rimLip: .012,
	disc: [.165, .215],
	width: .4,
	tailWidthK: .55,
	depth: .3,
	bevel: .05,
	seatZ: .8,
	tankZ: .98,
	bellyZ: .16,
	rotorSlowdown: 2.6,
	maxTriangles: 8e3,
	color: {
		body: "#1B2430",
		panel: "#2C3A4A",
		tyre: "#121418",
		rider: "#191C22",
		metal: "#AEB7C0",
		glass: "#0C1118",
		eye: "#FFB54A",
		cyan: "#22D3EE",
		orange: "#FF8A3D",
		beam: "#FFF4D6"
	},
	emissive: {
		ring: 1.4,
		ringDim: .35,
		spine: 1.25,
		eye: 1.5,
		tail: 1.8,
		dorsal: 1.3,
		glow: .9,
		halo: 1,
		eyeHalo: .45,
		trail: 1,
		beam: .32,
		pool: .35
	},
	lit: { day: .62 },
	sky: {
		dayZ: "#6F9CC8",
		dayH: "#D8E4EE",
		goldH: "#F2B27A",
		nightZ: "#070B14",
		nightH: "#1A2436",
		dayG: "#4A4E54",
		nightG: "#0A0C10",
		coat: .9,
		env: .85
	},
	shadow: {
		day: .62,
		night: .4,
		half: [.17, .98],
		r: .14
	},
	pulse: {
		period: 3,
		low: 1
	},
	beam: {
		length: 6,
		half0: .16,
		half1: 1.2
	},
	pool: {
		rx: .24,
		ry: .42
	},
	rim: {
		color: "#9ED8E6",
		strength: .45,
		power: 2.6
	},
	trail: {
		opacity: .5,
		taper: .25,
		height: .84,
		fade: 2,
		top: .12
	}
};
function a(e, t, n = i.R) {
	return [
		[n - t, -e * .8],
		[n - t * .55, -e],
		[n - t * .12, -e * .93],
		[n - .004, -e * .62],
		[n, -e * .2],
		[n, e * .2],
		[n - .004, e * .62],
		[n - t * .12, e * .93],
		[n - t * .55, e],
		[n - t, e * .8]
	];
}
function o(e) {
	let t = Math.abs(e) * Math.PI / 180, n = Math.sin(t), r = Math.cos(t), o = 0;
	for (let [e, t] of [[i.tyreWR, i.tyreR], [i.tyreWF, i.tyreF]]) for (let [s, c] of a(e, t)) o = Math.min(o, (i.R - s) * r - Math.abs(c) * n);
	return -o;
}
var s = (e, t = i.R) => e / t, c = (e) => s(e) / i.rotorSlowdown;
i.ticks;
var l = 110540, u = (e) => 111320 * Math.cos(e * Math.PI / 180), d = 9.81, f = .3, p = {
	n: 14,
	step: .5,
	behind: 1.1,
	width: .12,
	opacity: .7
};
function m(e, t, n = .3) {
	let r = e.length;
	if (r < 2) return {
		positions: /* @__PURE__ */ new Float32Array(),
		along: /* @__PURE__ */ new Float32Array(),
		side: /* @__PURE__ */ new Float32Array(),
		width: /* @__PURE__ */ new Float32Array(),
		dir: /* @__PURE__ */ new Float32Array()
	};
	let i = [], a = [], o = [], s = [], c = [], l = (i) => {
		let a = e[Math.max(0, i - 1)], o = e[Math.min(r - 1, i + 1)], s = o.x - a.x, c = o.y - a.y, l = (o.z ?? 0) - (a.z ?? 0), u = Math.hypot(s, c, l) || 1, d = i / (r - 1);
		return {
			t: d,
			w: t * (n + (1 - n) * d) / 2,
			d: [
				s / u,
				c / u,
				l / u
			]
		};
	}, u = (t, n) => {
		let r = e[t], { t: u, w: d, d: f } = l(t);
		i.push(r.x, r.y, r.z ?? 0), a.push(u), o.push(n), s.push(d), c.push(...f);
	};
	for (let e = 0; e < r - 1; e++) u(e, 1), u(e, -1), u(e + 1, 1), u(e + 1, 1), u(e, -1), u(e + 1, -1);
	return {
		positions: new Float32Array(i),
		along: new Float32Array(a),
		side: new Float32Array(o),
		width: new Float32Array(s),
		dir: new Float32Array(c)
	};
}
var h = (e) => (e + 540) % 360 - 180;
function g(t, n) {
	let r = e(t, n), i = u(t[0][1]);
	return [(r.lng - t[0][0]) * i, (r.lat - t[0][1]) * l];
}
function _(e, t, n, r = 20) {
	if (e.length < 2 || !(n > 0)) return 0;
	let i = g(e, t - 12), a = g(e, t), o = g(e, t + 12), s = Math.hypot(a[0] - i[0], a[1] - i[1]), c = Math.hypot(o[0] - a[0], o[1] - a[1]);
	if (s < 6 || c < 6) return 0;
	let l = Math.atan2(a[0] - i[0], a[1] - i[1]) * 180 / Math.PI, u = h(Math.atan2(o[0] - a[0], o[1] - a[1]) * 180 / Math.PI - l) * Math.PI / 180 / ((s + c) / 2), f = Math.atan2(n * n * u, d) * 180 / Math.PI;
	return Math.max(-r, Math.min(r, f));
}
function v(t, n, r = 0, i = 0) {
	let [a, o] = g(t, n), s = [];
	for (let c = p.n - 1; c >= 0; c--) {
		let l = p.behind + c * p.step;
		if (n - l < 0) continue;
		let [u, d] = g(t, n - l), f = i > 0 ? _(t, n - l, r) * Math.PI / 180 : 0, m = e(t, n - l).bearing * Math.PI / 180, h = i * Math.sin(f);
		s.push({
			x: u - a + Math.cos(m) * h,
			y: d - o - Math.sin(m) * h,
			z: i * Math.cos(f)
		});
	}
	return s;
}
export { m as a, r as c, o as d, a as f, v as i, n as l, p as n, i as o, s as p, _ as r, t as s, f as t, c as u };
