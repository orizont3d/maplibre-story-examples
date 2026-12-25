import { t as e } from "./geojson-source-D2DSXDE1.js";
import { a as t, c as n, o as r, r as i, s as a } from "./live-source-CruWiTqd.js";
var o = "MODIS_Terra_CorrectedReflectance_TrueColor";
function s(e) {
	return `https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${o}/default/${e}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`;
}
var c = (e) => i(e).credit.attribution;
function l(e, t = 32) {
	let n = new Uint8ClampedArray(t * t * 4), r = (t - 1) / 2;
	for (let i = 0; i < t; i++) for (let a = 0; a < t; a++) {
		let o = (a - r) / r, s = (i - r) / r, c = !1;
		if (c = e === "diamond" ? Math.abs(o) + Math.abs(s) <= .85 : e === "square" ? Math.abs(o) <= .7 && Math.abs(s) <= .7 : s >= -.9 && s <= .8 && Math.abs(o) <= .8 * (s + .9) / 1.7 && !(s > .35 && Math.abs(o) < .25 * (s - .35) / .45), c) {
			let e = (i * t + a) * 4;
			n[e] = n[e + 1] = n[e + 2] = n[e + 3] = 255;
		}
	}
	return n;
}
var u = (e, t, n) => {
	e.hasImage(t) || e.addImage(t, {
		width: 32,
		height: 32,
		data: l(n)
	}, { sdf: !0 });
}, d = (e) => ({
	type: "FeatureCollection",
	features: e.map((e) => ({
		type: "Feature",
		properties: { track: e.track ?? 0 },
		geometry: {
			type: "Point",
			coordinates: [e.lng, e.lat]
		}
	}))
}), f = (e) => ({
	type: "FeatureCollection",
	features: e.map((e) => ({
		type: "Feature",
		properties: {},
		geometry: {
			type: "Point",
			coordinates: [e.lng, e.lat]
		}
	}))
}), p = (e) => ({
	type: "FeatureCollection",
	features: e.map((e) => ({
		type: "Feature",
		properties: {
			frp: e.frp ?? 0,
			conf: e.conf
		},
		geometry: {
			type: "Point",
			coordinates: [e.lng, e.lat]
		}
	}))
}), m = (e) => ({
	type: "FeatureCollection",
	features: e.map((e) => ({
		type: "Feature",
		properties: {
			pm: e.pm25,
			n: e.n
		},
		geometry: {
			type: "Point",
			coordinates: [e.lng, e.lat]
		}
	}))
}), h = (e, t, n) => {
	for (let n of t) e.getLayer(n) && e.removeLayer(n);
	e.getSource(n) && e.removeSource(n);
};
function g(i, o) {
	if (!i.getStyle()) return;
	let l = i.getStyle().layers.find((e) => e.type === "symbol")?.id, g = i.getLayer("fx:home-cities") ? "fx:home-cities" : l;
	i.getLayer("fx:home-lights") && i.setLayoutProperty("fx:home-lights", "visibility", o.on.has("night-lights") ? "visible" : "none");
	let _ = s(o.imageryDay), v = i.getSource("global/imagery")?.tiles?.[0];
	if ((!o.on.has("daily-imagery") || v && v !== _) && h(i, ["fx:global-imagery"], "global/imagery"), o.on.has("daily-imagery") && !i.getSource("global/imagery") && (i.addSource("global/imagery", {
		type: "raster",
		tiles: [_],
		tileSize: 256,
		maxzoom: 9,
		attribution: c("daily-imagery")
	}), i.addLayer({
		id: "fx:global-imagery",
		type: "raster",
		source: "global/imagery",
		paint: { "raster-opacity": .9 }
	}, i.getLayer("fx:home-lights") ? "fx:home-lights" : l)), !o.on.has("wind") || !o.wind.length ? h(i, ["fx:global-wind"], "global/wind") : (i.getSource("global/wind") ? e(i, "global/wind", n(o.wind)) : i.addSource("global/wind", {
		type: "geojson",
		data: n(o.wind),
		attribution: c("wind")
	}), i.getLayer("fx:global-wind") || i.addLayer({
		id: "fx:global-wind",
		type: "line",
		source: "global/wind",
		layout: { "line-cap": "round" },
		paint: {
			"line-color": [
				"interpolate",
				["linear"],
				["get", "speed"],
				0,
				"#7fd4ff",
				10,
				"#d9f5ff",
				20,
				"#ffffff"
			],
			"line-width": 2.2,
			"line-opacity": .9
		}
	}, g)), !o.on.has("satellites") || !o.sats.length) h(i, ["fx:global-sats", "fx:global-sats-label"], "global/sats");
	else {
		let t = {
			type: "FeatureCollection",
			features: o.sats.map((e) => ({
				type: "Feature",
				properties: {
					name: e.group === "iss" ? "ISS" : "",
					group: e.group
				},
				geometry: {
					type: "Point",
					coordinates: [e.lng, e.lat]
				}
			}))
		};
		i.getSource("global/sats") ? e(i, "global/sats", t) : i.addSource("global/sats", {
			type: "geojson",
			data: t,
			attribution: c("satellites")
		}), i.getLayer("fx:global-sats") || (i.addLayer({
			id: "fx:global-sats",
			type: "circle",
			source: "global/sats",
			paint: {
				"circle-radius": [
					"match",
					["get", "group"],
					"iss",
					5,
					3.5
				],
				"circle-color": [
					"match",
					["get", "group"],
					"iss",
					"#ffffff",
					"earth-obs",
					"#ffd166",
					"#c8b6ff"
				],
				"circle-stroke-color": "#02070c",
				"circle-stroke-width": 1.2
			}
		}, g), i.addLayer({
			id: "fx:global-sats-label",
			type: "symbol",
			source: "global/sats",
			filter: [
				"!=",
				["get", "name"],
				""
			],
			layout: {
				"text-field": ["get", "name"],
				"text-font": ["Noto Sans Regular"],
				"text-size": 12,
				"text-offset": [0, -1.2],
				"text-allow-overlap": !0
			},
			paint: {
				"text-color": "#ffffff",
				"text-halo-color": "#02070c",
				"text-halo-width": 1.5
			}
		}, g));
	}
	let y = i.getZoom(), b = (t, n, r, a, o) => {
		r.features.length ? i.getSource(t) ? e(i, t, r) : (i.addSource(t, {
			type: "geojson",
			data: r,
			attribution: c(a)
		}), o()) : h(i, n, t);
	};
	o.on.has("air") ? b("global/air", ["fx:global-air"], m(o.air), "air", () => {
		u(i, "fx-square", "square"), i.addLayer({
			id: "fx:global-air",
			type: "symbol",
			source: "global/air",
			layout: {
				"icon-image": "fx-square",
				"icon-size": [
					"interpolate",
					["linear"],
					["zoom"],
					0,
					.28,
					6,
					.5
				],
				"icon-allow-overlap": !0
			},
			paint: {
				"icon-color": [
					"interpolate",
					["linear"],
					["get", "pm"],
					0,
					"#e7defc",
					15,
					"#a98af3",
					35,
					"#7440d6",
					75,
					"#3d1a8c",
					150,
					"#1b0a52"
				],
				"icon-opacity": .9,
				"icon-halo-color": "#02070c",
				"icon-halo-width": 1
			}
		}, g);
	}) : h(i, ["fx:global-air"], "global/air"), o.on.has("fires") ? b("global/fires", ["fx:global-fires"], p(r(o.fires, y)), "fires", () => {
		i.addLayer({
			id: "fx:global-fires",
			type: "circle",
			source: "global/fires",
			paint: {
				"circle-radius": [
					"interpolate",
					["linear"],
					["get", "frp"],
					0,
					2.5,
					50,
					5,
					500,
					9
				],
				"circle-color": [
					"match",
					["get", "conf"],
					"h",
					"#ff5a1f",
					"#ffa23a"
				],
				"circle-opacity": .85,
				"circle-stroke-color": "#02070c",
				"circle-stroke-width": .8
			}
		}, g);
	}) : h(i, ["fx:global-fires"], "global/fires"), o.on.has("ships") ? b("global/ships", ["fx:global-ships"], f(a(o.ships, y)), "ships", () => {
		u(i, "fx-diamond", "diamond"), i.addLayer({
			id: "fx:global-ships",
			type: "symbol",
			source: "global/ships",
			layout: {
				"icon-image": "fx-diamond",
				"icon-size": [
					"interpolate",
					["linear"],
					["zoom"],
					0,
					.3,
					6,
					.5
				],
				"icon-allow-overlap": !0
			},
			paint: {
				"icon-color": "#7dffb0",
				"icon-halo-color": "#02070c",
				"icon-halo-width": 1
			}
		}, g);
	}) : h(i, ["fx:global-ships"], "global/ships"), o.on.has("aircraft") ? b("global/aircraft", ["fx:global-aircraft"], d(t(o.aircraft, y)), "aircraft", () => {
		u(i, "fx-arrow", "arrow"), i.addLayer({
			id: "fx:global-aircraft",
			type: "symbol",
			source: "global/aircraft",
			layout: {
				"icon-image": "fx-arrow",
				"icon-size": [
					"interpolate",
					["linear"],
					["zoom"],
					0,
					.3,
					6,
					.5
				],
				"icon-rotate": ["get", "track"],
				"icon-rotation-alignment": "map",
				"icon-allow-overlap": !0
			},
			paint: {
				"icon-color": "#9be7ff",
				"icon-halo-color": "#02070c",
				"icon-halo-width": 1
			}
		}, g);
	}) : h(i, ["fx:global-aircraft"], "global/aircraft");
}
function _(e) {
	e.getStyle() && (h(e, ["fx:global-imagery"], "global/imagery"), h(e, ["fx:global-wind"], "global/wind"), h(e, ["fx:global-sats", "fx:global-sats-label"], "global/sats"), h(e, ["fx:global-air"], "global/air"), h(e, ["fx:global-fires"], "global/fires"), h(e, ["fx:global-ships"], "global/ships"), h(e, ["fx:global-aircraft"], "global/aircraft"), e.getLayer("fx:home-lights") && e.setLayoutProperty("fx:home-lights", "visibility", "visible"));
}
export { _ as clearGlobal, g as drawGlobal };
