import { an as e, cn as t, in as n, nn as r, r as i, rn as a } from "./fx-BVC9kUCe.js";
var o = /* @__PURE__ */ new WeakMap();
function s(e) {
	for (let t of r) e.getLayer(t.id) && e.removeLayer(t.id);
	o.delete(e);
}
function c(c, l) {
	let u = i(l).treeHero;
	if (!u.enabled || !c.getLayer("od:copaci")) {
		s(c), e(null);
		return;
	}
	let d = JSON.stringify([u.areas, l.id]);
	if (o.get(c) !== d || r.some((e) => c.getLayer(e.of) && !c.getLayer(e.id))) {
		s(c);
		for (let e of r) {
			if (!c.getLayer(e.of)) continue;
			let t = c.getStyle().layers.find((t) => t.id === e.of);
			if (!t?.source) continue;
			let n = a(t.filter ?? null, u.areas);
			c.addLayer({
				id: e.id,
				type: "circle",
				source: t.source,
				...t["source-layer"] ? { "source-layer": t["source-layer"] } : {},
				...n ? { filter: n } : {},
				paint: {
					"circle-color": t.paint?.["circle-color"] ?? "#59c27a",
					"circle-radius": t.paint?.["circle-radius"] ?? 3,
					"circle-blur": t.paint?.["circle-blur"] ?? .6,
					"circle-opacity": 0,
					"circle-opacity-transition": {
						duration: 0,
						delay: 0
					}
				}
			}, c.getLayer(e.before) ? e.before : void 0);
		}
		o.set(c, d);
	}
	let f = (e) => {
		for (let t of r) c.getLayer(t.id) && c.setPaintProperty(t.id, "circle-opacity", n(u, e));
	};
	f(t()), e((e) => {
		c.getStyle() && f(e);
	});
}
export { c as setTreeHeroLook };
