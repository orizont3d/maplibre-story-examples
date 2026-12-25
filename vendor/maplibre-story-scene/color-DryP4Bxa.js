function e(e) {
	let t = e.trim().replace("#", ""), n = t.length === 3 ? t.split("").map((e) => e + e).join("") : t;
	return /^[0-9a-fA-F]{6}$/.test(n) ? [
		parseInt(n.slice(0, 2), 16),
		parseInt(n.slice(2, 4), 16),
		parseInt(n.slice(4, 6), 16)
	] : null;
}
function t(t) {
	let n = e(t);
	if (!n) return null;
	let [r, i, a] = n.map((e) => e / 255).map((e) => e <= .03928 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
	return .2126 * r + .7152 * i + .0722 * a;
}
function n(e, n) {
	let r = t(e), i = t(n);
	if (r === null || i === null) return NaN;
	let [a, o] = r > i ? [r, i] : [i, r];
	return (a + .05) / (o + .05);
}
export { e as n, n as t };
