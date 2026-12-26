import { r as e, vr as t } from "./fx-C6A3OkC5.js";
var n = "fx:beacon", r = "fx:beacon-streak", i = [
	"fx:beacon-streak",
	"fx:beacon-glow",
	"fx:beacon-core"
], a = /* @__PURE__ */ new WeakMap();
function o(e) {
	let t = e.getPitch() * Math.PI / 180;
	if (t < .05) return null;
	let n = e.getCenter(), r = e.getCanvas().clientHeight || 800, i = 40075016.686 * Math.cos(n.lat * Math.PI / 180) / (512 * 2 ** e.getZoom()) * r * 1.5 * Math.sin(t), a = e.getBearing() * Math.PI / 180;
	return [n.lng - Math.sin(a) * i / (111320 * Math.cos(n.lat * Math.PI / 180)), n.lat - Math.cos(a) * i / 111320];
}
function s(s, c, l, u) {
	let d = e(l).beacon, f = c.beacon;
	for (let e of i) s.getLayer(e) && s.removeLayer(e);
	for (let e of [n, r]) s.getSource(e) && s.removeSource(e);
	let p = a.get(s);
	if (p && (s.off("move", p), a.delete(s)), !d.enabled || !f || (s.addSource(n, {
		type: "geojson",
		data: {
			type: "Feature",
			geometry: {
				type: "Point",
				coordinates: f.at
			},
			properties: {}
		}
	}), s.addSource(r, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: []
		},
		lineMetrics: !0
	}), f.onWater && d.reflect && s.addLayer({
		id: "fx:beacon-streak",
		type: "line",
		source: r,
		layout: { "line-cap": "round" },
		paint: {
			"line-width": d.size * .9,
			"line-blur": d.size * .6,
			"line-gradient": [
				"interpolate",
				["linear"],
				["line-progress"],
				0,
				f.color,
				1,
				"rgba(0,0,0,0)"
			],
			"line-opacity": d.opacity * .7
		}
	}, u), s.addLayer({
		id: "fx:beacon-glow",
		type: "circle",
		source: n,
		paint: {
			"circle-color": f.color,
			"circle-radius": d.size * 3,
			"circle-blur": 1,
			"circle-opacity": d.opacity * .45,
			"circle-pitch-alignment": "viewport"
		}
	}, u), s.addLayer({
		id: "fx:beacon-core",
		type: "circle",
		source: n,
		paint: {
			"circle-color": "#fff3e0",
			"circle-radius": Math.max(2, d.size * .35),
			"circle-blur": .3,
			"circle-opacity": d.opacity,
			"circle-pitch-alignment": "viewport"
		}
	}, u), !(f.onWater && d.reflect))) return;
	let m = () => {
		let e = o(s), n = e ? t(f.at, e, d.length) : null;
		s.getSource(r)?.setData(n ? {
			type: "Feature",
			geometry: {
				type: "LineString",
				coordinates: n
			},
			properties: {}
		} : {
			type: "FeatureCollection",
			features: []
		});
	};
	a.set(s, m), s.on("move", m), m();
}
export { s as setBeacon };
