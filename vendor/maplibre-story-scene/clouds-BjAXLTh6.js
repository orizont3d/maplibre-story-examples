var e = {
	mode: "off",
	style: "puffs",
	source: "manual",
	coverage: .4,
	altitude: 1500,
	thickness: 600,
	drift: 3,
	wind: 250,
	opacity: .5,
	color: "",
	shadows: .4,
	size: 1200,
	segments: 10,
	puff: .28,
	underlit: !1,
	rim: 0,
	rimColor: ""
}, t = {
	clear: {
		coverage: .08,
		opacity: .35,
		size: 900,
		segments: 6,
		thickness: 300
	},
	fair: {
		coverage: .3,
		opacity: .55,
		size: 1300,
		segments: 10,
		thickness: 500
	},
	scattered: {
		coverage: .5,
		opacity: .6,
		size: 1500,
		segments: 12,
		thickness: 600
	},
	broken: {
		coverage: .75,
		opacity: .7,
		size: 1900,
		segments: 14,
		thickness: 800
	},
	overcast: {
		coverage: 1,
		opacity: .85,
		size: 2600,
		segments: 16,
		thickness: 1e3
	}
};
function n(e, n) {
	if (!e.sky) return e;
	let r = t[e.sky], i = { ...e };
	for (let e of Object.keys(r)) n?.has(e) || (i[e] = r[e]);
	return i;
}
var r = 4e3;
function i(e, t, n = 0) {
	let r = e * 374761393 + t * 668265263 + n * 2246822519 | 0;
	return r = Math.imul(r ^ r >>> 13, 1274126177), ((r ^ r >>> 16) >>> 0) / 4294967296;
}
function a(e, t, n, a, o) {
	if (o.mode === "off" || o.coverage <= 0) return [];
	let s = [], c = o.wind * Math.PI / 180, l = Math.sin(c) * o.drift * a, u = Math.cos(c) * o.drift * a, d = Math.floor((e - n) / r), f = Math.floor((e + n) / r), p = Math.floor((t - n) / r), m = Math.floor((t + n) / r);
	for (let a = d; a <= f; a++) for (let c = p; c <= m; c++) {
		if (i(a, c, 1) > o.coverage) continue;
		let d = (e) => (e % r + r) % r, f = a * r + d(i(a, c, 2) * r + l), p = c * r + d(i(a, c, 3) * r + u);
		Math.hypot(f - e, p - t) > n || s.push({
			x: f,
			y: p,
			alt: o.altitude + (i(a, c, 4) - .5) * o.thickness,
			size: o.size * (.6 + .8 * i(a, c, 5)),
			opacity: o.opacity * (.7 + .3 * i(a, c, 6)),
			rotation: i(a, c, 7) * Math.PI * 2,
			seed: i(a, c, 8)
		});
	}
	return s;
}
function o(e, t, n) {
	if (t <= 2) return null;
	let r = e * Math.PI / 180, i = t * Math.PI / 180, a = n / Math.tan(i);
	return [-Math.sin(r) * a, -Math.cos(r) * a];
}
function s(e, t = "") {
	return t || (e < 10 ? "#ffb866" : "#fff3df");
}
export { s as a, i, e as n, o, a as r, n as s, r as t };
