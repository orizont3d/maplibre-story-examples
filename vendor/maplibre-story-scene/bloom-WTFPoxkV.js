var e = {
	enabled: !1,
	strength: .8,
	radius: .5,
	threshold: .2,
	resolution: .5
};
function t(e = 9, t = 0) {
	let n = (Math.max(1, Math.round(e)) - 1) / 2, r = t > 0 ? t : Math.max(.5, n / 2), i = [];
	for (let e = 0; e <= n; e++) i.push(Math.exp(-(e * e) / (2 * r * r)));
	let a = i[0] + 2 * i.slice(1).reduce((e, t) => e + t, 0);
	return i.map((e) => e / a);
}
function n(e, t) {
	return (Math.max(0, Math.min(1, e)) * 3 + .5) / Math.max(1, t);
}
export { n, t as r, e as t };
