import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { d as n } from "./atmosphere-DsO45wM7.js";
import { t as r } from "./road-effects-rvFU1T7k.js";
import { t as i } from "./clock-seconds-Bey5Eax5.js";
var a = "three:mobility", o = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new Map(), c = (t) => (s.has(t) || s.set(t, fetch(e(t)).then((e) => e.ok ? e.json() : null).catch(() => null)), s.get(t));
function l(e) {
	e.getLayer("three:mobility") && e.removeLayer(a), o.delete(e);
}
function u(e) {
	let t = e.getLayersOrder(), n = t.indexOf("fx:firefly-veil"), r = t.indexOf(a);
	r >= 0 && n > r && e.moveLayer(a);
}
function d(e, t, r) {
	let a = n(t, r);
	u(e), o.get(e)?.setMoment(i(t, r), {
		azimuth: a.azimuth,
		altitude: a.altitude
	});
}
async function f(e, n, i, a) {
	let s = t(i).mobility;
	if (!s.enabled) {
		l(e);
		return;
	}
	let f = o.get(e);
	if (f) {
		f.setLook(s), !e.getLayer("three:mobility") && e.getStyle() && e.addLayer(f, a), d(e, n, r(e).time);
		return;
	}
	let [p, { MobilityLayer: m }] = await Promise.all([c(`data/${n.id}/${s.src}`), import("./mobility-layer-BYjzWUMj.js")]);
	if (!p || o.get(e) || !e.getStyle() || !t(r(e).theme ?? i).mobility.enabled) return;
	let h = new m(n.center, s);
	h.setData(p), e.addLayer(h, a), o.set(e, h), e.once("idle", () => u(e)), d(e, n, r(e).time);
}
export { f as setMobility, d as tickMobility };
