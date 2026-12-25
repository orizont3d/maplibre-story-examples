import { Gi as e, Rn as t, Si as n, Yi as r, _t as ee, at as i, ea as te, gi as a, gt as o, nt as s, ot as ne, pt as c, rt as re, ta as l, wi as u, xi as d, yi as f, yn as p, yt as m } from "./fx-BVC9kUCe.js";
import { A as h, At as g, B as ie, E as ae, Ft as _, G as oe, Gt as se, H as ce, Ht as le, It as ue, J as de, K as fe, Kt as pe, M as me, Ot as he, Q as v, R as ge, Rt as y, S as _e, U as ve, Ut as ye, V as be, Vt as xe, Wt as Se, Z as b, a as Ce, bt as x, g as S, gt as C, i as w, j as T, k as E, kt as D, m as O, q as k, rt as A, t as we, tt as Te, ut as Ee, vt as De, wt as j, xt as Oe, z as ke } from "./hex-board-at-uSlsfyIM.js";
import { _ as M } from "./hectare-rise-BuyNsUVH.js";
import { W as N } from "./hex-board-BxIr6IG8.js";
import { i as Ae, l as P } from "./pixel-cloud-zAUZ9qtk.js";
import { i as je, o as F } from "./park-grow-ylLz9SUk.js";
import { c as I, o as Me } from "./flying-cars--uq6U9g2.js";
import { d as L } from "./sound-relief-BAhGp6cn.js";
import { S as Ne, x as R } from "./facade-real-CgiHfEZ2.js";
import { L as z } from "./simulator-look-i9Ll03Wf.js";
import { l as B, s as Pe } from "./river-pulses-CkMWHFu5.js";
import { x as V, y as H } from "./quake-pulses-DZWFWXub.js";
import { o as U } from "./tree-order-BTgh6zle.js";
import { i as Fe } from "./video-timeline-Dfk-AnEY.js";
import { a as W } from "./contour-rise-R32EP5e_.js";
import { r as G } from "./ribbon-draw-C5YHuERd.js";
import { i as K, o as Ie } from "./sound-clip-BG9mS1rN.js";
import { i as Le, n as q } from "./tree-season-dance-BIeKsIRE.js";
import { i as J, r as Y, t as X } from "./snow-ramp-BZwQcqPr.js";
import { i as Z, t as Re } from "./line-focus-BUjuXlJF.js";
import { a as ze, i as Q } from "./sight-scan-KJa7hQTm.js";
function Be(e, t) {
	let n = e.steps[t];
	return !n || n.clip === !1 ? null : e.steps.slice(0, t).reduce((e, t) => e + (t.clip === !1 ? 0 : t.duration), 0) + Math.max(0, n.duration - .001);
}
function Ve(t, r, { lang: i, manifest: a, reducedMotion: o }) {
	let s = a;
	return {
		clipReveal: o ? null : ue(t, r, void 0, a).value ?? null,
		uatFocus: A(t, r, o),
		outline: oe(t, r, o),
		baseHide: k(t, r),
		baseLabels: de(t, r),
		circleFill: E(t, r, o),
		circleOthers: h(t, r, o),
		circleScale: T(t, r),
		circleWarm: me(t, r, o),
		ownLabelsHidden: ge(t, r),
		landed: _e(t, r, a, o),
		treeOrder: se(t, r),
		rise: pe(t, r),
		ribbon: Fe(t, r, o),
		hectareRise: Se(t, r),
		density: le(t, r),
		hexBoard: we(t, r),
		soundRelief: xe(t, r),
		solarPanels: Ne(t, r),
		viewshedReveal: ye(t, r),
		sightScan: ze(t, r),
		buildingRise: ee(t, r),
		motionField: Oe(t, r, o),
		portal: c(t, r, o),
		sheetFade: ne(t, r),
		unire: o ? null : Ce(t, r),
		ring: e(t, r),
		parkGrow: je(t, r, i, s?.utopia?.stats ?? {}),
		floresti: n(t, r, i, o),
		censusWipe: f(t, r, o),
		flyingCars: Me(t, r),
		satellite: te(t, r, s?.landsat?.epochs ?? []),
		terrainLift: re(t, r),
		focus: Re(t, r, o, i),
		ask: Ee(t, r, i, o),
		sound: Ie(t, r, o),
		energy: g(t, r, o),
		riverClock: Pe(t, r),
		quakeClock: S(t, "quakePulses", r),
		historyClock: S(t, "quakeHistory", r),
		waveClock: S(t, "waveFronts", r),
		feltClock: S(t, "feltSparks", r),
		treeSeason: We(Le(t, r), J(t, r)),
		snowRamp: J(t, r),
		quizMap: he(t, r, i, o) ?? O(t, r, i, o),
		seasonPaint: De(t, r),
		pixelCloud: Ae(t, r)
	};
}
var $ = {
	clipReveal: y,
	uatFocus: Te,
	outline: fe,
	baseHide: b,
	baseLabels: v,
	circleFill: ke,
	circleOthers: ie,
	circleScale: be,
	circleWarm: ce,
	ownLabelsHidden: ve,
	landed: ae,
	treeOrder: U,
	rise: W,
	ribbon: G,
	hectareRise: M,
	density: a,
	hexBoard: N,
	soundRelief: L,
	solarPanels: R,
	viewshedReveal: z,
	sightScan: Q,
	buildingRise: m,
	motionField: j,
	portal: o,
	sheetFade: i,
	unire: w,
	ring: r,
	parkGrow: F,
	floresti: u,
	censusWipe: d,
	flyingCars: I,
	satellite: l,
	terrainLift: s,
	focus: Z,
	ask: C,
	sound: K,
	energy: _,
	riverClock: B,
	quakeClock: V,
	historyClock: H,
	waveClock: t,
	feltClock: p,
	treeSeason: q,
	snowRamp: Y,
	quizMap: D,
	seasonPaint: x,
	pixelCloud: P
};
function He(e, t = []) {
	for (let n of Object.keys($)) t.includes(n) || $[n](e[n]);
}
function Ue() {
	y(null), b([]), v(null), U(null), W(null), G(null), M(null), j(null), a(null), N(null), L(null), R(null), z(null), Q(null), Z(null), o(void 0), i(null), w(null), r(null), F(null), l(null), u(null), d(null), I(null), s(null), C(null), K(null), _(null), B(null), V(null), H(null), t(null), p(null), q(null), Y(null), D(null), x(null), P(null);
}
function We(e, t) {
	return t === null || !e || typeof e != "object" || typeof e.snow != "number" ? e : {
		...e,
		snow: e.snow * X(t)
	};
}
export { He as applyClipFx, Ue as clearClipFx, Ve as clipFxAt, Be as settleTime };
