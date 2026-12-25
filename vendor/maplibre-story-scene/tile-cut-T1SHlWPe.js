var e = .04;
function t(e, t, n) {
	let r = 2 ** n, i = t * Math.PI / 180;
	return [(e + 180) / 360 * r, (1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * r];
}
function n(n, r, i, a, o) {
	let [s, c] = t(n[0], n[1], i), [l, u] = t(r[0], r[1], i), d = (t, n) => Math.abs(t - n) <= e || Math.abs(t - n - 1) <= e;
	return !!(Math.abs(s - l) < 1e-6 && d(s, a) || Math.abs(c - u) < 1e-6 && d(c, o));
}
export { t as n, n as t };
