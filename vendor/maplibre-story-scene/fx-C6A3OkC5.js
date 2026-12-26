import { n as e } from "./manifest-CPwz3G1i.js";
import { t } from "./hex-board-BzZj2_j1.js";
import { t as n } from "./pixel-cloud-U-haOwbl.js";
import { r, t as i } from "./clock-curve-B5_X27ka.js";
import { t as a } from "./traffic-source-BYH-dT3I.js";
import { t as o } from "./park-grow-R130bl57.js";
import { t as s } from "./cars-mPgKcIM4.js";
import { t as c } from "./flying-cars-Dwflu0WZ.js";
import { t as l } from "./bloom-DeJPLvVw.js";
import { t as u } from "./noise-waves-ums3iJoi.js";
import { r as d } from "./noise-volume-CUMoot2-.js";
import { a as f } from "./sound-relief-BWAA-uMT.js";
import { i as p, n as m, p as h, r as g, t as ee } from "./facade-real-DEufsJdp.js";
import { I as te, O as ne, f as re, t as ie } from "./simulator-look-C-Z8jizG.js";
import { n as ae } from "./clouds-BaX7fVb_.js";
import { n as oe, t as se } from "./step-clock-BGzz_NVZ.js";
import { n as _ } from "./color-BFu_iter.js";
import { n as ce } from "./street-lamps-DQpFnGTe.js";
import { t as le } from "./film-lens-CF3idSo9.js";
import { t as ue } from "./title-pass-B_J_zplB.js";
import { t as de } from "./shape-reveal-BjoYXy2K.js";
import { t as fe } from "./figure-DjooPYKz.js";
import { c as pe, t as me } from "./hud-C7ftgwuz.js";
import { t as he, u as ge } from "./volumes-DeAY5zQN.js";
import { p as _e } from "./sound-particles-D8DKDngf.js";
import { t as ve } from "./height-fog-BIJ4oPeH.js";
import { t as ye } from "./camera-ground-look-CdVNCm32.js";
import { i as be, r as xe } from "./suncalc-dIwAZAEE.js";
import { t as Se } from "./sun-arc-C3fbMohG.js";
import { i as Ce, o as we } from "./time-DD9ivmcf.js";
import { t as Te } from "./sun-disc-L02UO6Jz.js";
import { t as Ee } from "./paint-look-CRuB8fM7.js";
import { t as De } from "./reveal-DOHYtOVy.js";
import { i as Oe, t as ke } from "./pop-spikes-D7iFMXsH.js";
import { t as Ae } from "./route-C-Fu4ZzY.js";
import { t as je } from "./arcs-DG1BbQ0Y.js";
import { t as Me } from "./drawn-reveal-BTt5olCd.js";
import { t as Ne } from "./flags--gwdGs9O.js";
import { t as Pe } from "./lens-drops-C-P3gd2l.js";
import { t as Fe } from "./uv-lamp-MgywqunM.js";
import { i as Ie, n as v, o as Le, r as y, t as b } from "./ease-DUQx3Avo.js";
import { t as x } from "./section-block-Cpi9IvxP.js";
import { t as Re } from "./river-pulses-Gz020ZY8.js";
import { c as ze } from "./cyber-city-CdamSIDP.js";
import { t as Be } from "./tree-fireflies-DKFUsYYg.js";
import { t as Ve } from "./flight-fireflies-BlBIcEwg.js";
import { L as He, V as Ue, i as We, n as Ge, r as Ke } from "./quake-pulses-J5LNtOrk.js";
import { t as qe } from "./art-globe-DI7rx-Al.js";
import { t as Je } from "./fireflies-TMfSgI5N.js";
import { t as Ye } from "./mobility-BQ1OSjaZ.js";
import { t as Xe } from "./scene-title-BEKOWFC9.js";
import { n as Ze } from "./grass-B1NRhkwp.js";
import { t as Qe } from "./gloss-spheres-B0h1UgJj.js";
import { t as $e } from "./bridges-aWrcSnFs.js";
import { t as et } from "./crows-uDfYpaZZ.js";
import { d as tt, i as nt } from "./sky-labels-B3wXxGry.js";
import { n as rt } from "./facade-shader-DvLCVrdq.js";
import { t as it } from "./realism-max-CeuKk6b7.js";
import { t as at } from "./sensor-spheres-Cp5NZiTN.js";
import { t as ot } from "./lifts-DcjnihKO.js";
import { t as st } from "./pulses-DH60MAuh.js";
import { t as ct } from "./closeup-DQmyF-iU.js";
import { n as lt } from "./scale-D5LnHFay.js";
import { r as ut } from "./realism-light-DNH_0NFx.js";
import { a as dt } from "./street-surface-_iAoRsM2.js";
import { t as ft } from "./precip-BwSbYO2U.js";
import { c as pt, d as mt, f as ht, l as gt, m as _t, o as vt, u as yt } from "./taste-palette-BlDz3Ebv.js";
import { a as bt } from "./taste-relief-BIcTCpMm.js";
import { a as xt } from "./stadium-BDySsaLt.js";
import { n as St, t as Ct } from "./wind-flow-BvLahz8L.js";
import { n as wt, t as Tt } from "./renewal-d6gamoMz.js";
import { t as Et } from "./balloons-DI2TqY6W.js";
import { t as Dt } from "./season-wind-CFl5JX6b.js";
var Ot = {
	enabled: !1,
	fade: .8,
	opacity: 1
}, kt = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, At = (e, t) => `Landsat · ${e}${t ? " · 30 m" : ""}`;
function jt(e, t, n) {
	let r = 0;
	for (let i of e.steps) {
		if (t < r + i.duration || i === e.steps[e.steps.length - 1]) {
			let e = i.fx?.satellite;
			if (!e?.enabled) return null;
			let a = (e.years?.length ? e.years.map((e) => n.find((t) => t.year === e)).filter((e) => !!e) : [...n].sort((e, t) => e.year - t.year)).filter((e) => e.corners?.length === 4);
			if (!a.length) return null;
			let o = Math.max(0, t - r), s = i.duration / a.length, c = Math.min(e.fade ?? Ot.fade, s * .8), l = e.opacity ?? 1, u = a.map((e, t) => ({
				year: e.year,
				file: e.file,
				corners: e.corners,
				opacity: l * (t === 0 ? 1 : kt((o - t * s) / Math.max(.01, c)))
			})), d = 0;
			for (let e = 0; e < u.length; e++) u[e].opacity >= .5 * l && (d = e);
			return {
				layers: u,
				label: At(a[d].year, d === a.length - 1)
			};
		}
		r += i.duration;
	}
	return null;
}
var Mt = null, Nt = null;
function Pt(e) {
	let t = e && {
		...e,
		layers: e.layers.map((e) => ({
			...e,
			opacity: Math.round(e.opacity * 32) / 32
		}))
	};
	JSON.stringify(t) !== JSON.stringify(Mt) && (Mt = t, Nt?.(t));
}
function Ft(e) {
	Nt = e, e && e(Mt);
}
var It = {
	enabled: !1,
	seconds: 0,
	at: 0,
	from: 0,
	upTo: 0,
	rise: .6,
	jitter: .15,
	pace: .6,
	height: 220,
	byAge: 0,
	opacity: .95,
	glow: .35,
	cut: [],
	lift: 1,
	down: 0,
	hold: 0,
	focusAfter: 0,
	ramp: "a",
	settle: "floor",
	hatch: !1,
	grow: "hash",
	halo: 0,
	groups: [],
	rim: 0,
	sink: 0,
	sinkEnd: 0
}, Lt = {
	enabled: !1,
	city: "",
	delay: .4,
	stagger: .55,
	rise: .6,
	county: !1,
	countyAt: 0,
	focus: "",
	lit: [],
	groups: 0,
	borders: !1,
	gatesAt: -1,
	seamlessAt: -1,
	dim: 1,
	trace: [],
	buildings: !1
}, S = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function Rt(e, t, n) {
	let r = n[e];
	if (!r || !t[e]) return null;
	let i = Math.cos(r[1] * Math.PI / 180), a = t[e].filter(([e]) => n[e]).map(([e, t]) => {
		let a = n[e], o = Math.atan2((a[0] - r[0]) * i, a[1] - r[1]) * 180 / Math.PI;
		return {
			siruta: e,
			name: a[2],
			area: a[4],
			border: t,
			angle: (o + 360) % 360
		};
	}).sort((e, t) => e.angle - t.angle);
	return {
		city: e,
		county: r[3],
		neighbours: a
	};
}
function zt(e, t) {
	let n = 0;
	for (let r of e.steps) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) {
			let e = r.fx?.ring;
			return !e?.enabled || !e.city ? null : {
				look: {
					...Lt,
					...e
				},
				into: t - n
			};
		}
		n += r.duration;
	}
	return null;
}
function Bt(e, t, n, r = []) {
	let i = new Set(e.lit ?? []), a = r.length ? r.map((t, n) => i.has(t) || e.focus && t !== e.focus ? -1 : n).filter((e) => e >= 0) : Array.from({ length: n }, (e, t) => t), o = Math.max(0, Math.round(e.groups ?? 0)), s = (t) => {
		let n = a.indexOf(t);
		return n < 0 ? null : e.delay + (o ? Math.floor(n * o / Math.max(1, a.length)) : n) * e.stagger;
	}, c = Array.from({ length: n }, (n, a) => {
		if (r[a] && i.has(r[a])) return 1;
		let o = s(a);
		return o === null ? 0 : Math.min(1, Math.max(0, (t - o) / e.rise));
	}), l = (n) => e.gatesAt >= 0 ? S((t - e.gatesAt - n * .7) / .5) : 0, u = e.seamlessAt >= 0 ? S((t - e.seamlessAt) / .5) : 0;
	return {
		city: 1,
		neighbours: c.map(S),
		progress: c,
		county: e.county ? S((t - e.countyAt) / e.rise) : 0,
		gates: {
			DN: l(0),
			DJ: l(1),
			street: l(2)
		},
		seamless: u * (.6 + .4 * Math.cos(2 * Math.PI * Math.max(0, t - e.seamlessAt) / 1.4))
	};
}
var Vt = (e) => S(e / .2), Ht = (e, t, n) => S((e - .1) / .9 * (n + 1) - t), C = null, Ut = null;
function Wt(e) {
	JSON.stringify(e) !== JSON.stringify(C) && (C = e, Ut?.(e));
}
function Gt(e) {
	Ut = e, e && e(C);
}
var Kt = () => C, qt = null;
function Jt(e) {
	e !== qt && (qt = e, Ut?.(C));
}
var Yt = () => qt;
function Xt(e, t) {
	let n = e.reduce((e, t) => t.length > e.length ? t : e, []);
	if (n.length < 2) return null;
	let r = Math.cos(n[0][1] * Math.PI / 180), i = n.slice(1).map((e, t) => Math.hypot((e[0] - n[t][0]) * r, e[1] - n[t][1])), a = Math.min(1, Math.max(0, t)) * i.reduce((e, t) => e + t, 0);
	for (let e = 0; e < i.length; e++) {
		if (a <= i[e] || e === i.length - 1) {
			let t = i[e] ? Math.min(1, a / i[e]) : 0;
			return [n[e][0] + (n[e + 1][0] - n[e][0]) * t, n[e][1] + (n[e + 1][1] - n[e][1]) * t];
		}
		a -= i[e];
	}
	return null;
}
var Zt = (e, t) => e.trace?.length === 2 ? Math.min(1, Math.max(0, (t - e.trace[0]) / Math.max(.01, e.trace[1] - e.trace[0]))) : null;
function Qt(e, t) {
	let n = e.reduce((e, t) => t.length > e.length ? t : e, []);
	if (n.length < 2) return null;
	let r = Math.cos(n[0][1] * Math.PI / 180), i = n.slice(1).map((e, t) => Math.hypot((e[0] - n[t][0]) * r, e[1] - n[t][1])), a = Math.min(1, Math.max(0, t)) * i.reduce((e, t) => e + t, 0), o = [n[0]];
	for (let e = 0; e < i.length; e++) {
		if (a <= i[e]) {
			let t = i[e] ? a / i[e] : 0;
			return o.push([n[e][0] + (n[e + 1][0] - n[e][0]) * t, n[e][1] + (n[e + 1][1] - n[e][1]) * t]), o;
		}
		a -= i[e], o.push(n[e + 1]);
	}
	return o;
}
var $t = {
	enabled: !1,
	skyTop: "#2d3e63",
	skyHorizon: "#e8a46f",
	color: "#1d3442",
	sun: "#ffd6a0",
	reflect: .9,
	distortion: .018,
	clouds: .5,
	scale: .02,
	facadeLow: "#3a3f4a",
	facadeHigh: "#c9a98a",
	opacity: .96,
	cityFromZoom: 14.5,
	near: 400,
	max: 1500,
	blur: .6,
	facadeShade: .6,
	facadeGradient: .45,
	roofLine: .5,
	windows: 0,
	windowColor: "#ffd28a",
	mirrorSky: !0,
	sky: "look",
	ripple: .35,
	rippleSize: 1.6,
	shoreFade: 0,
	levelRadius: 1200,
	facadeStretch: 1,
	debug: "off",
	layers: [],
	reachCull: !0,
	facadeLight: "moment"
};
function en(e, t) {
	let n = [];
	for (let r of e) {
		if (!r.length) continue;
		let e = Infinity, i = Infinity, a = -Infinity, o = -Infinity;
		for (let [t, n] of r) t < e && (e = t), t > a && (a = t), n < i && (i = n), n > o && (o = n);
		n.push([
			e - t,
			i - t,
			a + t,
			o + t
		]);
	}
	return n;
}
function tn([e, t], n) {
	for (let [r, i, a, o] of n) if (e >= r && e <= a && t >= i && t <= o) return !0;
	return !1;
}
function nn(e, t) {
	let n = en(e, t);
	if (!n.length) return null;
	let [r, i, a, o] = n[0];
	for (let e of n) r = Math.min(r, e[0]), i = Math.min(i, e[1]), a = Math.max(a, e[2]), o = Math.max(o, e[3]);
	return [
		r,
		i,
		a,
		o
	];
}
function rn(e, t) {
	let n = 0, r = 0, i = 0, a = 0;
	for (let o of e) Number.isFinite(o.z) && (i += o.z, a++, t > 0 && Math.hypot(o.x, o.y) <= t && (n += o.z, r++));
	return r ? n / r : a ? i / a : 0;
}
function an(e) {
	let t = 0;
	for (let n = 0; n < e.length - 1; n++) t += e[n][0] * e[n + 1][1] - e[n + 1][0] * e[n][1];
	return t / 2;
}
function on(e, t, n, r, i, a, o = 0) {
	let s = 2 * r - t, c = 2 * r - n, l = Math.max(0, r - s), u = Math.max(0, r - c), d = Array.isArray(a) ? { depth: a } : a, f = an(e) >= 0 ? 1 : -1, p = n - t, m = o;
	for (let t = 0; t < e.length - 1; t++) {
		let [n, r] = e[t], [o, h] = e[t + 1], g = Math.hypot(o - n, h - r);
		if (!(g < .05)) {
			if (i.push(n, r, s, o, h, s, o, h, c, n, r, s, o, h, c, n, r, c), d.depth.push(l, l, u, l, u, u), !Array.isArray(a)) {
				let e = (h - r) / g * f || 0, t = (n - o) / g * f || 0;
				for (let n = 0; n < 6; n++) a.normal.push(e, t);
				let i = m + g;
				a.uv.push(m, 0, i, 0, i, p, m, 0, i, p, m, p);
				for (let e = 0; e < 6; e++) a.h.push(p);
			}
			m += g;
		}
	}
	return m;
}
function sn(e, t, n) {
	let [r, i, a, o] = e;
	return {
		bounds: [
			t.x + r * n,
			t.y - o * n,
			t.x + a * n,
			t.y - i * n
		],
		local: [
			r,
			i,
			1 / (a - r),
			1 / (o - i)
		]
	};
}
function cn([e, t], n, r = Infinity) {
	let i = Infinity;
	for (let a of n) for (let n = 0; n < a.length - 1; n++) {
		let [o, s] = a[n], [c, l] = a[n + 1];
		if (Math.min(o, c) - e > r || e - Math.max(o, c) > r || Math.min(s, l) - t > r || t - Math.max(s, l) > r) continue;
		let u = c - o, d = l - s, f = u * u + d * d, p = f > 0 ? Math.max(0, Math.min(1, ((e - o) * u + (t - s) * d) / f)) : 0, m = Math.hypot(e - (o + p * u), t - (s + p * d));
		m < i && (i = m);
	}
	return i;
}
function ln(e, t, n = Infinity, r = 8) {
	let i = Math.max(1, Math.ceil((e.length - 1) / r)), a = Infinity;
	for (let r = 0; r < e.length - 1; r += i) a = Math.min(a, cn(e[r], t, n));
	return a;
}
function un(e, t, n) {
	if (!(e > 0)) return 0;
	let r = Math.tan(Math.max(.5, Math.min(89.5, n)) * Math.PI / 180);
	return Math.max(0, Math.min(1, 1 - Math.max(0, t) * r / e));
}
function dn(e, t, n) {
	if (!(e > 0) || !(t > 0)) return 0;
	let r = Math.atan(e * (1 - Math.max(0, Math.min(.99, n))) / t) * 180 / Math.PI;
	return Math.max(0, 90 - r);
}
function fn(e, t, n = 3) {
	return {
		centre: Math.max(n, 90 - e),
		flattest: Math.max(n, 90 - e - t / 2)
	};
}
function pn(e, t, n, r = .25) {
	let i = fn(t, n), a = e.filter((e) => un(e.h, e.d, i.flattest) > 0), o = a.filter((e) => un(e.h, e.d, i.centre) >= r).length, s = a.map((e) => dn(e.h, e.d, r)).sort((e, t) => e - t);
	return {
		kept: a.length,
		reaching: o,
		pitchForHalf: s.length ? s[Math.floor((s.length - 1) / 2)] : 0
	};
}
function mn(e, t = .38) {
	let n = Math.max(0, Math.min(1, (e + 6) / 8));
	return t + (1 - t) * n * n * (3 - 2 * n);
}
function hn(e) {
	return [
		1,
		0,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		0,
		-1,
		0,
		0,
		0,
		2 * e,
		1
	];
}
var gn = .4, _n = .4, vn = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, w = (e, t) => e ? vn((t - e[0]) / Math.max(.01, e[1] - e[0])) : 1;
function yn(e, t, n = !1) {
	let r = e.labels ?? !0;
	if (e.morph) {
		let [i, a] = e.morph, o = r ? w([a, a + _n], t) : 0, s = w([0, gn], t);
		return n ? {
			k: 1,
			circles: w(e.morph, t),
			outline: s * (1 - w(e.morph, t)),
			label: o
		} : {
			k: w(e.morph, t),
			circles: w([i, i + .25 * (a - i)], t),
			outline: s * (1 - w(e.outline ?? e.morph, t)),
			label: o
		};
	}
	let i = w(e.grow, t);
	return {
		k: 1,
		circles: i,
		outline: e.outline ? w([0, gn], t) * (1 - w(e.outline, t)) : 0,
		label: r ? i : 0
	};
}
function bn(e, t, n, r, i) {
	let a = Math.min(1, Math.max(0, i));
	return {
		centre: [e[0] + (n[0] - e[0]) * a, e[1] + (n[1] - e[1]) * a],
		r: t + (r - t) * a
	};
}
var xn = 110574;
function Sn(e, t, n, r = 72) {
	let i = 111320 * Math.cos(n * Math.PI / 180), a = [];
	for (let n = 0; n <= r; n++) {
		let o = 2 * Math.PI * n / r;
		a.push([e[0] + t * Math.cos(o) / i, e[1] + t * Math.sin(o) / xn]);
	}
	return a;
}
function Cn(e, t) {
	let n = e.find((e) => e.properties.siruta === "54975")?.properties.from?.[1] ?? e.reduce((e, t) => e + t.properties.centre[1], 0) / Math.max(1, e.length);
	return e.map((e) => {
		let r = e.properties;
		if (t >= 1 || !r.from || r.from_r_m == null) return e;
		let i = bn(r.from, r.from_r_m, r.centre, r.r_m, t);
		return {
			...e,
			geometry: {
				type: "Polygon",
				coordinates: [Sn(i.centre, i.r, n)]
			}
		};
	});
}
var wn = {
	enabled: !1,
	color: "#ffb000",
	width: 5
}, Tn = {
	enabled: !1,
	highlight: "57706",
	labels: !0
}, En = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, T = (e, t) => e ? En((t - e[0]) / Math.max(.01, e[1] - e[0])) : 1;
function Dn(e, t, n = !1) {
	let r = e.strip ? T(e.strip, t) : 0, i = e.places;
	if (!i) return {
		strip: r,
		off: 0,
		on: 0,
		onAlpha: 0
	};
	let a = T([i[0] - .4, i[0] + .4], t);
	if (n) {
		let e = T(i, t);
		return {
			strip: r,
			off: a,
			on: +(e > 0),
			onAlpha: e
		};
	}
	let o = Math.min(1, Math.max(0, (t - i[0]) / Math.max(.01, i[1] - i[0])));
	return {
		strip: r,
		off: a,
		on: o,
		onAlpha: +(o > 0)
	};
}
function On(e, t, n = "en", r = !1) {
	let i = 0;
	for (let a of e.steps) {
		if (t < i + a.duration || a === e.steps[e.steps.length - 1]) {
			let e = a.fx, o = e?.mainRoad?.enabled ? e.mainRoad : null, s = e?.dorling?.enabled ? e.dorling : null;
			if (!o && !s) return null;
			let c = Math.max(0, t - i);
			return {
				road: o ? {
					share: T(o.draw, c),
					color: o.color ?? wn.color,
					width: o.width ?? wn.width,
					...o.landmark ? { landmark: o.landmark } : {},
					...o.strip || o.places ? { places: Dn(o, c, r) } : {}
				} : null,
				dorling: s ? (() => {
					let e = yn(s, c, r);
					return {
						share: e.circles,
						...e,
						highlight: s.highlight ?? Tn.highlight,
						labels: s.labels ?? !0,
						locale: n === "ro" ? "ro-RO" : "en-US"
					};
				})() : null
			};
		}
		i += a.duration;
	}
	return null;
}
var kn = null, An = null, E = (e) => Math.round(e * 64) / 64;
function jn(e) {
	let t = e && {
		road: e.road && {
			...e.road,
			share: E(e.road.share),
			...e.road.places ? { places: {
				strip: E(e.road.places.strip),
				off: E(e.road.places.off),
				on: E(e.road.places.on),
				onAlpha: E(e.road.places.onAlpha)
			} } : {}
		},
		dorling: e.dorling && {
			...e.dorling,
			share: E(e.dorling.share),
			circles: E(e.dorling.circles),
			outline: E(e.dorling.outline),
			label: E(e.dorling.label),
			k: Math.round(e.dorling.k * 512) / 512
		}
	};
	JSON.stringify(t) !== JSON.stringify(kn) && (kn = t, An?.(t));
}
function Mn(e) {
	An = e, e && e(kn);
}
var Nn = {
	enabled: !1,
	wipe: [2.4, 3.9],
	gap: [5, 5.6]
}, Pn = [
	[100, "#2a788e"],
	[1e3, "#3b528b"],
	[3e3, "#472d7b"],
	[9500, "#440154"]
], Fn = .9, In = (e) => Math.min(1, Math.max(0, e)), Ln = (e) => {
	let t = In(e);
	return t * t * (3 - 2 * t);
};
function Rn(e, t, n = !1) {
	let r = 0;
	for (let i of e.steps) {
		if (t < r + i.duration || i === e.steps[e.steps.length - 1]) {
			let e = i.fx?.censusWipe;
			if (!e?.enabled) return null;
			let a = e.wipe ?? Nn.wipe, o = e.gap ?? Nn.gap, s = Math.max(0, t - r), c = s <= a[0] ? 0 : s >= a[1] ? 1 : Ln((s - a[0]) / Math.max(.01, a[1] - a[0])), l = s <= o[0] ? 0 : Ln((s - o[0]) / Math.max(.01, o[1] - o[0]));
			return {
				phase: l > 0 ? "gap" : c >= 1 ? "model" : c > 0 ? "wipe" : "census",
				wipeX: c,
				gap: l,
				reduced: n
			};
		}
		r += i.duration;
	}
	return null;
}
var zn = null, Bn = null, Vn = (e) => Math.round(e * 64) / 64;
function Hn(e) {
	let t = e && {
		...e,
		wipeX: Vn(e.wipeX),
		gap: Vn(e.gap)
	};
	JSON.stringify(t) !== JSON.stringify(zn) && (zn = t, Bn?.(t));
}
function Un(e) {
	Bn = e, e && e(zn);
}
var Wn = {
	enabled: !1,
	delay: 1,
	seconds: 6,
	reach: 8500,
	band: 1500,
	height: 900,
	linesAt: 5.2,
	linesFade: .8,
	opacity: .9
}, Gn = (e) => Math.min(1, Math.max(0, e)), Kn = (e) => {
	let t = Gn(e);
	return t * t * (3 - 2 * t);
};
function qn(e, t) {
	let n = t.seconds > 0 ? Gn((e - t.delay) / t.seconds) : +(e >= t.delay), r = n * n * n * (n * (6 * n - 15) + 10);
	return {
		front: n <= 0 ? 0 : -t.band + r * (t.reach + 2 * t.band),
		lines: t.linesAt > 0 ? Kn((e - t.linesAt) / Math.max(.01, t.linesFade)) : 0
	};
}
function Jn(e) {
	let t = 0, [n, r] = e.peak;
	for (let i = 0; i < e.v.length; i++) {
		if (!(e.v[i] > .5)) continue;
		let a = e.origin[0] + (i % e.cols + .5) * e.cell / e.kx, o = e.origin[1] + (Math.floor(i / e.cols) + .5) * e.cell / e.ky;
		t = Math.max(t, Math.hypot((a - n) * e.kx, (o - r) * e.ky));
	}
	return t;
}
var Yn = (e, t) => ({
	...e,
	reach: Math.max(e.reach, Math.ceil(Jn(t)))
}), Xn = (e) => Math.max(e.delay + e.seconds, e.linesAt > 0 ? e.linesAt + e.linesFade : 0), Zn = null, Qn = null;
function $n(e) {
	e !== Zn && (Zn = e, e !== null && Qn?.(e));
}
var er = () => Zn;
function tr(e) {
	Qn = e;
}
var nr = {
	enabled: !1,
	kinds: [
		"place_of_worship",
		"theatre",
		"museum",
		"monument",
		"memorial",
		"castle",
		"townhall",
		"arts_centre",
		"square",
		"park"
	],
	minZoom: 14.5,
	size: 1.15
}, rr = (e = nr) => [
	"all",
	["!", ["has", "point_count"]],
	["has", "name"],
	[
		"!=",
		["get", "name"],
		""
	],
	[
		"in",
		["get", "kind"],
		["literal", e.kinds]
	]
], ir = (e = nr) => [
	"match",
	["get", "kind"],
	...e.kinds.flatMap((e, t) => [e, t]),
	e.kinds.length
], ar = {
	enabled: !1,
	probe: "west-city",
	zoom: 12,
	width: 3,
	opacity: .95,
	color: "",
	scan: !0,
	period: 2.4,
	head: .18,
	target: "",
	targetColor: "",
	eyeRadius: 7,
	eyeHalo: 2.6,
	eyeOnly: !1,
	eyeColor: "",
	tail: .3
}, or = {
	enabled: !1,
	file: "",
	width: 1.4,
	opacity: .9,
	color: ""
}, sr = {
	enabled: !1,
	seconds: 6,
	from: .15,
	delay: .4
};
function cr(e, t, n = !1) {
	return !e.enabled || n ? 1 : e.from + (1 - e.from) * se((t - e.delay) / Math.max(.1, e.seconds));
}
function lr(e, t, n = !1) {
	let r = oe(e, t), i = r?.fx.lightsOn;
	return !r || !i?.enabled ? 1 : cr({
		...sr,
		...i,
		enabled: !0
	}, r.into, n);
}
var ur = 1, dr = () => ur;
function fr(e) {
	ur = Math.min(1, Math.max(0, e));
}
var pr = {
	enabled: !1,
	radius: 14,
	gain: .55,
	roadLamps: !0,
	color: ""
}, mr = (e, t) => e.color || t, hr = {
	enabled: !1,
	src: "",
	mode: "pressed",
	width: 9,
	strength: .55
};
function gr(e) {
	let t = Math.cos(e[0][1] * Math.PI / 180), n = 0;
	for (let r = 0; r < e.length - 1; r++) n += e[r][0] * t * e[r + 1][1] - e[r + 1][0] * t * e[r][1];
	return n;
}
function _r(e, t, n) {
	let r = Math.sin(t * Math.PI / 180), i = Math.cos(t * Math.PI / 180), a = [];
	for (let t of e) {
		if (t.length < 4) continue;
		let e = gr(t) > 0 ? [...t].reverse() : t, o = Math.cos(e[0][1] * Math.PI / 180);
		for (let t = 0; t < e.length - 1; t++) {
			let [s, c] = [e[t], e[t + 1]], l = (c[0] - s[0]) * o, u = c[1] - s[1], d = Math.hypot(l, u);
			if (d === 0) continue;
			let f = -u / d, p = l / d, m = f * r + p * i, h = (n === "pressed" ? -1 : 1) * Math.sign(m);
			a.push({
				type: "Feature",
				properties: {
					facing: m,
					tone: h,
					weight: Math.abs(m)
				},
				geometry: {
					type: "LineString",
					coordinates: [s, c]
				}
			});
		}
	}
	return {
		type: "FeatureCollection",
		features: a
	};
}
var D = (e, t, n) => e / (40075016.686 * Math.cos(n * Math.PI / 180) / (512 * 2 ** t)), vr = {
	enabled: !1,
	width: 5,
	strength: .4,
	color: "#06080c"
};
function yr(e, t) {
	let n = (n) => [
		"interpolate",
		["exponential", 2],
		["zoom"],
		13,
		D(e.width * n, 13, t),
		22,
		D(e.width * n, 22, t)
	];
	return {
		"line-color": e.color,
		"line-opacity": Math.min(1, Math.max(0, e.strength)),
		"line-width": n(1),
		"line-offset": n(-.5),
		"line-blur": n(1)
	};
}
var br = {
	enabled: !1,
	aperture: .06,
	max: .09,
	minPx: 6,
	gain: .35,
	blades: 6
}, xr = {
	enabled: !1,
	color: "",
	width: 26,
	gain: .32
}, Sr = [
	"motorway",
	"trunk",
	"primary",
	"secondary",
	"tertiary",
	"minor",
	"service"
], Cr = {
	motorway: 1,
	trunk: 1,
	primary: 1,
	secondary: .8,
	tertiary: .65,
	minor: .45,
	service: .25
};
function wr(e, t, n, r) {
	let i = [
		"match",
		["get", "class"],
		...Sr.flatMap((e) => [e, Cr[e]]),
		0
	], a = (t) => D(e.width, t, r), o = [
		"*",
		i,
		[
			"interpolate",
			["exponential", 2],
			["zoom"],
			12,
			a(12),
			22,
			a(22)
		]
	];
	return {
		"line-color": e.color || t,
		"line-opacity": [
			"*",
			Math.max(0, Math.min(1, e.gain * n)),
			i
		],
		"line-width": o,
		"line-blur": o
	};
}
var Tr = {
	enabled: !1,
	strength: .22,
	band: 9,
	color: ""
}, Er = {
	strength: 0,
	band: 9,
	color: null
}, Dr = () => Er;
function Or(e) {
	Er = {
		strength: e.enabled ? e.strength : 0,
		band: e.band,
		color: e.color || null
	};
}
var kr = {
	enabled: !1,
	focusY: .55,
	blur: .006,
	fromPitch: 45,
	toPitch: 78
}, Ar = {
	enabled: !1,
	link: 60,
	star: "#f4f1d8",
	line: "#9fc3ff",
	opacity: .55
}, jr = 111320;
function Mr(e, t) {
	if (!e.length) return [];
	let n = Math.cos(e[0][1] * Math.PI / 180), r = e.map(([e, t]) => [e * jr * n, t * jr]), i = (e) => Math.floor(e / t), a = /* @__PURE__ */ new Map();
	r.forEach(([e, t], n) => {
		let r = `${i(e)},${i(t)}`;
		(a.get(r) ?? a.set(r, []).get(r)).push(n);
	});
	let o = [];
	r.forEach(([e, n], s) => {
		for (let c = -1; c <= 1; c++) for (let l = -1; l <= 1; l++) for (let u of a.get(`${i(e) + c},${i(n) + l}`) ?? []) {
			if (u <= s) continue;
			let i = Math.hypot(r[u][0] - e, r[u][1] - n);
			i <= t && o.push([
				i,
				s,
				u
			]);
		}
	}), o.sort((e, t) => e[0] - t[0]);
	let s = e.map((e, t) => t), c = (e) => s[e] === e ? e : s[e] = c(s[e]), l = [];
	for (let [, e, t] of o) {
		let n = c(e), r = c(t);
		n !== r && (s[n] = r, l.push([e, t]));
	}
	return l;
}
function Nr(e, t) {
	let n = e.map((e) => ({
		type: "Feature",
		properties: { kind: "star" },
		geometry: {
			type: "Point",
			coordinates: e
		}
	}));
	return {
		type: "FeatureCollection",
		features: [...Mr(e, t).map(([t, n]) => ({
			type: "Feature",
			properties: { kind: "line" },
			geometry: {
				type: "LineString",
				coordinates: [e[t], e[n]]
			}
		})), ...n]
	};
}
var Pr = {
	enabled: !1,
	depth: 5,
	mix: .85
}, Fr = {
	depth: 0,
	mix: .85
}, Ir = () => Fr;
function Lr(e) {
	Fr = {
		depth: e.enabled ? e.depth : 0,
		mix: e.mix
	};
}
var Rr = {
	lightsOn: { ...sr },
	lightMap: { ...pr },
	pressedZone: { ...hr },
	contactShadow: { ...vr },
	bokeh: { ...br },
	filmLens: { ...le },
	neonStreets: { ...xr },
	bounce: { ...Tr },
	farFocus: { ...kr },
	titlePass: { ...ue },
	lampSky: { ...Ar },
	shapeReveal: { ...de },
	rooms: { ...Pr }
}, zr = {
	enabled: !1,
	A: 1,
	B: .85,
	C: .85,
	D: .55,
	estimated: .6,
	smoke: !0
};
function Br(e, t, n) {
	if (!n.enabled) return {
		k: 1,
		reason: null
	};
	let r = 1, i = null;
	for (let a of pe(e, t)) n[a] < r && (r = n[a], i = a);
	return e.simulation && n.estimated < r && (r = n.estimated, i = "estimated"), {
		k: r,
		reason: i
	};
}
var Vr = {
	fill: ["fill-opacity"],
	line: ["line-opacity"],
	circle: ["circle-opacity", "circle-stroke-opacity"],
	symbol: ["text-opacity", "icon-opacity"],
	"fill-extrusion": ["fill-extrusion-opacity"],
	raster: ["raster-opacity"],
	heatmap: ["heatmap-opacity"]
};
function Hr(e, t) {
	if (e === void 0) return t;
	if (typeof e == "number") return e * t;
	let n = (e) => typeof e == "number" ? e * t : [
		"*",
		e,
		t
	];
	if (Array.isArray(e) && JSON.stringify(e[e[0] === "interpolate" ? 2 : 1]) === "[\"zoom\"]") {
		if (e[0] === "interpolate") return e.map((e, t) => t >= 4 && t % 2 == 0 ? n(e) : e);
		if (e[0] === "step") return e.map((e, t) => t >= 2 && t % 2 == 0 ? n(e) : e);
	}
	return [
		"*",
		e,
		t
	];
}
function Ur(e, t) {
	return t >= 1 ? null : e === "line" ? {
		prop: "line-blur",
		value: Math.round((1 - t) * 8 * 10) / 10
	} : e === "circle" ? {
		prop: "circle-blur",
		value: Math.min(1, Math.round((1 - t) * 2 * 100) / 100)
	} : null;
}
var Wr = {
	en: "model, not a measurement",
	ro: "model, nu măsurătoare"
}, Gr = /model|estimat|ilustrativ|illustrative|scenari|schem|approximate|aproximativ/i;
function Kr(e) {
	let t = e.fx ?? {}, n = t.frameNote;
	return n && (typeof n.en == "string" || typeof n.ro == "string") ? "frameNote" : e.label ? "label" : t.soundLegend?.kind ? "soundLegend" : e.chartDek && ["en", "ro"].every((t) => Gr.test(e.chartDek?.[t] ?? "")) ? "chartDek" : e.key && ["en", "ro"].every((t) => Gr.test(`${e.key.title?.[t] ?? ""} ${e.key.note?.[t] ?? ""}`)) ? "key" : null;
}
function qr(e, t, n, r) {
	return Kr(e) || e.modelNote === !1 ? "" : (e.modules ?? t).filter((t) => e.opacity?.[t] !== 0).some(n) ? Wr[r] : "";
}
var Jr = [
	"slope",
	"aspect",
	"aspect-slope",
	"contours",
	"tri",
	"tpi",
	"curvature",
	"tanaka",
	"svf",
	"hachures",
	"swiss",
	"geomorphons",
	"rock",
	"cs",
	"hexes"
], Yr = {
	mode: "off",
	opacity: .75,
	wireSpacing: 60,
	wireRadius: 4e3
}, Xr = [
	[2, "#1a9850"],
	[5, "#91cf60"],
	[10, "#d9ef8b"],
	[15, "#fee08b"],
	[25, "#fc8d59"],
	[35, "#d73027"],
	[90, "#7f0000"]
], Zr = [
	"#e31a1c",
	"#ff7f00",
	"#ffdd33",
	"#33a02c",
	"#1fb5b5",
	"#1f78b4",
	"#6a3d9a",
	"#e7298a"
], Qr = "#bdbdbd", $r = [
	{
		id: "flat",
		name: {
			ro: "plat",
			en: "flat"
		},
		color: "#dcdcdc"
	},
	{
		id: "peak",
		name: {
			ro: "vârf",
			en: "peak"
		},
		color: "#380000"
	},
	{
		id: "ridge",
		name: {
			ro: "creastă",
			en: "ridge"
		},
		color: "#c80000"
	},
	{
		id: "shoulder",
		name: {
			ro: "umăr",
			en: "shoulder"
		},
		color: "#ff5014"
	},
	{
		id: "spur",
		name: {
			ro: "pinten",
			en: "spur"
		},
		color: "#fad200"
	},
	{
		id: "slope",
		name: {
			ro: "versant",
			en: "slope"
		},
		color: "#fffadc"
	},
	{
		id: "hollow",
		name: {
			ro: "scobitură",
			en: "hollow"
		},
		color: "#b4e6c8"
	},
	{
		id: "footslope",
		name: {
			ro: "baza versantului",
			en: "footslope"
		},
		color: "#3caaf0"
	},
	{
		id: "valley",
		name: {
			ro: "vale",
			en: "valley"
		},
		color: "#0014ff"
	},
	{
		id: "pit",
		name: {
			ro: "groapă",
			en: "pit"
		},
		color: "#000038"
	}
], ei = {
	texture: .45,
	sky: .2,
	hillshade: .2,
	lo: .18,
	hi: .82,
	shadow: .55,
	light: .25,
	lakes: !0,
	lakeDepth: .8
}, ti = "#1b3a52";
function ni(e, t, n) {
	let r = _(e) ?? [
		111,
		168,
		220
	], i = _(ti), a = Math.min(1, Math.max(0, t / 4 * n));
	return `#${r.map((e, t) => Math.round(e + (i[t] - e) * a).toString(16).padStart(2, "0")).join("")}`;
}
function ri(e, t, n, r) {
	let i = (r.texture * e + r.sky * t + r.hillshade * n) / 255;
	return Math.min(1, Math.max(0, (i - r.lo) / Math.max(r.hi - r.lo, 1e-6)));
}
function ii(e, t) {
	return e < .5 ? [
		0,
		0,
		0,
		Math.round((.5 - e) * 2 * t.shadow * 255)
	] : [
		255,
		255,
		255,
		Math.round((e - .5) * 2 * t.light * 255)
	];
}
var ai = {
	enabled: !1,
	inside: "year",
	shape: "band",
	width: .24,
	period: 10
}, oi = {
	eye: 1.7,
	radiusKm: 15,
	maxPx: 1024,
	seen: "",
	seenOpacity: .42,
	unseen: "#0b0e18",
	unseenOpacity: .4,
	refraction: .13
}, si = {
	auto: !1,
	low: 40,
	high: 56,
	maxLevel: 3
}, ci = {
	trail: 900,
	fade: 1.6,
	width: 3,
	headGlow: 1,
	headSeconds: 40,
	altMin: 0,
	altMax: 11e3,
	exaggeration: 1,
	opacity: .85,
	generalAviation: !0
};
function li(e) {
	let t = /T(\d{2}):(\d{2})/.exec(e ?? "");
	return t ? Number(t[1]) * 3600 + Number(t[2]) * 60 : null;
}
var ui = {
	enabled: !1,
	focusY: .55,
	band: .22,
	feather: .18,
	blur: .6,
	saturation: 1.15
}, di = {
	minZoom: 14,
	maxKm: 2.5,
	buildings: !0,
	clay: "#d9d2c5",
	blockColor: "",
	blockUnknown: "",
	plinth: !0,
	plinthColor: "#2b2622",
	plinthHeight: .06,
	label: !0,
	shape: "square",
	studio: !1,
	studioColor: "#ece9e4",
	reflect: .35,
	texture: "imagery",
	textureRamp: "",
	studioEnv: "room",
	studioMood: 0,
	studioShadow: 0,
	reflectFalloff: 0,
	showcase: !1,
	showcaseOrbit: 20,
	showcaseLight: "#f4efe6",
	showcaseBackground: "#000000",
	figures: !1,
	figuresColor: "",
	pixelShadow: 0,
	clearWater: !1,
	waterColor: "#2fb7b0",
	skyLight: !1,
	leanWater: !1,
	groundSpecular: !1,
	groundF0: .025,
	groundF90: .3
}, fi = {
	enabled: !1,
	roughness: .04,
	ior: 1.45,
	height: .45,
	frameColor: "#1b1b1b",
	frameWidth: .004
};
function pi(e, t, n, r) {
	let i = Math.min(Math.max(.2, n), r), a = i / 2 / 110.574, o = i / 2 / (111.32 * Math.cos(t * Math.PI / 180));
	return [
		e - o,
		t - a,
		e + o,
		t + a
	];
}
function mi(e, t, n = 6e3) {
	let r = (e[0] + e[2]) / 2, i = (e[1] + e[3]) / 2, a = /* @__PURE__ */ new Set();
	return t.filter((t) => {
		let n = t.ring[0];
		if (!n || n[0] < e[0] || n[0] > e[2] || n[1] < e[1] || n[1] > e[3]) return !1;
		let r = `${t.id}@${n[0].toFixed(6)},${n[1].toFixed(6)}`;
		return !a.has(r) && (a.add(r), !0);
	}).sort((e, t) => Math.hypot(e.ring[0][0] - r, e.ring[0][1] - i) - Math.hypot(t.ring[0][0] - r, t.ring[0][1] - i)).slice(0, n);
}
var hi = {
	enabled: !1,
	depth: .55,
	rough: .1,
	cloudSea: !0,
	seaBelow: .6,
	puffs: 5,
	golden: !0,
	rays: !0,
	haze: .35,
	aerial: 0,
	aerialColor: "#ced3dd"
}, gi = {
	preset: "off",
	dark: "#1163ac",
	light: "#487e85",
	strength: 1
}, _i = {
	enabled: !1,
	delay: .6,
	open: 4,
	widest: .62,
	cx: .5,
	cy: .55,
	rough: .55,
	paper: "#efe3c8",
	fibres: .75,
	shadow: .55,
	seed: 7
};
function vi(e, t) {
	return t ?? e;
}
function yi(e, t, n, r = 7, i = 180) {
	let a = [];
	if (n <= 0) return a;
	for (let o = 0; o < i; o++) {
		let s = o / i * Math.PI * 2, c = 1 + .035 * (.5 * Math.sin(s * 7 + r) + .3 * Math.sin(s * 13 + r * 1.7) + .2 * Math.sin(s * 29 + r * .7)) + .008 * Math.sin(s * 61 + r * 2.3);
		a.push([e + Math.cos(s) * n * c, t + Math.sin(s) * n * c]);
	}
	return a;
}
var bi = .3;
function xi(e, t) {
	return Ci(e, t - bi * e);
}
var Si = (e) => e * 1.3;
function Ci(e, t) {
	return Math.max(0, Math.min(1, t / Math.max(.01, e))) ** 1.6;
}
function wi(e, t, n, r, i = 220) {
	if (t <= 0) return [];
	let a = Math.hypot(n, r) / 2 * e.widest * t, o = n * e.cx, s = r * e.cy, c = e.seed, l = [];
	for (let t = 0; t < i; t++) {
		let n = t / i * Math.PI * 2, r = .22 * Math.sin(n * 2 + c) + .14 * Math.sin(n * 3 + c * 1.7) + .08 * Math.sin(n * 5 + c * 2.3), u = .06 * Math.sin(n * 17 + c * 3.1) + .04 * Math.sin(n * 31 + c * .7), d = .025 * Math.sin(n * 73 + c * 5.3) * Math.sin(n * 11 + c), f = a * Math.max(.2, 1 + e.rough * (r + u + d));
		l.push([o + Math.cos(n) * f * 1.25, s + Math.sin(n) * f * .8]);
	}
	return l;
}
var Ti = {
	enabled: !1,
	gap: 140,
	size: 1.6,
	cycle: 10,
	plate: .14,
	labels: !0
}, Ei = (e) => {
	let t = Math.max(0, Math.min(1, e));
	return t * t * (3 - 2 * t);
};
function Di(e, t) {
	if (e.cycle <= 0) return 1;
	let n = (t % e.cycle + e.cycle) % e.cycle / e.cycle;
	return n < .1 ? 0 : n < .35 ? Ei((n - .1) / .25) : n < .75 ? 1 : 1 - Ei((n - .75) / .25);
}
var Oi = [
	{
		id: "map",
		ro: "RELIEF ȘI HARTA DE BAZĂ",
		en: "RELIEF AND BASEMAP",
		src: "Copernicus GLO-30 · OpenFreeMap"
	},
	{
		id: "green",
		ro: "VERDE ȘI APĂ",
		en: "GREEN AND WATER",
		src: "OpenStreetMap"
	},
	{
		id: "streets",
		ro: "STRĂZI",
		en: "STREETS",
		src: "OpenStreetMap"
	},
	{
		id: "buildings",
		ro: "CLĂDIRI",
		en: "BUILDINGS",
		src: ""
	}
], ki = {
	enabled: !1,
	puffs: 10,
	life: 9,
	height: 25,
	color: ""
}, Ai = {
	enabled: !1,
	spacing: 24,
	height: 14,
	radius: 3.4,
	color: "#3f6a3a",
	shadow: .32,
	shadowLength: 1.8,
	max: 14e3,
	shape: "cone",
	maxAltitude: 0,
	maxSlope: 0
}, ji = 110540, Mi = (e) => 111320 * Math.cos(e * Math.PI / 180);
function Ni(e, t, n = 0) {
	let r = Math.imul(e, 374761393) ^ Math.imul(t, 668265263) ^ Math.imul(n + 1, 2246822519);
	return r = Math.imul(r ^ r >>> 13, 1274126177), ((r ^ r >>> 16) >>> 0) / 4294967296;
}
function Pi(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function Fi(e, t, n, r) {
	let i = Mi(n), a = /* @__PURE__ */ new Set(), o = [];
	for (let n of e) {
		let e = n[0];
		if (!e || e.length < 4) continue;
		let s = Infinity, c = Infinity, l = -Infinity, u = -Infinity;
		for (let [t, n] of e) s = Math.min(s, t), l = Math.max(l, t), c = Math.min(c, n), u = Math.max(u, n);
		for (let d = Math.floor(s * i / t); d <= Math.floor(l * i / t); d++) for (let s = Math.floor(c * ji / t); s <= Math.floor(u * ji / t); s++) {
			let c = (d + .15 + .7 * Ni(d, s, 0)) * t / i, l = (s + .15 + .7 * Ni(d, s, 1)) * t / ji;
			if (!Pi(c, l, e) || n.slice(1).some((e) => Pi(c, l, e)) || r && !r(c, l)) continue;
			let u = `${d}/${s}`;
			a.has(u) || (a.add(u), o.push({
				lng: c,
				lat: l,
				scale: .7 + .6 * Ni(d, s, 2)
			}));
		}
	}
	return o;
}
function Ii(e, t, n) {
	let r = (e + 180) * Math.PI / 180, i = Math.max(0, Math.min(1, t / 6));
	return {
		dx: Math.sin(r) * n,
		dy: Math.cos(r) * n,
		strength: i
	};
}
function Li(e, t, n, r, i) {
	return !(i.maxAltitude > 0 && e > i.maxAltitude || i.maxSlope > 0 && Math.atan(Math.hypot(t - e, n - e) / r) * 180 / Math.PI > i.maxSlope);
}
var Ri = {
	enabled: !1,
	size: 10,
	reflect: !0,
	length: 320,
	opacity: .9
}, zi = 111320;
function Bi(e, t, n) {
	let r = zi * Math.cos(e[1] * Math.PI / 180), i = (t[0] - e[0]) * r, a = (t[1] - e[1]) * zi, o = Math.hypot(i, a);
	if (o < 1) return null;
	let s = Math.min(n, o * .9);
	return [e, [e[0] + i / o * s / r, e[1] + a / o * s / zi]];
}
var Vi = {
	enabled: !1,
	seconds: .9,
	angle: 35,
	softness: .12
}, Hi = [
	10,
	100,
	1e3
], Ui = "flood-anar";
function Wi(e) {
	let t = Object.keys(e.getStyle()?.sources ?? {});
	return t.find((e) => e === "flood-anar") ?? t.find((e) => e.endsWith("/flood-anar")) ?? null;
}
var Gi = "inundatii-oficiale", Ki = {
	enabled: !1,
	show: "all",
	lead: 0,
	run: 0,
	fade: .4,
	fill: 1,
	edge: 1,
	rise: 0,
	riseSeconds: 2,
	riseScale: 1
}, qi = [
	.25,
	.75,
	1.5,
	2,
	0
];
function Ji(e, t) {
	if (t === null) return {
		10: 1,
		100: 1,
		1e3: 1
	};
	let n = Math.max(0, e.riseSeconds), r = (e) => n > 0 ? Xi((t - e) / n) : +(t >= e);
	return e.show === "cycle" ? {
		10: r(0),
		100: r(e.lead),
		1e3: r(e.lead + Math.max(0, e.run))
	} : {
		10: r(0),
		100: r(0),
		1e3: r(0)
	};
}
var Yi = (e) => ({
	10: +(e === 10),
	100: +(e === 100),
	1e3: +(e === 1e3)
}), Xi = (e) => Math.min(1, Math.max(0, e));
function Zi(e, t) {
	if (e.show === "all") return {
		10: 1,
		100: 1,
		1e3: 1
	};
	if (e.show !== "cycle") return Yi(e.show);
	if (t === null) return Yi(1e3);
	let n = e.lead, r = e.lead + Math.max(0, e.run), i = Math.max(0, e.fade), a = i > 0 ? Xi((t - n) / i) : +(t >= n), o = i > 0 ? Xi((t - r) / i) : +(t >= r);
	return {
		10: 1 - a,
		100: a * (1 - o),
		1e3: a * o
	};
}
function Qi(e, t) {
	if (!e.steps.length) return null;
	let { i: n, start: r } = Le(e, t), i = e.steps[n]?.fx?.officialFlood;
	return i?.enabled && i.show === "cycle" ? Math.max(0, t - r) : null;
}
var $i = null, ea = null;
function ta(e) {
	e !== $i && ($i = e, ea?.(e));
}
var na = () => $i;
function ra(e) {
	ea = e;
}
function ia(e, t) {
	let n = [];
	for (let r of e) {
		if (Number(r.properties?.rp) !== t) continue;
		let e = Number(r.properties?.band), i = r.geometry, a = i.type === "Polygon" ? [i.coordinates] : i.type === "MultiPolygon" ? i.coordinates : [];
		for (let [t, ...r] of a) t && t.length >= 4 && n.push({
			outer: t,
			holes: r,
			band: Number.isFinite(e) ? e : 4
		});
	}
	return n;
}
function aa(e) {
	let t = e.length > 0 && e.every((e) => e.band >= 0 && e.band < 4);
	return e.map((e) => t ? (e.band + 1) / 4 : 0);
}
var oa = (e) => e.map((e) => e.band >= 0 && e.band < 4 ? e.band : 4), O = .8;
function sa(e, t) {
	let n = e.cycle;
	if (!n) return {
		rp: e.rp,
		lift: 0
	};
	if (t === null) return {
		rp: 1e3,
		lift: n.depthM[1e3]
	};
	let r = n.lead + Math.max(0, n.run), i = t < n.lead ? 10 : t < r ? 100 : 1e3, a = i === 10 ? n.at ?? 0 : i === 100 ? n.lead : r, o = n.riseSeconds > 0 ? Math.min(1, Math.max(0, (t - a) / n.riseSeconds)) : 1, s = n.fromPrev ? i === 10 ? 0 : i === 100 ? n.depthM[10] : n.depthM[100] : 0;
	return {
		rp: i,
		lift: Math.round((s + o * (n.depthM[i] - s)) * 1e3) / 1e3
	};
}
function ca(e) {
	if (!e.extent) return e.flood ? {
		...e,
		flood: null
	} : e;
	if (e.extent.flatAt != null) return {
		...e,
		lamps: !1
	};
	let t = e.flood;
	return t ? {
		...e,
		calm: t.waves,
		ripple: e.ripple * t.ripple,
		distortion: e.distortion * t.waves,
		shoreFade: 0,
		lamps: !1,
		cityFromZoom: t.city ? e.cityFromZoom : Infinity,
		mirrorSky: t.mirrorSky,
		targetScale: t.targetScale,
		opacity: Math.min(e.opacity, O)
	} : {
		...e,
		calm: 0,
		ripple: 0,
		distortion: 0,
		shoreFade: 0,
		lamps: !1,
		cityFromZoom: Infinity,
		opacity: Math.min(e.opacity, O)
	};
}
function la(e, t = 1) {
	let n = e;
	for (let e = 0; e < t && n.length >= 4; e++) {
		let e = [];
		for (let t = 0; t < n.length - 1; t++) {
			let [r, i] = n[t], [a, o] = n[t + 1];
			e.push([.75 * r + .25 * a, .75 * i + .25 * o], [.25 * r + .75 * a, .25 * i + .75 * o]);
		}
		e.push(e[0]), n = e;
	}
	return n;
}
var k = [], ua = (e) => e.trim().toLowerCase();
function da(e) {
	let t = (e ?? []).map(ua).filter(Boolean);
	t.length === k.length && t.every((e, t) => e === k[t]) || (k = t);
}
var fa = (e) => k.includes(ua(e)), pa = "apa-z26", ma = (e) => new URLSearchParams(e ?? "").getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim().toLowerCase()), ha = (e) => ma(e).includes(pa), ga = typeof location < "u" ? {
	on: ha(location.search),
	demo: ((e) => ha(e) && ma(e).includes("apa-z26-demo"))(location.search)
} : {
	on: !1,
	demo: !1
}, _a = () => ga.on || fa("apa-z26"), va = () => ga.demo, ya = [
	{
		from: 0,
		to: .5,
		en: "under 0.5 m",
		ro: "sub 0,5 m"
	},
	{
		from: .5,
		to: 1,
		en: "0.5 to 1 m",
		ro: "0,5 - 1 m"
	},
	{
		from: 1,
		to: 2,
		en: "1 to 2 m",
		ro: "1 - 2 m"
	},
	{
		from: 2,
		to: null,
		en: "over 2 m",
		ro: "peste 2 m"
	}
], ba = (e) => {
	let t = ya[e];
	return t ? t.to === null ? t.from : (t.from + t.to) / 2 : 0;
}, xa = {
	enabled: !1,
	c0: "#bdd7e7",
	c1: "#6baed6",
	c2: "#3182bd",
	c3: "#08519c",
	unknown: "#8a9099",
	absorb: 1.2,
	opacityMin: .65,
	opacityMax: O,
	reflectBase: .08,
	reflect: .22,
	reflectMax: .25,
	waves: .2,
	ripple: .3,
	glint: .15,
	city: !1,
	bank: 4,
	bankColor: "#2b2f33",
	bankOpacity: .28,
	quality: "auto"
}, A = (e) => Math.min(1, Math.max(0, e));
function Sa(e, t) {
	let n = Math.min(O, A(t.opacityMax)), r = Math.min(n, A(t.opacityMin));
	return e >= 0 && e < 4 ? r + (n - r) * (1 - Math.exp(-Math.max(0, t.absorb) * ba(e))) : r;
}
var Ca = {
	0: {
		waves: 1,
		ripple: 1,
		glint: 1,
		mirrorSky: !0,
		targetScale: 1 / 2,
		frameSkip: 1,
		note: "full: mirrored sky at half resolution, waves, ripples, glint"
	},
	1: {
		waves: 1,
		ripple: 0,
		glint: 1,
		mirrorSky: !0,
		targetScale: 1 / 3,
		frameSkip: 2,
		note: "mirror at a third, every second frame; no ripples"
	},
	2: {
		waves: .5,
		ripple: 0,
		glint: .5,
		mirrorSky: !0,
		targetScale: 1 / 4,
		frameSkip: 3,
		note: "mirror at a quarter, every third frame; half the waves and the glint"
	},
	3: {
		waves: 0,
		ripple: 0,
		glint: 0,
		mirrorSky: !1,
		targetScale: 1 / 4,
		frameSkip: 4,
		note: "lite: flat surface, analytic sky, no glint; the depth classes and their opacity as at full quality"
	}
};
function wa(e, t = "auto") {
	return t === "full" ? 0 : t === "lite" ? 3 : Math.max(0, Math.min(3, Math.round(Number.isFinite(e) ? e : 0)));
}
function Ta(e, t = {}) {
	let n = wa(t.level ?? 0, e.quality), r = Ca[n], i = A(e.reflectMax);
	return {
		tier: n,
		ramp: [
			e.c0,
			e.c1,
			e.c2,
			e.c3,
			e.unknown
		],
		alpha: [
			0,
			1,
			2,
			3,
			4
		].map((t) => +Sa(t, e).toFixed(4)),
		reflectBase: Math.min(i, A(e.reflectBase)),
		reflect: Math.min(i, A(e.reflect)),
		reflectMax: i,
		waves: A(e.waves) * r.waves,
		ripple: A(e.ripple) * r.ripple,
		glint: A(e.glint) * r.glint,
		city: e.city && n < 3,
		mirrorSky: r.mirrorSky,
		targetScale: r.targetScale,
		frameSkip: r.frameSkip,
		still: !!t.reduced
	};
}
var Ea = (e, t) => t ? 0 : e, Da = (e, t) => 2 ** e / (78271.51696 * Math.cos(t * Math.PI / 180)), Oa = "od:flood-water-bank";
function ka(e, t, n) {
	if (!(t.bank > 0) || !(t.bankOpacity > 0)) return null;
	let r = (e, r) => +(t.bank * r * Da(e, n)).toFixed(3), i = (e) => [
		"interpolate",
		["exponential", 2],
		["zoom"],
		10,
		r(10, e),
		22,
		r(22, e)
	];
	return {
		id: Oa,
		type: "line",
		source: Ui,
		"source-layer": Ui,
		filter: [
			"==",
			["get", "rp"],
			e
		],
		layout: { "line-join": "round" },
		paint: {
			"line-color": t.bankColor,
			"line-opacity": A(t.bankOpacity),
			"line-width": i(1),
			"line-blur": i(.6),
			"line-offset": i(-.5)
		}
	};
}
var Aa = {
	enabled: !1,
	labels: []
};
function ja(t, n, r) {
	let i = t?.leaderLabels;
	if (!i?.enabled || !Array.isArray(i.labels)) return [];
	let a = [];
	for (let t of i.labels) {
		let i = t?.text?.[n], o = t?.at;
		if (typeof i != "string" || !Array.isArray(o) || o.length < 2 || !Number.isFinite(o[0]) || !Number.isFinite(o[1])) continue;
		let s = e(i, r, n, null).trim();
		s && !/\{[\w-]+\.[\w-]+\}/.test(s) && a.push({
			at: [o[0], o[1]],
			text: s,
			dx: Number.isFinite(t.dx) ? t.dx : 0,
			dy: Number.isFinite(t.dy) ? t.dy : 0
		});
	}
	return a;
}
var Ma = (e, t, n) => e.x < t.x + t.w + n && t.x < e.x + e.w + n && e.y < t.y + t.h + n && t.y < e.y + e.h + n, j = (e, t, n) => Math.min(n, Math.max(t, e));
function Na(e, t, n, r) {
	let i = e.map((e, t) => ({
		it: e,
		i: t
	})).filter(({ it: e }) => e.anchor && e.anchor[0] >= t.x && e.anchor[0] <= t.x + t.w && e.anchor[1] >= t.y && e.anchor[1] <= t.y + t.h && e.w <= n.w && e.h <= n.h);
	i.sort((e, t) => e.it.anchor[1] - t.it.anchor[1] || e.it.anchor[0] - t.it.anchor[0] || e.i - t.i);
	let a = i.map(({ it: e }) => ({
		x: e.anchor[0],
		y: e.anchor[1],
		w: 0,
		h: 0
	})), o = [], s = (e) => e.x >= n.x - 1e-9 && e.y >= n.y - 1e-9 && e.x + e.w <= n.x + n.w + 1e-9 && e.y + e.h <= n.y + n.h + 1e-9 && !o.some((t) => Ma(e, t.box, r)) && !a.some((t) => Ma(e, t, r));
	for (let { it: e, i: t } of i) {
		let [i, c] = e.anchor, l = null;
		for (let t of e.dx === 0 ? [0] : [e.dx, -e.dx]) {
			let u = j(t < 0 ? i + t - e.w : t > 0 ? i + t : i - e.w / 2, n.x, n.x + n.w - e.w), d = j(c + e.dy - e.h / 2, n.y, n.y + n.h - e.h), f = [d];
			for (let t of [...o.map((e) => e.box), ...a]) u < t.x + t.w + r && t.x < u + e.w + r && f.push(t.y + t.h + r, t.y - r - e.h);
			f.sort((e, t) => Math.abs(e - d) - Math.abs(t - d));
			let p = f.find((t) => s({
				x: u,
				y: t,
				w: e.w,
				h: e.h
			}));
			if (p !== void 0) {
				l = {
					x: u,
					y: p,
					w: e.w,
					h: e.h
				};
				break;
			}
		}
		l && o.push({
			i: t,
			box: l,
			anchor: [i, c],
			from: [j(i, l.x, l.x + l.w), j(c, l.y, l.y + l.h)]
		});
	}
	return o;
}
function Pa(e, t) {
	if (!(e > 0) || !(t > 0) || e < t) return null;
	let n = Math.max(1, Math.round(e / t));
	return {
		dash: [0, e / n],
		count: n + 1
	};
}
var Fa = {
	enabled: !1,
	speed: 8,
	start: 0,
	pWidth: 1.6,
	sWidth: 3.2,
	alpha: .9,
	tick: .4,
	stillAt: 46,
	labels: !0,
	clock: !1,
	pColor: "",
	sColor: "",
	rings: !0,
	cityKm: !0,
	chartCursor: !0,
	bands: !1,
	bandNear: .22,
	bandFar: .05,
	bandLegend: !0,
	run: 0,
	focus: !1,
	focusHold: 1.2,
	focusKm: 100,
	focusOnly: ""
}, Ia = (e, t) => t.start + (t.run && t.run > 0 ? Math.min(e, t.run) : e) * t.speed;
function La(e, t, n) {
	return e.length < 2 ? null : He(e.map((e) => e.km), e.map((e) => t === "p" ? e.p_s : e.s_s), n);
}
function Ra(e, t, n, r = !1) {
	let i = Ue(e.p_s, e.s_s);
	if (r) return {
		phase: "s",
		lit: 0,
		label: !0,
		sp: i
	};
	let a = Math.max(.001, n.tick * n.speed), o = t >= e.s_s ? t - e.s_s : t >= e.p_s ? t - e.p_s : Infinity;
	return {
		phase: t >= e.s_s ? "s" : t >= e.p_s ? "p" : "none",
		lit: Math.max(0, 1 - o / a),
		label: t >= e.s_s,
		sp: i
	};
}
var za = 6371.0088, M = Math.PI / 180;
function Ba(e, t, n, r) {
	let i = r / za, a = n * M, o = t * M, s = e * M, c = Math.asin(Math.sin(o) * Math.cos(i) + Math.cos(o) * Math.sin(i) * Math.cos(a));
	return [(s + Math.atan2(Math.sin(a) * Math.sin(i) * Math.cos(o), Math.cos(i) - Math.sin(o) * Math.sin(c))) / M, c / M];
}
var Va = [
	100,
	200,
	300,
	400
], Ha = (e, t, n) => t <= 1 ? n.bandNear : n.bandNear + (n.bandFar - n.bandNear) * e / (t - 1);
function Ua(e, t, n, r = !1) {
	return r ? 1 : e === null ? 0 : Math.min(1, Math.max(0, (e - t) / Math.max(1e-9, n - t)));
}
var Wa = (e) => e === "ro" ? "Distanța față de epicentru" : "Distance from the epicenter";
function Ga(e, t = Va) {
	return t.map((n, r) => ({
		from: r ? t[r - 1] : 0,
		to: n,
		tint: Ha(r, t.length, e),
		label: `${r ? t[r - 1] : 0}-${n} km`
	}));
}
function Ka(e, t, n) {
	let r = `${e.name[n]} ${Math.round(e.epi_km)} km`;
	return e.pClock && e.sClock && t.phase ? t.phase === "s" ? `${r} · S ${e.sClock}` : t.phase === "p" ? `${r} · P ${e.pClock}` : r : t.label ? `${r} · S-P ${t.sp} s` : r;
}
var qa = (e, t) => `${e.name[t]} ${Math.round(e.epi_km)} km`;
function N(e, t, n = !1) {
	return Math.max(0, Math.floor(n || e === null ? t.stillAt : Ia(e, t)));
}
function Ja(e, t) {
	let n = /* @__PURE__ */ new Set([N(null, e, !0)]);
	for (let r = N(0, e); r <= N(t, e); r++) n.add(r);
	return [...n].sort((e, t) => e - t);
}
var Ya = (e) => `${e} s`, Xa = (e, t) => t === "ro" ? `${Math.floor(e)} s de la producere` : `${Math.floor(e)} s from the start`, Za = null;
function Qa(e) {
	let t = e !== Za;
	if (Za = e, t) for (let t of $a) t(e);
}
var $a = /* @__PURE__ */ new Set(), eo = null, to = () => eo, no = (e, t) => e.x < t.x + t.w && t.x < e.x + e.w && e.y < t.y + t.h && t.y < e.y + e.h;
function ro(e, t, n, r, i, a) {
	let o = e.map((e) => ({
		x: e.px - r * .6,
		y: e.py - r * .6,
		w: r * 1.2,
		h: r * 1.2
	})), s = [...t];
	return e.map((e, t) => {
		for (let c of [!1, !0]) for (let l of e.texts) {
			let u = c ? i : r, d = e.h ?? n, f = e.h !== void 0 && e.h > n ? [
				{
					x: e.px - l.w / 2,
					y: e.py + u,
					w: l.w,
					h: d
				},
				{
					x: e.px + u,
					y: e.py - n / 2,
					w: l.w,
					h: d
				},
				{
					x: e.px - u - l.w,
					y: e.py - n / 2,
					w: l.w,
					h: d
				},
				...c ? [{
					x: e.px + u * .7,
					y: e.py + u * .7,
					w: l.w,
					h: d
				}, {
					x: e.px - u * .7 - l.w,
					y: e.py + u * .7,
					w: l.w,
					h: d
				}] : []
			] : [
				...e.sideFirst ? [{
					x: e.px + u,
					y: e.py - d / 2,
					w: l.w,
					h: d
				}, {
					x: e.px - u - l.w,
					y: e.py - d / 2,
					w: l.w,
					h: d
				}] : [],
				{
					x: e.px - l.w / 2,
					y: e.py - u - d,
					w: l.w,
					h: d
				},
				{
					x: e.px - l.w / 2,
					y: e.py + u,
					w: l.w,
					h: d
				},
				{
					x: e.px + u,
					y: e.py - d / 2,
					w: l.w,
					h: d
				},
				{
					x: e.px - u - l.w,
					y: e.py - d / 2,
					w: l.w,
					h: d
				},
				...c ? [
					{
						x: e.px + u * .7,
						y: e.py - u * .7 - d,
						w: l.w,
						h: d
					},
					{
						x: e.px - u * .7 - l.w,
						y: e.py - u * .7 - d,
						w: l.w,
						h: d
					},
					{
						x: e.px + u * .7,
						y: e.py + u * .7,
						w: l.w,
						h: d
					},
					{
						x: e.px - u * .7 - l.w,
						y: e.py + u * .7,
						w: l.w,
						h: d
					}
				] : []
			];
			for (let r of f) {
				if (a && (r.x < a.x || r.y < a.y || r.x + r.w > a.x + a.w || r.y + r.h > a.y + a.h)) continue;
				let i = e.h !== void 0 && e.h > n ? {
					...r,
					h: n
				} : r;
				if (!(s.some((e) => no(e, r)) || o.some((e, n) => n !== t && no(e, i)))) return s.push(i), {
					text: l.text,
					box: r,
					leader: c
				};
			}
		}
		return null;
	});
}
var io = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, ao = (e, t) => `${e} · ${t}`;
function oo(e, t) {
	let n = t.run > 0 ? t.start + t.run * t.speed : Infinity, r = (t.focusOnly ?? "").split(",").map((e) => e.trim()).filter(Boolean), i = r.length ? r : null, a = e.filter((e) => i ? i.includes(e.id) : e.epi_km >= t.focusKm).map((e) => ({
		id: e.id,
		at: e.s_s <= n ? e.s_s : e.p_s <= n ? n : NaN
	})).filter((e) => Number.isFinite(e.at)).sort((e, t) => e.at - t.at), o = [];
	for (let e of a) {
		let n = Math.max((e.at - t.start) / Math.max(.001, t.speed), o.length ? o[o.length - 1].to : 0, 0);
		o.push({
			id: e.id,
			from: n,
			to: n + Math.max(.3, t.focusHold)
		});
	}
	return o;
}
function so(e, t) {
	if (t === null) return null;
	let n = e.find((e) => t >= e.from && t < e.to);
	return n ? {
		id: n.id,
		alpha: io((t - n.from) / .2) * (1 - io((t - (n.to - .2)) / .2))
	} : null;
}
function co(e, t) {
	let n = Math.round(e);
	return (t === "ro" ? [
		"nesimțit",
		"slab",
		"ușor",
		"moderat",
		"puternic",
		"foarte puternic"
	] : [
		"not felt",
		"weak",
		"light",
		"moderate",
		"strong",
		"very strong"
	])[n <= 1 ? 0 : n <= 3 ? 1 : n === 4 ? 2 : n === 5 ? 3 : n === 6 ? 4 : 5];
}
function lo(e, t) {
	let n = Ue(e.p_s, e.s_s), r = Math.round(e.epi_km), i = [e.name[t]];
	return e.pClock && e.sClock && i.push(`P ${e.pClock} · S ${e.sClock}`), i.push(t === "ro" ? `${r} km de la epicentru · ${n} s între unde` : `${r} km from the epicenter · ${n} s between waves`), typeof e.cdi == "number" && (e.cdiN ?? 0) >= 5 && !e.few && i.push(t === "ro" ? `simțit: ${co(e.cdi, t)}, ${e.cdiN} raportări` : `felt: ${co(e.cdi, t)}, ${e.cdiN} reports`), i;
}
function uo(e, t, n, r = 0) {
	return e.x + e.w <= t ? e.x + e.w - r - n : e.x >= t ? e.x + r : Math.min(e.x + e.w - r - n, Math.max(e.x + r, t - n / 2));
}
var fo = {
	enabled: !1,
	size: 1.5,
	lead: .4,
	run: 3,
	rise: .25,
	fall: .9,
	glow: .3,
	halo: 2.4,
	rest: .85,
	few: .38,
	breath: .12,
	period: 2.4,
	ring: 22,
	labels: !1,
	legend: !0,
	hideCells: !0,
	circles: !0,
	circleSize: 2.6,
	appear: .35,
	outline: 1,
	fill: .9,
	fewFill: .14,
	today: !0,
	todayAt: .1,
	frozen: !1,
	dim: 1,
	hearts: !1,
	beat: 0,
	beatPeriod: 1.6,
	groundDim: 1,
	shadeWords: !0,
	cityLabels: !1,
	flame: 0
}, po = (e) => e.circles && e.circleSize ? e.circleSize : e.size, mo = [], ho = () => mo, go = (e, t) => (t === "ro" ? [
	"abia simțit",
	"slab",
	"slab, clar în interior",
	"ușor",
	"moderat și peste"
] : [
	"barely felt",
	"weak",
	"weak, clearly indoors",
	"light",
	"moderate and up"
])[Math.min(4, Math.max(0, e))], _o = null, vo = () => _o, yo = (e, t, n) => {
	let r = 2 ** -n;
	return [t[0] + (e[0] - t[0]) * r, t[1] + (e[1] - t[1]) * r];
}, bo = null, xo = () => bo, P = (() => {
	let e = [];
	for (let t = 0; t < 48; t++) {
		let n = t / 48 * 2 * Math.PI;
		e.push([16 * Math.sin(n) ** 3, 13 * Math.cos(n) - 5 * Math.cos(2 * n) - 2 * Math.cos(3 * n) - Math.cos(4 * n)]);
	}
	let t = e.map((e) => e[1]), n = (Math.min(...t) + Math.max(...t)) / 2, r = e.map(([e, t]) => [e, t - n]);
	return r.push([...r[0]]), r;
})(), So = Math.abs(P.slice(0, -1).reduce((e, t, n) => e + t[0] * P[n + 1][1] - P[n + 1][0] * t[1], 0)) / 2, Co = (e) => e * Math.sqrt(Math.PI / So), wo = (e, t, n, r = 1) => {
	let i = Co(n);
	return P.map(([n, a]) => [e + i * n, t + r * i * a]);
};
function To(e, t = [
	1,
	10,
	100
]) {
	return t.map((t) => ({
		n: t,
		r: po(e) * Math.sqrt(t)
	}));
}
var Eo = (e, t = !1, n = !1) => e === "ro" ? {
	law: "Aria = numărul de raportări",
	few: t && n ? "doar contur: sub 5 raportări" : t ? "cerc gol: sub 5 raportări" : "mai pal: sub 5 raportări",
	caveat: "Raportat de oameni, nu măsurat"
} : {
	law: "Area = number of reports",
	few: t && n ? "outline only: fewer than 5 reports" : t ? "hollow: fewer than 5 reports" : "fainter: fewer than 5 reports",
	caveat: "Reported by people, not measured"
}, Do = null;
function Oo(e) {
	let t = e !== Do;
	if (Do = e, t) for (let t of ko) t(e);
}
var ko = /* @__PURE__ */ new Set(), Ao = {
	enabled: !1,
	spacing: 25,
	color: "#eff0f2",
	opacity: 1,
	width: 1,
	mode: "lines"
};
function jo(e, t, n = 160) {
	let r = (e[1] + e[3]) / 2, i = t / 110574, a = t / (111320 * Math.cos(r * Math.PI / 180)), o = 1;
	for (; ((e[2] - e[0]) / (a * o) > n || (e[3] - e[1]) / (i * o) > n) && o < 64;) o *= 2;
	if ((e[2] - e[0]) / (a * o) > n) return null;
	let s = a * o, c = i * o, l = [];
	for (let t = Math.ceil(e[0] / s) * s; t <= e[2]; t += s) l.push([[t, e[1]], [t, e[3]]]);
	for (let t = Math.ceil(e[1] / c) * c; t <= e[3]; t += c) l.push([[e[0], t], [e[2], t]]);
	return l;
}
function Mo(e, t, n = 120) {
	let r = jo(e, t, n);
	if (!r) return null;
	let i = r.filter((e) => e[0][0] === e[1][0]).map((e) => e[0][0]), a = r.filter((e) => e[0][1] === e[1][1]).map((e) => e[0][1]);
	return i.flatMap((e) => a.map((t) => [e, t]));
}
function No(e) {
	let t = e.detail ?? "schematic";
	if (t === "schematic") return e;
	let n = {
		...e,
		bridges: {
			...e.bridges,
			enabled: !e.bridges.never
		},
		helipads: {
			...e.helipads,
			enabled: !0
		}
	};
	return e.facades && (n.facades = {
		...e.facades,
		enabled: !0,
		types: !0
	}), (t === "street" || t === "max") && Object.assign(n, {
		streetLamps: {
			...e.streetLamps,
			enabled: !0
		},
		furniture: !0,
		crossings: !0,
		shopFronts: {
			...e.shopFronts,
			enabled: !0
		},
		...e.shopSigns ? { shopSigns: {
			...e.shopSigns,
			enabled: !0
		} } : {}
	}), t === "max" && e.realismMax && (n.realismMax = {
		...e.realismMax,
		enabled: !0
	}), n;
}
var Po = {
	enabled: !1,
	areas: [],
	strength: .5,
	delay: .4,
	seconds: 2.5
}, Fo = [
	{
		id: "fx:tree-hero-forest",
		of: "od:copaci-padure",
		before: "od:copaci-coroane-glow"
	},
	{
		id: "fx:tree-hero-crowns",
		of: "od:copaci-coroane",
		before: "od:copaci-glow"
	},
	{
		id: "fx:tree-hero-trees",
		of: "od:copaci-halo",
		before: "od:copaci"
	}
];
function Io(e, t, n = !1) {
	return !e.enabled || n || !(e.seconds > 0) ? 1 : se((t - Math.max(0, e.delay)) / e.seconds);
}
function Lo(e, t, n = !1) {
	let r = oe(e, t), i = r?.fx.treeHero;
	return !r || !i?.enabled ? 1 : Io({
		...Po,
		...i,
		enabled: !0
	}, r.into, n);
}
var Ro = (e, t) => Math.min(1, Math.max(0, e.strength)) * Math.min(1, Math.max(0, t));
function zo(e) {
	let t = (e ?? []).filter((e) => Array.isArray(e) && e.length >= 3 && e.every((e) => Number.isFinite(e)) && e[2] > 0 && Math.abs(e[1]) < 85);
	return t.length ? {
		type: "MultiPolygon",
		coordinates: t.map(([e, t, n]) => {
			let r = 1 / (111320 * Math.cos(t * Math.PI / 180)), i = [];
			for (let a = 0; a < 48; a++) {
				let o = a / 48 * 2 * Math.PI;
				i.push([e + Math.cos(o) * n * r, t + Math.sin(o) * n * 9043717329571148e-21]);
			}
			return i.push(i[0]), [i];
		})
	} : null;
}
function Bo(e, t) {
	let n = zo(t), r = n ? ["within", n] : null;
	return e && r ? [
		"all",
		e,
		r
	] : e ?? r ?? null;
}
var Vo = 1, Ho = null, Uo = () => Vo;
function Wo(e) {
	let t = Math.min(1, Math.max(0, e));
	t !== Vo && (Vo = t, Ho?.(t));
}
function Go(e) {
	Ho = e;
}
var Ko = 6371e3, qo = .57, Jo = {
	enabled: !1,
	color: "#e8a865",
	maxDepth: 4
};
function Yo(e, t = 4) {
	let n = -(e + qo);
	if (n <= 0) return 0;
	if (n > t) return null;
	let r = n * Math.PI / 180;
	return Ko * r * r / 2;
}
var Xo = {
	enabled: !1,
	title: "",
	sentence: "",
	style: "glass"
}, Zo = (e) => e ? [1] : [1, -1], Qo = {
	enabled: !1,
	tramEvery: 420,
	busEvery: 650,
	bikeEvery: 70,
	tramSpeed: 5.5,
	busSpeed: 7,
	bikeSpeed: 4.4,
	carShare: 1,
	minZoom: 15
}, $o = 9.6, es = .6, ts = 29.999999999999996, ns = (e) => e - Math.floor(e), F = (e, t) => ns(Math.sin(e * 127.1 + t * 311.7) * 43758.5453), rs = [
	["#7d8186", .24],
	["#e6e7e4", .22],
	["#1c1e21", .19],
	["#b3b6b9", .12],
	["#253552", .1],
	["#7a1f1f", .06],
	["#2f3d33", .04],
	["#b9ad96", .03]
];
function is(e) {
	let t = 0;
	for (let [n, r] of rs) if (t += r, e < t) return n;
	return rs[0][0];
}
function as(e, t, n) {
	let r = 3 + Math.floor(F(e, 5.3) * 6), i = Math.floor((t + F(e, 7.1) * r) / r);
	return F(e * 13 + i, 2.9) < .5 ? Math.min(.95, n * 2) : 0;
}
var os = (e, t) => (F(e, 9.7) - .5) * .35 * t;
function ss(e, t = .75) {
	let n = e.filter((e) => e.length >= 2).map((e) => e.slice()), r = (e, n) => Math.abs(e[0] - n[0]) <= t && Math.abs(e[1] - n[1]) <= t, i = [];
	for (; n.length;) {
		let e = n.shift();
		for (let t = !0; t;) {
			t = !1;
			for (let i = 0; i < n.length; i++) {
				let a = n[i], o = e[e.length - 1], s = e[0];
				if (r(o, a[0])) e = e.concat(a.slice(1));
				else if (r(o, a[a.length - 1])) e = e.concat(a.slice(0, -1).reverse());
				else if (r(s, a[a.length - 1])) e = a.slice(0, -1).concat(e);
				else if (r(s, a[0])) e = a.slice(1).reverse().concat(e);
				else continue;
				n.splice(i, 1), t = !0;
				break;
			}
		}
		i.push(e);
	}
	return i;
}
function cs(e, t, n) {
	let r = [0];
	for (let t = 1; t < e.length; t++) r.push(r[t - 1] + Math.hypot(e[t][0] - e[t - 1][0], e[t][1] - e[t - 1][1]));
	return {
		pts: e,
		at: r,
		length: r[r.length - 1],
		seed: t,
		z: n
	};
}
function ls(e, t, n = 0, r = 1) {
	let i = r === 1 ? t : e.length - t, a = 1;
	for (; a < e.at.length - 1 && e.at[a] < i;) a++;
	let [o, s] = e.pts[a - 1], [c, l] = e.pts[a], u = Math.max(1e-6, e.at[a] - e.at[a - 1]), d = Math.min(1, Math.max(0, (i - e.at[a - 1]) / u)), f = (c - o) / u * r, p = (l - s) / u * r, m = e.z ? (e.z[a - 1] ?? 0) + ((e.z[a] ?? 0) - (e.z[a - 1] ?? 0)) * d : 0;
	return {
		x: o + (c - o) * d + p * n,
		y: s + (l - s) * d - f * n,
		z: m,
		heading: Math.atan2(p, f)
	};
}
function us(e, t, n, r, i, a) {
	if (t <= 0 || e < a * 3) return [];
	let o = Math.max(+(e > t / 2), Math.round(e / t)), s = [], c = n * (.85 + .3 * F(i, 1.7));
	for (let t = 0; t < o; t++) {
		let n = (((t + .6 * (F(i * 31 + t, 4.1) - .5)) * (e / o) + r * c) % e + e) % e;
		n < a || n > e - a || s.push(n);
	}
	return s;
}
var ds = {
	enabled: !1,
	from: "#e8337a",
	to: "#3a2a9c"
}, fs = {
	enabled: !1,
	cell: 10,
	color: "#39ff6a"
}, ps = {
	vignette: 0,
	vignetteRadius: .55,
	vignetteLive: !1,
	grain: 0,
	warmth: 0,
	exposure: 1,
	lut: "",
	live: !1,
	tone: "",
	toneExposure: 1.4,
	toneMix: .6,
	suppressGreen: 0
}, I = [
	{
		depth: 0,
		horizon: "#5b7682",
		zenith: "#24476b"
	},
	{
		depth: 3,
		horizon: "#2d4954",
		zenith: "#16334d"
	},
	{
		depth: 6,
		horizon: "#1d3340",
		zenith: "#0f243a"
	},
	{
		depth: 12,
		horizon: "#0f1b26",
		zenith: "#08121e"
	},
	{
		depth: 18,
		horizon: "#060a10",
		zenith: "#03060b"
	}
], L = (e, t, n) => {
	let r = _(e), i = _(t);
	return `#${r.map((e, t) => Math.round(e + (i[t] - e) * n).toString(16).padStart(2, "0")).join("")}`;
};
function ms(e) {
	if (e >= 0) return null;
	let t = Math.min(18, -e), n = 1;
	for (; n < I.length - 1 && I[n].depth < t;) n++;
	let r = I[n - 1], i = I[n], a = (t - r.depth) / (i.depth - r.depth);
	return {
		horizon: L(r.horizon, i.horizon, a),
		zenith: L(r.zenith, i.zenith, a)
	};
}
var R = [
	{
		alt: 0,
		horizon: "#f08a45",
		zenith: "#5d6f9e",
		fog: "#e49a62"
	},
	{
		alt: 3,
		horizon: "#f39d55",
		zenith: "#6479a8",
		fog: "#e8aa74"
	},
	{
		alt: 6,
		horizon: "#f2b878",
		zenith: "#6886b8",
		fog: "#e2bf98"
	},
	{
		alt: 10,
		horizon: "#e8d3b4",
		zenith: "#6a93c8",
		fog: "#d8d0c2"
	},
	{
		alt: 15,
		horizon: "#d7e3ec",
		zenith: "#5a8cc8",
		fog: "#cdd8df"
	},
	{
		alt: 30,
		horizon: "#cfe0ee",
		zenith: "#4479be",
		fog: "#c6d5e0"
	},
	{
		alt: 60,
		horizon: "#cadff0",
		zenith: "#3a6fb8",
		fog: "#c2d3e1"
	}
];
function hs(e) {
	let t = Math.max(0, Math.min(60, e)), n = 1;
	for (; n < R.length - 1 && R[n].alt < t;) n++;
	let r = R[n - 1], i = R[n], a = Math.min(1, Math.max(0, (t - r.alt) / (i.alt - r.alt)));
	return {
		horizon: L(r.horizon, i.horizon, a),
		zenith: L(r.zenith, i.zenith, a),
		fog: L(r.fog, i.fog, a)
	};
}
var z = {
	enabled: !1,
	from: "06:35",
	to: "07:45",
	seconds: 0,
	reach: 2600,
	width: 900,
	tail: 1800,
	warm: "#ffb46b",
	warmStrength: .3,
	day: "#c9bfb2",
	dayStrength: .13,
	anchor: null,
	below: "od:energie-acoperisuri",
	light: !0,
	sky: !0,
	shadowFade: !0,
	dimLights: !0,
	dust: !1,
	rays: !1,
	solarpunk: !1
};
function gs(e) {
	let t = e?.fx?.sunriseFront;
	return t && typeof t == "object" && !Array.isArray(t) ? {
		...z,
		...t
	} : { ...z };
}
var B = (e) => Math.min(1, Math.max(0, e)), V = (e, t, n) => {
	let r = B((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, _s = (e) => String(e).padStart(2, "0"), H = (e) => Date.parse(`${e.length === 16 ? `${e}:00` : e}Z`), vs = (e, t) => H(e.length <= 5 ? `${t.slice(0, 10)}T${e}` : e);
function ys(e, t) {
	let n = vs(e.from, t), r = vs(e.to, t);
	return {
		from: n,
		to: Math.max(r, n + 6e4)
	};
}
function bs(e, t) {
	let n = Ce(`${t.slice(0, 10)}T12:00`, e.timezone), r = be(n, e.center[1], e.center[0]).sunrise;
	if (!(r instanceof Date) || Number.isNaN(r.getTime())) return null;
	let i = we(r, e.timezone), a = r.getUTCSeconds(), o = `${_s(i.hours)}:${_s(i.minutes)}:${_s(a)}`, s = xe(r, e.center[1], e.center[0]).azimuth;
	return {
		instant: r,
		local: o,
		ms: H(`${i.date}T${o}`) + r.getUTCMilliseconds(),
		azimuth: (s % 360 + 360) % 360
	};
}
function xs(e, t) {
	let n = (/* @__PURE__ */ new Date(Math.floor(t / 6e4) * 6e4)).toISOString().slice(0, 16), r = xe(new Date(Ce(n, e.timezone).getTime() + t % 6e4), e.center[1], e.center[0]);
	return {
		altitude: r.altitude,
		azimuth: (r.azimuth % 360 + 360) % 360
	};
}
function U(e, t, n = !1) {
	return n ? +(t >= e.from) : B((t - e.from) / (e.to - e.from));
}
function Ss(e, t) {
	if (t === null) return 1;
	let n = (t - e.from) / (e.to - e.from);
	return n > .05 && n < .95 ? Math.min(2.5, Math.max(.5, Math.log(.5) / Math.log(n))) : 1;
}
var Cs = (e, t, n) => -n + 2 * n * B(e) ** +t;
function ws(e) {
	let t = e * Math.PI / 180;
	return [-Math.sin(t), -Math.cos(t)];
}
var Ts = (e) => {
	let t = _(e) ?? [
		0,
		0,
		0
	];
	return [
		t[0] / 255,
		t[1] / 255,
		t[2] / 255
	];
}, Es = (e, t, n) => [
	e[0] + (t[0] - e[0]) * n,
	e[1] + (t[1] - e[1]) * n,
	e[2] + (t[2] - e[2]) * n
];
function Ds(e, t, n, r = {}) {
	if (!e.enabled || !Number.isFinite(n)) return null;
	let i = new Date(n).toISOString().slice(0, 16), a = ys(e, i), o = bs(t, i), s = r.reduced ? U(a, n, !0) : r.p === void 0 ? U(a, n) : B(r.p);
	if (s <= 0) return null;
	let c = xs(t, n), l = o?.azimuth ?? c.azimuth, u = V(.9, 1, s), d = Es(Ts(e.warm), Ts(e.day), V(2, 12, c.altitude)), f = e.warmStrength * (1 - u), p = Ts(e.warm);
	return {
		p: s,
		position: Cs(s, Ss(a, o?.ms ?? null), e.reach),
		dir: ws(l),
		azimuth: l,
		altitude: c.altitude,
		all: u,
		warm: [
			p[0] * f,
			p[1] * f,
			p[2] * f
		],
		lift: [
			d[0] * e.dayStrength,
			d[1] * e.dayStrength,
			d[2] * e.dayStrength
		],
		width: Math.max(1, e.width),
		tail: Math.max(1, e.tail)
	};
}
var Os = {
	from: -6,
	real: 1.5
}, W = (e, t, n) => {
	let r = _(e) ?? [
		0,
		0,
		0
	], i = _(t) ?? [
		0,
		0,
		0
	];
	return `#${r.map((e, t) => Math.round(e + (i[t] - e) * n).toString(16).padStart(2, "0")).join("")}`;
};
function ks(e, t, n) {
	let r = V(Os.from, Os.real, e), i = (n.position[1] - t.position[1] + 540) % 360 - 180, a = (e, t) => e + (t - e) * r;
	return {
		position: [
			a(t.position[0], n.position[0]),
			(t.position[1] + i * r + 360) % 360,
			a(t.position[2], n.position[2])
		],
		intensity: a(t.intensity, n.intensity),
		color: W(t.color, n.color, r)
	};
}
var As = (e) => 1 - V(-6, 2, e), js = (e, t) => V(t, t + 2.5, e), Ms = {
	horizon: "#ffd3b0",
	zenith: "#a9d4ee",
	fog: "#f3d9c6"
};
function Ns(e, t = !1) {
	let n;
	if (e >= 0) n = hs(e);
	else {
		let t = ms(e), r = hs(0), i = V(-8, 0, e), a = V(-4, 0, e);
		n = {
			horizon: W(t.horizon, r.horizon, i),
			zenith: W(t.zenith, r.zenith, a),
			fog: W(t.horizon, r.fog, i)
		};
	}
	if (t) {
		let t = V(-2, 6, e);
		n = {
			horizon: W(n.horizon, Ms.horizon, t),
			zenith: W(n.zenith, Ms.zenith, t),
			fog: W(n.fog, Ms.fog, t)
		};
	}
	return {
		...n,
		golden: e < 0 ? V(-6, 0, e) : 1 - V(4, 12, e)
	};
}
var Ps = (e) => V(-10, -5, e), Fs = {
	enabled: !1,
	color: "#ff9a3c",
	max: .07,
	from: -4,
	full: 1,
	easeAbove: 8,
	keep: .5
};
function Is(e, t) {
	return !t.enabled || t.max <= 0 ? 0 : t.max * V(t.from, t.full, e) * (1 - (1 - t.keep) * V(t.easeAbove, t.easeAbove + 15, e));
}
function Ls(e, t, n) {
	let r = e?.sunWarmth;
	if (!r?.enabled || !t || !n) return;
	let i = {
		...Fs,
		...r
	};
	return {
		color: i.color,
		alpha: Is(xs(t, H(n)).altitude, i)
	};
}
var Rs = {
	en: "",
	ro: ""
};
function zs(e, t) {
	let n = e?.frameNote;
	return typeof n?.[t] == "string" ? n[t] : "";
}
var Bs = (e, t) => {
	let n = 0;
	for (let r = 0; r < e.steps.length; r++) {
		if (t < n + e.steps[r].duration || r === e.steps.length - 1) return {
			i: r,
			start: n
		};
		n += e.steps[r].duration;
	}
	return {
		i: 0,
		start: 0
	};
};
function Vs(e, t) {
	if (!e.steps.length) return;
	let { i: n, start: r } = Bs(e, t), a = e.steps[n], o = a.t ?? e.t;
	if (!o) return;
	if (!a.t2) return H(o);
	let s = H(o);
	return s + (H(a.t2) - s) * i((t - r) / a.duration, a.tSlow);
}
function Hs(e, t) {
	let n = 0;
	for (let i of e.steps) {
		let a = i.t ?? e.t;
		if (a) {
			let e = H(a), o = i.t2 ? H(i.t2) : e;
			if (e >= t) return n;
			if (o >= t) return n + i.duration * r((t - e) / (o - e), i.tSlow);
		}
		n += i.duration;
	}
	return null;
}
function Us(e, t, n = !1) {
	if (!e.steps.length) return null;
	let r = e.steps[Bs(e, t).i].fx?.sunriseFront, i = Vs(e, t);
	if (!r?.enabled || i === void 0) return null;
	let a = {
		...z,
		...r
	}, o = ys(a, new Date(i).toISOString().slice(0, 16));
	if (n) return {
		clock: i,
		p: U(o, i, !0)
	};
	if (a.seconds > 0) {
		let n = Hs(e, o.from);
		return {
			clock: i,
			p: n === null ? 0 : B((t - n) / a.seconds)
		};
	}
	return {
		clock: i,
		p: U(o, i)
	};
}
var G = null, Ws = null;
function Gs(e) {
	e === G || e && G && e.clock === G.clock && e.p === G.p || (G = e, Ws?.(e));
}
var Ks = () => G;
function qs(e) {
	Ws = e;
}
function Js(e, t) {
	let n = H(e);
	return t && Math.abs(t.clock - n) <= 9e4 ? {
		clock: t.clock,
		p: t.p
	} : { clock: n };
}
var Ys = {
	enabled: !1,
	gain: .7,
	length: 26,
	lamps: !0,
	sheen: "",
	sheenGain: .06
};
function Xs(e, t) {
	let n = e.enabled ? Math.min(1, Math.max(0, t)) : 0;
	return {
		wet: n * Math.min(1.5, Math.max(0, e.gain)),
		length: Math.max(2, e.length),
		lamps: +!!e.lamps,
		sheen: e.sheen ? n * Math.max(0, e.sheenGain) : 0
	};
}
function Zs(e, t) {
	if (t) return {
		date: t.slice(0, 10),
		hours: Number(t.slice(11, 13)),
		minutes: Number(t.slice(14, 16)),
		instant: Ce(t, e.timezone)
	};
	let n = /* @__PURE__ */ new Date();
	return {
		...we(n, e.timezone),
		instant: n
	};
}
function Qs(e, t) {
	let n = xe(Zs(e, t).instant, e.center[1], e.center[0]);
	return {
		altitude: n.altitude,
		azimuth: (n.azimuth % 360 + 360) % 360
	};
}
var $s = {
	enabled: !1,
	color: "#0b1230",
	max: .45,
	dayAbove: 2,
	nightBelow: -6
}, ec = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function tc(e, t) {
	return !t.enabled || t.max <= 0 ? 0 : t.max * ec((t.dayAbove - e) / Math.max(1e-6, t.dayAbove - t.nightBelow));
}
function nc(e, t, n) {
	if (e?.enabled && t && n) return {
		color: e.color,
		alpha: tc(Qs(t, n).altitude, e)
	};
}
var rc = {
	seconds: 0,
	delay: 0
}, ic = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function ac(e, t) {
	let n = 0;
	for (let r of e.steps) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) {
			let e = r.fx?.extrusionRise;
			return !e || !(e.seconds > 0) ? null : ic((t - n - (e.delay ?? 0)) / e.seconds);
		}
		n += r.duration;
	}
	return null;
}
var oc = null, sc = null;
function cc(e) {
	e !== oc && (oc = e, sc?.(e));
}
function lc(e) {
	sc = e, e && e(oc);
}
var uc = {
	enabled: !1,
	radius: 350,
	path: [],
	seconds: 5,
	delay: .3,
	ring: 2,
	ringOpacity: .9,
	mode: "footprints",
	grow: 0,
	growSeconds: 0,
	dwell: 0
}, dc = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function fc(e, t) {
	return !(e.grow > 0) || !(e.growSeconds > 0) ? e.radius : e.radius + (e.grow - e.radius) * dc((t - e.delay - e.seconds) / e.growSeconds);
}
function pc(e, t, n = !1) {
	let r = e.path;
	if (!e.enabled || !r.length) return null;
	if (e.dwell > 0 && r.length > 1 && !n) {
		let n = r.length - 1, i = e.seconds / n, a = t - e.delay;
		for (let t = 0; t < n; t++) {
			if (a < e.dwell) return {
				lng: r[t][0],
				lat: r[t][1],
				radius: e.radius
			};
			if (a -= e.dwell, a < i) {
				let n = dc(a / i);
				return {
					lng: r[t][0] + (r[t + 1][0] - r[t][0]) * n,
					lat: r[t][1] + (r[t + 1][1] - r[t][1]) * n,
					radius: e.radius
				};
			}
			a -= i;
		}
		return {
			lng: r[n][0],
			lat: r[n][1],
			radius: e.radius
		};
	}
	if (r.length === 1 || n) {
		let [i, a] = r[n ? Math.floor((r.length - 1) / 2) : 0];
		return {
			lng: i,
			lat: a,
			radius: n ? e.radius : fc(e, t)
		};
	}
	let i = e.seconds > 0 ? dc((t - e.delay) / e.seconds) : 1, a = r.length - 1, o = i * a, s = Math.min(a - 1, Math.floor(o)), c = o - s;
	return {
		lng: r[s][0] + (r[s + 1][0] - r[s][0]) * c,
		lat: r[s][1] + (r[s + 1][1] - r[s][1]) * c,
		radius: fc(e, t)
	};
}
function mc(e, t, n = !1) {
	let r = 0;
	for (let i of e.steps) {
		let a = i === e.steps[e.steps.length - 1];
		if (t < r + i.duration || a) {
			let e = i.fx?.portal;
			return e?.enabled ? pc({
				...uc,
				...e
			}, t - r, n) : null;
		}
		r += i.duration;
	}
	return null;
}
var K, hc = null;
function gc(e) {
	e === K || e && K && e.lng === K.lng && e.lat === K.lat && e.radius === K.radius || (K = e, hc?.(e));
}
var _c = () => K;
function vc(e) {
	hc = e, e && e(K);
}
var yc = {
	enabled: !1,
	centre: [23.573, 46.763],
	radius: 2e3,
	paper: "",
	opacity: 1,
	ring: 1.5,
	ringOpacity: .85,
	labels: !1,
	reach: 1.5,
	fadeZoom: []
};
function bc(e) {
	let t = e.fadeZoom;
	return Array.isArray(t) && t.length === 2 && t[0] < t[1] ? [
		"interpolate",
		["linear"],
		["zoom"],
		t[0],
		0,
		t[1],
		e.opacity
	] : e.opacity;
}
function xc(e) {
	let [t, n] = e.centre, r = e.reach;
	return {
		outer: [
			[t - r, n - r],
			[t + r, n - r],
			[t + r, n + r],
			[t - r, n + r],
			[t - r, n - r]
		],
		hole: te(t, n, e.radius / 1e3)
	};
}
var Sc = (e) => te(e.centre[0], e.centre[1], e.radius / 1e3), Cc = (e, t) => 40075016.686 * Math.cos(e * Math.PI / 180) / (512 * 2 ** t);
function wc(e, t, n) {
	if (!n.enabled) return null;
	let r = e([n.centre[0], n.centre[1]]);
	return {
		x: r.x,
		y: r.y,
		r: n.radius / Cc(n.centre[1], t)
	};
}
var Tc = {
	seconds: 0,
	delay: 0,
	from: 0,
	to: .92
}, Ec = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function Dc(e, t) {
	let n = 0;
	for (let r of e.steps) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) {
			let e = r.fx?.sheetFade;
			if (!e || !(e.seconds > 0)) return null;
			let i = Ec((t - n - (e.delay ?? 0)) / e.seconds);
			return (e.from ?? Tc.from) + ((e.to ?? Tc.to) - (e.from ?? Tc.from)) * i;
		}
		n += r.duration;
	}
	return null;
}
var Oc = null, kc = null;
function Ac(e) {
	e !== Oc && (Oc = e, kc?.(e));
}
function jc(e) {
	kc = e, e && e(Oc);
}
var Mc = {
	factor: 1,
	seconds: 0,
	delay: 0
}, Nc = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function Pc(e, t) {
	let n = 0;
	for (let r of e.steps) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) {
			let e = r.fx?.terrainLift;
			if (!e || !(e.factor > 0) || e.factor === 1) return null;
			let i = e.seconds > 0 ? Nc((t - n - (e.delay ?? 0)) / e.seconds) : 1;
			return 1 + (e.factor - 1) * i;
		}
		n += r.duration;
	}
	return null;
}
var Fc = null, Ic = null;
function Lc(e) {
	e !== Fc && (Fc = e, Ic?.(e));
}
function Rc(e) {
	Ic = e, e && e(Fc);
}
var zc = {
	enabled: !1,
	mass: "builtup-1955",
	marks: "marks-1955",
	height: 8,
	opacity: .85,
	outline: 1,
	markSize: 2.2,
	markOpacity: .85,
	style: "ink",
	hatch: 6,
	hatchInk: .55
}, Bc = {
	ramp: "",
	radius: 1,
	intensity: 1,
	opacity: 1,
	services: "rings"
};
function Vc(e, t) {
	let n = e.ramp.split(",").map((e) => e.trim()).filter(Boolean);
	if (!n.length) return t;
	let r = n.length === 1 ? [.25, 1] : n.map((e, t) => .25 + .75 * t / (n.length - 1)), i = n.length === 1 ? [n[0], n[0]] : n;
	return [
		"interpolate",
		["linear"],
		["heatmap-density"],
		0,
		"rgba(0,0,0,0)",
		...r.flatMap((e, t) => [e, i[t]])
	];
}
function Hc(e, t) {
	return t === 1 ? e : e.map((e, n) => n >= 3 && n % 2 == 0 && typeof e == "number" ? e * t : e);
}
var Uc = {
	rows: 60,
	scale: 4,
	ramp: "",
	stagger: .03,
	cols: 220,
	lineWidth: 1.6,
	colorBy: "row",
	dark: !1,
	text: !0
}, Wc = {
	enabled: !1,
	period: 2.4,
	scale: 1,
	width: 2,
	color: "",
	count: 2
};
function Gc(e, t, n, r) {
	let i = ((e / Math.max(.1, r) + t / Math.max(1, n)) % 1 + 1) % 1;
	return {
		r: .12 + .88 * i,
		alpha: (1 - i) ** 1.6
	};
}
var Kc = () => ({
	width: 1,
	blur: 1,
	opacity: 1,
	coreWhite: .3,
	spill: .14
}), qc = (e) => ({
	dayIntensity: .25,
	dayGain: .3,
	nightIntensity: .42,
	nightColor: e?.ui?.["accent-secondary"] ?? "#39a9ff",
	hemiSky: "#9ec5e8",
	hemiGround: "#6b5a44",
	hemiIntensity: 0,
	rakingBoost: 0,
	exposure: 1,
	neutral: !1,
	moon: !1,
	minAltitude: 0
}), Jc = () => ({
	groundBlend: .6,
	horizonBlend: .75,
	skyHorizonBlend: .6,
	silhouette: 0,
	neutral: !1
}), Yc = () => ({
	storey: 3.2,
	spacing: 3,
	width: 1.4,
	height: 1.5,
	sill: .9,
	coolShare: .18,
	glow: .55,
	glowFalloff: 9,
	flicker: .15,
	farGain: 1.25,
	kelvinWarm: 0,
	kelvinCool: 0,
	shareScale: 1,
	knownOnly: !1,
	candle: !1
}), Xc = () => ({
	spacing: 30,
	pool: 14,
	poolOpacity: .22,
	head: 1.4,
	headHeight: 8
}), Zc = (e) => ({
	enabled: !0,
	color: e?.ui?.["border-strong"] ?? "#1f5a66",
	opacity: .55
}), Qc = () => ({
	exaggeration: .4,
	lowSunBoost: .35,
	module: .35,
	night: .7,
	altitude: 0,
	shadow: "",
	highlight: "",
	accent: ""
}), $c = {
	turn: .003,
	offset: .62,
	saturation: .72,
	value: .92,
	step: 15,
	maxH: 330,
	glow: 0,
	glowWidth: 10,
	emissive: 0,
	bloom: 0
}, el = (e, t, n) => Math.min(n, Math.max(t, e));
function tl(e, t, n) {
	let r = (t) => (t + e * 6) % 6, i = (e) => n - n * t * Math.max(0, Math.min(r(e), 4 - r(e), 1)), a = (e) => Math.round(el(e, 0, 1) * 255).toString(16).padStart(2, "0");
	return `#${a(i(5))}${a(i(3))}${a(i(1))}`;
}
function nl(e, t = $c) {
	return tl(((t.offset + Math.max(0, e) * t.turn) % 1 + 1) % 1, el(t.saturation, 0, 1), el(t.value, 0, 1));
}
function rl(e = $c) {
	let t = Math.max(1, e.step), n = Math.max(t, e.maxH), r = [];
	for (let i = 0; i <= n; i += t) r.push(i, nl(i, e));
	return r;
}
function il(e = $c, t = 5) {
	let n = Math.max(2, Math.round(t));
	return Array.from({ length: n }, (t, r) => {
		let i = Math.round(e.maxH * r / (n - 1));
		return {
			h: i,
			color: nl(i, e)
		};
	});
}
function al(e, t, n) {
	let r = e === "hue";
	return {
		unknown: n,
		emissive: r ? Math.max(0, t.emissive ?? 0) : 0,
		bloom: r ? Math.max(0, t.bloom ?? 0) : 0
	};
}
var ol = () => ({
	opacity: .92,
	verticalGradient: !0,
	fallback: "native",
	mode: "ramp",
	color: "",
	unknownColor: "",
	contactShadow: 0,
	contactWidth: 6,
	shader: !1,
	fromZoom: 0,
	glass: {
		fromH: 0,
		color: "#8da2b8"
	},
	hue: { ...$c }
}), sl = () => ({
	brightnessMax: 1,
	saturation: .05,
	contrast: .08,
	farSaturation: -.55,
	farZoom: 12,
	nearZoom: 16
}), cl = () => ({
	heightScale: 1,
	floor: 12,
	opacity: .94,
	fadeFrom: 15,
	fadeTo: 16.5,
	fadeMin: .12
}), ll = () => ({
	exaggeration: 1,
	maxzoom: 0
}), ul = () => ({
	focusOpacity: .28,
	focusBlur: 1,
	lineOpacity: .7
}), dl = () => ({
	stalk: 0,
	stalkColor: "",
	stalkOpacity: .85,
	pill: !1,
	paper: !1
}), fl = 111320;
function pl(e, t) {
	let n = Math.cos((e[1] + t[1]) / 2 * Math.PI / 180);
	return Math.hypot((e[0] - t[0]) * n * fl, (e[1] - t[1]) * fl);
}
function ml(e, t) {
	let n = e.map((e, n) => t.by === "rank" ? n : t.by === "distance" ? e.at && t.from ? pl(e.at, t.from) : null : typeof e.value == "number" && Number.isFinite(e.value) ? e.value : null), r = n.filter((e) => e !== null);
	if (!r.length) return n.map(() => null);
	let i = t.by === "value" ? t.min ?? Math.min(...r) : 0, a = (t.by === "value" ? t.max ?? Math.max(...r) : t.by === "distance" && t.radius > 0 ? t.radius : Math.max(...r)) - i;
	return n.map((e) => {
		if (e === null) return null;
		let n = a > 0 ? b((e - i) / a) : 0;
		return t.invert ? 1 - n : n;
	});
}
var hl = {
	delay: 0,
	spread: 2,
	seconds: .8,
	ease: "out"
};
function gl(e, t, n = {}, r = !1) {
	if (r || t === null) return 1;
	let i = {
		...hl,
		...n
	};
	return v(i.ease, y(e, i.delay + b(t) * Math.max(0, i.spread), i.seconds), i.settle);
}
function _l(e, t = {}, n = !1, r = 16) {
	return Array.from({ length: r + 1 }, (i, a) => [a / r, gl(e, a / r, t, n)]);
}
var vl = 42, yl = 1.5, bl = (e) => yl + e.replace(/\n/g, " ").length / 15;
function xl(e, t) {
	let n = [], r = "";
	for (let i of e.split(/\s+/).filter(Boolean)) r && r.length + 1 + i.length > t && (n.push(r), r = ""), r = r ? `${r} ${i}` : i;
	return r && n.push(r), n;
}
function Sl(e, t = vl) {
	let n = (e) => xl(e, t).length <= 2, r = (e, i) => {
		if (n(e)) return [e];
		if (!i.length) return xl(e, t).reduce((e, t, n) => n % 2 ? (e[e.length - 1] += ` ${t}`, e) : [...e, t], []);
		let a = e.split(i[0]).flatMap((e) => r(e, i.slice(1))), o = [];
		for (let e of a) {
			let t = o[o.length - 1];
			t !== void 0 && n(`${t} ${e}`) ? o[o.length - 1] = `${t} ${e}` : o.push(e);
		}
		return o;
	}, i = [], a = !1;
	for (let t of e.split(/(?<=[.!?])\s+/).filter(Boolean)) {
		let e = n(t), o = i[i.length - 1];
		e && a && o !== void 0 && n(`${o} ${t}`) ? i[i.length - 1] = `${o} ${t}` : i.push(...r(t, [/(?<=[;:])\s+/, /(?<=,)\s+/])), a = e;
	}
	return i.map((e) => xl(e, t).join("\n"));
}
function Cl(...e) {
	return bl(e.filter(Boolean).join(" ").replace(/\{[^}]*\}/g, "000000").replace(/\s?\[(\d)\]/g, " ($1)"));
}
function wl(e) {
	if (e.clip?.text === "short") return e;
	let t = !1, n = e.steps.map((e) => {
		let n = (e.cardAfter ?? 0) + Math.max(...["ro", "en"].map((t) => Cl(e.title?.[t], e.text[t], e.sub?.[t], e.use?.[t])));
		return n <= e.duration ? e : (t = !0, {
			...e,
			duration: Math.ceil(n * 2) / 2
		});
	});
	return t ? {
		...e,
		steps: n
	} : e;
}
var q = {
	enabled: !1,
	by: "char",
	each: .03,
	seconds: .3,
	rise: .35,
	ease: "out"
};
function Tl(e, t, n = 0) {
	let r = t === "word" ? e.split(/(\s+)/).filter((e) => e !== "") : Array.from(e), i = [], a = 0, o = n;
	for (let e of r) i.push({
		text: e,
		start: a,
		order: /^\s+$/.test(e) ? -1 : o++
	}), a += e.length;
	return i;
}
function El(e, t = {}, n = t.by ?? q.by) {
	let r = Math.min(Math.max(0, t.seconds ?? q.seconds), yl / 2), i = n === "word" ? 6 / 15 : 1 / 15, a = Math.min(Math.max(0, t.each ?? q.each), i);
	return e > 1 && a * (e - 1) + r > 1.5 && (a = (yl - r) / (e - 1)), {
		each: a,
		seconds: r,
		total: e > 0 ? a * Math.max(0, e - 1) + r : 0
	};
}
function Dl(e, t, n = {}, r = !1) {
	let i = n.by ?? q.by, a = n.rise ?? q.rise, o = 0, s = e.map((e) => {
		let t = Tl(e, i, o);
		return o += t.filter((e) => e.order >= 0).length, t;
	}), c = El(o, n, i), l = r || t >= c.total;
	return {
		label: e.join(" "),
		done: l,
		lines: s.map((e) => e.map((e) => {
			if (l || e.order < 0) return {
				text: e.text,
				start: e.start,
				alpha: 1,
				dy: 0
			};
			let r = v(n.ease ?? q.ease, y(t, e.order * c.each, c.seconds));
			return {
				text: e.text,
				start: e.start,
				alpha: Math.min(1, Math.max(0, r)),
				dy: (1 - r) * a
			};
		}))
	};
}
function Ol(e) {
	let t = [0];
	for (let n = 1; n < e.length; n++) t.push(t[n - 1] + Math.hypot(e[n][0] - e[n - 1][0], e[n][1] - e[n - 1][1]));
	return t;
}
function kl(e) {
	if (e.length < 2) return e.slice();
	let t = e[0], n = e[e.length - 1];
	return t[0] === n[0] && t[1] === n[1] ? e.slice() : [...e, t];
}
function Al(e, t, n = Ol(e)) {
	if (!e.length) return null;
	let r = b(t) * n[n.length - 1];
	for (let t = 1; t < e.length; t++) if (r <= n[t]) {
		let i = n[t] - n[t - 1], a = i > 0 ? (r - n[t - 1]) / i : 0;
		return [e[t - 1][0] + (e[t][0] - e[t - 1][0]) * a, e[t - 1][1] + (e[t][1] - e[t - 1][1]) * a];
	}
	return e[e.length - 1];
}
function jl(e, t, n) {
	let r = b(Math.min(t, n)), i = b(Math.max(t, n));
	if (e.length < 2 || i - r <= 0) return [];
	let a = Ol(e), o = a[a.length - 1];
	if (!(o > 0)) return [];
	let s = r * o, c = i * o, l = [Al(e, r, a)];
	for (let t = 1; t < e.length - 1; t++) a[t] > s && a[t] < c && l.push(e[t]);
	return l.push(Al(e, i, a)), l;
}
var J = {
	mode: "draw",
	head: .04,
	tail: .25
};
function Ml(e, t = {}) {
	if (e === null) return {
		start: 0,
		end: 1,
		headStart: 1
	};
	let n = t.mode ?? J.mode, r = Math.max(0, t.head ?? J.head), i = b(e);
	if (n === "run") {
		let e = Math.max(.01, Math.min(1, t.tail ?? J.tail)), n = i * (1 + e), a = Math.min(1, n), o = b(n - e);
		return {
			start: o,
			end: a,
			headStart: Math.max(o, a - r)
		};
	}
	return {
		start: 0,
		end: i,
		headStart: i >= 1 ? 1 : Math.max(0, i - r)
	};
}
var Nl = {
	dot: .2,
	draw: .5,
	text: .3
};
function Pl(e, t = {}, n = !1) {
	if (n) return {
		dot: 1,
		line: 1,
		text: 1
	};
	let r = {
		...Nl,
		...t
	};
	return {
		dot: v("out", y(e, 0, r.dot)),
		line: v("inOut", y(e, r.dot * .5, r.draw)),
		text: v("out", y(e, r.dot * .5 + r.draw, r.text))
	};
}
var Fl = {
	seconds: .45,
	overshoot: .12,
	bounces: 1
};
function Il(e, t = {}, n = !1) {
	if (n) return {
		scale: 1,
		alpha: 1
	};
	let r = {
		...Fl,
		...t
	}, i = y(e, 0, r.seconds);
	return {
		scale: Ie(i, r),
		alpha: b(i * 3)
	};
}
function Ll(e, t = 0) {
	let n = 2166136261;
	for (let r of [e | 0, t | 0]) for (let e = 0; e < 4; e++) n ^= r >>> 8 * e & 255, n = Math.imul(n, 16777619);
	return n ^= n >>> 15, n = Math.imul(n, 16777619), n ^= n >>> 13, n = Math.imul(n, 16777619), n ^= n >>> 16, (n >>> 0) / 4294967296;
}
var Rl = (e) => e * e * (3 - 2 * e);
function zl(e, t = 0, n = 0) {
	let r = Math.floor(e), i = e - r, a = Math.round(n), o = (e) => Ll(a > 0 ? (e % a + a) % a : e, t) * 2 - 1;
	return o(r) + (o(r + 1) - o(r)) * Rl(i);
}
function Bl(e, t, n = "cycle") {
	if (!(t > 0)) return e;
	if (n === "cycle") return (e % t + t) % t;
	let r = (e % (2 * t) + 2 * t) % (2 * t);
	return r <= t ? r : 2 * t - r;
}
var Vl = {
	freq: .6,
	amp: 1,
	seed: 1,
	loop: 0
};
function Hl(e, t = {}, n = !1) {
	if (n) return 0;
	let r = {
		...Vl,
		...t
	};
	if (r.loop > 0) {
		let t = Math.max(1, Math.round(r.freq * r.loop));
		return r.amp * zl(Bl(e, r.loop) / r.loop * t, r.seed, t);
	}
	return r.amp * zl(e * r.freq, r.seed);
}
var Ul = () => ({
	text: { ...q },
	trim: {
		enabled: !1,
		lines: [],
		seconds: 2.5,
		ease: "inOut",
		width: 3,
		head: J.head,
		tail: J.tail,
		mode: J.mode,
		each: .4
	},
	callouts: {
		enabled: !1,
		items: [],
		each: .5,
		...Nl
	},
	labels: {
		enabled: !1,
		items: [],
		delay: 0,
		each: .12,
		...Fl
	},
	field: {
		enabled: !1,
		layer: "",
		property: "height",
		by: "distance",
		radius: 1500,
		...hl,
		overshoot: 0
	},
	wiggle: {
		enabled: !1,
		radius: 26,
		amp: .18,
		freq: Vl.freq,
		seed: Vl.seed,
		loop: 4
	}
}), Wl = (e) => !!e && typeof e == "object" && !Array.isArray(e);
function Gl(e) {
	let t = Wl(e) && Wl(e.motion) ? e.motion : null;
	if (!t) return null;
	let n = Ul(), r = !1;
	for (let e of Object.keys(n)) {
		let i = t[e];
		Wl(i) && (n[e] = {
			...n[e],
			...i
		}), n[e].enabled === !0 ? r = !0 : n[e].enabled = !1;
	}
	return r ? n : null;
}
var Kl = () => ({
	themeSwap: 0,
	...Ul()
}), ql = "#6b7076", Jl = "#8a8f96", Yl = (e = !1, t = !1) => ({
	size: 10.5,
	letterSpacing: .14,
	streetNameSpread: 3,
	hierarchy: !1,
	boxes: e,
	color: e ? "" : t ? Jl : ql,
	opacity: e ? 1 : .7,
	minzoom: e ? 11 : 12,
	names: !0
}), Xl = (e) => /-posted$/.test(String(e?.id ?? "")), Zl = () => ({
	enabled: !0,
	font: "EB Garamond Italic",
	size: 11.5,
	letterSpacing: .2,
	spacing: 450,
	color: "",
	opacity: .9,
	caps: !0,
	capsFont: "EB Garamond Medium",
	capsSpacing: .32,
	lightColor: "#084e81"
}), Ql = {
	enabled: !1,
	color: "",
	opacity: .6,
	width: .7,
	fade: .11
}, $l = [
	[
		0,
		10,
		13
	],
	[
		1,
		13,
		15
	],
	[
		2,
		15,
		24
	]
];
function eu(e, t, n) {
	return $l.map(([r, i, a]) => ({
		id: `fx:waterlines-${r}`,
		type: "line",
		source: t,
		"source-layer": "waterlines",
		minzoom: i,
		maxzoom: a,
		filter: [
			"==",
			["get", "band"],
			r
		],
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": n,
			"line-width": e.width,
			"line-opacity": [
				"max",
				.05,
				[
					"-",
					e.opacity,
					[
						"*",
						e.fade,
						["get", "k"]
					]
				]
			]
		}
	}));
}
var tu = () => ({
	ramp: "",
	lines: { ...Ql }
}), nu = () => ({ temperature: !1 }), ru = () => ({ view: "off" }), iu = () => ({ simulate: "off" }), au = () => ({ enabled: !0 }), ou = () => ({ enabled: !0 }), su = () => ({ enabled: !1 }), cu = () => ({
	enabled: !1,
	color: "",
	opacity: .75,
	lanes: !0,
	zebras: !0,
	arrows: !0,
	minZoom: 16
}), lu = () => ({ enabled: !1 }), uu = () => ({
	enabled: !1,
	labels: !0,
	opacity: .55,
	color: "",
	interval: 0,
	rise: 0,
	from: 0,
	to: 0,
	radial: 0,
	centre: [],
	delay: 0,
	solo: 0,
	grow: 0,
	after: 0,
	lead: 0,
	outAt: 0,
	growFrom: 0,
	back: 0,
	hold: 0,
	appear: !1,
	fadeIn: [],
	indexOnlyBelow: 0,
	labelsFrom: 0,
	labelColor: "",
	steps: []
}), du = () => ({
	enabled: !1,
	key: "seen_esb",
	glass: !1
}), fu = () => ({
	seconds: 0,
	crowns: 1,
	ids: [],
	groups: !0,
	bloom: !0,
	climax: 1,
	lead: 0,
	pace: "even",
	crownsAt: -1,
	first: null,
	opening: null,
	hero: null,
	order: void 0,
	centre: void 0,
	start: 0,
	part: void 0,
	life: void 0,
	slow: !1,
	keep: !1,
	firstLife: void 0
}), pu = () => ({
	enabled: !1,
	opacity: .5,
	labels: !0,
	width: 0,
	color: ""
}), mu = () => ({
	enabled: !1,
	color: "",
	opacity: .65,
	widths: [
		.7,
		.6,
		.55,
		.5,
		.5
	],
	crosses: !1
}), hu = () => ({
	enabled: !1,
	src: "data/world/relief-topo.pmtiles",
	opacity: 1,
	fadeFrom: 3,
	fadeTo: 5.6
}), gu = () => ({ enabled: !1 }), _u = () => ({
	enabled: !1,
	color: "",
	opacity: 1
}), vu = () => ({
	circle: !1,
	errors: !1
}), yu = () => ({
	enabled: !1,
	opacity: .6,
	radiusKm: 2,
	spacingKm: 9,
	reach: 3,
	compareName: "Manhattan",
	compareLat: 40.78
}), bu = () => ({
	enabled: !1,
	stages: "mercator,naturalEarth,equalEarth,perspective",
	lead: 1,
	tail: 1.4,
	moving: .6,
	burst: "",
	burstEach: .7,
	burstMoving: .6,
	step: 15,
	centre: [23.5899, 46.7697],
	globe: .34,
	globeTall: .42,
	names: !0,
	dot: !0,
	paper: "",
	ocean: "",
	land: "",
	ink: "",
	gridWidth: 1.1,
	gridAlpha: .34,
	edgeWidth: 1.6,
	namesFont: "",
	relief: {
		src: "",
		opacity: 1
	},
	holdInto: 0,
	holdFade: 1.2,
	atlas: !1,
	labelFont: "",
	oceanInk: "#3f5a69"
}), xu = () => ({
	enabled: !1,
	veil: .55,
	depthScale: 1,
	size: 3,
	shallow: "",
	deep: ""
}), Su = () => ({
	enabled: !1,
	opacity: .9
}), Cu = () => ({
	enabled: !1,
	perCafe: 30,
	top10: !1,
	rise: 0,
	riseDelay: .4,
	ramp: [...mt],
	stops: [..._t],
	outline: vt,
	outlineOpacity: pt,
	outlineWidth: gt,
	ink: vt,
	paper: yt,
	rest: ht
}), wu = () => ({
	enabled: !1,
	seconds: 1.2,
	size: 120
}), Tu = () => ({
	enabled: !1,
	angle: 45,
	period: 6,
	opacity: .8
}), Eu = () => ({
	enabled: !1,
	tint: {},
	lines: {},
	edges: 1,
	cities: 0,
	cityIds: [],
	labels: [],
	pulse: 0,
	envelope: 0,
	fade: 1,
	today: 0,
	era: 0,
	route: 0,
	portal: 0,
	outline: {},
	delegates: 0,
	seats: 0
}), Du = {
	enabled: !1,
	layout: "bowl",
	groupKey: "kind",
	minGroup: 20,
	maxNamed: 4,
	auto: !0,
	progress: 0,
	startAt: 3,
	travel: 3,
	hold: 2,
	back: 2.5,
	stagger: .45,
	radius: .36,
	cx: .5,
	cy: .5,
	mapDot: 3,
	dividers: !1,
	plateFill: .88,
	palette: "unit",
	whole: !1,
	slideTo: -1,
	slideS: .6,
	labels: !1,
	labelsAlpha: 1
}, Ou = "zi23-fel";
function ku(e) {
	return new URLSearchParams(e ?? "").getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim()).includes(Ou);
}
typeof location < "u" && ku(location.search);
var Au = () => ({ ...Du }), ju = () => ({
	...bt,
	breaks: [...bt.breaks],
	ramp: [...bt.ramp]
}), Mu = () => ({
	enabled: !1,
	opacity: .9,
	edge: "",
	colors: [
		"#e9d6a6",
		"#dcc48a",
		"#cdd29a",
		"#e4c79a",
		"#c9bb84"
	]
}), Nu = () => ({
	style: "accent",
	cold: "#e8f0ff",
	fill: .92,
	edge: 0
}), Pu = () => ({
	enabled: !1,
	color: "#1e1c17",
	opacity: .9
}), Fu = () => ({
	enabled: !1,
	color: "#d6e6ff",
	intensity: 1
}), Iu = () => ({
	enabled: !1,
	color: "#ffffff",
	radius: 9
}), Lu = () => ({
	enabled: !1,
	height: .15,
	color: "",
	sidewalkColor: ""
}), Ru = () => ({
	enabled: !1,
	color: "#f2c27a"
}), zu = () => ({
	enabled: !1,
	board: "",
	ink: "",
	minZoom: 16.5
}), Bu = () => ({
	enabled: !1,
	opacity: .5,
	tint: "#1d2a33",
	ripples: !1,
	rippleOpacity: .4,
	rippleScale: .02,
	rippleColor: "#2d5f7a"
}), Vu = () => ({
	enabled: !1,
	ref: "",
	from: "#ff2d8a",
	to: "#ff9b2f",
	draw: !1,
	ahead: .14,
	head: 160,
	dim: 1,
	walk: !1
}), Hu = () => ({ enabled: !0 }), Uu = () => ({
	scale: 1,
	hidden: !1
}), Wu = () => ({
	enabled: !0,
	width: 14,
	strength: 1,
	color: ""
}), Gu = () => ({ enabled: !1 }), Ku = () => ({
	enabled: !0,
	minWidth: 1.4
}), qu = () => ({
	enabled: !1,
	width: 36,
	opacity: .22
}), Ju = () => ({
	enabled: !1,
	strength: 1,
	color: ""
}), Yu = {
	enabled: !1,
	floor: 330,
	depth: 110,
	opacity: .75,
	color: "",
	density: 1,
	bySun: !1,
	sunFrom: -10,
	sunFull: -3,
	sunHold: 4,
	sunGone: 14,
	drape: !1,
	profile: "veil",
	soft: 20,
	edge: "",
	edgeWidth: 3,
	groundColor: "",
	groundOpacity: -1
}, Xu = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function Zu(e, t) {
	if (!t.bySun) return 1;
	let n = Xu((e - t.sunFrom) / Math.max(1e-6, t.sunFull - t.sunFrom)), r = 1 - Xu((e - t.sunHold) / Math.max(1e-6, t.sunGone - t.sunHold));
	return Math.round(Math.min(n, r) * 1e3) / 1e3;
}
var Qu = (e, t) => e.color && _(e.color) ? e.color : t === "dark" ? "#8ea3b8" : "#ffffff";
function $u(e, t) {
	if (e.profile === "flat") return ed(e, t);
	let [n, r, i] = _(t) ?? [
		255,
		255,
		255
	], a = Math.min(.95, Math.max(0, e.opacity * Math.max(0, e.density ?? 1))), o = Math.max(1, e.depth), s = (e) => `rgba(${n}, ${r}, ${i}, ${Math.round(e * 1e3) / 1e3})`, c = (e) => Math.round(e * 10) / 10;
	return [
		"interpolate",
		["linear"],
		["elevation"],
		c(e.floor),
		s(a),
		c(e.floor + o * .5),
		s(a * .45),
		c(e.floor + o),
		s(0)
	];
}
function ed(e, t) {
	let n = _(t) ?? [
		255,
		255,
		255
	], r = e.groundColor && _(e.groundColor) || n, i = e.edge ? _(e.edge) : null, a = Math.min(.95, Math.max(0, e.opacity * Math.max(0, e.density ?? 1))), o = r !== n && (e.groundOpacity ?? -1) >= 0 ? Math.min(.95, e.groundOpacity) : a, s = Math.max(4, e.depth), c = i ? Math.min(s / 4, Math.max(.5, e.edgeWidth ?? 3)) : 0, l = Math.min(s - c - 1, Math.max(.5, e.soft ?? 20)), u = (e, t) => `rgba(${e[0]}, ${e[1]}, ${e[2]}, ${Math.round(t * 1e3) / 1e3})`, d = (e) => Math.round(e * 10) / 10, f = e.floor + s, p = [
		d(e.floor),
		u(r, o),
		d(f - c - l),
		u(n, a)
	];
	return i ? p.push(d(f - c - .2), u(n, a * .35), d(f - c), u(i, .9), d(f), u(i, .9), d(f + .5), u(i, 0)) : p.push(d(f), u(n, 0)), [
		"interpolate",
		["linear"],
		["elevation"],
		...p
	];
}
var td = () => ({ ...Yu }), nd = {
	enabled: !1,
	intensity: 1,
	radius: 18,
	color: "",
	core: "#ffffff",
	coreShare: .16,
	layers: "od:zboruri,od:rute-aeriene",
	only: "",
	lamps: !0,
	veil: .6,
	veilColor: "#05070c",
	lineColor: "",
	twinkle: 0,
	period: 600,
	bySun: !1,
	sunFrom: -6,
	sunGone: 2
}, Y = (e, t, n) => Math.min(n, Math.max(t, e));
function rd(e, t) {
	let n = t.trim();
	if (!/^[\w-]+$/.test(n)) return e;
	let r = ["to-boolean", ["get", n]];
	return e ? [
		"all",
		e,
		r
	] : r;
}
var id = (e) => [...new Set(e.split(",").map((e) => e.trim()).filter(Boolean))];
function ad(e) {
	let t = Y(e.intensity, 0, 2), n = Math.max(1, e.radius), r = Y(e.coreShare, .05, .5);
	return [
		{
			part: "outer",
			size: n,
			blur: 1,
			opacity: Y(.16 * t, 0, 1),
			core: !1
		},
		{
			part: "inner",
			size: n * .45,
			blur: .85,
			opacity: Y(.42 * t, 0, 1),
			core: !1
		},
		{
			part: "core",
			size: Math.max(.6, n * r),
			blur: .25,
			opacity: t <= 0 ? 0 : Y(.6 + .4 * Math.min(1, t), 0, 1),
			core: !0
		}
	];
}
function od(e, t) {
	if (!t.bySun) return 1;
	let n = Y((e - t.sunFrom) / Math.max(1e-6, t.sunGone - t.sunFrom), 0, 1);
	return Math.round((1 - n * n * (3 - 2 * n)) * 1e3) / 1e3;
}
var sd = (e) => [
	"interpolate",
	["linear"],
	["zoom"],
	10,
	Math.round(e * .3 * 100) / 100,
	16,
	Math.round(e * 100) / 100,
	19,
	Math.round(e * 1.6 * 100) / 100
];
function cd(e, t, n = !1) {
	let r = n ? 0 : Y(t.twinkle, 0, .6), i = Math.max(1, t.period);
	return Array.from({ length: 4 }, (t, n) => r === 0 ? 1 : Math.round((1 - r * (.5 - .5 * Math.cos((e / i + n / 4) * 2 * Math.PI))) * 1e3) / 1e3);
}
function ld(e, t) {
	if (t.every((e) => e === 1)) return e;
	let n = ["match", [
		"%",
		["id"],
		4
	]];
	return t.slice(0, -1).forEach((t, r) => n.push(r, Math.round(e * t * 1e3) / 1e3)), n.push(Math.round(e * t[t.length - 1] * 1e3) / 1e3), n;
}
var ud = () => ({ ...nd }), dd = {
	enabled: !1,
	azimuth: -1,
	spread: 120,
	altitude: 35,
	colors: "#ff5a4d,#ffd24d,#4d8dff",
	base: "",
	blend: "screen",
	strength: .6
}, fd = (e) => Math.round((e % 360 + 360) % 360);
function pd(e) {
	let t = e.split(",").map((e) => e.trim()).filter(Boolean), [n, r, i] = t.length >= 3 && t.slice(0, 3).every((e) => _(e)) ? t : dd.colors.split(",");
	return [
		n,
		r,
		i
	];
}
function md(e, t) {
	let n = e.azimuth >= 0 ? e.azimuth : t && t.altitude > 0 ? t.azimuth : 315, r = Math.min(180, Math.max(5, e.spread)), i = Math.min(85, Math.max(5, e.altitude)), a = pd(e.colors), o = e.blend === "multiply", s = e.base && _(e.base) ? e.base : o ? "#ffffff" : "#000000", c = [
		s,
		s,
		s
	];
	return {
		direction: [
			fd(n - r),
			fd(n),
			fd(n + r)
		],
		altitude: [
			i,
			i,
			i
		],
		highlight: o ? c : a,
		shadow: o ? a : c
	};
}
var hd = () => ({ ...dd }), gd = () => ({ ...xt }), _d = {
	enabled: !1,
	opacity: .95,
	fadeFrom: 9.5,
	fadeTo: 11
}, vd = "fx:satellite-night", yd = "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png", bd = () => ({
	type: "raster",
	tiles: [yd],
	tileSize: 256,
	maxzoom: 8,
	attribution: "Night lights: NASA Black Marble 2016 (GIBS)"
});
function xd(e) {
	let t = Math.min(1, Math.max(0, e.opacity)), n = e.fadeFrom;
	return {
		id: vd,
		type: "raster",
		source: vd,
		paint: {
			"raster-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				n,
				t,
				Math.max(n + .1, e.fadeTo),
				0
			],
			"raster-fade-duration": 0
		}
	};
}
var Sd = () => ({ ..._d }), Cd = () => ({
	enabled: !1,
	color: "#6aa84f",
	size: 1,
	max: 1500,
	mix: ""
}), wd = {
	buildings2d: {
		match: "^(building|building-top)$",
		minzoom: 13,
		rule: "CARTO 13, OMT z13"
	},
	buildings3d: {
		match: "^building-3d$",
		minzoom: 14,
		rule: "OFM Liberty 14"
	},
	serviceRoads: {
		match: "^(road|tunnel|bridge)[_-]service[_-]track([_-]casing)?$",
		minzoom: 13,
		rule: "Shortbread 13, Esri 13, OS 13"
	},
	paths: {
		match: "^(highway[_-]path|(road|tunnel|bridge)[_-]path(_pedestrian)?([_-]casing)?)$",
		minzoom: 14,
		rule: "OSM Carto 13-14, CARTO / Esri / OS 15"
	},
	streetNamesMajor: {
		match: "^(highway-name-major|highway_name_other)$",
		minzoom: 13,
		rule: "OSM Carto 13, CARTO 13"
	},
	streetNamesMinor: {
		match: "^(highway-name-minor|highway-name-path)$",
		minzoom: 15,
		rule: "OFM 15, CARTO 15-16"
	},
	poi: {
		match: "^poi_",
		minzoom: 15,
		rule: "CARTO 15, OMT rank at 14"
	},
	houseNumbers: {
		match: "^housenumber",
		minzoom: 17,
		rule: "CARTO 17, VersaTiles 17"
	}
}, Td = {
	detailMinZoom: 16,
	fade: 1,
	buildingColor: {
		light: "#d6d0c6",
		dark: "#3b4048"
	},
	layers: wd
}, Ed = [
	"facadeShader",
	"roofs",
	"maquettes",
	"paving",
	"streetTrees",
	"parkTrees",
	"palettePerBuilding",
	"cityTrees",
	"sunShadows",
	"realismMax",
	"facades",
	"streetLamps",
	"shopFronts",
	"shopSigns",
	"bridges",
	"helipads",
	"waterMirror",
	"floodWater",
	"treeBalls",
	"reflections",
	"groundTones",
	"grass",
	"fogHeight",
	"contactShadow"
], Dd = class extends Error {}, Od = (e, t) => {
	if (e != null) {
		if (typeof e != "number" || !Number.isFinite(e) || e < 0 || e > 24) throw new Dd(`${t} is ${JSON.stringify(e)}: a zoom 0..24 is needed`);
		return e;
	}
}, kd = (e, t) => Od(t?.generalize?.detailMinZoom, "story generalize.detailMinZoom") ?? Od((e?.fx)?.generalize?.detailMinZoom, "theme fx.generalize.detailMinZoom") ?? Td.detailMinZoom, Ad = (e, t, n) => typeof t == "number" && Number.isFinite(t) && t < kd(e, n);
function jd(e) {
	let t = (e?.fx)?.generalize?.layers ?? {}, n = {};
	for (let e of /* @__PURE__ */ new Set([...Object.keys(wd), ...Object.keys(t)])) {
		let r = {
			...wd[e],
			...t[e]
		};
		if (Od(r.minzoom, `fx.generalize.layers.${e}.minzoom`) === void 0 || typeof r.match != "string") throw new Dd(`fx.generalize.layers.${e} needs a match and a minzoom`);
		n[e] = r;
	}
	return n;
}
var Md = {
	fill: ["fill-opacity"],
	line: ["line-opacity"],
	symbol: ["text-opacity", "icon-opacity"],
	"fill-extrusion": ["fill-extrusion-opacity"]
};
function Nd(e, t) {
	let n = Object.values(jd(t)).map((e) => ({
		...e,
		re: new RegExp(e.match)
	})), r = (t?.fx)?.generalize?.fade, i = typeof r == "number" && r >= 0 ? r : Td.fade, a = [];
	for (let t of e) {
		let e = n.find((e) => e.re.test(t.id));
		if (!e || (t.minzoom ?? 0) >= e.minzoom) continue;
		let r = {};
		if (i > 0) for (let n of Md[t.type] ?? []) {
			let a = t.paint?.[n] ?? 1;
			typeof a == "number" && (r[n] = [
				"interpolate",
				["linear"],
				["zoom"],
				e.minzoom,
				0,
				e.minzoom + i,
				a
			]);
		}
		a.push({
			match: `^${t.id.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&")}$`,
			paint: r,
			minzoom: e.minzoom
		});
	}
	return a;
}
function Pd(e, t, n) {
	if (!Ad(e, t, n)) return e;
	let r = e.fx?.extrusion ?? {}, i = e.fx?.generalize?.buildingColor ?? Td.buildingColor, a = e.mode === "dark" ? i.dark : i.light, o = {
		detail: "schematic",
		windowLights: "off",
		furniture: !1,
		crossings: !1,
		extrusion: {
			...r,
			mode: "mono",
			color: a
		},
		clouds: {
			...e.fx?.clouds ?? {},
			mode: "off"
		}
	};
	for (let e of Ed) o[e] = { enabled: !1 };
	return {
		...e,
		fx: {
			...e.fx ?? {},
			...o
		}
	};
}
var Fd = () => ({
	enabled: !1,
	perTree: 5,
	max: 3e3,
	size: 1
}), Id = () => ({
	enabled: !1,
	perTree: 6,
	max: 2500,
	size: .7,
	mode: "fall",
	color: "",
	outline: "",
	minPx: 5,
	source: "smells",
	windWindow: "flowers",
	height: 9,
	life: 3.2,
	rest: 2.4,
	drift: 3,
	sway: 1.2,
	spread: 2.6,
	after: 0,
	startAt: 0
}), Ld = () => ({ ...Ct }), X = (e) => typeof e == "object" && !!e && !Array.isArray(e), Rd = (e) => typeof e == "number" && Number.isFinite(e), zd = (e, t, n) => Math.min(n, Math.max(t, e));
function Bd(e) {
	let t = {};
	return X(e) && (typeof e.enabled == "boolean" && (t.enabled = e.enabled), Rd(e.count) && (t.maxParticles = Math.round(zd(e.count, 200, St))), Rd(e.size) && e.size > 0 && (t.width = e.size), typeof e.color == "string" && e.color.trim() && (t.color = e.color.trim()), Rd(e.fade) && e.fade > 0 && e.fade < 1 && (t.trail = zd(1 / (60 * -Math.log(e.fade)), .05, 3))), t;
}
function Vd(e, t) {
	if (!X(t) || !X(t.windParticles)) return e;
	let n = Bd(t.windParticles), r = X(t.windFlow) ? t.windFlow : {}, i = Object.fromEntries(Object.entries(n).filter(([e]) => !(e in r)));
	return Object.keys(i).length ? {
		...e,
		windFlow: {
			...e.windFlow,
			...i
		}
	} : e;
}
var Hd = () => ({ ...t }), Ud = () => ({
	enabled: !1,
	text: "",
	size: 7
}), Wd = () => ({
	...wt,
	classes: [...wt.classes]
}), Gd = () => ({
	...Tt,
	classes: [...Tt.classes]
}), Kd = () => ({
	rimA: "#1a8cbf",
	rimB: "#1a8cbf",
	power: 4,
	intensity: .3,
	width: 1.03,
	clouds: .4,
	cloudTurn: 35,
	nightRim: .85,
	mie: 0,
	lightsGlow: .8,
	skyMap: !0
}), qd = () => ({
	enabled: !1,
	height: 12,
	wallOpacity: .18,
	edgeOpacity: .7,
	color: ""
}), Jd = () => ({
	enabled: !1,
	parts: !0,
	tagColours: !1,
	color: "",
	minZoom: 14,
	textures: !1,
	textureScale: 2,
	textureStrength: .8,
	vary: 0
}), Yd = () => ({
	cover: "off",
	color: "#f2f5f9",
	fullAtM: .05
}), Xd = () => ({
	enabled: !1,
	facade: !1,
	plaster: !1,
	fit: !1,
	fitMargin: 1.06
}), Zd = () => ({
	enabled: !1,
	generic: !1,
	types: !1,
	scale: 2,
	strength: .8,
	minZoom: 15
}), Qd = {
	enabled: !1,
	wordsPerSecond: 2.6,
	mapTop: .12
}, $d = {
	enabled: !1,
	mode: "data-vs-map",
	beforeYear: 0,
	orientation: "auto",
	ratio: .5,
	rawFirst: !0,
	divider: 2,
	labels: !0,
	rawColor: "#9aa3ad"
}, ef = () => ({
	titleStyle: "box",
	titleBar: .6,
	hookSeconds: 2,
	hookSize: 6,
	hookOutline: !0,
	clockSize: 8,
	clockDate: !0,
	cartouchePosition: "bottom-right",
	cartoucheWidth: 28,
	cartoucheScale: !0,
	cartoucheNorth: !0,
	cartoucheSources: !0,
	cartoucheOpacity: .92,
	drawnBy: "",
	cartoucheInApp: !0,
	countUp: 0,
	accentBar: !1,
	sparkHeight: 0,
	letterbox: !1,
	split: { ...$d },
	stack: { ...Qd }
}), tf = () => ({
	enabled: !1,
	probes: 16,
	layers: 4,
	bounces: 0,
	cubemap: 16
}), Z = {
	style: "off",
	strength: 1,
	brick: {
		module: 1.6,
		relief: .35,
		jitter: .1,
		studs: !0,
		studsFromZoom: 16,
		maxStuds: 2e4
	},
	rainbow: {
		span: 120,
		bands: 0,
		hueLow: .66,
		hueHigh: 0,
		saturation: .8,
		value: .95,
		speed: 0,
		unknown: "#b9b9b9"
	},
	neon: {
		colorA: "#3df5ff",
		colorB: "#ff3df0",
		spacing: 3.2,
		width: .18,
		glow: 1,
		wall: .55,
		flicker: 0,
		always: !1
	},
	toon: {
		light: .22,
		shade: .28,
		step: .1,
		windows: !0,
		floor: 3.2,
		bay: 3,
		windowDark: .3,
		outline: .25,
		outlineDark: .55,
		azimuth: 315
	}
}, nf = () => ({
	...Z,
	brick: { ...Z.brick },
	rainbow: { ...Z.rainbow },
	neon: { ...Z.neon },
	toon: { ...Z.toon }
}), rf = (e) => e !== "mono" && e !== "grey";
function af(e, t) {
	return e.style === "off" || e.style === "ink" || !(e.strength > 0) ? "off" : e.style === "brick" || e.style === "toon" ? e.style : rf(t) ? "off" : e.style;
}
function of(e) {
	let t = Math.max(.2, e);
	return {
		length: t * 4,
		course: t * 1.2,
		mortar: t * .05,
		studRadius: t * .3,
		studHeight: t * .21
	};
}
function sf(e) {
	let t = e * Math.PI / 180, n = 40 * Math.PI / 180;
	return [
		Math.sin(t) * Math.cos(n),
		Math.cos(t) * Math.cos(n),
		Math.sin(n)
	];
}
var cf = (e, t, n) => {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
};
function lf(e, t, n, r = 600) {
	if (e.length < 4) return [];
	let i = Math.max(.2, n), a = of(n).studRadius, o = 0, s = 1, c = 0;
	for (let t = 0; t < e.length - 1; t++) {
		let n = e[t + 1][0] - e[t][0], r = e[t + 1][1] - e[t][1], i = Math.hypot(n, r);
		i > o && (o = i, s = n / i, c = r / i);
	}
	if (!(o > 0)) return [];
	let l = Infinity, u = -Infinity, d = Infinity, f = -Infinity;
	for (let [t, n] of e) {
		let e = t * s + n * c, r = -t * c + n * s;
		l = Math.min(l, e), u = Math.max(u, e), d = Math.min(d, r), f = Math.max(f, r);
	}
	let p = (n, r) => cf(n, r, e) && !t.some((e) => cf(n, r, e));
	for (let e = 1; e <= 64; e *= 2) {
		let t = i * e, n = Math.floor((u - l) / t), o = Math.floor((f - d) / t);
		if (n * o > r * 6) continue;
		let m = [], h = l + (u - l - n * t) / 2 + t / 2, g = d + (f - d - o * t) / 2 + t / 2;
		for (let e = 0; e < n; e++) for (let n = 0; n < o; n++) {
			let r = h + e * t, i = g + n * t, o = r * s - i * c, l = r * c + i * s;
			p(o, l) && p(o + a, l) && p(o - a, l) && p(o, l + a) && p(o, l - a) && m.push([o, l]);
		}
		if (m.length <= r) return m;
	}
	return [];
}
function uf(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) if (n += e[r], n > t) return r;
	return e.length;
}
function df(e, t, n) {
	return n ? !1 : t === "rainbow" && e.rainbow.speed !== 0 || t === "neon" && e.neon.flicker > 0;
}
var ff = nf, pf = () => ({ ...Et }), mf = {
	enabled: !1,
	source: "ortho",
	minZoom: 12.5,
	fullZoom: 13.5,
	opacity: 1,
	saturation: -.25,
	farSaturation: -.55,
	farZoom: 13,
	nearZoom: 16,
	contrast: .08,
	brightnessMax: .92,
	fade: 200,
	thematic: !1,
	thematicSaturation: -1,
	thematicBrightnessMin: .55,
	thematicOpacity: .55,
	night: !1,
	nightBrightnessMax: .35,
	nightSaturation: -.6
}, hf = "fx:ground-imagery";
function gf(e) {
	let t = e.thematic ? e.thematicOpacity : e.opacity, n = e.thematic ? e.thematicSaturation : e.night ? e.nightSaturation : e.nearZoom > e.farZoom && e.farSaturation !== e.saturation ? [
		"interpolate",
		["linear"],
		["zoom"],
		e.farZoom,
		e.farSaturation,
		e.nearZoom,
		e.saturation
	] : e.saturation;
	return {
		"raster-opacity": [
			"interpolate",
			["linear"],
			["zoom"],
			e.minZoom,
			0,
			Math.max(e.minZoom + .01, e.fullZoom),
			t
		],
		"raster-saturation": n,
		"raster-contrast": e.contrast,
		"raster-brightness-min": e.thematic ? e.thematicBrightnessMin : 0,
		"raster-brightness-max": e.night ? Math.min(e.brightnessMax, e.nightBrightnessMax) : e.brightnessMax,
		"raster-fade-duration": e.fade
	};
}
function _f(e, t) {
	if (!t.enabled) return null;
	let n = e.sources?.[t.source];
	if (!n || n.kind !== "pmtiles-raster") return null;
	let r = n.credit ? e.credits?.[n.credit] : void 0;
	return {
		source: t.source,
		key: `${e.id}/${t.source}`,
		credit: r ? {
			text: r.text,
			license: r.license,
			tier: r.tier,
			url: r.url
		} : null
	};
}
function vf(e) {
	let t = (e) => e.id === hf, n = e.filter((e) => !t(e)), r = n.reduce((e, t, n) => t.type === "hillshade" ? n : e, -1), i = (e) => e.type === "line" || e.type === "symbol" || e.type === "fill-extrusion" || e.type === "custom" || e.type === "circle" || e.id.startsWith("od:"), a = n.findIndex((e, t) => t > r && i(e)), o = a >= 0 ? n[a].id : void 0, s = a >= 0 ? a : n.length;
	return {
		before: o,
		lift: n.slice(0, s).filter((e) => e.type === "fill" && (e["source-layer"] === "water" || e["source-layer"] === "building")).map((e) => e.id)
	};
}
var yf = () => ({ ...mf }), Q = (e) => typeof e == "object" && !!e && !Array.isArray(e);
function $(e, t) {
	if (!Q(t)) return t === void 0 ? e : t;
	if (!Q(e)) return $({}, t);
	let n = { ...e };
	for (let [e, r] of Object.entries(t)) n[e] = r === void 0 ? n[e] : Q(r) && Q(n[e]) ? $(n[e], r) : Q(r) ? $({}, r) : r;
	return n;
}
function bf(e) {
	return {
		glow: Kc(),
		light: qc(e),
		fog: Jc(),
		windows: Yc(),
		lamps: Xc(),
		edges: Zc(e),
		hillshade: Qc(),
		extrusion: ol(),
		aerial: { ...he },
		imagery: sl(),
		hex: cl(),
		terrain: ll(),
		story: ul(),
		pins: dl(),
		motion: Kl(),
		heat: { ...Bc },
		precip: { ...ft },
		joy: { ...Uc },
		hud: { ...me },
		labels: Yl(Xl(e), e?.mode === "dark"),
		waterLabels: Zl(),
		water: tu(),
		weather: nu(),
		figure: { ...fe },
		sunArc: { ...Se },
		sunDisc: { ...Te },
		quality: { ...si },
		paint: { ...Ee },
		uncertainty: { ...zr },
		relief: { ...Yr },
		reliefLight: { ...ei },
		scan: { ...ai },
		debug: ru(),
		vision: iu(),
		timecode: au(),
		keys: ou(),
		driveSigns: su(),
		navMarks: cu(),
		stats: lu(),
		reveal: { ...De },
		trails: { ...ci },
		hypso: { ...Oe },
		tiltShift: { ...ui },
		route: { ...Ae },
		spikes: { ...ke },
		arcs: { ...je },
		diorama: { ...di },
		island: { ...hi },
		duotone: { ...gi },
		tear: { ..._i },
		drawn: { ...Me },
		exploded: { ...Ti },
		flags: { ...Ne },
		chimneys: { ...ki },
		cones: { ...Ai },
		beacon: { ...Ri },
		gridFloor: { ...Ao },
		contourLines: uu(),
		hectareRise: { ...It },
		ring: { ...Lt },
		parkGrow: { ...o },
		satellite: { ...Ot },
		mainRoad: { ...wn },
		dorling: { ...Tn },
		censusWipe: { ...Nn },
		flyingCars: { ...c },
		densityRelief: { ...Wn },
		viewshedReveal: { ...ne },
		poiLabels: { ...nr },
		sightLine: { ...ar },
		outline: { ...or },
		seen: du(),
		treeOrder: fu(),
		treeHero: {
			...Po,
			areas: []
		},
		clipMap: null,
		nationalGrid: pu(),
		mapGraticule: mu(),
		worldRelief: hu(),
		topoLabels: gu(),
		flatBuildings: _u(),
		stereo70Precision: vu(),
		tissot: yu(),
		projectionMorph: bu(),
		xray: xu(),
		uvLamp: { ...Fe },
		sectionBlock: {
			...x,
			pulses: { ...x.pulses },
			dissolve: { ...x.dissolve },
			open: { ...x.open },
			schematic: { ...x.schematic }
		},
		leaderLabels: {
			...Aa,
			labels: []
		},
		riverPulses: { ...Re },
		cyberCity: ze(),
		cyberCityLine: ze(),
		treeFireflies: { ...Be },
		flightFireflies: {
			...Ve,
			layer: "od:zboruri"
		},
		quakePulses: { ...We },
		quakeHistory: { ...Ke },
		waveFronts: { ...Fa },
		feltSparks: { ...fo },
		hazardMarks: {
			enabled: !1,
			cells: !1,
			cities: !0,
			epicenters: !0,
			ref1986: !1,
			agencies: !1,
			agencyKm: 46,
			preferred: !1,
			today: !1,
			...Ge
		},
		artGlobe: { ...qe },
		lensDrops: { ...Pe },
		styleWipe: { ...Vi },
		modelStreams: Su(),
		tasteLandscape: Cu(),
		fieldPhotoCards: wu(),
		unknownStripes: Tu(),
		unire: Eu(),
		dishMorph: Au(),
		tasteRelief: ju(),
		fieldMosaic: Mu(),
		sceneTitle: { ...Xe },
		chosen: Nu(),
		pitches: Pu(),
		floodlit: Fu(),
		gloss: { ...Qe },
		bridges: { ...$e },
		crows: { ...et },
		stars: { ...tt },
		skyLabels: { ...nt },
		helipads: Iu(),
		kerbs: Lu(),
		burst: !1,
		blueHour: { ...Jo },
		twilightSky: !1,
		streetLamps: { ...ce },
		furniture: !1,
		crossings: !1,
		techOverlay: { ...Xo },
		shopFronts: Ru(),
		shopSigns: zu(),
		paramCard: !1,
		overcast: !1,
		cars: { ...s },
		trafficScenario: { ...a },
		transit: { ...Qo },
		phoneFrame: { ...ds },
		ascii: { ...fs },
		treeSeason: !1,
		lightColor: "",
		traffic: "theme",
		trafficGain: 1,
		roadLamps: "theme",
		windowLights: "theme",
		reflections: Bu(),
		waterMirror: { ...$t },
		officialFlood: { ...Ki },
		floodWater: { ...xa },
		routeRibbon: Vu(),
		serviceZones: Hu(),
		serviceRings: Uu(),
		detail: "schematic",
		sensorSpheres: { ...at },
		fireflies: { ...Je },
		windParticles: {
			enabled: !1,
			count: 6e3,
			speedUp: 40,
			fade: .97,
			size: 1.5,
			color: ""
		},
		mobility: { ...Ye },
		noiseWaves: { ...u },
		noiseVolume: { ...d },
		soundRelief: { ...f },
		solarPanels: { ...h },
		innerGlow: Wu(),
		reliefRuler: Gu(),
		labelHalo: Ku(),
		groundGlow: qu(),
		shoreHalo: Ju(),
		valleyFog: td(),
		firefly: ud(),
		chromaticHillshade: hd(),
		stadiums: gd(),
		satelliteNight: Sd(),
		treeBalls: Cd(),
		osmTrees: {
			enabled: !1,
			max: 10,
			radius: 160
		},
		seasonTrees: {
			enabled: !1,
			season: "summer",
			blend: 2
		},
		floodSceneHit: {
			enabled: !1,
			color: "#00e5ff"
		},
		scaleFigure: {
			enabled: !1,
			at: [0, 0],
			height: 1.7,
			color: "#2b2f36"
		},
		glassDome: {
			enabled: !1,
			centre: [0, 0],
			radius: 900,
			variant: "milk",
			opacity: 1,
			snow: {
				count: 0,
				size: 3,
				fall: 40
			},
			onlyGlobe: !1,
			support: "none"
		},
		seasonWind: { ...Dt },
		pixelCloud: { ...n },
		generalize: { ...Td },
		grass: { ...Ze },
		leaves: Fd(),
		petals: Id(),
		windFlow: Ld(),
		hexBoard: Hd(),
		lifts: { ...ot },
		chapter: Ud(),
		pulses: { ...st },
		vitrine: { ...fi },
		grade: { ...ps },
		wetStreets: { ...Ys },
		streetSurface: { ...dt },
		riverBanks: Wd(),
		rainGardens: Gd(),
		nightVeil: { ...$s },
		extrusionRise: { ...rc },
		portal: { ...uc },
		sheetFade: { ...Tc },
		terrainLift: { ...Mc },
		sheetLife: { ...zc },
		sheetWindow: { ...yc },
		pulse: { ...Wc },
		atmosphere: Kd(),
		ghost: qd(),
		buildingStyle: ff(),
		balloons: pf(),
		groundImagery: yf(),
		roofs: Jd(),
		snow: Yd(),
		maquettes: Xd(),
		facades: Zd(),
		realFacade: { ...m },
		buildingDetail: { ...re },
		facadeShader: { ...rt },
		simulator: { ...ie },
		realismMax: { ...it },
		facadePlants: { ...ee },
		roofGarden: { ...g },
		roofSolar: { ...p },
		cards: ef(),
		fogHeight: { ...ve },
		gi: tf(),
		viewshed: { ...oi },
		cameraGround: { ...ye },
		bloom: { ...l },
		ink: { ...ge },
		clouds: { ...ae },
		sunriseFront: { ...z },
		sunWarmth: { ...Fs },
		frameNote: { ...Rs },
		scaleCounter: { ...lt },
		cycleLanes: {
			enabled: !1,
			color: "#4f9a5a"
		},
		paving: {
			enabled: !1,
			fromZoom: 17,
			color: "#a19d96",
			joint: "#6c6964"
		},
		closeup: { ...ct },
		realismLight: {
			...ut,
			anchors: [...ut.anchors]
		},
		...Rr
	};
}
function xf(e, t) {
	let n = _e(Q(t) ? t.soundCity : void 0);
	if (!n) return e;
	let r = Q(t) && Q(t.noiseVolume) && "form" in t.noiseVolume;
	return {
		...e,
		noiseVolume: {
			...e.noiseVolume,
			anim: n,
			form: r || n.look !== "particles" ? e.noiseVolume.form : "fog"
		}
	};
}
function Sf(e) {
	return e.buildingStyle.style === "ink" && !e.ink.enabled ? {
		...e,
		ink: {
			...e.ink,
			enabled: !0
		}
	} : e;
}
var Cf = /* @__PURE__ */ new WeakMap();
function wf(e) {
	if (!e) return $(bf(e), {});
	let t = Cf.get(e);
	return t || (t = Ef(Sf(Vd(xf(No($(bf(e), e.fx ?? {})), e.fx), e.fx))), Cf.set(e, t)), t;
}
var Tf = typeof location < "u" ? (new URLSearchParams(location.search).get("off") ?? "").split(",").map((e) => e.trim()).filter(Boolean) : [];
function Ef(e) {
	if (!Tf.length) return e;
	let t = e;
	for (let e of Tf) {
		let [n, r] = e.split("."), i = t[n];
		if (r && i && typeof i == "object") {
			let e = i;
			e[r] = typeof e[r] == "number" ? 0 : typeof e[r] == "string" && "";
		} else n === "windowLights" ? t[n] = "off" : i && typeof i == "object" && "enabled" in i && (i.enabled = !1);
	}
	return e;
}
function Df(e) {
	let t = Math.max(0, (e.spacing - e.width) / 2 / e.spacing);
	return [
		t,
		1 - t,
		Math.min(1, e.sill / e.storey),
		Math.min(1, (e.sill + e.height) / e.storey)
	];
}
export { Vc as $, Ft as $i, da as $n, Or as $r, cs as $t, Qu as A, tn as Ai, qa as An, Si as Ar, zs as At, kl as B, Ht as Bi, uo as Bn, $r as Br, Js as Bt, sd as C, Mn as Ci, Ua as Cn, Oi as Cr, Xs as Ct, ad as D, ln as Di, Ja as Dn, vi as Dr, As as Dt, od as E, $t as Ei, N as En, yi as Er, ks as Et, eu as F, en as Fi, oo as Fn, ni as Fr, js as Ft, bl as G, zt as Gi, ja as Gn, Br as Gr, $o as Gt, Ml as H, Qt as Hi, to as Hn, Xr as Hr, ms as Ht, Gl as I, pn as Ii, La as In, ii as Ir, Ls as It, ml as J, Rt as Ji, ka as Jn, Hr as Jr, F as Jt, wl as K, Yt as Ki, Na as Kn, Ur as Kr, Zo as Kt, Hl as L, hn as Li, ro as Ln, ri as Lr, Ks as Lt, Zu as M, un as Mi, Ba as Mn, mi as Mr, W as Mt, bu as N, on as Ni, so as Nn, pi as Nr, qs as Nt, cd as O, fn as Oi, Ra as On, wi as Or, Ps as Ot, $l as P, mn as Pi, lo as Pn, li as Pr, Gs as Pt, Gc as Q, It as Qi, _a as Qn, Dr as Qr, os as Qt, Pl as R, nn as Ri, Qa as Rn, Zr as Rr, Us as Rt, md as S, On as Si, Fa as Sn, Li as Sr, Ys as St, id as T, Cn as Ti, Wa as Tn, _i as Tr, Vs as Tt, Dl as U, Gt as Ui, Ia as Un, Vr as Ur, es as Ut, jl as V, Vt as Vi, ao as Vn, Jr as Vr, hs as Vt, Sl as W, Bt as Wi, Pa as Wn, zr as Wr, ts as Wt, rl as X, Jt as Xi, Ta as Xn, Lr as Xr, ls as Xt, il as Y, Wt as Yi, Ea as Yn, Ir as Yr, as as Yt, al as Z, Zt as Zi, va as Zn, Nr as Zr, is as Zt, Pd as _, Pn as _i, ho as _n, Zi as _r, ac as _t, hf as a, lr as ai, Go as an, oa as ar, Ac as at, xd as b, Un as bi, yo as bn, Fi as br, nc as bt, _f as c, rr as ci, Uo as cn, sa as cr, xc as ct, af as d, Xn as di, fo as dn, Wi as dr, uc as dt, jt as ea, wr as ei, us as en, fa as er, Hc as et, uf as f, er as fi, vo as fn, Qi as fr, vc as ft, Dd as g, $n as gi, go as gn, ta as gr, gc as gt, sf as h, tr as hi, Eo as hn, Ji as hr, _c as ht, Df as i, mr as ii, Ro as in, qi as ir, jc as it, $u as j, rn as ji, Xa as jn, xi as jr, Ds as jt, ld as k, sn as ki, Ka as kn, Ci as kr, Ns as kt, of as l, ir as li, Mo as ln, ca as lr, wc as lt, df as m, Yn as mi, xo as mn, ra as mr, pc as mt, bf as n, D as ni, Fo as nn, Ui as nr, Lc as nt, vf as o, fr as oi, Wo as on, la as or, Dc as ot, lf as p, qn as pi, To as pn, na as pr, mc as pt, _l as q, Kt as qi, Oa as qn, qr, ss as qt, wf as r, _r as ri, Bo as rn, Hi as rr, Pc as rt, gf as s, dr as si, Lo as sn, aa as sr, bc as st, $ as t, Pt as ta, yr as ti, Yo as tn, Gi as tr, Rc as tt, nf as u, Wn as ui, jo as un, ia as ur, Sc as ut, Nd as v, Fn as vi, wo as vn, Bi as vr, lc as vt, rd as w, jn as wi, Ga as wn, Di as wr, Os as wt, bd as x, Hn as xi, Va as xn, Ii as xr, Qs as xt, vd as y, Rn as yi, Oo as yn, Ai as yr, cc as yt, Il as z, Xt as zi, Ya as zn, Qr as zr, gs as zt };
