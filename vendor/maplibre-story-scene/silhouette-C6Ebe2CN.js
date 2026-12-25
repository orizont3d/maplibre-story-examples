import { n as e } from "./color-DryP4Bxa.js";
var t = "#0d0f0e";
function n(e, t) {
	if (!e.enabled || t <= 0) return 0;
	let n = 1 - Math.exp(-e.density * e.thickness * .5 * (1 + e.falloff / 4));
	return Math.min(1, Math.max(0, t * n));
}
function r(t, n, r) {
	let i = e(t), a = e(n);
	return !i || !a ? t : `#${i.map((e, t) => Math.round(e + (a[t] - e) * r)).map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
export { r as n, n as r, t };
