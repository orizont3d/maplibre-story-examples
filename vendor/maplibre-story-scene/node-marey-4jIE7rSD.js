import { a as e, t } from "./data-12-ixFeH.js";
import { d as n, f as r } from "./traffic-source-BYH-dT3I.js";
import { n as i, t as a } from "./traffic-data-DcT8wMAR.js";
import { i as o, n as s, o as c, r as l, s as u, t as d } from "./node-hud-DNZtK8u3.js";
var f = "fx:node-marey", p = "fx:node-marey", m = (e) => {
	let t = e.fx?.nodeMarey;
	return t?.enabled && t.node && t.street && t.cross ? {
		source: "sumo-pm",
		side: "right",
		gap: 36,
		...t
	} : null;
}, h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new WeakMap();
async function _(i, l) {
	let u = r(l.source), f = u ? i.sources[n(u)] : void 0;
	if (!u || !f || !e(f)) return null;
	let p = t(f.url), m = await a(l.source, p), h = m.nodes?.nodes.find((e) => e.id === l.node);
	if (!h) return null;
	let g = await fetch(new URL(`edges-${u}.geojson`, new URL(p, location.href)).href).then((e) => e.ok ? e.json() : null).catch(() => null);
	if (!g) return null;
	let _ = g.features.filter((e) => e.geometry?.type === "LineString").map((e) => ({
		id: e.properties.id,
		name: e.properties.name ?? "",
		coords: e.geometry.coordinates
	})), v = h.approach_edge;
	if (!v) return null;
	let { lon0: y, lat0: b, tracks: x } = m.tracks, S = d(_, v, h.at, y, b);
	if (!S) return null;
	let C = s(x, S), w = m.manifest.window_s?.[0] ?? 0, T = c(C, S.nodeAt, w, 150);
	if (!T) return null;
	let E = m.manifest.calibration?.speeds_km_h ?? {}, D = h.approach_name && typeof E[h.approach_name] == "number" ? E[h.approach_name] : null, O = o(C, S.nodeAt, T, D);
	return O ? {
		m: O,
		at: h.at
	} : null;
}
async function v(e, t, n, r = typeof document < "u" && document.documentElement.lang === "ro" ? "ro" : "en") {
	let a = m(n);
	if (!a) {
		e.getLayer("fx:node-marey") && e.removeLayer(f), e.getSource(p) && e.removeSource(p);
		return;
	}
	let o = `${t.id}|${a.source}|${a.node}`, s = h.get(o);
	s || (s = _(t, a).catch((e) => (console.warn(`node marey: not drawn (${e instanceof Error ? e.message : String(e)})`), null)), h.set(o, s));
	let c = await s;
	if (!c || !e.getStyle()) return;
	let d = l(c.m, a.street[r], a.cross[r], r);
	g.set(e, d.alt);
	let v = `od-node-marey-${a.node}-${r}`;
	e.hasImage(v) || e.addImage(v, i(c.m, d, a.cross[r], u), { pixelRatio: 2 });
	let y = {
		type: "FeatureCollection",
		features: [{
			type: "Feature",
			properties: {},
			geometry: {
				type: "Point",
				coordinates: c.at
			}
		}]
	}, b = e.getSource(p);
	b?.setData ? b.setData(y) : e.addSource(p, {
		type: "geojson",
		data: y
	});
	let x = {
		"icon-image": v,
		"icon-anchor": a.side === "right" ? "left" : "right",
		"icon-offset": [a.side === "right" ? a.gap : -a.gap, 0],
		"icon-allow-overlap": !0,
		"icon-ignore-placement": !0,
		"icon-pitch-alignment": "viewport",
		"icon-rotation-alignment": "viewport"
	};
	if (!e.getLayer("fx:node-marey")) e.addLayer({
		id: f,
		type: "symbol",
		source: p,
		layout: x,
		paint: { "icon-opacity": 1 }
	});
	else for (let [t, n] of Object.entries(x)) e.setLayoutProperty(f, t, n);
}
export { v as setNodeMarey };
