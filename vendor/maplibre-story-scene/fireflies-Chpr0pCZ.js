var e = {
	enabled: !1,
	base: 6,
	perPm: 1,
	reach: 60,
	lag: .6,
	size: 2.4,
	color: "",
	over: "sensors",
	src: "",
	perHa: 30,
	max: 240,
	height: 2.5,
	drift: 2
}, t = (e, t) => Math.min(30, Math.round(t.base + t.perPm * Math.max(0, e ?? 0))), n = (e) => e - Math.floor(e), r = (e, t) => n(Math.sin(e * 127.1 + t * 311.7) * 43758.5453);
function i(e, t, i, a) {
	let o = Math.hypot(i[0], i[1]) * a.lag, s = o > 1e-6 ? [i[0] / Math.hypot(i[0], i[1]), i[1] / Math.hypot(i[0], i[1])] : [0, 0], c = o > 1e-6 ? n(r(e, 1) + t * o / a.reach) * a.reach : 0, l = (r(e, 2) - .5) * 12 + Math.sin(t * (.4 + r(e, 3) * .5) + r(e, 4) * 6.283) * 3, u = 1.5 + r(e, 5) * 3 + Math.sin(t * (.7 + r(e, 6) * .6) + r(e, 7) * 6.283) * .6, d = 1.2 + r(e, 8) * 1.2, f = .25 + .75 * (.5 + .5 * Math.sin(t / d * 6.283 + r(e, 9) * 6.283)) ** 3, p = o > 1e-6 ? Math.min(1, c / 6, (a.reach - c) / 10) : 1;
	return {
		x: s[0] * c - s[1] * l,
		y: s[1] * c + s[0] * l,
		z: u,
		glow: f * Math.max(0, p)
	};
}
function a(e) {
	let t = 0;
	for (let n = 0, r = e.length - 1; n < e.length; r = n++) t += (e[r][0] + e[n][0]) * (e[r][1] - e[n][1]);
	return Math.abs(t) / 2;
}
function o(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function s(e, t, n) {
	let i = e.map((e) => Math.max(0, a(e[0] ?? []) - e.slice(1).reduce((e, t) => e + a(t), 0))).map((e) => e / 1e4 * Math.max(0, t)), s = i.reduce((e, t) => e + t, 0), c = s > n ? n / s : 1, l = [];
	return e.forEach((e, t) => {
		let n = e[0];
		if (!n || n.length < 3) return;
		let a = Math.round(i[t] * c), s = Infinity, u = Infinity, d = -Infinity, f = -Infinity;
		for (let [e, t] of n) s = Math.min(s, e), u = Math.min(u, t), d = Math.max(d, e), f = Math.max(f, t);
		for (let i = 0; i < a; i++) {
			let a = t * 1009 + i + 1;
			for (let t = 0; t < 24; t++) {
				let i = s + r(a, 20 + t * 2) * (d - s), c = u + r(a, 21 + t * 2) * (f - u);
				if (o(i, c, n) && !e.slice(1).some((e) => o(i, c, e))) {
					l.push({
						x: i,
						y: c,
						seed: a
					});
					break;
				}
			}
		}
	}), l.slice(0, Math.max(0, n));
}
function c(e, t, n) {
	let i = n.drift ?? 2, a = .12 + r(e, 11) * .23, o = .3 + r(e, 12) * .3, s = r(e, 13) * 6.283, c = r(e, 14) * 6.283, l = Math.sin(t * a + s) * i + Math.sin(t * o + c) * i * .35, u = Math.cos(t * a + s) * i + Math.cos(t * o * 1.3 + c) * i * .35, d = .4 + r(e, 15) * (n.height ?? 2.5) + Math.sin(t * (.5 + r(e, 16) * .4) + c) * .25, f = 1.6 + r(e, 8) * 1.8;
	return {
		x: l,
		y: u,
		z: d,
		glow: .2 + .8 * (.5 + .5 * Math.sin(t / f * 6.283 + r(e, 9) * 6.283)) ** 3
	};
}
export { s as a, c as i, t as n, r as o, i as r, e as t };
