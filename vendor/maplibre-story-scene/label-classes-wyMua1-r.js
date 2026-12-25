import { s as e } from "./atmosphere-DsO45wM7.js";
function t(t, n) {
	let r = n.mode === "dark" ? "#d8b98a" : "#7a5230", i = e([n.palette.ink, n.palette.bg], [.62, .38]);
	for (let e of t.getStyle().layers) {
		if (e.type !== "symbol" || !("source-layer" in e)) continue;
		let a = String(e["source-layer"]);
		a === "mountain_peak" ? (t.setLayoutProperty(e.id, "text-font", ["Noto Sans Italic"]), t.setLayoutProperty(e.id, "text-size", 11), t.setPaintProperty(e.id, "text-color", r), t.setPaintProperty(e.id, "text-halo-color", n.palette.bg)) : a === "place" && (t.setLayoutProperty(e.id, "text-transform", [
			"match",
			["get", "class"],
			[
				"suburb",
				"neighbourhood",
				"quarter"
			],
			"uppercase",
			"none"
		]), t.setLayoutProperty(e.id, "text-letter-spacing", [
			"match",
			["get", "class"],
			[
				"suburb",
				"neighbourhood",
				"quarter"
			],
			.18,
			.02
		]), t.setLayoutProperty(e.id, "text-size", [
			"match",
			["get", "class"],
			"city",
			18,
			"town",
			15,
			[
				"suburb",
				"neighbourhood",
				"quarter"
			],
			10.5,
			12
		]), t.setPaintProperty(e.id, "text-color", [
			"match",
			["get", "class"],
			[
				"suburb",
				"neighbourhood",
				"quarter"
			],
			i,
			n.palette.ink
		]));
	}
}
export { t as styleLabelClasses };
