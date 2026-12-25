import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { l as t } from "./style-layers-BHgiFSu0.js";
var n = /* @__PURE__ */ e({
	DATA_LABELS: () => w,
	MAJOR_ROADS: () => s,
	blockSize: () => v,
	labelBlock: () => _,
	majorOnly: () => u,
	quietMap: () => T,
	raiseLabelBlocks: () => y,
	setDeclutter: () => o,
	shieldCards: () => h,
	shieldSquares: () => f
}), r = ["poi", "aerodrome_label"], i = /* @__PURE__ */ new WeakMap(), a = (e) => e.id === "fx:landmarks" || e.type === "symbol" && r.includes(String(e["source-layer"] ?? ""));
function o(e, n) {
	let r = e.getStyle();
	if (!r) return Promise.resolve();
	let o = i.get(e);
	o || (o = /* @__PURE__ */ new Map(), i.set(e, o));
	for (let i of r.layers) a(i) && (n ? (o.has(i.id) || o.set(i.id, t(e, i.id) ? "visible" : e.getLayoutProperty(i.id, "visibility") ?? "visible"), e.getLayoutProperty(i.id, "visibility") !== "none" && e.setLayoutProperty(i.id, "visibility", "none")) : o.has(i.id) && (t(e, i.id) || e.setLayoutProperty(i.id, "visibility", o.get(i.id)), o.delete(i.id)));
	n || o.clear();
	let s = d(e, n);
	return n || h(e, null), s;
}
var s = [
	"motorway",
	"trunk",
	"primary",
	"secondary"
], c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap();
function u(e, t) {
	let n = [
		"match",
		["get", "class"],
		s,
		!0,
		!1
	];
	return e ? [
		"all",
		t(e),
		n
	] : n;
}
async function d(e, t) {
	let n = e.getStyle();
	if (!n) return;
	let r = n.layers.filter((e) => e.type === "symbol" && e["source-layer"] === "transportation_name");
	if (!r.length) return;
	let i = (l.get(e) ?? 0) + 1;
	l.set(e, i);
	let a = c.get(e);
	a || (a = /* @__PURE__ */ new Map(), c.set(e, a));
	let o = (e, t) => JSON.stringify(e ?? null) === JSON.stringify(t ?? null);
	if (t) {
		let t = await import("./dist-CysrP2CY.js");
		if (l.get(e) !== i) return;
		let n = (e) => t.expression.isExpressionFilter(e) ? e : t.convertFilter(e);
		for (let t of r) {
			if (!e.getLayer(t.id)) continue;
			let r = e.getFilter(t.id), i = a.get(t.id);
			if (i && o(r, i.clip)) continue;
			let s = u(r, n);
			a.set(t.id, {
				own: r,
				clip: s
			}), e.setFilter(t.id, s);
		}
	} else {
		for (let t of r) {
			let n = a.get(t.id);
			n && e.getLayer(t.id) && o(e.getFilter(t.id), n.clip) && e.setFilter(t.id, n.own ?? null);
		}
		a.clear();
	}
}
function f(e, t, n) {
	let r = [], i = 1.5 * t, a = n * Math.PI / 180;
	for (let n of e) {
		if (n.w < 1 || n.h < 1) continue;
		let e = Math.min(n.w, n.h), o = e / Math.ceil(e / 96), s = Math.max(1, Math.round(n.w / o)), c = Math.max(1, Math.round(n.h / o)), l = n.w / s, u = n.h / c, d = Math.max(l, u);
		for (let e = 0; e < s; e++) for (let o = 0; o < c; o++) {
			let s = n.x + l * (e + .5), c = n.y + u * (o + .5), f = Math.atan((c - t / 2) / i), p = Math.cos(a - f);
			if (p <= .02) continue;
			let m = .5 + .5 * (p / (Math.cos(a) * Math.cos(f)));
			r.push({
				x: s,
				y: c,
				size: d * 1.1 / m
			});
		}
	}
	return r;
}
var p = "od:cards:block", m = /* @__PURE__ */ new WeakMap();
function h(e, t) {
	if (!e.getStyle()) return;
	if (!t?.length) {
		if (!m.has(e)) return;
		e.getLayer(p) && e.removeLayer(p), e.getSource(p) && e.removeSource(p), m.delete(e);
		return;
	}
	let n = e.getCenter(), r = `${n.lng.toFixed(7)},${n.lat.toFixed(7)},${e.getZoom().toFixed(4)},${e.getBearing().toFixed(3)},${e.getPitch().toFixed(3)}|${t.map((e) => [
		e.x,
		e.y,
		e.w,
		e.h
	].map(Math.round).join(",")).join(";")}`;
	if (m.get(e) === r && e.getLayer(p)) return;
	m.set(e, r);
	let i = {
		type: "FeatureCollection",
		features: f(t, e.getContainer().clientHeight, e.getPitch()).map((t) => {
			let n = e.unproject([t.x, t.y]);
			return {
				type: "Feature",
				properties: { s: t.size / 32 },
				geometry: {
					type: "Point",
					coordinates: [n.lng, n.lat]
				}
			};
		})
	}, a = e.getSource(p);
	a ? a.setData(i) : e.addSource(p, {
		type: "geojson",
		data: i
	}), e.hasImage(g) || e.addImage(g, {
		width: 32,
		height: 32,
		data: /* @__PURE__ */ new Uint8Array(4096)
	}), e.getLayer(p) || e.addLayer({
		id: p,
		type: "symbol",
		source: p,
		layout: {
			"icon-image": g,
			"icon-size": ["get", "s"],
			"icon-allow-overlap": !0,
			"icon-ignore-placement": !1,
			"icon-padding": 0,
			"icon-pitch-alignment": "viewport",
			"icon-rotation-alignment": "viewport"
		},
		paint: { "icon-opacity": 0 }
	});
	let o = e.getStyle().layers;
	o[o.length - 1]?.id !== p && e.moveLayer(p);
}
var g = "od-blank";
function _(e, t) {
	if (t.type !== "circle" || !t.metadata?.["od:block-labels"]) return;
	let n = v(t.paint?.["circle-radius"] ?? 5, t.paint?.["circle-stroke-width"]);
	if (n === null) return;
	e.hasImage(g) || e.addImage(g, {
		width: 32,
		height: 32,
		data: /* @__PURE__ */ new Uint8Array(4096)
	});
	let r = `${t.id}:block`;
	e.getLayer(r) && e.removeLayer(r), e.addLayer({
		id: r,
		type: "symbol",
		source: t.source,
		...t["source-layer"] ? { "source-layer": t["source-layer"] } : {},
		...t.filter ? { filter: t.filter } : {},
		...t.minzoom === void 0 ? {} : { minzoom: t.minzoom },
		...t.maxzoom === void 0 ? {} : { maxzoom: t.maxzoom },
		layout: {
			"icon-image": g,
			"icon-size": n,
			"icon-allow-overlap": !0,
			"icon-ignore-placement": !1
		},
		paint: { "icon-opacity": 0 }
	});
}
function v(e, t) {
	let n = (typeof t == "number" ? t : 0) + 2;
	if (typeof e == "number") return 2 * (e + n) / 32;
	if (Array.isArray(e) && e[0] === "interpolate" && JSON.stringify(e[2]) === "[\"zoom\"]") {
		let t = [...e];
		for (let e = 4; e < t.length; e += 2) {
			if (typeof t[e] != "number") return null;
			t[e] = 2 * (t[e] + n) / 32;
		}
		return t;
	}
	return JSON.stringify(e).includes("\"zoom\"") ? null : [
		"/",
		[
			"*",
			2,
			e
		],
		32
	];
}
function y(e) {
	for (let t of e.getStyle().layers) t.id.endsWith(":block") && e.moveLayer(t.id);
}
var b = /* @__PURE__ */ new WeakMap(), x = {
	line: "line-opacity",
	fill: "fill-opacity",
	"fill-extrusion": "fill-extrusion-opacity"
}, S = ["water", "waterway"], C = {
	...x,
	circle: "circle-opacity"
}, w = ["fx:dorling-label", "fx:main-road-landmark"];
function T(e, t, n) {
	let r = e.getStyle();
	if (!r) return;
	let i = b.get(e);
	i || (i = /* @__PURE__ */ new Map(), b.set(e, i));
	for (let [t, n] of i) e.getLayer(t) && ("prop" in n ? e.setPaintProperty(t, n.prop, n.own) : e.setLayoutProperty(t, "visibility", n.vis));
	if (i.clear(), !t) return;
	let a = (t) => {
		i.has(t) || i.set(t, { vis: e.getLayoutProperty(t, "visibility") ?? "visible" }), e.setLayoutProperty(t, "visibility", "none");
	};
	for (let o of r.layers) {
		let r = o["source-layer"];
		if (t.relief === !1 && o.type === "hillshade" && a(o.id), t.labels === "nothing" && o.type === "symbol" && !o.id.startsWith("fx:country-border") && !w.includes(o.id) || t.buildings === !1 && r === "building" && !o.id.startsWith("fx:") && !o.id.startsWith("od:")) {
			a(o.id);
			continue;
		}
		if (t.extrusions === !1 && o.type === "fill-extrusion") {
			i.has(o.id) || i.set(o.id, {
				prop: "fill-extrusion-opacity",
				own: e.getPaintProperty(o.id, "fill-extrusion-opacity")
			}), e.setPaintProperty(o.id, "fill-extrusion-opacity", 0);
			continue;
		}
		if (t.ours !== void 0 && t.ours < 1 && o.id.startsWith("od:")) {
			let r = C[o.type];
			if (r) {
				let a = e.getPaintProperty(o.id, r);
				i.set(o.id, {
					prop: r,
					own: a
				}), e.setPaintProperty(o.id, r, n(a ?? 1, t.ours));
			}
			continue;
		}
		if (!r || o.id.startsWith("fx:") || o.id.startsWith("od:") || o.id.startsWith("three:")) continue;
		let s = x[o.type];
		if (s && t.basemap !== void 0 && t.basemap < 1 && !S.includes(r)) {
			let r = e.getPaintProperty(o.id, s);
			i.set(o.id, {
				prop: s,
				own: r
			}), e.setPaintProperty(o.id, s, n(r, t.basemap));
		}
		o.type === "symbol" && t.labels && t.labels !== "major" && (t.labels !== "places" || r !== "place" && r !== "water_name") && a(o.id);
	}
}
export { h as n, n as t };
