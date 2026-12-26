import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { t } from "./data-12-ixFeH.js";
import { r as n } from "./fx-C6A3OkC5.js";
import { s as r } from "./building-look-DAJu8qf3.js";
import { s as i } from "./clouds-BaX7fVb_.js";
import { d as a } from "./volumes-DeAY5zQN.js";
import "./module-CIXTzNct.js";
import { _ as o, d as s, f as c, h as l, l as u, m as d, u as f } from "./atmosphere-D9yDpNKd.js";
import { n as p } from "./fx-off-lvSz9sae.js";
import { i as m } from "./quality-D_gPlJE4.js";
import { t as h } from "./road-effects-BYoIifBr.js";
import { a as g, n as _ } from "./clip-plan-D74wQFst.js";
import { s as v } from "./disc-clip-CGte5u5q.js";
var y = /* @__PURE__ */ new Map(), b = null;
async function x(e, t) {
	let n = await S(e);
	return {
		fog: b?.fogAt(n, t) ?? null,
		overcast: b?.overcastAt(n, t) ?? null
	};
}
async function S(e) {
	if (b ??= await import("./real-clouds-yicBBen2.js").then((e) => e.o), !y.has(e.id)) {
		let n = await fetch(t(`data/${e.id}/clouds.json`)).then((e) => e.ok ? e.json() : null).catch(() => null);
		y.set(e.id, n);
	}
	return y.get(e.id) ?? null;
}
function C(e, t, r) {
	let a = new Set(Object.keys(e.fx?.clouds ?? {})), o = i(n(e).clouds, a);
	if (o.source !== "real" && o.source !== "auto") return o;
	let s = b?.cloudsAt(y.get(t.id), r);
	return s ? {
		...o,
		coverage: s.coverage,
		altitude: s.altitude,
		drift: s.drift,
		wind: s.wind
	} : o;
}
function w(e, t, r) {
	let i = n(e).clouds.source;
	return (i === "real" || i === "auto") && !!b?.cloudsAt(y.get(t.id), r);
}
var T = "#aab0b8", E = /* @__PURE__ */ new WeakMap(), D = /* @__PURE__ */ new WeakMap(), O = /* @__PURE__ */ new WeakMap(), k = /* @__PURE__ */ new WeakMap(), A = /* @__PURE__ */ new WeakMap();
function j(e, t, n, r) {
	A.set(e, {
		id: t,
		color: n,
		width: r
	}), k.get(e)?.setChosen(t, n, r);
}
function M(e, t) {
	return Math.max(1 - f(-6, 2, t.altitude), Math.min(1, Math.max(0, e.lights?.floor ?? 0)));
}
var N = /* @__PURE__ */ new WeakMap();
async function P(e, t, r, i, o) {
	let c = n(r), u = c.facades.enabled && !c.ink.enabled && !p("facades") && i.some((e) => e.id === "cladiri-3d") && !!t.sources.buildings, d = N.get(e);
	if (!u) {
		d && e.getLayer("three:facades") && e.removeLayer("three:facades"), N.delete(e);
		return;
	}
	let f = c.facades;
	o = e.getLayer("three:roofs") ? "three:roofs" : o;
	let m = {
		ramp: c.extrusion.mode === "mono" || c.extrusion.mode === "grey" ? null : r.palette.ramp,
		mono: (c.extrusion.mode === "grey" ? "#aab0b8" : c.extrusion.color) || r.palette.ramp[r.palette.ramp.length - 1],
		tagColours: c.roofs.enabled && c.roofs.tagColours,
		generic: f.generic,
		types: f.types,
		scale: f.scale,
		strength: f.strength,
		minZoom: f.minZoom,
		roofs: c.roofs.enabled ? c.roofs.parts ? "parts" : "roofs" : "off",
		aerial: c.aerial
	};
	if (d) {
		d.setLook(m), !e.getLayer("three:facades") && e.getStyle() && e.addLayer(d, o);
		return;
	}
	let { FacadeLayer: g } = await import("./facade-layer-13zEeq6k.js");
	if (N.get(e) || !e.getStyle()) return;
	let _ = new g(`${t.id}/buildings`, `${t.id}/building-parts`, m), v = s(t, h(e).time);
	_.setSun(a(v.azimuth, l(v.altitude, n(r).light))), e.addLayer(_, o), N.set(e, _), _.setHidden(V.get(e)?.ids ?? []), e.getLayer("three:city") && e.moveLayer("three:city", o);
}
var F = (e) => S(e);
function I(e, t) {
	return b?.weatherAt(y.get(e.id), t) ?? null;
}
function L(e, t, r) {
	let i = n(e).snow;
	if (i.cover === "on") return 1;
	if (i.cover !== "real") return 0;
	let a = I(t, r)?.snowDepthM ?? 0;
	return Math.max(0, Math.min(1, a / i.fullAtM));
}
var R = /* @__PURE__ */ new WeakMap();
async function z(e, t, i, o, c) {
	let u = n(i), d = (u.roofs.enabled || u.snow.cover !== "off") && !p("roofs") && o.some((e) => e.id === "cladiri-3d") && !!t.sources.buildings, f = R.get(e);
	if (!d) {
		f && e.getLayer("three:roofs") && e.removeLayer("three:roofs"), R.delete(e);
		return;
	}
	let m = u.ink.enabled ? u.ink.paper : (u.extrusion.mode === "grey" ? "#aab0b8" : u.extrusion.color) || i.palette.ramp[i.palette.ramp.length - 1], g = {
		ramp: u.ink.enabled || u.extrusion.mode === "mono" || u.extrusion.mode === "grey" ? null : i.palette.ramp,
		mono: m,
		roofColor: u.roofs.color,
		vary: u.roofs.vary,
		tagColours: u.roofs.tagColours,
		parts: u.roofs.parts,
		minZoom: u.roofs.minZoom,
		...u.buildingDetail.enabled && u.realFacade.enabled && u.buildingDetail.palette !== "off" ? { plaster: u.buildingDetail.palette } : {},
		...u.facadeShader.enabled && u.realFacade.enabled ? { facadeShader: {
			enabled: !0,
			colour: u.facadeShader.colour
		} } : {},
		...u.simulator.enabled && u.facadeShader.enabled && u.realFacade.enabled ? { sim: {
			enabled: !0,
			palette: u.simulator.palette,
			lowH: u.simulator.lowH,
			tallH: u.simulator.tallH
		} } : {},
		...v(u) ? { disc: v(u) } : {},
		guessPitched: !!u.roofs.guess,
		textures: u.roofs.textures,
		textureScale: u.roofs.textureScale,
		textureStrength: u.roofs.textureStrength,
		pitched: u.roofs.enabled,
		slopeSeat: !!u.extrusion.shader,
		snowColor: u.snow.color,
		...u.seen.enabled && u.seen.key ? {
			seenKey: u.seen.key,
			accent: i.palette.accent,
			...u.seen.glass ? { edgeColor: r(i.palette.accent) } : {}
		} : {},
		...u.sightLine.enabled && u.sightLine.target ? {
			target: u.sightLine.target,
			targetColor: u.sightLine.targetColor || u.sightLine.color || i.palette.accent
		} : {},
		...u.viewshedReveal.enabled && u.viewshedReveal.seenKey ? {
			scanKey: u.viewshedReveal.seenKey,
			scanColor: i.palette.accent
		} : {}
	};
	if (f) {
		f.setLook(g), f.setSnow(L(i, t, h(e).time)), !e.getLayer("three:roofs") && e.getStyle() && e.addLayer(f, c);
		return;
	}
	let { RoofLayer: _ } = await import("./roof-layer-Gpo9CDq1.js");
	if (R.get(e) || !e.getStyle() || (u.snow.cover === "real" && await S(t), R.get(e) || !e.getStyle())) return;
	let y = new _(`${t.id}/buildings`, `${t.id}/building-parts`, g), b = s(t, h(e).time);
	y.setSun(a(b.azimuth, l(b.altitude, n(i).light))), y.setSnow(L(i, t, h(e).time)), e.addLayer(y, c), R.set(e, y);
}
var B = /* @__PURE__ */ e({
	hidden: () => V,
	maquettesOf: () => J,
	setDemolished: () => W,
	setMaquettes: () => Y
}), V = /* @__PURE__ */ new WeakMap(), H = /* @__PURE__ */ new WeakMap(), U = /* @__PURE__ */ new WeakMap();
function W(e, t) {
	JSON.stringify(U.get(e) ?? []) !== JSON.stringify(t) && (U.set(e, t), G(e, H.get(e) ?? []));
}
function G(e, t) {
	H.set(e, t);
	let n = [...t, ...U.get(e) ?? []], r = () => {
		let t = V.get(e);
		if (!t || !t.ids.length || !e.getLayer("od:cladiri-3d")) return;
		let n = e.getFilter("od:cladiri-3d");
		if (JSON.stringify(n ?? null).includes(t.ids[0])) return;
		let r = ["!", [
			"in",
			["get", "id"],
			["literal", t.ids]
		]];
		e.setFilter("od:cladiri-3d", n ? [
			"all",
			n,
			r
		] : r);
	}, i = V.get(e);
	n.length ? (i ? i.ids = n : (V.set(e, {
		ids: n,
		listener: r
	}), e.on("styledata", r)), k.get(e)?.setHidden(n), Z.get(e)?.setHidden(n), N.get(e)?.setHidden(n), r()) : (i && (e.off("styledata", i.listener), V.delete(e)), k.get(e)?.setHidden([]), Z.get(e)?.setHidden([]), N.get(e)?.setHidden([]));
}
var K = /* @__PURE__ */ new WeakMap();
function q(e, t) {
	let n = () => {
		if (!t.length || !e.getLayer("od:cladiri-3d-parts")) return;
		let n = e.getFilter("od:cladiri-3d-parts");
		if (JSON.stringify(n ?? null).includes("\"within\"")) return;
		let r = ["!", ["within", {
			type: "MultiPolygon",
			coordinates: t.map((e) => [e])
		}]];
		e.setFilter("od:cladiri-3d-parts", n ? [
			"all",
			n,
			r
		] : r);
	}, r = K.get(e);
	r && e.off("styledata", r), K.set(e, n), e.on("styledata", n), n();
}
var J = /* @__PURE__ */ new WeakMap();
async function Y(e, t, r, i, o) {
	let c = n(r), u = c.maquettes.enabled && i.some((e) => e.id === "cladiri-3d") && !!t.sources.buildings, d = J.get(e);
	if (!u) {
		d && e.getLayer("three:maquettes") && e.removeLayer("three:maquettes"), J.delete(e), G(e, []);
		return;
	}
	let f = {
		ramp: c.ink.enabled || c.extrusion.mode === "mono" || c.extrusion.mode === "grey" ? null : r.palette.ramp,
		mono: c.ink.enabled ? c.ink.paper : (c.extrusion.mode === "grey" ? "#aab0b8" : c.extrusion.color) || r.palette.ramp[r.palette.ramp.length - 1],
		opacity: c.extrusion.opacity,
		facade: !!c.maquettes.facade,
		plaster: !!c.maquettes.plaster,
		roof: c.roofs.color || void 0,
		crowns: c.maquettes.crowns,
		edges: c.maquettes.edges,
		show: c.maquettes.show,
		walls: c.maquettes.walls,
		roofs: c.maquettes.roofs,
		fit: c.maquettes.fit ? c.maquettes.fitMargin : 0,
		...v(c) ? { disc: v(c) } : {}
	}, { MaquetteLayer: p, maquettesOf: m } = await import("./maquette-layer-Bi_CfSKw.js"), { outlineOf: g } = await import("./maquettes-CrmG7c6u.js"), { maquettesToUse: _ } = await import("./maquettes-CrmG7c6u.js"), y = await m(t.id), b = new Set(e.getSource("buildings") ? e.querySourceFeatures("buildings", {
		sourceLayer: "buildings",
		filter: [
			"==",
			["get", "parts"],
			1
		]
	}).map((e) => String(e.properties?.id)) : []), x = _(y, (e) => b.has(e));
	if (!x.length || !e.getStyle()) return;
	G(e, x.flatMap((e) => e.hide));
	let S = x.filter((e) => e.hide.length).map((e) => g(e)).filter((e) => !!e);
	if (R.get(e)?.setHidden(S), q(e, S), d) {
		d.setLook(f), e.getLayer("three:maquettes") || e.addLayer(d, o);
		return;
	}
	if (J.get(e)) return;
	let C = new p(x, f), w = s(t, h(e).time);
	C.setSun(a(w.azimuth, l(w.altitude, n(r).light))), e.addLayer(C, o), J.set(e, C);
}
var X = /* @__PURE__ */ e({
	setVolumes: () => Q,
	volumesOf: () => Z
}), Z = /* @__PURE__ */ new WeakMap();
async function Q(e, t, r, i, l) {
	let f = n(r), p = f.extrusion.shader && i.some((e) => e.id === "cladiri-3d") && !!t.sources.buildings, v = Z.get(e);
	if (!p) {
		_(e, "three:volumes", "extrusion", () => {
			v && e.getLayer("three:volumes") && e.removeLayer("three:volumes"), Z.delete(e);
		}), k.get(e)?.setWindowsElsewhere(!1);
		return;
	}
	let y = e.getLayer("three:facades") ? "three:facades" : e.getLayer("three:city") ? "three:city" : l, b = (i) => {
		i.setLook(f);
		let l = f.windows;
		i.setWindowColors(n(r).lightColor || (l.kelvinWarm ? d(l.kelvinWarm) : r.ui?.sun ?? "#ffd166"), n(r).lightColor || (l.kelvinCool ? d(l.kelvinCool) : r.ui?.["accent-secondary"] ?? "#b4c3f3"));
		let p = s(t, h(e).time), g = u(r, p);
		i.setSun(a(p.azimuth, p.altitude), p.altitude, f.blueHour), i.setSky(g.fog, g.horizon, g.sky), i.setAerialSun(o(f.aerial, p, c(r), m(e))), i.setTime(.4, M(r, p)), k.get(e)?.setWindowsElsewhere(i.drawsWindows);
	};
	if (v) {
		v.setAerial(f.aerial), b(v), v.restyle(), g(e, "three:volumes"), !e.getLayer("three:volumes") && e.getStyle() && e.addLayer(v, y);
		return;
	}
	let { VolumesLayer: x } = await import("./volumes-layer-CZ8ktZok.js");
	if (Z.get(e) || !e.getStyle()) return;
	let S = new x(`${t.id}/buildings`, `${t.id}/building-parts`, f.aerial);
	b(S), e.addLayer(S, y), Z.set(e, S), S.setHidden(V.get(e)?.ids ?? []), import("./realism-light-Crzegjxd.js").then((e) => e.n).then((n) => {
		Z.get(e) === S && n.applyRealismLight(e, t, r, s(t, h(e).time), h(e).time);
	});
}
export { k as C, S as D, w as E, b as O, j as S, y as T, T as _, J as a, O as b, Y as c, L as d, F as f, M as g, P as h, V as i, x as k, R as l, N as m, Z as n, B as o, I as p, X as r, W as s, Q as t, z as u, D as v, C as w, E as x, A as y };
