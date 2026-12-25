import { f as e, l as t } from "./ez-trees-B1N_HW6N.js";
import { o as n } from "./tree-lod-B7-bAm81.js";
function r(t) {
	let r = e(t);
	if (!r.enabled) return null;
	let i = n(t), a = t?.streetTrees?.cardsOnly ? {
		...i,
		enabled: !0,
		fullPx: Infinity
	} : i, { rowsHidden: o, ...s } = r;
	return JSON.stringify([s, a]);
}
function i(e) {
	let r = t(e), i = e?.carLift ?? {};
	return r.enabled ? JSON.stringify([
		r,
		n(e),
		...r.layout === "alleys" && i.enabled ? [i.at ?? null] : [],
		...r.layout === "plan" ? [e?.parkRamp ?? null] : []
	]) : null;
}
var a = /* @__PURE__ */ new Map();
function o(e, t) {
	a.set(e, t);
}
function s(e) {
	a.delete(e);
}
function c(e) {
	for (let t of [r(e), i(e)]) {
		if (t === null) continue;
		let e = a.get(t);
		if (!e || !e()) return !1;
	}
	return !0;
}
function l(e, t, n = 4) {
	return !e && t < n;
}
export { o as a, s as i, i as n, c as o, r, l as t };
