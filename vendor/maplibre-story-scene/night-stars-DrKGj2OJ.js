import { r as e } from "./fx-C6A3OkC5.js";
import { p as t } from "./sky-labels-B3wXxGry.js";
import { d as n } from "./atmosphere-D9yDpNKd.js";
var r = "three:night-stars", i = /* @__PURE__ */ new WeakMap();
async function a(a, o, s, c, l) {
	let u = e(s).stars, d = c(), f = n(o, d), p = u.enabled ? t(f.altitude, u) : 0, m = i.get(a);
	if (p <= 0) {
		m && a.getLayer(r) && a.removeLayer(r), i.delete(a);
		return;
	}
	let h = a.getCenter(), g = d ? new Date(d) : /* @__PURE__ */ new Date(), _ = `${h.lng.toFixed(3)},${h.lat.toFixed(3)},${Math.floor(g.getTime() / 6e4)},${u.glow}`;
	if (m) {
		m.layer.setMoonDisc(u.moonDisc !== !1), m.layer.setGlint(!!u.glint, u.boost ?? 1, u.twinkle ?? .15, !!u.realistic), m.layer.setLabels(e(s).skyLabels.enabled ? e(s).skyLabels : null), m.layer.setFigures(!!u.figures), m.key !== _ && (m.layer.setMoment(g, h.lng, h.lat, u.glow), m.key = _), m.layer.setDusk(p), a.getLayer(r) || a.addLayer(m.layer, l);
		return;
	}
	let { GroundSkyLayer: v } = await import("./ground-sky-layer-C2mkFsO7.js");
	if (i.get(a) || !a.getStyle()) return;
	let y = new v(s.ui?.["accent-secondary"] ?? "#8fb8e0", r);
	y.setMoonDisc(u.moonDisc !== !1), y.setGlint(!!u.glint, u.boost ?? 1, u.twinkle ?? .15, !!u.realistic), y.setMoment(g, h.lng, h.lat, u.glow), y.setFigures(!!u.figures), y.setLabels(e(s).skyLabels.enabled ? e(s).skyLabels : null), y.setDusk(p), a.addLayer(y, l), i.set(a, {
		layer: y,
		key: _
	});
}
export { a as setNightStars };
