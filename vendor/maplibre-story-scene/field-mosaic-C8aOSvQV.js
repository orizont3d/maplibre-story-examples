import { r as e } from "./fx-C6A3OkC5.js";
import { m as t } from "./streets-8PL3bRzj.js";
var n = "fx:field-mosaic", r = "fx:field-mosaic-edge";
function i(i, a) {
	let o = e(a).fieldMosaic;
	for (let e of [r, n]) i.getLayer(e) && i.removeLayer(e);
	let s = t(i);
	if (!o.enabled || !s || !o.colors.length) return;
	let c = [
		"any",
		[
			"==",
			["get", "class"],
			"farmland"
		],
		[
			"in",
			["get", "subclass"],
			["literal", ["meadow", "grassland"]]
		]
	], l = [
		"match",
		[
			"%",
			[
				"coalesce",
				["id"],
				0
			],
			o.colors.length
		],
		...o.colors.flatMap((e, t) => [t, e]).slice(0, -2),
		o.colors[o.colors.length - 1]
	], u = i.getStyle().layers.find((e) => e.type === "line")?.id;
	i.addLayer({
		id: n,
		type: "fill",
		source: s,
		"source-layer": "landcover",
		filter: c,
		paint: {
			"fill-color": l,
			"fill-opacity": o.opacity
		}
	}, u), i.addLayer({
		id: r,
		type: "line",
		source: s,
		"source-layer": "landcover",
		filter: c,
		minzoom: 12,
		paint: {
			"line-color": o.edge || a.palette.bg,
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				.4,
				16,
				1.6
			]
		}
	}, u);
}
export { i as setFieldMosaic };
