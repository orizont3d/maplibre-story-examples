import { n as e } from "./supertrees-BHazPaNm.js";
var t = "three:supertrees", n = /* @__PURE__ */ new WeakMap();
async function r(r, i, a) {
	let o = e(i.fx), s = n.get(r);
	if (!o.enabled) {
		s && r.getLayer(t) && r.removeLayer(t), n.delete(r);
		return;
	}
	if (s) {
		s.setLook(o), r.getLayer(t) || r.addLayer(s, a);
		return;
	}
	let { SupertreesLayer: c } = await import("./supertrees-layer-BaIYvHq0.js");
	if (n.get(r) || !r.getStyle()) return;
	let l = new c(o);
	r.addLayer(l, a), n.set(r, l);
}
export { r as setSupertrees };
