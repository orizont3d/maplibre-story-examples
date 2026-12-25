import { n as e, t } from "./step-clock-BtuANLSi.js";
var n = {
	enabled: !1,
	text: "",
	at: [
		.6,
		2.2,
		2.8
	],
	track: .6,
	size: .075
};
function r(e, n, r, i = !1) {
	let a = typeof e.text == "string" ? e.text : e.text[r] ?? e.text.en;
	if (!e.enabled || !a) return null;
	let [o, s, c] = e.at, l = n <= s ? t(n / Math.max(.05, o)) : 1 - t((n - s) / Math.max(.05, c - s));
	return l <= .001 ? null : {
		text: a,
		opacity: l,
		spacing: i ? .04 : e.track + (.04 - e.track) * t(n / Math.max(.05, s)),
		size: e.size
	};
}
function i(t, i, a, o = !1) {
	let s = e(t, i), c = s?.fx.titlePass;
	return !s || !c?.enabled ? null : r({
		...n,
		...c,
		enabled: !0
	}, s.into, a, o);
}
var a = null, o = () => a;
function s(e) {
	a = e;
}
export { o as i, s as n, i as r, n as t };
