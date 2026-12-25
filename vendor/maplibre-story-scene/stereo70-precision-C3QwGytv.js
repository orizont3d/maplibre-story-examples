import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
var n = "fx:s70-k1", r = "fx:s70-k1-line", i = "fx:s70-k1-origin", a = "fx:s70-err", o = "fx:s70-err-lines", s = "fx:s70-err-points", c = "#a0522d";
function l(l, u, d, f) {
	let p = t(d).stereo70Precision, m = d.palette.ink, h = (e, t) => {
		for (let t of e) l.getLayer(t) && l.removeLayer(t);
		l.getSource(t) && l.removeSource(t);
	};
	p.circle ? l.getSource(n) || (l.addSource(n, {
		type: "geojson",
		data: e(`data/${u.id}/stereo70-k1-circle.geojson`)
	}), l.addLayer({
		id: r,
		type: "line",
		source: n,
		filter: [
			"==",
			["get", "kind"],
			"k1"
		],
		paint: {
			"line-color": c,
			"line-width": 1.6,
			"line-dasharray": [4, 3]
		}
	}, f), l.addLayer({
		id: i,
		type: "circle",
		source: n,
		filter: [
			"==",
			["get", "kind"],
			"origin"
		],
		paint: {
			"circle-radius": 4,
			"circle-color": m,
			"circle-stroke-color": d.palette.bg,
			"circle-stroke-width": 1.5
		}
	}, f)) : h([r, i], n), p.errors ? l.getSource(a) || (l.addSource(a, {
		type: "geojson",
		data: e(`data/${u.id}/stereo70-web-error.geojson`)
	}), l.addLayer({
		id: o,
		type: "line",
		source: a,
		layout: { "line-cap": "round" },
		paint: {
			"line-color": c,
			"line-width": 2
		}
	}, f), l.addLayer({
		id: s,
		type: "circle",
		source: a,
		paint: {
			"circle-radius": 2.5,
			"circle-color": m
		}
	}, f)) : h([o, s], a);
}
export { l as setStereo70Precision };
