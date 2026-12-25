import { o as e } from "./ease-jpKcqCFy.js";
import "./video-timeline-Dfk-AnEY.js";
import { t } from "./anim-clock-CYCznRoQ.js";
var n = {
	gap: 12,
	seconds: 1.2
}, r = (e) => {
	let t = Math.max(0, Math.min(1, e));
	return t * t * (3 - 2 * t);
}, i = {
	from: 0,
	to: 0,
	at: 0,
	instant: !1
}, a = null, o = /* @__PURE__ */ new Set(), s = () => {
	for (let e of o) e();
};
function c(e = t()) {
	return a === null ? i.instant ? i.to : i.from + (i.to - i.from) * r((e - i.at) / n.seconds) : a;
}
var l = (e = t()) => a === null && !i.instant && e - i.at < n.seconds && i.from !== i.to;
function u(e) {
	e !== a && (a = e, s());
}
function d(e) {
	return o.add(e), () => {
		o.delete(e);
	};
}
var f = (e, t, r = n.gap) => e * r * t || 0;
function p(t, i, a = !1) {
	if (!t.steps.some((e) => e.floorsApart !== void 0)) return null;
	let { i: o, start: s } = e(t, i), c = t.steps[o].floorsApart;
	if (c === void 0) return 0;
	let l = i - s - c;
	return a ? +(l >= 0) : r(l / n.seconds);
}
function m(e) {
	return e.filter((e) => e.properties.kind === "entrance" && e.geometry.type === "Point").map((e) => ({
		at: e.geometry.coordinates,
		level: e.properties.levels?.[0] ?? 0
	}));
}
export { l as a, p as i, f as n, d as o, c as r, u as s, m as t };
