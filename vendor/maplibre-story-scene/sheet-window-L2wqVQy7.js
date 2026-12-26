import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { ct as t, lt as n, r, st as i, ut as a } from "./fx-C6A3OkC5.js";
import { a as o } from "./streets-8PL3bRzj.js";
import { t as s } from "./sheet-life-DubK4xO5.js";
var c = /* @__PURE__ */ e({
	MASK: () => l,
	RING: () => u,
	circleOnScreen: () => _,
	setSheetWindow: () => h,
	sheetWindowOnScreen: () => g
}), l = "fx:sheet-window-mask", u = "fx:sheet-window-ring", d = /* @__PURE__ */ new WeakMap(), f = /* @__PURE__ */ new WeakMap(), p = (e) => [
	"<",
	["distance", {
		type: "Point",
		coordinates: [e.centre[0], e.centre[1]]
	}],
	e.radius
];
function m(e) {
	let t = e.getStyle().layers, n = -1;
	return t.forEach((e, t) => {
		e.type === "raster" && /^istorie/.test(e.id) && (n = t);
	}), n < 0 ? o(e) : t.slice(n + 1).find((e) => e.id !== l)?.id;
}
function h(e, n) {
	if (!e.getStyle()) return;
	let c = r(n).sheetWindow, h = d.get(e);
	h || (h = /* @__PURE__ */ new Map(), d.set(e, h));
	let g = f.get(e);
	if (g || (g = /* @__PURE__ */ new Map(), f.set(e, g)), !c.enabled) {
		for (let t of [l, u]) e.getLayer(t) && e.removeLayer(t);
		for (let [t, n] of h) e.getLayer(t) && e.setFilter(t, n ?? null);
		h.clear();
		for (let [t, n] of g) e.getLayer(t) && e.setLayoutProperty(t, "visibility", n);
		g.clear();
		return;
	}
	let _ = c.paper || n.palette.bg, v = n.palette.ink, { outer: y, hole: b } = t(c), x = {
		type: "Feature",
		properties: {},
		geometry: {
			type: "Polygon",
			coordinates: [y, b]
		}
	}, S = {
		type: "Feature",
		properties: {},
		geometry: {
			type: "LineString",
			coordinates: a(c)
		}
	};
	e.getSource("fx:sheet-window-mask") ? e.getSource(l).setData(x) : e.addSource(l, {
		type: "geojson",
		data: x
	}), e.getSource("fx:sheet-window-ring") ? e.getSource(u).setData(S) : e.addSource(u, {
		type: "geojson",
		data: S
	});
	let C = m(e);
	e.getLayer("fx:sheet-window-mask") ? (e.setPaintProperty(l, "fill-color", _), e.setPaintProperty(l, "fill-opacity", i(c)), C && e.moveLayer(l, C)) : e.addLayer({
		id: l,
		type: "fill",
		source: l,
		paint: {
			"fill-color": _,
			"fill-opacity": i(c),
			"fill-antialias": !1
		}
	}, C), c.ring > 0 && c.ringOpacity > 0 ? e.getLayer("fx:sheet-window-ring") ? (e.setPaintProperty(u, "line-color", v), e.setPaintProperty(u, "line-width", c.ring), e.setPaintProperty(u, "line-opacity", c.ringOpacity)) : e.addLayer({
		id: u,
		type: "line",
		source: u,
		paint: {
			"line-color": v,
			"line-width": c.ring,
			"line-opacity": c.ringOpacity
		}
	}, o(e)) : e.getLayer("fx:sheet-window-ring") && e.removeLayer(u);
	for (let t of s) {
		if (!e.getLayer(t)) continue;
		h.has(t) || h.set(t, e.getFilter(t) ?? void 0);
		let n = h.get(t);
		e.setFilter(t, n ? [
			"all",
			n,
			p(c)
		] : p(c));
	}
	if (!c.labels) for (let t of e.getStyle().layers) t.type !== "symbol" || /^(fx:|three:|od:)/.test(t.id) || g.has(t.id) || (g.set(t.id, e.getLayoutProperty(t.id, "visibility") ?? "visible"), e.setLayoutProperty(t.id, "visibility", "none"));
	else if (g.size) {
		for (let [t, n] of g) e.getLayer(t) && e.setLayoutProperty(t, "visibility", n);
		g.clear();
	}
	e.triggerRepaint();
}
function g(e, t) {
	return n((t) => e.project(t), e.getZoom(), r(t).sheetWindow);
}
function _(e, t) {
	return n((t) => e.project(t), e.getZoom(), {
		enabled: !0,
		centre: [t.lng, t.lat],
		radius: t.radius
	});
}
export { g as n, c as r, _ as t };
