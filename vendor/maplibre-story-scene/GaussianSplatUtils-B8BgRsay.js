import { Rt as e, b as t, hn as n, nr as r, y as i, zt as a } from "./three.module-DNVJTf8V.js";
var o = .2820947917738781, s = [
	0,
	9,
	15,
	21
], c = [
	0,
	3,
	4,
	6
], l = new e(), u = new e(), d = new a(), f = new n(), p = new r(), m = new r();
function h(e) {
	return 1 / (1 + Math.exp(-e));
}
function g(e, t, n, r, i, a) {
	e[t] = n, e[t + 1] = r, e[t + 2] = i, e[t + 3] = a;
}
function _(e) {
	return e * o + .5;
}
function v(e, t, n, r, i, a) {
	g(e, t, _(n) * 255, _(r) * 255, _(i) * 255, a * 255);
}
function y(e, t, n, r, i, a, o, s, c) {
	f.set(a, o, s, c).normalize(), p.set(n, r, i), d.compose(m, f, p), l.setFromMatrix4(d), u.copy(l).transpose(), l.multiply(u);
	let h = l.elements;
	e[t] = h[0], e[t + 1] = h[3], e[t + 2] = h[6], e[t + 3] = h[4], e[t + 4] = h[7], e[t + 5] = h[8];
}
function b(e, t) {
	let n = new Uint32Array(e * c[t]);
	return n.fill(2155905152), {
		packed: n,
		bytes: new Uint8ClampedArray(n.buffer)
	};
}
function x(e, t, n) {
	let r = c[n];
	if (!(e instanceof Uint32Array)) throw Error(`THREE.createGaussianSplatGeometry: sphericalHarmonics${n} must use packed uint32 words.`);
	if (e.length !== t * r) throw Error(`THREE.createGaussianSplatGeometry: Invalid sphericalHarmonics${n} packed length.`);
	return new i(e, r);
}
function S(e) {
	if (e === void 0 || e.isBufferGeometry !== !0) return 0;
	let t = 0;
	for (let n = 1; n <= 3; n++) {
		let r = e.getAttribute(`sphericalHarmonics${n}`);
		if (r === void 0) break;
		if (r.itemSize !== c[n]) throw Error(`THREE.getSphericalHarmonicsDegree: Invalid sphericalHarmonics${n} itemSize.`);
		if (!(r.array instanceof Uint32Array)) throw Error(`THREE.getSphericalHarmonicsDegree: sphericalHarmonics${n} must use packed uint32 words.`);
		t = n;
	}
	for (let n = t + 1; n <= 3; n++) if (e.getAttribute(`sphericalHarmonics${n}`) !== void 0) throw Error("THREE.getSphericalHarmonicsDegree: Spherical harmonics attributes must be contiguous.");
	let n = e.getAttribute("position");
	if (n !== void 0) {
		for (let r = 1; r <= t; r++) if (e.getAttribute(`sphericalHarmonics${r}`).count !== n.count) throw Error("THREE.getSphericalHarmonicsDegree: Spherical harmonics attribute counts must match position.");
	}
	return t;
}
function C(e, n, r, a = {}) {
	let o = new t();
	o.setAttribute("position", new i(e, 3)), o.setAttribute("covariance", new i(n, 6)), o.setAttribute("color", new i(r, 4, !0));
	let s = e.length / 3;
	for (let e = 1; e <= 3; e++) {
		let t = a[`sh${e}`] || a[`sphericalHarmonics${e}`];
		t !== void 0 && o.setAttribute(`sphericalHarmonics${e}`, x(t, s, e));
	}
	return S(o), o.computeBoundingBox(), o.computeBoundingSphere(), o;
}
export { b as a, v as c, C as i, y as l, c as n, h as o, o as r, g as s, s as t };
