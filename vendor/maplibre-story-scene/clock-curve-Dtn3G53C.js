var e = (e, t) => {
	let n = Math.min(1, Math.max(0, e));
	return t && t > 1 ? 1 - (1 - n) ** t : n;
}, t = (e, t) => {
	let n = Math.min(1, Math.max(0, e));
	return t && t > 1 ? 1 - (1 - n) ** (1 / t) : n;
};
function n(t, n, r) {
	if (!r || r.length < 2) return e(t, n);
	let i = Math.min(1, Math.max(0, t));
	for (let e = 1; e < r.length; e++) {
		let [t, n] = r[e - 1], [a, o] = r[e];
		if (i <= a) return n + (o - n) * ((i - t) / Math.max(1e-9, a - t));
	}
	return r[r.length - 1][1];
}
export { n, t as r, e as t };
