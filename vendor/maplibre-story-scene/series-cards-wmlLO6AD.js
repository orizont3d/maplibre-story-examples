var e = [
	"title",
	"number",
	"compare",
	"fact",
	"panel",
	"cartouche",
	"clock",
	"hook",
	"credit",
	"stamp",
	"conclusion",
	"legend"
], t = {
	"16x9": 16 / 9,
	"4x5": 4 / 5,
	"1x1": 1,
	"9x16": 9 / 16
};
function n(e) {
	return e === "16x9" || e === "4x5" || e === "1x1" || e === "9x16" ? e : null;
}
var r = (e) => [
	"title",
	"number",
	"compare",
	"stamp",
	"conclusion",
	...e.place === "manhattan" ? ["legend"] : []
];
function i(t) {
	if (t === "all") return [...e];
	let n = [];
	for (let r of (t ?? "").split(",")) e.includes(r) && !n.includes(r) && n.push(r);
	return n;
}
function a(e, n, r) {
	let i = t[r], a = Math.min(e, n * i), o = a / i;
	return {
		x: Math.round((e - a) / 2),
		y: Math.round((n - o) / 2),
		w: Math.round(a),
		h: Math.round(o)
	};
}
const PAGE = {
	"9x16": { top: .05, right: .05, bottom: .08, left: .05 },
	"4x5": { top: .05, right: .05, bottom: .08, left: .05 },
	"1x1": { top: .05, right: .05, bottom: .08, left: .05 },
	"16x9": { top: .05, right: .04, bottom: .07, left: .04 }
};
var o;
function s(e) {
	o = e;
}
function c(e, t = !1) {
	if (!document.documentElement.classList.contains("is-story-capture")) return PAGE[e] ?? PAGE["16x9"];
	let n = l(e, t), r = o?.[e];
	return r !== void 0 && r >= .02 && r <= .4 ? {
		...n,
		bottom: r
	} : n;
}
function l(e, t = !1) {
	return e === "9x16" ? {
		top: .08,
		right: .14,
		bottom: .25,
		left: .06
	} : e === "4x5" ? {
		top: .06,
		right: .06,
		bottom: .14,
		left: .06
	} : e === "1x1" ? {
		top: .06,
		right: .06,
		bottom: .08,
		left: .06
	} : {
		top: .05,
		right: .04,
		bottom: t ? .2 : .07,
		left: .04
	};
}
export { c as a, n as i, a as n, s as o, i as r, r as t };
