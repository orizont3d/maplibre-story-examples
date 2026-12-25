import { t as e } from "./streets-CRbaab_m.js";
function t(t, n, r) {
	if (!t.getSource(n)) return;
	typeof t.setFontFaces == "function" && t.setFontFaces(e);
	let i = r.ui?.["text-primary"] ?? r.palette.ink, a = r.ui?.["accent-graphic"] ?? r.palette.accent;
	t.getLayer("fx:story-note") ? (t.setPaintProperty("fx:story-note", "text-color", i), t.setPaintProperty("fx:story-note", "text-halo-color", r.palette.bg), t.setPaintProperty("fx:story-note-dot", "circle-color", a)) : (t.addLayer({
		id: "fx:story-note-dot",
		type: "circle",
		source: n,
		filter: [
			"==",
			["get", "kind"],
			"note"
		],
		paint: {
			"circle-radius": 2.5,
			"circle-color": a,
			"circle-stroke-color": r.palette.bg,
			"circle-stroke-width": 1
		}
	}), t.addLayer({
		id: "fx:story-note",
		type: "symbol",
		source: n,
		filter: [
			"==",
			["get", "kind"],
			"note"
		],
		layout: {
			"text-field": [
				"format",
				["get", "label"],
				{},
				"\n",
				{},
				["get", "value"],
				{ "font-scale": .85 }
			],
			"text-font": ["Caveat Medium", "Noto Sans Regular"],
			"text-size": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				15,
				16,
				21
			],
			"text-anchor": "bottom-left",
			"text-offset": [.4, -.3],
			"text-rotate": -4,
			"text-max-width": 14,
			"text-line-height": 1.05,
			"text-allow-overlap": !0,
			"text-ignore-placement": !0
		},
		paint: {
			"text-color": i,
			"text-halo-color": r.palette.bg,
			"text-halo-width": 1.6,
			"text-halo-blur": .6
		}
	}));
}
export { t as setHandNotes };
