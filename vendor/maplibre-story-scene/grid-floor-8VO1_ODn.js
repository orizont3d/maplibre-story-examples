import { ln as e, r as t, un as n } from "./fx-C6A3OkC5.js";
var r = "fx:grid-floor", i = "fx:grid-floor", a = /* @__PURE__ */ new WeakMap();
function o(o, s, c) {
	let l = t(s).gridFloor;
	o.getLayer(i) && o.removeLayer(i), o.getSource(r) && o.removeSource(r);
	let u = a.get(o);
	if (u && (o.off("moveend", u), a.delete(o)), !l.enabled) return;
	o.addSource(r, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: []
		}
	});
	let d = o.getStyle().layers.find((e) => e.type === "fill-extrusion")?.id, f = l.mode === "dots";
	o.addLayer(f ? {
		id: i,
		type: "circle",
		source: r,
		paint: {
			"circle-color": l.color,
			"circle-opacity": l.opacity,
			"circle-radius": l.width * 1.2,
			"circle-pitch-alignment": "map",
			"circle-pitch-scale": "map"
		}
	} : {
		id: i,
		type: "line",
		source: r,
		paint: {
			"line-color": l.color,
			"line-opacity": l.opacity,
			"line-width": l.width
		}
	}, d ?? c);
	let p = () => {
		let t = o.getBounds(), i = [
			t.getWest(),
			t.getSouth(),
			t.getEast(),
			t.getNorth()
		], a = f ? {
			type: "Feature",
			geometry: {
				type: "MultiPoint",
				coordinates: e(i, l.spacing) ?? []
			},
			properties: {}
		} : {
			type: "Feature",
			geometry: {
				type: "MultiLineString",
				coordinates: n(i, l.spacing) ?? []
			},
			properties: {}
		};
		o.getSource(r)?.setData(a);
	};
	a.set(o, p), o.on("moveend", p), p();
}
export { o as setGridFloor };
