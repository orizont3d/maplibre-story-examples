import { a as e } from "./series-cards-wmlLO6AD.js";
var t = (e, t) => 14 * Math.min(e, t) / 1080, n = (e, t) => e / 100 * {
	"16x9": 1,
	"4x5": .78,
	"1x1": .7,
	"9x16": .52
}[t], r = (e) => e !== "16x9", i = (e) => e === "9x16" || e === "4x5", a = {
	top: .35,
	bottom: .75
}, o = .09, s = .6, c = {
	title: .032,
	text: .026
}, l = (e, r, i) => Math.max(1.7 * n(r, i), t(e, r)), u = (e, t, r) => l(e, t, r) + 1.6 * n(t, r), d = (e) => e === "4x5";
function f(r, i, a, o, s = 4, c) {
	let u = n(i, a), f = Math.max(1.6 * u, t(r, i)), p = .8 * u, m = 1.45 * f, h = s * m + 2 * p - (m - f);
	return {
		y: d(a) && c !== void 0 ? c - h : e(a).top * i + (o ? l(r, i, a) + 2 * p + .6 * u : 0),
		size: f,
		pad: p,
		lh: m,
		h
	};
}
function p(t, r, i, a = {}) {
	let o = e(i).top * r, s = 1.2 * n(r, i);
	if (a.weather && !d(i)) {
		let e = f(t, r, i, !!a.timecode);
		return e.y + e.h + s;
	}
	return a.timecode ? o + u(t, r, i) + s : o;
}
var m = 1, h = (e) => {
	m = e && e > 0 ? e : 1;
}, g = {}, _ = (e) => {
	g = e ?? {};
}, v = {}, y = (e) => {
	v = e ?? {};
}, b = { "harta-turistica": {
	lineScaleTall: .85,
	sourceBottom: {
		"4x5": .035,
		"16x9": .03,
		"9x16": .15
	},
	sourceCenter: !0
} };
function x(e) {
	return {
		...b[e?.layout ?? ""] ?? {},
		...e ?? {}
	};
}
var S = !1, C = !1, w = .52, T = (e, t = !1, n = .52) => {
	S = !!e, C = !!e && t, w = n;
}, E = (e, t) => 16 * Math.min(e, t) / 1080;
function D(r, i, a, o = !1, s = 1) {
	let c = e(a, o), l = n(i, a), u = Math.max(1.35 * l * m, t(r, i), E(r, i)), d = u * 1.25, f = u + 1 * l + (Math.max(1, s) - 1) * d, p = (v[a] ?? c.left) * r, h = r - c.right * r, _ = i - (g[a] ?? c.bottom) * i;
	return {
		size: u,
		L: p,
		R: h,
		B: _,
		y: _ - f,
		h: f,
		above: _ - f - 2 * l,
		rows: Math.max(1, s),
		lh: d
	};
}
var O = .7, k = "maptheclouds.com", A = 1890 / 441, j = (e) => e >= 8;
function ee(e, r, i, a = !1, o = 1) {
	let s = D(e, r, i, a, o), c = n(r, i), l = 2.75 * c, u = Math.max(.9 * s.size, t(e, r)), d = l + .2 * c + u, f = Math.max(l * A, .66 * u * 16);
	return {
		x: s.R - f,
		y: s.B - d,
		w: f,
		h: d,
		markH: l,
		urlSize: u,
		gap: 2.4 * c
	};
}
function M(e, t, n) {
	let r = e.split("; "), i = [], a = "";
	return r.forEach((e, o) => {
		let s = o < r.length - 1 ? `${e};` : e, c = a ? `${a} ${s}` : s;
		a && n(c) > t ? (i.push(a), a = s) : a = c;
	}), a && i.push(a), i;
}
var N = /,\s*(?:ODbL|CC0|CC[ -]BY(?:[ -](?:SA|NC|ND))*(?:[ -]\d(?:\.\d)?)?|OGL|PDDL)\s*$/i, P = /^[A-Za-zĂÂÎȘȚăâîșț][A-Za-zĂÂÎȘȚăâîșț ]{0,30}:\s+/, F = [
	(e) => /AWS Terrain Tiles/.test(e) ? e : e.replace(/\s*\((?!c\))[^()]*\)/gi, "").trim(),
	(e) => e.replace(N, "").trim(),
	(e) => /^\s*(©|\(c\))/i.test(e) ? e : e.replace(P, "")
], I = /^(\p{Lu}\p{Ll}[\p{L} ]{0,29}):\s+(?=\S)(?!.*:\s)/u, te = {
	Source: "Sources",
	Sursa: "Surse"
}, L = !1, ne = (e) => {
	L = !!e;
};
function R(e, t, n, r, i = 2, a) {
	let o = t.split("; "), s = I.test(o[0]) && !/^Dat[ae]:/.test(o[0]), c = (s || L) && o.length > 1 ? te[e] ?? e : e, l = () => s ? o[0].replace(I, (e, t) => `${t[0].toLocaleLowerCase()}${t.slice(1)} `) : o[0], u = () => `${c}: ${[l(), ...o.slice(1)].join("; ")}`;
	if (M(u(), n, r).length <= i) return u();
	if (a) {
		let e = o.map((e, t) => ({
			i: t,
			to: a(e)
		})).filter((e) => !!e.to && e.to !== o[e.i]).sort((e, t) => r(o[t.i]) - r(t.to) - (r(o[e.i]) - r(e.to)) || e.i - t.i), t = /* @__PURE__ */ new Set();
		for (let { i: a, to: s } of e) if (o[a] = s, t.add(a), M(u(), n, r).length <= i) return u();
		let s = F[2];
		return o = o.map((e, n) => t.has(n) ? e : s(e) || e), u();
	}
	for (let e of F) if (o = o.map((t) => e(t) || t), M(u(), n, r).length <= i) break;
	return u();
}
function z(t, n, r, i) {
	let a = n / 1080, o = 18 * a, s = t * (1 - e(r).right) - o - 4 * a, c = i - o - 8 * a;
	return {
		cx: s,
		cy: c,
		r: o,
		x: s - o,
		y: c - o,
		w: 2 * o,
		h: 2 * o,
		gap: 8 * a
	};
}
function B(n, o, s, l = !1, u = 1, d) {
	let f = e(s, l), p = f.left * n, m = n - f.right * n, h = f.top * o, g = D(n, o, s, l, u).above;
	if (!r(s)) {
		let e = o / 1080;
		return {
			x: p,
			y: h,
			w: 460 * e,
			maxH: g - h,
			base: 16 * e,
			floor: Math.max(14 * e, t(n, o)),
			lh: 1.62,
			sheet: !1,
			bottom: g
		};
	}
	if (i(s)) {
		let e = Math.max(h, d ?? h);
		return {
			x: p,
			y: e,
			w: m - p,
			maxH: a.top * o - e,
			base: n * c.text,
			floor: t(n, o),
			lh: 1.4,
			sheet: !0,
			bottom: g,
			top: !0,
			titleK: c.title / c.text
		};
	}
	return {
		x: p,
		y: g,
		w: m - p,
		maxH: o * .5,
		base: n * .032,
		floor: Math.max(n * .018, t(n, o)),
		lh: 1.5,
		sheet: !0,
		bottom: g
	};
}
function V(e, t, n, r) {
	let i = [];
	for (let a of e.split("\n")) {
		let e = "";
		for (let o of a.split(/[ \t\r]+/).filter(Boolean)) {
			let a = e ? `${e} ${o}` : o;
			e && r(a, t) > n ? (i.push(e), e = o) : e = a;
		}
		i.push(e);
	}
	return i;
}
var H = .38, U = .28, W = .3, G = .16, K = {
	no: (e, t) => `500 ${e}px ${t.mono}`,
	title: (e, t) => `600 ${e}px ${t.ui}`,
	text: (e, t) => `400 ${e}px ${t.ui}`,
	sub: (e, t) => `600 ${e}px ${t.ui}`,
	use: (e, t) => `400 ${e}px ${t.ui}`,
	chartTitle: (e, t) => `600 ${e}px ${t.chartFace?.title ?? t.ui}`,
	chartNote: (e, t) => `${t.chartFace?.noteWeight ?? 500} ${e}px ${t.chartFace?.note ?? t.ui}`
};
function q(e, n, r, i, a, o, s, c = H) {
	let l = a * 1, u = a * .875, d = a * .5, f = a * .2, p = Math.max(a * .875, t(r, i), E(r, i)), m = a * (n.titleK ?? 1), h = n.w - 2 * l, g = Math.max(a * .8, t(r, i)), _ = {
		title: m * 1.3,
		text: a * n.lh,
		sub: a * 1.4,
		use: g * 1.35
	}, v = !!e.bare, y = e.title && !v ? V(e.title, K.title(m, o), h, s) : [], b = v ? [] : V(e.text, K.text(a, o), h, s), x = e.sub && !v ? V(e.sub, K.sub(a, o), h - f - a * .7, s) : [], S = e.use && !v ? V(e.use, K.use(g, o), h, s) : [], C = [
		v ? 0 : p * 1.3,
		y.length * _.title,
		b.length * _.text,
		x.length * _.sub,
		S.length * _.use
	].filter((e) => e > 0), w;
	if (e.chart) {
		let l = Math.max(a * .875, t(r, i)), f = Math.max(a * .75, t(r, i)), p = d * .6, m = e.chart.title ? V(e.chart.title, K.chartTitle(l, o), h, s) : [], g = e.chart.note ? V(e.chart.note, K.chartNote(f, o), h, s) : [], _ = e.chart.shows ? V(e.chart.shows, K.chartNote(f, o), h, s) : [], v = _.length ? p * .4 + _.length * f * 1.35 : 0, y = c * n.w, b = C.reduce((e, t) => e + t, 0) + d * C.length, x = m.length * l * 1.3 + v + p + y + (g.length ? p + g.length * f * 1.35 : 0);
		w = {
			title: m,
			note: g,
			..._.length ? {
				shows: _,
				showsH: v
			} : {},
			titlePx: l,
			notePx: f,
			boxH: y,
			share: c,
			y: u + b + m.length * l * 1.3 + v + p,
			gap: p,
			block: x + (C.length ? d : 0)
		}, C.push(x);
	}
	let T = 2 * u + C.reduce((e, t) => e + t, 0) + d * (C.length - 1);
	return {
		w: n.w,
		h: T,
		body: a,
		noPx: p,
		padX: l,
		padY: u,
		gap: d,
		bar: f,
		no: e.no,
		title: y,
		text: b,
		sub: x,
		...S.length ? {
			use: S,
			usePx: g
		} : {},
		titlePx: m,
		lh: _,
		overflow: !1,
		...w ? { chart: w } : {},
		...v ? { bare: v } : {},
		...e.lead ? { lead: e.lead } : {}
	};
}
function J(e, n, r, i, a, o, s = n.maxH - (e.lead ?? 0)) {
	let c = n.base, l = e.chart?.share ?? (n.top ? .3 : .38), u = q(e, n, r, i, c, a, o, l), d = (t) => {
		for (; u.h > s && c > t;) c = Math.max(t, c - .5), u = q(e, n, r, i, c, a, o, l);
	}, f = (t) => {
		for (; u.h > s && l > t + 1e-9;) l = Math.max(t, l - .01), u = q(e, n, r, i, c, a, o, l);
	};
	return d(n.floor), e.chart && n.top ? (f(G), d(t(r, i))) : e.chart && (f(.35), d(t(r, i)), f(U)), {
		...u,
		overflow: u.h > s + .01
	};
}
function Y(e, t) {
	return e.chart ? {
		x: t.x + e.padX,
		y: t.y + e.chart.y,
		w: t.w - 2 * e.padX,
		h: e.chart.boxH
	} : null;
}
var X = 1.5;
function re(e, t, n, r, a, c, l = !1, u = 1, d = {}, f = !1, m = 0) {
	let h = B(t, n, r, l, u, i(r) ? p(t, n, r, d) : void 0), g = f && !h.top ? {
		...h,
		base: h.base * X
	} : f && h.top && m > 0 ? {
		...h,
		base: h.base * m
	} : h, _ = Math.min(s * n, D(t, n, r, l, u).above - o * n), v = e.map((e) => J(e, e.boost ? {
		...h,
		base: h.base * e.boost
	} : g, t, n, a, c, e.freeH ? Infinity : g.top && e.chart?.share ? _ - g.y - (e.lead ?? 0) : void 0)), y = g.sheet ? Math.max(0, ...v.filter((e) => !e.bare || e.chart).map((e) => e.h)) : 0;
	return {
		area: g,
		fits: v,
		sheetH: y,
		room: ie(t, n, r, g, y, l, u, d)
	};
}
function ie(t, r, i, a, o, s = !1, c = 1, l = {}) {
	let u = e(i, s), p = D(t, r, i, s, c).above;
	return a.sheet ? a.top ? {
		left: u.left * t,
		bottom: p,
		sheet: !0,
		...l.weather && d(i) ? { right: f(t, r, i, !1, 4, p).y - 1.2 * n(r, i) } : {}
	} : {
		left: u.left * t,
		bottom: p - o - 1.6 * n(r, i),
		sheet: !0
	} : {
		left: a.x + a.w + 2.2 * n(r, i),
		bottom: p,
		sheet: !1
	};
}
function Z(t, n, r, i, a = 0) {
	let o = e(r).top * n, s = t.bottom;
	return t.top ? {
		x: t.x,
		y: t.y + a,
		w: t.w,
		h: i
	} : t.sheet ? {
		x: t.x,
		y: s - i,
		w: t.w,
		h: i
	} : {
		x: t.x,
		y: o + (s - o - i) / 2,
		w: t.w,
		h: i
	};
}
var ae = (e) => !(e > 0), Q = {
	min: .07,
	max: .085,
	top: .12,
	bottom: .2,
	lines: 3,
	lh: 1.05
}, $ = (e, t) => `700 ${e}px ${t}`;
function oe(t, n, r, i, o, s, c = 0) {
	if (i !== "9x16" || !t.trim()) return null;
	let l = e(i), u = l.left * n, d = n - l.right * n, f = d - u, p = Q.max * r, m = [], h = Math.max(Q.top * r, c), g = () => m.length <= Q.lines && m.every((e) => s(e, $(p, o)) <= f) && m.length * p * Q.lh <= a.top * r - h + 1e-6;
	for (; m = V(t, $(p, o), f, s), !(g() || p <= Q.min * r); p = Math.max(Q.min * r, p - .0025 * r));
	let _ = p * Q.lh, v = m.length * _, y = (h + r / 3) / 2, b = Math.max(h, y - v / 2), x = Math.max(...m.map((e) => s(e, $(p, o)))), S = (u + d) / 2;
	return {
		size: p,
		lines: m,
		lh: _,
		x: S - x / 2,
		y: b,
		w: x,
		h: v,
		cx: S,
		overflow: !g() || b + v > r * a.top
	};
}
export { D as A, T as C, S as D, h as E, f as F, V as I, l as M, n as N, w as O, ae as P, _ as S, ne as T, re as _, W as a, i as b, $ as c, B as d, K as f, z as g, x as h, H as i, M as j, C as k, ee as l, Y as m, A as n, c as o, Z as p, k as r, oe as s, O as t, j as u, R as v, y as w, t as x, r as y };
