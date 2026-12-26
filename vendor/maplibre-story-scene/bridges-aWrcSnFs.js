var e = {
	enabled: !1,
	color: "",
	pierSpacing: 30,
	levelHeight: 6,
	parapets: !1,
	parapetHeight: 1.1,
	truss: !1,
	trussFrom: 120,
	trussNamed: !0,
	trussHeight: 9,
	trussColor: "#4d5560",
	never: !1
}, t = .3, n = (e) => e === "road" || e === "path" || e === "tram", r = {
	rail: {
		width: 6,
		lift: 1.5,
		viaductLift: 8
	},
	subway: {
		width: 8,
		lift: 1.5,
		viaductLift: 9
	},
	tram: {
		width: 6,
		lift: 1.5,
		viaductLift: 6
	},
	road: {
		width: 10,
		lift: 1.5,
		viaductLift: 7
	},
	path: {
		width: 4,
		lift: 1.2,
		viaductLift: 6
	}
};
function i(e, t, n, i) {
	let a = r[e];
	return (n === "viaduct" ? a.viaductLift : a.lift) + Math.max(0, t - 1) * i;
}
function a(e, t) {
	let n = [], r = t, i = 0;
	for (let a = 1; a < e.length; a++) {
		let [o, s] = e[a - 1], [c, l] = e[a], u = Math.hypot(c - o, l - s);
		for (; r <= i + u;) {
			let e = (r - i) / u;
			n.push([o + (c - o) * e, s + (l - s) * e]), r += t;
		}
		i += u;
	}
	return n.filter((n) => Math.hypot(n[0] - e[e.length - 1][0], n[1] - e[e.length - 1][1]) > t / 2);
}
var o = (e) => e.slice(1).reduce((t, n, r) => t + Math.hypot(n[0] - e[r][0], n[1] - e[r][1]), 0), s = (e) => !!e && /(^|[\s-])(pod(ul)?|bridge|br[uü]cke|pont[e]?|puente|h[ií]d)([\s,-]|$)/i.test(e);
function c(e, t, n) {
	return !n.truss || e.kind !== "road" && e.kind !== "rail" || !(t >= (n.trussFrom ?? 120)) ? !1 : n.trussNamed === !1 || s(e.name);
}
function l(e, t, n, r = 9, i = 60, a = {}) {
	let s = o(e), c = [];
	if (!(s > 2 * r) || !(n > 0)) return c;
	let l = Math.min(i, Math.max(4, Math.round(s / r))), u = [], d = 1, f = 0;
	for (let t = 0; t <= l; t++) {
		let n = t / l * s;
		for (; d < e.length - 1 && f + Math.hypot(e[d][0] - e[d - 1][0], e[d][1] - e[d - 1][1]) < n;) f += Math.hypot(e[d][0] - e[d - 1][0], e[d][1] - e[d - 1][1]), d++;
		let [r, i] = e[d - 1], [a, o] = e[d], c = Math.hypot(a - r, o - i) || 1, p = Math.min(1, Math.max(0, (n - f) / c));
		u.push({
			x: r + (a - r) * p,
			y: i + (o - i) * p,
			nx: -(o - i) / c,
			ny: (a - r) / c
		});
	}
	let p = (e) => e === 0 || e === l ? 0 : a.flat ? n : n * (.35 + e / l * 2.6 * (1 - e / l)), m = (e, t, n) => [
		u[e].x + u[e].nx * t,
		u[e].y + u[e].ny * t,
		n
	];
	for (let e of [-t / 2, t / 2]) for (let t = 0; t < l; t++) c.push({
		a: m(t, e, 0),
		b: m(t + 1, e, 0)
	}), c.push({
		a: m(t, e, p(t)),
		b: m(t + 1, e, p(t + 1))
	}), t > 0 && c.push({
		a: m(t, e, 0),
		b: m(t, e, p(t))
	}), t > 0 && t < l - 1 && c.push(t < l / 2 ? {
		a: m(t, e, p(t)),
		b: m(t + 1, e, 0)
	} : {
		a: m(t, e, 0),
		b: m(t + 1, e, p(t + 1))
	});
	if (a.struts !== !1) for (let e = 1; e < l; e++) c.push({
		a: m(e, -t / 2, p(e)),
		b: m(e, t / 2, p(e))
	});
	return c;
}
export { n as a, l as c, i, c as l, r as n, o, t as r, a as s, e as t };
