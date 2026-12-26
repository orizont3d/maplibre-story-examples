var e = Math.PI * 6378137;
function t(t, n, r) {
	let i = 2 * e / 2 ** t, a = -e + n * i, o = e - r * i;
	return [
		a,
		o - i,
		a + i,
		o
	];
}
function n(e, t, n) {
	let r = 2 ** e, i = (e) => e / r * 360 - 180, a = (e) => Math.atan(Math.sinh(Math.PI * (1 - 2 * e / r))) * 180 / Math.PI;
	return [
		i(t),
		a(n + 1),
		i(t + 1),
		a(n)
	];
}
function r(e, t, n, r, i, a) {
	let o = 2 ** n, s = Math.sin(t * Math.PI / 180), c = (e + 180) / 360 * o, l = (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * o;
	return [(c - r) * a, (l - i) * a];
}
function i([e, t], n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
var a = (e, t, n, r) => {
	let i = (e, t, n) => Math.sign((t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]));
	return i(e, t, n) !== i(e, t, r) && i(n, r, e) !== i(n, r, t);
};
function o(e, t) {
	let [n, r, o, s] = e;
	for (let [e, i] of t) if (e >= n && e <= o && i >= r && i <= s) return "partial";
	let c = [
		[n, r],
		[o, r],
		[o, s],
		[n, s]
	], l = c.map((e) => i(e, t));
	if (l.some(Boolean) && !l.every(Boolean)) return "partial";
	for (let e = 0, n = t.length - 1; e < t.length; n = e++) for (let r = 0; r < 4; r++) if (a(t[n], t[e], c[r], c[(r + 1) % 4])) return "partial";
	return l[0] ? "inside" : "outside";
}
function s(e, t) {
	let n = !1;
	for (let r of t) {
		let t = o(e, r);
		if (t === "inside") return "inside";
		t === "partial" && (n = !0);
	}
	return n ? "partial" : "outside";
}
var c = .02;
function l(e, t, r, i, a = c) {
	let [o, l, u, d] = n(e, t, r), f = s([
		o - a,
		l - a,
		u + a,
		d + a
	], i);
	if (f !== "partial") return f;
	let p = s([
		o,
		l,
		u,
		d
	], i);
	return p === "inside" ? "near" : p;
}
function u(e, t = 249) {
	let n = 0;
	for (let r = 0; r < e.length; r += 4) e[r] >= t && e[r + 1] >= t && e[r + 2] >= t && e[r + 3] !== 0 && (e[r + 3] = 0, n++);
	return n;
}
function d(e) {
	let t = [], n = (e) => {
		if (e) {
			if (e.type === "FeatureCollection") (e.features ?? []).forEach((e) => n(e));
			else if (e.type === "Feature") n(e.geometry);
			else if (e.type === "Polygon") t.push(e.coordinates[0]);
			else if (e.type === "MultiPolygon") for (let n of e.coordinates) t.push(n[0]);
		}
	};
	return n(e), t;
}
var f = (e, n, r, i) => e.replace("{z}", String(n)).replace("{x}", String(r)).replace("{y}", String(i)).replace("{bbox-epsg-3857}", () => t(n, r, i).join(","));
function p(e, n, r, i, a, o, s = !1) {
	return `${e}${e.includes("?") ? "&" : "?"}service=WMS&request=GetMap&version=1.3.0&layers=${encodeURIComponent(n)}&styles=&crs=EPSG:3857&bbox=${t(r, i, a).join(",")}&width=${o}&height=${o}` + (s ? "&format=image/png&transparent=true" : "&format=image/jpeg");
}
var m = (e, t = 1) => [
	"interpolate",
	["linear"],
	["zoom"],
	e,
	0,
	e + 1,
	t
];
export { d as a, f as c, i, u as n, l as o, r, p as s, m as t };
