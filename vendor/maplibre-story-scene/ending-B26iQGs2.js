import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { n as t, t as n } from "./ease-DnG5EtKC.js";
var r = {
	fromDay: 4,
	fly: 11,
	lineOut: 2.2
}, i = (e) => (e.day ?? 0) >= r.fromDay && !String(e.place ?? "").startsWith("manhattan"), a = (e) => e.clip?.endingFly ?? (i(e) ? r.fly : void 0), o = (e, t) => e.clip?.lineOut ?? (i(e) ? r.lineOut : t), s = (e) => e.clip?.endingTheme ?? e.theme, c = (e) => {
	let t = e.steps.filter((e) => e.clip !== !1).at(-1);
	return !!t?.theme && t.theme !== s(e);
}, l = (e) => e.clip?.ending === "cut", u = .6435011087932844, d = 85.051129, f = 512, p = (e = u) => .5 / Math.tan(e / 2), m = (e, t) => f * 2 ** e / (2 * Math.PI) / Math.cos(Math.min(Math.abs(t), d) * Math.PI / 180), h = (e, t) => t * e / Math.sqrt(t * t + 2 * t * e), g = (e, t) => (e * e + e * Math.hypot(e, t)) / t;
function _(e, t, n, r = n, i = u) {
	let a = m(e, t), o = p(i) * n, s = r / n;
	return {
		R: a,
		c: o,
		px: s,
		outline: s * h(a, o),
		eye: 1 + o / a
	};
}
function v(e, t, n, r = u) {
	let i = g(e, p(r) * t);
	return Math.log2(i * 2 * Math.PI * Math.cos(Math.min(Math.abs(n), d) * Math.PI / 180) / f);
}
var y = (e) => Math.abs(e[4] ?? 0) <= 1 && Math.abs(((e[3] ?? 0) % 360 + 540) % 360 - 180) <= .01, b = /* @__PURE__ */ e({
	ENDING: () => x,
	HANDOVER: () => S,
	TURN_BY: () => L,
	centreAt: () => F,
	endingAt: () => N,
	endingEaseOf: () => A,
	endingFadeOf: () => j,
	endingFlyOf: () => k,
	endingLength: () => M,
	flyOutCam: () => I,
	flyOutPadding: () => R,
	globeRadiusAt: () => w,
	globeZoom: () => P,
	handoverAt: () => C
}), x = {
	fly: 2.5,
	fade: .5,
	hold: 3,
	cardsOut: .5,
	ringIn: .6,
	textIn: .5,
	thumbAt: .3,
	thumbIn: .5
}, S = {
	from: .9,
	to: .4
};
function C(e, t, r, i = n.inOut, a, o) {
	let s = i(D(e)), c = o === void 0 ? Math.max(0, (t - r) * (1 - s)) : Math.max(0, o - r), l = a ? E(T(a.r0, a.c) * 2 ** c, a.c) / a.r0 : 2 ** c, u = O((S.from - c) / (S.from - S.to));
	return {
		card: u,
		map: u >= 1 ? 0 : 1,
		scale: l,
		e: s
	};
}
function w(e, t, n) {
	return _(e, n, t).outline;
}
var T = g, E = h, D = (e) => Math.min(1, Math.max(0, e)), O = (e) => {
	let t = D(e);
	return t * t * (3 - 2 * t);
}, k = (e) => a(e) ?? x.fly, A = (e) => a(e) === void 0 ? n.inOut : t, j = (e) => {
	let t = Number(e.clip?.endingFade);
	return e.clip?.ending === "cut" && t > 0 ? Math.min(3, t) : 0;
}, M = (e, t, n = x.fly, r = 0) => (t === "fly" ? n + x.fade : t === "cut" ? Math.max(0, r) : 0) + e;
function N(e, t, n, r = x.fly, i = 0) {
	if (n === "still") return {
		fly: null,
		cards: 0,
		card: 1,
		ring: 1,
		text: 1,
		thumb: 1,
		hold: Math.min(e, t)
	};
	let a = n === "fly" ? r + x.fade : n === "cut" ? Math.max(0, i) : 0;
	if (n === "cut" && e < a) return {
		fly: null,
		cards: 1,
		card: O(e / a),
		ring: 0,
		text: 0,
		thumb: 0,
		hold: 0
	};
	let o = n === "fly" ? 1 - O(e / x.cardsOut) : 0;
	if (n === "fly" && e < r) return {
		fly: D(e / r),
		cards: o,
		card: 0,
		ring: 0,
		text: 0,
		thumb: 0,
		hold: 0
	};
	if (n === "fly" && e < a) return {
		fly: null,
		cards: 0,
		card: 1,
		ring: 0,
		text: 0,
		thumb: 0,
		hold: 0
	};
	let s = Math.min(Math.max(0, e - a), t);
	return {
		fly: null,
		cards: 0,
		card: 1,
		ring: O(s / x.ringIn),
		text: O(s / x.textIn),
		thumb: O((s - x.thumbAt) / x.thumbIn),
		hold: s
	};
}
function P(e, t, n) {
	return v(e, t, n);
}
function F(e, t, n, r) {
	return {
		top: Math.max(0, 2 * e - t),
		bottom: Math.max(0, t - 2 * e),
		left: n === void 0 || !r ? 0 : Math.max(0, 2 * n - r),
		right: n === void 0 || !r ? 0 : Math.max(0, r - 2 * n)
	};
}
function I(e, t, r, i = n.inOut) {
	let a = i(D(r)), o = (0 - e[3] + 540) % 360 - 180, s = Math.min(1, a / L);
	return [
		e[0] + (t[0] - e[0]) * a,
		e[1] + (t[1] - e[1]) * a,
		e[2] + (t[2] - e[2]) * a,
		(e[3] + o * s + 360) % 360,
		e[4] * (1 - s)
	];
}
var L = .9;
function R(e, t, r = n.inOut) {
	let i = r(D(t));
	return {
		top: e.top * i,
		bottom: e.bottom * i,
		left: (e.left ?? 0) * i,
		right: (e.right ?? 0) * i
	};
}
export { l as _, k as a, P as c, _ as d, y as f, s as g, c as h, j as i, d as l, i as m, S as n, M as o, v as p, A as r, b as s, x as t, p as u, o as v };
