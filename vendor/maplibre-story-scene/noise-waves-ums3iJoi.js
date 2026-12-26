import { c as e } from "./roads-CyBpTQ7C.js";
var t = {
	enabled: !1,
	base: 40,
	metresPerDb: 2.5,
	opacity: .55,
	night: !0,
	scanSpeed: .12
}, n = [
	"motorway",
	"trunk",
	"primary",
	"secondary",
	"tertiary",
	"residential",
	"unclassified",
	"living_street",
	"pedestrian"
], r = (() => {
	let t = 0;
	for (let n = 7; n < 19; n += .25) t += e(n);
	return t / 48;
})();
function i(t) {
	return Math.round(10 * Math.log10(e(t) / r) * 10) / 10;
}
var a = [
	[45, "#2f6bff"],
	[55, "#3fb6ff"],
	[62, "#9b6bff"],
	[67, "#d24bd8"],
	[72, "#ff3d8b"],
	[80, "#ff2a4d"]
];
function o(e) {
	let t = [], n = [], r = [], i = [], a = [], o = [];
	for (let s of e) {
		let e = 0;
		for (let c = 0; c < s.coords.length - 1; c++) {
			let [l, u] = s.coords[c], [d, f] = s.coords[c + 1], p = Math.hypot(d - l, f - u);
			if (p < .5) continue;
			let m = -(f - u) / p, h = (d - l) / p;
			for (let [c, g, _, v] of [
				[
					l,
					u,
					0,
					e
				],
				[
					d,
					f,
					0,
					e + p
				],
				[
					d,
					f,
					1,
					e + p
				],
				[
					l,
					u,
					0,
					e
				],
				[
					d,
					f,
					1,
					e + p
				],
				[
					l,
					u,
					1,
					e
				]
			]) t.push(c, g, 0), n.push(_), r.push(v), i.push(m, h), a.push(s.db), o.push(+!!s.traffic);
			e += p;
		}
	}
	return {
		positions: new Float32Array(t),
		top: new Float32Array(n),
		along: new Float32Array(r),
		normals: new Float32Array(i),
		db: new Float32Array(a),
		traffic: new Float32Array(o),
		count: t.length / 3
	};
}
export { i as a, o as i, n, a as r, t };
