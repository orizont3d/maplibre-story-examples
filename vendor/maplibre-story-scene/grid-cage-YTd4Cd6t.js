var e = {
	enabled: !1,
	half: 1e3,
	spacing: 250,
	height: 300,
	color: "#ffffff",
	opacity: .55
};
function t(t) {
	let n = t?.gridCage ?? {}, r = {
		...e,
		...n
	};
	return r.half = Math.max(50, Number(r.half) || e.half), r.spacing = Math.max(r.spacing > 0 ? r.spacing : e.spacing, r.half * 2 / 40), r.height = Math.max(0, Number(r.height) || 0), r.opacity = Math.min(1, Math.max(0, Number(r.opacity))), r;
}
function n(e, t = 0) {
	let { half: n, spacing: r, height: i } = e, a = t + i, o = [], s = Math.round(n * 2 / r), c = n * 2 / s;
	for (let e = 0; e <= s; e++) {
		let t = -n + e * c;
		o.push(t, -n, a, t, n, a, -n, t, a, n, t, a);
	}
	for (let [e, i] of [
		[-n, -n],
		[n, -n],
		[n, n],
		[-n, n]
	]) {
		o.push(e, i, t, e, i, a);
		let n = Math.min(r * .12, 40), s = Math.sign(e), c = Math.sign(i);
		for (let l = t; l <= a + 1e-6; l += r) o.push(e, i, l, e - s * n, i, l, e, i, l, e, i - c * n, l);
	}
	return o;
}
export { n, t };
