import { n as e, r as t } from "./building-overrides-PhbRdyyL.js";
function n(e) {
	let t = /* @__PURE__ */ new Set(), n = -1;
	for (let r of e) {
		if (r._z === void 0) return e;
		t.add(`${r._z}/${r._x}/${r._y}`), n = Math.max(n, r._z);
	}
	let r = (e, t, n) => {
		let r = 2 ** n, i = t * Math.PI / 180;
		return [Math.floor((e + 180) / 360 * r), Math.floor((1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * r)];
	}, i = (e) => {
		let t = e.coordinates;
		for (; Array.isArray(t) && Array.isArray(t[0]);) t = t[0];
		return Array.isArray(t) && typeof t[0] == "number" && typeof t[1] == "number" ? [t[0], t[1]] : null;
	}, a = (e, r, i) => {
		for (let a = 1; e + a <= n; a++) {
			let n = 1 << a;
			for (let o = 0; o < n; o++) for (let s = 0; s < n; s++) if (t.has(`${e + a}/${r * n + o}/${i * n + s}`)) return !0;
		}
		return !1;
	}, o = /* @__PURE__ */ new Map();
	return e.filter((e) => {
		let s = e._z;
		if (s >= n) return !0;
		let c = e.geometry, l = c ? i(c) : null;
		if (!l) {
			let t = `${s}/${e._x}/${e._y}`;
			return o.has(t) || o.set(t, !a(s, e._x, e._y)), o.get(t);
		}
		for (let e = s + 1; e <= n; e++) {
			let [n, i] = r(l[0], l[1], e);
			if (t.has(`${e}/${n}/${i}`)) return !1;
		}
		return !0;
	});
}
function r(r, i, a) {
	let o = n(r.querySourceFeatures(i, { sourceLayer: a }));
	if (a === "buildings" && e() > 0) for (let e of o) {
		let n = t(e.properties);
		n !== e.properties && (e.properties = n);
	}
	return o;
}
function i(e) {
	return e.type === "Polygon" ? [e.coordinates] : e.type === "MultiPolygon" ? e.coordinates : [];
}
function a(e) {
	return e.type === "LineString" ? [e.coordinates] : e.type === "MultiLineString" ? e.coordinates : [];
}
export { a as n, i as r, r as t };
