var e = {
	enabled: !1,
	max: 24,
	size: 22,
	rise: 3,
	ceiling: 220,
	sway: 4,
	stripes: 8,
	colorA: "",
	colorB: "",
	release: 0,
	releaseRadius: 350
}, t = [
	["#e4572e", "#fff6e5"],
	["#17a398", "#fff6e5"],
	["#f3a712", "#2e294e"],
	["#3066be", "#fff6e5"],
	["#c1297a", "#ffd9a0"],
	["#6ba292", "#2e294e"]
], n = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, r = (e) => e.ceiling / Math.max(.1, e.rise) + 1;
function i(e, t, r, i) {
	let a = t - e.t0;
	if (a < 0) return null;
	if (i) return a > 8 ? null : {
		x: e.x,
		y: e.y,
		z: e.z0 + r.size * 1.5,
		scale: 1,
		alpha: 1
	};
	let o = r.rise * (a < 2 ? a * a / 4 : a - 1);
	if (o >= r.ceiling) return null;
	let s = Math.min(1, a / 4) * r.sway, c = e.seed * Math.PI * 2;
	return {
		x: e.x + Math.sin(a * .5 + c) * s,
		y: e.y + Math.cos(a * .37 + c * 1.7) * s * .6,
		z: e.z0 + o,
		scale: .25 + .75 * n(a / .6),
		alpha: 1 - n((o - r.ceiling * .8) / (r.ceiling * .2))
	};
}
function a(e, t, n, r) {
	let a = [];
	for (let o of e) {
		let e = i(o, t, n, r);
		e && a.push({
			b: o,
			s: e
		});
	}
	let o = Math.max(0, Math.floor(n.max));
	return a.length > o ? a.slice(a.length - o) : a;
}
function o(e, t, n, i) {
	let a = i ? 8 : r(n), o = e.filter((e) => t - e.t0 <= a), s = Math.max(0, Math.floor(n.max));
	return o.length > s ? o.slice(o.length - s) : o;
}
var s = (e) => {
	let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
	return t - Math.floor(t);
};
function c(e, t, n, r) {
	let i = [], a = Math.max(0, Math.floor(e));
	for (let e = 0; e < a; e++) {
		let o = t * Math.sqrt((e + .5) / a), c = e * 2.39996323;
		i.push({
			x: Math.cos(c) * o,
			y: Math.sin(c) * o,
			t0: n + (r ? 0 : e * .7),
			seed: s(e + 1)
		});
	}
	return i;
}
function l(e, n) {
	let r = t[Math.min(t.length - 1, Math.floor(e * t.length))];
	return [n.colorA || r[0], n.colorB || r[1]];
}
function u(e = 24) {
	let t = [];
	for (let n = 0; n <= e; n++) {
		let r = n / e, i = .42 * Math.sin(Math.PI * r ** 1.6) ** .75;
		t.push([n === e ? 0 : Math.max(.07, i), r]);
	}
	return t;
}
function d(e) {
	return e === "ro" ? {
		button: "Lansează un balon",
		hint: "Lansează un balon cu aer cald deasupra centrului hărții (decor, nu date)",
		said: (e) => `Balon lansat deasupra centrului hărții. ${e} în aer.`
	} : {
		button: "Release a balloon",
		hint: "Release a hot air balloon over the center of the map (decoration, not data)",
		said: (e) => `Balloon released over the center of the map. ${e} in the air.`
	};
}
export { a, s as c, u as i, l as n, o, d as r, c as s, e as t };
