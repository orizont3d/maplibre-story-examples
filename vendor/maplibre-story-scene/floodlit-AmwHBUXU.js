import { r as e } from "./fx-C6A3OkC5.js";
import { t } from "./building-pick-BTwEGE-e.js";
var n = "fx:floodlit", r = "fx:floodlit-glow", i = "fx:floodlit-points", a = /* @__PURE__ */ new WeakMap();
function o(o, s, c, l) {
	let u = e(c).floodlit;
	for (let e of [n, r]) o.getLayer(e) && o.removeLayer(e);
	o.getSource(i) && o.removeSource(i);
	let d = a.get(o);
	d && (o.off("idle", d), a.delete(o));
	let f = s.floodlit ?? [];
	if (!u.enabled || !f.length) return;
	o.addSource(i, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: f.map((e) => ({
				type: "Feature",
				geometry: {
					type: "Point",
					coordinates: e.at
				},
				properties: { name: e.name }
			}))
		}
	}), o.addLayer({
		id: r,
		type: "circle",
		source: i,
		paint: {
			"circle-color": u.color,
			"circle-radius": [
				"interpolate",
				["linear"],
				["zoom"],
				13,
				8,
				17,
				60
			],
			"circle-blur": 1,
			"circle-opacity": .35 * u.intensity,
			"circle-pitch-alignment": "map"
		}
	}, l);
	let p = `${s.id}/buildings`, m = () => {
		if (!o.getSource(p)) return;
		let e = t.filter((e) => o.getLayer(e));
		if (!e.length) return;
		let r = /* @__PURE__ */ new Set();
		for (let t of f) {
			let n = o.project(t.at);
			for (let t of o.queryRenderedFeatures([[n.x - 3, n.y - 3], [n.x + 3, n.y + 3]], { layers: e })) t.properties?.id && r.add(String(t.properties.id));
		}
		if (!r.size) return;
		let i = [
			"in",
			["get", "id"],
			["literal", [...r]]
		];
		o.getLayer(n) ? o.setFilter(n, i) : o.addLayer({
			id: n,
			type: "fill-extrusion",
			source: p,
			"source-layer": "buildings",
			filter: i,
			paint: {
				"fill-extrusion-color": u.color,
				"fill-extrusion-height": [
					"+",
					[
						"coalesce",
						["get", "h"],
						12
					],
					.3
				],
				"fill-extrusion-opacity": Math.min(1, .85 * u.intensity + .1),
				"fill-extrusion-vertical-gradient": !0
			}
		}, l);
	};
	a.set(o, m), o.on("idle", m), m();
}
export { o as setFloodlit };
