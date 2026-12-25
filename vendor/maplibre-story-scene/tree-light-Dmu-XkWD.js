import { r as e } from "./tree-bloom-DNdn394A.js";
function t(e) {
	let t = e.seconds > 0 && e.ids.length >= 2;
	return e.crownsAt === !1 ? Infinity : e.crownsAt >= 0 ? e.crownsAt : t ? e.seconds : 0;
}
function n(n, r) {
	let i = t(n);
	if (!(n.seconds > 0 && n.ids.length >= 2) && (!n.first || n.crownsAt === 0) && i <= 0) return 1;
	if (n.order === "radial" && i === Infinity && r < .6) {
		let t = Math.max(0, r / e);
		return 1 - t * t * (3 - 2 * t);
	}
	return i === Infinity ? 0 : Math.min(1, Math.max(0, (r - i) / Math.max(.001, n.crowns)));
}
var r = .6, i = .3, a = (e, t) => t.floor + (1 - t.floor) * Math.min(1, Math.max(0, (e - t.at) / t.fade));
function o(e, t) {
	if (e.at === void 0 && e.from === void 0 && e.to === void 0) return [e.id, ...t].map((e) => ({
		id: e,
		at: 0,
		fade: i,
		floor: 1
	}));
	let n = e.from ?? 0, a = e.to ?? n, o = Math.min(1, Math.max(0, e.faint ?? 0));
	return [{
		id: e.id,
		at: e.at ?? 0,
		fade: i,
		floor: 0
	}, ...t.map((e, i) => ({
		id: e,
		at: n + (a - n) * i / Math.max(1, t.length - 1),
		fade: r,
		floor: o
	}))];
}
function s(e, t) {
	if (!e) return null;
	let n = Math.min(1, Math.max(0, (t - e.hold) / Math.max(.001, e.back)));
	return 1 - n * n * (3 - 2 * n);
}
export { s as a, t as i, r as n, a as o, n as r, o as s, i as t };
