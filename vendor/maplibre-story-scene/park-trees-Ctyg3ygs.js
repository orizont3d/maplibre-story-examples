import { t as e } from "./data-B5gVUXGp.js";
import { i as t } from "./car-lift-CW6ZCW14.js";
import { c as n, l as r, s as i, u as a } from "./ez-trees-B1N_HW6N.js";
import { o } from "./tree-lod-B7-bAm81.js";
import { a as s, u as c } from "./quality-D_gPlJE4.js";
import { a as l, n as u } from "./clip-plan-DpDibCQg.js";
import { n as d, t as f } from "./park-grow-BV1dr99j.js";
import { a as p, i as m, n as h } from "./trees-ready-CBkBVvhr.js";
import { r as g, s as _, t as v } from "./park-ramp-tggVUyeh.js";
var y = /* @__PURE__ */ new WeakMap();
function b(e, t, n) {
	return y.get(e)?.(), y.set(e, v((e) => {
		let r = _(e, t.trees, t.alleys);
		n(r.trees, r.alleys);
	})), _(g(), t.trees, t.alleys);
}
var x = "three:park-trees", S = /* @__PURE__ */ new WeakMap(), C = /* @__PURE__ */ new Map(), w = (t) => (C.has(t) || C.set(t, fetch(e(t)).then((e) => e.ok ? e.json() : null).then(a).catch(() => [])), C.get(t)), T = (e, t = 4e3) => import("./grow-async-CwTrEPM6.js").then((n) => n.growVariants(e.variants.map((t, n) => ({
	name: t,
	seed: e.seed + n,
	detail: e.detail
})), t));
async function E(e) {
	for (let t of e) {
		let e = r(t);
		e.enabled && await Promise.all([w(e.src), T(e, 12e3)]).catch(() => void 0);
	}
}
function D(e, t) {
	if (!t?.length) {
		e.getLayer("fx:park-alleys") && e.setLayoutProperty(f, "visibility", "none");
		return;
	}
	let n = {
		type: "FeatureCollection",
		features: t.map((e) => ({
			type: "Feature",
			properties: {},
			geometry: {
				type: "LineString",
				coordinates: e
			}
		}))
	};
	e.getSource("fx:park-alleys") ? e.getSource(f).setData(n) : e.addSource(f, {
		type: "geojson",
		data: n
	}), e.getLayer("fx:park-alleys") || e.addLayer({
		id: f,
		type: "line",
		source: f,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": "#e9dfc4",
			"line-opacity": .95,
			"line-width": [
				"interpolate",
				["exponential", 2],
				["zoom"],
				14,
				.8,
				16,
				2.4,
				17,
				4.2,
				18,
				8.4,
				19,
				16.8
			]
		}
	}), e.setLayoutProperty(f, "visibility", "visible"), d(e);
}
var O = /* @__PURE__ */ new WeakMap();
async function k(e, r, a, o) {
	if (r.layout === "plan") {
		let [{ parkPlanIn: t, rampAnchor: n }, { parkRampLook: i, parkRampNow: s, rampFrame: c }] = await Promise.all([import("./park-plan-BmLpoNWI.js"), import("./park-ramp-tggVUyeh.js").then((e) => e.i)]), l = i(a), u = s(), d = l.enabled ? u ? {
			at: u.at,
			end: c(u).from([u.length + u.tunnel, 0])
		} : (() => {
			let t = n(e, l.near);
			return t ? { at: t } : null;
		})() : null, f = e.flatMap((e) => e[0] ?? []), p = f.length ? [f.reduce((e, t) => e + t[0], 0) / f.length, f.reduce((e, t) => e + t[1], 0) / f.length] : [0, 0];
		return t(e, r, o ? await import("./street-trees-CeU0rKUk.js").then((e) => e.buildingsNear(o, p, 300)).catch(() => []) : [], d);
	}
	if (r.layout !== "alleys") return {
		trees: n(e, r),
		alleys: null
	};
	let s = t(a), c = e.flatMap((e) => e[0] ?? []), l = c.length ? [c.reduce((e, t) => e + t[0], 0) / c.length, c.reduce((e, t) => e + t[1], 0) / c.length] : s.at, u = o ? await import("./street-trees-CeU0rKUk.js").then((e) => e.buildingsNear(o, l, 300)).catch(() => []) : [];
	return i(e, r, s.enabled ? s.at : null, u);
}
async function A(e, t, n, i) {
	let a = r(t.fx), d = S.get(e), f = h(t.fx);
	if (!a.enabled || f === null) {
		D(e, null), d && m(d.key), u(e, x, "parkTrees", () => {
			d && e.getLayer(x) && e.removeLayer(x), S.delete(e);
		});
		return;
	}
	D(e, a.layout === "alleys" || a.layout === "plan" ? O.get(e) ?? null : null);
	let g = c(s(e), o(t.fx));
	if (d?.key === f) {
		l(e, x), e.getLayer(x) || e.addLayer(d.layer, n), p(f, d.layer.settled);
		return;
	}
	let [_, { EzTreesLayer: v }] = await Promise.all([
		w(a.src),
		import("./ez-trees-layer-qRQZj4Mk.js").then((e) => e.n),
		T(a)
	]);
	if (!e.getStyle()) return;
	let y = await k(_, a, t.fx, i);
	if (!e.getStyle()) return;
	let { trees: C, alleys: E } = b(e, y, (t, n) => {
		let r = S.get(e);
		r && (r.layer.set(t, a, g), n && O.set(e, n), D(e, n));
	});
	E ? O.set(e, E) : O.delete(e), D(e, E);
	let A = S.get(e);
	if (A) {
		m(A.key), A.layer.set(C, a, g), A.key = f, l(e, x), e.getLayer(x) || e.addLayer(A.layer, n), p(f, A.layer.settled);
		return;
	}
	let j = new v(x, C, a, g);
	e.addLayer(j, n), S.set(e, {
		layer: j,
		key: f
	}), p(f, j.settled);
}
export { w as footprintOf, E as prewarmParkTrees, A as setParkTrees };
