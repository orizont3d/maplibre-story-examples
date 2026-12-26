var e = {
	enabled: !1,
	spacing: 25e3,
	speed: 1500,
	size: 16,
	color: "#dfeaff",
	max: 6e3
}, t = (e) => e - Math.floor(e), n = (e, n) => t(Math.sin(e * 127.1 + n * 311.7) * 43758.5453);
function r(e, t) {
	let n = [0];
	for (let t = 1; t < e.length; t++) n.push(n[t - 1] + Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]));
	return {
		pts: e,
		cum: n,
		length: n[n.length - 1],
		seed: t
	};
}
function i(e, t) {
	let n = 1;
	for (; n < e.cum.length - 1 && e.cum[n] < t;) n++;
	let r = e.cum[n - 1], i = e.cum[n], a = i > r ? (t - r) / (i - r) : 0;
	return [e.pts[n - 1][0] + (e.pts[n][0] - e.pts[n - 1][0]) * a, e.pts[n - 1][1] + (e.pts[n][1] - e.pts[n - 1][1]) * a];
}
function a(e, t, r, a) {
	let o = [];
	for (let s of e) {
		if (!(s.length > 0) || o.length >= r.max) continue;
		if (r.cross && r.cross > 0) {
			let e = s.length / r.cross * (.8 + .4 * n(s.seed, 1)), c = (n(s.seed, 2) * s.length + t * e) % s.length, l = Math.max(1, s.length * .08), u = Math.min(1, c / l, (s.length - c) / l), [d, f] = i(s, c), p = .75 + .5 * n(s.seed, 100), m = n(s.seed, 200) * Math.PI * 2;
			o.push({
				x: d,
				y: f,
				scale: p,
				phase: m,
				alpha: u
			});
			for (let e = 1; a && e <= a.n && o.length < r.max; e++) {
				let t = c - e * a.step;
				if (t < 0) break;
				let [n, r] = i(s, t), l = e / a.n;
				o.push({
					x: n,
					y: r,
					scale: p * (1 - .7 * l),
					phase: m,
					alpha: (1 - .9 * l) * u
				});
			}
			continue;
		}
		let e = r.speed * (.8 + .4 * n(s.seed, 1)), c = Array.from({ length: 16 }, (e, t) => r.spacing * (.5 + n(s.seed, 10 + t))), l = [0];
		for (let e of c) l.push(l[l.length - 1] + e);
		let u = l[16], d = t * e + n(s.seed, 2) * u, f = Math.floor((d - s.length) / u) * 16, p = (Math.floor(d / u) + 1) * 16;
		for (let e = Math.max(f, -1e9); e <= p && o.length < r.max; e++) {
			let t = (e % 16 + 16) % 16, c = d - (Math.floor(e / 16) * u + l[t]);
			if (c < 0 || c > s.length) continue;
			let [f, p] = i(s, c), m = .75 + .5 * n(s.seed, 100 + t), h = n(s.seed, 200 + t) * Math.PI * 2;
			o.push({
				x: f,
				y: p,
				scale: m,
				phase: h,
				alpha: 1
			});
			for (let e = 1; a && e <= a.n && o.length < r.max; e++) {
				let t = c - e * a.step;
				if (t < 0) break;
				let [n, r] = i(s, t), l = e / a.n;
				o.push({
					x: n,
					y: r,
					scale: m * (1 - .7 * l),
					phase: h,
					alpha: 1 - .9 * l
				});
			}
		}
	}
	return o;
}
export { a as n, r, e as t };
