import { a as e, o as t } from "./data-B5gVUXGp.js";
import { o as n, s as r } from "./hud-Uc0jy8PL.js";
var i = (t, i, a = n) => !!t && t.appliesTo.includes(i.type) && t.requires.every((t) => e(i.sources[t])) && r(t, i, a);
function a(e, r, a = n, o = t()) {
	return [...r.modules, ...o.filter((e) => !r.modules.includes(e))].map((t) => e[t]).filter((e) => i(e, r, a));
}
function o(e, t, r, a = n) {
	return e.map((e) => s(e, t, r, a)).filter((e) => i(e, r, a));
}
function s(e, t, r, a = n) {
	let o = t[e];
	return i(o, r, a) ? o : t[`${e}-${r.type}`] ?? o;
}
function c(e) {
	let t = e.find((e) => e.id === "cladiri-3d") ?? e[0];
	return t ? [t.id] : [];
}
export { a as n, c as r, o as t };
