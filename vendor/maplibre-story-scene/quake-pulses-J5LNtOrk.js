import { o as e } from "./time-DD9ivmcf.js";
var t = [
	"final",
	"initial",
	"alert"
];
function n(e) {
	let t = e.flatMap((e) => [e.value, ...e.range ?? []]), n = Math.min(5, Math.floor(Math.min(...t, 5) * 2) / 2), r = Math.max(7, Math.ceil(Math.max(...t, 7) * 2) / 2), i = [];
	for (let e = n; e <= r + 1e-9; e += .5) i.push(Math.round(e * 10) / 10);
	return {
		lo: n,
		hi: r,
		ticks: i
	};
}
var r = (e, t) => e.filter((e) => e.kind === t), i = (e, t) => Math.round(t - e);
function a(e, t, n) {
	for (let r = 1; r < t.length; r++) if (n >= t[r - 1] && n <= t[r]) {
		let i = t[r] === t[r - 1] ? 0 : (n - t[r - 1]) / (t[r] - t[r - 1]);
		return e[r - 1] + i * (e[r] - e[r - 1]);
	}
	return null;
}
var o = Math.sqrt(10), s = (e, t) => t * o ** ((e - 4) / 2);
function c(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})/.exec(e);
	if (!t) return NaN;
	let n = +t[1], r = Date.UTC(n, t[2] - 1, +t[3]), i = Date.UTC(n, 0, 1), a = Date.UTC(n + 1, 0, 1);
	return n + (r - i) / (a - i);
}
function l(e, t) {
	return !Number.isFinite(e) || e < t[0] - 1e-9 || e > t[1] + 1e-9 ? null : (e - t[0]) / Math.max(1e-9, t[1] - t[0]) * 2 * Math.PI;
}
var u = [60, 200], d = (e, t, n) => t + (Math.min(u[1], Math.max(u[0], e)) - u[0]) / (u[1] - u[0]) * (n - t);
function f(e) {
	let t = [];
	for (let n = Math.ceil(e[0] / 10) * 10; n <= e[1]; n += 10) t.push(n);
	return t;
}
var p = 1800, m = 5e3, h = (e, t) => ({
	r: t + 3 + e * 14,
	opacity: Math.max(0, 1 - e) * .9
}), g = {
	speed: 2.5,
	k: 200,
	cameraZ: 18,
	globe: 5.5,
	shell: .99,
	fovDeg: 45,
	alpha: .1,
	phase: .01
}, ee = (e) => e.lead + Math.max(.001, e.run) + Math.max(0, e.rise) + Math.max(0, e.fall) + Math.max(0, e.gap);
function _(e, t) {
	if (e === null) return {
		run: 1,
		today: 1,
		runDone: 1
	};
	let n = (n) => E((e - n) / Math.max(.001, t.rise));
	return {
		run: t.present ? 1 : n(t.lead),
		today: n(ee(t)),
		runDone: t.present ? 1 : n(t.lead + Math.max(.001, t.run))
	};
}
var v = (e) => e === "ro" ? "mai luminos = mai puternic" : "brighter = stronger", y = {
	enabled: !1,
	size: 2.6,
	lead: .2,
	run: 2,
	rise: .25,
	fall: .9,
	glow: .35,
	halo: 3,
	rest: 1,
	gap: .1,
	ring: 3,
	present: !0,
	color: "",
	lastColor: "",
	legend: !0,
	own: !0,
	flames: !1,
	flamePx: g.k / (g.cameraZ - g.shell * g.globe),
	flamePhase: 0,
	flamePeak: 0,
	flameSteady: 0,
	flameAlpha: g.alpha,
	flameOwnAlpha: g.alpha
}, b = (e) => e.ui?.["quake-magnitude"] || "#ff0000", x = (e, t) => t.flames && e?.global_all?.length ? e.global_all : e?.global ?? [];
function S(e, t, n) {
	let r = w(e, t);
	return n.own || r < 0 ? {
		events: e,
		last: r
	} : {
		events: e.filter((e, t) => t !== r),
		last: -1
	};
}
var C = (e, t) => s(e, t.size);
function w(e, t) {
	let n = t ? Date.parse(t.time_utc) : NaN;
	return !t || !Number.isFinite(n) ? -1 : e.findIndex((e) => Math.abs(e[0] - t.lon) < .5 && Math.abs(e[1] - t.lat) < .5 && Math.abs(e[4] - n) < 6e4);
}
function T(e, t, n) {
	let r = e.map((e) => e[4]), i = Math.min(...r), a = Math.max(...r), o = Math.max(1, a - i), s = Math.max(.001, n.run), c = Math.max(0, n.rise) + Math.max(0, n.fall), l = e.map((e, r) => r === t ? n.lead + s + c + Math.max(0, n.gap) : n.lead + (e[4] - i) / o * s), u = e.map(() => !1), d = /* @__PURE__ */ new Map();
	for (let n of e.map((e, t) => t).filter((e) => e !== t).sort((e, t) => l[e] - l[t] || e - t)) {
		let t = e[n], r = `${Math.floor(t[0] / 6)}|${Math.floor(t[1] / 6)}`, i = d.get(r) ?? [];
		i.filter((e) => l[n] - e < 1).length >= 3 ? u[n] = !0 : (i.push(l[n]), d.set(r, i));
	}
	let f = t >= 0 ? l[t] : n.lead + s;
	return {
		at: l,
		soft: u,
		last: t,
		factor: e.length ? o / 1e3 / s : 0,
		days: Math.round(o / 864e5),
		end: f + c
	};
}
var E = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function D(e, t = [
	5,
	6,
	7
]) {
	return t.map((t) => ({
		mag: t,
		r: C(t, e)
	}));
}
function O(e, t, n) {
	let r = o.toFixed(1), i = String(Math.round(t.run * 10) / 10), a = e.days >= 730 ? Math.round(e.days / 365.25) : 0;
	return n === "ro" ? {
		law: `Aria x${r.replace(".", ",")} pe unitate de magnitudine`,
		time: `${a ? `${a} de ani` : `${e.days} de zile`} în ${i.replace(".", ",")} s`
	} : {
		law: `Area x${r} per magnitude unit`,
		time: `${a ? `${a} years` : `${e.days} days`} in ${i} s`
	};
}
function k(e) {}
var A = null, j = () => A, M = {
	...y,
	size: 2.2,
	glow: .22,
	halo: 2.2,
	labelMag: 6.9,
	labelKm: 62,
	refRing: !1,
	hold: 0,
	holdToday: 0,
	timeline: !1,
	cards: !1
};
function N(t, n, r) {
	let i = Date.parse(t);
	if (!Number.isFinite(i)) return "";
	let [a, o, s] = (r ? e(new Date(i), r).date : new Date(i).toISOString().slice(0, 10)).split("-").map(Number);
	return n === "ro" ? `${s} ${[
		"ian.",
		"feb.",
		"mar.",
		"apr.",
		"mai",
		"iun.",
		"iul.",
		"aug.",
		"sept.",
		"oct.",
		"nov.",
		"dec."
	][o - 1]} ${a}` : `${[
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	][o - 1]} ${s}, ${a}`;
}
function P(e, t, n) {
	if (t === null || t >= e.sweepEnd) return e.t1;
	let r = Math.max(.001, n.run), i = Math.max(0, n.hold), a = Math.max(1, e.t1 - e.t0), o = 0;
	for (let n of e.stops) {
		if (t < n.at) break;
		if (t < n.at + i) return n.ms;
		o += i;
	}
	return Math.min(e.t1, Math.max(e.t0, e.t0 + (t - n.lead - o) / r * a));
}
function F(e, t, n) {
	if (e === null) return 0;
	let r = n.hold > 0 ? n.hold : 1.2, i = e - t;
	return E(i / .15) * (1 - E((i - (r - .2)) / .2));
}
function I(e, t, n) {
	if (e === null || t === null || !(n.holdToday > 0)) return 0;
	let r = e - t;
	return E(r / .25) * (1 - E((r - .25) / n.holdToday));
}
function L(e, t) {
	let n = (e, n) => t === "ro" ? e.toFixed(n).replace(".", ",") : e.toFixed(n), r = [N(`${e.date.slice(0, 10)}T12:00:00Z`, t), `${e.magType ? `${e.magType} ` : "M"}${n(e.mag, 1)}`];
	return Number.isFinite(e.depth) && r.push(t === "ro" ? `${n(e.depth, 0)} km adâncime` : `${n(e.depth, 0)} km deep`), r;
}
var R = null;
function z(e) {
	R = e;
}
function B(e) {
	if (e === null || !R) return e;
	let t = e - R.from;
	if (t <= 0) return 0;
	let n = Q?.timeline?.end ?? 0, r = R.until - R.from;
	return t * (n > r && r > .5 ? n / r : 1);
}
var V = .5, H = (e) => e === null ? 1 : Math.min(1, Math.max(0, e / V));
function U(e) {}
var W = null, G = () => W;
function K(e, t = q) {
	if (e === null) return [{
		inner: 0,
		outer: .5,
		alpha: t.waveAlpha * .5,
		s: .35
	}];
	if (e < 0) return [];
	let n = (e) => e - Math.floor(e), r = Math.max(1, t.wavePeriod);
	return [0, .5].filter((t) => t === 0 || e >= r / 2).map((i) => {
		let a = n(e / r + i);
		return {
			inner: .4 + a * .6,
			outer: .5 + a * .5,
			alpha: t.waveAlpha * (1 - a) * Math.min(1, a * 8),
			s: a
		};
	});
}
var q = {
	waveAlpha: .4,
	waveWidth: 1.5,
	wavePeriod: 3,
	waveFrom: 36,
	waveTo: 84
}, J = (e, t = q) => t.waveFrom + (Math.max(t.waveFrom, t.waveTo) - t.waveFrom) * Math.min(1, Math.max(0, e));
q.waveFrom, q.waveTo, q.wavePeriod;
var Y = null, X = /* @__PURE__ */ new Set();
function Z(e) {
	let t = B(e), n = t !== Y;
	if (Y = t, n) for (let e of X) e(t);
}
var Q = null, $ = /* @__PURE__ */ new WeakMap();
function te(e, t) {
	$.set(e, t);
}
var ne = () => Q;
export { u as A, h as B, P as C, N as D, I as E, f as F, l as H, d as I, a as L, p as M, m as N, G as O, r as P, n as R, U as S, b as T, c as U, i as V, O as _, F as a, z as b, K as c, B as d, _ as f, D as g, S as h, y as i, t as j, J as k, x as l, j as m, q as n, H as o, te as p, M as r, L as s, g as t, ne as u, T as v, v as w, k as x, Z as y, s as z };
