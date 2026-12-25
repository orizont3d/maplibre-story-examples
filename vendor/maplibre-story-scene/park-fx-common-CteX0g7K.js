var e = (e) => e - Math.floor(e), t = (e) => Math.min(1, Math.max(0, e)), n = (e) => {
	let n = t(e);
	return n * n * (3 - 2 * n);
}, r = (t, n) => e(Math.sin(t * 127.1 + n * 311.7) * 43758.5453), i = {
	asphalt: 0,
	hero: 0,
	city: 0,
	square: 0
};
function a(e) {
	return e ? {
		asphalt: e.asphalt,
		hero: e.hero,
		city: e.city,
		square: e.square
	} : i;
}
function o(e, t, n) {
	let r = e?.fx?.[t];
	return r && typeof r == "object" && !Array.isArray(r) ? {
		...n,
		...r
	} : { ...n };
}
function s(e, t) {
	let n = Math.cos((e[1] + t[1]) / 2 * Math.PI / 180);
	return Math.hypot((t[0] - e[0]) * 111320 * n, (t[1] - e[1]) * 110574);
}
function c(e) {
	let t = 0, n = 0, r = 0;
	for (let i = 0, a = e.length - 1; i < e.length; a = i++) {
		let o = e[a][0] * e[i][1] - e[i][0] * e[a][1];
		t += o, n += (e[a][0] + e[i][0]) * o, r += (e[a][1] + e[i][1]) * o;
	}
	if (Math.abs(t) < 1e-18) {
		let t = e.length || 1;
		return {
			area: 0,
			c: [e.reduce((e, t) => e + t[0], 0) / t, e.reduce((e, t) => e + t[1], 0) / t]
		};
	}
	return {
		area: t / 2,
		c: [n / (3 * t), r / (3 * t)]
	};
}
function l(e, t, n) {
	let r = !1;
	for (let i of n) for (let n = 0, a = i.length - 1; n < i.length; a = n++) {
		let [o, s] = i[n], [c, l] = i[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function u(e, t, n = 1) {
	if (!e.length || t <= 0) return [];
	let i = Infinity, a = Infinity, o = -Infinity, s = -Infinity;
	for (let t of e) for (let [e, n] of t[0]) i = Math.min(i, e), a = Math.min(a, n), o = Math.max(o, e), s = Math.max(s, n);
	let c = [], u = t * 6;
	for (let d = 0; d < u && c.length < t; d++) {
		let t = i + r(n + d, 1) * (o - i), u = a + r(n + d, 2) * (s - a);
		e.some((e) => l(t, u, e)) && c.push([t, u]);
	}
	return c;
}
function d(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = String(n.properties.id ?? ""), r = Number(n.properties.ha) || 0;
		if (!e || n.properties.kind !== void 0 && n.properties.kind !== "parking") continue;
		let i = n.geometry.type === "Polygon" ? [n.geometry.coordinates] : n.geometry.type === "MultiPolygon" ? n.geometry.coordinates : [];
		for (let n of i) {
			let { area: i, c: a } = c(n[0]), o = t.get(e);
			(!o || Math.abs(i) > o.area) && t.set(e, {
				area: Math.abs(i),
				park: {
					id: e,
					ha: r,
					lng: a[0],
					lat: a[1]
				}
			});
		}
	}
	return [...t.values()].map((e) => e.park).sort((e, t) => e.id.localeCompare(t.id));
}
function f(e) {
	let t = e.replace("#", ""), n = t.length === 3 ? t.split("").map((e) => e + e).join("") : t, r = parseInt(n, 16);
	return n.length === 6 && Number.isFinite(r) ? [
		(r >> 16 & 255) / 255,
		(r >> 8 & 255) / 255,
		(r & 255) / 255
	] : [
		.5,
		.5,
		.5
	];
}
export { o as a, f as c, a as d, l as i, r as l, t as n, s as o, e as r, u as s, d as t, n as u };
