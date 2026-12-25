import { i as e } from "./car-lift-CW6ZCW14.js";
import { t } from "./flying-cars-edCDeQRr.js";
var n = "three:car-lift", r = /* @__PURE__ */ new WeakMap();
async function i(i, a, o) {
	let s = e(a.fx), c = r.get(i);
	if (!s.enabled) {
		c && i.getLayer(n) && i.removeLayer(n), r.delete(i);
		return;
	}
	if (c) {
		c.setLook(s), i.getLayer(n) || i.addLayer(c, o);
		return;
	}
	let { CarLiftLayer: l } = await import("./car-lift-layer-nBzisNBB.js");
	if (r.get(i) || !i.getStyle()) return;
	let u = new l(s, () => t(i));
	i.addLayer(u, o), r.set(i, u);
}
export { i as setCarLift };
