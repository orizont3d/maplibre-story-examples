import { t as e } from "./react-B4u1yd7E.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { l as n } from "./globe-math-Cbq0OgZm.js";
import { t as r } from "./initial-state-DOMrI6Io.js";
import { t as i } from "./anim-clock-CYCznRoQ.js";
import { t as a } from "./geojson-source-D2DSXDE1.js";
import { n as o, t as s } from "./home-screen-QiSPUQ7e.js";
import { t as c } from "./live-source-CruWiTqd.js";
import { t as l } from "./sky-moment-jCacPiwc.js";
import { n as u, t as d } from "./frame-cap-iHRzfy7X.js";
import { t as f } from "./globe-skin-DMHpoiUl.js";
import { t as p } from "./debug-flags-Cti1xYiQ.js";
var m = {
	medium: 600,
	expanded: 840,
	large: 1200,
	xlarge: 1600
}, h = (e) => `(max-width: ${m[e] - .02}px)`, g = (e) => `(min-width: ${m[e]}px)`;
h("medium"), h("expanded"), h("large"), h("xlarge"), g("medium"), g("expanded"), g("large"), g("xlarge"), `${g("large")}${h("xlarge")}`;
var _ = (e, t) => e < m[t], v = (e, t, r) => {
	let i = n("sun", r);
	return l(i.ra, i.dec, e, t, r);
};
e();
var y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), x = 0;
function S(e) {
	if (!y.has(e)) {
		y.add(e), x += 1;
		for (let e of b) e();
	}
}
var C = "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png", w = "home/cities", T = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";
function E(e, t = 72) {
	let n = f.warm, r = -1;
	return o(t, (a) => {
		let o = i();
		if (u(r, o)) return d(e), !1;
		r = o;
		let s = o * 1e3 % 1800 / 1800, c = t / 2;
		a.clearRect(0, 0, t, t), a.beginPath(), a.arc(c, c, c * (.35 + .55 * s), 0, Math.PI * 2), a.fillStyle = n, a.globalAlpha = .35 * (1 - s), a.fill(), a.globalAlpha = 1;
		let l = a.createRadialGradient(c, c, 0, c, c, c * .5);
		return l.addColorStop(0, n), l.addColorStop(1, "rgba(0,0,0,0)"), a.globalAlpha = .55, a.fillStyle = l, a.beginPath(), a.arc(c, c, c * .5, 0, Math.PI * 2), a.fill(), a.globalAlpha = 1, a.beginPath(), a.arc(c, c, c * .17, 0, Math.PI * 2), a.fillStyle = f.core, a.strokeStyle = n, a.lineWidth = 5, a.fill(), a.stroke(), !0;
	});
}
var D = p("space"), O = [];
function k(e, t) {
	let n = (e, n) => +(v(e, n, t) < -6);
	return {
		type: "FeatureCollection",
		features: [...e.map((e) => ({
			type: "Feature",
			properties: {
				id: e.id,
				name: e.name,
				far: 0,
				night: n(e.lng, e.lat)
			},
			geometry: {
				type: "Point",
				coordinates: [e.lng, e.lat]
			}
		})), ...R(e).map((e) => ({
			type: "Feature",
			properties: {
				id: e.id,
				name: e.label,
				far: 1,
				night: n(e.lng, e.lat)
			},
			geometry: {
				type: "Point",
				coordinates: [e.lng, e.lat]
			}
		}))]
	};
}
function A(e, t = !1) {
	let n = e.getContainer();
	n.classList.add("globe-ready"), t && n.classList.add("globe-fallback");
}
function j(e) {
	let t = e.getContainer();
	t.classList.contains("globe-ready") || (t.classList.add("globe-pending"), window.setTimeout(() => {
		t.classList.contains("globe-ready") || A(e, !0);
	}, 1e4));
}
var M = null, N = null, P = (e) => ({
	rim: e.ui?.["accent-secondary"] ?? "#39a9ff",
	warm: e.ui?.sun ?? "#ffd166",
	night: "#02070c"
});
function F(e, n, r) {
	(t(n).spikes.enabled || e.getLayer("fx:home-spikes")) && import("./pop-spikes-layer-D_hsvrx7.js").then(({ setSpikes: i }) => i(e, n, t(n).spikes, r));
}
async function I(e, n, r) {
	try {
		let { SpaceLayer: i } = await import("./space-layer-uEf2fKGj.js"), a = P(n), o = t(n).atmosphere;
		if (e.getLayer("three:space")) return M?.setColors(a), M?.setLook(o, a.rim), !0;
		let s = new i(a, D, o);
		return s.setDate(N), s.onReady = () => A(e), M = s, e.addLayer(s, r), !0;
	} catch (t) {
		return console.warn("space layer unavailable, using the base map", t), A(e, !0), !1;
	}
}
function L(e, n) {
	if (!s.has(e)) return;
	let r = P(n);
	e.getLayer("three:space") && (M?.setColors(r), M?.setLook(t(n).atmosphere, r.rim));
	let i = e.getStyle().layers.find((e) => e.type === "symbol")?.id;
	a(e, "home/graticule", K(10)), !t(n).atmosphere.skyMap && !e.getLayer("fx:home-graticule") && e.addLayer({
		id: "fx:home-graticule",
		type: "line",
		source: "home/graticule",
		maxzoom: 6,
		paint: {
			"line-color": "#9fd3d6",
			"line-width": [
				"match",
				["get", "kind"],
				"equator",
				1,
				.6
			],
			"line-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				1,
				.22,
				5.5,
				0
			]
		}
	}, i), F(e, n, i);
}
function R(e, t = 250) {
	let n = [], r = (e, n) => Math.hypot((e.lng - n.lng) * Math.cos((e.lat + n.lat) / 2 * Math.PI / 180), e.lat - n.lat) * 111.32 < t;
	for (let t of e) {
		let e = n.find((e) => r(e, t));
		e ? (e.n++, (t.days ?? 0) > e.days && Object.assign(e, {
			id: t.id,
			name: t.name,
			lng: t.lng,
			lat: t.lat,
			days: t.days ?? 0
		})) : n.push({
			id: t.id,
			name: t.name,
			lng: t.lng,
			lat: t.lat,
			n: 1,
			days: t.days ?? 0
		});
	}
	return n.map((e) => ({
		...e,
		label: e.n > 1 ? `${e.name.split(/[-\s]/)[0]} · ${e.n}` : e.name
	}));
}
var z = /* @__PURE__ */ new WeakMap();
function B(e, t) {
	let n = z.get(e);
	if (!t) {
		if (!n) return;
		for (let t of n) e.getLayer(t.id) && e.setLayoutProperty(t.id, "visibility", t.visibility ?? "visible");
		z.delete(e);
		return;
	}
	if (n && n.every((t) => !e.getLayer(t.id) || e.getLayoutProperty(t.id, "visibility") === "none")) return;
	z.delete(e);
	let r = [];
	for (let t of e.getStyle().layers) !("source-layer" in t) || t.id.startsWith("fx:") || t.id.startsWith("od:") || (r.push({
		id: t.id,
		visibility: e.getLayoutProperty(t.id, "visibility")
	}), e.setLayoutProperty(t.id, "visibility", "none"));
	z.set(e, r);
}
function V(e) {
	let t = e.getContainer(), n = t.clientWidth, i = t.clientHeight, a = _(n, "large"), o = document.querySelector(".home"), s = !a && o ? Math.round(o.getBoundingClientRect().right) : 0, c = a && o ? Math.round(o.getBoundingClientRect().height) : 0;
	e.setPadding({
		left: s,
		top: 0,
		right: 0,
		bottom: c
	});
	let l = Math.max(200, Math.min(i - c, n - s)), u = Math.max(.8, Math.min(3, Math.log2(.72 * l * Math.PI / 512)));
	Math.abs(e.getZoom() - r.zoom) < .05 && e.jumpTo({ zoom: u });
}
function H(e, t, n, r, i, o) {
	let l = [
		"fx:home-lights",
		"fx:home-day",
		"fx:home-cities",
		"fx:home-labels",
		"three:space",
		"fx:home-bathy",
		"fx:home-spikes",
		"fx:home-graticule"
	];
	if (e.getLayer("fx:home-day") && e.removeLayer("fx:home-day"), !n) {
		s.delete(e), G(e), B(e, !1), e.setPadding({
			left: 0,
			top: 0,
			right: 0,
			bottom: 0
		});
		for (let t of l) e.getLayer(t) && e.removeLayer(t);
		return;
	}
	s.add(e), j(e), B(e, !0), V(e), e.setSky({
		"sky-color": "#02070c",
		"horizon-color": "#02070c",
		"fog-color": "#02070c",
		"fog-ground-blend": 0,
		"horizon-fog-blend": 0,
		"sky-horizon-blend": 0,
		"atmosphere-blend": 0
	}), e.getSource("home/lights") || e.addSource("home/lights", {
		type: "raster",
		tiles: [C],
		tileSize: 256,
		maxzoom: 8,
		attribution: c
	}), O = r, a(e, w, k(r, N ?? /* @__PURE__ */ new Date()));
	let u = e.getStyle().layers.find((e) => e.type === "symbol")?.id;
	e.getSource("home/bathy") || e.addSource("home/bathy", {
		type: "raster-dem",
		tiles: [T],
		encoding: "terrarium",
		tileSize: 256,
		maxzoom: 10,
		attribution: "Bathymetry: Terrain Tiles (Mapzen / AWS Open Data; ETOPO1, GEBCO)"
	}), e.getLayer("fx:home-bathy") || e.addLayer({
		id: "fx:home-bathy",
		type: "color-relief",
		source: "home/bathy",
		paint: {
			"color-relief-color": [
				"interpolate",
				["linear"],
				["elevation"],
				-1e4,
				"#020a16",
				-6e3,
				"#06203a",
				-4e3,
				"#0a3354",
				-2e3,
				"#0f4a6e",
				-500,
				"#17668a",
				-120,
				"#2b8ca3",
				-20,
				"#5fb4bf",
				-.5,
				"rgba(95,180,191,0.85)",
				0,
				"rgba(0,0,0,0)"
			],
			"color-relief-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				3,
				0,
				4.5,
				.9,
				9,
				.9,
				10.5,
				0
			]
		}
	}, u), e.getLayer("fx:home-lights") || e.addLayer({
		id: "fx:home-lights",
		type: "raster",
		source: "home/lights",
		maxzoom: 7,
		paint: { "raster-opacity": [
			"interpolate",
			["linear"],
			["zoom"],
			4,
			.9,
			6.5,
			0
		] }
	}, u), I(e, t, u).then((t) => {
		t && e.getLayer("fx:home-lights") && e.setLayoutProperty("fx:home-lights", "visibility", "none");
	}), F(e, t, u);
	let d = `home-dot-${t.id}`;
	e.hasImage(d) || e.addImage(d, i ? {
		...E(e),
		render() {
			return !1;
		}
	} : E(e), { pixelRatio: 2 });
	let p = [
		"case",
		[
			"<",
			["zoom"],
			4
		],
		[
			"==",
			["get", "far"],
			1
		],
		[
			"==",
			["get", "far"],
			0
		]
	];
	e.getLayer("fx:home-cities") || e.addLayer({
		id: "fx:home-cities",
		type: "symbol",
		source: w,
		filter: p,
		layout: {
			"icon-image": d,
			"icon-allow-overlap": !0
		}
	}), e.getLayer("fx:home-labels") || e.addLayer({
		id: "fx:home-labels",
		type: "symbol",
		source: w,
		filter: p,
		layout: {
			"text-field": ["get", "name"],
			"text-font": t.fonts?.labels ?? ["Noto Sans Regular"],
			"text-size": 16,
			"text-radial-offset": 1.3,
			"text-variable-anchor": [
				"top",
				"right",
				"left",
				"bottom"
			],
			"text-allow-overlap": !1,
			"text-letter-spacing": .08,
			"text-max-width": 30
		},
		paint: {
			"text-color": f.labelStrong,
			"text-halo-color": f.space,
			"text-halo-width": 2.4,
			"text-halo-blur": .6,
			"text-opacity": [
				"case",
				[
					"==",
					["get", "night"],
					1
				],
				.92,
				1
			]
		}
	});
	let m = (t) => {
		let n = e.queryRenderedFeatures(t.point, { layers: ["fx:home-cities", "fx:home-labels"] })[0];
		n && o && o(String(n.properties?.id));
	}, h = (t) => {
		e.getCanvas().style.cursor = "pointer";
		let n = t.features?.[0]?.properties?.id;
		n != null && S(String(n));
	}, g = () => {
		e.getCanvas().style.cursor = "";
	};
	e.on("click", m), e.on("mouseenter", "fx:home-cities", h), e.on("mouseleave", "fx:home-cities", g), e.on("mouseenter", "fx:home-labels", h), e.on("mouseleave", "fx:home-labels", g);
	let _ = () => V(e);
	return window.addEventListener("resize", _), window.addEventListener("od:relayout", _), () => {
		window.removeEventListener("resize", _), window.removeEventListener("od:relayout", _), e.off("click", m), e.off("mouseenter", "fx:home-cities", h), e.off("mouseleave", "fx:home-cities", g), e.off("mouseenter", "fx:home-labels", h), e.off("mouseleave", "fx:home-labels", g), g();
	};
}
var U = "home/quakes";
function W(e, n, r, i) {
	N = r, M?.setDate(r), e.getSource(w) && O.length && a(e, w, k(O, r ?? /* @__PURE__ */ new Date()));
	let o = {
		type: "FeatureCollection",
		features: (t(n).atmosphere.skyMap ? [] : i).map((e, t) => ({
			type: "Feature",
			id: t,
			properties: {
				mag: e.mag,
				depth: e.depth,
				age: e.daysBefore,
				label: t === 0 ? `M${e.mag.toFixed(1)}` : ""
			},
			geometry: {
				type: "Point",
				coordinates: [e.lng, e.lat]
			}
		}))
	};
	a(e, U, o);
	let s = f.live, c = [
		"interpolate",
		["linear"],
		["get", "depth"],
		0,
		"#b8fdff",
		70,
		s,
		300,
		f.liveDeep
	], l = [
		"interpolate",
		["exponential", 1.6],
		["get", "mag"],
		2.5,
		1,
		4.5,
		2.1,
		6,
		4.2,
		7,
		7,
		8,
		10.5,
		9,
		15.4
	], u = [
		"interpolate",
		["linear"],
		["get", "age"],
		0,
		1,
		30,
		.35
	], d = e.getLayer("fx:home-cities") ? "fx:home-cities" : void 0;
	e.getLayer("fx:quakes-halo") || (e.addLayer({
		id: "fx:quakes-halo",
		type: "circle",
		source: U,
		paint: {
			"circle-color": c,
			"circle-radius": [
				"*",
				2.6,
				l
			],
			"circle-blur": 1,
			"circle-opacity": [
				"*",
				.45,
				u
			],
			"circle-pitch-alignment": "map"
		}
	}, d), e.addLayer({
		id: "fx:quakes",
		type: "circle",
		source: U,
		paint: {
			"circle-color": c,
			"circle-radius": l,
			"circle-opacity": [
				"*",
				.25,
				u
			],
			"circle-stroke-color": c,
			"circle-stroke-width": 1.2,
			"circle-stroke-opacity": [
				"*",
				.95,
				u
			],
			"circle-pitch-alignment": "map"
		}
	}, d), e.addLayer({
		id: "fx:quakes-label",
		type: "symbol",
		source: U,
		filter: [
			"!=",
			["get", "label"],
			""
		],
		layout: {
			"text-field": ["get", "label"],
			"text-font": n.fonts?.labels ?? ["Noto Sans Regular"],
			"text-size": 12,
			"text-offset": [0, -1.6],
			"text-allow-overlap": !0
		},
		paint: {
			"text-color": s,
			"text-halo-color": f.space,
			"text-halo-width": 1.5
		}
	}, d));
}
function G(e) {
	for (let t of [
		"fx:quakes-label",
		"fx:quakes",
		"fx:quakes-halo"
	]) e.getLayer(t) && e.removeLayer(t);
}
function K(e = 10) {
	let t = [];
	for (let n = -180; n < 180; n += e) {
		let e = [];
		for (let t = -80; t <= 80; t += 2) e.push([n, t]);
		t.push({
			type: "Feature",
			properties: {
				kind: "meridian",
				v: n
			},
			geometry: {
				type: "LineString",
				coordinates: e
			}
		});
	}
	for (let n = -80; n <= 80; n += e) {
		let e = [];
		for (let t = -180; t <= 180; t += 2) e.push([t, n]);
		t.push({
			type: "Feature",
			properties: {
				kind: n === 0 ? "equator" : "parallel",
				v: n
			},
			geometry: {
				type: "LineString",
				coordinates: e
			}
		});
	}
	return {
		type: "FeatureCollection",
		features: t
	};
}
export { G as clearHomeMoment, V as composeGlobe, K as graticule, s as onHomeScreen, k as placeFeatures, R as placeGroups, B as quietBasemap, L as refreshHomeLook, H as setHome, W as setHomeMoment };
