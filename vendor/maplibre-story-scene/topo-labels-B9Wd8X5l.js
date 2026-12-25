import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { t as n } from "./glyphs-AtVNqo8Q.js";
var r = "#2b2420", i = "#2f6f9f", a = "#f4efe4", o = "fx:topo-labels", s = "fx:topo-labels-places", c = "fx:topo-labels-river";
function l(l, u, d) {
	if (!t(d).topoLabels.enabled) {
		for (let e of [s, c]) l.getLayer(e) && l.removeLayer(e);
		l.getSource(o) && l.removeSource(o);
		return;
	}
	if (l.getLayer(s)) return;
	l.addSource(o, {
		type: "geojson",
		data: e(`data/${u.id}/topo-labels.geojson`)
	});
	let f = {
		"text-halo-color": a,
		"text-halo-width": 2,
		"text-halo-blur": .5
	};
	l.addLayer({
		id: s,
		type: "symbol",
		source: o,
		filter: [
			"!=",
			["get", "kind"],
			"river"
		],
		layout: {
			"text-field": ["get", "name"],
			"text-font": [n.zone],
			"text-size": [
				"match",
				["get", "kind"],
				"city",
				22,
				14
			],
			"text-letter-spacing": .12,
			"text-allow-overlap": !0,
			"text-pitch-alignment": "viewport"
		},
		paint: {
			"text-color": r,
			...f
		}
	}), l.addLayer({
		id: c,
		type: "symbol",
		source: o,
		filter: [
			"==",
			["get", "kind"],
			"river"
		],
		layout: {
			"symbol-placement": "line",
			"symbol-spacing": 600,
			"text-field": ["get", "name"],
			"text-font": [n.peak],
			"text-size": 14,
			"text-letter-spacing": .08,
			"text-max-angle": 30,
			"text-pitch-alignment": "viewport"
		},
		paint: {
			"text-color": i,
			...f
		}
	});
}
export { l as setTopoLabels };
