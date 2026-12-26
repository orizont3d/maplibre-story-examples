import { I as e, Qi as t, q as n, r, ui as i } from "./fx-C6A3OkC5.js";
import { r as a } from "./modules-7tARvoka.js";
import { a as o, c as s, g as c, o as l, s as u, u as d } from "./hectare-rise-ajf1HhgC.js";
import { D as f, P as p, nt as m, rt as h, tt as g } from "./hex-board-BzZj2_j1.js";
import { v as _ } from "./follow-DNxfZVwQ.js";
import { o as v } from "./ease-DUQx3Avo.js";
import { i as y } from "./config-e5L0LIOz.js";
import { D as ee } from "./tracks-6GA5FWTK.js";
import { n as b } from "./view-mode-B66fQ2a9.js";
import { d as te } from "./video-timeline-BPpQxtJm.js";
import { r as ne } from "./contour-rise-eiaPnf_n.js";
import { t as re } from "./ask-api-BrPcoh8u.js";
import { n as ie } from "./silhouette-DVWF_blV.js";
var ae = {
	delay: .3,
	share: .45
}, oe = (e) => ({
	scale: e === "16x9" ? 1.4 : 1,
	glass: .72
}), se = (e) => e?.landsat?.epochs ?? [], ce = 1920;
function le(e, t) {
	let n = 0, r = 0, i = 0;
	for (let a = 0; a < e.steps.length; a++) t >= n && (r = a, i = n), n += e.steps[a].duration;
	return {
		i: r,
		start: i
	};
}
var ue = /* @__PURE__ */ new WeakMap(), de = (e, n) => {
	let r = a.crestere, i = {
		...t,
		...e
	}, o = d(r?.epochs?.values ?? [], l(n?.growth?.series?.find((e) => e.id === "built_ha_by_epoch")), i.groups);
	return {
		look: i,
		epochs: o.epochs,
		note: r?.epochs?.note,
		schedule: c(i, o.epochs, o.ha)
	};
};
function fe(e, t, n, o, s = !1) {
	if (!t) return null;
	let c = x(t, e.manifest), l = c && !s ? h(c.schedule, c.look, n, o) : null, u = (t.modules ?? e.story.modules).map((e) => a[e]?.terrain).find((e) => typeof e == "number" && e > 0), d = t.fx?.terrain?.exaggeration ?? r(y(e.story.theme)).terrain.exaggeration, _ = u && d > 0 ? m(u * d, o) : null, v = t.fx?.densityRelief;
	return [
		l,
		_,
		v?.enabled && !s ? g(e.manifest?.density?.stats?.max_per_km2, v.height ?? i.height, o) : null,
		t.fx?.hexBoard?.enabled ? f(p(t.fx), o) : null
	].filter(Boolean).join("  ") || null;
}
function x(e, t) {
	let n = e?.fx?.hectareRise;
	if (!e || !n?.enabled || !a.crestere?.epochs) return null;
	let r = ue.get(e);
	if (r && r.manifest === t) return r.run;
	let i = de(n, t);
	return ue.set(e, {
		manifest: t,
		run: i
	}), i;
}
function pe(e, t) {
	let { i: n, start: r } = v(e, t);
	return ne(e.steps, n, t - r);
}
function me(e, t) {
	let { i: n, start: r } = v(e, t), i = e.steps[n]?.fx?.treeOrder;
	return i && ((i.seconds ?? 0) > 0 || i.first || i.opening || i.hero || typeof i.crownsAt == "number" && i.crownsAt > 0) ? Math.max(0, t - r) : null;
}
function he(e, t) {
	let { i: n, start: r } = v(e, t);
	return e.steps[n]?.fx?.hectareRise?.enabled ? Math.max(0, t - r) : null;
}
function ge(e, t) {
	let { i: n, start: r } = v(e, t);
	return e.steps[n]?.fx?.viewshedReveal?.enabled ? Math.max(0, t - r) : null;
}
function _e(e, t) {
	let { i: n, start: r } = v(e, t);
	return e.steps[n]?.fx?.densityRelief?.enabled ? Math.max(0, t - r) : null;
}
function ve(e, t) {
	let { i: n, start: r } = v(e, t);
	return e.steps[n]?.fx?.soundRelief?.enabled ? Math.max(0, t - r) : null;
}
function ye(e, t) {
	if (!e.steps.some((e) => e.view)) return null;
	let { i: n, start: r } = v(e, t);
	return b(e, n, t - r);
}
var S = null, C = /* @__PURE__ */ new Set(), be = () => S;
function xe(e) {
	if (e !== S) {
		S = e;
		for (let e of C) e();
	}
}
var Se = (e) => (C.add(e), () => {
	C.delete(e);
});
function Ce(e, t, n, r = null) {
	let i = e.modules.map((e) => a[e]).find((e) => e?.epochs), { i: c, start: l } = le(e, t), d = x(e.steps[c], r);
	if (d && i?.epochs) {
		let e = d.look.seconds > 0 || d.schedule.length === 1 ? u(o(t - l, d.look.cut), d.schedule) : void 0;
		return {
			value: e,
			of: (t) => e === void 0 ? void 0 : {
				value: e,
				label: d.note?.[t] ?? i.epochs.label[t],
				size: n?.counterSize ?? 9,
				text: s(e, d.epochs, t)
			}
		};
	}
	let f = (e.steps[c]?.fx)?.reveal?.yearsPerSecond, p = i?.epochs ? te(e, t, i.epochs.values, f ?? n?.yearsPerSecond ?? 8) : void 0;
	return {
		value: p,
		of: (e) => p !== void 0 && i?.epochs ? {
			value: p,
			label: i.epochs.label[e],
			size: n?.counterSize ?? 9,
			text: void 0
		} : void 0
	};
}
var we = 1.4, Te = .05;
function Ee(e) {
	if (e >= 1) return 0;
	let t = Math.min(1, Math.max(0, e));
	return Math.exp(Math.log(2) + (Math.log(Te) - Math.log(2)) * t);
}
function De(e, t, n = !1) {
	let r = 0;
	for (let i of e.steps) {
		let a = i === e.steps[e.steps.length - 1];
		if (t < r + i.duration || a) {
			let e = i.fx ?? {}, a = Math.max(0, t - r - (i.fly ?? 0)), o = {}, s = e.powerPulses;
			if (s?.enabled) {
				let e = s.flash ? we / 2 : 0;
				s.flash && (o.roofFlash = n ? 0 : a < 1.4 ? Math.sin(Math.PI * a / we) : 0), (n || !s.flash || a >= e) && (o.pulses = {
					direction: s.direction ?? "grid",
					from: s.from ?? null,
					seconds: n ? 0 : Math.max(0, s.flash ? a - e : t - r)
				});
			}
			let c = e.energyRoofs, l = c?.fromStart ? Math.max(0, t - r) : a, u = c?.from ? c.heroAt ?? 0 : 0, d = c?.from ? u + (c.heroFor ?? 0) : 0;
			return c?.enabled && (c.hide || c.reveal !== void 0) && (o.roofsFrom = c.hide ? Infinity : n ? 0 : l < d ? Infinity : Ee((l - d) / Math.max(.001, c.reveal ?? 3))), c?.enabled && c.from && !c.hide && (n || l >= u) && (o.roofHero = c.from), c?.enabled && c.dim !== void 0 && (o.roofOpacity = c.dim), o.pulses || o.roofsFrom != null || o.roofFlash != null || o.roofOpacity != null || o.roofHero != null ? o : null;
		}
		r += i.duration;
	}
	return null;
}
var w = null, Oe = null;
function ke(e) {
	(e !== null || w !== null) && (w = e, Oe?.(e));
}
function Ae(e) {
	Oe = e, e && e(w);
}
var je = () => w, Me = 111132, T = (e, t) => {
	let n = Math.cos((e[1] + t[1]) / 2 * (Math.PI / 180)) * 111320;
	return Math.hypot((t[0] - e[0]) * n, (t[1] - e[1]) * Me);
};
function Ne(e, t, n) {
	return e.map((e) => e.length < 2 || !t ? n === "roofs" ? [...e].reverse() : e : T(e[0], t) <= T(e[e.length - 1], t) == (n === "grid") ? e : [...e].reverse());
}
function Pe(e, t) {
	let n = [], r = t * 260 % 260;
	for (let t of e) {
		let e = 0, i = r;
		for (let r = 1; r < t.length; r++) {
			let a = t[r - 1], o = t[r], s = T(a, o);
			for (; s > 0 && i <= e + s;) {
				let t = (i - e) / s;
				n.push([a[0] + (o[0] - a[0]) * t, a[1] + (o[1] - a[1]) * t]), i += 260;
			}
			e += s;
		}
	}
	return n;
}
var Fe = (e) => Math.max(1, Math.round(e / 75)), Ie = 1.8, Le = 6371008.8;
function E(e, t) {
	let n = Math.PI / 180, r = (t[1] - e[1]) * n, i = (t[0] - e[0]) * n, a = Math.sin(r / 2) ** 2 + Math.cos(e[1] * n) * Math.cos(t[1] * n) * Math.sin(i / 2) ** 2;
	return 2 * Le * Math.asin(Math.min(1, Math.sqrt(a)));
}
var D = (e) => Math.max(0, Math.min(1, e)), Re = {
	en: (e) => `Riddle ${e}`,
	ro: (e) => `Ghicitoarea ${e}`
};
function ze(e, t, n, r = !1) {
	let i = 0;
	for (let a of e.steps) {
		let o = a === e.steps[e.steps.length - 1];
		if (t < i + a.duration || o) {
			let e = a.fx ?? {}, o = Math.max(0, t - i), s = Math.max(.001, a.duration);
			if (e.quizHook) return {
				kind: "hook",
				round: 0,
				of: e.quizHook.of,
				found: 0,
				revealed: 0,
				enter: r ? 1 : D(o / .4),
				grow: 0,
				progress: 0
			};
			let c = e.quiz;
			if (c) {
				let t = (c.reveal ?? .55) * s, i = o < t ? 0 : r ? 1 : D((o - t) / .25), a = c.walk ? c.walk.m : c.next ? E(c.at, c.next) : null, l = c.round - 1 + +(o >= t), u = (e.quizMap?.names)?.map((e, t) => ({
					label: t < l ? e[n] : Re[n](t + 1),
					state: t < l ? "done" : t === c.round - 1 ? "active" : "todo"
				})), d = o >= t ? c.nearby?.map((e) => ({
					kind: e.kind,
					label: e.label[n],
					name: e.name,
					min: e.min,
					m: e.m
				})) : void 0;
				return {
					kind: "round",
					round: c.round,
					of: c.of,
					found: c.round - 1 + +(o >= t),
					options: c.options[n],
					answer: c.answer,
					revealed: i,
					enter: r ? 1 : D(o / .35),
					nextKm: a === null ? null : a / 1e3,
					walkMin: a === null ? null : Fe(a),
					grow: 0,
					stop: o >= t && c.name ? {
						name: c.name[n],
						text: c.text?.[n] ?? "",
						scene: c.inside?.scene,
						kicker: c.inside?.kicker[n]
					} : null,
					leg: c.next && o >= t ? {
						from: c.at,
						to: c.next,
						k: r ? 1 : D((o - t) / Ie),
						line: c.walk?.line
					} : null,
					routed: !!c.walk,
					progress: D((c.round - 1 + D(o / s)) / c.of),
					list: u,
					nearby: d
				};
			}
			let l = e.quizResults;
			if (l) {
				let e = l.stops.map((e, t) => t === 0 ? 0 : (l.legsM?.[t - 1] ?? E(l.stops[t - 1].at, e.at)) / 1e3), t = r ? 1 : D((o - .3) / 1.6), i = r || o < 2 ? null : Math.min(l.stops.length - 1, Math.floor((o - 2) / Math.max(.5, s - 2.4) * l.stops.length));
				return {
					kind: "results",
					round: l.stops.length,
					of: l.stops.length,
					found: l.stops.length,
					revealed: 1,
					enter: 1,
					results: l.stops.map((t, r) => ({
						name: t.name[n],
						km: e[r]
					})),
					resultsTitle: l.title[n],
					totalKm: e.reduce((e, t) => e + t, 0),
					grow: t,
					progress: 1,
					routed: !!l.legsM,
					hi: i,
					stops: l.stops.map((e) => e.at)
				};
			}
			return null;
		}
		i += a.duration;
	}
	return null;
}
var Be = (e, t) => `${e.toFixed(1).replace(".", t === "ro" ? "," : ".")} km`, O = null, Ve = null;
function He(e) {
	(e !== null || O !== null) && (O = e, Ve?.(e));
}
function Ue(e) {
	Ve = e, e && e(O);
}
function We(e, t, n, r) {
	let i = D(n);
	if (!r || r.length < 2) return [e, [e[0] + (t[0] - e[0]) * i, e[1] + (t[1] - e[1]) * i]];
	let a = r.slice(1).map((e, t) => E(r[t], e)), o = a.reduce((e, t) => e + t, 0) * i, s = [r[0]], c = 0;
	for (let e = 0; e < a.length; e++) {
		if (c + a[e] >= o) {
			let t = a[e] > 0 ? (o - c) / a[e] : 0;
			return s.push([r[e][0] + (r[e + 1][0] - r[e][0]) * t, r[e][1] + (r[e + 1][1] - r[e][1]) * t]), s;
		}
		c += a[e], s.push(r[e + 1]);
	}
	return s;
}
function Ge(e) {
	let t;
	if (e.by === "distance" && e.from && e.radius > 0) t = [
		"/",
		["distance", {
			type: "Point",
			coordinates: e.from
		}],
		e.radius
	];
	else if (e.by === "value" && e.prop && typeof e.min == "number" && typeof e.max == "number" && e.max > e.min) t = [
		"/",
		[
			"-",
			[
				"to-number",
				["get", e.prop],
				e.min
			],
			e.min
		],
		e.max - e.min
	];
	else return null;
	let n = [
		"max",
		0,
		[
			"min",
			1,
			t
		]
	];
	return e.invert ? [
		"-",
		1,
		n
	] : n;
}
function Ke(e, t, r = {}, i = !1) {
	if (i) return 1;
	let a = Ge(e);
	if (!a) return null;
	let o = n(t, r);
	return o.every(([, e]) => e === o[0][1]) ? o[0][1] : [
		"interpolate",
		["linear"],
		a,
		...o.flat()
	];
}
function qe(t, n, r = !1) {
	let { i, start: a } = v(t, n), o = e(t.steps[i]?.fx);
	return o ? {
		step: i,
		age: n - a - ee(t, i),
		reduced: r,
		kit: o
	} : null;
}
function Je(e, t, n = !1) {
	let r = qe(e, t, n), i = r?.kit.field;
	if (!r || !i?.enabled || !i.layer) return null;
	let a = Ke(i, r.age, {
		delay: i.delay,
		spread: i.spread,
		seconds: i.seconds,
		ease: i.overshoot > 0 ? "settle" : i.ease,
		settle: { overshoot: i.overshoot }
	}, n);
	return a === null || a === 1 ? null : {
		layer: i.layer,
		property: i.property,
		progress: a
	};
}
var Ye = null, Xe = "null", Ze = null;
function Qe(e) {
	let t = JSON.stringify(e);
	t !== Xe && (Ye = e, Xe = t, Ze?.(e));
}
function $e(e) {
	Ze = e, e && e(Ye);
}
var et = [
	"winter",
	"spring",
	"summer",
	"autumn"
], tt = [
	"ground",
	"grass",
	"wood",
	"lake",
	"river",
	"path",
	"minor",
	"major",
	"casing",
	"building",
	"extrusion"
], nt = 2.5, rt = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, it = (e) => {
	let t = e.fx?.weatherDance?.season;
	return typeof t == "string" && et.includes(t) ? t : null;
};
function at(e, t) {
	let n = 0, r = null;
	for (let i = 0; i < e.steps.length; i++) {
		let a = e.steps[i], o = it(a);
		if (t < n + a.duration || i === e.steps.length - 1) {
			if (!o) return null;
			let e = r ?? o;
			if (e === o) return {
				from: e,
				to: o,
				u: 1
			};
			let i = a.fx.weatherDance?.blend, s = Math.min(.8 * a.duration, typeof i == "number" && i >= 0 ? i : nt);
			return {
				from: e,
				to: o,
				u: s <= 0 ? 1 : Math.min(1, Math.max(0, (t - n) / s))
			};
		}
		o && (r = o), n += a.duration;
	}
	return null;
}
function ot(e, t, n, r) {
	let i = e[t] ?? {}, a = e[n] ?? {}, o = rt(r), s = {};
	for (let e of tt) {
		let t = i[e] ?? a[e], n = a[e] ?? i[e];
		t && n && (s[e] = o <= 0 ? t.toLowerCase() : o >= 1 ? n.toLowerCase() : ie(t, n, o));
	}
	return s;
}
var k = null, st = null, ct = (e, t) => e === t || !!e && !!t && e.from === t.from && e.to === t.to && e.u === t.u;
function lt(e) {
	ct(e, k) || (k = e, st?.(e));
}
function ut(e) {
	st = e, e && e(k);
}
var dt = "#b23c0a", ft = "#2a1408", pt = "#e9a23b", mt = "#5a2147", ht = "#55707b", gt = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, A = (e, t, n, r) => {
	if (!e) return 0;
	if (e === !0) return 1;
	let [i, a] = [e[0] * n, e[1] * n];
	return r ? +(t >= i) : gt((t - i) / Math.max(.01, a - i));
}, j = /* @__PURE__ */ new Map(), M = (e) => j.get(e) ?? null;
function N(e, t) {
	t ? j.set(e, t) : j.delete(e);
}
function _t(e, t) {
	for (let n of e.steps) {
		let e = n.fx?.askMap?.question?.[t];
		if (e) return e;
	}
	return null;
}
async function vt(e, t, n, r) {
	let i = _t(e, n);
	if (!i) return { ok: !0 };
	let a = await re(e.place, i, t, r);
	if (!a.ok) return N(n, null), {
		ok: !1,
		error: `no recorded answer for "${i}" (${a.error})`
	};
	let o = t?.["school-walk"]?.stats;
	return !o || a.value.countCircle !== o.n_circle || a.value.countWalk !== o.n_walk ? (N(n, null), {
		ok: !1,
		error: `the recorded answer (${a.value.countCircle} / ${a.value.countWalk}) is not the manifest's (${String(o?.n_circle)} / ${String(o?.n_walk)})`
	}) : (N(n, a.value), { ok: !0 });
}
var yt = { "cluj-napoca": "Piața Mihai Viteazu" };
function bt(e, t, n, r = !1) {
	let i = 0;
	for (let a of e.steps) {
		let o = a === e.steps[e.steps.length - 1];
		if (t < i + a.duration || o) {
			let o = a.fx?.askMap;
			if (!o?.enabled) return null;
			let s = Math.max(0, t - i);
			return xt(o, s, o.base ? a.duration / o.base : 1, n, r, yt[e.place] ?? "", i + s);
		}
		i += a.duration;
	}
	return null;
}
function xt(e, t, n, r, i, a, o = t) {
	let s = e.question?.[r] ?? "", c = null;
	if (e.question && e.field !== !1) {
		let a = [...s].length, l = e.type && !i ? Math.min(1, Math.max(0, (t - e.type[0] * n) / Math.max(.01, (e.type[1] - e.type[0]) * n))) : e.type ? +(t >= e.type[0] * n) : 1, u = Math.floor(l * a), d = e.type && l > 0 && l < 1 || i || o < 1 ? !0 : Math.floor(t * 2) % 2 == 0, f = M(r)?.parsed?.fragments ?? [], p = e.hl ? f.find((t) => t.role === e.hl.role) ?? null : null;
		c = {
			text: s,
			shown: u,
			caret: d,
			hl: p,
			hlAlpha: p ? A([e.hl.at ?? 0, (e.hl.at ?? 0) + .3], t, n, i) : 0,
			pulse: e.pulse !== void 0 && !i ? Math.max(0, 1 - Math.abs(t - e.pulse * n) / .35) : 0
		};
	}
	let l = A(e.walk, t, n, i), u = A(e.count, t, n, i), d = e.count === !0 ? 1 : i ? u : Math.floor(u * 3 + 1e-9) / 3, f = A(e.counter, t, n, i), p = A(e.bars, t, n, i);
	return {
		field: c,
		map: {
			origin: A(e.origin, t, n, i),
			schools: A(e.schools, t, n, i),
			circle: i ? +!!e.circle : A(e.circle, t, n, !1),
			circleAlpha: A(e.circle, t, n, i),
			lit: d,
			walk: l,
			lang: r
		},
		counter: f > 0 && M(r) ? {
			alpha: f,
			lit: d,
			walk: l
		} : null,
		bars: p > 0 ? {
			alpha: p,
			grow: i ? 1 : p
		} : null,
		toggle: e.toggle === void 0 ? null : {
			alpha: A([0, .3], t, n, i),
			on: +(t >= e.toggle * n)
		}
	};
}
var St = (e, t, n) => e.walk >= 1 ? n : Math.round(e.lit * t);
function Ct(e, t, n = 1, r = 128) {
	let i = Math.max(.5, t * n), a = 111320 * Math.cos(e[1] * Math.PI / 180), o = [];
	for (let t = 0; t <= r; t++) {
		let n = t / r * 2 * Math.PI;
		o.push([e[0] + i * Math.cos(n) / a, e[1] + i * Math.sin(n) / 111320]);
	}
	return o;
}
function wt(e, t, n = 128) {
	let r = 111320 * Math.cos(t[1] * Math.PI / 180), i = e.map(([e, n]) => [(e - t[0]) * r, (n - t[1]) * 111320]), a = [];
	for (let e = 0; e <= n; e++) {
		let t = e / n * 2 * Math.PI, r = Math.cos(t), o = Math.sin(t), s = 0;
		for (let e = 0; e < i.length - 1; e++) {
			let [t, n] = i[e], [a, c] = i[e + 1], l = a - t, u = c - n, d = r * u - o * l;
			if (Math.abs(d) < 1e-9) continue;
			let f = (t * u - n * l) / d, p = (t * o - n * r) / d;
			f > 0 && p >= 0 && p <= 1 && (s = Math.max(s, f));
		}
		a.push(s);
	}
	return a;
}
var P = null, Tt = null, F = (e) => Math.round(e * 64) / 64;
function Et(e) {
	let t = e && {
		...e,
		field: null,
		counter: null,
		bars: null,
		toggle: null,
		map: {
			...e.map,
			origin: F(e.map.origin),
			schools: F(e.map.schools),
			circle: F(e.map.circle),
			circleAlpha: F(e.map.circleAlpha),
			lit: F(e.map.lit),
			walk: F(e.map.walk)
		}
	};
	JSON.stringify(t) !== JSON.stringify(P) && (P = t, Tt?.(t));
}
function Dt(e) {
	Tt = e, e && e(P);
}
var I = .35, Ot = .4, kt = ["cluj-napoca", "floresti"], L = (e, t) => Object.fromEntries(t.map((t) => [t, e && e !== t ? I : 1])), At = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, jt = (e, t) => e.share[t] ?? e.rest;
function Mt(e, t, n = !1) {
	let r = 0;
	for (let i of e.steps) if (i.clip !== !1) {
		if (t < r + i.duration || i === e.steps[e.steps.length - 1]) {
			let e = i.uatFocus;
			if (!e?.length) return null;
			let a = [.../* @__PURE__ */ new Set([...kt, ...e.map((e) => e.uat).filter((e) => !!e)])], o = t - r, s = [...e].sort((e, t) => e.at - t.at), c = -1;
			if (s.forEach((e, t) => {
				o >= e.at && (c = t);
			}), c < 0) return {
				share: L(null, a),
				focus: null,
				rest: 1
			};
			let l = L(s[c].uat, a), u = L(c > 0 ? s[c - 1].uat : null, a), d = n ? 1 : At((o - s[c].at) / Ot), f = s[c].uat ? I : 1, p = c > 0 && s[c - 1].uat ? I : 1;
			return {
				share: Object.fromEntries(a.map((e) => [e, u[e] + (l[e] - u[e]) * d])),
				focus: s[c].uat,
				rest: p + (f - p) * d
			};
		}
		r += i.duration;
	}
	return null;
}
var R = null, Nt = null;
function Pt(e) {
	JSON.stringify(e) !== JSON.stringify(R) && (R = e, Nt?.(e));
}
function Ft(e) {
	Nt = e, e && e(R);
}
function It(e, t) {
	let n = 0;
	for (let r of e.steps) if (r.clip !== !1) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) {
			let e = r.fx?.baseLabels?.opacity;
			return typeof e == "number" ? Math.min(1, Math.max(0, e)) : null;
		}
		n += r.duration;
	}
	return null;
}
var z = null, Lt = null;
function Rt(e) {
	e !== z && (z = e, Lt?.(e));
}
function zt(e) {
	Lt = e, e && e(z);
}
function Bt(e, t) {
	let n = 0;
	for (let r of e.steps) if (r.clip !== !1) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) return r.fx?.baseLabels?.hide ?? [];
		n += r.duration;
	}
	return [];
}
var B = "", Vt = null;
function Ht(e) {
	let t = e.join("|");
	t !== B && (B = t, Vt?.(e));
}
function Ut(e) {
	Vt = e, e && e(B ? B.split("|") : []);
}
function Wt(e, t, n = !1) {
	let r = 0;
	for (let i of e.steps) if (i.clip !== !1) {
		if (t < r + i.duration || i === e.steps[e.steps.length - 1]) {
			let e = i.fx?.outlineIn;
			if (!e) return null;
			let a = t - r - e.at, o = n ? 0 : Math.max(0, e.in ?? .6);
			return a <= 0 ? 0 : o === 0 ? 1 : Math.min(1, a / o);
		}
		r += i.duration;
	}
	return null;
}
var V = null, Gt = null;
function Kt(e) {
	e !== V && (V = e, Gt?.(e));
}
function qt(e) {
	Gt = e, e && e(V);
}
var Jt = .8;
function Yt(e, t, n = !1) {
	let r = 0;
	for (let i of e.steps) if (i.clip !== !1) {
		if (t < r + i.duration || i === e.steps[e.steps.length - 1]) {
			let e = i.fx?.emptyCircles;
			if (!e) return null;
			let a = e.at ?? 0, o = typeof e.over == "number" && e.over > 0 ? e.over : Jt;
			return t - r < a ? 1 : n ? 0 : Math.max(0, Math.min(1, 1 - (t - r - a) / o));
		}
		r += i.duration;
	}
	return null;
}
var H = null, Xt = null;
function Zt(e) {
	e !== H && (H = e, Xt?.(e));
}
function Qt(e) {
	Xt = e, e && e(H);
}
function $t(e, t, n = !1) {
	let r = 0;
	for (let i of e.steps) if (i.clip !== !1) {
		if (t < r + i.duration || i === e.steps[e.steps.length - 1]) {
			let e = i.fx?.revealCities;
			if (!e) return null;
			if (n) return 1;
			let a = e.at ?? 1.6, o = e.over && e.over > 0 ? e.over : .8;
			return Math.max(0, Math.min(1, (t - r - a) / o));
		}
		r += i.duration;
	}
	return null;
}
function en(e, t) {
	let n = 0;
	for (let r of e.steps) if (r.clip !== !1) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) {
			let e = r.fx?.circleScale;
			return typeof e == "number" && e > 0 ? e : null;
		}
		n += r.duration;
	}
	return null;
}
function tn(e, t, n = !1) {
	let r = Yt(e, t, n);
	return r === null ? null : 1 - r;
}
function nn(e, t) {
	let n = 0;
	for (let r of e.steps) if (r.clip !== !1) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) return !!r.fx?.cityLabels;
		n += r.duration;
	}
	return !1;
}
var U = !1, rn = null;
function an(e) {
	e !== U && (U = e, rn?.(e));
}
function on(e) {
	rn = e, e && e(U);
}
var W = null, sn = null;
function cn(e) {
	e !== W && (W = e, sn?.(e));
}
function ln(e) {
	sn = e, e && e(W);
}
var G = null, un = null;
function dn(e) {
	e !== G && (G = e, un?.(e));
}
function fn(e) {
	un = e, e && e(G);
}
var K = null, pn = null;
function mn(e) {
	e !== K && (K = e, pn?.(e));
}
function hn(e) {
	pn = e, e && e(K);
}
var gn = .8, _n = 1.3, vn = .95, yn = .25, bn = .18, xn = .4, Sn = .6, Cn = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, wn = (e, t) => 1 - .4 * Cn((e - t.start[0]) / .3) * (1 - Cn((e - t.land[t.land.length - 1]) / .3)), Tn = (e, t) => e?.[t]?.stats;
function En(e, t) {
	let [n, r] = t.dots.split("."), i = Tn(e, n)?.[r];
	if (!Array.isArray(i)) return [];
	let a = t.uat ?? 0;
	return i.filter((e) => e[3] === a && [
		e[0],
		e[1],
		e[2]
	].every(Number.isFinite)).map((e) => ({
		year: e[0],
		lng: e[1],
		lat: e[2]
	}));
}
function Dn(e, t) {
	let n = Math.min(...e.map((e) => e.year)), r = Math.max(...e.map((e) => e.year)), i = Array.from({ length: r - n + 1 }, (e, t) => n + t), a = /* @__PURE__ */ new Map();
	for (let t of e) a.set(t.year, (a.get(t.year) ?? 0) + 1);
	let o = Math.max(1, ...a.values()), s = t.w / i.length, c = 1, l = s * .9;
	for (c = 1; c < 40 && (l = s * .9 / c, !(Math.ceil(o / c) * l <= t.h)); c++);
	return {
		years: i,
		box: t,
		colW: s,
		across: c,
		pitch: l,
		r: l * .46
	};
}
function On(e, t) {
	let n = /* @__PURE__ */ new Map(), r = t.years[0];
	return e.map((e) => {
		let i = n.get(e.year) ?? 0;
		n.set(e.year, i + 1);
		let a = e.year - r, o = Math.floor(i / t.across), s = i % t.across;
		return [t.box.x + a * t.colW + t.colW * .05 + (s + .5) * t.pitch, t.box.y + t.box.h - (o + .5) * t.pitch];
	});
}
function kn(e, t) {
	let n = Math.min(...e.map((e) => e.year)), r = Math.max(...e.map((e) => e.year)), i = e.length, a = /* @__PURE__ */ new Map();
	for (let t of e) a.set(t.year, (a.get(t.year) ?? 0) + 1);
	let o = /* @__PURE__ */ new Map(), s = 1 / t, c = e.map((e) => {
		let t = o.get(e.year) ?? 0;
		return o.set(e.year, t + 1), Math.max(.3, (e.year - n) * s) - s + s * ((t + 1) / a.get(e.year));
	}), l = (r - n) * s, u = l + gn, d = e.map((e, t) => u + (i > 1 ? vn * (t / (i - 1)) : 0));
	return {
		settle: c,
		start: d,
		land: d.map((e) => e + _n),
		runEnd: l,
		end: u + vn + _n
	};
}
var An = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};
function jn(e, t, n, r, i) {
	if (e < t.settle - .25) return null;
	if (e < t.settle) {
		let r = An((e - (t.settle - yn)) / yn);
		return {
			x: n[0],
			y: n[1] - (1 - r) * i * 6,
			r: i,
			alpha: r,
			flying: !1
		};
	}
	if (e < t.start) return {
		x: n[0],
		y: n[1],
		r: i,
		alpha: 1,
		flying: !1
	};
	let a = r ?? n;
	if (e < t.land) {
		let r = An((e - t.start) / (t.land - t.start)), o = Math.hypot(a[0] - n[0], a[1] - n[1]), s = [(n[0] + a[0]) / 2, Math.min(n[1], a[1]) - o * .22], c = (1 - r) * (1 - r), l = 2 * (1 - r) * r, u = r * r;
		return {
			x: c * n[0] + l * s[0] + u * a[0],
			y: c * n[1] + l * s[1] + u * a[1],
			r: i * (1 + .5 * Math.sin(Math.PI * r)),
			alpha: 1,
			flying: !0
		};
	}
	let o = 1 - (e - t.land) / bn;
	return o > 0 ? {
		x: a[0],
		y: a[1],
		r: i,
		alpha: o,
		flying: !1
	} : null;
}
function Mn(e, t) {
	let n = 0;
	for (let r of e.steps) if (r.clip !== !1) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) {
			let e = r.unitDots;
			return e ? {
				spec: e,
				u: t - n,
				yearsPerSecond: r.fx?.reveal?.yearsPerSecond ?? 8
			} : null;
		}
		n += r.duration;
	}
	return null;
}
function Nn(e, t) {
	let n = 0, r = e.steps.filter((e) => e.clip !== !1);
	for (let e = 0; e < r.length; e++) {
		if (t < n + r[e].duration) return !!r[e + 1]?.unitDots;
		n += r[e].duration;
	}
	return !1;
}
function Pn(e, t, n, r = !1) {
	let i = Mn(e, t);
	if (!i) return Nn(e, t) ? 0 : null;
	let a = En(n, i.spec);
	if (!a.length) return null;
	if (r) return a.length;
	let { land: o } = kn(a, i.yearsPerSecond), s = 0;
	for (let e of o) i.u >= e && s++;
	return s;
}
var q = null, Fn = null;
function In(e) {
	e !== q && (q = e, Fn?.(e));
}
function Ln(e) {
	Fn = e, e && e(q);
}
function Rn(e, t, n) {
	let r = (e) => !!e.fx?.[t]?.enabled, i = 0, a = null;
	for (let t = 0; t < e.steps.length; t++) {
		let o = e.steps[t];
		if (a = r(o) ? a ?? i : null, n < i + o.duration || t === e.steps.length - 1) return a === null ? null : Math.max(0, n - a);
		i += o.duration;
	}
	return null;
}
var zn = (e) => {
	let t = e.hazards?.events?.[0];
	return t ? `data/${e.id}/hazard-${t}.json` : null;
}, J = (e) => Math.max(0, Math.min(1, e)), Bn = 1.6, Vn = .6, Y = 1.1, Hn = .72, Un = 1.3, Wn = .6, Gn = 1.5, Kn = 1.01, qn = 1.6, X = (e) => {
	for (let t of e.steps) {
		let e = t.fx?.walkTour?.tour;
		if (e) return e;
	}
	return null;
};
function Jn(e, t, n, r = !1) {
	let i = X(e);
	if (!i) return null;
	let a = 0;
	for (let o of e.steps) {
		let s = o === e.steps[e.steps.length - 1];
		if (t < a + o.duration || s) {
			let e = o.fx?.walkTour;
			if (!e) return null;
			let s = Math.max(0, t - a), c = Math.max(.001, o.duration), l = i.stops.length, u = {
				title: i.title[n],
				of: l,
				totalM: i.legs.reduce((e, t) => e + t.m, 0),
				totalMin: i.legs.reduce((e, t) => e + t.min, 0),
				enter01: r || a === 0 ? 1 : J(s / .35),
				qr: i.qr,
				enter: !1,
				answered: !0
			};
			if (e.screen === "start" || e.screen === "permission") return {
				...u,
				screen: e.screen,
				visited: 0,
				stop: null
			};
			if (e.screen === "done") return {
				...u,
				screen: "done",
				visited: l,
				stop: null,
				next: null,
				doneU: r ? 99 : s
			};
			if (e.screen === "leg" && e.leg !== void 0) {
				let t = i.legs[e.leg], a = r ? 1 : J(s / c), o = e.leg + 1, l = i.stops[e.leg].quiz;
				return {
					...u,
					screen: "leg",
					visited: e.leg + 1,
					stop: e.leg,
					previous: !0,
					stopName: i.stops[e.leg].name[n],
					stopText: i.stops[e.leg].text[n],
					...l && a < .35 ? {
						quiz: {
							options: l.options[n],
							answer: l.answer,
							revealed: 1
						},
						quizFade: r ? 1 : J((.35 - a) / .12)
					} : {},
					enter01: 1,
					leg: {
						i: e.leg,
						k: a,
						line: t.line
					},
					next: {
						i: o,
						name: i.stops[o].name[n],
						m: Math.round(t.m * (1 - a)),
						min: Math.max(1, Math.round(t.m * (1 - a) / 75))
					}
				};
			}
			let d = e.stop ?? 0, f = i.legs[d], p = i.stops[d].quiz, m = d === 0 ? Vn : Bn, h = m + Hn * Y, g = p ? r ? 0 : h + Un : 0, _ = p ? Kn * c : 0, v = !!p && (r || s >= h) && s < _, y = !p || s >= g, ee = !p || s < g ? 0 : r ? 1 : J((s - g) / .25), b = g + Wn;
			return {
				...u,
				screen: "stop",
				visited: d + 1,
				stop: d,
				enter: !!e.enter && y,
				stopAt: o.fx?.askMarker?.at ?? i.stops[d].at,
				pick: r || !p ? null : s < m ? 0 : J((s - m) / Y),
				...v ? { quiz: {
					options: p.options[n],
					answer: p.answer,
					revealed: ee
				} } : {},
				...y ? {
					stopName: i.stops[d].name[n],
					stopText: i.stops[d].text[n]
				} : {},
				enter01: v ? r ? 1 : J((s - h) / .3) : u.enter01,
				answered: y,
				next: f ? !y && d > 0 ? {
					i: d,
					name: i.stops[d].name[n],
					m: 0,
					min: 0
				} : f ? {
					i: d + 1,
					name: i.stops[d + 1].name[n],
					m: f.m,
					min: f.min
				} : null : null,
				nextPick: f && y && !r && s > c - 1.5 ? J((s - (c - Gn)) / Gn) : null,
				prevStop: !f && d > 0 ? {
					i: d - 1,
					name: i.stops[d - 1].name[n]
				} : null,
				last: !f,
				clickAt: e.enter && y ? J((s - b) / Math.max(.001, c - b)) : null
			};
		}
		a += o.duration;
	}
	return null;
}
function Yn(e, t, n, r = !1) {
	let i = Jn(e, t, n, r), a = X(e);
	if (!i || !a || i.screen === "start" || i.screen === "permission") return null;
	let o = Zn(a), s = (e) => a.legs.slice(0, e).reduce((e, t) => e + t.m, 0), c = i.leg ? s(i.leg.i) + i.leg.k * a.legs[i.leg.i].m : i.stop === null ? s(a.legs.length) : s(i.stop), l = i.leg ? i.leg.i + 1 : i.stop, u = l == null ? null : {
		at: a.stops[l].at,
		m: a.stops[l].ringM ?? 40,
		phase: r ? 0 : t % qn / qn
	}, d = i.leg ? i.leg.i + 1 : i.screen === "stop" ? i.stop : null;
	d != null && a.stops[d]?.maquette && (i.leg || i.screen === "stop" && 1 - (i.quiz?.revealed ?? +!!i.answered));
	let f = n === "ro" ? {
		arrived: (e) => `OPRIREA ${e} - AI AJUNS`,
		prev: (e) => `OPRIREA ${e} - OPRIREA PRECEDENTĂ`,
		which: "Ce loc este acesta?",
		next: "Mergi la următoarea oprire"
	} : {
		arrived: (e) => `STOP ${e} - YOU HAVE ARRIVED`,
		prev: (e) => `STOP ${e} - PREVIOUS STOP`,
		which: "Which place is this?",
		next: "Go to next stop"
	};
	return i.quiz && i.stop !== null && (i.stopAt ?? a.stops[i.stop].at, i.previous ? f.prev(i.stop + 1) : f.arrived(i.stop + 1), f.which, i.quiz.options, i.quiz.answer, i.quiz.revealed, { ...i.answered && i.stopName ? {
		name: i.stopName,
		text: i.stopText
	} : {} }, { ...i.screen === "stop" && i.answered && !i.last ? {
		next: f.next,
		press: (i.nextPick ?? 0) > .72 && (i.nextPick ?? 0) < .86
	} : {} }, i.enter01 * (i.quizFade ?? 1), .7 + .3 * (1 - (1 - Math.min(1, i.enter01 / .7)) ** 3)), {
		kind: "round",
		round: 0,
		of: i.of,
		found: i.visited,
		revealed: 1,
		enter: 1,
		grow: 0,
		progress: 0,
		route: o,
		walkedM: c,
		ring: u,
		walking: !!i.leg && i.leg.k < 1
	};
}
var Xn = /* @__PURE__ */ new WeakMap();
function Zn(e) {
	let t = Xn.get(e);
	return t || (t = _(e.legs.map((e) => e.line)), Xn.set(e, t)), t;
}
var Qn = [
	"regat",
	"basarabia",
	"bucovina",
	"transilvania"
], $n = [
	"regat|basarabia",
	"regat|bucovina",
	"regat|transilvania",
	"bucovina|transilvania",
	"basarabia|bucovina"
], er = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function Z(e, t, n) {
	if (e === void 0) return n;
	if (typeof e == "number") return e;
	if (Array.isArray(e)) return e.reduce((e, n) => Z(n, t, e), n);
	let r = e.from ?? n, i = e.at ?? 0, a = e.dur ?? 0;
	return a > 0 ? r + (e.to - r) * er((t - i) / a) : t >= i ? e.to : r;
}
function tr(e, t) {
	let n = {};
	for (let r of e) n[typeof r == "string" ? r : r.id] = typeof r == "string" ? 1 : er((t - r.at) / .4);
	return n;
}
function nr(e, t) {
	let n = {}, r = {};
	for (let r of Qn) n[r] = Z(e.tint?.[r], t, 0);
	for (let n of $n) r[n] = Z(e.lines?.[n], t, 1);
	let i = {};
	for (let n of Qn) i[n] = Z(e.outline?.[n], t, 0);
	return {
		outline: i,
		delegates: Z(e.delegates, t, 0),
		seats: Z(e.seats, t, 0),
		tint: n,
		lines: r,
		edges: Z(e.edges, t, 1),
		cities: Z(e.cities, t, 0),
		cityIds: e.cityIds ?? [],
		labels: tr(e.labels ?? [], t),
		pulse: Z(e.pulse, t, 0),
		envelope: Z(e.envelope, t, 0),
		fade: Z(e.fade, t, 1),
		today: Z(e.today, t, 0),
		era: Z(e.era, t, 0),
		route: Z(e.route, t, 0),
		portal: Z(e.portal, t, 0)
	};
}
function rr(e, t) {
	let n = 0;
	for (let r of e.steps) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) {
			let e = r.fx?.unire;
			return e && e.enabled !== !1 ? nr(e, Math.max(0, t - n)) : null;
		}
		n += r.duration;
	}
	return null;
}
var ir = null, ar = null;
function or(e) {
	e !== ir && (ir = e, ar?.(e));
}
var Q = [
	[23.56648, 46.06828],
	[23.82, 45.97],
	[24.15192, 45.79739],
	[24.26, 45.69],
	[24.3, 45.62],
	[24.29, 45.43],
	[24.33, 45.25],
	[24.37, 45.1],
	[24.58, 44.97],
	[24.87, 44.86],
	[25.3, 44.73],
	[25.72, 44.56],
	[26.10268, 44.43614]
];
function sr() {
	let e = [], t = Q.length, n = (e) => Q[Math.min(t - 1, Math.max(0, e))];
	for (let r = 0; r < t - 1; r++) {
		let [i, a, o, s] = [
			n(r - 1),
			n(r),
			n(r + 1),
			n(r + 2)
		];
		for (let n = 0; n < 8; n++) {
			let c = n / 8, l = c * c, u = l * c, d = (e, t, n, r) => .5 * (2 * t + (-e + n) * c + (2 * e - 5 * t + 4 * n - r) * l + (-e + 3 * t - 3 * n + r) * u), f = d(i[0], a[0], o[0], s[0]), p = d(i[1], a[1], o[1], s[1]), m = (r + c) / (t - 1), h = (.05 * Math.sin(m * Math.PI * 5.2 + .7) + .022 * Math.sin(m * Math.PI * 11.3)) * Math.sin(m * Math.PI);
			e.push([Math.round((f + h * .8) * 1e5) / 1e5, Math.round((p + h * .6) * 1e5) / 1e5]);
		}
	}
	return e.push([Q[t - 1][0], Q[t - 1][1]]), e;
}
var $ = sr();
function cr(e) {
	if (e >= 1) return [$[$.length - 1][0], $[$.length - 1][1]];
	let t = $.slice(1).map((e, t) => Math.hypot((e[0] - $[t][0]) * Math.cos(46 * Math.PI / 180), e[1] - $[t][1])), n = t.reduce((e, t) => e + t, 0), r = Math.min(1, Math.max(0, e)) * n;
	for (let e = 0; e < t.length; e++) {
		if (r <= t[e] || e === t.length - 1) {
			let n = Math.min(1, r / t[e]);
			return [$[e][0] + ($[e + 1][0] - $[e][0]) * n, $[e][1] + ($[e + 1][1] - $[e][1]) * n];
		}
		r -= t[e];
	}
	return [$[0][0], $[0][1]];
}
Array.from({ length: 49 }, (e, t) => ({
	t: t / 48,
	at: cr(t / 48),
	r: .9 + .22 * Math.sin(t * .9) + .1 * Math.sin(t * 2.3 + 1)
}));
function lr(e, t) {
	let n = {
		regat: !1,
		basarabia: !1,
		bucovina: !1,
		transilvania: !1,
		borders: !1,
		seats: !1,
		delegates: !1,
		alba: !1,
		route: !1,
		treaty: !1,
		today: !1
	};
	for (let r = 0; r <= t + 1e-9; r += .25) {
		let t = nr(e, r);
		t.tint.regat > .02 && (n.regat = !0), t.tint.basarabia > .02 && (n.basarabia = !0), t.tint.bucovina > .02 && (n.bucovina = !0), t.tint.transilvania > .02 && (n.transilvania = !0), Math.max(...Object.values(t.lines)) > .05 && (n.borders = !0), t.seats > .02 && (n.seats = !0), t.delegates > .02 && (n.delegates = !0), t.cityIds.includes("alba-iulia") && (n.alba = !0), t.route > .02 && (n.route = !0), t.today > .02 && t.today <= .5 && (n.treaty = !0), t.today > .5 && (n.today = !0);
	}
	return n;
}
function ur(e, t) {
	let { i: n, start: r } = v(e, t);
	return e.steps[n]?.fx?.hexBoard?.enabled ? Math.max(0, t - r) : null;
}
export { I as $, le as $t, $t as A, De as At, mn as B, ye as Bt, Ln as C, $e as Ct, kn as D, Ue as Dt, In as E, We as Et, fn as F, ke as Ft, Wt as G, me as Gt, cn as H, _e as Ht, ln as I, Ce as It, It as J, x as Jt, Kt as K, pe as Kt, on as L, be as Lt, tn as M, Ae as Mt, Qt as N, Ne as Nt, Mn as O, ze as Ot, hn as P, Pe as Pt, Rt as Q, oe as Qt, nn as R, xe as Rt, Pn as S, qe as St, wn as T, Be as Tt, an as U, ge as Ut, dn as V, ve as Vt, qt as W, he as Wt, zt as X, ae as Xt, Ut as Y, ce as Yt, Ht as Z, se as Zt, xn as _, ut as _t, rr as a, ft as at, jn as b, lt as bt, Vn as c, pt as ct, Zn as d, Ct as dt, Ft as et, X as f, St as ft, Rn as g, Et as gt, zn as h, wt as ht, or as i, dt as it, en as j, je as jt, Yt as k, He as kt, Y as l, M as lt, Yn as m, vt as mt, cr as n, jt as nt, Hn as o, ht as ot, Jn as p, Dt as pt, Bt as q, fe as qt, lr as r, Mt as rt, Bn as s, mt as st, ur as t, Pt as tt, Un as u, bt as ut, Sn as v, at as vt, Dn as w, Qe as wt, En as x, Je as xt, On as y, ot as yt, Zt as z, Se as zt };
