import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { a as t, o as n } from "./renewal-d6gamoMz.js";
import { m as r } from "./streets-8PL3bRzj.js";
var i = /* @__PURE__ */ e({
	renewalOf: () => s,
	setRenewal: () => c
}), a = "three:renewal", o = /^fx:street:(centre|lane|edge):/, s = /* @__PURE__ */ new WeakMap();
async function c(e, i, c) {
	let l = i.fx, u = n(l), d = t(l), f = s.get(e);
	if (!u.enabled && !d.enabled) {
		e.getLayer(a) && e.removeLayer(a), s.delete(e);
		return;
	}
	let p = r(e);
	if (!p) return;
	let m = e.getStyle().layers.find((e) => o.test(e.id))?.id ?? c;
	if (f) {
		f.setLook(u, d), e.getLayer(a) || e.addLayer(f, m);
		return;
	}
	let { RenewalLayer: h } = await import("./renewal-layer-fDVLNWcR.js");
	if (s.get(e) || !e.getStyle()) return;
	let g = new h(p, u, d);
	e.addLayer(g, m), s.set(e, g);
}
export { i as n, s as t };
