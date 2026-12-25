var e = {
	enabled: !1,
	fullPx: 56,
	cardPx: 2.5,
	hysteresis: .15,
	radius: .55
}, t = (t) => ({
	...e,
	...t?.treeLod ?? {}
}), n = /* @__PURE__ */ new Float64Array(4);
function r(e, t, r, i) {
	n[0] = e[0] * t + e[4] * r + e[8] * i + e[12], n[1] = e[1] * t + e[5] * r + e[9] * i + e[13], n[2] = e[2] * t + e[6] * r + e[10] * i + e[14], n[3] = e[3] * t + e[7] * r + e[11] * i + e[15];
}
function i(e, t, i, o, s, c, l) {
	r(e, t, i, o);
	let u = n[3];
	if (!(u > 1e-9)) {
		for (let [c, l, u] of a) for (let a of [1, -1]) if (r(e, t + a * c * s, i + a * l * s, o + a * u * s), n[3] > 1e-9) return {
			px: Infinity,
			inView: !0
		};
		return {
			px: -1,
			inView: !1
		};
	}
	let d = n[0] / u, f = n[1] / u, p = 0;
	for (let [u, m, h] of a) {
		if (r(e, t + u * s, i + m * s, o + h * s), !(n[3] > 1e-9)) continue;
		let a = (n[0] / n[3] - d) * c / 2, g = (n[1] / n[3] - f) * l / 2;
		p = Math.max(p, Math.hypot(a, g));
	}
	let m = 2 * p / c, h = 2 * p / l, g = Math.abs(d) <= 1 + m && Math.abs(f) <= 1 + h;
	return {
		px: 2 * p,
		inView: g
	};
}
var a = [
	[
		1,
		0,
		0
	],
	[
		0,
		1,
		0
	],
	[
		0,
		0,
		1
	]
];
function o(e, t, n) {
	let r = n.hysteresis, i = n.fullPx * (1 + r), a = n.fullPx * (1 - r), o = n.cardPx * (1 + r), s = n.cardPx * (1 - r);
	return t === 0 ? e >= a ? 0 : e >= s ? 1 : 2 : t === 1 ? e >= i ? 0 : e >= s ? 1 : 2 : t === 2 ? e >= i ? 0 : e >= o ? 1 : 2 : e >= n.fullPx ? 0 : e >= n.cardPx ? 1 : 2;
}
function s(e, t, n, r, a, s) {
	let c = t.length / 4;
	for (let l = 0; l < c; l++) {
		let c = t[l * 4 + 3], u = c * a.radius;
		if (!a.enabled) {
			s[l] = 0;
			continue;
		}
		let d = i(e, t[l * 4], t[l * 4 + 1], t[l * 4 + 2] + c * .5, u, n, r), f = s[l] === 255 ? void 0 : s[l];
		s[l] = d.px < 0 || !d.inView ? 2 : o(d.px, f, a);
	}
	return s;
}
function c(e, t = e.length) {
	let n = {
		full: 0,
		card: 0,
		none: 0
	};
	for (let r = 0; r < t; r++) e[r] === 0 ? n.full++ : e[r] === 1 ? n.card++ : n.none++;
	return n;
}
function l(e, t, n = 1e-12) {
	for (let r = 0; r < 16; r++) if (Math.abs(e[r] - t[r]) > n * Math.max(1, Math.abs(t[r]))) return !0;
	return !1;
}
export { s as a, c as i, l as n, t as o, i as r, e as t };
