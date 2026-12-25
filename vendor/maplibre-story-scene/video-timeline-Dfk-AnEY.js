import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { _t as t, bt as n, gt as r, vt as i, xt as a, yt as o } from "./clip-overlay-CGffHXQi.js";
import { Bt as s, Gt as c, Ht as l, Kt as u, Ut as d, Vt as f, Wt as ee } from "./hex-board-at-uSlsfyIM.js";
import { a as p, c as m, d as h, s as g } from "./follow-DlhcwZEv.js";
import { o as _, s as v } from "./ease-jpKcqCFy.js";
import { t as te } from "./ease-DKFAM0fu.js";
import { A as y, B as ne, C as re, D as b, E as ie, F as ae, G as oe, H as se, I as ce, K as le, L as ue, M as de, N as fe, O as pe, P as me, R as x, S, T as C, U as w, V as T, W as E, _ as D, a as O, b as k, c as A, d as j, f as M, g as he, h as N, i as P, j as ge, k as F, l as _e, m as I, o as L, p as R, r as ve, s as z, t as ye, u as B, v as V, w as H, x as U, y as W, z as be } from "./tracks-Dd5xtspI.js";
import { t as G } from "./view-mode-mP97HPfC.js";
import { i as xe, l as Se, o as Ce, r as we } from "./cirrus-pose-CYAIlWkK.js";
function K(e, t) {
	let n = [];
	t.forEach((r, i) => {
		let a = e.steps[r];
		i > 0 && n.push(w(W(a)[3] - L(e.steps[t[i - 1]])[3])), a.hold?.bearing && n.push(a.hold.bearing);
	}), e.day > 0 && t.length && n.push(w(-L(e.steps[t[t.length - 1]])[3]));
	let r = 0, i = 0;
	for (let e of n) Math.abs(e) >= 1 && (i && Math.sign(e) !== i && r++, i = Math.sign(e));
	return r;
}
function q(e) {
	return e.steps.findIndex((e) => /\{[\w-]+\.count\}/.test(e.text.en));
}
var J = {
	"16x9": [1920, 1080],
	"4x5": [1080, 1350],
	"1x1": [1080, 1080],
	"9x16": [1080, 1920]
}, Y = {
	"16x9": [2560, 1440],
	"9x16": [1440, 2560]
}, X = (e, t = !1) => t && Y[e] ? Y[e] : J[e], Te = {
	x: {
		format: "16x9",
		seconds: 10
	},
	tiktok: {
		format: "9x16",
		seconds: 20
	},
	linkedin: {
		format: "4x5",
		seconds: 30
	},
	instagram: {
		format: "9x16",
		seconds: 30
	},
	youtube: {
		format: "16x9",
		seconds: 3600
	}
}, Ee = (e, t) => e === "9x16" && (t === void 0 || t === "tiktok"), De = 2, Oe = 4;
function ke(e, t) {
	let n = R(e);
	if (v(n) <= t) return n;
	let r = n.steps.length, i = new Set([
		0,
		q(n),
		r - 1
	].filter((e) => e >= 0)), a = j(n), o = (e) => e.map((t, r) => r === 0 ? Math.min(Oe, n.steps[t].duration) : Math.max(e[r - 1] === t - 1 ? G(n.steps[t]) : 0, A(n, e[r - 1], t, a)) + Math.max(De, N(n.steps[t], !1))), s = (e) => e.reduce((e, t) => e + t, 0), c = n.steps.map((e, t) => t), l = c.filter((e) => e > 0 && e < r - 1 && !i.has(e));
	if (s(o(c)) > t && l.length <= 12) {
		let e = null;
		for (let r = 0; r < 1 << l.length; r++) {
			let i = new Set(l.filter((e, t) => r & 1 << t)), a = c.filter((e) => !i.has(e)), u = s(o(a)), d = [
				u <= t ? 0 : u,
				K(n, a),
				-a.length,
				-[...i].reduce((e, t) => e + t, 0)
			], f = e ? d.findIndex((t, n) => t !== e.key[n]) : -1;
			(!e || f >= 0 && d[f] < e.key[f]) && (e = {
				kept: a,
				key: d
			});
		}
		c = e.kept;
	} else for (let e = r - 2; e >= 1 && s(o(c)) > t; e--) i.has(e) || (c = c.filter((t) => t !== e));
	let u = o(c), d = Math.max(0, t - s(u)), f = c.map((e, t) => Math.max(0, n.steps[e].duration - u[t])), ee = s(f) > 0 ? Math.min(1, d / s(f)) : 0, p = [];
	return c.forEach((e, t) => {
		let r = n.steps[e], i = t > 0 && c[t - 1] === e - 1, o = t === 0 ? null : O({
			...n,
			steps: p
		}, t - 1), s = V(n, e), l = o ? P(a, o, s, i ? r : {
			...r,
			arc: void 0
		}) : null, d = t > 0 ? k(p, t - 1, b({
			...n,
			steps: p
		}, t - 1)) : 0, m = o && !r.cut ? Math.max(i ? G(r) : 0, E(o, s) ? x : 0, Math.ceil(_e(I(o, s, r, l, !1, d)) * 10) / 10) : 0, h = r.flyMax !== void 0 && m > 0 ? Math.max(x, Math.min(m, r.flyMax)) : m, g = Math.round(Math.max(u[t] + f[t] * ee, t === 0 ? u[0] : h + Math.max(De, N(r, !1))) * 10) / 10, _ = {
			...r,
			duration: g,
			...o ? {
				fly: h,
				arc: l ? !0 : void 0,
				apex: l ?? void 0
			} : {}
		}, v = r.short?.filter((e) => e.only !== "full");
		if (v?.length && g < r.duration) {
			let e = g / r.duration;
			_.short = v.map((t) => ({
				...t,
				...t.at === void 0 ? {} : { at: Math.round(t.at * e * 10) / 10 },
				...t.to === void 0 ? {} : { to: Math.round(t.to * e * 10) / 10 }
			}));
		} else v && r.short && v.length !== r.short.length && (_.short = v);
		if (r.hold && !r.path?.length && !r.along && M(r)) {
			let e = D(r, t === 0 ? 0 : G(r), !1, !1), n = D(_, t === 0 ? 0 : h, !1, !1), i = e.to - e.from > 0 ? Math.min(1, Math.max(0, (n.to - n.from) / (e.to - e.from))) : 1;
			i < 1 && (_.hold = {
				...r.hold,
				zoom: r.hold.zoom === void 0 ? void 0 : r.hold.zoom * i,
				bearing: r.hold.bearing === void 0 ? void 0 : r.hold.bearing * i,
				pitch: r.hold.pitch === void 0 ? void 0 : r.hold.pitch * i
			});
		}
		for (let e = 0; e < 3 && _.hold; e++) {
			let e = B({
				...n,
				steps: [...p, _]
			}, t);
			if (e <= 1) break;
			if (_.along) {
				_.duration = Math.ceil((h + (_.duration - h) * e * 1.02) * 10) / 10;
				continue;
			}
			let r = _.hold, i = .98 / e;
			_.hold = {
				...r,
				zoom: r.zoom === void 0 ? void 0 : r.zoom * i,
				bearing: r.bearing === void 0 ? void 0 : r.bearing * i,
				pitch: r.pitch === void 0 ? void 0 : r.pitch * i
			};
		}
		r.path?.length && _.duration < (t === 0 ? 0 : h) + N(r) && (_.path = void 0), r.cardAfter && (_.cardAfter = Math.min(r.cardAfter, g * .25)), p.push(_);
	}), {
		...n,
		steps: p
	};
}
function Ae(e, t) {
	let n = e.cuts?.[t] ?? (t === "instagram" ? e.cuts?.tiktok : void 0);
	return n?.length ? Me(e, t, n) : ke(U(e, "cut"), Te[t].seconds);
}
function je(e) {
	let t = e.cuts?.pitch;
	return t?.length ? Me(e, "x", t) : null;
}
function Me(e, t, n) {
	let r = (e) => !!e && typeof e == "object" && !Array.isArray(e), i = n.filter((t) => e.steps[t.step] && (t.clip ?? e.steps[t.step].clip) !== !1).map(({ step: t, ...n }) => {
		let i = e.steps[t], a = n.fx ? Object.fromEntries([.../* @__PURE__ */ new Set([...Object.keys(i.fx ?? {}), ...Object.keys(n.fx)])].map((e) => {
			let t = i.fx?.[e], a = n.fx[e];
			return [e, r(t) && r(a) ? {
				...t,
				...a
			} : a === void 0 ? t : a];
		})) : i.fx;
		return {
			...i,
			...n,
			fx: a,
			cardAfter: void 0
		};
	}), a = e.cutClips?.[t] ?? (t === "instagram" ? e.cutClips?.linkedin : void 0), o = a ? {
		...e.clip,
		...a
	} : e.clip;
	return R({
		...e,
		steps: i,
		...o ? { clip: o } : {}
	}, !0);
}
var Ne = /* @__PURE__ */ new WeakMap();
function Pe(e, t, n, r) {
	let i = Ne.get(e);
	i || (i = /* @__PURE__ */ new Map(), Ne.set(e, i));
	let a = `${t}${r ? "s" : ""}`, o = i.get(a);
	if (!o) {
		let s = e.steps[t], c = e.steps[t - 1], l = S(e, t - 1, c.duration, n - c.duration, r), u = S(e, t, 0, n, r), d = s.arc ? s.apex ?? P(j(e), l, u, s) : null;
		o = I(l, u, s, d, r, k(e.steps, t - 1, b(e, t - 1))), i.set(a, o);
	}
	return o;
}
function Fe(e, t, n = !1) {
	let { i: r, start: i, d: a } = _(e, t);
	if (n && e.clip?.reducedMotion === "stills") return S(e, r, a, i, !0);
	let o = e.steps[r], s = t - i, c = S(e, r, s, i, n);
	if (r === 0) return [...c];
	let l = Math.max(.001, Math.min(a, o.fly ?? Math.min(3, a * .6)));
	if (s >= l) return [...c];
	let u = e.steps[r - 1];
	if (o.follow || u.follow) {
		let t = S(e, r - 1, u.duration, i - u.duration, n);
		return T(t, c, te.camera(Math.min(1, Math.max(0, s / l))));
	}
	return z(Pe(e, r, i, n), s, l);
}
function Ie(e, t, n = !1) {
	let r = Fe(e, t, n);
	if (n) return r;
	let { i, start: a, d: o } = _(e, t), s = e.steps[i];
	if (!s.camTrack) return r;
	let c = ye(s.camTrack, t - a, i === 0 ? 0 : Math.max(.001, Math.min(o, s.fly ?? Math.min(3, o * .6))), o);
	return [
		r[0] + c.lng,
		r[1] + c.lat,
		r[2] + c.zoom,
		(r[3] + c.bearing + 360) % 360,
		Math.min(85, Math.max(0, r[4] + c.pitch))
	];
}
var Z = .4, Q = (e, t, n) => Math.max(0, Math.min(1, (e - t) / Z, (n - e) / Z));
function Le(e, t, n, r) {
	if (!n.length) return;
	let { i, start: a } = _(e, t), o = e.steps[i];
	if (o.epochRun) {
		let e = o.fx?.reveal, i = e?.from ?? n[0], s = e?.to ?? n[n.length - 1];
		return Math.min(s, i + r * Math.max(0, t - a - (e?.delay ?? 0)));
	}
	if (o.epoch !== void 0) return o.epoch;
}
var Re = (e, t) => e ? Q(t, e.joinIn ? e.start - Z : e.start, e.joinOut ? e.end + Z : e.end) : 0;
function ze(e, t) {
	let n = e && /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(e);
	if (!n) return;
	let r = new Date(Date.UTC(+n[1], n[2] - 1, +n[3])).getUTCDay();
	return `${(t === "ro" ? [
		"DUM",
		"LUN",
		"MAR",
		"MIE",
		"JOI",
		"VIN",
		"SAM"
	] : [
		"SUN",
		"MON",
		"TUE",
		"WED",
		"THU",
		"FRI",
		"SAT"
	])[r]} ${n[1]}-${n[2]}-${n[3]} ${n[4]}:${n[5]}`;
}
function Be(e, t) {
	let { i: n, start: r } = _(e, t), i = e.steps[n];
	return i?.follow && !i.follow.vehicle ? g(i.follow, t - r, m(y(e, t))) : null;
}
function Ve(e, t, n = !1) {
	let { i: r, start: i } = _(e, t), a = e.steps[r]?.follow;
	if (!a || a.vehicle !== "bike" && a.vehicle !== "moto") return null;
	let o = m(y(e, t)), s = a.vehicle === "moto" ? {
		moto: !0,
		model: Se(a.model)
	} : {}, c = a.speed ?? p(o), l = (e, t) => {
		let n = Math.ceil(e.length * Math.min(1, Math.max(0, t / Math.max(1e-6, c))));
		return n < 2 ? [] : e.slice(e.length - n);
	}, u = (e) => {
		let r = {
			...e,
			line: a.line,
			elapsed: Math.max(0, t - i)
		};
		return r.model === "cirrus" && !n ? {
			...r,
			lean: we(a.line, r.distance, r.speed),
			trail: l(xe(a.line, r.distance, r.speed, Ce.trail.height), r.speed)
		} : r;
	};
	if (a.smooth) {
		let n = e.steps[r].duration;
		return u({
			...re(a, t - i, n, o),
			...s,
			distance: H(a, t - i, n, o).s
		});
	}
	if (a.times) {
		let e = h(a.line, a.times, t - i);
		return u({
			lng: e.lng,
			lat: e.lat,
			bearing: e.bearing,
			speed: e.speed,
			...s,
			distance: e.s
		});
	}
	let d = a.speed ?? p(o);
	return u({
		...g(a, t - i, o),
		speed: d,
		...s,
		distance: Math.min(C(a.line), Math.max(0, t - i) * d)
	});
}
function He(e, t, n = !1) {
	let { i: r, start: i } = _(e, t), a = (e) => e?.fx?.routeRibbon, o = e.steps[r], s = a(o);
	if (!s || s.enabled === !1) return null;
	if (o.along && s.draw) return {
		k: n ? null : F(e, r, t - i),
		line: o.along.line
	};
	for (let t = r - 1; t >= 0; t--) {
		let n = e.steps[t], r = a(n);
		if (n.along && r?.draw && (r.ref ?? "") === (s.ref ?? r.ref ?? "")) return {
			k: null,
			line: n.along.line
		};
	}
	return null;
}
function Ue(e, t) {
	let { i: n, start: r } = _(e, t);
	return e.steps[n]?.morph ? F(e, n, t - r) : null;
}
function $(e, t) {
	let { i: n, start: r } = _(e, t), i = e.steps[n]?.follow, a = e.steps[n]?.fx;
	if (!i && a?.rideReveal && a.rideLine && a.rideLine.length > 1) {
		let e = C(a.rideLine);
		return {
			line: a.rideLine,
			metres: Math.min(e, Math.max(0, t - r) * (a.rideSpeed ?? 8.7)),
			length: e,
			reveal: !0
		};
	}
	let o = e.steps[n]?.elevation;
	if (!i && o?.sweep && o.line && o.line.length > 1) {
		let i = e.steps[n], a = t - r, s = Math.min(1, Math.max(0, (a - .6) / Math.max(.1, i.duration - 1.6))), c = C(o.line);
		return {
			line: o.line,
			metres: s * c,
			length: c
		};
	}
	if (!i) return null;
	let s = m(y(e, t)), c = Math.max(0, t - r), l = C(i.line), u = i.smooth ? H(i, c, e.steps[n].duration, s).s : Math.min(l, c * (i.speed ?? p(s)));
	return {
		line: i.line,
		metres: u,
		length: l,
		reveal: !!e.steps[n].fx?.rideReveal
	};
}
var We = /* @__PURE__ */ e({
	ANTICIPATION: () => ge,
	ANT_MAX: () => de,
	ANT_PAN: () => fe,
	ANT_ZOOM: () => me,
	APEX_HOLD: () => ae,
	BIG: () => ce,
	CAMERA_CAPS: () => oe,
	EXPORT_SIZE: () => J,
	EXPORT_SIZE_BIG: () => Y,
	FADE: () => Z,
	FPS: () => 30,
	KIT_CHART_IN: () => t,
	KIT_CHART_READ: () => 4,
	MIN_HOLD: () => ue,
	MIN_MOVE: () => x,
	OVERVIEW_RISE: () => be,
	PLATFORM: () => Te,
	PULL_BACK: () => ie,
	REVERSAL_GAP: () => 2,
	VISIBLE: () => ne,
	ZONE_DRAW_S: () => ZONE_DRAW_S,
	bigSeconds: () => i,
	cameraAt: () => Ie,
	cameraDelta: () => le,
	cardsAt: () => n,
	carriesOn: () => ve,
	chooseApex: () => P,
	clipStory: () => U,
	clockAt: () => y,
	cutFor: () => Ae,
	cutStory: () => ke,
	dataLane: () => o,
	densityAt: () => l,
	directView: () => T,
	endView: () => O,
	exportSizeOf: () => X,
	finalView: () => L,
	flightAt: () => z,
	flightOf: () => A,
	flightSeconds: () => _e,
	followedAt: () => Be,
	growAtTime: () => s,
	hectareRiseAt: () => ee,
	holdOver: () => B,
	holdProgress: () => F,
	landsAt: () => b,
	morphAt: () => Ue,
	numberStartsAt: () => a,
	numberStepOf: () => q,
	overviewOf: () => j,
	ownMove: () => M,
	paceStory: () => R,
	pitchCut: () => je,
	planFlight: () => I,
	restLeast: () => N,
	reversalsOf: () => K,
	ribbonAt: () => He,
	rideAt: () => Ve,
	riseAt: () => u,
	secondsAtCaps: () => se,
	shortTurn: () => w,
	showsBigWords: () => Ee,
	slotAlpha: () => Re,
	soundReliefAt: () => f,
	spanAt: () => he,
	spanOf: () => D,
	startView: () => V,
	stepAt: () => _,
	stepCam: () => S,
	timecode: () => ze,
	totalSeconds: () => v,
	trailProgressAt: () => $,
	treeOrderAt: () => c,
	viewOfStep: () => W,
	viewshedRevealAt: () => d,
	visibleMove: () => E,
	window_: () => Q,
	windupAt: () => pe,
	yearAt: () => Le,
	zoneDrawAt: () => r,
	zoomBefore: () => k
});
export { Ve as a, Re as c, Le as d, Ie as f, He as i, Z as l, Ee as m, $ as n, Be as o, X as p, Ue as r, ze as s, We as t, Q as u };
