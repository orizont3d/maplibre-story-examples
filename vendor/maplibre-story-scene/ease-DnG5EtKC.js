function e(e, t, n, r) {
	let i = 3 * e, a = 3 * (n - e) - i, o = 1 - i - a, s = 3 * t, c = 3 * (r - t) - s, l = 1 - s - c, u = (e) => ((o * e + a) * e + i) * e;
	return (e) => {
		if (e <= 0) return 0;
		if (e >= 1) return 1;
		let t = e;
		for (let n = 0; n < 8; n++) {
			let n = (3 * o * t + 2 * a) * t + i;
			if (Math.abs(n) < 1e-6) break;
			t = Math.min(1, Math.max(0, t - (u(t) - e) / n));
		}
		return ((l * t + c) * t + s) * t;
	};
}
function t(e, t) {
	let n = 1 / (1 - (e + t) / 2), r = (e, t) => t > 0 ? n * (e / 2 - t / (2 * Math.PI) * Math.sin(Math.PI * e / t)) : 0;
	return (i) => i <= 0 ? 0 : i >= 1 ? 1 : i < e ? r(i, e) : i > 1 - t ? 1 - r(1 - i, t) : n * (e / 2 + i - e);
}
var n = .25, r = .35, i = t(n, r), a = {
	camera: e(.45, 0, .15, 1),
	inOut: (e) => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2,
	linear: (e) => e,
	in: (e) => e * e * e,
	out: (e) => 1 - (1 - e) ** 3,
	cruise: (e) => {
		let t = .25, n = 1 / .75, r = (e) => n * (e / 2 - t / (2 * Math.PI) * Math.sin(Math.PI * e / t));
		return e <= 0 ? 0 : e >= 1 ? 1 : e < t ? r(e) : e > .75 ? 1 - r(1 - e) : n * (t / 2 + e - t);
	}
};
export { e as a, r as i, i as n, t as o, n as r, a as t };
