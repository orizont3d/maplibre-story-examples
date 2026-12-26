import { d as e } from "./ending-B26iQGs2.js";
var t = {
	globeS: 1.4,
	fadeS: .9,
	mapS: 2.5
}, n = { readyMaxS: 3 };
function r(t, n, r) {
	return e(t, r, n).outline;
}
var i = {
	enabled: !1,
	fadeAt: 1,
	fade: t.fadeS,
	edge: !0,
	ripple: 1.2,
	rippleSize: 64,
	through: !1,
	land: !0,
	bg: "#000000"
}, a = (e) => {
	let t = e?.fx?.artGlobe;
	return t?.enabled ? {
		...i,
		...t
	} : null;
}, o = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function s(e, t, n) {
	return r(e[2], n, e[1]) / (Math.max(t, n) / 2);
}
function c(e, t, n) {
	let r = (t) => s(e.camAt(t), e.w, e.h) >= 1;
	if (!(e.w > 0) || !(e.h > 0) || !(n >= t)) return null;
	if (r(t)) return t;
	let i = Math.max(1, Math.ceil((n - t) * 30));
	for (let e = 1; e <= i; e++) {
		let a = t + (n - t) * e / i;
		if (!r(a)) continue;
		let o = t + (n - t) * (e - 1) / i, s = a;
		for (; s - o > .001;) {
			let e = (o + s) / 2;
			r(e) ? s = e : o = e;
		}
		return s;
	}
	return null;
}
function l(e, t, n) {
	return 1 - o((s(e, t, n) - .8) / .17);
}
function u(e) {}
var d = (e, t, n = 5) => o((e - t) / .5) * (1 - o((e - n) / .5)), f = /* @__PURE__ */ new WeakMap();
function p(e, t, n, r, i) {
	if (!r.edge || !i) return r.fadeAt;
	let a = f.get(e);
	a || (a = /* @__PURE__ */ new Map(), f.set(e, a));
	let o = `${t}|${i.w}|${i.h}`, s = a.get(o);
	if (s === void 0) {
		let l = c(i, n, n + Math.max(0, e.steps[t].duration - .002));
		s = l === null ? r.fadeAt : l - n, a.set(o, s);
	}
	return s;
}
function m(e, t, n = !1, r) {
	let i = 0, s = null;
	for (let c = 0; c < e.steps.length; c++) {
		let l = e.steps[c], u = a(l), d = t < i + l.duration || c === e.steps.length - 1;
		if (u) {
			if (s ??= i, d) return {
				look: u,
				alpha: 1,
				clock: Math.max(0, t - s),
				after: null
			};
		} else {
			let l = s === null ? null : a(e.steps[c - 1]);
			if (d) {
				if (!l || n) return null;
				let a = t - i, u = 1 - o((a - p(e, c, i, l, r)) / Math.max(.001, l.fade));
				return u > 0 ? {
					look: l,
					alpha: u,
					clock: Math.max(0, t - s),
					after: a
				} : null;
			}
			s = null;
		}
		i += l.duration;
	}
	return null;
}
function h(e, t = !1, n) {
	let r = 0;
	for (let i = 0; i < e.steps.length; i++) {
		let o = a(e.steps[i]);
		if (r += e.steps[i].duration, o && i + 1 < e.steps.length && !a(e.steps[i + 1])) return t ? r : r + p(e, i + 1, r, o, n) + o.fade;
	}
	return null;
}
function g(e) {
	return !(e > 0) || e >= 1 ? null : {
		inner: .4 + e * .6,
		outer: .5 + e * .5
	};
}
function _(e, t, n = !1, r) {
	if (n) return null;
	let i = 0;
	for (let n = 0; n < e.steps.length; n++) {
		let o = e.steps[n], s = n > 0 && !a(o) ? a(e.steps[n - 1]) : null;
		if (t < i + o.duration || n === e.steps.length - 1) {
			if (!s || s.ripple <= 0) return null;
			let a = (t - i - p(e, n, i, s, r)) / s.ripple;
			return a > 0 && a < 1 ? {
				share: a,
				look: s
			} : null;
		}
		i += o.duration;
	}
	return null;
}
var v = (e, t) => .7 * Math.acos(1 / (1 + 1.5 * t / Math.max(1e-6, e)));
function y(e, t, n, r, i) {
	if (!(e > 0) || !(t > 0) || !(i > 0)) return null;
	let a = 1.5 * i, o = e / t, s = a;
	for (let c = 0; c < 3; c++) {
		if (n !== null && n > 0 && r > 0) {
			let e = o * Math.sin(r) - n, t = e > 1e-9 ? n * o * (1 - Math.cos(r)) / e : NaN;
			s = Number.isFinite(t) && t > .4 * i && t < 8 * i ? t : a;
		}
		o = e * (s + o * (1 - Math.cos(t))) / (s * Math.sin(t));
	}
	return {
		R: o,
		c: s,
		distance: 1 + s / o,
		fovDeg: 2 * Math.atan(i / 2 / s) * 180 / Math.PI
	};
}
function b(e, t, n = 1) {
	let r = (90 - t) * Math.PI / 180, i = e * Math.PI / 180;
	return [
		-(n * Math.sin(r) * Math.cos(i)),
		n * Math.cos(r),
		n * Math.sin(r) * Math.sin(i)
	];
}
function x(e, t = 5) {
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = e[r + 1];
		if (n.push([i[0], i[1]]), !a) break;
		let o = Math.ceil(Math.max(Math.abs(a[0] - i[0]), Math.abs(a[1] - i[1])) / t);
		for (let e = 1; e < o; e++) n.push([i[0] + (a[0] - i[0]) * e / o, i[1] + (a[1] - i[1]) * e / o]);
	}
	return n;
}
export { b as a, d as c, g as d, u as f, h as i, l, y as n, x as o, n as p, m as r, v as s, i as t, _ as u };
