function e(e, t) {
	if (t === void 0) return null;
	let n = e.filter((e) => e <= t);
	return !n.length || n.length === 1 ? null : [n[n.length - 2], n[n.length - 1]];
}
var t = "hatch:";
export { e as n, t };
