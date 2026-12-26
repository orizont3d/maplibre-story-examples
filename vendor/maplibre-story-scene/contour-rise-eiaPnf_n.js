var e = null, t = null;
function n(n) {
	n !== e && (e = n, n !== null && t?.(n));
}
var r = () => e;
function i(e) {
	t = e;
}
var a = (e, t, n) => {
	let r = Math.min(1, Math.max(0, e)), i = 1 - (1 - r) * (1 - r);
	return t + (n - t) * i;
}, o = (e) => Math.min(1, Math.max(0, e)), s = (e) => {
	let t = o(e);
	return t * t * (3 - 2 * t);
}, c = .1, l = (e) => (e.delay ?? 0) + e.rise + c + (e.hold ?? 0), u = (e) => e.back || e.solo || e.lead || 0, d = (e) => Math.max((e.delay ?? 0) + e.rise, e.solo || e.lead ? l(e) + u(e) : 0, (e.growFrom ?? 0) + (e.grow ?? 0));
function f(e, t) {
	let n = t.delay ?? 0, r = t.solo ?? 0, i = t.grow ?? 0, a = o((e - n) / t.rise), c = t.lead ?? 0, d = t.outAt ?? 0, f = t.growFrom ?? 0, p = c > 0 ? 1 - s((e + c) / c) : 1 - s((e - d) / r), m = r > 0 || c > 0 ? e < l(t) ? p : s((e - l(t)) / u(t)) : 1, h = i > 0 ? e <= f ? 0 : 1 - (1 - o((e - f) / i)) ** 2 : 1, g = t.after && t.opacity ? Math.min(1, t.after / t.opacity) : 1;
	return {
		k: a,
		others: m,
		terrain: h,
		self: e >= l(t) ? 1 - (1 - g) * m : 1
	};
}
function p(e, t, n) {
	let r = (e) => e?.fx?.contourLines;
	if (!r(e[t])?.rise) return null;
	let i = (e, t) => !!e && !!t && JSON.stringify(r(e)) === JSON.stringify(r(t)), a = t, o = n;
	for (; i(e[a], e[a + 1]);) o -= e[a].duration, a++;
	return Math.min(e[a].duration, o >= 0 ? o : Math.max(-60, o));
}
export { n as a, a as i, r as n, f as o, p as r, d as s, i as t };
