import { n as e } from "./anim-clock-CcNz7O9S.js";
var t = 1e3 / 30, n = /* @__PURE__ */ new WeakMap();
function r(r) {
	r && (e() ? r.triggerRepaint() : n.has(r) || n.set(r, globalThis.setTimeout(() => {
		n.delete(r), r.triggerRepaint();
	}, t)));
}
function i(t, n) {
	return !e() && t >= 0 && (n - t) * 1e3 < 32.333333333333336;
}
export { i as n, r as t };
