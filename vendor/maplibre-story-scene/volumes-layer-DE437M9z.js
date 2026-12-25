import { Qr as e, Yr as t, Z as n, i as r, si as i, tn as a } from "./fx-BVC9kUCe.js";
import { a as o, c as s, l as c, u as l } from "./building-look-DJtIU_VW.js";
import { a as u, c as d, i as f, n as p, o as m, r as h, s as g, t as _ } from "./facade-real-CgiHfEZ2.js";
import { C as v, E as y, _ as b, a as x, b as S, c as C, f as w, g as ee, h as T, i as E, l as te, m as D, n as ne, o as re, p as ie, r as ae, s as oe, t as O, u as k, v as A, y as se } from "./simulator-look-i9Ll03Wf.js";
import { n as ce, r as le } from "./volumes-DH5cxlYH.js";
import { n as j } from "./reveal-FrMYwjJh.js";
import { p as ue } from "./cyber-city-DDtgctAe.js";
import { a as de, c as M, i as fe, n as N, o as pe, r as me, t as P } from "./facade-shader-yKw2j5xX.js";
import { a as F, n as I, t as he } from "./realism-max-D0hXadED.js";
import { a as ge, f as _e } from "./realism-light-DzWUVCP8.js";
import { i as ve } from "./maplibre-gl-DSJk2B9l.js";
import { t as ye } from "./motion-jNm3kfKg.js";
import { t as be } from "./anim-clock-CYCznRoQ.js";
import { c as xe, l as Se, n as Ce, p as we } from "./disc-clip-D4EBz-uL.js";
import { a as Te, i as Ee } from "./walls-DaXZloa7.js";
import { i as L, o as De } from "./sun-shadows-CEIjAwnw.js";
import { c as Oe, s as ke, u as Ae } from "./drape-CJEuNbSK.js";
import { t as je } from "./building-overrides-BaeI1Jsh.js";
import { r as Me, t as Ne } from "./tiles-bIZonZFb.js";
import { D as R, Dn as Pe, E as Fe, Mt as z, On as Ie, P as Le, S as Re, Vt as ze, b as Be, ct as Ve, dt as He, hn as Ue, jn as We, kt as Ge, nr as B, rr as V, rt as Ke, tr as H, x as qe, y as U, zt as W } from "./three.module-DNVJTf8V.js";
import { i as Je, r as Ye, t as Xe } from "./layer-camera-Bt6SLn8n.js";
import { n as Ze, r as Qe } from "./renderers-B4sAkyYO.js";
import { t as $e } from "./frame-cap-iHRzfy7X.js";
import { n as et } from "./green-roof-QwPm27Y4.js";
import { bloomSources as tt } from "./bloom-layer-B7wWGm-r.js";
import { t as G } from "./gpu-timer-4IA-aSEY.js";
import { n as K } from "./tile-cut-T1SHlWPe.js";
import { n as q } from "./pattern-glsl-B6dZJzn_.js";
import { a as nt, i as rt, n as it, o as at, r as ot, t as st } from "./aerial-DeSwC98I.js";
import { c as ct, l as lt } from "./city-shaders-CY4e1SCm.js";
import { i as ut, t as dt } from "./traffic-load-field-V9HXIQQL.js";
import { a as ft, i as pt, l as mt, o as ht } from "./realism-light-glsl-CnVOlGpF.js";
import { b as gt, f as _t, i as vt, m as yt, n as bt, o as xt, p as St, r as Ct, s as wt, u as Tt, v as Et, y as Dt } from "./foliage-cards-CddKS5hq.js";
import { registerRlCaster as Ot, setRlCsm as kt } from "./realism-light-layer-B2baFlFD.js";
import { t as At } from "./slope-buildings-flag-Lx5TPSM8.js";
import { t as jt } from "./realism-max-glsl-Dl98y5ay.js";
function Mt(e, t, n) {
	let r = 2 ** n;
	return [e / r * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * t / r))) * 180 / Math.PI];
}
function Nt(e, t, n, r) {
	let i = e.slice(0, -1).map(([e, n]) => K(e, n, t));
	if (i.every(([e, t]) => e >= n && e <= n + 1 && t >= r && t <= r + 1)) return {
		ring: e,
		cut: Array(Math.max(0, e.length - 1)).fill(!1)
	};
	let a = [
		[
			0,
			n,
			1
		],
		[
			0,
			n + 1,
			-1
		],
		[
			1,
			r,
			1
		],
		[
			1,
			r + 1,
			-1
		]
	];
	for (let [e, t, n] of a) {
		let r = [], a = (r) => (r[e] - t) * n >= 0;
		for (let n = 0; n < i.length; n++) {
			let o = i[n], s = i[(n + 1) % i.length], c = a(o), l = a(s);
			if (c && r.push(o), c !== l) {
				let n = (t - o[e]) / (s[e] - o[e]), i = [o[0] + (s[0] - o[0]) * n, o[1] + (s[1] - o[1]) * n];
				i[e] = t, r.push(i);
			}
		}
		if (i = r, i.length < 3) return {
			ring: [],
			cut: []
		};
	}
	let o = (e, t) => e[0] === t[0] && (e[0] === n || e[0] === n + 1) || e[1] === t[1] && (e[1] === r || e[1] === r + 1), s = i.map((e, t) => o(e, i[(t + 1) % i.length])), c = i.map(([e, n]) => Mt(e, n, t));
	return {
		ring: [...c, c[0]],
		cut: s
	};
}
var Pt = (e) => {
	let t = 0;
	for (let n = 0; n < e.length - 1; n++) t += e[n][0] * e[n + 1][1] - e[n + 1][0] * e[n][1];
	return t / 2;
};
function Ft(e, t = .6) {
	let n = [];
	for (let { ring: t, cut: r } of e) for (let e = 0; e < t.length - 1; e++) r[e] || n.push({
		a: t[e],
		b: t[e + 1],
		used: !1
	});
	if (!n.length) return null;
	let r = [];
	for (let e of n) {
		if (e.used) continue;
		e.used = !0;
		let i = [e.a, e.b], a = e.b;
		for (let r = 0; r <= n.length && !(Math.hypot(a[0] - e.a[0], a[1] - e.a[1]) <= t && i.length > 3); r++) {
			let e = -1, r = t;
			for (let t = 0; t < n.length; t++) {
				if (n[t].used) continue;
				let i = Math.hypot(n[t].a[0] - a[0], n[t].a[1] - a[1]);
				i <= r && (r = i, e = t);
			}
			if (e < 0) return null;
			n[e].used = !0, r > 1e-9 && (i[i.length - 1] = [(a[0] + n[e].a[0]) / 2, (a[1] + n[e].a[1]) / 2]), i.push(n[e].b), a = n[e].b;
		}
		if (Math.hypot(a[0] - e.a[0], a[1] - e.a[1]) > t) return null;
		i[i.length - 1] = i[0], r.push(It(i));
	}
	return r;
}
function It(e, t = .02) {
	let n = e.slice(0, -1);
	for (let e = 0; n.length > 3 && e < n.length;) {
		let r = n[(e + n.length - 1) % n.length], i = n[e], a = n[(e + 1) % n.length], o = Math.hypot(a[0] - r[0], a[1] - r[1]), s = o > 0 ? Math.abs((i[0] - r[0]) * (a[1] - r[1]) - (i[1] - r[1]) * (a[0] - r[0])) / o : 0, c = (i[0] - r[0]) * (a[0] - r[0]) + (i[1] - r[1]) * (a[1] - r[1]) >= 0 && (i[0] - a[0]) * (r[0] - a[0]) + (i[1] - a[1]) * (r[1] - a[1]) >= 0;
		s < t && c ? n.splice(e, 1) : e++;
	}
	return [...n, n[0]];
}
function Lt(e) {
	if (e.length < 2 && !e.some((e) => e.some((e) => e.cut.some(Boolean)))) return e;
	let t = Ft(e.flat());
	if (!t) return e;
	let n = t.filter((e) => Pt(e) > 0), r = t.filter((e) => Pt(e) <= 0);
	if (!n.length) return e;
	let i = (e, t) => {
		let n = !1;
		for (let r = 0, i = t.length - 2; r < t.length - 1; i = r++) t[r][1] > e[1] != t[i][1] > e[1] && e[0] < (t[i][0] - t[r][0]) * (e[1] - t[r][1]) / (t[i][1] - t[r][1]) + t[r][0] && (n = !n);
		return n;
	}, a = (e) => ({
		ring: e,
		cut: Array(e.length - 1).fill(!1)
	}), o = n.map((e) => [a(e)]);
	for (let e of r) {
		let t = n.findIndex((t) => i(e[0], t));
		t >= 0 && o[t].push(a(e));
	}
	return o;
}
var Rt = "\n// Green on the facade (planters, climbers): c the wall's colour so far (lit), uv metres along the wall from its corner\n// and above the ground, cell / f the bay grid (which window, where in its cell), seed the building's, world the point\n// in the layer's local metres. Returns the colour to draw.\nvec3 facadeGreen(vec3 c, vec2 uv, vec2 cell, vec2 f, float seed, vec3 world) { return c; }\n// A garden on a flat roof: c the roof's colour so far (lit), world the point (z = the roof's height above the sea),\n// seed the building's, sunUp 0..1 how much the sun is up. Returns the colour to draw.\nvec3 roofGarden(vec3 c, vec3 world, float seed, float sunUp) { return c; }\n", zt = [
	"#ece8df",
	"#e4dccb",
	"#d9cdb6",
	"#cfc8bd",
	"#c8c0b2",
	"#e8dcc4",
	"#e6d3c0",
	"#d6dccb",
	"#dcd3dc",
	"#ebe0b8"
], Bt = 7, Vt = 2, Ht = 3, Ut = (e) => e - Math.floor(e);
function Wt(e, t, n, r) {
	let i = l(e.material);
	if (i > 0) return {
		kind: i,
		color: null
	};
	let a = y(typeof e.kind == "string" ? e.kind : null), o = Ut(n * 7.31 + .17), s = Ut(n * 13.7 + .53), c = zt[Math.floor(s * zt.length) % zt.length], u = t > 40, d = t >= r.glassFromH;
	return (a === "office" || a === "shop") && d ? o < r.glassShare ? {
		kind: Ht,
		color: null
	} : {
		kind: Vt,
		color: c
	} : a === "home" || t >= 15 && a === null || u ? {
		kind: t >= 15 && o < r.panelShare ? Vt : Bt,
		color: c
	} : {
		kind: 0,
		color: null
	};
}
var Gt = (e) => e - Math.floor(e);
function Kt(e, t) {
	return t.length ? t[Math.floor(Gt(e * .6180339887 + .137) * t.length) % t.length] : null;
}
function qt(e) {
	return e.enabled && e.colors > 0 && !e.tagged && !e.dataColour && !e.glass && !e.worship;
}
function Jt(e) {
	if (e.recorded > 0) return e.recorded;
	if (!(e.vary > 0)) return 0;
	let t = 1 + Math.min(1, e.vary) * .18 * (2 * Gt(e.seed * 7.77 + .31) - 1);
	return e.base * t * (e.historic ? 1.12 : 1);
}
var J = Math.fround, Yt = (e) => J(e - Math.floor(e));
function Y(e, t) {
	let n = Yt(J(J(e) * J(.1031))), r = Yt(J(J(t) * J(.1031))), i = n, a = J(J(J(n * J(r + J(33.33))) + J(r * J(i + J(33.33)))) + J(i * J(n + J(33.33)))), o = J(n + a), s = J(r + a), c = J(i + a);
	return Yt(J(J(o + s) * c));
}
function Xt(e, t, n, r, i) {
	if (!(i.cover > 0) || i.solar > 0 && Math.min(1, Math.max(0, i.solar * (.8 + .4 * Y(J(r * 13), 5.9)))) >= Y(J(J(Math.floor(e / n[0]) * J(1.7)) + J(r * 5.3)), J(J(Math.floor(t / n[1]) * J(1.7)) + J(r * 5.3)))) return !1;
	let a = (e, t) => {
		let n = (e % t + t) % t;
		return Math.min(n, t - n) < 1;
	};
	return !(a(e, n[0]) || a(t, n[1]));
}
var Zt = (e, t, n, r) => {
	let i = r[0] - n[0], a = r[1] - n[1], o = i * i + a * a, s = o > 0 ? Math.max(0, Math.min(1, ((e - n[0]) * i + (t - n[1]) * a) / o)) : 0;
	return Math.hypot(e - n[0] - s * i, t - n[1] - s * a);
};
function Qt(e, t, n) {
	let r = !1;
	for (let i of n) for (let n = 0, a = i.length - 2; n < i.length - 1; a = n++) i[n][1] > t != i[a][1] > t && e < (i[a][0] - i[n][0]) * (t - i[n][1]) / (i[a][1] - i[n][1]) + i[n][0] && (r = !r);
	return r;
}
function $t(e, t, n, r, i, a = 4e3, o = Infinity) {
	let s = [];
	if (!e[0] || e[0].length < 4 || !(t.size[0] > 2 * r.edge) || !(t.size[1] > 2 * r.edge) || r.density <= 0) return s;
	let c = m(t.size), l = Math.cos(t.angle), u = Math.sin(t.angle), d = (e, n) => [t.origin[0] + e * l - n * u, t.origin[1] + e * u + n * l], f = Math.ceil(t.size[0] / 2.5), p = Math.ceil(t.size[1] / 2.5);
	for (let t = 0; t < f; t++) for (let l = 0; l < p; l++) for (let u = 0; u < 2; u++) {
		if (s.length >= a) return s;
		if (Y(Math.floor(t / 3) * 2.17 + n * 31, Math.floor(l / 3) * 1.37 + n * 29) > .5 * r.density || Y(t * 1.31 + u * 7.7 + n * 19, l * .77 + n * 23) > .9 * r.density) continue;
		let f = (t + .2 + .6 * Y(t + u * 3.1 + n * 7, l * 1.9 + 4.2)) * 2.5, p = (l + .2 + .6 * Y(t * 2.3 + 1.1, l + u * 5.3 + n * 11)) * 2.5, m = tn.minH + (tn.maxH - tn.minH) * Y(t * .37 + u, l * .53 + n * 3.7), h = tn.crown * m;
		if (!Xt(f, p, c, n, r) || !Xt(f - h, p, c, n, r) || !Xt(f + h, p, c, n, r) || !Xt(f, p - h, c, n, r) || !Xt(f, p + h, c, n, r)) continue;
		let [g, _] = d(f, p);
		if (Math.hypot(g, _) > o || !Qt(g, _, e)) continue;
		let v = Infinity;
		e.forEach((e, t) => {
			for (let n = 0; n < e.length - 1; n++) i?.[t]?.[n] || (v = Math.min(v, Zt(g, _, e[n], e[n + 1])));
		}), !(v < r.edge + h) && s.push({
			x: g,
			y: _,
			h: m,
			r: h,
			tone: Y(f * 3.1, p * 2.7 + n)
		});
	}
	return s;
}
var en = {
	radius: 180,
	shrubs: 4e3,
	tufts: 6e3,
	shrubCell: 2.2,
	tuftCell: 1.4
}, tn = {
	minH: 3.5,
	maxH: 5.5,
	crown: .45,
	nearRadius: 450
};
function nn(e, t) {
	return {
		treeRadius: e < 17 ? tn.nearRadius : Infinity,
		understorey: e >= Math.max(16, t + 1.5)
	};
}
function rn(e, t, n, r = 1) {
	return t < n ? !1 : e === "shrub" ? t >= n + 2 : e === "tuft" ? t >= n + 3 : e === "near" == t >= n + r;
}
function an(e, t, n, r, i, a, o = en.radius) {
	let s = [];
	if (!e[0] || e[0].length < 4 || r.density <= 0 || !(t.size[0] > 2 * r.edge) || !(t.size[1] > 2 * r.edge)) return s;
	let c = m(t.size), l = Math.cos(t.angle), u = Math.sin(t.angle), d = {
		1: 0,
		2: 0
	};
	for (let f of [1, 2]) {
		let p = f === 1 ? en.shrubCell : en.tuftCell, m = f === 1 ? a.shrubs : a.tufts, h = Math.ceil(t.size[0] / p), g = Math.ceil(t.size[1] / p);
		for (let a = 0; a < h && d[f] < m; a++) for (let h = 0; h < g && d[f] < m; h++) {
			if (Y(a * 1.13 + f * 3.3 + n * 17, h * .91 + n * 13) > (f === 1 ? .55 : .92) * r.density) continue;
			let m = (a + .15 + .7 * Y(a * 2.9 + f, h * 1.7 + n * 5)) * p, g = (h + .15 + .7 * Y(a * 1.9 + 3.1, h * 2.3 + f + n * 7)) * p, _ = t.origin[0] + m * l - g * u, v = t.origin[1] + m * u + g * l;
			if (Math.hypot(_, v) > o) continue;
			let y = Y(m * 2.3 + f, g * 1.9 + n), b = f === 1 ? 1 + .5 * y : .3 + .2 * y, x = f === 1 ? .45 * b + .2 : .5 + .25 * y;
			if (!Xt(m, g, c, n, r) || !Qt(_, v, e)) continue;
			let S = Infinity;
			e.forEach((e, t) => {
				for (let n = 0; n < e.length - 1; n++) i?.[t]?.[n] || (S = Math.min(S, Zt(_, v, e[n], e[n + 1])));
			}), !(S < r.edge + x) && (s.push({
				kind: f,
				x: _,
				y: v,
				h: b,
				r: x,
				tone: Y(m * 3.7, g * 2.1 + n + f)
			}), d[f]++);
		}
	}
	return s;
}
function on(e) {
	let t = Math.min(1, Math.max(0, e));
	return [
		108 / 255 + 60 / 255 * t,
		192 / 255 + 32 / 255 * t,
		74 / 255 + 16 / 255 * t
	];
}
function sn(e, t) {
	let n = Infinity, r = Infinity, i = -Infinity, a = -Infinity;
	for (let t of e) for (let [e, o] of t[0] ?? []) e < n && (n = e), e > i && (i = e), o < r && (r = o), o > a && (a = o);
	return n <= t[2] && i >= t[0] && r <= t[3] && a >= t[1];
}
function cn(e, t, n, r, i = 2) {
	if (r[2] < t - i || r[2] > n + i) return !1;
	let a = !1;
	for (let t of e) for (let e = 0, n = t.length - 2; e < t.length - 1; n = e++) t[e][1] > r[1] != t[n][1] > r[1] && r[0] < (t[n][0] - t[e][0]) * (r[1] - t[e][1]) / (t[n][1] - t[e][1]) + t[e][0] && (a = !a);
	if (a) return !0;
	for (let t of e) for (let e = 0; e < t.length - 1; e++) {
		let n = t[e], a = t[e + 1], o = a[0] - n[0], s = a[1] - n[1], c = o * o + s * s, l = c > 0 ? Math.max(0, Math.min(1, ((r[0] - n[0]) * o + (r[1] - n[1]) * s) / c)) : 0;
		if (Math.hypot(r[0] - n[0] - l * o, r[1] - n[1] - l * s) < i) return !0;
	}
	return !1;
}
var ln = [
	{
		place: "manhattan",
		id: "bin/1036156",
		crown: "chrysler",
		name: {
			en: "Chrysler Building",
			ro: "Chrysler Building"
		},
		match: /chrysler building/i,
		at: [-73.97535, 40.75161]
	},
	{
		place: "manhattan",
		id: "bin/1015862",
		crown: "empire",
		name: {
			en: "Empire State Building",
			ro: "Empire State Building"
		},
		match: /empire state building/i,
		at: [-73.98566, 40.74844]
	},
	{
		place: "manhattan",
		id: "bin/1088469",
		crown: "wtc",
		name: {
			en: "One World Trade Center",
			ro: "One World Trade Center"
		},
		match: /one world trade/i,
		at: [-74.01338, 40.713]
	},
	{
		place: "manhattan",
		id: "bin/1076262",
		crown: "rock30",
		name: {
			en: "30 Rockefeller Plaza",
			ro: "30 Rockefeller Plaza"
		},
		match: /30 rockefeller|comcast building/i,
		at: [-73.97932, 40.75893]
	},
	{
		place: "cluj-napoca",
		id: "ov/2e0f42c1-603b-4666-8dc0-439e857ca9a7",
		crown: "st-michael",
		name: {
			en: "St Michael's Church",
			ro: "Biserica Sfântul Mihail"
		},
		match: /sf[aâ]ntul mihail/i,
		at: [23.58948, 46.76984]
	},
	{
		place: "cluj-napoca",
		id: "ov/359317e0-75d1-452d-bbe5-b66e428b86b6",
		crown: "orthodox",
		name: {
			en: "Orthodox Cathedral",
			ro: "Catedrala Ortodoxă"
		},
		match: /catedrala ortodox[aă].*adormirea/i,
		at: [23.5963, 46.77196]
	},
	{
		place: "cluj-napoca",
		id: "ov/3d2f83fd-6f2a-42a1-80b0-729c96fe0929",
		crown: "theatre",
		name: {
			en: "National Theatre",
			ro: "Teatrul Național"
		},
		match: /teatrul na[tț]ional/i,
		at: [23.5972, 46.77029]
	}
], un = (e, t) => Math.hypot((e[0] - t[0]) * 111320 * Math.cos(e[1] * Math.PI / 180), (e[1] - t[1]) * 110540);
function dn(e, t) {
	if (e.parts === 1 || o(e.roof)) return null;
	let n = typeof e.id == "string" ? e.id : null, r = typeof e.name == "string" ? e.name : null;
	for (let e of ln) if (n !== null && n === e.id || r !== null && t && e.match.test(r) && un(t, e.at) <= 150) return e;
	return null;
}
var fn = (e, t, n, r) => {
	let i = n[0] - t[0], a = n[1] - t[1], o = n[2] - t[2], s = r[0] - t[0], c = r[1] - t[1], l = r[2] - t[2], u = a * l - o * c, d = o * s - i * l, f = i * c - a * s, p = Math.hypot(u, d, f);
	if (!(p < 1e-9)) for (let i of [
		t,
		n,
		r
	]) e.pos.push(i[0], i[1], i[2]), e.nrm.push(u / p, d / p, f / p);
}, X = (e, t, n, r, i, a, o, s) => {
	let c = Math.cos(i), l = Math.sin(i);
	return Array.from({ length: a }, (i, u) => {
		let d = o + u / a * 2 * Math.PI, f = Math.cos(d) * n, p = Math.sin(d) * r;
		return [
			e + f * c - p * l,
			t + f * l + p * c,
			s
		];
	});
};
function pn(e, t, n, r = !1) {
	let i = t.length;
	for (let r = 0; r < i; r++) {
		let a = (r + 1) % i;
		fn(e, t[r], t[a], n[a]), fn(e, t[r], n[a], n[r]);
	}
	if (r) for (let t = 1; t < i - 1; t++) fn(e, n[0], n[t], n[t + 1]);
}
var Z = Math.SQRT2, mn = Math.PI / 4, hn = (e, t, n, r, i, a, o, s, c, l) => pn(e, X(t, n, i / 2 * Z, a / 2 * Z, r, 4, mn, c), X(t, n, o / 2 * Z, s / 2 * Z, r, 4, mn, l), !0), Q = (e, t, n, r, i, a, o, s = 8, c = 0) => pn(e, X(t, n, r, r, 0, s, c, a), X(t, n, i, i, 0, s, c, o), i > 0);
function gn(e, t, n, r, i, a, o = 10, s = 4) {
	for (let c = 0; c < s; c++) {
		let l = c / s * (Math.PI / 2), u = (c + 1) / s * (Math.PI / 2), d = c === s - 1 ? 0 : r * Math.cos(u);
		pn(e, X(t, n, r * Math.cos(l), r * Math.cos(l), 0, o, 0, a + i * Math.sin(l)), X(t, n, d, d, 0, o, 0, a + i * Math.sin(u)));
	}
}
var $ = (e, t) => {
	let n = {
		pos: [],
		nrm: []
	};
	return t(n), {
		tris: n,
		colour: e
	};
}, _n = {
	steel: "#b9c0c6",
	dark: "#2f343b",
	stone: "#b8ad98",
	slate: "#4a4f55",
	lead: "#8d9296",
	copper: "#6f8f86"
};
function vn(e, t) {
	let [n, r] = t.size, i = Math.min(n, r), a = t.angle, o = Math.cos(a), s = Math.sin(a);
	if (!(i >= 4)) return [];
	let c = (e, i) => [t.origin[0] + e * n * o - i * r * s, t.origin[1] + e * n * s + i * r * o], [l, u] = c(.5, .5), d = _n;
	switch (e) {
		case "chrysler": {
			let e = 8.5, t = [], n = .36 * i, r = 0, o = {
				pos: [],
				nrm: []
			}, s = $(d.steel, (t) => {
				for (let i = 0; i < 7; i++) {
					let i = n * .78;
					hn(t, l, u, a, n, n, i, i, r, r + e);
					let s = X(l, u, n / 2 * Z * 1.01, n / 2 * Z * 1.01, a, 4, mn, r + .4), c = X(l, u, i / 2 * Z * 1.01, i / 2 * Z * 1.01, a, 4, mn, r + e - .4);
					for (let e = 0; e < 4; e++) {
						let t = (e + 1) % 4, n = (e, t, n) => [
							e[0] + (t[0] - e[0]) * n,
							e[1] + (t[1] - e[1]) * n,
							e[2] + (t[2] - e[2]) * n
						];
						fn(o, n(s[e], s[t], .22), n(s[e], s[t], .78), n(c[e], c[t], .5));
					}
					n = i, r += e;
				}
				Q(t, l, u, n * .32, 0, r, r + 38, 6);
			});
			return t.push(s, {
				tris: o,
				colour: d.dark
			}), t;
		}
		case "empire": return [$("", (e) => {
			hn(e, l, u, a, .42 * n, .36 * r, .42 * n, .36 * r, 0, 20), hn(e, l, u, a, .26 * n, .24 * r, .26 * n, .24 * r, 20, 34);
		}), $(d.steel, (e) => {
			Q(e, l, u, .07 * i, .045 * i, 34, 80, 8), Q(e, l, u, .9, .3, 80, 142, 6);
		})];
		case "wtc": return [$("", (e) => pn(e, X(l, u, .5 * i * Z * .98, .5 * i * Z * .98, a, 4, mn, 0), X(l, u, .36 * i * Z, .36 * i * Z, a, 4, 0, 16), !0)), $(d.steel, (e) => {
			Q(e, l, u, .16 * i, .16 * i, 16, 19, 12), Q(e, l, u, 2.4, .4, 19, 140, 6);
		})];
		case "rock30": return [$("", (e) => {
			let t = n >= r;
			hn(e, l, u, a, (t ? .78 : .34) * n, (t ? .34 : .78) * r, (t ? .78 : .34) * n, (t ? .34 : .78) * r, 0, 12), hn(e, l, u, a, (t ? .5 : .24) * n, (t ? .24 : .5) * r, (t ? .5 : .24) * n, (t ? .24 : .5) * r, 12, 22);
		})];
		case "st-michael": {
			let e = n >= r, t = Math.min(.32 * i, 11), [o, s] = e ? c(Math.cos(a) >= 0 ? .1 : .9, .5) : c(.5, Math.sin(a) <= 0 ? .1 : .9);
			return [$(d.stone, (e) => hn(e, o, s, a, t, t, t, t, 0, 30)), $(d.slate, (e) => Q(e, o, s, t / 2 * 1.05, 0, 30, 56, 8, Math.PI / 8))];
		}
		case "orthodox": {
			let e = .22 * i, t = [$("", (t) => Q(t, l, u, e, e, 0, 7, 12)), $(d.lead, (t) => gn(t, l, u, e * 1.05, e * .95, 7, 12))];
			for (let [e, n] of [
				[.2, .2],
				[.8, .2],
				[.8, .8],
				[.2, .8]
			]) {
				let [r, a] = c(e, n);
				t.push($("", (e) => Q(e, r, a, .08 * i, .08 * i, 0, 4, 8)), $(d.lead, (e) => gn(e, r, a, .085 * i, .08 * i, 4, 8, 3)));
			}
			return t;
		}
		case "theatre": return [$("", (e) => Q(e, l, u, .24 * i, .24 * i, 0, 3, 12)), $(d.copper, (e) => gn(e, l, u, .25 * i, .17 * i, 3, 12))];
	}
}
var yn = (e) => me.slice(0, -1).map((t, n) => `s < ${(n + 1.5).toFixed(1)} ? ${e(n)} : `).join("") + e(me.length - 1), bn = `
// A band of half width hw round 0 at c, aa the pixel's footprint: never thinner than a pixel, dimmed by as much.
float mdLine(float c, float hw, float aa) {
  aa = max(aa, 1e-4);
  float e = max(hw, aa * 0.5);
  return (1.0 - smoothstep(e - aa, e + aa, abs(c))) * min(1.0, hw / e);
}
// The same band every period (the brickwork's joints); aa the footprint of coord / period (taken by the caller,
// outside any per-building branch).
float mdGrid(float coord, float period, float hw, float aa) {
  float q = coord / period;
  return mdLine(0.5 - abs(fract(q) - 0.5), hw / period, aa);
}
float mdNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hh(i), hh(i + vec2(1.0, 0.0)), u.x), mix(hh(i + vec2(0.0, 1.0)), hh(i + vec2(1.0, 1.0)), u.x), u.y);
}
vec3 mdTrim(float s) { return ${yn((e) => M(me[e].trim))}; }
vec3 mdPane(float s) { return ${yn((e) => M(me[e].pane))}; }
float mdReflect(float s) { return ${yn((e) => me[e].reflectivity.toFixed(2))}; }
`, xn = "\nuniform vec4 uSimTint;  // strength (0 = off), the warm share, the cool share, the fins (0..1)\nuniform vec4 uSimLight; // the obstacle lights: colour x brightness (rgb), the share kept by day (a)\nvec3 simPane(vec3 pane, float r, vec3 sky, float k) {\n  float tone = 0.8 + 0.4 * fract(r * 17.31);\n  vec3 warm = vec3(0.86, 0.62, 0.32) * tone;\n  vec3 cool = mix(pane, sky, 0.55) * tone;\n  vec3 dark = pane * 0.45;\n  vec3 t = r < uSimTint.y ? warm : (r < uSimTint.y + uSimTint.z ? cool : dark);\n  return mix(pane, t, clamp(k, 0.0, 1.0));\n}\n", Sn = "\nattribute vec3 aNormal;\nattribute vec3 aColor;\nattribute vec3 aExtrusion;  // top (1 at the top of a wall, 0 at its foot), base, height (m)\nattribute vec4 aEdge;       // facade: along the wall from its corner, the wall's length, its index, the corner pier (m; -1 party wall / roof);\n                            // a roof: its panel blocks' size along and across its axis (m), that axis (radians from east), -1\nattribute vec2 aRoofUv;     // facade, a roof: the point's metres in the roof's own frame (core/facade-real.ts roofFrame)\nattribute vec4 aFacade;     // facade: the building's seed, the height its windows reach (m), the material (building-look.ts), the storey (m, 0 unknown)\nattribute float aGreen;     // facade: 1 = a roof the pipeline counts as a possible garden\nattribute float aBuilt;     // The building's year (0 none), for the reveal's clock (core/reveal.ts revealClock)\nuniform float uYearNow;\nuniform float uYearGate;\nuniform float uOnlyDated;   // 1 = only the buildings with a year are drawn (a uniform: the geometry is built once for the story)\nattribute float aMatte;     // 1 = matte, the closest detail (fx.realismMax) off on this building (fx.realFacade.onlySources); 0, also when the attribute is absent, = as before\nattribute float aLitDay;    // facade: the height the DAY's openings and planters reach (m); its own attribute, aGreen stays a float (the roof solar reads it so)\nuniform vec3 uLightPos;\nuniform vec3 uLightColor;\nuniform float uLightIntensity;\nuniform float uVerticalGradient;\nuniform float uFacade;\nvarying vec3 vColor;\nvarying vec3 vWorld;\nvarying vec3 vAlbedo;\nvarying vec3 vNormal;\nvarying vec2 vUv;\nvarying vec4 vEdge;\nvarying vec4 vFacade;\nvarying float vGreen;\nvarying float vLitDay;\nvarying float vMatte;\nvarying float vH;\nvarying float vHeight;\nvoid main() {\n  // MapLibre's fill_extrusion.vertex.glsl, step for step.\n  float colorvalue = aColor.r * 0.2126 + aColor.g * 0.7152 + aColor.b * 0.0722;\n  vec3 color = aColor + vec3(0.03);\n  float directional = clamp(dot(aNormal, uLightPos), 0.0, 1.0);\n  directional = mix((1.0 - uLightIntensity), max((1.0 - colorvalue + uLightIntensity), 1.0), directional);\n  if (aNormal.z == 0.0) {\n    directional *= ((1.0 - uVerticalGradient) + (uVerticalGradient * clamp((aExtrusion.x + max(0.0, aExtrusion.y)) * pow(max(0.0, aExtrusion.z) / 150.0, 0.5), mix(0.7, 0.98, 1.0 - uLightIntensity), 1.0)));\n  }\n  vColor = clamp(color * directional * uLightColor, mix(vec3(0.0), vec3(0.3), 1.0 - uLightColor), vec3(1.0));\n  vWorld = position;\n  vAlbedo = aColor; vNormal = aNormal; vEdge = aEdge; vFacade = aFacade; vGreen = aGreen; vLitDay = aLitDay; vMatte = aMatte;\n  // the height above the ground (a basement's foot below 0); uv: metres along the wall from its corner and that height\n  // (the roof: the point in the roof's own frame, along its walls, for its panel rows and beds)\n  vH = mix(aExtrusion.y, aExtrusion.z, aExtrusion.x);\n  vHeight = aExtrusion.z;\n  vUv = aNormal.z == 0.0 ? vec2(aEdge.x, vH) : aRoofUv;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n  if ((aBuilt > 0.0 && uYearNow < aBuilt + uYearGate) || (uOnlyDated > 0.5 && aBuilt <= 0.0)) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // not built yet on the reveal's clock\n}", Cn = `
uniform float uOpacity;
uniform float uFacade;       // 0 = MapLibre's own look; 1 = the realistic facade
uniform vec3 uSun;           // unit, local frame (x east, y north, z up); z < 0 once set
uniform vec3 uSunColor;      // the sun's colour times its strength (0 at night)
uniform vec3 uSkyHorizon;
uniform vec3 uSkyZenith;
uniform vec3 uGroundColor;   // the street's bounce (fx.light.hemiGround)
uniform vec3 uNightFloor;    // the city's own glow on the walls at night
uniform float uCandle; uniform float uCandleT;
uniform vec4 uHueLight;      // Rgb = the unknown height's color (raw), a = the own light
uniform float uHueBloom;     // ... and the share sent to the bloom; a building in the unknown color gets neither
uniform vec4 uStreetSpill;   // The street's light on the walls, rgb = colour x strength, a = fall-off (m)
uniform vec4 uStreetRim;     // That light as a rim on corners and top edges, rgb = colour x strength, a = width (m)
uniform float uWallsByLoad;  // The street's light takes the color of the load of the nearest simulated street
${dt}
uniform float uCanyonBounce;
uniform float uAO;
uniform float uAOHeight;     // ... gone by this height (m)
uniform float uRecess;
uniform float uMaterialMix;
uniform float uRoofTone;
uniform float uDayWindows;
uniform float uContact;
uniform float uGroundFloor;  // The ground floor's height (m), 0 = the grid as before
uniform float uPlinth;       // The socle band's strength, its height (m) and colour
uniform float uPlinthH;
uniform vec3 uPlinthColor;
uniform float uWinVary;      // fx.windows.vary: the window grid per building (0 = one grid)
uniform float uCornice;      // The cornice bands' strength
uniform float uBlueAbove;    // Above this height the facade still sees the set sun; -1 = none
uniform vec3 uBlueColor;
uniform float uPlants;       // fx.facadePlants: the share of windows with a planter, 0 = none
uniform float uPlantTrail;   // its trail (m)
uniform float uPlantDensity;
uniform float uGarden;       // fx.roofGarden: the lawn's cover on the flagged roofs, 0 = none
uniform float uSolar;        // fx.roofSolar: the mean share of a flagged roof's blocks under PV rows, 0 = none
uniform float uSolarPitch;   // the rows' pitch north-south (m)
uniform float uGlassFromH;   // the tall buildings' glass from this height (m; fx.extrusion.glass.fromH), 0 = only OSM's glass
uniform float uGlassNight;   // the night's reflections in the glass (the city's glow), 0..1
uniform vec3 uNeonA;         // its two colours (magenta, cyan)
uniform vec3 uNeonB;
uniform float uBloomPass;    // 1 while the bloom pass draws: the windows' light alone, the wall black (it hides what is behind)
uniform vec2 uSunFieldLocal; // W2's shadow height field: its centre in this layer's local metres (the lookup is done in metres, not mercator, for precision)
uniform float uShadowDark;   // how much of the sun's direct light a neighbour's shadow takes
// fx.facadeShader (core/facade-shader.ts): the facade look after slop-newyork (MIT), 0 = off
uniform float uMd;
uniform float uMdBrick;
uniform float uMdSoot;
uniform float uMdBelt;       // a band course every this many storeys, 0 = none
uniform float uMdSash;
uniform float uMdAC;         // the share of the upper windows with a unit
uniform float uMdGrime;
uniform float uMdParty;
uniform float uMdRoof;
uniform float uMdMech;       // curtain walls: a louvred plant storey every this many, 0 = none
uniform float uMdTowers;     // curtain walls: dark silhouettes in the reflection, 0 = the sky alone
// fx.realismMax (core/realism-max.ts): the closest level of detail, every strength 0 = off
uniform float uRmRelief;     // the walls' relief as a perturbed normal (heights in metres times this)
uniform float uRmPlaster;    // the plaster's grain
uniform float uRmSplash;     // the splash-back band at the foot of a wall
uniform float uRmStreaks;    // the rain streaks under the sills and the eaves
${De}
${lt}
${it}
${ft}
varying vec3 vColor;
varying vec3 vWorld;
varying vec3 vAlbedo;
varying vec3 vNormal;
varying vec2 vUv;
varying vec4 vEdge;
varying vec4 vFacade;
varying float vGreen;
varying float vMatte;
varying float vLitDay;
varying float vH;
varying float vHeight;
${q}
${st}
${pt}
// The sky along a reflected ray is the one baked sky of the
// map (the same the ambient light and the haze read); without the realism light, the layer's own two-colour gradient.
vec3 skyRefl(vec3 own, vec3 r, float roughness) { return uRl > 0.5 ? rlEnv(r, roughness) : own; }
${ct}
// 1 on a joint line every period along c, antialiased, faded to its mean as the period nears a pixel (pattern-glsl.ts).
float jointLine(float c, float period, float w) {
  float px = fwidth(c);
  float d = abs(fract(c / period + 0.5) - 0.5) * period;
  float line = 1.0 - smoothstep(w * 0.5 - px, w * 0.5 + px, d);
  float fade = clamp(period / (px * 4.0) - 0.5, 0.0, 1.0);
  return mix(w / period, line, fade);
}
float cellShow(float size, vec2 uv) { return clamp(size / (max(fwidth(uv.x), fwidth(uv.y)) * 4.0) - 0.5, 0.0, 1.0); }
// The green of a plant, varied by a hash: from a dark ivy to a lighter, yellower leaf.
vec3 leafGreen(float k) { return mix(vec3(0.13, 0.33, 0.11), vec3(0.36, 0.56, 0.19), k); }
// The foliage of a storey's planter at: a dome per 0.8 m clump above the slab, a ragged trail thinning down below it;
// t is 0 at the lowest leaf and 1 at the top, for the volume's shade (lighter on top, darker inside).
float foliage(float xm, float s, float row, float seed, float size, float density, out float t) {
  float cx = floor(xm / 0.8);
  float hc = hh(vec2(cx * 1.3, row * 7.1) + seed * 29.0);
  float rx = fract(xm / 0.8) - 0.5;
  float rise = (0.45 + 0.75 * hc) * size * (1.0 - 1.4 * rx * rx);
  float drop = (0.15 + 0.55 * hh(vec2(cx * 0.7, row * 3.3) + seed * 11.0)) * size;
  float deep = clamp(-s / max(drop, 1e-3), 0.0, 1.0);
  float ragged = step(1.0 - density + 0.6 * density * deep, hh(floor(vec2(xm, s) / 0.12) + seed));
  float inside = step(-drop, s) * step(s, rise) * (s >= 0.0 ? 1.0 : ragged);
  t = clamp((s + drop) / max(rise + drop, 1e-3), 0.0, 1.0);
  return inside;
}
${bn}
${xn}
${jt}
${Rt}
void main() {
  if (uFacade < 0.001) {
    // A known height lights a little in its own color and blooms discreetly; the unknown
    // (painted in uHueLight.rgb) stays matte and, in the bloom pass, hides what is behind it
    bool hueOn = uHueLight.a + uHueBloom > 0.0;
    bool hueLit = hueOn && any(greaterThan(abs(vAlbedo - uHueLight.rgb), vec3(0.004)));
    if (uBloomPass > 0.5 && hueOn) { gl_FragColor = vec4(hueLit ? vAlbedo * uHueBloom : vec3(0.0), 1.0); return; }
    if (uBloomPass > 0.5) discard;
    vec3 c0 = aerial(vColor + (hueLit ? vAlbedo * uHueLight.a : vec3(0.0)), vWorld);
    gl_FragColor = vec4(c0 * uOpacity, uOpacity);
    return;
  }
  bool roof = vNormal.z > 0.5;
  vec3 n = vNormal;
  float seed = vFacade.x, lit = abs(vFacade.y);
  bool candle = vFacade.y < 0.0; // An unknown height's windows, candle-faint (core/building-look.ts litWindowsHeight)
  float litDay = vLitDay;
  // The material (0..7) and, with fx.facadeShader, the building's style (1..5) ride on one attribute (encodeStyle).
  float code = floor(vFacade.z + 0.5);
  float styleN = floor(code / ${16 .toFixed(1)});
  int k = int(code - styleN * ${16 .toFixed(1)} + 0.5);
  bool md = uMd > 0.5 && styleN > 0.5;
  float mdBlock = 0.0; // where his look leaves no window (the band course, a window unit, a plant storey): no night light either
  float rmH = 0.0;     // fx.realismMax: the wall's relief here (metres out of the wall), lit below through rmBump
  float st = vFacade.w > 2.2 ? vFacade.w : uCell.y;
  float sunUp = clamp(uSun.z * 6.0, 0.0, 1.0);
  vec2 uv = vUv;
  // The first storey stretched to
  // uGroundFloor metres, the grid above shifted down by the difference (core/facade-real.ts groundFloorY); 0 = as before.
  if (uGroundFloor > 0.0 && !roof) uv.y = uv.y < uGroundFloor ? uv.y * st / uGroundFloor : uv.y - (uGroundFloor - st);
  float fwY = fwidth(vUv.y); // for the cornice bands (outside every branch)
  // The material (illustrative): the theme's colour, a discreet tint per building (no two neighbours the same plaster),
  // the material's own where OSM has it (building:material), mixed in by uMaterialMix.
  float tint = hh(vec2(seed * 53.0, 1.7)) - 0.5;
  vec3 albedo = vAlbedo * (1.0 + 0.1 * tint) * vec3(1.0 + 0.03 * tint, 1.0, 1.0 - 0.03 * tint);
  vec3 c = albedo;
  vec3 reflAdd = vec3(0.0); // the glass' reflections, added after the diffuse light (a mirror is not Lambert-lit)
  vec2 g = vec2(0.0), f = vec2(0.0); float inWin = 0.0, inside = 0.0, whole = 0.0, bayW = 1.0;
  float rowShade = 0.0; vec3 solarSky = vec3(0.0), solarSun = vec3(0.0); // fx.roofSolar: a row's shadow, the panels' sky and glint
  // Glass: OSM's building:material, or every building from uGlassFromH up (the tall ones in glass, day and night).
  bool glassy = k == 3 || (uGlassFromH > 0.0 && vHeight >= uGlassFromH);
  float dayW = smoothstep(-0.12, 0.05, uSun.z);
  float stW = fwidth(uv.y / st); // the spandrel's filter width, taken outside the branches
  bool mdMasonry = md && !glassy && !roof;
  float sN = glassy ? max(styleN, 3.0) : min(styleN, 2.0); // the style of the family the facade already is
  if (!roof) {
    // (the derivatives of his grids are taken here, outside the per-building branches: the curtain wall's cells, the
    // brickwork's courses and columns)
    float mdBays = max(floor(vEdge.y / uCell.x + 0.5), 1.0);
    vec2 gq = vec2(vEdge.x * mdBays / max(vEdge.y, 0.01), uv.y / st);
    vec2 fq = fwidth(gq);
    float mdRowC = vUv.y / ${P.brickH.toFixed(2)};
    float mdColC = uv.x / ${P.brickL.toFixed(2)} + mod(floor(mdRowC), 2.0) * 0.5;
    float mdRowFw = fwidth(mdRowC), mdColFw = fwidth(mdColC), mdUFw = fwidth(uv.x);
    if (glassy && md) {
      // The curtain wall after slop-newyork (MIT, createCurtainWallMaterial): whole bays along the wall, a
      // mullion and a spandrel per cell, each pane bowed a little so the reflection breaks, grimy glazing, a darker
      // spandrel, a louvred plant storey, a brushed coping. The glass tint is the building's colour (its style's).
      vec2 cq = fract(gq);
      vec2 cid = floor(gq) + vec2(vEdge.z * 31.0, 0.0);
      float coping = 1.0 - step(${P.coping.toFixed(2)}, vHeight - vUv.y);
      float wholeQ = step((floor(gq.y) + 1.0) * st, vHeight + 0.05) * step(0.0, gq.y);
      float M = ${P.mullion.toFixed(3)} * (1.0 + 2.0 * uSimTint.w), SP = ${P.spandrel.toFixed(2)}; // fx.simulator.fins widens the mullions
      float paneQ = filteredPulse(gq.x, M * 0.5, 1.0 - M * 0.5, fq.x) * filteredPulse(gq.y, SP + 0.015, 1.0 - M * 0.5, fq.y) * wholeQ * (1.0 - coping);
      float mech = uMdMech > 0.5 ? (1.0 - step(1.0, mod(floor(gq.y) + floor(seed * 97.0), uMdMech))) * step(4.0, floor(gq.y)) : 0.0;
      float showQ = clamp(1.0 / (max(fq.x, fq.y) * 4.0) - 0.5, 0.0, 1.0);
      vec3 v = normalize(uEye - vWorld);
      float bowX = ((cq.x - 0.5) * 0.11 + (hash(cid + vec2(seed, 3.7)) - 0.5) * 0.09) * showQ;
      float bowY = ((cq.y - 0.55) * 0.11 + (hash(cid + vec2(11.3, seed)) - 0.5) * 0.09) * showQ;
      vec3 nP = normalize(n + vec3(bowX, -bowX, bowY));
      vec3 r = reflect(-v, nP);
      float fres = pow(clamp(1.0 - abs(dot(v, nP)), 0.0, 1.0), 2.1);
      float elev = clamp(r.z * 0.65 + 0.38, 0.0, 1.0);
      float az = uv.x * 0.045 + r.x * 3.8 + r.y * 3.8;
      float towerH = hash(vec2(floor(az * 2.4), seed)) * 0.46 + 0.16;
      float eAA = 0.012;
      float inTower = (1.0 - smoothstep(towerH - eAA, towerH + eAA, elev)) * uMdTowers;
      vec3 env = mix(skyRefl(mix(uSkyHorizon, uSkyZenith, clamp(elev * 1.4, 0.0, 1.0)), r, 0.06), ${M("#0c1420")}, inTower * 0.62);
      float sunSpec = pow(max(dot(r, uSun), 0.0), 48.0) * 1.25;
      float pooledQ = (1.0 - smoothstep(SP, SP + 0.22, cq.y)) * ${P.curtainPool.toFixed(2)} * showQ;
      float grimeQ = clamp(${P.curtainGrime.toFixed(2)} + pooledQ, 0.0, ${P.curtainGrimeMax.toFixed(2)}) * uMdGrime;
      vec3 frameT = mdTrim(sN);
      vec3 glazed = mix(${M("#9a8b73")} * 0.35 * ${M("#b6c6bf")}, albedo, grimeQ);
      // fx.simulator: each pane its own tint (warm, cool, dark)
      glazed = simPane(glazed, hh(cid + vec2(seed * 71.0 + 3.3, 17.9)), uSkyZenith, uSimTint.x * showQ);
      float reflK = clamp(fres * mdReflect(sN) + 0.18, 0.0, 1.0);
      vec3 frameBase = mix(frameT, frameT * 0.52, filteredPulse(gq.y, 0.0, SP, fq.y));
      float louver = mix(0.5, sin(vUv.y * 22.0) * 0.5 + 0.5, cellShow(0.285, uv));
      float glassM = paneQ * (1.0 - mech);
      c = mix(frameBase, glazed * (1.0 - reflK), glassM);
      c = mix(c, mix(frameT * 0.36, frameT * 0.76, louver), mech);
      c = mix(c, mix(frameT, ${M("#c9ced3")}, 0.45), coping);
      reflAdd = (env * reflK + uSunColor * sunSpec) * glassM;
      mdBlock = max(mech, coping);
    } else if (glassy) {            // a curtain wall: storeys with a spandrel, mullions every 1.5 m, the sky and the city in it
      float fy = fract(uv.y / st);
      float frame = max(jointLine(uv.x, 1.5, 0.08), jointLine(uv.y, st, 0.08));
      vec2 pane = vec2(floor(uv.x / 1.5), floor(uv.y / st));
      float show = cellShow(1.5, uv);
      // Each pane bows a little (after the pillowed panes of slop-newyork, MIT): its own tilt shifts what it
      // reflects, so a curtain wall is not one flat mirror; gone once the panes are under a few pixels.
      vec3 v = normalize(uEye - vWorld);
      float tiltK = (hash(pane + 7.3) - 0.5) * 0.08 * show;
      vec3 r = normalize(reflect(-v, n) + vec3(-n.y, n.x, 0.0) * tiltK + vec3(0.0, 0.0, tiltK));
      float fres = 0.06 + 0.94 * pow(1.0 - max(dot(v, n), 0.0), 4.0);
      // By day the sky along the reflected ray and the sun's glint in it; by night the city's glow at the horizon in
      // the night's colours, dark sky upward.
      vec3 daySky = skyRefl(mix(uSkyHorizon, uSkyZenith, smoothstep(0.0, 0.6, r.z)), r, 0.08) + uSunColor * pow(max(dot(r, uSun), 0.0), 80.0) * 2.0;
      vec3 glow = mix(uNeonA, uNeonB, 0.5 + 0.5 * sin(atan(r.y, r.x) * 3.0 + hash(pane) * 2.0 * show));
      vec3 nightSky = mix(glow * 0.5, uSkyZenith, smoothstep(0.0, 0.5, r.z)) * uGlassNight;
      float spandrel = filteredPulse(uv.y / st, 0.0, 0.22, stW) * show; // box-filtered, no beat at a distance
      float open = (1.0 - spandrel) * (1.0 - frame);
      reflAdd = mix(nightSky, daySky, dayW) * (0.3 + 0.7 * fres) * open;
      vec3 tinted = albedo * 0.28 + vec3(0.02, 0.025, 0.035);
      c = mix(mix(tinted, albedo * 0.9, spandrel), albedo * 0.45, frame);
    } else if (mdMasonry) {         // his masonry: drawn below, once the bay grid is known
    } else if (k == 1) {            // brick: courses of 7.5 cm, stretchers of 22.5 cm, every other course offset by half
      vec3 brick = mix(albedo, vec3(0.6, 0.36, 0.28), uMaterialMix);
      float row = floor(uv.y / 0.075);
      float u = uv.x + mod(row, 2.0) * 0.1125;
      float mortar = max(jointLine(uv.y, 0.075, 0.012), jointLine(u, 0.225, 0.012));
      float tone = (hash(vec2(floor(u / 0.225), row)) - 0.5) * 0.18 * cellShow(0.075, uv);
      c = mix(brick * (1.0 + tone), brick * 1.3 + 0.08, mortar);
      rmH = -${I.joint.toFixed(4)} * mortar * cellShow(0.075, uv);
    } else if (k == 2 || k == 5) { // concrete (metal too): panels 3 m by a storey, dark joints, a tone per panel
      vec3 conc = mix(albedo, vec3(0.62, 0.6, 0.57), uMaterialMix);
      float joint = max(jointLine(uv.x, 3.0, 0.05), jointLine(uv.y, st, 0.05));
      float tone = (hash(floor(uv / vec2(3.0, st))) - 0.5) * 0.08 * cellShow(3.0, uv);
      c = mix(conc * (1.0 + tone), conc * 0.6, joint);
      rmH = -${I.joint.toFixed(4)} * 2.0 * joint * cellShow(3.0, uv);
    } else if (k == 4) {     // stone: blocks of 60 by 30 cm, offset, thin joints, a tone per block
      vec3 stone = mix(albedo, vec3(0.72, 0.68, 0.6), uMaterialMix);
      float row = floor(uv.y / 0.3);
      float u = uv.x + mod(row, 2.0) * 0.3;
      float joint = max(jointLine(uv.y, 0.3, 0.01), jointLine(u, 0.6, 0.01));
      float tone = (hash(vec2(floor(u / 0.6), row)) - 0.5) * 0.12 * cellShow(0.3, uv);
      c = mix(stone * (1.0 + tone), stone * 0.75, joint);
      rmH = -${I.joint.toFixed(4)} * joint * cellShow(0.3, uv);
    } else {                 // plaster, wood and the unknown: a cornice line at each storey
      c = mix(c, c * 0.86, jointLine(uv.y, st, 0.1) * cellShow(st, uv));
      // fx.realismMax: the plaster's grain, a height for rmBump
      // Third-party code: see THIRD_PARTY.md.
      if (uRmPlaster > 0.0 && vMatte < 0.5) rmH = rmPlaster(vec2(uv.x, vUv.y), seed, max(mdUFw, mdRowFw * ${P.brickH.toFixed(2)})) * uRmPlaster;
    }
    // The openings: the window grid of the night's lights, by day a dark pane with the sky in it, its frame, the
    // sill's lit edge and the recess' shadows by the real sun. A curtain wall is glass already. fx.windows.vary: each
    // building its own grid, its storey (vFacade.w, core/building-pastel.ts storeyOf) and its bay width (+-30 % by its
    // seed), by scaling the wall's metres into the shared grid; 0 = the one grid.
    float kyW = uWinVary > 0.0 ? uCell.y / st : 1.0;
    float kxW = 1.0 + uWinVary * 0.6 * (hh(vec2(seed * 29.0, 4.3)) - 0.5);
    vec2 cell = windowGrid(vec2(uv.x * kxW, uv.y * kyW), vec4(vEdge.x * kxW, vEdge.y * kxW, vEdge.z, vEdge.w < 0.0 ? vEdge.w : vEdge.w * kxW), litDay * kyW, g, f, inWin, inside, whole, bayW);
    bayW /= kxW;
    vec2 fw = fwidth(g); // (here, outside every branch: a derivative under a non-uniform condition is undefined)
    if (glassy) { inWin = 0.0; inside = 0.0; } // a curtain wall: no opening, sill or planter of its own
    if (mdMasonry) {
      // The masonry after slop-newyork (MIT, createPreWarBuildingMaterial), on the wall's own bay grid: running
      // bond brickwork with a tone per brick, soot streaks, a stone band course every uMdBelt storeys, the ground
      // floor's fascia, the coping, sills with their lit top and the shadow under them, the lintel's and the jamb's
      // shade in the opening, double-hung sashes, a unit on a share of the windows, grimy glazing; a party wall in
      // common brick with patches of parging. The numbers are his (core/facade-shader.ts FACADE_NUMBERS).
      float tone = hh(vec2(seed * 53.0, 1.7));
      float partyW = step(vEdge.w, -0.5), front = 1.0 - partyW;
      float coping = 1.0 - step(${P.coping.toFixed(2)}, vHeight - vUv.y);
      float ground = step(0.0, g.y) * (1.0 - step(1.0, g.y)) * front;
      float every = max(uMdBelt, 1.0), beltOn = step(0.5, uMdBelt) * front;
      float beltFloor = step(every - 1.0, mod(floor(g.y), every)) * beltOn;
      float phase = fract(g.y / every);
      float isCornice = max(filteredPulse(g.y / every, ${P.belt[0].toFixed(2)}, 1.0, fw.y / every) * beltOn, ground * filteredPulse(g.y, ${P.belt[0].toFixed(2)}, 1.0, fw.y));
      float BH = ${P.brickH.toFixed(2)}, BL = ${P.brickL.toFixed(2)};
      float row = floor(mdRowC), colC = mdColC, uFw = mdUFw;
      float patchN = smoothstep(0.6, 0.76, mdNoise(vec2(uv.x * 0.11, vUv.y * 0.07) + tone * 37.0));
      float parged = partyW * max(step(0.74, fract(tone * 3.7)), patchN * 0.85) * uMdParty;
      float mortar = max(mdGrid(colC * BL, BL, ${P.mortar.toFixed(3)}, mdColFw), mdGrid(vUv.y, BH, ${P.mortar.toFixed(3)}, mdRowFw)) * (1.0 - parged) * (1.0 - coping) * uMdBrick;
      float brickVar = (1.0 - smoothstep(0.5, 1.0, max(uFw / BL, mdRowFw))) * uMdBrick;
      vec2 bc = vec2(floor(colC), row);
      float brickRnd = (hh(bc + vec2(seed * 97.0, 5.3)) - 0.5) * brickVar;
      float warm = (hh(bc + vec2(17.1, seed * 97.0)) - 0.5) * ${P.brickWarm.toFixed(2)} * brickVar;
      float streak = mix(0.5, mdNoise(vec2(uv.x * 1.4 + seed * 61.0, vUv.y * 0.05)), 1.0 - smoothstep(0.5, 1.0, uFw * 1.4));
      float soot = smoothstep(0.25, 0.78, streak) * (1.0 - smoothstep(0.0, ${P.sootGone.toFixed(1)}, vUv.y)) * ${P.soot.toFixed(2)} * uMdSoot;
      vec3 backBrick = mix(mix(${M("#6c3d30")}, ${M("#8a503e")}, fract(tone * 7.31)), mix(${M("#9a8669")}, ${M("#b09a7a")}, fract(tone * 5.17)), step(0.58, tone));
      vec3 wallTint = mix(albedo, mix(backBrick, ${M("#8f8b84")}, parged), partyW * uMdParty);
      float trimMix = max(isCornice * ${P.beltTrim.toFixed(2)} + ground * ${P.fasciaTrim.toFixed(2)}, coping * ${P.copingTrim.toFixed(2)});
      vec3 masonry = mix(wallTint, mdTrim(sN), trimMix) * (1.0 + brickRnd * ${P.brickTone.toFixed(2)}) * vec3(1.0 + warm, 1.0, 1.0 - warm);
      vec3 wall = mix(masonry, masonry * ${P.mortarDark.toFixed(2)}, mortar);
      float open = inside * whole * step(0.5, uDayWindows);
      float notGround = 1.0 - ground;
      float cx = 0.5 * (uWin.x + uWin.y), wy = uWin.w - uWin.z;
      float sillSpan = filteredPulse(g.x, uWin.x - ${P.sillOut.toFixed(3)}, uWin.y + ${P.sillOut.toFixed(3)}, fw.x) * open * (1.0 - beltFloor);
      float sillTop = filteredPulse(g.y, uWin.z - ${P.sillTop.toFixed(3)}, uWin.z, fw.y) * sillSpan;
      float sillUnder = filteredPulse(g.y, uWin.z - ${P.sillUnder.toFixed(3)}, uWin.z - ${P.sillTop.toFixed(3)}, fw.y) * sillSpan;
      float acRand = hh(cell + vec2(seed * 130.0 + 7.1, 91.7));
      float hasAC = step(1.0 - uMdAC, acRand) * step(0.001, uMdAC) * notGround * open * (1.0 - beltFloor);
      float AH = ${P.acHalf.toFixed(2)}, AT = ${P.acHeight.toFixed(2)};
      float inAC = filteredPulse(g.x, cx - AH, cx + AH, fw.x) * filteredPulse(g.y, uWin.z, uWin.z + AT, fw.y) * hasAC;
      vec2 acUV = clamp(vec2((f.x - (cx - AH)) / (2.0 * AH), (f.y - uWin.z) / AT), 0.0, 1.0);
      float grille = smoothstep(0.08, 0.16, acUV.x) * (1.0 - smoothstep(0.84, 0.92, acUV.x)) * smoothstep(0.14, 0.22, acUV.y) * (1.0 - smoothstep(0.84, 0.92, acUV.y));
      float slats = mix(0.5, fract(acUV.y * 6.0), clamp(AT / 6.0 / (fw.y * 4.0) - 0.5, 0.0, 1.0));
      vec3 acCol = mix(${M("#f0eee8")}, ${M("#cac6bc")}, fract(acRand * 7.3)) * mix(1.0, mix(0.38, 0.75, slats), grille);
      float acUnder = filteredPulse(g.x, cx - AH - 0.02, cx + AH + 0.02, fw.x) * filteredPulse(g.y, uWin.z - 0.09, uWin.z, fw.y) * hasAC * ${P.acShadow.toFixed(2)};
      float cornShadow = smoothstep(0.76, ${P.belt[0].toFixed(2)}, phase) * ${P.beltShadow.toFixed(2)} * beltOn;
      vec3 weathered = mix(wall, ${M(P.sootColour)}, soot) * (1.0 - cornShadow) * (1.0 - sillUnder * ${P.sillShade.toFixed(2)}) * (1.0 - acUnder) + uSunColor * sillTop * ${P.sillLit.toFixed(2)};
      float winShow = clamp(1.0 / (max(fw.x, fw.y) * 4.0) - 0.5, 0.0, 1.0);
      float sashY = mdLine(f.y - (uWin.z + wy * ${((P.sashY - (1 - P.windowRatio[1]) / 2) / P.windowRatio[1]).toFixed(4)}), ${P.sashYHalf.toFixed(3)}, fw.y) * notGround;
      float sashX = mdLine(f.x - cx, ${P.sashXHalf.toFixed(3)}, fw.x) * notGround * ${P.sashXGain.toFixed(2)};
      float sash = max(sashY, sashX) * uMdSash;
      vec2 winUV = clamp((f - uWin.xz) / max(uWin.yw - uWin.xz, vec2(0.01)), 0.0, 1.0);
      float lintel = smoothstep(uWin.w - ${P.lintel.toFixed(2)}, uWin.w, f.y) * ${P.lintelShade.toFixed(2)};
      float jamb = (1.0 - smoothstep(uWin.x, uWin.x + ${P.jamb.toFixed(2)}, f.x)) * ${P.jambShade.toFixed(2)};
      float recessShade = 1.0 - mix(0.1, max(lintel, jamb), winShow); // its mean over the pane once a bay is a few pixels
      float pooled = (1.0 - smoothstep(0.0, 0.32, winUV.y)) * ${P.grimePool.toFixed(2)} * winShow;
      float grime = clamp(${P.grime.toFixed(2)} + soot * ${P.grimeSoot.toFixed(2)} + pooled, 0.0, ${P.grimeMax.toFixed(2)}) * uMdGrime;
      vec3 vw = normalize(uEye - vWorld);
      vec3 rw = reflect(-vw, n);
      float ndv = clamp(abs(dot(vw, n)), 0.0, 1.0);
      float fres = pow(1.0 - ndv, 2.0);
      vec3 glassBase = mix(${M("#9a8b73")} * 0.35 * ${M("#b6c6bf")}, mdPane(sN), grime);
      vec3 glassCol = mix(glassBase, uSkyHorizon, fres * 0.52 + 0.08) * recessShade;
      // fx.simulator: each window its own tint (warm, cool, dark)
      glassCol = simPane(glassCol, hh(cell + vec2(seed * 71.0 + 3.3, 17.9)), uSkyZenith, uSimTint.x * winShow);
      float winOpen = inWin * (1.0 - isCornice) * step(0.5, uDayWindows);
      float glassM = winOpen * (1.0 - sash) * (1.0 - inAC);
      c = mix(weathered, masonry * ${P.frame.toFixed(2)} * recessShade, winOpen * sash);
      c = mix(c, glassCol, glassM);
      c = mix(c, acCol, inAC);
      // the smooth pane's own mirror of the sky and the sun's glint, weaker the grimier (his roughness 0.14 + the pooled dirt)
      vec3 skyR = skyRefl(mix(uSkyHorizon, uSkyZenith, smoothstep(0.0, 0.6, rw.z)), rw, 0.08) + uSunColor * pow(max(dot(rw, uSun), 0.0), 60.0) * 1.5;
      reflAdd += skyR * (0.04 + 0.96 * pow(1.0 - ndv, 5.0)) * (1.0 - 0.6 * grime) * glassM * dayW * recessShade;
      mdBlock = max(isCornice, inAC);
      // fx.realismMax: his relief (after slop-newyork, MIT, the masonry's normalNode): domed bricks, the sill's
      // and the band course's ledges, the coping, the window unit's louvres; heights in metres, lit through rmBump.
      if (uRmRelief > 0.0 && vMatte < 0.5) {
        float footprint = max(uFw, mdRowFw * BH);
        float distU = (0.5 - abs(fract(colC) - 0.5)) * BL, distV = (0.5 - abs(fract(mdRowC) - 0.5)) * BH;
        float dome = smoothstep(0.0, ${I.brickEdge.toFixed(3)}, distU) * smoothstep(0.0, ${I.brickEdge.toFixed(3)}, distV) * ${I.brickDome.toFixed(4)} * (1.0 - smoothstep(${I.brickGone[0].toFixed(3)}, ${I.brickGone[1].toFixed(3)}, footprint)) * uMdBrick * (1.0 - parged);
        float wallH = dome * (1.0 - coping) + sillTop * ${I.sill.toFixed(3)} + isCornice * ${I.belt.toFixed(3)} + coping * ${I.coping.toFixed(3)};
        float louvre = fract(acUV.y * 6.0) * ${I.louver.toFixed(3)} * (1.0 - smoothstep(${I.louverGone[0].toFixed(3)}, ${I.louverGone[1].toFixed(3)}, footprint));
        rmH = mix(wallH, louvre * inAC, winOpen);
      }
    }
    if (!mdMasonry && uDayWindows > 0.5 && inWin > 0.001) {
      // W1c (flat dark boxes against the sun): the pane is a dark glass whose sky is a
      // REFLECTION along the reflected ray, added after the diffuse light (reflAdd), so a shaded facade still shows its
      // windows catching the bright sky behind the camera, as a building does at golden hour.
      vec3 pane = albedo * 0.16 + vec3(0.01, 0.012, 0.016);
      vec3 vw = normalize(uEye - vWorld);
      vec3 rw = reflect(-vw, n);
      float fresW = 0.25 + 0.75 * pow(1.0 - max(dot(vw, n), 0.0), 4.0);
      vec3 skyW = skyRefl(mix(uSkyHorizon, uSkyZenith, smoothstep(0.0, 0.6, rw.z)), rw, 0.08) + uSunColor * pow(max(dot(rw, uSun), 0.0), 60.0) * 1.5;
      // the recess: the lintel's shadow down from the top of the opening by the sun's height, the jamb's across it
      // by the sun's side, only where the sun reaches the wall
      vec2 tg = vec2(-n.y, n.x);                    // along the wall, to the left seen from outside
      float facing = step(0.0, dot(n.xy, uSun.xy)) * sunUp;
      float down = uRecess * clamp(uSun.z, 0.0, 1.0) * 1.6 / uCell.y;
      float side = dot(uSun.xy, tg);
      float across = uRecess * abs(side) * 1.6 / bayW;
      float lintel = 1.0 - smoothstep(0.0, max(down, 0.02), uWin.w - f.y);
      float jamb = side > 0.0 ? 1.0 - smoothstep(0.0, max(across, 0.02), f.x - uWin.x) : 1.0 - smoothstep(0.0, max(across, 0.02), uWin.y - f.x);
      // Lintel and jamb read f (the place in the cell) unfiltered, so at a distance the sampling beat against the bays
      // drew wavy vertical stripes over a whole tall facade. Faded to their mean (the share of the pane they shade)
      // once a bay nears a few pixels: the recess' distance fade.
      float recessShow = clamp(1.0 / (max(fw.x, fw.y) * 4.0) - 0.5, 0.0, 1.0);
      float recessMean = clamp(max(down / max(uWin.w - uWin.z, 0.05), across / max(uWin.y - uWin.x, 0.05)), 0.0, 1.0);
      float recessK = mix(recessMean, max(lintel, jamb), recessShow);
      pane *= 1.0 - 0.6 * recessK * facing;
      // the frame: the pane inset by 6 cm in the opening
      float inner = filteredPulse(g.x, uWin.x + 0.06 / bayW, uWin.y - 0.06 / bayW, fw.x) * filteredPulse(g.y, uWin.z + 0.06 / uCell.y, uWin.w - 0.06 / uCell.y, fw.y);
      vec3 opening = mix(albedo * 0.92, pane, inner);
      c = mix(c, opening, inWin);
      reflAdd += skyW * fresW * inner * inWin * dayW * (1.0 - 0.5 * recessK * facing);
    }
    if (!mdMasonry && uDayWindows > 0.5) {
      // the sill: a 6 cm lit edge under the opening (the sun on its top face)
      float sill = filteredPulse(g.x, uWin.x - 0.03, uWin.y + 0.03, fw.x) * filteredPulse(g.y, uWin.z - 0.06 / uCell.y, uWin.z, fw.y) * whole * inside;
      c = mix(c, albedo * (1.0 + 0.25 * sunUp), sill);
    }
    // A socle band at the foot of the wall and light cornice bands at the top of the ground floor and
    // under the roof, neither on a curtain wall; both 0 by default (nothing changes until a look asks).
    if (!glassy && uPlinth > 0.0) {
      float pl = 1.0 - smoothstep(uPlinthH - 0.05, uPlinthH + 0.05, vUv.y);
      c = mix(c, uPlinthColor * (0.9 + 0.2 * hh(vec2(seed * 3.0, 9.0))), uPlinth * pl);
    }
    if (!glassy && uCornice > 0.0) {
      float gf = uGroundFloor > 0.0 ? uGroundFloor : st;
      float band = filteredPulse(vUv.y, gf - 0.3, gf, fwY) + filteredPulse(vUv.y, vHeight - 0.45, vHeight - 0.1, fwY);
      c = mix(c, albedo * 1.08, clamp(band, 0.0, 1.0) * uCornice);
    }
    // Plants on the storeys:
    // a planter along the slab of each storey on a share of the bays (from the first floor up), foliage rising above
    // it in clumps and trailing below, lighter on top and darker inside, its shadow on the wall under it; varied
    // greens. An albedo: lit by the same sun, sky and shadows as the wall, so it reads at night too.
    float fine = cellShow(0.12, uv);
    if (uPlants > 0.001) {
      float cellH = uCell.y;
      float s0 = f.y * cellH;                       // metres above this storey's slab
      float row0 = cell.y, row1 = cell.y + 1.0;
      float on0 = step(hh(vec2(cell.x, row0) * 2.3 + seed * 17.0 + 11.0), uPlants) * step(0.5, row0) * step((row0 + 0.25) * cellH, litDay);
      float on1 = step(hh(vec2(cell.x, row1) * 2.3 + seed * 17.0 + 11.0), uPlants) * step((row1 + 0.25) * cellH, litDay);
      float t0, t1;
      float m0 = on0 * foliage(uv.x, s0, row0, seed, uPlantTrail, uPlantDensity, t0);
      float m1 = on1 * foliage(uv.x, s0 - cellH, row1, seed, uPlantTrail, uPlantDensity, t1);
      float leaf = max(m0, m1) * inside * fine;
      float t = m0 > 0.5 ? t0 : t1;
      vec3 hue = leafGreen(hh(vec2(floor(uv.x / 0.8), cell.y + step(m0, 0.5)) + seed * 5.0));
      vec3 green = hue * (0.55 + 0.6 * t) * (0.85 + 0.3 * hh(floor(uv / 0.12) * 1.7 + seed));
      // the planter's shadow on the wall just under it, where no leaf covers the wall
      float underShade = on1 * inside * (1.0 - m1) * smoothstep(-1.6, -0.3, s0 - cellH) * step(s0 - cellH, 0.0);
      c = mix(c * (1.0 - 0.45 * underShade * (0.4 + 0.6 * sunUp)), green, leaf);
    }
    // fx.realismMax: the weather on a wall that is not glass. The splash-back at its foot and, on the plastered walls,
    // the rain streaks under the sills and down from the eaves; then the relief's fade with the distance.
    // Third-party code: see THIRD_PARTY.md.
    if (uRmSplash > 0.0 && vMatte < 0.5 && !glassy) c = rmSplashColour(c, rmSplash(uv.x, vUv.y, seed), uRmSplash);
    if (uRmStreaks > 0.0 && vMatte < 0.5 && !glassy && !mdMasonry) {
      float sShow = 1.0 - smoothstep(0.5, 1.0, mdUFw * 7.0);
      float stN = mix(0.5, rmNoise(vec2(uv.x * 7.0 + seed * 61.0, vUv.y * 0.12)), sShow);
      float fromTop = 1.0 - smoothstep(0.0, ${I.streakTop.toFixed(1)}, vHeight - vUv.y);
      float underSill = filteredPulse(g.x, uWin.x, uWin.y, fw.x) * step(f.y, uWin.z) * (1.0 - smoothstep(0.0, ${I.streakSill.toFixed(1)}, (uWin.z - f.y) * uCell.y)) * whole * inside;
      float streak = smoothstep(0.45, 0.85, stN) * max(fromTop, underSill);
      c *= 1.0 - streak * ${I.streakDark.toFixed(2)} * uRmStreaks;
    }
    rmH *= rmReliefFade(length(uEye - vWorld), max(fw.x, fw.y));
  } else {
    // A flat roof: the wall's colour towards a membrane grey, a tone per building; the garden on the flagged roofs.
    c = mix(albedo, vec3(0.42, 0.4, 0.38), uRoofTone) * (0.92 + 0.16 * hh(vec2(seed * 7.0, 2.0)));
    // his roofs (after slop-newyork, MIT): the trim's dark tone under a slow noise; a glass tower's a dark grey
    if (md) { float rn = mdNoise(vWorld.xy * 0.35); vec3 tr = mdTrim(sN); c = mix(c, glassy ? mix(${M("#202429")}, ${M("#3b4149")}, rn) : mix(tr * 0.42, tr * 0.62, rn), uMdRoof); }
    float beds2 = cellShow(2.5, uv);
    // Rooftop solar: on the SAME flagged roofs, ~12 m blocks picked by a hash per
    // building (a 0.6 m walkway at their edges) carry rows of modules, the rest of the roof is the garden's: the two
    // never overlap. Each row: 1.55 m of glass seen from above (a ~1.7 m module tilted 25 degrees), silver frames every
    // 1.05 m, the gap behind it in the row's own shadow after the real sun. The derivatives (jointLine, cellShow) are
    // taken here, outside any per-fragment branch.
    // The grid is the ROOF's (the rows ran along the map's axes, across the walls): uv is the point
    // in the frame of the footprint's minimum-area rectangle, from its corner (aRoofUv); the rows run along its axis
    // (folded within 45 degrees of east, so they still face about south), the blocks fill it in whole numbers, so the
    // walkway follows the roof's edges and the rows are parallel and perpendicular to the walls.
    float solarBlock = 0.0;
    vec2 blk = max(vEdge.xy, vec2(1.0));
    vec2 roofAxis = vec2(cos(vEdge.z), sin(vEdge.z)), roofAcross = vec2(-roofAxis.y, roofAxis.x);
    vec2 sq = uv;
    float walk = max(jointLine(sq.x, blk.x, 1.2), jointLine(sq.y, blk.y, 1.2));
    float pitch = max(uSolarPitch, 1.8), depth = 1.55;
    float gapW = pitch - depth;
    vec2 rq = sq - vec2(0.6);  // the rows and module columns start past the walkway at the roof's edge
    float gap = jointLine(rq.y - (depth + 0.5 * gapW), pitch, gapW);
    float rimY = max(jointLine(rq.y, pitch, 0.05), jointLine(rq.y - depth, pitch, 0.05));
    float rimX = jointLine(rq.x, 1.05, 0.05);
    float cells = max(jointLine(rq.x, 1.05 / 6.0, 0.012), jointLine(rq.y, depth / 10.0, 0.012));
    float rowShow = cellShow(pitch, uv);
    if (uSolar > 0.001 && vGreen > 0.5) {
      float share = clamp(uSolar * (0.8 + 0.4 * hh(vec2(seed * 13.0, 5.9))), 0.0, 1.0);
      solarBlock = step(hh(floor(sq / blk) * 1.7 + seed * 5.3), share);
      float field = solarBlock * (1.0 - walk);
      float panel = field * (1.0 - gap);
      float rim = max(rimY, rimX);
      float mtone = (hh(vec2(floor(rq.x / 1.05), floor(rq.y / pitch)) + seed * 2.3) - 0.5) * 0.25;
      vec3 glassC = vec3(0.022, 0.032, 0.068) * (1.0 + mtone) + vec3(0.03, 0.035, 0.05) * cells;
      c = mix(c, mix(glassC, vec3(0.62, 0.64, 0.67), rim), panel);
      // the row's shadow on the membrane behind it: the top edge ~0.72 m up, its shadow's length across the rows
      float ry = fract(rq.y / pitch) * pitch - depth;
      float reach = 0.72 * max(-dot(uSun.xy, roofAcross), 0.0) / max(uSun.z, 0.05);
      rowShade = field * gap * step(0.0, ry) * step(ry, reach) * rowShow * sunUp;
      // The glass: the sky along the reflection off a module tilted 25 degrees to the roof's south side, the sun's
      // glint in it, a Fresnel weight; the glint is shaded by W2's field below.
      vec3 np = vec3(-roofAcross * 0.4226, 0.9063);
      vec3 v = normalize(uEye - vWorld);
      vec3 r = reflect(-v, np);
      float fres = 0.04 + 0.96 * pow(1.0 - max(dot(v, np), 0.0), 5.0);
      float glass = panel * (1.0 - rim);
      solarSky = mix(uSkyZenith * 0.12, skyRefl(mix(uSkyHorizon, uSkyZenith, smoothstep(0.0, 0.6, r.z)), r, 0.08), dayW) * (0.15 + 0.85 * fres) * glass;
      solarSun = uSunColor * (pow(max(dot(r, uSun), 0.0), 300.0) * 6.0 + pow(max(dot(r, uSun), 0.0), 24.0) * 0.25) * (0.3 + 0.7 * fres) * glass;
    }
    if (uGarden > 0.001 && vGreen > 0.5) {
      // the lawn and its beds: a 2.5 m hash for the beds, a 0.3 m one for the grass:
      // the whole roof off the solar blocks is green, no membrane left between the panels (core/roof-trees.ts gardenAt)
      float beds = hh(floor(uv / 2.5) + seed * 3.0);
      float grass = 0.92 + 0.16 * hh(floor(uv / 0.3) * 1.3 + seed);
      vec3 lawn = mix(vec3(0.50, 0.75, 0.36), vec3(0.68, 0.86, 0.42), beds) * grass; // A light fresh green (#5fa84a .. #9ccf5a and lighter: the carpet under the trees)
      float cover = beds2 * (1.0 - solarBlock); // the solar blocks are not the garden's
      c = mix(c, lawn, cover);
    }
  }
  // The light: the real sun (its colour and strength by its altitude), a sky and ground hemisphere, the canyon's
  // occlusion from the height and its warm bounce, the contact shadow at the foot, the city's own glow at night, the
  // blue hour on the tops. fx.realismMax: the relief's normal lights the wall (the geometry's own keeps the shadow
  // lookup and the glass)
  vec3 nL = n;
  if (uRmRelief > 0.0) nL = rmBump(n, vWorld, roof ? 0.0 : rmH * uRmRelief);
  float ndl = max(0.0, dot(nL, uSun));
  // The real sun's shadows of the neighbours (W2, map/sun-shadows.ts): the field holds the shadow ray's height over
  // the ground; a point below it is in shadow. Sampled 0.75 m outside the wall, so a building never shades itself.
  // The Sun's two shadow cascades where they cover the point (rlShadow, after
  // slop-newyork, MIT), the height field elsewhere and without them
  float shade = rlShadow(vWorld, n, sunShadow(vec2(vWorld.x - uSunFieldLocal.x, uSunFieldLocal.y - vWorld.y), vH, n));
  vec3 direct = uSunColor * ndl * 0.65 * mix(1.0 - uShadowDark, 1.0, shade) * (1.0 - uShadowDark * rowShade);
  reflAdd += solarSky + solarSun * shade;
  // The fill on a shaded face is the sky's (a wall sees the horizon's half of it, a roof the zenith), with a smaller
  // share of the ground's bounce, itself brighter while the sun lights the street; a facade against the sun at
  // golden hour read as a dark brown box before (the ground's brown at half weight, the whole scaled down).
  vec3 skyAmb = mix(uSkyHorizon, uSkyZenith, 0.3 + 0.7 * n.z);
  vec3 ground = uGroundColor * (0.5 + 0.6 * sunUp) * max(uSunColor, vec3(0.5));
  vec3 amb = mix(ground, skyAmb, 0.65 + 0.35 * n.z);
  if (uRmRelief > 0.0) amb = mix(ground, mix(uSkyHorizon, uSkyZenith, clamp(0.3 + 0.7 * nL.z, 0.0, 1.0)), clamp(0.65 + 0.35 * nL.z, 0.0, 1.0));
  float y = roof ? 1e3 : uv.y;
  float ao = mix(1.0 - uAO, 1.0, smoothstep(0.0, uAOHeight, y));
  float band = smoothstep(0.0, 14.0, y) * (1.0 - smoothstep(22.0, 75.0, y));
  vec3 bounceCanyon = uCanyonBounce * band * (1.0 - ndl) * sunUp * vec3(0.91, 0.61, 0.41) * max(uSunColor, vec3(0.0));
  vec3 night = uNightFloor * (1.0 - sunUp) * mix(1.0, 1.6, exp(-y / 12.0));
  vec3 lightSum = direct + amb * ao + bounceCanyon + night * ao;
  // His Sun, hemisphere (a sky tint over a warm ground
  // bounce, not the zenith's blue alone on a roof) and baked sky in place of the sum above; the canyon's bounce, the
  // night's own glow and the contact shadow stay
  if (uRl > 0.5) lightSum = rlLight(nL, ndl, mix(1.0 - uShadowDark, 1.0, shade) * (1.0 - uShadowDark * rowShade), ao) + bounceCanyon + night * ao;
  vec3 col = c * lightSum;
  col *= mix(1.0 - uContact, 1.0, smoothstep(0.0, 2.5, y));
  if (uBlueAbove >= 0.0 && !roof) {
    float face = max(0.0, dot(n.xy, normalize(uSun.xy + vec2(1e-5))));
    col += c * uBlueColor * face * step(uBlueAbove, uv.y) * 0.8;
  }
  col += reflAdd;
  if (roof) col = roofGarden(col, vWorld, seed, sunUp);
  else col = facadeGreen(col, uv, floor(g), f, seed, vWorld);
  // The lit windows at night (city-shaders.ts WINDOW_GLSL): over the wall, with the street's bounce at its foot.
  vec3 glow = vec3(0.0);
  if (!roof && uNight > 0.01) {
    float bounce;
    vec4 w = windowLight(uv, seed, lit, vEdge, vWorld, bounce) * (1.0 - mdBlock);
    // Candlelight on the buildings without a known height: warm (#ffb46a), ~18 % of the others' light,
    // no halo into the bloom, a slow +-5 % flicker per window (still under reduced motion)
    // the window's own rectangle (windowGrid's box-filtered mask), so a candle window is a clear rectangle, not a soft spot
    if (candle) { vec2 cg, cf; float cin, cins, cwh, cbw; windowGrid(uv, vEdge, lit, cg, cf, cin, cins, cwh, cbw); float fl = 1.0 + 0.05 * sin(uCandleT * 1.3 + hh(floor(uv / uCell) + seed * 11.0) * 6.2832); float a = min(1.0, w.a * 4.0) * cin * uCandle * fl; w = vec4(vec3(1.0, 0.706, 0.416) * a, a); }
    w.rgb *= uRlGlow; // fx.realismLight: his interiorGlow by the hour (1 without it)
    col = col * (1.0 - w.a) + w.rgb + uBounceColor * bounce * 0.5;
    glow = w.rgb;
  }
  // fx.simulator: an obstacle light (its box is flagged by aGreen = -1): its own red, whole at night, faint by day
  if (vGreen < -0.5) { col = uSimLight.rgb * mix(1.0, uSimLight.a, sunUp); glow = col * (1.0 - sunUp); }
  // The neon streets' light on the walls at night,
  // the cheap version: a tint by the height over the street (not by the distance to the nearest ribbon), and a rim
  // on the corners and the top edge, brighter at a grazing view and nearer the street. Faded out with the Sun.
  if (!roof && uStreetSpill.r + uStreetSpill.g + uStreetSpill.b + uStreetRim.r + uStreetRim.g + uStreetRim.b > 0.0) {
    float nightK = 1.0 - sunUp, low = exp(-max(uv.y, 0.0) / max(0.5, uStreetSpill.a));
    // By the load, the strengths times the ramp's color of the street nearest this wall (none where the scenario says
    // nothing)
    vec3 sLight = uStreetSpill.rgb, rLight = uStreetRim.rgb;
    if (uWallsByLoad > 0.5) { vec4 ll = loadLight(vWorld.xy); sLight *= ll.rgb * ll.a; rLight *= ll.rgb * ll.a; }
    col += c * sLight * low * nightK;
    float corner = min(vEdge.x, vEdge.y - vEdge.x);
    float edge = max(1.0 - smoothstep(0.0, uStreetRim.a, corner), 0.6 * (1.0 - smoothstep(0.0, uStreetRim.a, vHeight - uv.y)));
    float grazing = 1.0 - abs(dot(n, normalize(uEye - vWorld)));
    col += rLight * edge * (0.35 + 0.65 * grazing * grazing) * mix(0.4, 1.0, exp(-max(uv.y, 0.0) / max(0.5, uStreetSpill.a * 2.0))) * nightK;
  }
  float haze = aerialMix(vWorld);
  if (uBloomPass > 0.5) { gl_FragColor = vec4(glow * (1.0 - haze), 1.0); return; }
  col = mix(col, uRl > 0.5 ? aerialTint(rlHaze(normalize(vWorld - uEye)), vWorld) : aerialColor(vWorld), haze);
  col = mix(vColor, min(col, vec3(1.0)), uFacade);
  gl_FragColor = vec4(col * uOpacity, uOpacity);
}`, wn = 1, Tn = {
	r: .23,
	g: .25,
	b: .27
}, En = class {
	id = "three:volumes";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new Pe();
	camera = new qe();
	mesh;
	origin = new W();
	uniforms = {
		uLightPos: { value: new B(0, 0, 1) },
		uLightColor: { value: new R("#ffffff") },
		uLightIntensity: { value: .5 },
		uVerticalGradient: { value: 1 },
		uOpacity: { value: 1 },
		...ot(),
		...mt(),
		uFacade: { value: 0 },
		uSun: { value: new B(0, 0, 1) },
		uSunColor: { value: new R(1, .97, .92) },
		uSkyHorizon: { value: new R(.56, .64, .78) },
		uSkyZenith: { value: new R(.24, .35, .47) },
		uGroundColor: { value: new R("#6b5a44") },
		uNightFloor: { value: new R(0, 0, 0) },
		uStreetSpill: { value: new V(0, 0, 0, 6) },
		uHueLight: { value: new V(0, 0, 0, 0) },
		uHueBloom: { value: 0 },
		uStreetRim: { value: new V(0, 0, 0, .6) },
		uWallsByLoad: { value: 0 },
		uLoadMap: { value: null },
		uLoadTex: { value: null },
		uLoadBox: { value: new V(0, 0, 1, 1) },
		uLoadDim: { value: new H(1, 1) },
		uLoadCols: { value: [
			new R(),
			new R(),
			new R(),
			new R()
		] },
		uLoadOn: { value: 0 },
		uCanyonBounce: { value: .2 },
		uAO: { value: .45 },
		uAOHeight: { value: 35 },
		uRecess: { value: .18 },
		uMaterialMix: { value: .6 },
		uRoofTone: { value: .3 },
		uDayWindows: { value: 1 },
		uContact: { value: .3 },
		uGroundFloor: { value: 0 },
		uPlinth: { value: 0 },
		uPlinthH: { value: .9 },
		uPlinthColor: { value: new R("#6e665c") },
		uCornice: { value: 0 },
		uBlueAbove: { value: -1 },
		uBlueColor: { value: new R("#e8a865") },
		uPlants: { value: 0 },
		uPlantTrail: { value: 1.1 },
		uPlantDensity: { value: .9 },
		uGarden: { value: 0 },
		uSolar: { value: 0 },
		uSolarPitch: { value: 2.4 },
		uBloomPass: { value: 0 },
		uSunField: { value: new Le(new Uint8Array([
			0,
			0,
			0,
			255
		]), 1, 1) },
		uSunFieldCentre: { value: new H(0, 0) },
		uSunFieldMpu: { value: 1 },
		uSunFieldRadius: { value: 1500 },
		uSunFieldMaxH: { value: 120 },
		uSunFieldOn: { value: 0 },
		uSunFieldLocal: { value: new H(0, 0) },
		uShadowDark: { value: .9 },
		uMd: { value: 0 },
		uMdBrick: { value: 1 },
		uMdSoot: { value: 1 },
		uMdBelt: { value: 6 },
		uMdSash: { value: 1 },
		uMdAC: { value: .12 },
		uMdGrime: { value: 1 },
		uMdParty: { value: 1 },
		uMdRoof: { value: 1 },
		uMdMech: { value: 16 },
		uMdTowers: { value: 0 },
		uYearNow: { value: 1e9 },
		uYearGate: { value: 0 },
		uOnlyDated: { value: 0 },
		uRmRelief: { value: 0 },
		uRmPlaster: { value: 0 },
		uRmSplash: { value: 0 },
		uRmStreaks: { value: 0 },
		uSimTint: { value: new V(0, .22, .28, 0) },
		uSimLight: { value: new V(1, .16, .1, .35) },
		uGlassFromH: { value: 0 },
		uGlassNight: { value: .8 },
		uNeonA: { value: new R("#ff4fb0") },
		uNeonB: { value: new R("#3fd8ff") },
		uShare: { value: .4 },
		uNight: { value: 0 },
		uCandle: { value: .18 },
		uCandleT: { value: 0 },
		uWarm: { value: new R("#ffd166") },
		uCool: { value: new R("#b4c3f3") },
		uCell: { value: new H(3, 3.2) },
		uWinVary: { value: 0 },
		uWin: { value: new V(.27, .73, .28, .75) },
		uCoolShare: { value: .18 },
		uGlow: { value: .55 },
		uGlowFalloff: { value: 9 },
		uFlicker: { value: .15 },
		uFarGain: { value: 1.25 },
		uBounce: { value: 0 },
		uBounceBand: { value: 9 },
		uBounceColor: { value: new R("#ffd166") },
		uRoom: { value: 0 },
		uRoomMix: { value: .85 }
	};
	material = new Ie({
		vertexShader: Sn,
		fragmentShader: Cn,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !0,
		depthTest: !0,
		side: 0,
		toneMapped: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		blendSrcAlpha: 201,
		blendDstAlpha: 205
	});
	lastKey = "";
	hidden = /* @__PURE__ */ new Set();
	refresh() {
		this.lastKey = "", this.rebuild(), this.map?.triggerRepaint();
	}
	setHidden(e) {
		let t = new Set(e);
		t.size === this.hidden.size && e.every((e) => this.hidden.has(e)) || (this.hidden = t, this.lastKey = "", this.map?.triggerRepaint());
	}
	trees;
	treeStill = ye();
	nearOnes = [];
	inside;
	insideMaterial;
	insideKey = "";
	lastEye = null;
	treeKey = "";
	treeMaterial = new Ie({
		vertexShader: vt,
		fragmentShader: bt,
		side: 2,
		alphaTest: .5,
		uniforms: {
			uSun: this.uniforms.uSun,
			uSunColor: this.uniforms.uSunColor,
			uSkyZenith: this.uniforms.uSkyZenith,
			uSkyHorizon: this.uniforms.uSkyHorizon,
			uNightFloor: this.uniforms.uNightFloor,
			uLeaf: { value: wt() },
			uAlphaTest: { value: .5 },
			uTime: { value: 0 },
			uWind: { value: 1 }
		}
	});
	tiles = 0;
	spec;
	lightKey = "";
	rebuild = () => void this.build(!0);
	onTile = (e) => {
		e.tile && (e.sourceId === this.buildings || e.sourceId === this.parts) && this.tiles++, e.sourceId === this.buildings && e.isSourceLoaded && !this.ready && this.build();
	};
	ready = !1;
	lastView;
	stepBox;
	builtView;
	drifting = !1;
	driftMoves = 90;
	onMove = () => {
		let e = this.map;
		if (!e) return;
		let t = e.getCenter(), n = e.getZoom(), r = this.lastView;
		if (this.lastView = {
			lng: t.lng,
			lat: t.lat,
			zoom: n
		}, !r) return;
		let i = e.getBounds();
		Math.abs(t.lng - r.lng) > .5 * (i.getEast() - i.getWest()) || Math.abs(t.lat - r.lat) > .5 * (i.getNorth() - i.getSouth()) || Math.abs(n - r.zoom) > .75 ? (this.mesh && (this.mesh.visible = !1), this.ready = !1, this.showExtrusions(!0), this.lastKey = "", this.build()) : this.drift(t.lng, t.lat, n, i, r);
	};
	drift(e, t, n, r, i) {
		if (!(Math.abs(e - i.lng) < .02 * (r.getEast() - r.getWest()) && Math.abs(t - i.lat) < .02 * (r.getNorth() - r.getSouth()) && Math.abs(n - i.zoom) < .02)) return;
		let a = this.builtView, o = a?.bearing !== void 0 && this.map ? Math.abs((this.map.getBearing() - a.bearing + 540) % 360 - 180) > 20 : !1, s = !!a?.box && (r.getWest() < a.box[0] || r.getSouth() < a.box[1] || r.getEast() > a.box[2] || r.getNorth() > a.box[3]);
		a && (o || s || Math.abs(e - a.lng) > .33 * (r.getEast() - r.getWest()) || Math.abs(t - a.lat) > .33 * (r.getNorth() - r.getSouth()) || Math.abs(n - a.zoom) > .5) && (this.drifting || ++this.driftMoves < 30 || (this.driftMoves = 0, this.drifting = !0, this.build().finally(() => {
			this.drifting = !1;
		})));
	}
	showExtrusions(e) {
		let t = this.map;
		if (!t) return;
		let n = e ? "visible" : "none";
		for (let e of ["od:cladiri-3d", "od:cladiri-3d-parts"]) t.getLayer(e) && (t.getLayoutProperty(e, "visibility") ?? "visible") !== n && t.setLayoutProperty(e, "visibility", n);
	}
	buildings;
	parts;
	aerial;
	facade = { ...p };
	knownOnly = !1;
	candle = !1;
	facadeShader = { ...N };
	facadeShaderKey = "";
	sim = { ...O };
	perBuilding = {
		enabled: !1,
		colors: []
	};
	winVary = 0;
	winStorey = 3.2;
	simKey = "";
	glassFrom = 25;
	plants = { ..._ };
	garden = { ...h };
	detail = { ...w };
	detailKey = "";
	detailStats = {
		parapetData: 0,
		parapetDecorative: 0,
		courtyards: 0,
		colourData: 0,
		colourDecorative: 0,
		objects: 0,
		triangles: 0,
		railings: 0,
		lights: 0,
		crowns: 0
	};
	solar = { ...f };
	bloomSource;
	toLocal;
	wallsByLoad = !1;
	loadColors;
	applyLoadField(e) {
		let t = this.uniforms, n = this.wallsByLoad ? ut(e) : void 0;
		if (t.uWallsByLoad.value = +!!this.wallsByLoad, t.uLoadOn.value = +!!n?.live, !n || !this.toLocal) return;
		let r = this.toLocal(n.box[0], n.box[1]), i = this.toLocal(n.box[2], n.box[3]);
		t.uLoadBox.value.set(r[0], r[1], i[0], i[1]), t.uLoadMap.value = n.map, t.uLoadTex.value = n.classes, t.uLoadDim.value.set(n.dim[0], n.dim[1]), n.colors !== this.loadColors && (this.loadColors = n.colors, n.colors.forEach((e, n) => t.uLoadCols.value[n]?.set(e)));
	}
	fieldTex;
	fieldVersion = -1;
	constructor(e, t, n) {
		this.buildings = e, this.parts = t, this.aerial = n, this.applyAerial();
	}
	get drawsWindows() {
		return this.facade.enabled;
	}
	setAerial(e) {
		this.aerial = e, this.applyAerial(), this.map?.triggerRepaint();
	}
	setAerialSun(e) {
		nt(this.uniforms, e), this.map?.triggerRepaint();
	}
	setSky(e, t, n) {
		this.uniforms.uFogColor.value.set(e), t && this.uniforms.uSkyHorizon.value.set(t), n && this.uniforms.uSkyZenith.value.set(n), this.map?.triggerRepaint();
	}
	restyle() {
		this.mesh && (this.mesh.visible = !1), this.ready = !1, this.showExtrusions(!0), this.lastKey = "", this.build();
	}
	keepMesh = !1;
	setLook(e) {
		this.keepMesh = e.extrusion.fallback === "mesh";
		let t = this.facade.enabled;
		this.facade = {
			...p,
			...e.realFacade
		};
		{
			let t = e.volumesBox;
			(t ? t.join(",") : "") !== (this.stepBox?.join(",") ?? "") && (this.stepBox = t && t.length === 4 ? t : void 0, this.lastKey = "");
		}
		{
			let t = Math.max(0, Math.min(1, Number(e.windows.vary) || 0)), n = e.windows.storey;
			(t !== this.winVary || n !== this.winStorey) && (this.winVary = t, this.winStorey = n, this.lastKey = ""), this.uniforms.uWinVary.value = t;
		}
		{
			let t = !!e.windows.knownOnly, n = !!e.windows.candle;
			(t !== this.knownOnly || n !== this.candle) && (this.knownOnly = t, this.candle = n, this.lastKey = "");
		}
		this.plants = {
			..._,
			...e.facadePlants
		}, this.garden = {
			...h,
			...e.roofGarden
		}, this.detail = {
			...w,
			...e.buildingDetail
		};
		let i = JSON.stringify(this.detail);
		i !== this.detailKey && (this.detailKey = i, this.lastKey = ""), this.solar = {
			...f,
			...e.roofSolar
		}, this.facadeShader = {
			...N,
			...e.facadeShader
		};
		{
			let t = n(e.extrusion.mode, e.extrusion.hue, e.ink.enabled ? e.ink.paper : e.extrusion.unknownColor || "#4a5162"), r = new R().setStyle(t.unknown, z);
			this.uniforms.uHueLight.value.set(r.r, r.g, r.b, t.emissive), this.uniforms.uHueBloom.value = t.bloom;
		}
		{
			let t = ue(e.cyberCity);
			this.uniforms.uStreetSpill.value.set(t.spill[0], t.spill[1], t.spill[2], t.fall), this.uniforms.uStreetRim.value.set(t.rim[0], t.rim[1], t.rim[2], t.width), this.wallsByLoad = !!t.byLoad;
		}
		let a = JSON.stringify([this.facadeShader.enabled, this.facadeShader.colour]);
		a !== this.facadeShaderKey && (this.facadeShaderKey = a, this.lastKey = ""), this.sim = {
			...O,
			...e.simulator
		};
		let o = JSON.stringify(this.perBuilding);
		this.perBuilding = {
			enabled: !1,
			colors: [],
			...e.palettePerBuilding ?? {}
		}, JSON.stringify(this.perBuilding) !== o && (this.lastKey = "");
		let s = this.sim, c = JSON.stringify([
			s.enabled,
			s.palette,
			s.lowH,
			s.tallH,
			s.railing,
			s.railingHeight,
			s.railingFromH,
			s.railingPosts,
			s.aviation > 0,
			s.aviationShare,
			s.aviationMinH,
			s.glassByHeight,
			s.glassShare,
			s.landmarks
		]);
		c !== this.simKey && (this.simKey = c, this.lastKey = "");
		let l = this.uniforms, u = this.facade, d = this.facadeShader;
		l.uOnlyDated.value = +!!u.onlyDated, l.uSimTint.value.set(s.enabled ? s.windowTint : 0, s.warmShare, s.coolShare, s.enabled ? Math.min(1, Math.max(0, s.fins)) : 0);
		{
			let e = new R().setStyle(s.aviationColor, z), t = Math.min(1, Math.max(0, s.aviation));
			l.uSimLight.value.set(e.r * t, e.g * t, e.b * t, s.aviationDay);
		}
		l.uMd.value = +!!d.enabled, l.uMdBrick.value = d.brick, l.uMdSoot.value = d.soot, l.uMdBelt.value = Math.max(0, Math.round(d.beltEvery)), l.uMdSash.value = d.sash, l.uMdAC.value = d.ac, l.uMdGrime.value = d.grime, l.uMdParty.value = d.party, l.uMdRoof.value = d.roof, l.uMdMech.value = Math.max(0, Math.round(d.mechEvery)), l.uMdTowers.value = d.towers;
		let m = F({
			...he,
			...e.realismMax
		});
		l.uRmRelief.value = m.relief, l.uRmPlaster.value = m.plaster, l.uRmSplash.value = m.splash, l.uRmStreaks.value = m.streaks, l.uFacade.value = u.enabled ? u.strength : 0, l.uCanyonBounce.value = u.bounce * (this.rl ? this.rl.light.canyonBounce / .52 : 1), l.uAO.value = u.ao, l.uAOHeight.value = u.aoHeight, l.uRecess.value = u.recess, l.uMaterialMix.value = u.materialMix, l.uRoofTone.value = u.roofTone, l.uDayWindows.value = +!!u.dayWindows, l.uContact.value = u.contact, l.uGroundFloor.value = u.groundFloor, l.uPlinth.value = u.plinth, l.uPlinthH.value = u.plinthHeight, l.uPlinthColor.value.set(u.plinthColor), l.uCornice.value = u.cornice, l.uPlants.value = this.plants.enabled ? this.plants.share : 0, l.uPlantTrail.value = this.plants.trail, l.uPlantDensity.value = this.plants.density, l.uGarden.value = this.garden.enabled ? this.garden.cover : 0, l.uSolar.value = this.solar.enabled ? this.solar.share : 0, l.uSolarPitch.value = this.solar.pitch, l.uGlassFromH.value = u.typeMix ? 0 : u.glassFromH > 0 ? u.glassFromH : e.extrusion.glass.fromH, this.glassFrom = u.glassFromH > 0 ? u.glassFromH : e.extrusion.glass.fromH > 0 ? e.extrusion.glass.fromH : 25, l.uGlassNight.value = u.glassNight, l.uNeonA.value.set(u.neonA), l.uNeonB.value.set(u.neonB), l.uGroundColor.value.set(e.light.hemiGround), l.uNightFloor.value.set(e.light.nightColor).multiplyScalar(e.light.nightIntensity * u.nightFloor);
		let g = e.windows;
		l.uCell.value.set(g.spacing, g.storey), l.uWin.value.set(...r(g)), l.uCoolShare.value = g.coolShare, l.uGlow.value = g.glow, l.uGlowFalloff.value = g.glowFalloff, l.uFlicker.value = g.flicker, l.uFarGain.value = g.farGain, this.aerial = e.aerial, this.applyAerial(), t !== u.enabled && (this.lastKey = "");
		let v = JSON.stringify([this.garden, this.solar]);
		v !== this.treeKey && (this.treeKey = v, this.lastKey = ""), this.map?.triggerRepaint();
	}
	setWindowColors(e, t) {
		this.uniforms.uWarm.value.set(e), this.uniforms.uCool.value.set(t), this.map?.triggerRepaint();
	}
	setTime(e, t) {
		this.baseShare = e, this.uniforms.uShare.value = e, this.uniforms.uNight.value = t, this.map?.triggerRepaint();
	}
	baseShare = .4;
	setSun(e, t, n) {
		this.uniforms.uSun.value.set(e[0], e[1], e[2]).normalize(), this.sunAltitude = t;
		let r = d(t);
		this.uniforms.uSunColor.value.setRGB(r.color[0] * r.strength, r.color[1] * r.strength, r.color[2] * r.strength), this.applyRealismSun(t);
		let i = n?.enabled ? a(t, n.maxDepth) : null;
		this.uniforms.uBlueAbove.value = i === null || i === 0 ? -1 : i, n && this.uniforms.uBlueColor.value.set(n.color), this.map?.triggerRepaint();
	}
	applyAerial() {
		let e = this.rl;
		rt(this.uniforms, e && e.look.haze ? {
			enabled: !0,
			strength: 1,
			density: e.light.fogDensity * 1e3,
			height: 900
		} : this.aerial);
	}
	rl = null;
	casterVersion = 0;
	sunAltitude = 45;
	setRealismLight(e, t) {
		if (this.rl = e ? {
			light: e,
			look: t
		} : null, e) this.applyRealismSun(e.altitude);
		else {
			let e = d(this.sunAltitude);
			this.uniforms.uSunColor.value.setRGB(e.color[0] * e.strength, e.color[1] * e.strength, e.color[2] * e.strength);
		}
		this.uniforms.uCanyonBounce.value = this.facade.bounce * (e ? e.canyonBounce / .52 : 1), this.applyAerial(), this.map?.triggerRepaint();
	}
	applyRealismSun(e) {
		if (!this.rl) return;
		let t = ge(this.rl.light.sunColor), n = _e(e);
		this.uniforms.uSunColor.value.setRGB(t[0] * n, t[1] * n, t[2] * n);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = Ze(e, t), e.on("idle", this.rebuild), e.on("sourcedata", this.onTile), e.on("move", this.onMove);
		{
			let t = e.getCenter();
			this.lastView = {
				lng: t.lng,
				lat: t.lat,
				zoom: e.getZoom()
			};
		}
		this.build(), this.bloomSource = {
			scene: this.scene,
			origin: this.origin
		}, tt.add(this.bloomSource), ht(this.uniforms, e), Ot(e, this.id, () => this.ready && this.mesh?.visible && this.mesh.geometry.getAttribute("position")?.count ? {
			geometry: this.mesh.geometry,
			origin: this.origin,
			version: this.casterVersion
		} : null);
	}
	onRemove() {
		this.bloomSource && tt.delete(this.bloomSource), this.map && Ot(this.map, this.id, null), this.map?.off("idle", this.rebuild), this.map?.off("sourcedata", this.onTile), this.map?.off("move", this.onMove), this.ready = !1, this.showExtrusions(!0), this.mesh?.geometry.dispose(), this.material.dispose(), this.dropTrees(), this.treeMaterial.dispose(), this.inside &&= (this.scene.remove(this.inside), this.inside.geometry.dispose(), void 0), this.insideMaterial?.dispose(), this.insideMaterial = void 0, this.nearOnes = [], this.fieldTex?.dispose(), this.fieldTex = void 0, this.fieldVersion = -1, Qe(this.renderer), this.renderer = void 0;
	}
	applyShadowField(e) {
		let t = this.uniforms, n = this.facade.enabled ? L(e) : null;
		if (!n || !n.on || !this.toLocal) {
			t.uSunFieldOn.value = 0;
			return;
		}
		(!this.fieldTex || this.fieldTex.image !== n.canvas) && (this.fieldTex?.dispose(), this.fieldTex = new Re(n.canvas), this.fieldTex.minFilter = Ge, this.fieldTex.magFilter = Ge, this.fieldTex.generateMipmaps = !1, this.fieldTex.wrapS = this.fieldTex.wrapT = Fe, t.uSunField.value = this.fieldTex, this.fieldVersion = -1), n.version !== this.fieldVersion && (this.fieldTex.needsUpdate = !0, this.fieldVersion = n.version);
		let r = new ve(n.centreMerc[0], n.centreMerc[1], 0).toLngLat(), [i, a] = this.toLocal(r.lng, r.lat);
		t.uSunFieldLocal.value.set(i, a), t.uSunFieldRadius.value = n.radius, t.uSunFieldMaxH.value = n.maxHeight, t.uSunFieldOn.value = 1;
	}
	applyLight(e) {
		let t = e.getLight(), n = JSON.stringify(t);
		if (n === this.lightKey) return;
		this.lightKey = n;
		let r = t.position ?? [
			1.15,
			210,
			30
		];
		this.uniforms.uLightPos.value.set(...ce(r)), this.uniforms.uLightIntensity.value = typeof t.intensity == "number" ? t.intensity : .5, this.uniforms.uLightColor.value.set(typeof t.color == "string" ? t.color : "#ffffff");
	}
	reader(e, t, n, r) {
		let i = this.spec, a = i.latest["paint_fill-extrusion"], o = (n, r) => {
			let o = e.getPaintProperty(t, n) ?? r;
			return i.expression.normalizePropertyExpression(o, `layers[0].paint.${n}`, a[n]);
		}, s = i.featureFilter(we(e.getFilter(t)), "layers[0].filter"), c = o("fill-extrusion-color", "#000000"), l = o("fill-extrusion-height", 0), u = o("fill-extrusion-base", 0), d = e.getZoom();
		return {
			source: n,
			sourceLayer: r,
			minzoom: e.getLayer(t)?.minzoom ?? 0,
			opacity: o("fill-extrusion-opacity", 1).evaluate({ zoom: d }),
			gradient: (e.getPaintProperty(t, "fill-extrusion-vertical-gradient") ?? !0) !== !1,
			evaluate: (e) => {
				let t = {
					type: "Polygon",
					id: e.id,
					properties: e.properties ?? {}
				};
				return s.filter({ zoom: d }, t) ? {
					color: c.evaluate({ zoom: d }, t),
					height: l.evaluate({ zoom: d }, t),
					base: u.evaluate({ zoom: d }, t)
				} : null;
			}
		};
	}
	async build(e = !1) {
		let t = this.map;
		if (!t || !t.getSource(this.buildings)) {
			this.mesh && (this.mesh.visible = !1), this.ready = !1, this.showExtrusions(!0);
			return;
		}
		let n = t.getLayer("od:cladiri-3d");
		if (!n || t.getZoom() < (n.minzoom ?? 0)) {
			this.mesh && (this.mesh.visible = !1), this.ready = !1, this.showExtrusions(!0);
			return;
		}
		let r = t.getCenter(), i = JSON.stringify([
			t.getFilter("od:cladiri-3d"),
			t.getPaintProperty("od:cladiri-3d", "fill-extrusion-color"),
			t.getPaintProperty("od:cladiri-3d", "fill-extrusion-height"),
			t.getPaintProperty("od:cladiri-3d", "fill-extrusion-opacity"),
			t.getPaintProperty("od:cladiri-3d", "fill-extrusion-vertical-gradient"),
			!!t.getLayer("od:cladiri-3d-parts"),
			!!t.getTerrain(),
			this.facade.enabled,
			xe(Se(t))
		]), a = this.detail.enabled && this.facade.enabled, d = a && t.getZoom() >= this.detail.minZoom, f = `${r.lng.toFixed(3)},${r.lat.toFixed(3)},${Math.floor(t.getZoom())},${this.tiles},${i},${d}`;
		if (f === this.lastKey && this.mesh && this.ready) {
			this.mesh.visible = !0, this.showExtrusions(!1);
			return;
		}
		if (this.lastKey = f, this.spec ??= await import("./dist-CysrP2CY.js"), !this.map || this.lastKey !== f) return;
		let p = [this.reader(t, "od:cladiri-3d", this.buildings, "buildings"), ...t.getLayer("od:cladiri-3d-parts") && t.getSource(this.parts) ? [this.reader(t, "od:cladiri-3d-parts", this.parts, "parts")] : []];
		this.uniforms.uOpacity.value = p[0].opacity, this.uniforms.uVerticalGradient.value = +!!p[0].gradient;
		let h = Ye(r, this.origin);
		this.toLocal = h;
		let _ = t.getBounds(), w = (_.getEast() - _.getWest()) * .15, O = (_.getNorth() - _.getSouth()) * .15, ce = [
			_.getWest() - w,
			_.getSouth() - O,
			_.getEast() + w,
			_.getNorth() + O
		], j = this.stepBox, ue = j ? [
			Math.min(ce[0], j[0]),
			Math.min(ce[1], j[1]),
			Math.max(ce[2], j[2]),
			Math.max(ce[3], j[3])
		] : ce;
		this.builtView = {
			lng: r.lng,
			lat: r.lat,
			zoom: t.getZoom(),
			bearing: t.getBearing(),
			box: ue
		};
		let M = !!t.getTerrain(), N = this.facade.enabled, P = /* @__PURE__ */ new Set(), F = {
			parapetData: 0,
			parapetDecorative: 0,
			courtyards: 0,
			colourData: 0,
			colourDecorative: 0,
			objects: 0,
			triangles: 0,
			railings: 0,
			lights: 0,
			crowns: 0
		}, I = [], he = /* @__PURE__ */ new Map(), ge = {
			seed: 0,
			lit: 0,
			litDay: 0,
			kind: 0,
			storey: 0,
			pier: 0,
			green: 0
		}, _e = Se(t), ve = /* @__PURE__ */ new Set();
		for (let e of p) for (let n of Ne(t, e.source, e.sourceLayer)) {
			let r = Me(n.geometry), i = r[0]?.[0]?.[0] ?? null;
			if (!i || !sn(r, ue)) continue;
			if (_e && !Ce(_e, r)) {
				let t = n.properties?.id ?? n.id;
				t !== void 0 && ve.add(`${e.sourceLayer}:${t}`);
				continue;
			}
			let u = `${e.sourceLayer}:${n.properties?.id}@${i[0].toFixed(6)},${i[1].toFixed(6)}`;
			if (P.has(u) || (P.add(u), this.hidden.has(String(n.properties?.id)))) continue;
			let f = e.evaluate(n);
			{
				let e = f ? je(n.properties?.id) : void 0;
				f && e?.base !== void 0 && (f.base = e.base);
			}
			if (!f || !(f.height > f.base)) continue;
			let p = null;
			if (M) {
				if (At.enabled) {
					if (p = ke(Oe(r[0]?.[0] ?? []).map((e) => t.queryTerrainElevation(e))), !p) {
						let e = t.queryTerrainElevation(i) ?? 0;
						p = {
							lo: e,
							hi: e
						};
					}
				} else {
					let e = r[0]?.[0] ?? [], n = Math.max(1, Math.ceil(e.length / 12)), a = -Infinity;
					for (let r = 0; r < e.length; r += n) {
						let n = t.queryTerrainElevation(e[r]);
						n != null && n > a && (a = n);
					}
					Number.isFinite(a) || (a = t.queryTerrainElevation(i) ?? 0), p = {
						lo: a,
						hi: a
					};
				}
			}
			let m = ge;
			if (N) {
				let e = n.properties ?? {}, t = String(e.id ?? n.id ?? u), r = this.facade.onlySources;
				if (r && r.length && !r.includes(String(e.h_src ?? ""))) m = {
					...ge,
					seed: Te(t),
					rmOn: 0
				};
				else {
					let n = typeof e.h == "number", r = typeof e.levels == "number" && e.levels > 0 ? e.levels : 0, u = c(e, f.height, this.knownOnly, this.candle), p = u === 0 || n || r || !this.facade.unknownFull ? Math.abs(u) : f.height, h = Te(t), g = this.facade.typeMix && !s(e) ? Wt(e, f.height, h, {
						glassFromH: this.glassFrom,
						glassShare: this.facade.glassShare,
						panelShare: this.facade.panelShare
					}) : null, _ = y(typeof e.kind == "string" ? e.kind : null) === "worship", v = g ? g.kind : l(e.material), b = v !== 3 && x({
						height: f.height - Math.max(0, f.base),
						seed: h,
						tagged: l(e.material) > 0,
						historic: s(e),
						worship: _,
						drawnRoof: o(e.roof)
					}, this.sim) ? 3 : v, S = a && b !== 3 ? ee(e, h, this.detail.palette) : null, C = S ? new R().setStyle(S.color, z) : g?.color ? new R().setStyle(g.color, z) : null, w = this.facadeShader.enabled && !_, T = w && this.sim.enabled && this.sim.palette > 0 ? ne[k({
						glass: b === 3,
						brick: b === 1,
						height: f.height - Math.max(0, f.base),
						seed: h
					}, this.sim)] : null, E = T ? T.style : w ? de({
						glass: b === 3,
						brick: b === 1,
						year: typeof e.year == "number" ? e.year : null,
						tone: pe(h)
					}) : null, te = ee(e, h, "real"), D = E !== null && !te && (T || this.facadeShader.colour > 0) ? (() => {
						let e = C ?? f.color, t = new R().setStyle(T ? T.wall : me[E].wall, z), n = Math.min(1, T ? this.sim.palette : this.facadeShader.colour);
						return {
							r: e.r + (t.r - e.r) * n,
							g: e.g + (t.g - e.g) * n,
							b: e.b + (t.b - e.b) * n
						};
					})() : null, re = !D && qt({
						enabled: this.perBuilding.enabled,
						colors: this.perBuilding.colors.length,
						tagged: !!te,
						dataColour: S?.src === "data",
						glass: b === 3,
						worship: _
					}) ? Kt(h, this.perBuilding.colors) : null, ie = re ? new R().setStyle(re, z) : null;
					m = {
						seed: h,
						lit: u,
						litDay: p,
						kind: b,
						style: E,
						storey: Jt({
							recorded: r ? (f.height - Math.max(0, f.base)) / r : 0,
							base: this.winStorey,
							seed: h,
							historic: s(e),
							vary: this.winVary
						}),
						pier: b === 3 ? 0 : .6,
						green: +!!et(e),
						color: D ?? (ie ? {
							r: ie.r,
							g: ie.g,
							b: ie.b
						} : C ? {
							r: C.r,
							g: C.g,
							b: C.b
						} : void 0),
						parapet: d ? A(e, this.detail.parapet) : null,
						colourSrc: S?.src,
						crown: this.sim.enabled && this.sim.landmarks ? dn(e, i)?.crown ?? null : null
					};
				}
				m = {
					...m,
					built: typeof e.year == "number" ? e.year : 0
				};
			}
			let g = n, _ = n.properties?.id ?? n.id, v = he.get(_ === void 0 ? u : `${e.sourceLayer}:${_}`) ?? {
				pieces: [],
				e: f,
				range: p,
				look: m
			};
			v.pieces.length ? p && At.enabled ? v.range = v.range ? {
				lo: Math.min(v.range.lo, p.lo),
				hi: Math.max(v.range.hi, p.hi)
			} : p : p && (!v.range || p.hi > v.range.hi) && (v.range = p) : he.set(_ === void 0 ? u : `${e.sourceLayer}:${_}`, v);
			for (let e of r) {
				let t = e.map((e) => g._z === void 0 ? {
					ring: e,
					cut: Array(Math.max(0, e.length - 1)).fill(!1)
				} : Nt(e, g._z, g._x, g._y));
				if (!t[0] || t[0].ring.length < 4) continue;
				let n = t.filter((e) => e.ring.length >= 4).map((e) => ({
					ring: e.ring.map(([e, t]) => h(e, t)),
					cut: e.cut
				}));
				v.pieces.push(n.map((e, t) => t === 0 == le(e.ring) > 0 ? e : {
					ring: e.ring.slice().reverse(),
					cut: e.cut.slice().reverse()
				}));
			}
		}
		for (let e of ve) he.delete(e);
		for (let e of he.values()) {
			let t = Lt(e.pieces), n = {
				rings: t.map((e) => e[0].ring),
				cuts: t.map((e) => e[0].cut)
			};
			for (let r of t) {
				let i = r.map((e) => e.ring), a = r.some((e) => e.cut.some(Boolean)) ? r.map((e) => e.cut) : void 0;
				I.push({
					rings: i,
					cuts: a,
					frame: t.length > 1 ? n : void 0,
					e: e.e,
					range: e.range,
					d: Math.hypot(i[0][0][0], i[0][0][1]),
					look: e.look
				});
			}
		}
		let ye = I.sort((e, t) => e.d - t.d).slice(0, 4e4), be = this.sim.enabled && this.sim.aviation > 0 ? E(ye.map((e) => e.e.height - Math.max(0, e.e.base)), this.sim.aviationShare, this.sim.aviationMinH) : Infinity, we = N ? Ee(ye.slice(0, 6e3).map((e) => e.rings[0])) : [], L = [], De = [], Pe = [], Fe = [], Ie = [], Le = [], Re = [], Ve = [], He = [], Ue = [], Ge = [], B = (e, t, n, r, i, a, o, s, c = V) => {
			L.push(e, t, n), De.push(r[0], r[1], r[2]);
			let l = o.color ?? i.color;
			Pe.push(l.r, l.g, l.b), Fe.push(a, i.base, i.height), N && (Ie.push(s[0], s[1], s[2], s[3]), Le.push(o.seed, o.lit, fe(o.kind, o.style ?? null), o.storey), Re.push(o.green), Ve.push(o.litDay), He.push(+(o.rmOn === 0)), Ue.push(o.built ?? 0), Ge.push(c[0], c[1]));
		}, V = [0, 0], Ke = 2e4, qe = nn(t.getZoom(), this.garden.treesFromZoom), W = qe.understorey ? {
			shrubs: en.shrubs,
			tufts: en.tufts
		} : {
			shrubs: 0,
			tufts: 0
		}, Je = [], Xe = 0, Ze = N && this.garden.enabled && this.garden.trees > 0, Qe = {
			cover: this.garden.cover,
			solar: this.solar.enabled ? this.solar.share : 0,
			density: this.garden.trees,
			edge: 1
		}, $e = N && gt.size > 0, tt = [], G = [];
		ye.forEach(({ rings: e, cuts: t, frame: n, e: r, range: i, look: a }, o) => {
			let s = i?.hi ?? 0, { foot: c, roof: l, ground: f } = At.enabled ? Ae(i, r.height, r.base) : {
				roof: s + Math.max(0, r.height),
				foot: s + Math.max(0, r.base) - (M && r.base <= 0 ? 10 : 0),
				ground: s
			};
			o > 0 && o <= 400 && (G[o - 1].to = L.length / 3), o < 400 && G.push({
				rings: e,
				z0: c,
				z1: l,
				from: L.length / 3,
				to: 0
			});
			let p = {
				...r,
				base: c - f
			}, h = {
				...r,
				height: l - f
			}, _ = we[o];
			e.forEach((e, n) => {
				for (let r = 0; r < e.length - 1; r++) {
					let [i, o] = e[r], [s, u] = e[r + 1], d = s - i, m = u - o, g = Math.hypot(d, m);
					if (g < .05 || t?.[n]?.[r]) continue;
					let v = [
						m / g,
						-d / g,
						0
					], y = n === 0 && _?.has(r) ? -1 : a.pier;
					$e && tt.push({
						x0: i,
						y0: o,
						x1: s,
						y1: u,
						ground: f,
						foot: c - f,
						top: l - f,
						seed: a.seed,
						litDay: a.litDay,
						kind: a.kind,
						pier: y,
						index: r + n * 97
					});
					let b = [
						0,
						g,
						r + n * 97,
						y
					], x = [
						g,
						g,
						r + n * 97,
						y
					];
					B(i, o, c, v, p, 0, a, b), B(s, u, c, v, p, 0, a, x), B(s, u, l, v, h, 1, a, x), B(i, o, c, v, p, 0, a, b), B(s, u, l, v, h, 1, a, x), B(i, o, l, v, h, 1, a, b);
				}
			});
			let y = e[0].slice(0, -1).map(([e, t]) => new H(e, t)), x = e.slice(1).map((e) => e.slice(0, -1).map(([e, t]) => new H(e, t))), w = [];
			try {
				w = We.triangulateShape(y, x);
			} catch {
				w = [];
			}
			let ee = [...y, ...x.flat()], E = N ? n ? u(n.rings, n.cuts) : u([e[0]]) : null, ne = E ? m(E.size) : [12, 12], O = [
				ne[0],
				ne[1],
				E?.angle ?? 0,
				-1
			];
			if (Ze && E && a.green > .5) {
				if (Xe < Ke) for (let n of $t(e, E, a.seed, Qe, t, Ke - Xe, qe.treeRadius)) Je.push(n.x, n.y, l, n.h, n.r, n.tone, 0), Xe++;
				if (W.shrubs + W.tufts > 0) for (let n of an(e, E, a.seed, Qe, t, W)) Je.push(n.x, n.y, l, n.h, n.r, n.tone, n.kind), n.kind === 1 ? W.shrubs-- : W.tufts--;
			}
			for (let e of w) {
				let t = ee[e[0]], n = ee[e[1]], i = ee[e[2]];
				if (!t || !n || !i) continue;
				let o = (n.x - t.x) * (i.y - t.y) - (i.x - t.x) * (n.y - t.y) > 0;
				for (let e of o ? [
					t,
					n,
					i
				] : [
					t,
					i,
					n
				]) B(e.x, e.y, l, [
					0,
					0,
					1
				], r, 1, a, O, E ? g(E, e.x, e.y) : V);
			}
			a.colourSrc === "data" ? F.colourData++ : a.colourSrc === "decorative" && F.colourDecorative++, e.length > 1 && F.courtyards++;
			let k = {
				...a,
				green: 0
			}, A = (e, t, n) => {
				let i = t.style == null ? t : {
					...t,
					style: null
				};
				for (let t = 0; t < e.pos.length; t += 3) {
					let a = n + e.pos[t + 2], o = e.nrm[t + 2];
					B(e.pos[t], e.pos[t + 1], a, [
						e.nrm[t],
						e.nrm[t + 1],
						o
					], {
						...r,
						base: 0,
						height: a - f
					}, 1, i, o > .5 ? O : [
						e.along?.[t / 3] ?? 0,
						1,
						0,
						-1
					], o > .5 && E ? g(E, e.pos[t], e.pos[t + 1]) : V);
				}
			};
			if (a.crown && E) {
				for (let e of vn(a.crown, E)) {
					let t = e.colour ? new R().setStyle(e.colour, z) : null;
					A(e.tris, t ? {
						...k,
						color: {
							r: t.r,
							g: t.g,
							b: t.b
						}
					} : k, l);
				}
				F.crowns++;
			}
			if (d && o < this.detail.near) {
				let n = L.length;
				if (a.kind !== 3) {
					let n = [...this.detail.cornice > 0 && l - c > 2 * this.detail.corniceHeight ? [T(this.detail.cornice, this.detail.corniceHeight)] : [], ...a.parapet ? [se(this.detail.parapetHeight, this.detail.parapetWidth)] : []];
					for (let r of n) e.forEach((e, n) => A(v(e, r, t?.[n]), k, l));
					if (a.parapet === "data" ? F.parapetData++ : a.parapet === "decorative" && F.parapetDecorative++, a.parapet && this.detail.clutter > 0 && E) for (let t of S(e, E, a.seed, this.detail.clutter)) {
						let e = ie[t.kind], n = e ? new R().setStyle(e, z) : null;
						A(D(t), n ? {
							...k,
							color: {
								r: n.r,
								g: n.g,
								b: n.b
							}
						} : k, l), F.objects++;
					}
					if (E && oe(a.parapet, r.height - Math.max(0, r.base), E.size, this.sim)) {
						let n = {
							...k,
							color: Tn
						}, r = this.detail.parapetHeight, i = this.detail.parapetWidth;
						for (let a of te(r, i, this.sim.railingHeight)) e.forEach((e, r) => A(v(e, a, t?.[r]), n, l));
						e.forEach((e, a) => {
							for (let o of C(e, this.sim.railingPosts, i / 2, t?.[a])) A(D({
								x: o.x,
								y: o.y,
								w: .05,
								d: .05,
								h: this.sim.railingHeight,
								angle: o.angle,
								kind: "vent"
							}), n, l + r);
						}), F.railings++;
					}
				}
				if (E && !a.crown && ae(r.height - Math.max(0, r.base), be, a.kind === 3 || !!a.parapet, this.sim)) {
					let t = Math.cos(E.angle), n = Math.sin(E.angle), r = E.size[0] / 2, i = E.size[1] / 2, o = E.origin[0] + r * t - i * n, s = E.origin[1] + r * n + i * t, c = b(e, o, s);
					if (c.inside && c.edge >= 1) {
						let e = re(a.seed);
						A(D({
							x: o,
							y: s,
							w: .3,
							d: .3,
							h: e,
							angle: E.angle,
							kind: "vent"
						}), {
							...k,
							color: Tn
						}, l), A(D({
							x: o,
							y: s,
							w: 1.4,
							d: 1.4,
							h: 1.4,
							angle: E.angle,
							kind: "vent"
						}), {
							...k,
							green: -1
						}, l + e), F.lights++;
					}
				}
				F.triangles += (L.length - n) / 9;
			}
		});
		let K = new Be();
		K.setAttribute("position", new U(new Float32Array(L), 3)), K.setAttribute("aNormal", new U(new Float32Array(De), 3)), K.setAttribute("aColor", new U(new Float32Array(Pe), 3)), K.setAttribute("aExtrusion", new U(new Float32Array(Fe), 3)), N && (K.setAttribute("aEdge", new U(new Float32Array(Ie), 4)), K.setAttribute("aFacade", new U(new Float32Array(Le), 4)), K.setAttribute("aGreen", new U(new Float32Array(Re), 1)), K.setAttribute("aLitDay", new U(new Float32Array(Ve), 1)), K.setAttribute("aMatte", new U(new Float32Array(He), 1)), K.setAttribute("aBuilt", new U(new Float32Array(Ue), 1)), K.setAttribute("aRoofUv", new U(new Float32Array(Ge), 2))), this.casterVersion++, this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = K, this.mesh.visible = !0) : (this.mesh = new ze(K, this.material), this.mesh.frustumCulled = !1, this.mesh.layers.enable(1), this.mesh.onBeforeRender = (e, t, n) => {
			this.uniforms.uBloomPass.value = +(n.layers.mask === 2);
		}, this.scene.add(this.mesh)), this.buildTrees(Je), this.detailStats = F, ye.length <= 400 && G.length && (G[G.length - 1].to = L.length / 3), this.nearOnes = G, this.insideKey = "#", this.lastEye = null;
		let q = !0;
		try {
			q = e || t.isSourceLoaded(this.buildings);
		} catch {
			q = !0;
		}
		this.ready = q, this.mesh.visible = q || this.keepMesh, this.showExtrusions(!q && !this.keepMesh), q || (this.lastKey = ""), $e && Dt({
			map: t,
			origin: this.origin,
			walls: tt,
			uniforms: this.uniforms
		}), t.triggerRepaint();
	}
	dropTrees() {
		if (this.trees) {
			this.scene.remove(this.trees);
			for (let e of this.trees.children) e.geometry.dispose(), e.dispose();
			this.trees = void 0;
		}
	}
	buildTrees(e) {
		this.dropTrees();
		let t = e.length / 7;
		if (!t) return;
		let n = Ct.map((e) => ({
			ids: [],
			geoms: [[St(e, "near"), "near"], [St(e, "far"), "far"]]
		}));
		n.push({
			ids: [],
			geoms: [[_t(), "shrub"]]
		}, {
			ids: [],
			geoms: [[Et(), "tuft"]]
		});
		for (let r = 0; r < t; r++) {
			let t = e[r * 7 + 6];
			n[t === 0 ? Ct.indexOf(yt(e[r * 7 + 5] * 7.31)) : Ct.length + t - 1].ids.push(r);
		}
		let r = new Ke();
		this.trees = r;
		let i = new W(), a = new Ue(), o = new B(), s = new B(), c = new B(0, 0, 1), l = new R();
		n.forEach(({ ids: t, geoms: n }, u) => {
			for (let [d, f] of n) {
				if (!t.length) {
					d.dispose();
					continue;
				}
				let n = new He(d, this.treeMaterial, t.length);
				n.frustumCulled = !1, n.userData.lod = f, n.instanceColor = new Ve(new Float32Array(t.length * 3), 3), t.forEach((t, r) => {
					let [d, f, p, m, h, g, _] = e.slice(t * 7, t * 7 + 7), v = Tt(Math.round(d * 10), Math.round(f * 10), u);
					a.setFromAxisAngle(c, v.turn);
					let y = _ === 0 ? h / .3 : 2 * h;
					o.set(d, f, p), s.set(y * v.scale, y * v.scale, m * v.scale), n.setMatrixAt(r, i.compose(o, a, s));
					let [b, x, S] = on(Math.min(1, g * .7 + v.tint * .3));
					l.setRGB(_ === 2 ? Math.min(1, b * 1.12) : b, _ === 2 ? Math.min(1, x * 1.06) : x, _ === 2 ? S * .9 : S), n.setColorAt(r, l);
				}), r.add(n);
			}
		}), this.scene.add(r);
	}
	updateInside() {
		let e = this.uniforms.uEye.value;
		if (this.lastEye && this.lastEye.distanceToSquared(e) < .25) return;
		this.lastEye = (this.lastEye ?? new B()).copy(e);
		let t = this.nearOnes.filter((t) => cn(t.rings, t.z0, t.z1, [
			e.x,
			e.y,
			e.z
		])), n = t.map((e) => e.from).join(",");
		if (n === this.insideKey) return;
		this.insideKey = n, this.inside &&= (this.scene.remove(this.inside), this.inside.geometry.dispose(), void 0);
		let r = this.mesh?.geometry;
		if (!t.length || !r) return;
		let i = new Be();
		for (let [e, n] of Object.entries(r.attributes)) {
			let r = n, a = r.itemSize, o = [];
			for (let e of t) for (let t = e.from * a; t < e.to * a; t++) o.push(r.array[t]);
			i.setAttribute(e, new U(new Float32Array(o), a));
		}
		this.insideMaterial || (this.insideMaterial = this.material.clone(), this.insideMaterial.uniforms = this.uniforms, this.insideMaterial.side = 1), this.inside = new ze(i, this.insideMaterial), this.inside.frustumCulled = !1, this.scene.add(this.inside);
	}
	render(n, r) {
		if (this.uniforms.uYearNow.value = j.year, this.uniforms.uYearGate.value = j.gate, this.uniforms.uOnlyDated.value = j.onlyDated || this.facade.onlyDated ? 1 : 0, this.renderer && this.map && this.mesh?.visible && this.mesh.geometry.getAttribute("position")?.count && !(r.defaultProjectionData.projectionTransition > .01)) {
			if (this.applyLight(this.map), this.applyShadowField(this.map), this.applyLoadField(this.map), this.facade.enabled) {
				this.uniforms.uShare.value = this.baseShare * i(), this.uniforms.uCandleT.value = this.treeStill ? 0 : be();
				{
					let e = t();
					this.uniforms.uRoom.value = e.depth, this.uniforms.uRoomMix.value = e.mix;
				}
				{
					let t = e();
					this.uniforms.uBounce.value = t.strength, this.uniforms.uBounceBand.value = t.band, t.color ? this.uniforms.uBounceColor.value.set(t.color) : this.uniforms.uBounceColor.value.copy(this.uniforms.uWarm.value);
				}
			}
			if (this.trees) {
				let e = this.map.getZoom(), t = this.garden.enabled && e >= this.garden.treesFromZoom;
				this.trees.visible = t;
				let n = this.garden.treesFromZoom;
				for (let t of this.trees.children) t.visible = rn(t.userData.lod, e, n, wn);
				this.treeMaterial.uniforms.uTime.value = xt(this.treeStill), this.treeMaterial.uniforms.uWind.value = +!this.treeStill;
			}
			Je(this.camera, r, this.origin), at(this.uniforms, this.camera), kt(this.map, this.origin, this.uniforms), this.updateInside(), G(this.renderer.getContext(), this.id, () => Xe(this.renderer, this.scene, this.camera, r, this.origin)), this.trees?.visible && !this.treeStill && $e(this.map);
		}
	}
};
export { En as VolumesLayer };
