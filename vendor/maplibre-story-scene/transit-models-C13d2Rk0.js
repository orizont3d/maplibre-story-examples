import { Gt as e } from "./fx-C6A3OkC5.js";
import { Fn as t, Hn as n, Y as r, j as i, kn as a, tr as o, v as s, y as c } from "./three.module-DNVJTf8V.js";
import { n as l } from "./BufferGeometryUtils-CAH3mnWo.js";
var u = [
	1,
	1,
	1
], d = [
	.11,
	.15,
	.19
], f = [
	.07,
	.07,
	.08
], p = [
	.09,
	.13,
	.24
];
function m(e, t) {
	let n = e.index ? e.toNonIndexed() : e;
	n.deleteAttribute("uv");
	let r = n.getAttribute("position").count, i = new Float32Array(r * 3);
	for (let e = 0; e < r; e++) i.set(t, e * 3);
	return n.setAttribute("color", new c(i, 3)), n;
}
var h = (e, t, n, r, i, a, o) => m(new s(e, t, n).translate(r, i, a + n / 2), o);
function g(e, t, n, i = .06) {
	let s = new a(e.map(([e, t]) => new o(e, t))), c = new r(s, {
		depth: t - 2 * i,
		bevelEnabled: i > 0,
		bevelThickness: i,
		bevelSize: i,
		bevelSegments: 1,
		curveSegments: 4
	});
	c.rotateX(Math.PI / 2).translate(0, t / 2 - i, 0), c.deleteAttribute("normal");
	let l = m(c, n);
	return l.computeVertexNormals(), l;
}
var _ = (e, t, n, r) => m(new i(n, n, r, 10).translate(e, t, n), f), v = (e) => {
	for (let t of e) t.getAttribute("normal") || t.computeVertexNormals();
	let t = l(e);
	return t.computeBoundingSphere(), t;
};
function y() {
	return v([
		g([
			[-2.2, .28],
			[2.2, .28],
			[2.22, .62],
			[2.05, .9],
			[.95, .98],
			[-2.1, 1],
			[-2.22, .72]
		], 1.8, u, .08),
		g([
			[-1.75, .97],
			[.95, .97],
			[.25, 1.4],
			[-1.45, 1.42],
			[-1.95, 1]
		], 1.66, d, .04),
		g([
			[-1.42, 1.4],
			[.22, 1.4],
			[.16, 1.47],
			[-1.36, 1.49]
		], 1.56, u, .03),
		...[
			[1.35, .84],
			[1.35, -.84],
			[-1.4, .84],
			[-1.4, -.84]
		].map(([e, t]) => _(e, t, .32, .22))
	]);
}
function b() {
	let t = e, n = 2.4, r = [
		h(t - .8, 2.1999999999999997, .3, 0, 0, .05, f),
		h(t, n, .85, 0, 0, .35, u),
		h(t - .1, 2.34, 1.55, 0, 0, 1.2, d),
		h(t, n, .3, 0, 0, 2.75, u)
	];
	for (let e = -t / 2 + .05; e <= t / 2; e += 1.6) r.push(h(.14, 2.42, 1.55, Math.min(t / 2 - .07, e), 0, 1.2, u));
	for (let e = 0; e < 5; e++) for (let n of [-.55, .55]) r.push(h(1.65, .95, .07, -t / 2 + .95 + e * 1.9, n, 3.05, p));
	return v(r);
}
function x() {
	let e = 2.55, t = [
		h(12, e, .95, 0, 0, .3, u),
		h(11.6, 2.4899999999999998, 1.35, -.1, 0, 1.25, d),
		h(.12, 2.4499999999999997, 1.9, 5.98, 0, .75, d),
		h(12, e, .35, 0, 0, 2.6, u),
		h(5.2, 1.7, .38, -1.2, 0, 2.95, [
			.62,
			.65,
			.68
		])
	];
	for (let e = -5.7; e < 5.5; e += 1.9) t.push(h(.16, 2.57, 1.35, e, 0, 1.25, u));
	for (let e of [
		3.6,
		-1.7,
		-3.5
	]) for (let n of [1.05, -1.05]) t.push(_(e, n, .5, .3));
	return v(t);
}
function S() {
	let e = (e) => m(new n(.34, .035, 4, 14).rotateX(Math.PI / 2).translate(e, 0, .36), f);
	return v([
		e(.52),
		e(-.52),
		h(1, .05, .05, 0, 0, .62, f),
		h(.06, .05, .42, -.18, 0, .36, f),
		h(.06, .5, .04, .42, 0, .98, f),
		m(new s(.34, .36, .62).rotateY(.45).translate(-.02, 0, 1.24), u),
		h(.16, .3, .58, -.05, 0, .42, [
			.16,
			.17,
			.2
		]),
		m(new t(.12, 8, 6).translate(.12, 0, 1.6), [
			.85,
			.66,
			.52
		])
	]);
}
export { b as i, S as n, y as r, x as t };
