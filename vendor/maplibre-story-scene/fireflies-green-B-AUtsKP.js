import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { m as n } from "./streets-CRbaab_m.js";
import { r, t as i } from "./tiles-bIZonZFb.js";
var a = "three:fireflies-green", o = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new Map(), c = (e) => e ? r(e) : [];
async function l(t, r) {
	if (r) {
		if (!s.has(r)) {
			let t = await fetch(e(r)).then((e) => e.ok ? e.json() : null).catch(() => null);
			s.set(r, (t?.features ?? []).flatMap((e) => c(e.geometry)));
		}
		return s.get(r) ?? [];
	}
	let a = n(t);
	return a ? i(t, a, "park").flatMap((e) => c(e.geometry)) : [];
}
function u(e) {
	e.getLayer("three:fireflies-green") && e.removeLayer(a), o.delete(e);
}
async function d(e, n, r) {
	let i = t(n).fireflies;
	if (!i.enabled || i.over !== "green") {
		u(e);
		return;
	}
	let s = await l(e, i.src ?? ""), c = o.get(e), d = {
		...i,
		color: i.color || "#d8f25a"
	};
	if (c) {
		c.setLook(d, [0, 0]), c.setGreens(s), e.getLayer("three:fireflies-green") || e.addLayer(c, r);
		return;
	}
	if (!s.length || !e.getStyle()) return;
	let { FirefliesLayer: f } = await import("./fireflies-layer-TWT-p-Is.js");
	if (o.get(e)) return;
	let p = new f([], d, [0, 0], {
		id: a,
		greens: s
	});
	e.addLayer(p, r), o.set(e, p);
}
export { u as dropGreenFireflies, d as setGreenFireflies };
