import { r as e } from "./fx-BVC9kUCe.js";
var t = "three:flight-fireflies", n = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakSet();
async function i(i, a, o) {
	let s = e(a).flightFireflies, c = n.get(i), l = s?.enabled && i.getStyle() ? i.getLayer(s.layer ?? "od:zboruri")?.source : void 0;
	if (!s?.enabled || !l) c && i.getLayer(t) && i.removeLayer(t), n.delete(i);
	else if (c) c.setLook(s), i.getLayer(t) || i.addLayer(c, o);
	else if (!r.has(i)) {
		r.add(i);
		try {
			let { FlightFirefliesLayer: e } = await import("./flight-fireflies-layer-JBVLR49L.js");
			if (n.get(i) || !i.getStyle()) return;
			let t = new e(l, s);
			i.addLayer(t, o), n.set(i, t);
		} finally {
			r.delete(i);
		}
	}
}
export { i as setFlightFireflies };
