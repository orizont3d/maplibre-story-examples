import { d as e, l as t, o as n } from "./noise-volume-CUMoot2-.js";
var r = {
	enabled: !1,
	mode: "rise",
	floorDb: 45,
	metresPerDb: 1.5,
	plate: 1.5,
	footprint: .78,
	beat: 0,
	beatHz: .5,
	opacity: .88,
	radius: 2500,
	minZoom: 12.5,
	ground: !1
};
function i(e) {
	let t = e?.fx?.soundCity;
	return t && typeof t == "object" && !Array.isArray(t) ? {
		...r,
		...t
	} : { ...r };
}
var a = (e, t) => Math.max(0, e - t.floorDb) * t.metresPerDb, o = (e, t) => Math.max(0, Math.min(1, (e - t) / 35));
function s(e, t) {
	let n = (Math.imul(e | 0, 73856093) ^ Math.imul(t | 0, 19349663)) >>> 0;
	return n = Math.imul(n ^ n >>> 15, 2246822519) >>> 0, n = Math.imul(n ^ n >>> 13, 3266489917) >>> 0, ((n ^ n >>> 16) >>> 0) / 4294967296;
}
function c(e, t, n, r) {
	let i = [], a = t.radius * t.radius;
	for (let o = 0; o < e.count; o++) {
		if (!t.ground && !(e.roof[o] > 0)) continue;
		let s = (e.i[o] + .5) * e.cell - n, c = (e.j[o] + .5) * e.cell - r;
		s * s + c * c <= a && i.push(o);
	}
	return i;
}
var l = (e, t, n) => [(t - e.origin[0]) * e.kx, (n - e.origin[1]) * e.ky];
function u(r, i, o, s) {
	let c = new Float32Array(i.length), l = new Float32Array(i.length), u = new Float32Array(i.length * 3), d = t(o);
	return i.forEach((t, i) => {
		let o = n(r.road[t], r.other[t], d);
		c[i] = o, l[i] = s.mode === "roof" ? s.plate : a(o, s);
		let f = e(o);
		u[i * 3] = f[0], u[i * 3 + 1] = f[1], u[i * 3 + 2] = f[2];
	}), {
		db: c,
		rise: l,
		rgb: u
	};
}
export { c as a, l as i, u as n, i as o, s as r, o as t };
