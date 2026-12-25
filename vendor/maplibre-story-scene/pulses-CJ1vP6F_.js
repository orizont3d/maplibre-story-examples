var e = {
	enabled: !1,
	speed: 30,
	life: 50,
	radius: 90,
	size: 1,
	color: ""
};
function t(e) {
	let t = [], n = 0;
	for (let r of e) n += r, t.push(n);
	return t;
}
function n(e, t) {
	if (!e.length) return Infinity;
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >> 1;
		e[i] <= t ? n = i + 1 : r = i;
	}
	return n > 0 ? t - e[n - 1] : t + 86400 - e[e.length - 1];
}
export { n, t as r, e as t };
