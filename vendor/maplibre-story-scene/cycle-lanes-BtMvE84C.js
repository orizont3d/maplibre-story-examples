import { r as e } from "./fx-C6A3OkC5.js";
import { r as t } from "./style-layers-DNDs6EFU.js";
var n = "fx:cycle-lanes", r = (e, t) => 512 * 2 ** e / (40075016.686 * Math.cos(t * Math.PI / 180));
function i(e, t, i, a = 1.5) {
	let o = r(16, i), s = r(22, i), c = (e, t) => [
		"*",
		e,
		t
	];
	return {
		id: n,
		type: "line",
		source: e,
		minzoom: 16,
		layout: { "line-cap": "butt" },
		paint: {
			"line-color": t,
			"line-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				16,
				0,
				16.5,
				.85
			],
			"line-width": [
				"interpolate",
				["exponential", 2],
				["zoom"],
				16,
				a * o,
				22,
				a * s
			],
			"line-offset": [
				"interpolate",
				["exponential", 2],
				["zoom"],
				16,
				c(["get", "offset"], o),
				22,
				c(["get", "offset"], s)
			]
		}
	};
}
function a(r, a, o) {
	let s = e(o).cycleLanes;
	r.getLayer(n) && r.removeLayer(n);
	let c = a.sources.cyclelanes;
	if (!s.enabled || !c) return;
	t(r, a, "cyclelanes");
	let l = r.getStyle().layers.find((e) => e.type === "symbol")?.id;
	r.getSource(`${a.id}/cyclelanes`) && r.addLayer(i(`${a.id}/cyclelanes`, s.color, a.center[1]), l);
}
export { a as setCycleLanes };
