import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { n as t, r as n } from "./suncalc-dIwAZAEE.js";
import { i as r, o as i } from "./time-DD9ivmcf.js";
function a(e, t, r, i = 10) {
	let a = Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()), o = [];
	for (let e = 0; e < 1440; e += i) {
		let i = new Date(a + e * 6e4), s = n(i, t, r);
		if (s.altitude <= 0) continue;
		let c = s.altitude * Math.PI / 180, l = s.azimuth * Math.PI / 180, u = Math.cos(c);
		o.push({
			t: i,
			alt: s.altitude,
			v: [
				Math.sin(l) * u,
				Math.sin(c),
				-Math.cos(l) * u
			]
		});
	}
	return o;
}
var o = (e) => [new Date(Date.UTC(e.getUTCFullYear(), 5, 21)), new Date(Date.UTC(e.getUTCFullYear(), 11, 21))], s = Math.PI / 180, c = 1737.4, l = 6378.14;
function u(e) {
	let t = (e.getTime() - Date.UTC(e.getUTCFullYear(), 0, 1)) / 864e5;
	return .26656 / (1 - .01671 * Math.cos(2 * Math.PI * (t - 3) / 365.25));
}
function d(e, t, n) {
	if (e >= t + n) return 0;
	if (e <= Math.abs(n - t)) return n >= t ? 1 : n * n / (t * t);
	let r = t * t * Math.acos((e * e + t * t - n * n) / (2 * e * t)), i = n * n * Math.acos((e * e + n * n - t * t) / (2 * e * n)), a = .5 * Math.sqrt((-e + t + n) * (e + t - n) * (e - t + n) * (e + t + n));
	return Math.min(1, (r + i - a) / (Math.PI * t * t));
}
function f(e, r, i) {
	let a = n(e, r, i), o = t(e, r, i), f = Math.acos(Math.min(1, Math.sin(a.altitude * s) * Math.sin(o.altitude * s) + Math.cos(a.altitude * s) * Math.cos(o.altitude * s) * Math.cos((a.azimuth - o.azimuth) * s))) / s, p = u(e), m = Math.asin(c / (o.distance - l * Math.sin(Math.max(0, o.altitude) * s))) / s, h = ((o.azimuth - a.azimuth) % 360 + 540) % 360 - 180, g = a.altitude > -1;
	return {
		obscured: g ? d(f, p, m) : 0,
		magnitude: g && f < p + m ? (p + m - f) / (2 * p) : 0,
		dx: h * Math.cos(a.altitude * s) / p,
		dy: (o.altitude - a.altitude) / p,
		moon: m / p,
		sunAltitude: a.altitude
	};
}
function p(e, r, i) {
	let a = Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()), o = !1;
	for (let e = 0; e < 24 && !o; e++) {
		let s = new Date(a + e * 36e5), c = n(s, r, i), l = t(s, r, i);
		Math.abs(c.altitude - l.altitude) < 15 && Math.abs(((c.azimuth - l.azimuth) % 360 + 540) % 360 - 180) < 20 && (o = !0);
	}
	if (!o) return null;
	let s = null, c = null, l = null;
	for (let e = 0; e < 1440; e++) {
		let t = new Date(a + e * 6e4), n = f(t, r, i);
		n.obscured <= 0 || (c ??= t, l = t, (!s || n.obscured > s.obscured) && (s = {
			start: t,
			max: t,
			end: t,
			obscured: n.obscured,
			magnitude: n.magnitude
		}));
	}
	return s && c && l ? {
		...s,
		start: c,
		end: l
	} : null;
}
var m = /* @__PURE__ */ e({
	SUN_ARC: () => h,
	domePoint: () => _,
	sunArcs: () => y,
	sunDiscs: () => x
}), h = {
	enabled: !1,
	radius: 900,
	solstices: !0,
	phaseStep: 10
}, g = Math.PI / 180;
function _(e, t, n) {
	let r = Math.cos(e * g);
	return [
		Math.sin(t * g) * r * n,
		Math.cos(t * g) * r * n,
		Math.sin(e * g) * n
	];
}
var v = (e, t) => [
	e[0] * t,
	-e[2] * t,
	e[1] * t
];
function y(e, t, n, i, s) {
	let c = r(`${e}T12:00`, i);
	return {
		day: a(c, t, n, 5).map((e) => v(e.v, s.radius)),
		solstices: s.solstices ? o(c).map((e) => a(e, t, n, 5).map((e) => v(e.v, s.radius))) : []
	};
}
var b = (e, t, n) => {
	let r = f(e, t, n);
	return r.obscured > 0 ? {
		dx: r.dx,
		dy: r.dy,
		r: r.moon,
		obscured: r.obscured
	} : null;
};
function x(e, t, a, o, s) {
	let c = e.slice(0, 10), l = [];
	for (let e = 0; e < 24; e++) {
		let i = String(e).padStart(2, "0"), u = r(`${c}T${i}:00`, o), d = n(u, t, a);
		d.altitude <= 0 || l.push({
			at: _(d.altitude, d.azimuth, s.radius),
			label: i,
			moon: b(u, t, a),
			kind: "hour"
		});
	}
	let u = p(r(`${c}T12:00`, o), t, a);
	if (u && i(u.max, o).date === c) for (let e = u.start.getTime(); e <= u.end.getTime(); e += s.phaseStep * 6e4) {
		let r = new Date(e), i = n(r, t, a);
		l.push({
			at: _(i.altitude, i.azimuth, s.radius),
			label: "",
			moon: b(r, t, a),
			kind: "phase"
		});
	}
	let d = r(e, o), f = n(d, t, a);
	return f.altitude > 0 && l.push({
		at: _(f.altitude, f.azimuth, s.radius),
		label: "",
		moon: b(d, t, a),
		kind: "now"
	}), l;
}
export { m as n, f as r, h as t };
