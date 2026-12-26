import { n as e, t } from "./step-clock-BGzz_NVZ.js";
var n = {
	enabled: !1,
	src: "",
	at: [.2, 1.8],
	grow: 40,
	color: "#05070b",
	opacity: .92
};
function r(e, n, r = !1) {
	if (!e.enabled) return null;
	let i = t((n - e.at[0]) / Math.max(.05, e.at[1] - e.at[0]));
	return i >= 1 ? null : {
		scale: r ? 1 : 1 + (e.grow - 1) * i * i,
		opacity: e.opacity * (r ? 1 - i : 1 - t((i - .66) / .34))
	};
}
function i(t, i, a = !1) {
	let o = e(t, i), s = o?.fx.shapeReveal;
	if (!o || !s?.enabled || !s.src) return null;
	let c = {
		...n,
		...s,
		enabled: !0
	}, l = r(c, o.into, a);
	return l && {
		...l,
		src: c.src,
		color: c.color
	};
}
function a(e, t) {
	let n = e.length - +(e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1]), r = 0, i = 0;
	for (let t = 0; t < n; t++) r += e[t][0], i += e[t][1];
	return r /= n, i /= n, e.map(([e, n]) => [r + (e - r) * t, i + (n - i) * t]);
}
var o = null, s = () => o;
function c(e) {
	o = e;
}
export { s as a, i, a as n, c as r, n as t };
