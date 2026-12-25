import { t as e } from "./disc-rain-fExa5Wa3.js";
var t = /* @__PURE__ */ new WeakMap();
async function n(n, r, i) {
	let a = e(r.fx), o = t.get(n);
	if (!a.enabled) {
		n.getLayer("three:disc-rain") && n.removeLayer("three:disc-rain"), t.delete(n);
		return;
	}
	if (o) {
		o.setLook(a), !n.getLayer("three:disc-rain") && n.getStyle() && n.addLayer(o, i);
		return;
	}
	let { DiscRainLayer: s } = await import("./disc-rain-layer-4a6CE5Od.js");
	if (t.get(n) || !n.getStyle()) return;
	let c = new s(a);
	n.addLayer(c, i && n.getLayer(i) ? i : void 0), t.set(n, c);
}
export { n as setDiscRain };
