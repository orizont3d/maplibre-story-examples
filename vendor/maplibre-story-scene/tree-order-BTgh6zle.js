var e = null, t = null;
function n(n) {
	n !== e && (e = n, n !== null && t?.(n));
}
var r = () => e;
function i(e) {
	t = e;
}
var a = /* @__PURE__ */ new Set();
function o(e) {
	for (let t of a) t(e);
}
function s(e) {
	return a.add(e), () => {
		a.delete(e);
	};
}
var c = null;
function l(e) {
	c = e;
}
var u = () => c;
function d(e) {
	let t = e?.series?.find((e) => e.id === "mapped_by_year");
	if (!t) return null;
	let n = e?.extracted ? Date.parse(e.extracted) : NaN, r = Number.isFinite(n) && typeof e?.count == "number" ? (() => {
		let t = new Date(n).getUTCFullYear(), r = Date.UTC(t, 0, 1), i = Date.UTC(t + 1, 0, 1);
		return {
			year: t + (n - r) / (i - r),
			count: e.count
		};
	})() : void 0;
	return {
		x: t.x.map(Number),
		values: t.values,
		...r ? { now: r } : {}
	};
}
function f(e, t) {
	if (t.length < 2 || e >= 1) return Infinity;
	if (e <= 0) return t[0] - 1;
	let n = e * (t.length - 1), r = Math.floor(n), i = n - r;
	return t[r] + (t[r + 1] - t[r]) * i;
}
export { o as a, r as c, s as i, u as l, f as n, n as o, i as r, l as s, d as t };
