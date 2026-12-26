import { r as e } from "./fx-C6A3OkC5.js";
import { i as t, r as n } from "./view-mode-B66fQ2a9.js";
import { t as r } from "./motion-jNm3kfKg.js";
import { n as i, t as a } from "./anim-clock-CcNz7O9S.js";
import { n as o } from "./fx-off-lvSz9sae.js";
import { t as s } from "./frame-cap-CHsbSzOC.js";
var c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap();
function u(e, t) {
	let n = c.get(e) ?? /* @__PURE__ */ new Map();
	c.set(e, n);
	for (let r of e.getStyle().layers) {
		if (r.type !== "fill-extrusion" || !r.id.startsWith("od:")) continue;
		let i = n.get(r.id) ?? e.getPaintProperty(r.id, "fill-extrusion-height");
		i !== void 0 && (n.set(r.id, i), e.setPaintProperty(r.id, "fill-extrusion-height", t >= 1 ? i : [
			"*",
			t,
			i
		]));
	}
	t >= 1 && c.delete(e);
}
function d(c, d, f, p, m) {
	if (l.get(c)?.stop(), l.delete(c), t(null), !c.getStyle()) return;
	let h = m.find((e) => e.terrain && c.getSource(`${f.id}/terrain`))?.terrain, g = (t) => c.setTerrain(h && t > 0 && !o("terrain") ? {
		source: `${f.id}/terrain`,
		exaggeration: h * e(p).terrain.exaggeration * t
	} : null), _ = (e) => {
		c.getStyle() && (u(c, e), g(d?.view === "3d" ? e : 0));
	};
	if (!d || d.view === "3d" && !d.grow) {
		u(c, 1), g(1);
		return;
	}
	if (d.view === "2d") {
		_(0);
		return;
	}
	if (t(_), !d.grow) {
		_(1);
		return;
	}
	if (i()) {
		_(n() ?? 1);
		return;
	}
	if (r()) {
		_(1);
		return;
	}
	let v = a(), y = 0, b = !1, x = () => {
		let e = Math.min(1, (a() - v) / d.grow);
		_(1 - (1 - e) * (1 - e)), e < 1 ? (y = requestAnimationFrame(x), s(c)) : b = !0;
	};
	x(), l.set(c, { stop: () => {
		b || cancelAnimationFrame(y), b = !0;
	} });
}
export { d as applyScene };
