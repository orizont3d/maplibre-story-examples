import { r as e } from "./fx-BVC9kUCe.js";
import { m as t } from "./streets-CRbaab_m.js";
var n = ["fx:shore-halo-wide", "fx:shore-halo"], r = (t) => e(t).shoreHalo.color || (t.mode === "dark" ? "#a9d6ff" : "#2b5f84");
function i(i, a, o) {
	let s = e(a).shoreHalo, c = t(i);
	if (!s.enabled || !c) {
		for (let e of n) i.getLayer(e) && i.removeLayer(e);
		return;
	}
	let l = r(a), u = [{
		id: n[0],
		width: [
			10,
			3,
			15,
			12
		],
		blur: [
			10,
			3,
			15,
			10
		],
		opacity: .18 * s.strength
	}, {
		id: n[1],
		width: [
			10,
			.8,
			15,
			2.5
		],
		blur: [
			10,
			.6,
			15,
			2
		],
		opacity: .45 * s.strength
	}];
	for (let e of u) {
		let t = {
			"line-color": l,
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				e.width[0],
				e.width[1],
				e.width[2],
				e.width[3]
			],
			"line-blur": [
				"interpolate",
				["linear"],
				["zoom"],
				e.blur[0],
				e.blur[1],
				e.blur[2],
				e.blur[3]
			],
			"line-opacity": e.opacity
		};
		if (i.getLayer(e.id)) for (let [n, r] of Object.entries(t)) i.setPaintProperty(e.id, n, r);
		else i.addLayer({
			id: e.id,
			type: "line",
			source: c,
			"source-layer": "water",
			layout: { "line-join": "round" },
			paint: t
		}, o);
	}
}
export { i as setShoreHalo };
