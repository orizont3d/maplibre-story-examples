import { i as e } from "./car-lift-CW6ZCW14.js";
import { n as t } from "./park-ramp-tggVUyeh.js";
import { footprintOf as n } from "./park-trees-Ctyg3ygs.js";
var r = "three:park-ramp", i = /* @__PURE__ */ new WeakMap();
async function a(a, o, s) {
	let c = o.fx, l = e(c), u = {
		...t(c),
		lift: l.enabled ? l.at : t(c).lift
	}, d = i.get(a);
	if (!u.enabled) {
		d && a.getLayer(r) && a.removeLayer(r), i.delete(a);
		return;
	}
	if (d) {
		d.setLook(u), a.getLayer(r) || a.addLayer(d, s);
		return;
	}
	let [f, { ParkRampLayer: p }] = await Promise.all([n(u.src), import("./park-ramp-layer-ht__1A2v.js")]);
	if (i.get(a) || !a.getStyle()) return;
	let m = new p(u, f);
	a.addLayer(m, s), i.set(a, m);
}
export { a as setParkRamp };
