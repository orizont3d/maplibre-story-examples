import { t as e } from "./data-12-ixFeH.js";
import { n as t } from "./color-BFu_iter.js";
import { t as n } from "./grid-cage-BB218Evx.js";
var r = {
	enabled: !1,
	radius: 150,
	feather: 80,
	accent: "#ffb454",
	dim: "#3a4452"
};
function i(e, t = r) {
	return [
		"interpolate",
		["linear"],
		["distance", {
			type: "Point",
			coordinates: e
		}],
		t.radius,
		t.accent,
		t.radius + Math.max(t.feather, 1),
		t.dim
	];
}
function a(e) {
	let t = {
		...r,
		...e?.focusRadius ?? {}
	};
	return t.radius = Math.max(10, Number(t.radius) || r.radius), t.feather = Math.max(0, Number(t.feather) || 0), t;
}
function o(e, t, n, r) {
	let i = r[0] - n[0], a = r[1] - n[1], o = i * i + a * a, s = o === 0 ? 0 : Math.max(0, Math.min(1, ((e - n[0]) * i + (t - n[1]) * a) / o));
	return Math.hypot(e - (n[0] + s * i), t - (n[1] + s * a));
}
function s(e, t, n) {
	let r = Infinity;
	for (let i = 1; i < n.length; i++) r = Math.min(r, o(e, t, n[i - 1], n[i]));
	return n.length > 2 && (n[0][0] !== n[n.length - 1][0] || n[0][1] !== n[n.length - 1][1]) && (r = Math.min(r, o(e, t, n[n.length - 1], n[0]))), r;
}
var c = (e, t, n) => Number.isFinite(e) && t > 0 ? Math.min(n - 1, Math.floor(e / t)) : 0;
function l(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function u(e, t, n, r, i, a) {
	let o = new Uint8ClampedArray(n * r * 4);
	if (!a.length || n < 1 || r < 1) return o;
	let u = 111320 * Math.cos((t[1] + t[3]) / 2 * Math.PI / 180), d = 110574, f = e.map(([e, n]) => [(e - t[0]) * u, (n - t[1]) * d]);
	for (let e = 0; e < r; e++) for (let p = 0; p < n; p++) {
		let m = t[0] + (p + .5) / n * (t[2] - t[0]), h = t[3] - (e + .5) / r * (t[3] - t[1]), g = (m - t[0]) * u, _ = (h - t[1]) * d;
		if (!l(g, _, f)) continue;
		let v = a[Math.min(a.length - 1, c(s(g, _, f), i, a.length))], y = (e * n + p) * 4;
		o[y] = v[0], o[y + 1] = v[1], o[y + 2] = v[2], o[y + 3] = 255;
	}
	return o;
}
var d = {
	enabled: !1,
	src: "",
	bandM: 40,
	opacity: .85,
	colours: []
};
function f(e) {
	let t = {
		...d,
		...e?.stainedGlass ?? {}
	};
	return t.bandM = Math.max(2, Number(t.bandM) || d.bandM), t.opacity = Math.min(1, Math.max(0, Number(t.opacity))), Array.isArray(t.colours) || (t.colours = []), t;
}
function p(e, t, n) {
	let r = n * Math.sqrt(3), i = n * 1.5, a = [];
	for (let o = 0; o < t; o++) for (let t = 0; t < e; t++) {
		let e = t * r + (o % 2 ? r / 2 : 0) + r / 2, s = o * i + n, c = Array.from({ length: 6 }, (t, r) => {
			let i = Math.PI / 3 * r + Math.PI / 6;
			return [e + n * Math.cos(i), s + n * Math.sin(i)];
		});
		a.push(`M${c.map((e) => `${e[0].toFixed(2)} ${e[1].toFixed(2)}`).join("L")}Z`);
		for (let t of c) a.push(`M${e.toFixed(2)} ${s.toFixed(2)}L${t[0].toFixed(2)} ${t[1].toFixed(2)}`);
	}
	return a.join("");
}
function m(e, t, n, r, i, a = n / 14) {
	let o = (e + .5) * n * Math.sqrt(3), s = (t * 1.5 + .5) * n;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${o.toFixed(2)} ${s.toFixed(2)}" width="${o.toFixed(0)}" height="${s.toFixed(0)}" role="img" aria-label="Geometric pattern"><rect width="100%" height="100%" fill="${i}"/><path d="${p(e, t, n)}" fill="none" stroke="${r}" stroke-width="${a.toFixed(2)}" stroke-linejoin="round"/></svg>`;
}
var h = {
	enabled: !1,
	size: 28,
	color: "#1d2329",
	opacity: .12
};
function g(e) {
	let t = {
		...h,
		...e?.kumiko ?? {}
	};
	return t.size = Math.min(120, Math.max(8, Number(t.size) || h.size)), t.opacity = Math.min(1, Math.max(0, Number(t.opacity))), t;
}
var _ = {
	lift: .7,
	exaggeration: 1
}, v = 110574;
function y(e, t, n = _) {
	return Number.isFinite(t) ? [e[0], e[1] + t * n.lift * n.exaggeration / v] : e;
}
var b = {
	..._,
	lines: 70,
	samples: 140
};
function x(e) {
	let t = e?.planOblique ?? {}, n = {
		enabled: !1,
		fill: "#f3f6f7",
		line: "#06141b",
		...b,
		...t
	};
	return n.lines = Math.min(200, Math.max(5, Math.round(Number(n.lines) || b.lines))), n.samples = Math.min(400, Math.max(10, Math.round(Number(n.samples) || b.samples))), n;
}
function S(e, t, n = b) {
	let [r, i, a, o] = e, s = [];
	for (let e = n.lines - 1; e >= 0; e--) {
		let c = i + (o - i) * e / Math.max(1, n.lines - 1), l = [], u = [];
		for (let e = 0; e < n.samples; e++) {
			let i = r + (a - r) * e / (n.samples - 1);
			l.push([i, c]), u.push(y([i, c], t(i, c), n));
		}
		s.push([
			...u,
			...l.slice().reverse(),
			u[0]
		]);
	}
	return s;
}
var C = /* @__PURE__ */ new WeakMap();
async function w(e, t, r) {
	let i = n(t.fx), a = C.get(e);
	if (!i.enabled) {
		a && e.getLayer("three:grid-cage") && e.removeLayer("three:grid-cage"), C.delete(e);
		return;
	}
	if (a) {
		a.setLook(i), e.getLayer("three:grid-cage") || e.addLayer(a, r);
		return;
	}
	let { GridCageLayer: o } = await import("./grid-cage-layer-BAmYWFF5.js");
	if (C.get(e) || !e.getStyle()) return;
	let s = new o(i);
	e.addLayer(s, r), C.set(e, s);
}
var T = "fx:focus-radius", E = /* @__PURE__ */ new WeakMap();
function D(e, t, n, r) {
	E.get(e)?.(), E.delete(e);
	let o = a(n.fx), s = `${t.id}/buildings`;
	if (!o.enabled || !e.getSource(s)) {
		e.getLayer(T) && e.removeLayer(T);
		return;
	}
	let c = o.radius + Math.max(o.feather, 1), l = e.getCenter(), u = (e) => [
		"<=",
		["distance", {
			type: "Point",
			coordinates: e
		}],
		c
	];
	e.getLayer(T) || e.addLayer({
		id: T,
		type: "fill-extrusion",
		source: s,
		"source-layer": "buildings",
		filter: u([l.lng, l.lat]),
		paint: {
			"fill-extrusion-color": i([l.lng, l.lat], o),
			"fill-extrusion-height": [
				"+",
				[
					"coalesce",
					["get", "h"],
					0
				],
				.2
			],
			"fill-extrusion-base": 0,
			"fill-extrusion-opacity": 1,
			"fill-extrusion-vertical-gradient": !1
		}
	}, e.getLayer("three:city") ? "three:city" : r);
	let d = 0, f = (t) => {
		let n = t.originalEvent?.timeStamp ?? d + 61;
		if (n - d < 60 || !e.getLayer(T)) return;
		d = n;
		let r = [t.lngLat.lng, t.lngLat.lat];
		e.setFilter(T, u(r)), e.setPaintProperty(T, "fill-extrusion-color", i(r, o));
	};
	e.on("mousemove", f), E.set(e, () => e.off("mousemove", f));
}
var O = "fx:plan-oblique", k = /* @__PURE__ */ new WeakMap();
function A(e, t, n) {
	k.get(e)?.(), k.delete(e);
	let r = x(t.fx);
	if (!r.enabled) {
		for (let t of [O]) e.getLayer(t) && e.removeLayer(t);
		e.getSource(O) && e.removeSource(O);
		return;
	}
	e.getSource(O) || e.addSource(O, {
		type: "geojson",
		data: {
			type: "FeatureCollection",
			features: []
		}
	}), e.getLayer(O) || e.addLayer({
		id: O,
		type: "fill",
		source: O,
		paint: {
			"fill-color": r.fill,
			"fill-outline-color": r.line,
			"fill-opacity": 1
		}
	}, n);
	let i = () => {
		let t = e.getBounds(), n = S([
			t.getWest(),
			t.getSouth(),
			t.getEast(),
			t.getNorth()
		], (t, n) => {
			let r = e.queryTerrainElevation?.([t, n]);
			return typeof r == "number" ? r : NaN;
		}, r);
		e.getSource(O)?.setData({
			type: "FeatureCollection",
			features: n.map((e) => ({
				type: "Feature",
				properties: {},
				geometry: {
					type: "Polygon",
					coordinates: [e]
				}
			}))
		});
	}, a = () => {
		i(), e.once("idle", i);
	};
	e.on("moveend", a), k.set(e, () => {
		e.off("moveend", a), e.off("idle", i);
	}), a();
}
var j = "fx:kumiko", M = "fx:kumiko-tile";
async function N(e, t, n) {
	let r = g(t.fx);
	if (!r.enabled) {
		e.getLayer(j) && e.removeLayer(j), e.hasImage(M) && e.removeImage(M);
		return;
	}
	if (e.getLayer(j)) {
		e.setPaintProperty(j, "background-opacity", r.opacity);
		return;
	}
	let i = r.size, a = Math.round(i * Math.sqrt(3)), o = Math.round(i * 3), s = m(1, 2, i, r.color, "none"), c = new Image(a * 2, o * 2);
	if (c.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(s)}`, await c.decode().catch(() => void 0), !e.getStyle() || e.getLayer(j)) return;
	let l = document.createElement("canvas");
	l.width = a * 2, l.height = o * 2;
	let u = l.getContext("2d");
	if (!u || !c.complete) return;
	u.drawImage(c, 0, 0, l.width, l.height), e.hasImage(M) || e.addImage(M, u.getImageData(0, 0, l.width, l.height), { pixelRatio: 2 });
	let d = e.getStyle().layers.find((e) => e.id !== "background" && e.type !== "background")?.id;
	e.addLayer({
		id: j,
		type: "background",
		paint: {
			"background-pattern": M,
			"background-opacity": r.opacity
		}
	}, d ?? n);
}
var P = "fx:glass-";
async function F(n, r, i) {
	for (let e of n.getStyle()?.layers ?? []) e.id.startsWith(P) && (n.removeLayer(e.id), n.getSource(e.id) && n.removeSource(e.id));
	let a = f(r.fx);
	if (!a.enabled || !a.src) return;
	let o = (a.colours.length ? a.colours : r.palette.ramp).map((e) => t(e)).filter((e) => !!e);
	if (!o.length) return;
	let s = await (await fetch(e(a.src))).json();
	n.getStyle() && s.features.filter((e) => e.geometry && (e.geometry.type === "Polygon" || e.geometry.type === "MultiPolygon")).slice(0, 80).forEach((e, t) => {
		let r = (e.geometry.type === "Polygon" ? [e.geometry.coordinates] : e.geometry.coordinates).map((e) => e[0]).sort((e, t) => t.length - e.length)[0];
		if (!r || r.length < 4) return;
		let s = r.map((e) => e[0]), c = r.map((e) => e[1]), l = [
			Math.min(...s),
			Math.min(...c),
			Math.max(...s),
			Math.max(...c)
		], d = (l[2] - l[0]) * Math.cos((l[1] + l[3]) / 2 * Math.PI / 180) / Math.max(l[3] - l[1], 1e-9), f = d >= 1 ? 192 : Math.max(8, Math.round(192 * d)), p = d >= 1 ? Math.max(8, Math.round(192 / d)) : 192, m = document.createElement("canvas");
		m.width = f, m.height = p;
		let h = m.getContext("2d");
		if (!h) return;
		h.putImageData(new ImageData(new Uint8ClampedArray(u(r, l, f, p, a.bandM, o)), f, p), 0, 0);
		let g = `${P}${t}`;
		n.addSource(g, {
			type: "image",
			url: m.toDataURL("image/png"),
			coordinates: [
				[l[0], l[3]],
				[l[2], l[3]],
				[l[2], l[1]],
				[l[0], l[1]]
			]
		}), n.addLayer({
			id: g,
			type: "raster",
			source: g,
			paint: {
				"raster-opacity": a.opacity,
				"raster-fade-duration": 0
			}
		}, i);
	});
}
function I(e, t, n, r) {
	return D(e, t, n, r), A(e, n, r), N(e, n, r), F(e, n, r), w(e, n, r);
}
export { I as setLowcostB };
