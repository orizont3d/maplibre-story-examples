import { r as e } from "./fx-C6A3OkC5.js";
import { f as t, s as n } from "./sound-relief-BWAA-uMT.js";
var r = "three:sound-relief", i = /* @__PURE__ */ new WeakMap(), a = /* @__PURE__ */ new WeakMap(), o = (e) => e && e.length >= 16 ? Number(e.slice(11, 13)) + Number(e.slice(14, 16)) / 60 : null;
async function s(s, c, l, u, d) {
	let f = t(l), p = {};
	a.set(s, p);
	let m = i.get(s), h = f.enabled && !!c.sources?.noise;
	if (m && (!h || m.place !== c.id) && (s.getLayer("three:sound-relief") && s.removeLayer(r), i.delete(s), n(null)), !h) return;
	let g = l.mode === "dark", _ = e(l).noiseVolume.anim ?? null, v = i.get(s);
	if (v) {
		v.layer.setLook(f, g, _), s.getLayer("three:sound-relief") || (v.layer.restart(), s.addLayer(v.layer, d && s.getLayer(d) ? d : void 0));
		return;
	}
	let [{ SoundReliefLayer: y }, { loadNoiseGrid: b }] = await Promise.all([import("./sound-relief-layer-OSVuYkrw.js"), import("./noise-volume-data-BnzjD_Sr.js")]), x = await b(c.id);
	if (console.info(`sound relief: ${c.id}, grid ${x ? `${x.count} cells of ${x.cell} m` : "MISSING"}, ${f.height} m at ${f.topDb} dB, flat up to ${f.floorDb} dB`), !x || a.get(s) !== p || i.get(s) || !s.getStyle()) return;
	let S = new y(x, c.center, f, g, _, () => o(u()));
	s.addLayer(S, d && s.getLayer(d) ? d : void 0), i.set(s, {
		place: c.id,
		layer: S
	}), n(() => s.triggerRepaint());
}
export { s as applySoundRelief };
