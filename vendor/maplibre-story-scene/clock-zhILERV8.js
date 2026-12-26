import { ai as e, oi as t, on as n, sn as r } from "./fx-C6A3OkC5.js";
import { n as i, r as a } from "./title-pass-B_J_zplB.js";
import { i as o, r as s } from "./shape-reveal-BjoYXy2K.js";
import { n as c, o as l } from "./car-lift-ea_0ExPc.js";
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
