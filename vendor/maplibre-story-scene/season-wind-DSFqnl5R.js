import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { t } from "./data-12-ixFeH.js";
import { r as n } from "./fx-C6A3OkC5.js";
import { o as r } from "./hud-C7ftgwuz.js";
import { a as i, d as a, l as o, r as s, u as c } from "./wind-flow-BvLahz8L.js";
import { a as l, l as u, s as d } from "./season-wind-CFl5JX6b.js";
import { t as f } from "./road-effects-BYoIifBr.js";
import { t as p } from "./latest-request-B3WM7w0R.js";
import { i as m, l as h, r as g, u as _ } from "./wind-flow-grid-Bazjd9bH.js";
var v = /* @__PURE__ */ e({
	WIND_FLOW_LAYER: () => y,
	loadWindFlowFile: () => w,
	localEmitters: () => A,
	setWindFlow: () => P,
	windFlowSummaryOn: () => F
}), y = "three:wind-flow", b = (e) => {
	let t = o(e), n = t.enabled && typeof location < "u" ? g(location.search) : null;
	return n ? {
		...t,
		...n
	} : t;
}, x = (e) => !!e.grid && e.mode !== "still", S = /* @__PURE__ */ new WeakMap(), C = /* @__PURE__ */ new Map();
function w(e, n) {
	let r = a(e, n), i = C.get(r);
	return i || (i = fetch(t(r)).then((e) => e.ok ? e.json() : null).catch(() => null), C.set(r, i), i.then((e) => {
		e || C.delete(r);
	})), i;
}
async function T(e, t) {
	if (t.series === "now") {
		let t = l(await z(e.id));
		return {
			hours: t ? [{
				kmh: t.kmh,
				from: (t.toDeg + 180) % 360
			}] : [],
			file: null
		};
	}
	if (t.series) return {
		hours: c(t.series),
		file: null
	};
	let n = await w(e.id, t.window);
	return {
		hours: s(n, t.dayFrom, t.dayTo),
		file: n
	};
}
var E = /* @__PURE__ */ new Map();
function D(e, n) {
	let r = e.sources[n]?.url;
	if (!r) return Promise.resolve([]);
	let i = E.get(r);
	return i || (i = fetch(t(r)).then((e) => e.ok ? e.json() : null).then((e) => e?.features ?? []).catch(() => []), E.set(r, i), i.then((e) => {
		e.length || E.delete(r);
	})), i;
}
var O = (e, t) => e.map((e) => t(e[0], e[1]));
function k(e, t, n) {
	if (t) {
		if (t.type === "Point") e.points.push(n(t.coordinates[0], t.coordinates[1]));
		else if (t.type === "MultiPoint") e.points.push(...O(t.coordinates, n));
		else if (t.type === "LineString") e.lines.push(O(t.coordinates, n));
		else if (t.type === "MultiLineString") for (let r of t.coordinates) e.lines.push(O(r, n));
		else if (t.type === "Polygon") e.polygons.push(t.coordinates.map((e) => O(e, n)));
		else if (t.type === "MultiPolygon") for (let r of t.coordinates) e.polygons.push(r.map((e) => O(e, n)));
	}
}
async function A(e, t, n) {
	let i = [];
	for (let a of t.emitters ?? []) {
		if (!a || typeof a != "object") continue;
		let o = {
			..._(a, t.backdrop, t.carry, t.tintStrength),
			points: [],
			lines: [],
			polygons: []
		}, s = (e) => Array.isArray(e) && typeof e[0] == "number" && typeof e[1] == "number";
		if (s(a.at)) o.points.push(n(a.at[0], a.at[1]));
		else if (Array.isArray(a.at)) for (let e of a.at) s(e) && o.points.push(n(e[0], e[1]));
		if (Array.isArray(a.line) && a.line.length > 1 && o.lines.push(a.line.filter(s).map((e) => n(e[0], e[1]))), Array.isArray(a.polygon) && a.polygon.length > 2 && o.polygons.push([a.polygon.filter(s).map((e) => n(e[0], e[1]))]), a.source) for (let t of await D(e, a.source)) {
			let e = t.properties ?? {};
			(!a.where || Object.entries(a.where).every(([t, n]) => (e[t] ?? null) === n)) && (a.month == null || !Array.isArray(e.months) || e.months.includes(a.month)) && ((r === "commercial" ? e.tier === "B" : e.profile === "commercial") || k(o, t.geometry, n));
		}
		(o.ambient || o.points.length || o.lines.length || o.polygons.length) && i.push(o);
	}
	return i;
}
var j = (e) => `${e.backdrop}|${e.carry}|${e.tintStrength}|${JSON.stringify(e.emitters ?? [])}`, M = (e, t) => `${e.id}|${x(t) ? `grid:${t.grid}` : t.series ? `series:${JSON.stringify(t.series)}` : t.mode === "still" ? "still" : t.window}|${t.dayFrom}-${t.dayTo}|${t.calmKmh}`, N = "";
async function P(e, t, r, a) {
	let o = p(e, "wind-flow"), s = n(r).windFlow, c = S.get(e);
	if (!s.enabled) {
		c && e.getLayer("three:wind-flow") && e.removeLayer(y), S.delete(e);
		return;
	}
	let l = b(s), u = l.backdrop === "light" && r.mode !== "dark" && l.style !== "manga" ? r.ui?.["text-primary"] ?? r.palette?.ink ?? N : N, d = t.center;
	for (let e of l.preload.split(",").map((e) => e.trim()).filter(Boolean)) w(t.id, e);
	let g = M(t, l), _ = j(l);
	if (c && c.key === g && c.tintKey === _) {
		c.layer.setLook(l, d, u), e.getLayer("three:wind-flow") || e.addLayer(c.layer, a);
		return;
	}
	let [{ WindFlowLayer: v }, { localFrame: C }, { hours: E, file: D }, O] = await Promise.all([
		import("./wind-flow-layer-DSELIKcT.js"),
		import("./layer-camera-C9k3Ox_L.js").then((e) => e.n),
		x(l) || l.mode === "still" && !l.series ? Promise.resolve({
			hours: [],
			file: null
		}) : T(t, l),
		x(l) ? import("./wind-grid-D-zoAec_.js").then((e) => e.loadWindGrid(t.id, l.grid)) : Promise.resolve(null)
	]);
	if (!o()) return;
	let k = h(await A(t, l, C({
		lng: d[0],
		lat: d[1]
	})));
	if (!e.getStyle()) return;
	let P = f(e), F = b(n(P.theme ?? r).windFlow);
	if (!o() || !F.enabled || M(P.theme ? P.place : t, F) !== g || j(F) !== _) return;
	let I = i(E, l.calmKmh), L = O ? {
		window: `grid:${l.grid}`,
		hours: O.frames.length,
		dominant: null,
		source: O.index.source,
		license: O.index.license,
		extracted: O.index.extracted,
		grid: m(O.index)
	} : {
		window: l.series ? "series" : l.mode === "still" ? "still" : l.window,
		hours: E.length,
		dominant: I,
		source: D?.source,
		license: D?.license,
		extracted: D?.extracted
	}, R = S.get(e);
	if (R) {
		R.layer.setLook(l, d, u, {
			hours: E,
			dominant: I,
			tint: k,
			grid: O
		}, R.key !== g), e.getLayer("three:wind-flow") || e.addLayer(R.layer, a), S.set(e, {
			key: g,
			tintKey: _,
			layer: R.layer,
			summary: L
		});
		return;
	}
	let z = new v(d, {
		hours: E,
		dominant: I,
		tint: k,
		grid: O
	}, l, u, y);
	e.addLayer(z, a), S.set(e, {
		key: g,
		tintKey: _,
		layer: z,
		summary: L
	});
}
var F = (e) => S.get(e)?.summary ?? null, I = /* @__PURE__ */ e({
	nowStats: () => z,
	setSeasonWind: () => V
}), L = /* @__PURE__ */ new WeakMap(), R = /* @__PURE__ */ new Map();
function z(e) {
	let n = R.get(e);
	return n || (n = fetch(t(`data/${e}/manifest.json`)).then((e) => e.ok ? e.json() : null).then((e) => e?.["weather-forecast"]?.stats ?? null).catch(() => null), R.set(e, n)), n;
}
async function B(e, t) {
	let n = t.source === "now" ? l(await z(e.id)) : d(await w(e.id, t.season));
	return n || console.error(`fx.seasonWind: no ${t.source === "now" ? "weather-forecast now_wind_* in the manifest" : `wind in data/${e.id}/wind-flow-${t.season}.json`}; no trails drawn`), n;
}
async function V(e, t, r, i) {
	let a = p(e, "season-wind"), o = n(r), s = o.seasonWind, c = L.get(e), l = o.glassDome, d = l.radius > 0 && (l.centre[0] || l.centre[1]) ? {
		centre: l.centre,
		radius: l.radius
	} : null;
	if (!s.enabled || !d) {
		c && e.getLayer(c.id) && e.removeLayer(c.id), L.delete(e);
		return;
	}
	let f = await B(t, s);
	if (!a() || !e.getStyle()) return;
	let m = L.get(e), h = u(s, f);
	if (m) {
		m.setState(s, d, h), e.getLayer(m.id) || e.addLayer(m, i);
		return;
	}
	let { SeasonWindLayer: g } = await import("./season-wind-layer-C2HHDdtz.js");
	if (!a() || L.get(e) || !e.getStyle()) return;
	let _ = new g(s, d);
	_.setFirst(h), e.addLayer(_, i), L.set(e, _);
}
export { v as n, I as t };
