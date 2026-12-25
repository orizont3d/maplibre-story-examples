import { t as e } from "./data-B5gVUXGp.js";
var t = {
	enabled: !1,
	src: "",
	color: "#ffb347",
	width: 4
}, n = "fx:mark-area", r = "fx:mark-ring", i = "fx:mark-label", a = "fx:mark-zone", o = [
	`${n}-fill`,
	`${n}-glow`,
	`${n}-line`,
	`${r}-line`,
	`${a}-line`,
	i
];
function s([e, t], n, r = 96) {
	let i = n / 110574, a = n / (111320 * Math.cos(t * Math.PI / 180)), o = [];
	for (let n = 0; n <= r; n++) {
		let s = 2 * Math.PI * n / r;
		o.push([e + a * Math.cos(s), t + i * Math.sin(s)]);
	}
	return o;
}
var c = (e) => ({
	...t,
	...e.fx?.markArea ?? {}
});
function l(t, l, u = "en") {
	let f = c(l);
	if (!(f.enabled && (f.src || f.lines?.length))) {
		for (let e of o) t.getLayer(e) && t.setLayoutProperty(e, "visibility", "none");
		return;
	}
	let p = f.at && f.ringM && !f.zoneSrc ? {
		type: "Feature",
		properties: {},
		geometry: {
			type: "LineString",
			coordinates: s(f.at, f.ringM)
		}
	} : null, m = f.at && f.label ? {
		type: "Feature",
		properties: { t: f.label[u] },
		geometry: {
			type: "Point",
			coordinates: f.labelAt ?? f.at
		}
	} : null, h = f.lines?.length ? {
		type: "FeatureCollection",
		features: f.lines.map((e) => ({
			type: "Feature",
			properties: {},
			geometry: {
				type: "LineString",
				coordinates: e
			}
		}))
	} : e(f.src);
	t.getSource(n) ? t.getSource(n).setData(h) : t.addSource(n, {
		type: "geojson",
		data: h
	});
	let g = {
		type: "FeatureCollection",
		features: [p, m].filter(Boolean)
	}, _ = f.zoneSrc ? e(f.zoneSrc) : {
		type: "FeatureCollection",
		features: []
	};
	t.getSource(a) ? t.getSource(a).setData(_) : t.addSource(a, {
		type: "geojson",
		data: _
	}), d(t, f), t.getSource(r) ? t.getSource(r).setData(g) : t.addSource(r, {
		type: "geojson",
		data: g
	}), t.getLayer(`${n}-fill`) || t.addLayer({
		id: `${n}-fill`,
		type: "fill",
		source: n,
		filter: [
			"==",
			["geometry-type"],
			"Polygon"
		],
		paint: {
			"fill-color": f.fill ?? f.color,
			"fill-opacity": 0
		}
	}), t.getLayer(`${a}-line`) || t.addLayer({
		id: `${a}-line`,
		type: "line",
		source: a,
		paint: {
			"line-color": f.color,
			"line-width": 2,
			"line-opacity": .9
		}
	}), t.getLayer(`${n}-glow`) || (t.addLayer({
		id: `${n}-glow`,
		type: "line",
		source: n,
		paint: {
			"line-color": f.color,
			"line-width": f.width * 4,
			"line-blur": f.width * 3,
			"line-opacity": .5
		}
	}), t.addLayer({
		id: `${n}-line`,
		type: "line",
		source: n,
		layout: { "line-join": "round" },
		paint: {
			"line-color": f.color,
			"line-width": f.width
		}
	}), t.addLayer({
		id: `${r}-line`,
		type: "line",
		source: r,
		filter: [
			"==",
			["geometry-type"],
			"LineString"
		],
		paint: {
			"line-color": f.color,
			"line-width": 2,
			"line-dasharray": [2, 2],
			"line-opacity": .85
		}
	}), t.addLayer({
		id: i,
		type: "symbol",
		source: r,
		filter: [
			"==",
			["geometry-type"],
			"Point"
		],
		layout: {
			"text-field": ["get", "t"],
			"text-size": 15,
			"text-font": ["Noto Sans Regular"],
			"text-offset": [0, -1.6],
			"text-allow-overlap": !0
		},
		paint: {
			"text-color": "#ffffff",
			"text-halo-color": "#1b1b1b",
			"text-halo-width": 1.6
		}
	}));
	for (let e of o) t.getLayer(e) && (t.setLayoutProperty(e, "visibility", "visible"), t.moveLayer(e));
	t.setPaintProperty(`${n}-line`, "line-color", f.color), t.setPaintProperty(`${n}-glow`, "line-color", f.color), t.setPaintProperty(`${n}-line`, "line-width", f.width), t.setPaintProperty(`${n}-glow`, "line-width", f.width * 4), t.setPaintProperty(`${n}-fill`, "fill-color", f.fill ?? f.color), t.setPaintProperty(`${n}-fill`, "fill-opacity", f.fill ? f.fillOpacity ?? .7 : 0), t.setPaintProperty(`${r}-line`, "line-color", f.color), t.setPaintProperty(`${r}-line`, "line-width", f.ringWidth ?? 2), t.setPaintProperty(`${r}-line`, "line-dasharray", f.ringSolid ? [1, 0] : [2, 2]), t.setLayoutProperty(i, "text-size", f.labelSize ?? 15), t.setLayoutProperty(i, "text-anchor", f.labelAnchor ?? "center"), t.setLayoutProperty(i, "text-offset", f.labelOffset ?? [0, -1.6]), t.setPaintProperty(`${a}-line`, "line-color", f.color), t.setPaintProperty(`${a}-line`, "line-width", f.ringWidth ?? 2), t.setPaintProperty(`${a}-line`, "line-dasharray", f.ringSolid ? [1, 0] : [2, 2]);
}
var u = null;
async function d(t, n) {
	let i = "three:zone-ring";
	if (!n.ring3d) {
		t.getLayer(i) && t.removeLayer(i), t.getLayer(`${a}-line`) && t.setPaintProperty(`${a}-line`, "line-opacity", .9), t.getLayer(`${r}-line`) && t.setPaintProperty(`${r}-line`, "line-opacity", .85);
		return;
	}
	let o = null;
	if (n.zoneSrc) {
		let t = (await fetch(e(n.zoneSrc)).then((e) => e.json()).catch(() => null))?.features[0]?.geometry;
		o = t?.type === "Polygon" ? t.coordinates[0] : t?.type === "MultiPolygon" ? t.coordinates[0][0] : null;
	} else n.at && n.ringM && (o = s(n.at, n.ringM));
	if (!o) return;
	let { ZoneRingLayer: c } = await import("./zone-ring-layer-BtJUCBsN.js");
	(!u || !t.getLayer(i)) && (u = new c(), t.getLayer(i) && t.removeLayer(i), t.addLayer(u)), u.set(o, n.ringColor ?? n.color, (n.ringWidth ?? 2) * 1.5, 0, .55);
	for (let e of [`${a}-line`, `${r}-line`]) t.getLayer(e) && t.setPaintProperty(e, "line-opacity", 0);
}
export { l as setMarkArea };
