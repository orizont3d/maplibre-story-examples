import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { r as t } from "./style-layers-BHgiFSu0.js";
var n = /* @__PURE__ */ e({
	DRAWN_SHEET: () => r,
	FEATHER: () => o,
	SHEET_BUILDINGS: () => l,
	drapeDrawnSheet: () => c,
	featherCanvas: () => s,
	keepDrawnSheetUnder: () => f,
	sheetBuildings: () => u,
	sheetUnderId: () => i,
	undrapeDrawnSheet: () => d
}), r = "fx:drawn-sheet";
function i(e) {
	let t = e.find((e) => /^building$/.test(e.id) || /^(highway|road|tunnel|bridge)_/.test(e.id) || e.type === "hillshade" || /^fx:contour/.test(e.id) || /^cladiri-3d/.test(e.id) || e.type === "fill-extrusion");
	if (t) return t.id;
	let n = e.filter((e) => !e.id.startsWith("od:") && !e.id.startsWith("fx:"));
	return n[n.map((e) => e.type !== "symbol").lastIndexOf(!0) + 1]?.id;
}
function a(e) {
	return i(e.getStyle()?.layers ?? []);
}
var o = .12;
function s(e) {
	let t = e.getContext("2d");
	if (!t) return;
	let n = e.width, r = e.height, i = n * o, a = r * o;
	t.save(), t.globalCompositeOperation = "destination-in";
	let s = (e, n, r, i) => {
		let a = t.createLinearGradient(e, n, r, i);
		return a.addColorStop(0, "rgba(0,0,0,0)"), a.addColorStop(1, "rgba(0,0,0,1)"), a;
	};
	t.fillStyle = s(0, 0, i, 0), t.fillRect(0, 0, i, r), t.fillStyle = s(n, 0, n - i, 0), t.fillRect(n - i, 0, i, r), t.fillStyle = s(0, 0, 0, a), t.fillRect(0, 0, n, a), t.fillStyle = s(0, r, 0, r - a), t.fillRect(0, r - a, n, a), t.restore();
}
function c(e, t, n) {
	e.getStyle() && (s(t), e.once("idle", () => {
		try {
			let n = e.getLayer("building") ? e.queryRenderedFeatures({ layers: ["building"] }) : [];
			console.info(`export: after the drape, ${n.length} basemap buildings drawn (zoom ${e.getZoom().toFixed(1)}, pitch ${e.getPitch().toFixed(0)}); the sheet ${t.width} x ${t.height} px, its edges feathered ${Math.round(o * 100)} %`);
		} catch {}
	}), d(e), e.addSource(r, {
		type: "canvas",
		canvas: t,
		coordinates: n,
		animate: !1
	}), e.addLayer({
		id: r,
		type: "raster",
		source: r,
		paint: {
			"raster-opacity": 1,
			"raster-fade-duration": 0,
			"raster-resampling": "linear"
		}
	}, a(e)), e.triggerRepaint());
}
var l = "fx:drawn-sheet-buildings";
function u(e, n) {
	if (!e.getStyle() || !n.sources.buildings || e.getLayer("fx:drawn-sheet-buildings")) return;
	t(e, n, "buildings");
	let i = `${n.id}/buildings`;
	if (!e.getSource(i)) return;
	let a = e.getStyle().layers.findIndex((e) => e.id === r), o = e.getStyle().layers[a + 1]?.id;
	e.addLayer({
		id: l,
		type: "fill",
		source: i,
		"source-layer": "buildings",
		paint: {
			"fill-color": "#8f8878",
			"fill-opacity": .95,
			"fill-antialias": !0
		}
	}, o);
	let s = (t) => {
		try {
			if (!e.getLayer("fx:drawn-sheet-buildings")) return;
			let n = e.queryRenderedFeatures({ layers: [l] }).length, r = e.getLayer("building") ? e.queryRenderedFeatures({ layers: ["building"] }).length : 0;
			console.info(`export: buildings drawn ${t}: ${n} of the city's own footprints, ${r} of the basemap's (zoom ${e.getZoom().toFixed(1)}, pitch ${e.getPitch().toFixed(0)}, tiles ${e.areTilesLoaded() ? "in" : "loading"})`);
		} catch {}
	};
	e.once("idle", () => s("at idle")), window.setTimeout(() => s("1 s after"), 1e3), window.setTimeout(() => s("3 s after"), 3e3);
}
function d(e) {
	e.getStyle() && (e.getLayer("fx:drawn-sheet-buildings") && e.removeLayer(l), e.getLayer("fx:drawn-sheet") && e.removeLayer(r), e.getSource("fx:drawn-sheet") && e.removeSource(r));
}
function f(e) {
	if (!e.getStyle() || !e.getLayer("fx:drawn-sheet")) return;
	let t = a(e);
	t && t !== "fx:drawn-sheet" && e.moveLayer(r, t);
}
export { d as i, n, u as r, c as t };
