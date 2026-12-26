import { t as e } from "./data-12-ixFeH.js";
import { r as t } from "./fx-C6A3OkC5.js";
var n = "fx:stereo70", r = "fx:stereo70-lines", i = "fx:stereo70-labels";
function a(a, o, s, c) {
	let l = t(s).nationalGrid;
	for (let e of [i, r]) a.getLayer(e) && a.removeLayer(e);
	a.getSource(n) && a.removeSource(n);
	let u = o.sources.stereo70;
	if (!l.enabled || !u) return;
	let d = l.color || (s.ui?.["accent-secondary"] ?? s.palette.ink);
	a.addSource(n, {
		type: "geojson",
		data: e(u.url)
	}), a.addLayer({
		id: r,
		type: "line",
		source: n,
		paint: {
			"line-color": d,
			"line-opacity": l.opacity,
			"line-width": l.width > 0 ? l.width : [
				"interpolate",
				["linear"],
				["zoom"],
				11,
				.4,
				15,
				1
			]
		}
	}, c), l.labels !== !1 && a.addLayer({
		id: i,
		type: "symbol",
		source: n,
		minzoom: 11.5,
		layout: {
			"symbol-placement": "line",
			"symbol-spacing": 420,
			"text-field": [
				"concat",
				["upcase", ["get", "axis"]],
				" ",
				["to-string", ["get", "km"]],
				" km"
			],
			"text-font": s.fonts?.labels ?? ["Noto Sans Regular"],
			"text-size": 10,
			"text-letter-spacing": .06,
			"text-pitch-alignment": "viewport"
		},
		paint: {
			"text-color": d,
			"text-halo-color": s.palette.bg,
			"text-halo-width": 1.4
		}
	}, c);
}
export { a as setNationalGrid };
