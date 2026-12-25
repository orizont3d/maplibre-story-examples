import { r as e } from "./fx-BVC9kUCe.js";
var t = /* @__PURE__ */ new WeakMap();
function n(n, r) {
	let i = e(r).flatBuildings, a = (n.getStyle()?.layers ?? []).filter((e) => e.type === "fill" && /^building/.test(e.id)), o = t.get(n);
	o || (o = /* @__PURE__ */ new Map(), t.set(n, o));
	for (let e of a) {
		o.has(e.id) || o.set(e.id, [n.getPaintProperty(e.id, "fill-color"), n.getPaintProperty(e.id, "fill-opacity")]);
		let [t, r] = o.get(e.id);
		n.setPaintProperty(e.id, "fill-color", i.enabled && i.color ? i.color : t), n.setPaintProperty(e.id, "fill-opacity", i.enabled ? i.opacity : r);
	}
}
export { n as setFlatBuildings };
