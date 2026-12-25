var e = /* @__PURE__ */ new WeakMap(), t = {
	fill: ["fill-color", "fill-outline-color"],
	line: ["line-color"],
	circle: ["circle-color", "circle-stroke-color"],
	"fill-extrusion": ["fill-extrusion-color"],
	symbol: ["text-color", "icon-color"],
	heatmap: [],
	raster: [],
	hillshade: [],
	background: ["background-color"]
};
function n(n, r, i = "#101317") {
	if (!n.getStyle()) return;
	let a = e.get(n);
	if (!r) {
		if (!a) return;
		for (let [e, t, r] of a.paint) n.getLayer(e) && n.setPaintProperty(e, t, r);
		for (let e of a.hidden) n.getLayer(e) && n.setLayoutProperty(e, "visibility", "visible");
		e.delete(n);
		return;
	}
	if (a) return;
	let o = {
		paint: [],
		hidden: []
	}, s = (e, t, r) => {
		o.paint.push([
			e,
			t,
			n.getPaintProperty(e, t)
		]), n.setPaintProperty(e, t, r);
	};
	for (let e of n.getLayersOrder()) {
		let a = n.getLayer(e);
		if (!a) continue;
		let c = {
			id: e,
			type: a.type
		}, l = n.getLayoutProperty(e, "visibility") !== "none";
		if (c.type === "background") s(c.id, "background-color", i);
		else if (c.id.startsWith("od:") && c.type !== "raster" && c.type !== "hillshade" && c.type !== "heatmap") {
			for (let e of t[c.type] ?? []) s(c.id, e, r);
			c.type === "fill-extrusion" && s(c.id, "fill-extrusion-vertical-gradient", !1);
		} else l && (o.hidden.push(c.id), n.setLayoutProperty(c.id, "visibility", "none"));
	}
	e.set(n, o);
}
export { n as rawLook };
