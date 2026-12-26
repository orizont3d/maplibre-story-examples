import { t as e } from "./data-12-ixFeH.js";
import { i as t, r as n, s as r } from "./crows-uDfYpaZZ.js";
var i = "three:crows", a = 0, o = /* @__PURE__ */ new Set(), s = () => {
	a += 1;
	for (let e of o) e();
}, c = /* @__PURE__ */ new WeakMap();
async function l(t, i, a) {
	if (i === "none") return [];
	let o = t.sources?.[i === "gbif-a" ? "species-hex-a" : "species-hex"];
	if (!o?.url) return [];
	try {
		let i = await fetch(e(o.url));
		if (!i.ok) return [];
		let s = await i.json(), { localFrame: c } = await import("./layer-camera-C9k3Ox_L.js").then((e) => e.n);
		return r(n(s.features ?? [], c({
			lng: t.center[0],
			lat: t.center[1]
		})), a);
	} catch {
		return [];
	}
}
async function u(e, n, r, a) {
	let o = t(r), u = c.get(e);
	if (u && (!o.enabled || u.place !== n.id) && (e.getLayer("three:crows") && e.removeLayer(i), c.delete(e), s()), !o.enabled) return;
	let d = c.get(e);
	if (d) {
		d.layer.setLook(o), e.getLayer("three:crows") || e.addLayer(d.layer, a);
		return;
	}
	let [{ CrowsLayer: f }, p] = await Promise.all([import("./crows-layer-Dfk9KXL5.js"), l(n, o.anchors, o.reach)]);
	if (c.get(e) || !e.getStyle()) return;
	let m = new f(n.center, p, o, i);
	e.addLayer(m, a), c.set(e, {
		place: n.id,
		anchors: p,
		layer: m
	}), s();
}
export { u as setCrows };
