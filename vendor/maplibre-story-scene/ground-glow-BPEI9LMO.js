import { b as e, r as t, x as n, y as r } from "./fx-C6A3OkC5.js";
import { d as i } from "./atmosphere-D9yDpNKd.js";
import { t as a } from "./road-effects-BYoIifBr.js";
import { t as o } from "./clock-seconds-boI7rRO1.js";
import { setFirefly as s } from "./firefly-BoHX51M-.js";
var c = [
	"od:transport",
	"od:zboruri",
	"od:rute-aeriene"
];
function l(e, t) {
	return {
		id: `${e.id}-ground`,
		type: "line",
		source: e.source,
		...e["source-layer"] ? { "source-layer": e["source-layer"] } : {},
		...e.filter ? { filter: e.filter } : {},
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": e.paint?.["line-color"] ?? "#ffffff",
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				10,
				t.width * .35,
				16,
				t.width
			],
			"line-blur": [
				"interpolate",
				["linear"],
				["zoom"],
				10,
				t.width * .3,
				16,
				t.width * .9
			],
			"line-opacity": t.opacity
		}
	};
}
function u(u, d) {
	let f = t(d).groundGlow;
	for (let e of c) {
		let t = u.getLayer(e) ? u.getStyle().layers.find((t) => t.id === e) : void 0, n = `${e}-ground`;
		!f.enabled || !t || t.type !== "line" ? u.getLayer(n) && u.removeLayer(n) : (u.getLayer(n) && u.removeLayer(n), u.addLayer(l(t, f), e));
	}
	let p = t(d).satelliteNight;
	u.getLayer("fx:satellite-night") && u.removeLayer(r), p.enabled && (u.getSource("fx:satellite-night") || u.addSource(r, n()), u.addLayer(e(p), u.getStyle().layers.find((e) => e.id.startsWith("od:") || e.type === "symbol")?.id));
	let m = a(u);
	s(u, m.place, d, o(m.place, m.time), i(m.place, m.time).altitude);
}
export { u as setGroundGlow };
