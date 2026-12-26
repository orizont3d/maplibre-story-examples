import { r as e } from "./fx-C6A3OkC5.js";
import { r as t } from "./style-layers-DNDs6EFU.js";
var n = "three:tree-fireflies", r = ["fx:tree-fireflies-feed-osm", "fx:tree-fireflies-feed-canopy"];
function i(e, t, n) {
	t.forEach((t, i) => {
		let a = r[i];
		!n || !t || !e.getSource(t) ? e.getLayer(a) && e.removeLayer(a) : e.getLayer(a) || e.addLayer({
			id: a,
			type: "circle",
			source: t,
			"source-layer": "trees",
			minzoom: 15,
			paint: {
				"circle-opacity": 0,
				"circle-radius": 1
			}
		});
	});
}
var a = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakSet();
async function s(r, s, c, l) {
	let u = e(c).treeFireflies, d = a.get(r), f = s.sources.trees ? `${s.id}/trees` : void 0, p = s.sources["trees-canopy"] ? `${s.id}/trees-canopy` : void 0;
	if (!u.enabled || !r.getStyle()) r.getStyle() && i(r, [f, p], !1), d && r.getLayer(n) && r.removeLayer(n), a.delete(r);
	else if (f && t(r, s, "trees"), p && t(r, s, "trees-canopy"), i(r, [f, p], !0), d) d.setLook(u), r.getLayer(n) || r.addLayer(d, l);
	else if (!o.has(r)) {
		o.add(r);
		try {
			let { TreeFirefliesLayer: t } = await import("./tree-fireflies-layer-C4fG2Fy_.js");
			if (a.get(r) || !r.getStyle() || !e(c).treeFireflies.enabled) return;
			let n = new t({
				osm: f,
				canopy: p
			}, u);
			r.addLayer(n, l), a.set(r, n);
		} finally {
			o.delete(r);
		}
	}
}
export { s as setTreeFireflies };
