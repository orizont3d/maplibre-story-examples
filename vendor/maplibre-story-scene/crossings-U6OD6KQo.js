import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { d as n, s as r } from "./disc-clip-D4EBz-uL.js";
var i = 111320;
function a(e, t, n, r = 8, a = 3, o = .5, s = .6) {
	let c = i * Math.cos(t * Math.PI / 180), l = n * Math.PI / 180, u = [Math.sin(l), Math.cos(l)], d = [Math.cos(l), -Math.sin(l)], f = (n, r) => [e + (u[0] * n + d[0] * r) / c, t + (u[1] * n + d[1] * r) / i], p = [], m = Math.floor((r + s) / (o + s)), h = -((m * o + (m - 1) * s) / 2);
	for (let e = 0; e < m; e++) {
		let t = h + e * (o + s), n = t + o;
		p.push([[
			f(-a / 2, t),
			f(a / 2, t),
			f(a / 2, n),
			f(-a / 2, n),
			f(-a / 2, t)
		]]);
	}
	return p;
}
var o = "fx:crossings", s = "fx:crossings", c = /* @__PURE__ */ new WeakMap(), l = 17;
async function u(i, u, d) {
	let f = t(d).crossings;
	i.getLayer(s) && i.removeLayer(s), i.getSource(o) && i.removeSource(o);
	let p = c.get(i);
	if (p && (i.off("idle", p), c.delete(i)), !f || !u.sources.crossings) return;
	let m = r(t(d)), h = await fetch(e(u.sources.crossings.url)).then((e) => e.ok ? e.json() : null).catch(() => null);
	if (!h?.features.length || !i.getStyle() || i.getSource(o)) return;
	i.addSource(o, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: []
		}
	});
	let g = i.getStyle().layers.find((e) => e.type === "fill-extrusion")?.id;
	i.addLayer({
		id: s,
		type: "fill",
		source: o,
		minzoom: l,
		paint: {
			"fill-color": "#f4f4f0",
			"fill-opacity": .85
		}
	}, g);
	let _ = "", v = () => {
		if (i.getZoom() < l) return;
		let e = i.getBounds(), t = i.getStyle().layers.filter((e) => e.type === "line" && /^highway_(major|minor|motorway)/.test(e.id)).map((e) => e.id), r = [];
		for (let o of h.features) {
			let [s, c] = o.geometry.coordinates;
			if (!e.contains([s, c]) || r.length > 6e3 || !n(m, s, c)) continue;
			let l = i.project([s, c]), u = Infinity, d = null;
			for (let e of i.queryRenderedFeatures([[l.x - 6, l.y - 6], [l.x + 6, l.y + 6]], { layers: t })) {
				let t = e.geometry.type === "LineString" ? [e.geometry.coordinates] : e.geometry.type === "MultiLineString" ? e.geometry.coordinates : [];
				for (let e of t) for (let t = 1; t < e.length; t++) {
					let n = i.project(e[t - 1]), r = i.project(e[t]), a = r.x - n.x, o = r.y - n.y, s = a * a + o * o || 1, f = Math.max(0, Math.min(1, ((l.x - n.x) * a + (l.y - n.y) * o) / s)), p = (n.x + f * a - l.x) ** 2 + (n.y + f * o - l.y) ** 2;
					if (p < u) {
						u = p;
						let n = Math.cos(c * Math.PI / 180);
						d = Math.atan2((e[t][0] - e[t - 1][0]) * n, e[t][1] - e[t - 1][1]) * 180 / Math.PI;
					}
				}
			}
			if (d !== null) for (let e of a(s, c, d)) r.push({
				type: "Feature",
				geometry: {
					type: "Polygon",
					coordinates: e
				},
				properties: {}
			});
		}
		let s = JSON.stringify(r);
		s !== _ && (_ = s, i.getSource(o)?.setData({
			type: "FeatureCollection",
			features: r
		}));
	};
	c.set(i, v), i.on("idle", v), v();
}
export { u as setCrossings };
