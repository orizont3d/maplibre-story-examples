function e(e) {
	let t = /* @__PURE__ */ new Set();
	for (let [n, r] of Object.entries(e ?? {})) if (r === !0 || r === "on") t.add(n);
	else if (r && typeof r == "object" && !Array.isArray(r)) {
		let e = r;
		(n === "extrusion" ? e.shader === !0 : e.enabled !== !1) && t.add(n);
	}
	return t;
}
var t = (t) => t.map((t) => e(t?.fx ?? void 0));
function n(e, t, n) {
	for (let r = t + 1; r < e.length; r++) if (e[r].has(n)) return !0;
	return !1;
}
var r = null, i = /* @__PURE__ */ new WeakMap();
function a(e, n) {
	if (!e || !e.length) {
		r = null;
		return;
	}
	let a = i.get(e);
	a || (a = t(e), i.set(e, a)), r = {
		plan: a,
		index: n
	};
}
var o = (...e) => !!r && e.some((e) => n(r.plan, r.index, e));
function s(e, t, n, r) {
	return e.getLayer(t) && o(...Array.isArray(n) ? n : [n]) ? (e.getLayoutProperty(t, "visibility") !== "none" && e.setLayoutProperty(t, "visibility", "none"), "hidden") : (r(), "dropped");
}
function c(e, t) {
	e.getLayer(t) && e.getLayoutProperty(t, "visibility") === "none" && e.setLayoutProperty(t, "visibility", "visible");
}
function l(e, t) {
	if (!e) return t;
	let n = { ...t.sources ?? {} };
	for (let [t, r] of Object.entries(e.sources ?? {})) !(t in n) && !t.startsWith("fx:") && !t.startsWith("three:") && !t.startsWith("od-fx") && (n[t] = r);
	let r = {
		...t,
		sources: n
	};
	return e.terrain && !t.terrain && e.terrain.source in n && (r.terrain = e.terrain), r;
}
export { c as a, a as i, s as n, o as r, l as t };
