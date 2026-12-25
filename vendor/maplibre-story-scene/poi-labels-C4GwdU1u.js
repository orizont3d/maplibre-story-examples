import { t as e } from "./data-B5gVUXGp.js";
import { ci as t, li as n, r } from "./fx-BVC9kUCe.js";
var i = "fx:pois", a = "fx:poi-labels", o = "od:cards:block";
function s(s, c, l, u) {
	let d = r(l).poiLabels, f = c.sources.pois;
	if (!d.enabled || !f || f.kind !== "pmtiles") {
		s.getLayer(a) && s.removeLayer(a);
		return;
	}
	s.getSource(i) || s.addSource(i, {
		type: "vector",
		url: `pmtiles://${e(f.url)}`
	});
	let p = l.ui?.["text-primary"] ?? l.palette.ink, m = l.ui?.["surface-raised"] ?? l.palette.bg, h = r(l).labels.size * d.size;
	s.getLayer(a) ? (s.setFilter(a, t(d)), s.setPaintProperty(a, "text-color", p), s.setPaintProperty(a, "text-halo-color", m)) : s.addLayer({
		id: a,
		type: "symbol",
		source: i,
		"source-layer": "pois",
		minzoom: d.minZoom,
		filter: t(d),
		layout: {
			"text-field": ["get", "name"],
			"text-font": l.fonts?.labels ?? ["Noto Sans Regular"],
			"text-size": h,
			"text-max-width": 9,
			"text-line-height": 1.15,
			"text-anchor": "top",
			"text-offset": [0, .6],
			"text-variable-anchor": [
				"top",
				"bottom",
				"left",
				"right"
			],
			"text-padding": 6,
			"symbol-sort-key": n(d),
			"text-allow-overlap": !1,
			"text-ignore-placement": !1,
			"text-optional": !1
		},
		paint: {
			"text-color": p,
			"text-halo-color": m,
			"text-halo-width": 1.4,
			"text-halo-blur": .4,
			"text-opacity": .95
		}
	}, u && s.getLayer(u) ? u : s.getLayer(o) ? o : void 0);
}
export { s as setPoiLabels };
