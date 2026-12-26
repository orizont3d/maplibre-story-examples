import { t as e } from "./data-12-ixFeH.js";
import { C as t, D as n, E as r, O as i, T as a, k as o, r as s, w as c } from "./fx-C6A3OkC5.js";
import { t as l } from "./motion-jNm3kfKg.js";
import { n as u } from "./fx-off-lvSz9sae.js";
var d = "fx:firefly-veil", f = "fx:firefly-lamps", p = [
	"outer",
	"inner",
	"core"
];
function m(e) {
	return {
		id: d,
		type: "background",
		paint: {
			"background-color": e.veilColor,
			"background-opacity": Math.min(.95, Math.max(0, e.veil))
		}
	};
}
function h(e, r) {
	let i = c(e.filter, r.only);
	return n(r).map((n) => ({
		id: `${e.id}-firefly-${n.part}`,
		type: "line",
		source: e.source,
		...e["source-layer"] ? { "source-layer": e["source-layer"] } : {},
		...i ? { filter: i } : {},
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": n.core ? r.core : r.lineColor || r.color || e.paint?.["line-color"] || "#ffffff",
			"line-width": t(n.size * (n.core ? .5 : 2)),
			"line-blur": t(n.size * (n.core ? .5 : 2) * n.blur),
			"line-opacity": n.opacity
		}
	}));
}
function g(e, r, i, a = [1]) {
	return n(r).map((n) => ({
		id: `${f}-${n.part}`,
		type: "circle",
		source: e,
		paint: {
			"circle-color": n.core ? r.core : r.color || i,
			"circle-radius": t(n.size),
			"circle-blur": n.blur,
			"circle-opacity": o(n.opacity, a),
			"circle-pitch-alignment": "map"
		}
	}));
}
var _ = (e, t) => {
	e.getLayer(t) && e.removeLayer(t);
};
function v(e) {
	for (let t of e.getStyle().layers) (t.id === "fx:firefly-veil" || t.id.startsWith("fx:firefly-lamps-") || /-firefly-(outer|inner|core)$/.test(t.id)) && _(e, t.id);
}
var y = (e, t) => {
	let n = e.getStyle().layers, r = n.findIndex((e) => e.id === t);
	return r >= 0 ? n[r + 1]?.id : void 0;
}, b = (e, t) => t >= 1 ? e : {
	...e,
	intensity: e.intensity * t,
	veil: e.veil * t
};
function x(t, n, o, c = 0, d = -90) {
	let p = s(o).firefly;
	if (v(t), !p.enabled || u("firefly")) return;
	let _ = b(p, r(d, p));
	p.veil > 0 && t.addLayer(m(_), t.getStyle().layers.find((e) => e.id.startsWith("od:"))?.id);
	for (let e of a(_.layers)) {
		let n = t.getLayer(e) ? t.getStyle().layers.find((t) => t.id === e) : void 0;
		if (!n || n.type !== "line") continue;
		let [r, i, a] = h(n, _);
		t.addLayer(r, e), t.addLayer(i, e), t.addLayer(a, y(t, e));
	}
	let x = n.sources.lamps;
	if (_.lamps && x) {
		t.getSource("fx:firefly-lamps") || t.addSource(f, {
			type: "geojson",
			data: e(x.url),
			generateId: !0
		});
		for (let e of g(f, _, o.palette.accent, i(c, _, l()))) t.addLayer(e);
	}
}
function S(e, t, c, u = -90) {
	let h = s(t).firefly;
	if (!h.enabled || !h.twinkle && !h.bySun) return;
	let g = b(h, r(u, h)), _ = n(g), v = (t, n, r) => {
		e.getLayer(t) && JSON.stringify(e.getPaintProperty(t, n)) !== JSON.stringify(r) && e.setPaintProperty(t, n, r);
	};
	if (e.getLayer("fx:firefly-lamps-outer")) {
		let e = i(c, g, l());
		_.forEach((t, n) => v(`${f}-${p[n]}`, "circle-opacity", o(t.opacity, e)));
	}
	if (h.bySun) {
		for (let e of a(g.layers)) _.forEach((t, n) => v(`${e}-firefly-${p[n]}`, "line-opacity", t.opacity));
		v(d, "background-opacity", m(g).paint["background-opacity"]);
	}
}
export { x as setFirefly, S as tickFirefly };
