import { a as e, r as t, t as n } from "./wind-flow-aXV8KyGN.js";
var r = {
	enabled: !1,
	season: "winter",
	source: "season",
	opacity: .6,
	count: 180,
	minHeight: 25,
	maxHeight: 40,
	trail: 45,
	width: 1.4,
	speedScale: 2.2,
	blend: 2.5,
	inset: .06,
	seed: 28
}, i = {
	spring: {
		head: "#c9f7b4",
		tail: "#f6c3d8"
	},
	summer: {
		head: "#ffe08a",
		tail: "#f5b041"
	},
	autumn: {
		head: "#ffb066",
		tail: "#c8602a"
	},
	winter: {
		head: "#f2f8ff",
		tail: "#9cc6ff"
	}
};
function a(r) {
	let i = e(t(r, n.dayFrom, n.dayTo), n.calmKmh);
	return i ? {
		toDeg: (i.fromDeg + 180) % 360,
		kmh: i.meanKmh
	} : null;
}
function o(e) {
	let t = e?.mm_now_wind_from_deg, n = e?.mm_now_wind_kmh;
	return typeof t == "number" && typeof n == "number" && Number.isFinite(t) && Number.isFinite(n) ? {
		toDeg: (t + 180) % 360,
		kmh: n
	} : null;
}
var s = (e) => {
	let t = parseInt(e.replace("#", ""), 16);
	return [
		(t >> 16 & 255) / 255,
		(t >> 8 & 255) / 255,
		(t & 255) / 255
	];
};
function c(e, t) {
	let n = i[e.season] ?? i.winter;
	return {
		toDeg: t?.toDeg ?? 0,
		mps: t ? t.kmh * e.speedScale : 0,
		head: s(n.head),
		tail: s(n.tail),
		opacity: t && e.enabled ? Math.max(0, Math.min(1, e.opacity)) : 0
	};
}
var l = (e) => e * e * (3 - 2 * e), u = (e, t) => e.blend <= 0 ? 1 : Math.max(0, Math.min(1, (t - e.at) / e.blend)), d = (e, t, n) => e + (t - e) * n, f = (e, t) => {
	let n = ((t - e) % 360 + 540) % 360 - 180;
	return n === -180 ? 180 : n;
};
function p(e, t) {
	let n = l(u(e, t)), r = (e, t) => [
		d(e[0], t[0], n),
		d(e[1], t[1], n),
		d(e[2], t[2], n)
	];
	return {
		toDeg: ((e.from.toDeg + f(e.from.toDeg, e.to.toDeg) * n) % 360 + 360) % 360,
		mps: d(e.from.mps, e.to.mps, n),
		head: r(e.from.head, e.to.head),
		tail: r(e.from.tail, e.to.tail),
		opacity: d(e.from.opacity, e.to.opacity, n)
	};
}
function m(e, t) {
	let n = e.from.mps, r = e.to.mps - e.from.mps, i = t - e.at;
	if (i <= 0 || e.blend <= 0) return e.dist0 + n * i + (i > 0 ? r * i : 0);
	let a = e.blend, o = Math.min(i, a) / a, s = a * (o * o * o - o * o * o * o / 2);
	return e.dist0 + n * i + r * (s + Math.max(0, i - a));
}
function h(e, t, n, r) {
	return e ? {
		at: n,
		blend: r,
		from: p(e, n),
		to: t,
		dist0: m(e, n)
	} : {
		at: n,
		blend: 0,
		from: t,
		to: t,
		dist0: 0
	};
}
function g(e, t) {
	let n = Math.imul(e ^ 2654435769, 2246822507) ^ Math.imul(t + 668265263, 3266489909);
	return n ^= n >>> 15, n = Math.imul(n, 739982445), n ^= n >>> 12, n = Math.imul(n, 695872825), n ^= n >>> 15, (n >>> 0) / 4294967296;
}
function _(e, t, n) {
	let r = [];
	for (let i = 0; i < e; i++) {
		let a = (i + g(i, n.seed)) / e, o = t * Math.sin((a * 2 - 1) * (Math.PI / 2)) * .98;
		r.push({
			offset: o,
			phase: g(i, n.seed + 1),
			height: n.minHeight + (n.maxHeight - n.minHeight) * g(i, n.seed + 2),
			speed: .8 + .4 * g(i, n.seed + 3)
		});
	}
	return r;
}
var v = (e, t) => Math.max(24, Math.round(e * [
	1,
	.7,
	.5,
	.3
][Math.max(0, Math.min(3, t))]));
export { o as a, p as c, m as i, c as l, h as n, _ as o, v as r, a as s, r as t };
