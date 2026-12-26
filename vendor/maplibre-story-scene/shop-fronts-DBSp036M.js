import { t as e } from "./data-12-ixFeH.js";
import { r as t } from "./fx-C6A3OkC5.js";
import { d as n, s as r } from "./disc-clip-CGte5u5q.js";
import { t as i } from "./building-pick-BTwEGE-e.js";
var a = "fx:shop-fronts", o = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new Map();
async function c(c, l, u, d) {
	let f = t(u).shopFronts, p = o.get(c);
	if (p && (c.off("idle", p), o.delete(c)), !f.enabled || !l.sources.shops || d < .3) {
		c.getLayer(a) && c.removeLayer(a);
		return;
	}
	let m = s.get(l.id);
	m || (m = (await fetch(e(l.sources.shops.url)).then((e) => e.ok ? e.json() : null).catch(() => null))?.features.map((e) => e.geometry.coordinates) ?? [], s.set(l.id, m));
	let h = `${l.id}/buildings`, g = m, _ = () => {
		if (!c.getSource(h) || c.getZoom() < 15) return;
		let e = i.filter((e) => c.getLayer(e));
		if (!e.length) return;
		let o = c.getBounds(), s = /* @__PURE__ */ new Set(), l = r(t(u));
		for (let t of g) {
			if (!o.contains(t) || !n(l, t[0], t[1])) continue;
			let r = c.project(t);
			for (let t of c.queryRenderedFeatures([[r.x - 2, r.y - 2], [r.x + 2, r.y + 2]], { layers: e })) t.properties?.id && s.add(String(t.properties.id));
		}
		let d = [
			"in",
			["get", "id"],
			["literal", [...s]]
		];
		c.getLayer(a) ? c.setFilter(a, d) : c.addLayer({
			id: a,
			type: "fill-extrusion",
			source: h,
			"source-layer": "buildings",
			filter: d,
			paint: {
				"fill-extrusion-color": f.color,
				"fill-extrusion-base": .3,
				"fill-extrusion-height": [
					"min",
					[
						"coalesce",
						["get", "h"],
						4
					],
					4
				],
				"fill-extrusion-opacity": .95,
				"fill-extrusion-vertical-gradient": !1
			}
		});
	};
	o.set(c, _), c.on("idle", _), _();
}
export { c as setShopFronts };
