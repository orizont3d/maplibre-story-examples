import { ai as e, oi as t, on as n, sn as r } from "./fx-BVC9kUCe.js";
import { n as i, r as a } from "./title-pass-Bcdeef-f.js";
import { i as o, r as s } from "./shape-reveal-DFsrslca.js";
import { n as c, o as l } from "./car-lift-CW6ZCW14.js";
var u = {};
function d(e) {
	u = e;
}
var f = (e) => ({ steps: e.steps.map((e) => ({
	...e,
	fx: {
		lightsOn: u.lightsOn,
		titlePass: u.titlePass,
		shapeReveal: u.shapeReveal,
		...e.fx ?? {}
	}
})) });
function p(u, d, p = !1, m = "en") {
	let h = u && f(u);
	t(h ? e(h, d, p) : 1), i(h ? a(h, d, m, p) : null), s(h ? o(h, d, p) : null), l(u ? c(u, d, p) : null), n(u ? r(u, d, p) : 1);
}
export { d as n, p as t };
