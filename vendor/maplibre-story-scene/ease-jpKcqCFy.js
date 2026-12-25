import { t as e } from "./ease-DKFAM0fu.js";
var t = (e) => e.steps.reduce((e, t) => e + t.duration, 0);
function n(e, t) {
	let n = 0;
	for (let r = 0; r < e.steps.length; r++) {
		let i = e.steps[r].duration;
		if (t < n + i || r === e.steps.length - 1) return {
			i: r,
			start: n,
			d: i
		};
		n += i;
	}
	return {
		i: 0,
		start: 0,
		d: e.steps[0]?.duration ?? 0
	};
}
var r = (e) => e > 0 ? e < 1 ? e : 1 : 0, i = {
	overshoot: 0,
	bounces: 1
};
function a(t, n = {}) {
	let a = r(t);
	if (a === 0 || a === 1) return a;
	let o = Math.max(0, Math.min(.9, n.overshoot ?? i.overshoot));
	if (o < 1e-4) return e.out(a);
	let c = (Math.max(1, Math.round(n.bounces ?? i.bounces)) + .5) * Math.PI;
	return 1 - Math.exp(-s(o) * c * a) * Math.cos(c * a);
}
var o = /* @__PURE__ */ new Map();
function s(e) {
	let t = o.get(e);
	if (t !== void 0) return t;
	let n = 0, r = 20;
	for (let i = 0; i < 48; i++) t = (n + r) / 2, Math.exp(-t * (Math.PI - Math.atan(t))) / Math.sqrt(1 + t * t) > e ? n = t : r = t;
	return t = (n + r) / 2, o.size < 256 && o.set(e, t), t;
}
var c = (e, t = {}) => 1 - a(1 - e, t), l = (e) => 1 - (1 + 7 * e) * Math.exp(-7 * e);
function u(e, t = {}) {
	let n = r(e);
	return n === 0 || n === 1 ? n : (t.overshoot ?? 0) >= 1e-4 ? a(n, t) : l(n) / l(1);
}
function d(t, n, i = {}) {
	let o = r(n);
	return t === "settle" ? a(o, i) : t === "spring" ? u(o, i) : t === "anticipate" ? c(o, i) : (e[t] ?? e.out)(o);
}
var f = (e, t, n) => n > 0 ? r((e - t) / n) : +(e >= t);
export { u as a, a as i, d as n, n as o, f as r, t as s, r as t };
