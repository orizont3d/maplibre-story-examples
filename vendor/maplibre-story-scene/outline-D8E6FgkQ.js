import { r as e } from "./fx-C6A3OkC5.js";
var t = "fx:outline", n = "fx:outline";
function r(r, i, a) {
	let o = e(i).outline, s = () => {
		r.getLayer(n) && r.removeLayer(n), r.getSource(t) && r.removeSource(t);
	};
	if (!o.enabled || !o.file) {
		s();
		return;
	}
	let c = `/${o.file}`, l = r.getSource(t);
	l && l.serialize?.().data !== c && s(), r.getSource(t) || r.addSource(t, {
		type: "geojson",
		data: c
	});
	let u = {
		"line-color": o.color || i.palette.ink,
		"line-width": o.width,
		"line-opacity": o.opacity
	};
	if (!r.getLayer(n)) r.addLayer({
		id: n,
		type: "line",
		source: t,
		layout: { "line-join": "round" },
		paint: u
	}, a && r.getLayer(a) ? a : void 0);
	else for (let [e, t] of Object.entries(u)) r.setPaintProperty(n, e, t);
}
export { r as setOutline };
