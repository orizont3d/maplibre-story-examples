import { r as e } from "./fx-C6A3OkC5.js";
import { m as t } from "./streets-8PL3bRzj.js";
var n = "fx:pitches";
function r(r, i) {
	let a = e(i).pitches;
	r.getLayer(n) && r.removeLayer(n);
	let o = t(r);
	if (!a.enabled || !o) return;
	let s = r.getStyle().layers.find((e) => e.type === "fill-extrusion")?.id;
	r.addLayer({
		id: n,
		type: "fill",
		source: o,
		"source-layer": "landuse",
		filter: [
			"==",
			["get", "class"],
			"pitch"
		],
		minzoom: 13,
		paint: {
			"fill-color": a.color,
			"fill-opacity": a.opacity
		}
	}, s);
}
export { r as setPitches };
