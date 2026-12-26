import { i as e } from "./car-lift-ea_0ExPc.js";
import { n as t } from "./park-ramp-CBweSM2h.js";
import { footprintOf as n } from "./park-trees-yKJ4Tp4N.js";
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
	let [f, { ParkRampLayer: p }] = await Promise.all([n(u.src), import("./park-ramp-layer-Bmixv_Ik.js")]);
	if (i.get(a) || !a.getStyle()) return;
	let m = new p(u, f);
	a.addLayer(m, s), i.set(a, m);
}
export { a as setParkRamp };
