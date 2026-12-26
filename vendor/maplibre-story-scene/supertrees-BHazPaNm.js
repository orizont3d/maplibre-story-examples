import { t as e } from "./car-lift-ea_0ExPc.js";
var t = {
	enabled: !1,
	count: 4,
	centre: e,
	at: [],
	spread: 34,
	height: [25, 42],
	trunk: "#6b5a7a",
	planting: "#3f7d3a",
	canopy: "#8c7aa0",
	lights: ["#ff7ad9", "#8fd8ff"],
	twinkle: .6
};
function n(e) {
	return {
		...t,
		...e?.supertrees ?? {}
	};
}
var r = 110540, i = (e) => 111320 * Math.cos(e * Math.PI / 180), a = Math.PI * (3 - Math.sqrt(5));
function o(e) {
	let t = Math.min(5, Math.max(3, Math.round(e.count))), [n, o] = e.centre, [s, c] = e.height, l = [
		0,
		3,
		1,
		4,
		2
	].filter((e) => e < t);
	return Array.from({ length: t }, (u, d) => {
		let f = s + (c - s) * (t > 1 ? l[d] / (t - 1) : 1), p = e.at[d];
		if (p) return {
			lng: p[0],
			lat: p[1],
			x: (p[0] - n) * i(o),
			y: (p[1] - o) * r,
			h: f
		};
		let m = e.spread * Math.sqrt((d + .5) / t), h = d * a + .6, g = m * Math.cos(h), _ = m * Math.sin(h);
		return {
			lng: n + g / i(o),
			lat: o + _ / r,
			x: g,
			y: _,
			h: f
		};
	});
}
var s = (e, t) => (e * 7.13 + t * 2.399) % (Math.PI * 2);
export { n, o as r, s as t };
