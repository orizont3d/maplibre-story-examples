var e = { enabled: !1 }, t = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, n = (e, n, r) => e ? t((n - e[0]) / Math.max(.01, e[1] - e[0])) : r;
function r(e, t) {
	return {
		...e.accent ? { accent: e.accent } : {},
		...e.src ? { src: e.src } : {},
		...e.dropStreets ? { dropStreets: !0 } : {},
		...e.cityColor ? { cityColor: e.cityColor } : {},
		...!e.src && Object.keys(t).length && !t.hero_id ? { noHero: !0 } : {}
	};
}
function i(e, t, i = "en", a = {}) {
	let o = 0;
	for (let s of e.steps) {
		if (t < o + s.duration || s === e.steps[e.steps.length - 1]) {
			let e = s.fx?.parkGrow;
			if (!e?.enabled) return null;
			let c = t - o, l = e.state ?? "today";
			if (l === "today" && e.holdUtopia && c < e.holdUtopia) return {
				asphalt: 0,
				hero: 1,
				city: 1,
				square: 0,
				label: "",
				side: Number(a.parking_square_side_m) || 0,
				landmark: e.landmark,
				...r(e, a)
			};
			let u = Math.max(l === "today" ? 0 : 1, n(e.grow, c, l === "today" ? 0 : 1)), d = l === "today" ? 1 - n(e.sink, c, 0) : 0, f = Math.max(+(l === "city"), n(e.spread, c, +(l === "city"))), p = (e.squareLabel?.[i] ?? "").replace(/\{utopia\.([a-z_]+)\}/g, (e, t) => String(a[t] ?? ""));
			return {
				asphalt: d,
				hero: u,
				city: f,
				square: n(e.square, c, 0),
				label: p,
				side: Number(a.parking_square_side_m) || 0,
				landmark: e.landmark,
				...r(e, a)
			};
		}
		o += s.duration;
	}
	return null;
}
function a(e, t) {
	return e.src ?? (e.noHero ? null : `data/${t}/utopia-hero.geojson`);
}
function o(e, t, n) {
	let r = n / 2 / 110574, i = n / 2 / (111320 * Math.cos(t * Math.PI / 180));
	return [
		[e - i, t - r],
		[e + i, t - r],
		[e + i, t + r],
		[e - i, t + r],
		[e - i, t - r]
	];
}
var s = null, c = null;
function l(e) {
	let t = e && {
		...e,
		asphalt: Math.round(e.asphalt * 32) / 32,
		hero: Math.round(e.hero * 32) / 32,
		city: Math.round(e.city * 32) / 32,
		square: Math.round(e.square * 32) / 32
	};
	JSON.stringify(t) !== JSON.stringify(s) && (s = t, c?.(t));
}
var u = () => s;
function d(e) {
	c = e, e && e(s);
}
export { u as a, i, a as n, l as o, d as r, o as s, e as t };
