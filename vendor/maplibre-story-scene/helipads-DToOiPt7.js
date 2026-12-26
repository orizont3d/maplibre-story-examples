import { t as e } from "./data-12-ixFeH.js";
import { r as t } from "./fx-C6A3OkC5.js";
import { t as n } from "./building-pick-BTwEGE-e.js";
var r = 111320;
function i(e, t, n, i, a = 48) {
	let o = r * Math.cos(t * Math.PI / 180), s = (n, i) => Array.from({ length: a + 1 }, (s, c) => {
		let l = i * 2 * Math.PI * c / a;
		return [e + Math.cos(l) * n / o, t + Math.sin(l) * n / r];
	});
	return [s(n, 1), s(i, -1)];
}
var a = "fx:helipads", o = "fx:helipads", s = /* @__PURE__ */ new WeakMap();
async function c(r, c, l) {
	let u = t(l).helipads;
	r.getLayer(o) && r.removeLayer(o), r.getSource(a) && r.removeSource(a);
	let d = s.get(r);
	if (d && (r.off("idle", d), s.delete(r)), !u.enabled || !c.sources.helipads) return;
	let f = await fetch(e(c.sources.helipads.url)).then((e) => e.ok ? e.json() : null).catch(() => null);
	if (!f?.features.length || !r.getStyle() || r.getSource(a)) return;
	r.addSource(a, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: []
		}
	}), r.addLayer({
		id: o,
		type: "fill-extrusion",
		source: a,
		minzoom: 14,
		paint: {
			"fill-extrusion-color": u.color,
			"fill-extrusion-base": ["get", "base"],
			"fill-extrusion-height": ["get", "top"],
			"fill-extrusion-opacity": 1
		}
	});
	let p = "", m = () => {
		let e = r.getBounds(), t = n.filter((e) => r.getLayer(e)), o = f.features.filter((t) => e.contains(t.geometry.coordinates)).map((e) => {
			let [n, a] = e.geometry.coordinates, o = r.project([n, a]), s = t.length ? r.queryRenderedFeatures([[o.x - 2, o.y - 2], [o.x + 2, o.y + 2]], { layers: t })[0] : void 0, c = Number(s?.properties?.h ?? 0) || 0;
			return {
				type: "Feature",
				geometry: {
					type: "Polygon",
					coordinates: i(n, a, u.radius, u.radius - .8)
				},
				properties: {
					base: c + .15,
					top: c + .35
				}
			};
		}), s = JSON.stringify(o);
		s !== p && (p = s, r.getSource(a)?.setData({
			type: "FeatureCollection",
			features: o
		}));
	};
	s.set(r, m), r.on("idle", m), m();
}
export { c as setHelipads };
