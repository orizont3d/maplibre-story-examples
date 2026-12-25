import { t as e } from "./data-B5gVUXGp.js";
import { o as t } from "./hud-Uc0jy8PL.js";
import { r as n } from "./style-layers-BHgiFSu0.js";
import { i as r } from "./quality-D_gPlJE4.js";
import { t as i } from "./road-effects-rvFU1T7k.js";
import { a, n as o } from "./clip-plan-DpDibCQg.js";
import { a as s, i as c, n as l, o as u, r as d } from "./scene-trees-BzU4MH__.js";
import { t as f } from "./latest-request-CR5H5YBK.js";
import { a as p, r as m } from "./terrain-ground-B2ztM7jl.js";
var h = "three:scene-trees", g = "fx:scene-trees-probe", _ = /* @__PURE__ */ new WeakMap(), v = /* @__PURE__ */ new Map();
function y(t) {
	let n = v.get(t);
	return n || (n = fetch(e(t)).then((e) => e.ok ? e.json() : { features: [] }).then((e) => e.features ?? []).catch(() => (v.delete(t), [])), v.set(t, n)), n;
}
var b = (e) => t === "commercial" ? e.properties?.tier !== "B" : (e.properties?.profile ?? "") !== "commercial";
async function x(e, t, n) {
	let r = Array.isArray(t.at) ? t.at.filter((e) => Array.isArray(e) && Number.isFinite(e[0]) && Number.isFinite(e[1])) : [], i = t.source ? e.sources?.[t.source] : void 0;
	if (!i?.url || i.kind !== "geojson") return r;
	let a = (await y(i.url)).filter(b);
	return t.scatter ? [...r, ...c(d(a, t.where), t.scatter.near, t.scatter.radius, t.scatter.spacing, t.max ?? n.max, n.seed)] : [...r, ...l(a, t.where, t.month)];
}
function S(e) {
	let t = _.get(e);
	t?.onIdle && e.off("idle", t.onIdle), t?.onData && e.off("sourcedata", t.onData), t?.user && m(e, t.user), e.getLayer("three:scene-trees") && e.removeLayer(h), e.getLayer(g) && e.removeLayer(g), _.delete(e);
}
async function C(e, c, d, m) {
	let v = f(e, "scene-trees"), y = s(d.fx);
	if (!y.enabled || !y.groups.length) {
		o(e, h, "sceneTrees", () => S(e));
		return;
	}
	let b = y.outline || d.ui?.["text-primary"] || d.palette?.ink || "#161616", C = {
		...y,
		ink: b
	}, w = JSON.stringify([
		c.id,
		t,
		y.groups,
		y.max,
		y.size,
		y.seed
	]), T = _.get(e);
	if (T?.key === w) {
		let t = !e.getLayer("three:scene-trees") || e.getLayoutProperty("three:scene-trees", "visibility") === "none";
		T.layer.set(u(y, T.points, r(e)), C, t), a(e, h), e.getLayer("three:scene-trees") || e.addLayer(T.layer, e.getLayer("three:petals") ? "three:petals" : m);
		return;
	}
	let [E, { SceneTreesLayer: D }] = await Promise.all([Promise.all(y.groups.map((e) => x(c, e, y))), import("./scene-trees-layer-CN_V9Pdq.js")]);
	if (!e.getStyle()) return;
	let O = i(e), k = s((O.theme ?? d).fx);
	if (!v() || !k.enabled || JSON.stringify([
		(O.theme ? O.place : c).id,
		t,
		k.groups,
		k.max,
		k.size,
		k.seed
	]) !== w) return;
	S(e);
	let A = new D(h, u(y, E, r(e)), C), j = {
		key: w,
		layer: A,
		points: E
	}, M = y.groups.map((e, t) => ({
		g: e,
		i: t
	})).filter((e) => e.g.tiles && c.sources?.[e.g.tiles]);
	if (M.length) {
		let t = M[0].g;
		n(e, c, t.tiles);
		let i = `${c.id}/${t.tiles}`;
		e.getSource(i) && !e.getLayer(g) && e.addLayer({
			id: g,
			type: "circle",
			source: i,
			"source-layer": t.sourceLayer ?? t.tiles,
			minzoom: y.minZoom,
			paint: {
				"circle-radius": 1,
				"circle-opacity": 0
			}
		}, m), j.onIdle = () => {
			if (!e.getLayer("three:scene-trees") || e.getZoom() < y.minZoom) return;
			let t = !1;
			for (let { g: n, i: r } of M) {
				let i = `${c.id}/${n.tiles}`;
				if (!e.getSource(i)) continue;
				let a = e.getBounds(), o = l(e.querySourceFeatures(i, { sourceLayer: n.sourceLayer ?? n.tiles })).filter((e) => a.contains(e)).sort((e, t) => e[0] - t[0] || e[1] - t[1]);
				(o.length !== j.points[r].length || o.some((e, t) => e[0] !== j.points[r][t][0] || e[1] !== j.points[r][t][1])) && (j.points[r] = o, t = !0);
			}
			t && A.set(u(s(d.fx), j.points, r(e)), C);
		}, e.on("idle", j.onIdle);
		let a = j.onIdle;
		j.onData = (e) => {
			e.sourceId === i && e.isSourceLoaded && a();
		}, e.on("sourcedata", j.onData), j.user = {
			refresh: a,
			ready: () => !0
		}, p(e, j.user);
	}
	e.addLayer(A, e.getLayer("three:petals") ? "three:petals" : m), _.set(e, j);
}
var w = (e) => _.get(e)?.points.map((e) => e.length) ?? null;
export { h as SCENE_TREES_LAYER, b as inProfile, y as sceneFeatures, w as sceneTreesCount, C as setSceneTrees };
