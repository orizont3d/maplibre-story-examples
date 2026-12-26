import { t as e } from "./data-12-ixFeH.js";
import { r as t } from "./reveal-DOHYtOVy.js";
import { d as n, f as r, l as i, t as a, u as o } from "./ez-trees-B_YENdiD.js";
import { n as s } from "./esm-BUcuXUhx.js";
import { o as c } from "./tree-lod-B7-bAm81.js";
import { a as l, u } from "./quality-D_gPlJE4.js";
import { a as d, n as f } from "./clip-plan-D74wQFst.js";
import { r as p, t as m } from "./pbf-ek21XMTG.js";
import { a as h, i as g, r as _ } from "./trees-ready-CFZDalsa.js";
import { footprintOf as v } from "./park-trees-yKJ4Tp4N.js";
var y = "three:street-trees", b = /* @__PURE__ */ new WeakMap(), x = (e, t, n) => {
	let r = 2 ** n, i = t * Math.PI / 180;
	return [Math.floor((e + 180) / 360 * r), Math.floor((1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * r)];
}, S = /* @__PURE__ */ new Map();
function C(t, n, r, i) {
	let a = `${t}|${n}|${r.join()}|${i}`;
	return S.has(a) || S.set(a, (async () => {
		try {
			let a = new s(e(t)), o = Math.min(15, (await a.getHeader()).maxZoom), [c, l] = r, u = i / 110540, d = i / (111320 * Math.cos(l * Math.PI / 180)), [f, h] = x(c - d, l + u, o), [g, _] = x(c + d, l - u, o), v = [];
			for (let e = f; e <= g; e++) for (let t = h; t <= _; t++) {
				let r = await a.getZxy(o, e, t), i = r?.data ? new p(new m(new Uint8Array(r.data))).layers[n] : void 0;
				for (let n = 0; i && n < i.length; n++) {
					let r = i.feature(n);
					v.push({
						props: r.properties,
						geom: r.toGeoJSON(e, t, o).geometry
					});
				}
			}
			return v;
		} catch {
			return [];
		}
	})()), S.get(a);
}
async function w(e, t, n) {
	let r = [], i = [], a = t.rowsFrom, o = a ? n?.sources[a.source]?.url : void 0;
	if (a && !o) return {
		lines: r,
		classOf: i
	};
	for (let n of await C(o ?? e, a ? a.layer : "ways", t.centre, t.radius)) {
		let e = String((a ? n.props[a.classProp ?? "hw"] : n.props.class) ?? "");
		if (a ? !a.values.includes(n.props[a.prop]) : !t.classes.includes(e)) continue;
		let o = n.geom, s = o.type === "LineString" ? [o.coordinates] : o.type === "MultiLineString" ? o.coordinates : [];
		for (let t of s) r.push(t), i.push(e);
	}
	return {
		lines: r,
		classOf: i
	};
}
async function T(e, t) {
	let n = [], r = [];
	for (let i of await C(e, "ways", t.centre, t.radius)) {
		let e = String(i.props.class ?? "");
		if (!a[e]) continue;
		let t = i.geom, o = t.type === "LineString" ? [t.coordinates] : t.type === "MultiLineString" ? t.coordinates : [];
		for (let t of o) n.push(t), r.push(e);
	}
	return {
		lines: n,
		classOf: r
	};
}
async function E(n, r) {
	let i = [], a = r.real ?? [], o = async (e, t) => {
		let a = n.sources[e]?.url;
		if (a) for (let e of await C(a, "trees", r.centre, r.radius)) {
			if (e.geom.type !== "Point") continue;
			let [n, r] = e.geom.coordinates, a = Number(e.props.h);
			i.push({
				lng: n,
				lat: r,
				kind: t,
				...Number.isFinite(a) && a > 0 ? { h: a } : {}
			});
		}
	};
	a.includes("osm") && await o("trees", "osm"), a.includes("canopy") && await o("trees-canopy", "canopy");
	let s = i.filter((e) => e.kind === "osm"), c = i.filter((e) => e.kind === "osm" || !s.some((t) => Math.hypot((t.lng - e.lng) * 76e3, (t.lat - e.lat) * 111e3) < 3));
	if (!(r.nearDated && r.nearDated > 0)) return c;
	let l = await fetch(e(`data/${n.id}/dated-buildings.geojson`)).then((e) => e.ok ? e.json() : null).catch(() => null), u = [], d = [];
	for (let e of l?.features ?? []) {
		let t = e.geometry, n = t.type === "Polygon" ? [t.coordinates] : t.type === "MultiPolygon" ? t.coordinates : [];
		for (let t of n) t[0] && (u.push(t[0]), d.push(Number(e.properties?.year) || 0));
	}
	let f = 111320 * Math.cos(r.centre[1] * Math.PI / 180), p = 110540, m = r.nearDated, h = (e, t, n) => {
		let r = (e[0] - t[0]) * f, i = (e[1] - t[1]) * p, a = (n[0] - t[0]) * f, o = (n[1] - t[1]) * p, s = a * a + o * o, c = s ? Math.max(0, Math.min(1, (r * a + i * o) / s)) : 0;
		return Math.hypot(r - c * a, i - c * o);
	};
	return t.length = 0, c.filter((e) => {
		let n = Infinity, r = 0;
		return u.forEach((t, i) => {
			for (let a = 0; a < t.length - 1; a++) {
				let o = h([e.lng, e.lat], t[a], t[a + 1]);
				o < n && (n = o, r = d[i]);
			}
		}), n > m ? !1 : (t.push({
			lng: e.lng,
			lat: e.lat,
			year: r
		}), !0);
	});
}
async function D(e, t) {
	let n = e.sources.buildings?.url;
	return !t.avoidBuildings || !n ? [] : o({ features: (await C(n, "buildings", t.centre, t.radius)).map((e) => ({ geometry: e.geom })) });
}
async function O(e, t, n) {
	let r = e.sources.buildings?.url;
	return r ? o({ features: (await C(r, "buildings", t, n)).map((e) => ({ geometry: e.geom })) }) : [];
}
async function k(e, t) {
	let n = e.sources.water?.url;
	return n ? o({ features: (await C(n, "areas", t.centre, t.radius)).map((e) => ({ geometry: e.geom })) }) : [];
}
async function A(e, t) {
	let n = e.sources.utopia?.url;
	return !t.fill || !n ? [] : o({ features: (await C(n, "green", t.centre, t.radius)).map((e) => ({ geometry: e.geom })) });
}
var j = /* @__PURE__ */ new Map();
function M(e, t, a) {
	let o = `${e.id ?? ""}|${a}`;
	if (!j.has(o)) {
		let a = r(t), s = e.sources.streets.url;
		j.set(o, (async () => {
			let [r, o, c, l, u, d, , f] = await Promise.all([
				w(s, a, e),
				v(i(t).src),
				E(e, a),
				D(e, a),
				A(e, a),
				T(s, a),
				import("./grow-async-C1xmmR98.js").then((e) => e.growVariants(a.variants.map((e, t) => ({
					name: e,
					seed: a.seed + t,
					detail: a.detail
				})), 12e3)),
				k(e, a)
			]);
			return {
				look: a,
				trees: n(r.lines, a, o, {
					classOf: r.classOf,
					real: c,
					buildings: l,
					green: u,
					roads: d,
					water: f
				})
			};
		})());
	}
	return j.get(o);
}
var N = null, P = [];
function F(e) {
	P = e, N && I(N);
}
function I(e) {
	let t = P;
	if (P = [], !e.sources.streets?.url) return;
	let n = Promise.resolve();
	for (let r of t) {
		let t = _(r);
		t && (n = n.then(() => M(e, r, t)).catch(() => void 0));
	}
	n.then(() => import("./park-trees-yKJ4Tp4N.js")).then((e) => e.prewarmParkTrees(t)).catch(() => void 0);
}
async function L(e, t, n, i) {
	N = t, P.length && I(t);
	let a = n.fx, o = r(a), s = t.sources.streets?.url, p = b.get(e), m = _(a);
	if (!o.enabled || !s || m === null) {
		p && g(p.key), f(e, y, "streetTrees", () => {
			p && e.getLayer(y) && e.removeLayer(y), b.delete(e);
		});
		return;
	}
	let v = u(l(e), c(a)), x = a?.streetTrees?.cardsOnly ? {
		...v,
		enabled: !0,
		fullPx: Infinity
	} : v, S = !!o.rowsHidden;
	if (p?.key === m) {
		p.layer.setRowsHidden(S), d(e, y), e.getLayer(y) || e.addLayer(p.layer, i), h(m, p.layer.settled);
		return;
	}
	let [{ trees: C }, { EzTreesLayer: w }] = await Promise.all([M(t, a, m), import("./ez-trees-layer-DlS0Oo36.js").then((e) => e.n)]);
	if (!e.getStyle()) return;
	let T = b.get(e);
	if (T) {
		g(T.key), T.layer.set(C, o, x), T.layer.setRowsHidden(S), T.key = m, d(e, y), e.getLayer(y) || e.addLayer(T.layer, i), h(m, T.layer.settled);
		return;
	}
	let E = new w(y, C, o, x);
	E.setRowsHidden(S), e.addLayer(E, i), b.set(e, {
		layer: E,
		key: m
	}), h(m, E.settled);
}
export { O as buildingsNear, F as prewarmTrees, L as setStreetTrees };
