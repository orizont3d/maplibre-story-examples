import { i as e } from "./building-overrides-PhbRdyyL.js";
var t = "three:footbridges", n = /* @__PURE__ */ new WeakMap();
async function r(r, i, a, o) {
	e(o?.buildingOverrides) && import("./volumes-DLTymlUk.js").then((e) => e.r).then((e) => e.volumesOf.get(r)?.refresh()), import("./volumes-DLTymlUk.js").then((e) => e.o).then((e) => e.setDemolished(r, [.../* @__PURE__ */ new Set([...o?.demolished?.ids ?? [], ...i.fx?.demolished?.ids ?? []])]));
	let s = i.fx?.footbridges, c = n.get(r);
	if (!s?.enabled || !s.bridges?.length) {
		c && r.getLayer(t) && r.removeLayer(t), n.delete(r);
		return;
	}
	if (c) {
		c.setLook(s), r.getLayer(t) || r.addLayer(c, a);
		return;
	}
	let { FootbridgeLayer: l } = await import("./footbridge-layer-xQVg2SB-.js");
	if (n.get(r) || !r.getStyle()) return;
	let u = new l(s);
	r.addLayer(u, a), n.set(r, u);
}
export { r as setFootbridges };
