import { r as e } from "./fx-C6A3OkC5.js";
function t(e, t) {
	return typeof e == "number" && e >= t ? null : t;
}
function n(n, r) {
	let i = e(r).labelHalo;
	if (!i.enabled) return;
	let a = r.mode === "dark" ? "rgba(6, 12, 18, 0.85)" : r.palette.bg;
	for (let e of n.getStyle().layers) {
		if (e.type !== "symbol" || !e.layout || !("text-field" in e.layout)) continue;
		let r = t(n.getPaintProperty(e.id, "text-halo-width"), i.minWidth);
		r !== null && (n.setPaintProperty(e.id, "text-halo-width", r), n.setPaintProperty(e.id, "text-halo-color", a), n.setPaintProperty(e.id, "text-halo-blur", .5));
	}
}
export { n as setLabelHalo };
