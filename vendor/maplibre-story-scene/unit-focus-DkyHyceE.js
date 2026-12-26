import { t as e } from "./data-12-ixFeH.js";
import { t } from "./unit-focus-S9ck7-j8.js";
var n = "fx:unit-focus", r = "fx:unit-focus-hit", i = "fx:unit-focus-line", a = "fx:unit-focus-name", o = /* @__PURE__ */ new WeakMap(), s = /* @__PURE__ */ new WeakMap();
function c(e) {
	let t = s.get(e);
	if (t && (e.off("mousemove", r, t.move), e.off("mouseleave", r, t.leave), s.delete(e)), e.getStyle()) {
		for (let t of [
			a,
			i,
			r
		]) e.getLayer(t) && e.removeLayer(t);
		e.getSource(n) && e.removeSource(n), o.delete(e);
	}
}
async function l(l, u, d) {
	let f = u.sources.subunits?.url;
	if (!f || !l.getStyle() || o.get(l) === u.id && l.getSource(n)) return;
	o.set(l, u.id);
	let p = await fetch(e(f)).then((e) => e.ok ? e.json() : null).catch(() => null);
	if (!p || !l.getStyle() || o.get(l) !== u.id) {
		o.get(l) === u.id && o.delete(l);
		return;
	}
	let m = u.id;
	c(l), o.set(l, m), l.addSource(n, {
		type: "geojson",
		data: p
	}), l.addLayer({
		id: r,
		type: "fill",
		source: n,
		paint: {
			"fill-color": d,
			"fill-opacity": [
				"case",
				[
					"boolean",
					["feature-state", "on"],
					!1
				],
				.18,
				0
			]
		}
	}), l.addLayer({
		id: i,
		type: "line",
		source: n,
		filter: [
			"==",
			["get", "name"],
			""
		],
		paint: {
			"line-color": d,
			"line-width": 3
		}
	}), l.addLayer({
		id: a,
		type: "symbol",
		source: n,
		filter: [
			"==",
			["get", "name"],
			""
		],
		layout: {
			"text-field": ["get", "name"],
			"text-font": ["Noto Sans Regular"],
			"text-size": 13,
			"text-allow-overlap": !0,
			"symbol-placement": "point"
		},
		paint: {
			"text-color": d,
			"text-halo-color": "rgba(0, 0, 0, 0.75)",
			"text-halo-width": 1.6
		}
	});
	let h = {
		move: (e) => t(String(e.features?.[0]?.properties?.name ?? "") || null),
		leave: () => t(null)
	};
	s.set(l, h), l.on("mousemove", r, h.move), l.on("mouseleave", r, h.leave);
}
function u(e, t) {
	e.getLayer(i) && (e.setFilter(i, [
		"==",
		["get", "name"],
		t ?? ""
	]), e.getLayer(a) && e.setFilter(a, [
		"==",
		["get", "name"],
		t ?? ""
	]), e.setPaintProperty(r, "fill-opacity", [
		"case",
		[
			"==",
			["get", "name"],
			t ?? ""
		],
		.18,
		0
	]));
}
export { c as dropUnits, l as ensureUnits, u as showUnit };
