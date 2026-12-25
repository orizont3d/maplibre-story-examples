var e = {
	mercury: [[
		.38709927,
		.20563593,
		7.00497902,
		252.2503235,
		77.45779628,
		48.33076593
	], [
		37e-8,
		1906e-8,
		-.00594749,
		149472.67411175,
		.16047689,
		-.12534081
	]],
	venus: [[
		.72333566,
		.00677672,
		3.39467605,
		181.9790995,
		131.60246718,
		76.67984255
	], [
		39e-7,
		-4107e-8,
		-7889e-7,
		58517.81538729,
		.00268329,
		-.27769418
	]],
	earth: [[
		1.00000261,
		.01671123,
		-1531e-8,
		100.46457166,
		102.93768193,
		0
	], [
		562e-8,
		-4392e-8,
		-.01294668,
		35999.37244981,
		.32327364,
		0
	]],
	mars: [[
		1.52371034,
		.0933941,
		1.84969142,
		-4.55343205,
		-23.94362959,
		49.55953891
	], [
		1847e-8,
		7882e-8,
		-.00813131,
		19140.30268499,
		.44441088,
		-.29257343
	]],
	jupiter: [[
		5.202887,
		.04838624,
		1.30439695,
		34.39644051,
		14.72847983,
		100.47390909
	], [
		-11607e-8,
		-13253e-8,
		-.00183714,
		3034.74612775,
		.21252668,
		.20469106
	]],
	saturn: [[
		9.53667594,
		.05386179,
		2.48599187,
		49.95424423,
		92.59887831,
		113.66242448
	], [
		-.0012506,
		-50991e-8,
		.00193609,
		1222.49362201,
		-.41897216,
		-.28867794
	]],
	uranus: [[
		19.18916464,
		.04725744,
		.77263783,
		313.23810451,
		170.9542763,
		74.01692503
	], [
		-.00196176,
		-4397e-8,
		-.00242939,
		428.48202785,
		.40805281,
		.04240589
	]],
	neptune: [[
		30.06992276,
		.00859048,
		1.77004347,
		-55.12002969,
		44.96476227,
		131.78422574
	], [
		26291e-8,
		5105e-8,
		35372e-8,
		218.45945325,
		-.32241464,
		-.00508664
	]]
}, t = [
	"mercury",
	"venus",
	"mars",
	"jupiter",
	"saturn",
	"uranus",
	"neptune"
], n = Math.PI / 180, r = 23.43928 * n, i = (e) => (e.getTime() / 864e5 - 10957.5) / 36525;
function a(t, r) {
	let a = i(r), [o, s] = e[t], [c, l, u, d, f, p] = o.map((e, t) => e + s[t] * a), m = (f - p) * n, h = p * n, g = u * n, _ = ((d - f) % 360 + 540) % 360 - 180;
	_ *= n;
	let v = _ + l * Math.sin(_);
	for (let e = 0; e < 12; e++) {
		let e = (v - l * Math.sin(v) - _) / (1 - l * Math.cos(v));
		if (v -= e, Math.abs(e) < 1e-10) break;
	}
	let y = c * (Math.cos(v) - l), b = c * Math.sqrt(1 - l * l) * Math.sin(v), x = Math.cos(m), S = Math.sin(m), C = Math.cos(h), w = Math.sin(h), T = Math.cos(g), E = Math.sin(g);
	return [
		(x * C - S * w * T) * y + (-S * C - x * w * T) * b,
		(x * w + S * C * T) * y + (-S * w + x * C * T) * b,
		S * E * y + x * E * b
	];
}
function o(e, t) {
	let i = a("earth", t), o = e === "sun" ? [
		0,
		0,
		0
	] : a(e, t), s = o[0] - i[0], c = o[1] - i[1], l = o[2] - i[2], u = c * Math.cos(r) - l * Math.sin(r), d = c * Math.sin(r) + l * Math.cos(r), f = Math.hypot(s, u, d);
	return {
		ra: (Math.atan2(u, s) / n / 15 % 24 + 24) % 24,
		dec: Math.asin(d / f) / n,
		dist: f
	};
}
function s(e, t) {
	let r = e.dec * n, i = t.dec * n, a = (e.ra - t.ra) * 15 * n;
	return Math.acos(Math.min(1, Math.sin(r) * Math.sin(i) + Math.cos(r) * Math.cos(i) * Math.cos(a))) / n;
}
var c = {
	mercury: {
		color: "#d8cfc4",
		size: 4,
		name: {
			ro: "Mercur",
			en: "Mercury"
		}
	},
	venus: {
		color: "#fff4dc",
		size: 7.5,
		name: {
			ro: "Venus",
			en: "Venus"
		}
	},
	mars: {
		color: "#ff9a6a",
		size: 5,
		name: {
			ro: "Marte",
			en: "Mars"
		}
	},
	jupiter: {
		color: "#ffe9c4",
		size: 6.5,
		name: {
			ro: "Jupiter",
			en: "Jupiter"
		}
	},
	saturn: {
		color: "#f2dca0",
		size: 5,
		name: {
			ro: "Saturn",
			en: "Saturn"
		}
	},
	uranus: {
		color: "#b8f0f0",
		size: 2.6,
		name: {
			ro: "Uranus",
			en: "Uranus"
		}
	},
	neptune: {
		color: "#8fb4ff",
		size: 2.4,
		name: {
			ro: "Neptun",
			en: "Neptune"
		}
	}
};
function l(e, t) {
	let n = e * Math.PI / 180, r = t * Math.PI / 180;
	return [
		Math.sin(n) * Math.cos(r),
		Math.sin(r),
		Math.cos(n) * Math.cos(r)
	];
}
function u(e) {
	let t = o("sun", e);
	return h(t.ra, t.dec, e);
}
function d(e) {
	let t = (t, n, r) => {
		let i = e, a = i[0] * t + i[4] * n + i[8] * r + i[12], o = i[1] * t + i[5] * n + i[9] * r + i[13], s = i[2] * t + i[6] * n + i[10] * r + i[14], c = i[3] * t + i[7] * n + i[11] * r + i[15];
		return [
			a / c,
			o / c,
			s / c
		];
	}, n = t(0, 0, -.5), r = t(0, 0, .5), i = t(.8, .8, -.5), a = t(.8, .8, .5), o = (e, t) => [
		e[0] - t[0],
		e[1] - t[1],
		e[2] - t[2]
	], s = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], c = o(r, n), l = o(a, i), u = o(n, i), d = s(c, c), f = s(c, l), p = s(l, l), m = s(c, u), h = s(l, u), g = d * p - f * f, _ = Math.abs(g) < 1e-18 ? 0 : (f * h - p * m) / g, v = Math.abs(g) < 1e-18 ? 0 : (d * h - f * m) / g, y = [
		n[0] + _ * c[0],
		n[1] + _ * c[1],
		n[2] + _ * c[2]
	], b = [
		i[0] + v * l[0],
		i[1] + v * l[1],
		i[2] + v * l[2]
	];
	return [
		(y[0] + b[0]) / 2,
		(y[1] + b[1]) / 2,
		(y[2] + b[2]) / 2
	];
}
var f = Math.PI / 180, p = (e) => e.getTime() / 864e5 - 10957.5;
function m(e) {
	return ((280.46061837 + 360.98564736629 * p(e)) % 360 + 360) % 360;
}
function h(e, t, n) {
	return {
		lng: (e * 15 - m(n) + 540) % 360 - 180,
		lat: t
	};
}
function g(e) {
	let t = p(e), n = f * (218.316 + 13.176396 * t), r = f * (134.963 + 13.064993 * t), i = f * (93.272 + 13.22935 * t), a = n + f * 6.289 * Math.sin(r), o = f * 5.128 * Math.sin(i), s = f * 23.4397, c = Math.atan2(Math.sin(a) * Math.cos(s) - Math.tan(o) * Math.sin(s), Math.cos(a)), l = Math.asin(Math.sin(o) * Math.cos(s) + Math.cos(o) * Math.sin(s) * Math.sin(a));
	return {
		ra: (c / f / 15 % 24 + 24) % 24,
		dec: l / f
	};
}
export { u as a, t as c, h as i, o as l, m as n, l as o, g as r, c as s, d as t, s as u };
