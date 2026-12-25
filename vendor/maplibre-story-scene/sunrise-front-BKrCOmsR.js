import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { Bt as t, Dt as n, Et as r, Ft as i, Lt as a, Mt as o, Nt as s, Ot as c, jt as l, kt as u, r as d, wt as f, zt as p } from "./fx-BVC9kUCe.js";
import { t as m } from "./motion-jNm3kfKg.js";
import { a as h, d as g, l as _, r as v, t as y } from "./atmosphere-DsO45wM7.js";
import { s as b, t as x } from "./sun-shadows-CEIjAwnw.js";
var S = /* @__PURE__ */ e({
	SUNRISE_FRONT_LAYER: () => C,
	applyDawn: () => D,
	dawnLights: () => O,
	lightFor: () => E,
	setSunriseFront: () => j
}), C = "fx:sunrise-front", w = /* @__PURE__ */ new WeakMap(), T = /* @__PURE__ */ new Set();
function E(e, t) {
	let n = {
		position: [
			1.15,
			210,
			55
		],
		intensity: .4,
		color: "#ffffff"
	};
	return y({ setLight: (e) => {
		n = e;
	} }, e, t), n;
}
function D(e, t, n, i, a = !0) {
	let s = p(n);
	if (!s.enabled) return;
	let l = g(t, i);
	if (s.light && !d(n).light.neutral && l.altitude > f.from && l.altitude < f.real) {
		let t = E({
			...l,
			altitude: -10,
			day: 0,
			night: 1,
			golden: 0
		}, n), i = E({
			...l,
			altitude: f.real,
			day: 0,
			night: 0,
			golden: 1
		}, n);
		e.setLight({
			anchor: "map",
			...r(l.altitude, t, i)
		});
	}
	if (a && (s.sky || s.solarpunk)) {
		let t = c(l.altitude);
		if (t > 0) {
			let r = u(l.altitude, s.solarpunk), i = _(n, l), a = d(n).fog, c = r.golden * t, f = Number(n.sky?.["atmosphere-blend"] ?? .8) * (1 - c);
			e.setSky({
				"sky-color": o(i.sky, r.zenith, t),
				"horizon-color": o(i.horizon, r.horizon, t),
				"fog-color": o(i.fog, r.fog, t),
				"fog-ground-blend": h.on ? .12 : a.groundBlend,
				"horizon-fog-blend": h.on ? .95 : a.horizonBlend + (.92 - a.horizonBlend) * c,
				"sky-horizon-blend": a.skyHorizonBlend + (.95 - a.skyHorizonBlend) * c,
				"atmosphere-blend": v(f)
			});
		}
	}
	k(e, s, n, l.altitude), e.getLayer("fx:sunrise-front") && e.triggerRepaint();
}
function O(e, t) {
	let r = p(e);
	return r.enabled && r.dimLights ? n(t) : null;
}
function k(e, t, n, r) {
	let a = b(n);
	t.shadowFade && a.enabled && e.getLayer("fx:sun-shadows") && e.setPaintProperty(x, "raster-opacity", a.opacity * i(r, a.minAltitude));
}
var A = (e, t, n) => t.below && e.getLayer(t.below) ? t.below : n;
async function j(e, n, r, i, o) {
	let c = p(r), u = w.get(e);
	if (!c.enabled) {
		e.getLayer("fx:sunrise-front") && e.removeLayer(C), w.delete(e), T.delete(e);
		return;
	}
	let d = m(), f = () => {
		let r = i();
		if (!r) return null;
		let o = t(r, a()), s = l(c, n, o.clock, {
			p: o.p,
			reduced: o.p === void 0 && d
		});
		if (!s) return null;
		let u = c.anchor ?? e.getCenter().toArray();
		return {
			state: s,
			centre: [u[0], u[1]],
			dust: c.dust,
			rays: c.rays,
			still: d
		};
	};
	if (k(e, c, r, g(n, i()).altitude), u && e.getLayer("fx:sunrise-front")) {
		u.setFrame(f), e.moveLayer(C, A(e, c, o));
		return;
	}
	let { SunriseFrontLayer: h } = await import("./sunrise-front-layer-DNsTcA7v.js");
	if (!e.getStyle() || e.getLayer("fx:sunrise-front")) return;
	let _ = new h(f);
	e.addLayer(_, A(e, c, o)), w.set(e, _), T.add(e), s(() => {
		for (let e of T) e.getLayer("fx:sunrise-front") ? e.triggerRepaint() : T.delete(e);
	});
}
export { O as n, S as r, D as t };
