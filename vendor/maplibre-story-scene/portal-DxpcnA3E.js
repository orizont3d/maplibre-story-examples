import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { dt as t, ft as n, ht as r, mt as i, r as a } from "./fx-BVC9kUCe.js";
import { I as o } from "./simulator-look-i9Ll03Wf.js";
import { r as s } from "./style-layers-BHgiFSu0.js";
import { t as c } from "./motion-jNm3kfKg.js";
var l = /* @__PURE__ */ e({
	FOOT_OPACITY: () => v,
	portalNow: () => T,
	setPortal: () => E
}), u = ["fx:portal-footprints"], d = [
	"cladiri-3d",
	"cladiri-3d-parts",
	"cladiri-3d-ghost",
	"cladiri-3d-ghost-edge",
	"cladiri-3d-contact",
	"three:roofs",
	"three:facades",
	"three:city"
], f = [
	"cladiri-3d",
	"cladiri-3d-parts",
	"cladiri-3d-ghost",
	"cladiri-3d-ghost-edge"
], p = [
	"three:roofs",
	"three:facades",
	"three:city",
	"fx:portal-footprints"
], m = [
	"fx:sheet-mass",
	"fx:sheet-mass-outline",
	"fx:sheet-houses",
	"fx:sheet-trees"
], h = "fx:portal-ring", g = "fx:portal-ring", _ = "fx:portal-footprints", v = .45, y = /* @__PURE__ */ new WeakMap(), b = /* @__PURE__ */ new WeakMap(), x = /* @__PURE__ */ new WeakMap(), S = /* @__PURE__ */ new WeakMap(), C = /* @__PURE__ */ new WeakSet();
function w(e, t, n, r, i, a) {
	if (!e.getStyle()) return;
	let c = r.mode === "buildings" ? f : u, l = r.mode === "buildings" ? p : d;
	if (t && i && r.mode !== "buildings" && !e.getLayer(_) && i.sources.buildings) {
		s(e, i, "buildings");
		let t = Object.keys(e.getStyle().sources ?? {}).find((e) => e.endsWith("/buildings")) ?? "buildings";
		e.addLayer({
			id: _,
			type: "fill",
			source: t,
			"source-layer": "buildings",
			minzoom: 12,
			paint: {
				"fill-color": a ?? "#2f2a22",
				"fill-opacity": v,
				"fill-outline-color": a ?? "#2f2a22"
			}
		});
	}
	let x = y.get(e);
	x || (x = /* @__PURE__ */ new Map(), y.set(e, x));
	let S = b.get(e);
	S || (S = /* @__PURE__ */ new Map(), b.set(e, S));
	for (let n of c) {
		if (!e.getLayer(n)) continue;
		x.has(n) || x.set(n, e.getFilter(n) ?? void 0);
		let r = x.get(n);
		if (!t) {
			e.setFilter(n, r ?? null), x.delete(n), n === _ && e.setLayoutProperty(n, "visibility", "none");
			continue;
		}
		n === _ && e.setLayoutProperty(n, "visibility", "visible");
		let i = [
			"<",
			["distance", {
				type: "Point",
				coordinates: [t.lng, t.lat]
			}],
			t.radius
		];
		e.setFilter(n, r ? [
			"all",
			r,
			i
		] : i);
	}
	for (let n of m) {
		if (!e.getLayer(n)) continue;
		x.has(n) || x.set(n, e.getFilter(n) ?? void 0);
		let r = x.get(n);
		if (!t) {
			e.setFilter(n, r ?? null), x.delete(n);
			continue;
		}
		let i = [
			">=",
			["distance", {
				type: "Point",
				coordinates: [t.lng, t.lat]
			}],
			t.radius
		];
		e.setFilter(n, r ? [
			"all",
			r,
			i
		] : i);
	}
	for (let n of l) e.getLayer(n) && (t ? S.has(n) || (S.set(n, e.getLayoutProperty(n, "visibility") ?? "visible"), e.setLayoutProperty(n, "visibility", "none")) : S.has(n) && (e.setLayoutProperty(n, "visibility", S.get(n)), S.delete(n)));
	let C = {
		type: "Feature",
		properties: {},
		geometry: {
			type: "LineString",
			coordinates: t ? o(t.lng, t.lat, t.radius / 1e3) : []
		}
	};
	e.getSource(h) ? e.getSource(h).setData(C) : e.addSource(h, {
		type: "geojson",
		data: C
	}), e.getLayer(g) ? (e.setPaintProperty(g, "line-color", n), e.setPaintProperty(g, "line-width", r.ring), e.setPaintProperty(g, "line-opacity", t ? r.ringOpacity : 0)) : e.addLayer({
		id: g,
		type: "line",
		source: h,
		paint: {
			"line-color": n,
			"line-width": r.ring,
			"line-opacity": r.ringOpacity
		}
	}), e.triggerRepaint();
}
function T(e) {
	let t = x.get(e);
	if (!t?.enabled) return null;
	let n = r();
	return (n === void 0 ? S.get(e) ?? i(t, 0, !0) : n) ?? null;
}
function E(e, o, s) {
	let l = a(s).portal;
	x.set(e, l);
	let u = s.palette.accent, d = s.palette.ink, f = (t, n) => w(e, t, u, n, o, d);
	if (!C.has(e)) {
		C.add(e), n((n) => {
			let r = x.get(e) ?? t;
			f(n === void 0 ? r.enabled ? S.get(e) ?? i(r, 0, !0) : null : r.enabled ? n : null, r);
		});
		let a = null, o = !1;
		e.on("mousemove", (t) => {
			let n = x.get(e);
			n?.enabled && r() === void 0 && !c() && (a = {
				lng: t.lngLat.lng,
				lat: t.lngLat.lat,
				radius: n.radius
			}, !o && (o = !0, requestAnimationFrame(() => {
				o = !1;
				let t = x.get(e);
				a && t?.enabled && (S.set(e, a), f(a, t));
			})));
		}), e.getCanvas().addEventListener("keydown", (t) => {
			let n = x.get(e);
			if (!n?.enabled || r() !== void 0) return;
			let a = {
				ArrowLeft: [-1, 0],
				ArrowRight: [1, 0],
				ArrowUp: [0, 1],
				ArrowDown: [0, -1]
			}[t.key];
			if (!a) return;
			t.preventDefault();
			let o = S.get(e) ?? i(n, 0, !0);
			if (!o) return;
			let s = {
				lng: o.lng + a[0] * 50 / (111320 * Math.cos(o.lat * Math.PI / 180)),
				lat: o.lat + a[1] * 50 / 110574,
				radius: n.radius
			};
			S.set(e, s), f(s, n);
		});
	}
	let p = r();
	l.enabled ? f(p === void 0 ? S.get(e) ?? i(l, 0, !0) : p, l) : (f(null, l), S.delete(e));
}
export { l as n, T as t };
