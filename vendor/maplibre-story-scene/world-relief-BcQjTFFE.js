import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
var n = "fx:world-relief", r = "fx:world-relief", i = ["fx:graticule-cross-lines", "fx:graticule-lines"], a = (e) => {
	let t = Math.max(0, e.fadeFrom), n = Math.max(t + .1, e.fadeTo);
	return [
		"interpolate",
		["linear"],
		["zoom"],
		t,
		Math.max(0, Math.min(1, e.opacity)),
		n,
		0
	];
};
function o(o, s, c) {
	let l = t(s).worldRelief;
	if (!l.enabled || !l.src) {
		o.getLayer("fx:world-relief") && o.removeLayer(r), o.getSource("fx:world-relief") && o.removeSource(n);
		return;
	}
	o.getSource("fx:world-relief") || o.addSource(n, {
		type: "raster",
		url: `pmtiles://${e(l.src)}`,
		tileSize: 512,
		attribution: "Shaded relief: Natural Earth"
	});
	let u = a(l), d = Math.max(Math.max(0, l.fadeFrom) + .1, l.fadeTo);
	if (o.getLayer("fx:world-relief")) {
		o.setPaintProperty(r, "raster-opacity", u), o.setLayerZoomRange(r, 0, d);
		return;
	}
	let f = i.find((e) => o.getLayer(e)) ?? (c && o.getLayer(c) ? c : void 0);
	o.addLayer({
		id: r,
		type: "raster",
		source: n,
		maxzoom: d,
		paint: {
			"raster-opacity": u,
			"raster-fade-duration": 0,
			"raster-resampling": "linear"
		}
	}, f);
}
export { o as setWorldRelief };
