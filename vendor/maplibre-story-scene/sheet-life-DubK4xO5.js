import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { r as t } from "./fx-C6A3OkC5.js";
import { r as n } from "./style-layers-DNDs6EFU.js";
var r = /* @__PURE__ */ e({
	HOUSES: () => o,
	MASS: () => i,
	MASS_LINE: () => a,
	SHEET_LIFE_LAYERS: () => c,
	TREES: () => s,
	setSheetLife: () => f
}), i = "fx:sheet-mass", a = "fx:sheet-mass-outline", o = "fx:sheet-houses", s = "fx:sheet-trees", c = [
	i,
	a,
	o,
	s
], l = "fx:sheet-hatch";
function u(e, t, n, r, i) {
	e.hasImage(l) && e.removeImage(l);
	let a = document.createElement("canvas");
	a.width = 32, a.height = 32;
	let o = a.getContext("2d");
	o.fillStyle = n, o.fillRect(0, 0, 32, 32), o.strokeStyle = t, o.globalAlpha = i, o.lineWidth = 1.1, o.lineCap = "butt";
	let s = Math.max(2, r);
	for (let e = -32; e < 64; e += s) o.beginPath(), o.moveTo(e, 0), o.lineTo(e + 32, 32), o.stroke();
	e.addImage(l, o.getImageData(0, 0, 32, 32), { pixelRatio: 1 });
}
function d(e, t) {
	let n = (e) => [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)), r = n(e), i = n(t);
	return "#" + r.map((e, t) => Math.round(e + (i[t] - e) * .18).toString(16).padStart(2, "0")).join("");
}
function f(e, r, f, p) {
	if (!e.getStyle()) return;
	let m = t(f).sheetLife;
	if (!m.enabled) {
		for (let t of c) e.getLayer(t) && e.removeLayer(t);
		return;
	}
	let h = f.palette.ink, g = `${r.id}/${m.mass}`, _ = `${r.id}/${m.marks}`, v = m.style === "engraving", y = v ? d(f.palette.bg, h) : h;
	v && u(e, h, d(f.palette.bg, h), m.hatch, m.hatchInk), r.sources[m.mass] && n(e, r, m.mass), r.sources[m.marks] && n(e, r, m.marks);
	let b = p && e.getLayer(p) ? p : void 0;
	if (e.getSource(g)) {
		let t = [
			"coalesce",
			["get", "h"],
			m.height
		], n = v ? {
			"fill-extrusion-color": y,
			"fill-extrusion-pattern": l,
			"fill-extrusion-height": t,
			"fill-extrusion-opacity": m.opacity,
			"fill-extrusion-vertical-gradient": !1
		} : {
			"fill-extrusion-color": y,
			"fill-extrusion-height": t,
			"fill-extrusion-opacity": m.opacity,
			"fill-extrusion-vertical-gradient": !0
		}, r = e.getLayer("fx:sheet-mass") ? e.getPaintProperty("fx:sheet-mass", "fill-extrusion-pattern") ? "engraving" : "ink" : null;
		r && r !== m.style && e.removeLayer(i), e.getLayer("fx:sheet-mass") ? (e.setPaintProperty(i, "fill-extrusion-color", y), e.setPaintProperty(i, "fill-extrusion-opacity", m.opacity)) : e.addLayer({
			id: i,
			type: "fill-extrusion",
			source: g,
			paint: n
		}, b), m.outline > 0 ? e.getLayer("fx:sheet-mass-outline") ? (e.setPaintProperty(a, "line-color", h), e.setPaintProperty(a, "line-width", m.outline)) : e.addLayer({
			id: a,
			type: "line",
			source: g,
			paint: {
				"line-color": h,
				"line-width": m.outline,
				"line-opacity": .9
			}
		}, b) : e.getLayer("fx:sheet-mass-outline") && e.removeLayer(a);
	}
	if (e.getSource(_) && m.markOpacity > 0) e.getLayer("fx:sheet-houses") || e.addLayer({
		id: o,
		type: "circle",
		source: _,
		filter: [
			"==",
			["get", "kind"],
			"house"
		],
		paint: {
			"circle-radius": m.markSize,
			"circle-color": h,
			"circle-opacity": m.markOpacity,
			"circle-pitch-alignment": "map"
		}
	}, b), e.getLayer("fx:sheet-trees") || e.addLayer({
		id: s,
		type: "circle",
		source: _,
		filter: [
			"==",
			["get", "kind"],
			"tree"
		],
		paint: {
			"circle-radius": m.markSize,
			"circle-color": "rgba(0,0,0,0)",
			"circle-stroke-color": h,
			"circle-stroke-width": .9,
			"circle-stroke-opacity": m.markOpacity,
			"circle-pitch-alignment": "map"
		}
	}, b);
	else for (let t of [o, s]) e.getLayer(t) && e.removeLayer(t);
}
export { r as n, c as t };
