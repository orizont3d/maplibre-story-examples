var e = {
	share: .9,
	aisleShare: .5,
	margin: 2,
	step: 2
}, t = 110540, n = (e) => 111320 * Math.cos(e * Math.PI / 180);
function r(e) {
	let t = e;
	return !t || typeof t != "object" ? [] : t.type === "FeatureCollection" ? (t.features ?? []).flatMap(r) : t.type === "Feature" ? r(t.geometry) : t.type === "GeometryCollection" ? (t.geometries ?? []).flatMap(r) : t.type === "Polygon" ? [t.coordinates] : t.type === "MultiPolygon" ? t.coordinates : [];
}
function i(e, t, n) {
	let r = !1;
	for (let i = 0, a = e.length - 1; i < e.length; a = i++) {
		let [o, s] = e[i], [c, l] = e[a];
		s > n != l > n && t < (c - o) * (n - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function a(e, r, i) {
	let a = n(i), o = Infinity;
	for (let n = 1; n < e.length; n++) {
		let s = (e[n - 1][0] - r) * a, c = (e[n - 1][1] - i) * t, l = (e[n][0] - r) * a, u = (e[n][1] - i) * t, d = l - s, f = u - c, p = d * d + f * f, m = p ? Math.max(0, Math.min(1, -(s * d + c * f) / p)) : 0;
		o = Math.min(o, Math.hypot(s + d * m, c + f * m));
	}
	return o;
}
function o(t, n, r, o = e.margin) {
	for (let e of r) if (e[0] && i(e[0], t, n) && !e.slice(1).some((e) => i(e, t, n)) && (o <= 0 || e.every((e) => a(e, t, n) > o))) return !0;
	return !1;
}
function s(r, i, a = e.margin, s = e.step) {
	if (!i.length || r.length < 2) return 0;
	let c = 0, l = 0;
	for (let e = 1; e < r.length; e++) {
		let [u, d] = r[e - 1], [f, p] = r[e], m = Math.hypot((f - u) * n(d), (p - d) * t);
		if (!m) continue;
		let h = Math.max(1, Math.ceil(m / s));
		for (let e = 0; e < h; e++) {
			let t = (e + .5) / h;
			c += m / h, o(u + (f - u) * t, d + (p - d) * t, i, a) && (l += m / h);
		}
	}
	return c ? l / c : 0;
}
function c(t, n, r = e.share) {
	if (!n.length) return !1;
	let i = s(t.coords, n);
	return t.service === "parking_aisle" ? i >= e.aisleShare : i >= r;
}
function l(e) {
	let t = Infinity, n = Infinity, r = -Infinity, i = -Infinity;
	for (let a of e) for (let [e, o] of a[0] ?? []) t = Math.min(t, e), r = Math.max(r, e), n = Math.min(n, o), i = Math.max(i, o);
	return t <= r ? [
		t,
		n,
		r,
		i
	] : null;
}
function u(t, n, r = e.share) {
	let i = l(n);
	if (!i) return t;
	let a = (e) => e.some(([e, t]) => e >= i[0] && e <= i[2] && t >= i[1] && t <= i[3]);
	return t.filter((e) => !a(e.coords) || !c(e, n, r));
}
var d = [], f = 0, p = /* @__PURE__ */ new Set(), m = () => d, h = () => f;
function g(e) {
	if (JSON.stringify(e) !== JSON.stringify(d)) {
		d = e, f++;
		for (let e of p) e();
	}
}
function _(e) {
	return p.add(e), () => p.delete(e);
}
export { m as a, g as c, l as i, u as n, h as o, _ as r, r as s, c as t };
