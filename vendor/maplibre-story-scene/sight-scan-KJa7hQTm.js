import { o as e } from "./ease-jpKcqCFy.js";
import "./video-timeline-Dfk-AnEY.js";
function t(e, t) {
	if (!(t > 0)) return 1;
	let n = Math.max(0, e) % t / t;
	return n * n * (3 - 2 * n);
}
function n(e, t, n, r) {
	let i = Math.max(.02, Math.min(.5, t)), a = Math.max(0, Math.min(1, e)), o = 1e-4, s = a - i, c = [];
	s > 0 ? c.push([0, r], [s, r]) : a > 0 && c.push([0, r]), c.push([a, n]), a + o < 1 ? c.push([a + o, r], [1, r]) : a < 1 && c.push([1, r]);
	let l = [];
	for (let e of c) (!l.length || e[0] > l[l.length - 1][0]) && l.push(e);
	return [
		"interpolate",
		["linear"],
		["line-progress"],
		...l.flat()
	];
}
function r(t, n) {
	let { i: r, start: i } = e(t, n), a = t.steps[r]?.fx?.sightLine;
	return a?.enabled && !a.eyeOnly ? Math.max(0, n - i) : null;
}
var i = null, a = null;
function o(e) {
	e !== i && (i = e, e !== null && a?.(e));
}
var s = () => i;
function c(e) {
	a = e;
}
export { r as a, o as i, n, s as o, t as r, c as t };
