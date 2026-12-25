import { m as e } from "./streets-CRbaab_m.js";
var t = "fx:pressed-light", n = "fx:pressed-dark", r = "fx:pressed-boundary", i = "fx:pressed-boundary-shade", a = [
	"motorway",
	"trunk",
	"primary",
	"secondary",
	"tertiary",
	"minor",
	"service"
];
function o(o, s) {
	let c = !!o.getLayer("od:ortofoto"), l = e(o);
	if (!c || !l) {
		for (let e of [
			t,
			n,
			r,
			i
		]) o.getLayer(e) && o.removeLayer(e);
		return;
	}
	if (o.getLayer(n)) return;
	let u = [
		"all",
		[
			"match",
			["geometry-type"],
			["LineString", "MultiLineString"],
			!0,
			!1
		],
		[
			"match",
			["get", "class"],
			a,
			!0,
			!1
		]
	], d = [
		"interpolate",
		["exponential", 1.5],
		["zoom"],
		12,
		.6,
		16,
		3,
		19,
		10
	];
	o.addLayer({
		id: n,
		type: "line",
		source: l,
		"source-layer": "transportation",
		minzoom: 12,
		filter: u,
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": "#000000",
			"line-opacity": .3,
			"line-width": d,
			"line-translate": [.8, .8]
		}
	}, s), o.addLayer({
		id: t,
		type: "line",
		source: l,
		"source-layer": "transportation",
		minzoom: 12,
		filter: u,
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": "#ffffff",
			"line-opacity": .25,
			"line-width": d,
			"line-translate": [-.8, -.8]
		}
	}, s);
	let f = [
		"all",
		[
			"<=",
			[
				"to-number",
				["get", "admin_level"],
				99
			],
			8
		],
		[
			"!=",
			["get", "maritime"],
			1
		]
	];
	o.addLayer({
		id: i,
		type: "line",
		source: l,
		"source-layer": "boundary",
		filter: f,
		paint: {
			"line-color": "#000000",
			"line-opacity": .35,
			"line-width": 3,
			"line-blur": 2,
			"line-translate": [1, 1]
		}
	}, s), o.addLayer({
		id: r,
		type: "line",
		source: l,
		"source-layer": "boundary",
		filter: f,
		paint: {
			"line-color": "#ffffff",
			"line-opacity": .85,
			"line-width": 1.2
		}
	}, s);
}
export { o as setPressedStreets };
