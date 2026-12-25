import { t as e } from "./react-B4u1yd7E.js";
e();
function t(e) {
	let t = new URLSearchParams(e).get("gpu");
	return t === "low" || t === "mid" || t === "high" ? t : null;
}
var n = (e) => e >= 3 ? 0 : e >= 2 ? .5 : e >= 1 ? .75 : 1;
function r(e, t) {
	return t >= 1 ? e : e.filter((e) => e.seed < t);
}
var i = (e, t) => Math.min(t, e >= 2 ? 1024 : e >= 1 ? 2048 : 4096);
function a(e, t) {
	return e < 1 ? t : {
		...t,
		enabled: !0,
		fullPx: Math.max(t.fullPx, e >= 2 ? 120 : 80)
	};
}
var o = (e, t) => e >= 2 ? Math.min(t, 1 / 6) : e >= 1 ? Math.min(t, .2) : t, s = "gpu-tier";
function c(e, n = !0) {
	return n || t(e) ? !0 : new URLSearchParams(e).getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim().toLowerCase()).includes(s);
}
var l = typeof window < "u" && !!window.location && c(window.location.search), u = (e, t = l) => t ? e : 0, d = /* @__PURE__ */ new WeakMap(), f = /* @__PURE__ */ new WeakSet(), p = /* @__PURE__ */ new WeakMap(), m = (e) => !e || f.has(e) ? 0 : Math.max(d.get(e) ?? 0, p.get(e) ?? 0), h = (e, t) => !!e && !f.has(e) && Math.max(d.get(e) ?? 0, p.get(e) ?? 0) >= t;
function g(e) {
	f.add(e);
}
function _(e) {
	f.delete(e);
}
typeof window < "u" && window.location && t(window.location.search);
var v = (e, t = l) => u(m(e), t);
export { v as a, i as c, m as i, r as l, g as n, n as o, _ as r, o as s, h as t, a as u };
