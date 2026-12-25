import { a as e } from "./series-cards-DVKHJZNp.js";
import { n as t, t as n } from "./color-DryP4Bxa.js";
import { p as r } from "./scale-D5LnHFay.js";
import { a as i, o as a, t as o } from "./taste-palette-BuY5PxX-.js";
import { A as s, D as c, F as l, M as u, O as d, c as f, j as p, k as m, v as h, x as g } from "./clip-layout-DFXpm0B6.js";
import { C as _, E as v, T as y, c as b, d as x, g as S, h as C, n as w, u as T, w as E, x as D } from "./hex-trees-DxAgN3_N.js";
import { c as O, i as k, n as A, o as j, r as ee, t as M } from "./gap-colours-CGVQ71-u.js";
import { a as N, i as P, r as F } from "./tree-thumbs-BU9YiJwr.js";
import { n as I, t as L } from "./basil-CfQUaMLD.js";
var R = "civic-gust", z = (e) => e?.theme === R, B = (e) => e?.clip?.chartCard === "kit" || z(e), V = [
	"trees",
	"water",
	"waste",
	"other"
], H = {
	trees: {
		en: "Trees and forests",
		ro: "Copaci și păduri"
	},
	water: {
		en: "Lakes and riverbanks",
		ro: "Lacuri și maluri"
	},
	waste: {
		en: "Waste",
		ro: "Deșeuri"
	},
	other: {
		en: "Other",
		ro: "Altele"
	}
}, te = {
	en: "Other petitions (not environment)",
	ro: "Alte petiții (nu de mediu)"
};
function U(e) {
	let t = [];
	for (let n = 10 ** Math.floor(Math.log10(e)); n >= 10; n /= 10) for (let r of [
		5,
		2,
		1
	]) r * n < e && t.push(r * n);
	return t;
}
var W = {
	petitions: k,
	budget: j,
	"per-resident": O
}, G = (e) => {
	let t = e?.stepLegend;
	return t && typeof t == "object" ? t : null;
};
function ne(e, t, n, r, i) {
	let a = (e.modules ?? []).flatMap((e) => t(e)).filter((e) => e.color).slice(0, e.max ?? 8), o = i?.treeLook ?? w, s = (e.extra ?? []).flatMap((e) => e.treeModels ? x((e) => i?.stat?.(e), e.treeModels.statPrefix, n, o).map((e) => ({
		label: {
			en: e.label,
			ro: e.label
		},
		color: e.color,
		kind: e.kind,
		model: e.model
	})) : e.kind === "petition-subthemes" ? [...V.map((e) => ({
		label: H[e],
		color: E[e].fill,
		kind: "point"
	})), {
		label: te,
		color: D,
		kind: "point"
	}] : [e]);
	return [...a, ...s].map((e) => {
		let t = e.area ? W[e.area.scale] : void 0, a = (e) => new Intl.NumberFormat(n === "ro" ? "ro-RO" : "en-GB").format(e), s = /\{[\w.-]+\}/.test(e.label[n]) ? {
			...e,
			label: {
				...e.label,
				[n]: e.label[n].replace(/\{([\w.-]+)\}/g, (e, t) => {
					let n = i?.stat?.(t);
					return n === void 0 ? e : a(n);
				})
			}
		} : e, c = s.area?.maxFrom ? i?.stat?.(s.area.maxFrom) : void 0, l = s.area ? c ? [c, ...s.area.fractions?.length === 1 ? [] : U(c)] : s.area.values : [], u = s.area && t ? [...l].sort((e, t) => t - e).map((e) => ({
			r: t(e),
			value: e,
			text: a(e)
		})) : void 0, d = s.height?.maxFrom ? i?.stat?.(s.height.maxFrom) : void 0, f = s.height ? d ? [d, ...U(d)] : s.height.values : [], p = d && r ? C(S(d), r.zoom, r.lat, r.pitch) : null, m = d ? i?.prismPx?.(d) ?? null : null, h = m !== null && Number.isFinite(m) && m > 0 && (p === null || m > p / 4 && m < p * 4) ? m : null, g = s.height && (r || h !== null) ? [...f].sort((e, t) => t - e).map((e) => ({
			h: h !== null && d ? S(e) / S(d) * h : C(S(e), r.zoom, r.lat, r.pitch),
			value: e,
			color: v(e),
			text: a(e)
		})) : void 0, _ = s.trees ? i?.stat?.(s.trees.maxFrom) : void 0, y = _ && r ? C(T(_, _, o), r.zoom, r.lat, r.pitch) : null, x = _ ? i?.metresPx?.(T(_, _, o)) ?? null : null, E = x !== null && Number.isFinite(x) && x > 0 && (y === null || x > y / 4 && x < y * 4) ? x : null, D = _ && (r || E !== null) ? [_, ...U(_)].map((e) => ({
			h: E === null ? C(T(e, _, o), r.zoom, r.lat, r.pitch) : T(e, _, o) / T(_, _, o) * E,
			value: e,
			text: a(e)
		})) : void 0, O = g && h !== null || D && E !== null ? 1 : u && i?.mapScale ? i.mapScale : void 0, k = _ ? {
			value: _,
			text: `${a(_)} ${s.trees.unit[n]}`
		} : c ? {
			value: c,
			text: `${a(c)} ${s.area.unit[n]}`
		} : d ? {
			value: d,
			text: `${a(d)} ${s.height.unit[n]}`
		} : void 0, A = s.model ?? (s.trees ? b(s.trees.model ?? "generic", { generic: o.generic ?? w.generic }) : void 0);
		return {
			label: s.label[n],
			color: s.color ?? "",
			...A ? { model: A } : {},
			...s.kind ? { kind: s.kind } : {},
			...s.edge ? { edge: s.edge } : {},
			...u ? {
				circles: u,
				unit: s.area.unit[n]
			} : {},
			...g ? {
				prisms: g,
				unit: s.height.unit[n]
			} : {},
			...D ? {
				trees: D,
				unit: s.trees.unit[n]
			} : {},
			...O === void 0 ? {} : { scale: O },
			...k ? { max: k } : {}
		};
	});
}
function K(e, t, n) {
	let r = 2 * (Math.max(0, ...e.map((e) => e.r)) * t), i = [];
	for (let a of [...e].sort((e, t) => t.value - e.value)) {
		let e = r - 2 * a.r * t;
		i.every((t) => Math.abs(t.top - e) >= n) && i.push({
			r: a.r * t,
			value: a.value,
			top: e,
			unit: i.length === 0
		});
	}
	return {
		kept: i,
		height: Math.max(r, i.length ? Math.max(...i.map((e) => e.top)) + n * .5 : 0)
	};
}
function re(e, t, n) {
	let r = Math.max(0, ...e.map((e) => e.h)) * t, i = [];
	for (let a of [...e].sort((e, t) => t.value - e.value)) {
		let e = r - a.h * t;
		i.every((t) => Math.abs(t.top - e) >= n) && i.push({
			h: a.h * t,
			value: a.value,
			top: e,
			unit: i.length === 0
		});
	}
	return {
		kept: i,
		height: r
	};
}
function ie(e, t, n = "v") {
	return e[0] === t[0] || e[1] === t[1] ? [e, t] : n === "v" ? [
		e,
		[e[0], t[1]],
		t
	] : [
		e,
		[t[0], e[1]],
		t
	];
}
function ae(e, t, n, r = "v") {
	let i = ie(t, n, r);
	e.beginPath(), e.moveTo(i[0][0], i[0][1]);
	for (let t of i.slice(1)) e.lineTo(t[0], t[1]);
	e.stroke();
}
function oe(e) {
	let t = e.filter((e) => e.kind === "fill");
	return t.length === _.length && t.every((e, t) => e.color.toLowerCase() === _[t].toLowerCase()) ? t : [];
}
var se = (e) => oe(e).length > 0, ce = () => y.map((e, t) => t === y.length - 1 ? `${e}+` : `${e}`);
function le(e, t, n, r, i, a) {
	let { size: o, row: s, pad: c, small: l, maxW: u } = n, d = oe(t), f = t.filter((e) => !d.includes(e) && e.kind !== "text" && e.kind !== "trees" && (e.label || e.color)), p = t.filter((e) => e.kind === "text"), m = o * .4, h = o * 1.1, g = (e) => i(e) + m + r(e.label, "item"), _ = [0, 1].map((e) => Math.max(0, ...f.filter((t, n) => n % 2 === e).map(g))), v = Math.max(o * 2.4, ...ce().map((e) => r(e, "item") + o * .8)), y = Math.max(r(e, "title"), v * d.length, _[0] + (_[1] ? h + _[1] : 0));
	y = Math.min(y, u - 2 * c);
	for (let e of p) y = Math.max(y, Math.min((n.noteW ?? u) - 2 * c, r(e.label, "note")));
	let b = c + s, x = b, S = s * .9;
	b += s;
	let C = [];
	for (let e = 0; e < f.length; e += 2) {
		let t = f.slice(e, e + 2), n = Math.max(s, ...t.map(a));
		t.forEach((e, t) => C.push({
			item: e,
			x: c + (t ? _[0] + h : 0),
			y: b,
			h: n,
			symW: i(e)
		})), b += n;
	}
	let w = [], T = 2 + Math.ceil(f.length / 2);
	for (let e of p) {
		let t = [], n = "";
		for (let i of e.label.split(" ")) {
			let e = n ? `${n} ${i}` : i;
			n && r(e, "note") > y ? (t.push(n), n = i) : n = e;
		}
		n && t.push(n), w.push({
			y: b + l * .15,
			lines: t
		}), b += t.length * l * 1.3 + l * .15, T += t.length;
	}
	return {
		w: y + 2 * c,
		h: b + c,
		lines: T,
		rampY: x,
		rampH: S,
		segW: v,
		cells: C,
		notes: w
	};
}
var ue = (e) => {
	let t = [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16) / 255);
	return .2126 * t[0] + .7152 * t[1] + .0722 * t[2];
};
function de(t, n, r) {
	let i = Z(t, n, r), a = e(r);
	return {
		size: i.size,
		row: i.row,
		pad: i.pad,
		small: Math.max(i.size, n / 1080 * 18),
		treePx: n / 1080 * 30,
		maxW: Math.min(t * (1 - a.left - a.right), 44 * i.size),
		noteW: t * (1 - a.left - a.right),
		x: i.x,
		y: i.y
	};
}
function fe(e, t, n, r, i, a, o, s) {
	if (s <= 0) return null;
	let c = de(t, n, r), { size: l, small: u, treePx: d } = c;
	e.save();
	let f = {
		title: `600 ${l}px ${o.ui}`,
		item: `500 ${l}px ${o.ui}`,
		note: `500 ${u}px ${o.ui}`
	}, p = le(i, a, c, (t, n) => (e.font = f[n], e.measureText(t).width), (e) => {
		let t = e.kind === "tree" ? N(e.model) : void 0;
		return t ? F(t) * d : l * .95;
	}, (e) => e.kind === "tree" && N(e.model) ? d + l * .12 : c.row), m = c.x, h = c.y, g = m + c.pad;
	$e({
		x: m,
		y: h,
		w: p.w,
		h: p.h
	}), e.globalAlpha = .9 * s, e.fillStyle = o.panel, e.fillRect(m, h, p.w, p.h), e.globalAlpha = s, e.textAlign = "left", e.textBaseline = "top", e.fillStyle = o.text, e.font = f.title, e.fillText(i, g, h + c.pad, p.w - 2 * c.pad);
	let _ = oe(a), v = ce();
	e.font = f.item, e.textAlign = "center", e.textBaseline = "middle", e.lineWidth = Math.max(1, l * .06), _.forEach((t, n) => {
		let r = g + n * p.segW, i = h + p.rampY;
		e.fillStyle = t.color, e.fillRect(r, i, p.segW, p.rampH), e.fillStyle = ue(t.color) < .35 ? "#ffffff" : "#111111", e.fillText(v[n], r + p.segW / 2, i + p.rampH / 2);
	}), e.strokeStyle = o.text, e.strokeRect(g, h + p.rampY, p.segW * _.length, p.rampH), e.textAlign = "left";
	for (let t of p.cells) {
		let n = t.item, r = m + t.x, i = h + t.y + t.h / 2, a = l * .9, s = n.kind === "tree" ? N(n.model) : void 0;
		if (s) {
			let n = P(s, r + t.symW / 2, h + t.y + t.h - l * .06, d);
			e.drawImage(s.img, n.x, n.y, n.w, n.h);
		} else n.kind === "tree" ? (e.fillStyle = "#5c4a3a", e.fillRect(r + a / 2 - a * .05, i, a * .1, a * .45), e.fillStyle = n.color || "#4f6b4a", e.beginPath(), e.arc(r + a / 2, i - a * .1, a * .34, 0, Math.PI * 2), e.fill(), e.strokeStyle = o.text, e.stroke()) : n.kind === "dashed" || n.kind === "line" ? (e.strokeStyle = n.color, e.lineWidth = Math.max(2, l * .15), n.kind === "dashed" && e.setLineDash([l * .3, l * .2]), e.beginPath(), e.moveTo(r, i), e.lineTo(r + a, i), e.stroke(), e.setLineDash([])) : n.kind === "point" ? (e.fillStyle = n.color, e.beginPath(), e.arc(r + a / 2, i, a * .42, 0, Math.PI * 2), e.fill()) : n.color && (e.fillStyle = n.color, e.fillRect(r, i - a / 2, a, a), e.strokeStyle = o.text, e.lineWidth = Math.max(1, l * .06), e.strokeRect(r, i - a / 2, a, a));
		e.fillStyle = o.text, e.font = f.item, e.textBaseline = "middle", e.fillText(n.label, r + t.symW + l * .4, i);
	}
	e.font = f.note, e.textBaseline = "top", e.fillStyle = o.text;
	for (let t of p.notes) t.lines.forEach((n, r) => e.fillText(n, g, h + t.y + r * u * 1.3));
	return e.restore(), p;
}
var pe = "'Fraunces', Georgia, 'Times New Roman', serif", q = "'EB Garamond', Georgia, 'Times New Roman', serif", me = "'Cormorant Garamond', 'Fraunces', Georgia, serif", he = "#FBF6EA", ge = "#D9CDB6", J = "#6B635A";
function _e(e, t) {
	return z(t) ? {
		...e,
		display: pe,
		ornament: { ink: a }
	} : e;
}
function ve(e, t, n) {
	return z(t) ? {
		...e,
		[n]: pe
	} : e;
}
async function ye(e) {
	if (z(e) && typeof document < "u" && document.fonts?.load) try {
		await Promise.all([
			document.fonts.load("600 24px Fraunces", "Aa0"),
			document.fonts.load("600 24px Fraunces", "ĂÂÎȘȚăâîșț·"),
			document.fonts.load("600 24px 'Cormorant Garamond'", "ZONA"),
			document.fonts.load("600 24px 'Cormorant Garamond'", "ĂÂÎȘȚ"),
			document.fonts.load("500 24px 'EB Garamond'", "Aa0őűăâîșț"),
			document.fonts.load("italic 500 24px 'EB Garamond'", "Aa0őűăâîșț")
		]);
	} catch {}
}
var be = null;
function xe(e, t, n, r, i = a, o = 1) {
	if (o <= 0 || r <= 0 || typeof Path2D > "u") return;
	be ??= new Path2D(L);
	let s = r / 24;
	e.save(), e.globalAlpha *= Math.min(1, o), e.translate(t, n), e.scale(s, s), e.strokeStyle = i, e.lineWidth = I, e.lineCap = "round", e.lineJoin = "round", e.stroke(be), e.restore();
}
var Se = (e, t) => 56 * Math.min(e, t) / 1080, Ce = (e, t, n, r) => {
	let i = [], a = "";
	for (let o of e.split(" ")) {
		let e = a ? `${a} ${o}` : o;
		a && r(e, t) > n ? (i.push(a), a = o) : a = e;
	}
	return a && i.push(a), i;
}, Y = (e, t) => {
	e.letterSpacing = `${t.toFixed(2)}px`;
};
function we(e, t, n, r, i, o, s = 0) {
	let c = (t, n, r, i, a) => {
		e.beginPath(), a > 0 && typeof e.roundRect == "function" ? e.roundRect(t, n, r, i, a) : e.rect(t, n, r, i);
	};
	e.fillStyle = he, c(t, n, r, i, s), e.fill(), e.strokeStyle = a, e.lineWidth = o, c(t + o / 2, n + o / 2, r - o, i - o, Math.max(0, s - o / 2)), e.stroke();
	let l = o * 4, u = Math.max(.5, o / 2);
	e.strokeStyle = ge, e.lineWidth = u, c(t + l, n + l, r - 2 * l, i - 2 * l, Math.max(0, s - l)), e.stroke();
}
function Te(e, t, n, r, i, s, c = o) {
	let l = r.toUpperCase();
	e.save(), e.textBaseline = "middle", e.textAlign = "center", e.font = `600 ${i}px ${me}`;
	let u = i * .14;
	Y(e, u);
	let d = e.measureText(l).width;
	d > s - i && (u = 0, Y(e, 0), d = e.measureText(l).width);
	let f = i * .5, p = Math.max(0, Math.min(i * 1.6, (s - d - 2 * f) / 2 - f)), m = d / 2 + f + p + f * .6;
	e.fillStyle = he, e.fillRect(t - m, n - i * .8, 2 * m, i * 1.6), e.strokeStyle = a, e.lineWidth = Math.max(1, i / 18), e.lineCap = "butt", p > 2 && (e.beginPath(), e.moveTo(t - d / 2 - f - p, n), e.lineTo(t - d / 2 - f, n), e.moveTo(t + d / 2 + f, n), e.lineTo(t + d / 2 + f + p, n), e.stroke()), e.fillStyle = c, e.fillText(l, t + u / 2, n + i * .04, Math.max(1, s)), Y(e, 0), e.restore();
}
function Ee(e, t, n, r) {
	e.save(), e.fillStyle = he, e.fillRect(t - r * .75, n - r * .55, r * 1.5, r * 1.1), e.restore(), xe(e, t - r / 2, n - r / 2, r, a);
}
function De(e, t, n, r, i, a, o) {
	let s = Math.max(1, n / 28), c = n * .35, l = n * .9, u = t.x - c, d = t.y - l, f = t.w + 2 * c, p = t.h + l;
	e.save(), e.globalAlpha = Math.min(1, i), we(e, u, d, f, p, s), a(-n * .3);
	let m = Math.max(o, n * .62);
	return r ? (Te(e, u + f / 2, d + s / 2, r, m, f - 2 * n), Ee(e, u + f / 2, d + p - s / 2, n * .8)) : Ee(e, u + f / 2, d + s / 2, n * .8), e.restore(), {
		x: u,
		y: d,
		w: f,
		h: p
	};
}
var Oe = (e) => e.every((e) => !e.kind || e.kind === "text" || e.kind === "point" || e.kind === "poly" || e.kind === "hex"), ke = a;
function Ae(e, t, n, r, i, s, c, l, u, d, f = 1) {
	let p = d ? Math.min(1, d.alpha) : 0, m = !!u || i.some((e) => e.kind !== "text") || !!d && i.some((e) => e.kind === "text");
	if (Math.max(s, p) <= 0 || !m && !d) return null;
	m || (s = 0);
	let { size: h, row: g } = t, _ = Math.max(h, c / 1080 * 18), v = t.pad * 1.7, y = t.pad * 1.25, b = Math.max(1, h / 28), x = `500 ${h * 1.05}px ${q}`, S = `italic 500 ${_}px ${q}`, C = h * 1.1, w = (t, n) => {
		e.save(), e.font = n;
		let r = e.measureText(t).width;
		return e.restore(), r;
	}, T = (e) => {
		let t = e.label.lastIndexOf(": ");
		return t > 0 ? {
			name: e.label.slice(0, t),
			word: e.label.slice(t + 2)
		} : {
			name: e.label,
			word: ""
		};
	}, E = h * .9, D = E + h * .5, O = i.filter((e) => e.kind !== "text"), k = 0;
	for (let e of O) {
		let { name: t, word: n } = T(e);
		k = Math.max(k, D + w(t, x) + (n ? h * 2.2 + w(n, S.replace(`${_}px`, `${h}px`)) : 0));
	}
	e.save(), e.font = `600 ${C}px ${me}`, Y(e, C * .14), k = Math.max(k, e.measureText(r.toUpperCase()).width + 2 * C), Y(e, 0), e.restore();
	for (let e of d?.rows ?? []) k = Math.max(k, D + w(e.label, x));
	let A = i.some((e) => e.kind === "text"), j = d && !u && !O.length && i.some((e) => e.kind === "text") ? Math.min(t.w, Math.max(k, h * 13) + 2 * v) : A || u ? t.w : d && !m ? k + 2 * v : Math.min(t.w, k + 2 * v), ee = (e) => {
		let t = [], n = "";
		for (let r of e.split(" ")) {
			let e = n ? `${n} ${r}` : r;
			n && w(e, S) > j - 2 * v ? (t.push(n), n = r) : n = e;
		}
		return n && t.push(n), t;
	}, M = /* @__PURE__ */ new Map();
	for (let e of i) e.kind === "text" && M.set(e, ee(e.label));
	let N = (e) => (M.get(e)?.length ?? 0) * _ * 1.32 + _ * .35, P = u ? ee(u.sub) : [], F = h * 1.2 + h * .62 + h * .28, I = u ? P.length * _ * 1.32 + _ * .4 + u.bars.length * F + h * .3 : 0, L = Math.max(1, Math.min(f, O.length || 1)), R = r ? C * 1.9 : 0, z = m ? R + I + i.reduce((e, t) => e + (t.kind === "text" ? N(t) : 0), 0) + (u ? 0 : Math.ceil(O.length / L) * g) : 0, B = h * 1.4, V = d ? d.rows.length * B + (m ? h * .9 : 0) : 0, H = 2 * y + V + z, te = Math.min(h * 2.2, H / 2.5), U = n(j, H), W = U.x + v, G = U.x + j - v;
	if (e.save(), e.globalAlpha = Math.min(1, Math.max(s, p)), we(e, U.x, U.y, j, H, b, te), e.textBaseline = "top", e.textAlign = "left", d) {
		if (e.save(), e.globalAlpha = p, e.textBaseline = "middle", d.rows.forEach((t, n) => {
			let r = U.y + y + n * B + B * .45;
			e.fillStyle = t.color, e.strokeStyle = t.ring ?? ke, e.lineWidth = Math.max(1.5, h * .07), e.beginPath(), e.arc(W + E / 2, r, E * .46, 0, Math.PI * 2), e.fill(), e.stroke(), e.font = x, e.fillStyle = a, e.fillText(!m || w(t.label, x) <= G - W - D ? t.label : t.alt, W + D, r + h * .04);
		}), m) {
			let t = U.y + y + d.rows.length * B + h * .3;
			e.strokeStyle = ge, e.lineWidth = Math.max(1, b), e.beginPath(), e.moveTo(W, t), e.lineTo(G, t), e.stroke();
		}
		e.restore(), e.textBaseline = "top";
	}
	if (!m) return e.restore(), {
		x: U.x,
		y: U.y,
		w: j,
		h: H
	};
	e.globalAlpha = Math.min(1, s);
	let ne = U.y + y + V;
	if (r) {
		let t = ne + C * .55;
		e.textBaseline = "middle", e.textAlign = "center", e.font = `600 ${C}px ${me}`, Y(e, C * .14);
		let n = r.toUpperCase(), i = e.measureText(n).width, s = C * .5, c = Math.max(0, Math.min(C * 1.4, (G - W - i) / 2 - s));
		e.fillStyle = o, e.fillText(n, U.x + j / 2 + C * .07, t, G - W), Y(e, 0), e.strokeStyle = a, e.lineWidth = Math.max(1, b), c > 2 && (e.beginPath(), e.moveTo(U.x + j / 2 - i / 2 - s - c, t), e.lineTo(U.x + j / 2 - i / 2 - s, t), e.moveTo(U.x + j / 2 + i / 2 + s, t), e.lineTo(U.x + j / 2 + i / 2 + s + c, t), e.stroke()), e.textBaseline = "top", e.textAlign = "left";
	}
	let K = ne + R;
	if (u) {
		e.font = S, e.fillStyle = J, P.forEach((t, n) => e.fillText(t, W, K + n * _ * 1.32)), K += P.length * _ * 1.32 + _ * .4;
		let t = [...u.bars].sort((e, t) => t.share - e.share), n = Math.max(...t.map((e) => e.share)), r = G - W, i = U.x + j / 2, o = e.globalAlpha, s = [...t].reverse();
		s.forEach((t, l) => {
			let d = s.length - 1 - l;
			e.globalAlpha = o * Math.min(1, Math.max(0, (u.landed - d * .12) / (1 - .12 * (s.length - 1)))), e.textAlign = "center", e.textBaseline = "top", e.font = x;
			let f = e.measureText(t.label).width, p = f > r ? Math.max(c / 1080 * 14, h * r / f) : h;
			e.font = `500 ${p * 1.05}px ${q}`, e.fillStyle = a, e.fillText(t.label, i, K + l * F + (h - p) * .5, r);
			let m = Math.max(h * .4, r * (t.share / n)), g = K + l * F + h * 1.2;
			e.fillStyle = t.color, e.fillRect(i - m / 2, g, m, h * .62), e.strokeStyle = t.ring ?? ke, e.lineWidth = Math.max(1.5, h * .07), e.strokeRect(i - m / 2, g, m, h * .62);
		}), e.globalAlpha = o, e.textAlign = "left", K += u.bars.length * F + h * .3;
	}
	for (let t of i) t.kind === "text" && (e.font = S, e.fillStyle = J, M.get(t).forEach((t, n) => e.fillText(t, W, K + n * _ * 1.32)), K += N(t));
	let re = Math.ceil(O.length / L), ie = (G - W) / L;
	return u || O.forEach((t, n) => {
		let r = Math.floor(n / re), i = n % re, o = W + r * ie, s = o + ie - (r < L - 1 ? h * .5 : 0), c = K + i * g + g * .4, { name: u, word: d } = T(t), f = t.ring ?? ke;
		if (!l?.(t, o, c - E / 2, E)) {
			if (e.fillStyle = t.color, e.strokeStyle = f, e.lineWidth = Math.max(1.5, h * .07), d) e.beginPath(), e.arc(o + E / 2, c, E * .46, 0, Math.PI * 2), e.fill(), e.stroke();
			else {
				let t = o, n = c - E / 2;
				e.beginPath(), e.moveTo(t, n + E), e.quadraticCurveTo(t, n, t + E, n), e.quadraticCurveTo(t + E, n + E, t, n + E), e.closePath(), e.fill(), e.stroke();
			}
		}
		if (e.font = x, e.fillStyle = a, e.textBaseline = "middle", e.fillText(u, o + D, c + h * .04), d) {
			e.font = `italic 500 ${h}px ${q}`;
			let t = e.measureText(d).width, n = o + D + w(u, x) + h * .4, r = s - t;
			e.fillStyle = J, e.textAlign = "right", e.fillText(d, s, c + h * .04), e.textAlign = "left", e.fillStyle = J;
			let i = Math.max(4, h * .3), a = Math.max(.9, h * .045);
			for (let t = n + i / 2; t < r - h * .4; t += i) e.beginPath(), e.arc(t, c + h * .32, a, 0, Math.PI * 2), e.fill();
		}
		e.textBaseline = "top";
	}), e.restore(), {
		x: U.x,
		y: U.y,
		w: j,
		h: H
	};
}
var je = [
	"restaurant",
	"cafe",
	"bakery",
	"fast_food",
	"other"
], Me = {
	en: [
		"Restaurants",
		"Cafes",
		"Bakeries",
		"Fast food",
		"Other"
	],
	ro: [
		"Restaurante",
		"Cafenele",
		"Brutării",
		"Fast-food",
		"Altele"
	]
};
function Ne(e) {
	let t = e?.["dish-places"]?.stats, n = je.map((e) => t?.[`kind_${e}_pct`]);
	return n.every((e) => typeof e == "number" && Number.isFinite(e) && e > 0) ? n : null;
}
var Pe = (e, t) => `${new Intl.NumberFormat(t === "ro" ? "ro-RO" : "en-US", {
	minimumFractionDigits: 1,
	maximumFractionDigits: 1
}).format(e)}${t === "ro" ? " %" : "%"}`;
function Fe(e, t, n, r, i) {
	let a = Ne(t);
	return !a || e.length !== je.length || !e.every((e) => e.label.includes(": ")) ? null : {
		sub: r,
		landed: i,
		bars: e.map((e, t) => ({
			share: a[t],
			color: e.color,
			ring: e.ring,
			label: `${Me[n][t]} · ${e.label.slice(e.label.lastIndexOf(": ") + 2)} · ${Pe(a[t], n)}`
		}))
	};
}
var Ie = (e) => `italic 500 ${e * 1.05}px ${q}`;
function Le(e, t, n, r, i, o) {
	o <= 0 || (e.save(), e.globalAlpha = Math.min(1, o), e.strokeStyle = a, e.lineWidth = Math.max(1, i / 20), e.beginPath(), e.moveTo(t, n), e.lineTo(t + r, n), e.stroke(), e.strokeStyle = ge, e.lineWidth = Math.max(.5, i / 40), e.beginPath(), e.moveTo(t, n + Math.max(2, i / 8)), e.lineTo(t + r, n + Math.max(2, i / 8)), e.stroke(), e.restore());
}
function Re(e) {
	if (e.kind === "ordered" && e.x.length > 8) return {
		...e,
		x: e.x.slice(0, 8),
		values: e.values.slice(0, 8)
	};
	if (e.kind !== "categories") return e;
	let t = e.lit?.length ? e.lit : [e.x[e.current ?? 0]], { barColors: n, barStroke: r, ink: s, ...c } = e;
	return {
		...c,
		lit: t,
		barColors: e.x.map((e) => t.includes(e) ? o : i),
		barStroke: a
	};
}
var ze = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, Be = .35, Ve = .45, He = (e, t) => e.rows[t].at ?? (t === 0 ? .3 : .3 + 3.2 * t);
function Ue(e, t, n, r = !0) {
	if (!e?.rows?.length) return null;
	let i = He(e, 0), a = e.fadeIn === !1 || !r ? 1 : ze((t - i) / Be), o = e.fadeOut === !1 || !r ? 1 : ze((n - t) / Be), s = Math.min(a, o);
	return s <= 0 ? null : {
		card: e,
		alpha: s,
		rows: e.rows.map((n, i) => i === 0 || !r ? 1 : ze((t - He(e, i)) / Ve))
	};
}
function We(t, n, r, i, a, o, s, c, l) {
	let u = e(r), d = Math.min(t, n) / 1080, f = g(t, n), p = Math.max(f, 30 * d * 1), m = Math.max(f, 21 * d * 1), h = Math.max(f, 19 * d * 1), _ = .8 * p, v = Math.max(1, d), y = p * 1.5, b = Math.round(l ? l.w : r === "16x9" ? .24 * t : .74 * t), x = b - 2 * _, S = l ? l.x : r === "16x9" ? t * (1 - u.right) - b : (t - b) / 2, C = s ?? u.top * n, w = `600 ${p}px ${pe}`, T = `italic 500 ${h}px ${q}`, E = Math.max(...i.rows.map((e) => o(e.year, w))), D = o(" · ", w), O = C + _, k = [];
	i.rows.forEach((e, t) => {
		t > 0 && (O += y);
		let n = {
			year: e.year,
			name: e.name
		}, r = e.label[a], i = Ce(e.items[a].join(", "), T, x, o), s = O, c = s + p * 1.3, l = c + m * 1.4, u = p * 1.3 + m * 1.4 + i.length * h * 1.35;
		k.push({
			y: O,
			h: u,
			headY: s,
			labelY: c,
			itemsY: l,
			items: i,
			head: n,
			label: r
		}), O += u;
	});
	let A = O + _ - C, j = c ?? i.rows.map(() => 1);
	return {
		rect: {
			x: S,
			y: C,
			w: b,
			h: 2 * _ + k.reduce((e, t, n) => e + (n === 0 ? t.h : (t.h + y) * Math.min(1, Math.max(0, j[n] ?? 1))), 0)
		},
		size: p,
		small: m,
		fine: h,
		pad: _,
		rule: v,
		gap: y,
		rows: k,
		yearX: S + _,
		nameX: S + _ + E + D,
		fullH: A
	};
}
function Ge(e, t, n, r, i, s, c, l, u, d) {
	let f = l * i.alpha;
	if (f <= .002) return null;
	let p = We(t, n, r, i.card, s, (t, n) => (e.font = n, e.measureText(t).width), u, i.rows, d);
	e.save(), e.globalAlpha *= Math.min(1, f), we(e, p.rect.x, p.rect.y, p.rect.w, p.rect.h, p.rule), e.textAlign = "left", e.textBaseline = "top";
	let m = e.globalAlpha;
	return p.rows.forEach((t, n) => {
		if (e.globalAlpha = m * (n === 0 ? 1 : i.rows[n]), n > 0 && i.rows[n] > .002) {
			let r = p.yearX + p.size * .9, i = t.headY - p.gap * .22, o = p.rows[n - 1].y + p.rows[n - 1].h + p.gap * .22;
			e.strokeStyle = a, e.lineWidth = Math.max(1.2, p.size / 20), e.lineCap = "round", e.lineJoin = "round", e.beginPath(), e.moveTo(r, o), e.lineTo(r, i), e.moveTo(r - p.size * .2, i - p.size * .25), e.lineTo(r, i), e.lineTo(r + p.size * .2, i - p.size * .25), e.stroke();
		}
		let r = p.rect.y + p.rect.h - p.pad * .5, s = (e, t) => e + t <= r;
		e.font = `600 ${p.size}px ${pe}`, s(t.headY, p.size) && (e.fillStyle = o, e.fillText(t.head.year, p.yearX, t.headY), e.fillStyle = J, e.fillText(" · ", p.nameX - e.measureText(" · ").width, t.headY), e.fillStyle = a, e.fillText(t.head.name, p.nameX, t.headY)), e.font = `500 ${p.small}px ${q}`, e.fillStyle = a, s(t.labelY, p.small) && e.fillText(t.label, p.yearX, t.labelY), e.font = `italic 500 ${p.fine}px ${q}`, e.fillStyle = a, t.items.forEach((n, r) => {
			let i = t.itemsY + r * p.fine * 1.35;
			s(i, p.fine) && e.fillText(n, p.yearX, i);
		});
	}), e.restore(), { ...p.rect };
}
function Ke(e, t, n, r) {
	let i = Ne(t);
	return !i || e.length !== je.length || !e.every((e) => e.label.includes(": ")) ? null : {
		alpha: r,
		rows: e.map((e, t) => ({
			share: i[t],
			color: e.color,
			ring: e.ring,
			label: `${Me[n][t]} ${Pe(i[t], n)}`,
			alt: `${Me[n][t]} ${Pe(Math.round(i[t]), n).replace(".0", "").replace(",0", "")}`
		})).sort((e, t) => t.share - e.share).map(({ label: e, alt: t, color: n, ring: r }) => ({
			label: e,
			alt: t,
			color: n,
			ring: r
		}))
	};
}
var qe = {
	en: {
		title: "Model against census, per 1 km cell",
		under: "model under census",
		over: "model over census",
		ticks: [
			"-80% or less",
			"0",
			"+80% or more"
		],
		none: "under 100 people at the census"
	},
	ro: {
		title: "Modelul față de recensământ, pe celule de 1 km",
		under: "model sub recensământ",
		over: "model peste recensământ",
		ticks: [
			"-80% sau mai puțin",
			"0",
			"+80% sau mai mult"
		],
		none: "sub 100 de locuitori la recensământ"
	}
}, Je = 0, Ye = 1, Xe = [];
function X(e) {
	Xe.push(e);
}
function Ze() {
	let e = Xe;
	return Xe = [], e;
}
var Qe = null;
function $e(e) {
	Qe = e;
}
var et = () => Qe;
function tt(e) {
	Ye = e && e > 0 ? e : 1;
}
function nt(e) {
	Je = Number.isFinite(e) && e > 0 ? e : 0;
}
var rt = () => Je;
function Z(t, n, r) {
	let i = r === "4x5" ? .78 : r === "1x1" ? .7 : r === "9x16" ? .52 : 1, a = n / 100 * i, o = e(r), s = Math.max(1.5 * a, 14) * Ye, c = .9 * a * Ye, l = s * 1.45, u = Math.min(t * (1 - o.left - o.right), 34 * s), d = 2 * c + l + s * 1.1 + 2 * l + l;
	return {
		x: o.left * t,
		y: Math.max(o.top * n, Je),
		w: u,
		h: d,
		size: s,
		pad: c,
		row: l,
		u: a
	};
}
function it(e, t, n, r, i, a, o, s = "#f3ead6") {
	if (o <= 0) return;
	let c = qe[i], l = Z(t, n, r), { size: u, pad: d, row: f } = l, p = l.x + d, m = l.x + l.w - d;
	e.save(), e.globalAlpha = .9 * o, e.fillStyle = a.panel, e.fillRect(l.x, l.y, l.w, l.h), e.globalAlpha = o, e.textBaseline = "top";
	let h = l.y + d;
	e.fillStyle = a.text, e.font = `600 ${u}px ${a.ui}`, e.textAlign = "left", e.fillText(c.title, p, h, m - p), h += f;
	let g = u * .9, _ = e.createLinearGradient(p, 0, m, 0);
	_.addColorStop(0, ee), _.addColorStop(.5, s), _.addColorStop(1, A), e.fillStyle = _, e.fillRect(p, h, m - p, g), e.strokeStyle = a.text, e.lineWidth = Math.max(1, u * .06), e.strokeRect(p, h, m - p, g), h += u * 1.1, e.font = `500 ${u * .9}px ${a.mono}`, e.fillStyle = a.text, e.textAlign = "left", e.fillText(c.ticks[0], p, h), e.textAlign = "center", e.fillText(c.ticks[1], (p + m) / 2, h), e.textAlign = "right", e.fillText(c.ticks[2], m, h), h += f, e.font = `500 ${u}px ${a.ui}`, e.textAlign = "left", e.fillText(c.under, p, h), e.textAlign = "right", e.fillText(c.over, m, h), h += f, e.textAlign = "left", e.fillStyle = M, e.fillRect(p, h + u * .1, u * .9, u * .9), e.strokeRect(p, h + u * .1, u * .9, u * .9), e.fillStyle = a.text, e.fillText(c.none, p + u * 1.4, h, m - p - u * 1.4), e.restore();
}
var at = {
	en: {
		title: "People per 1 km cell (census 2021, model 2025)",
		none: "under 100 people: not filled"
	},
	ro: {
		title: "Oameni pe celulă de 1 km (recensământ 2021, model 2025)",
		none: "sub 100 de oameni: necolorat"
	}
};
function ot(e, t, n, r, i, a, o, s) {
	if (o <= 0) return;
	let c = at[i], l = Z(t, n, r), { size: u, pad: d, row: f } = l, p = l.x + d, m = l.x + l.w - d, h = i === "ro" ? "ro-RO" : "en-US", g = 2 * d + f + u * 1.1 + 2 * f;
	e.save(), e.globalAlpha = .9 * o, e.fillStyle = a.panel, e.fillRect(l.x, l.y, l.w, g), e.globalAlpha = o, e.textBaseline = "top";
	let _ = l.y + d;
	e.fillStyle = a.text, e.font = `600 ${u}px ${a.ui}`, e.textAlign = "left", e.fillText(c.title, p, _, m - p), _ += f;
	let v = s.length, y = (m - p) / v, b = u * .9;
	s.forEach(([, t], n) => {
		e.fillStyle = t, e.fillRect(p + n * y, _, y, b);
	}), e.strokeStyle = a.text, e.lineWidth = Math.max(1, u * .06), e.strokeRect(p, _, m - p, b), _ += u * 1.1, e.font = `500 ${u * .9}px ${a.mono}`, e.fillStyle = a.text, e.textAlign = "center", s.forEach(([t], n) => e.fillText(`${t.toLocaleString(h)}${n === v - 1 ? "+" : ""}`, p + (n + .5) * y, _)), _ += f, e.textAlign = "left", e.font = `500 ${u}px ${a.ui}`, e.fillText(c.none, p, _, m - p), e.restore();
}
function st(e, t, n, r, i, a, o, s, c = !1) {
	if (s <= 0 || !a.length) return;
	if (c && Oe(a)) {
		let o = Z(t, n, r), c = Ae(e, o, () => ({
			x: o.x,
			y: o.y
		}), i, a, s, n);
		c && (X(c), $e(c));
		return;
	}
	if (se(a)) {
		fe(e, t, n, r, i, a, o, s);
		return;
	}
	let l = Z(t, n, r), { size: u, pad: d, row: f } = l, p = Math.max(u, n / 1080 * 18);
	e.save(), e.font = `600 ${u}px ${o.ui}`;
	let m = e.measureText(i).width, h = a.some((e) => e.kind === "text"), g = n / 1080 * 30, _ = (e) => e.kind === "tree" ? N(e.model) : void 0, v = Math.max(u * 1.4, ...a.map((e) => {
		let t = _(e);
		return t ? F(t) * g + u * .5 : 0;
	})), y = (e) => _(e) ? Math.max(f, g + u * .35) : f;
	for (let t of a) t.kind !== "text" && (e.font = `500 ${u}px ${o.ui}`, m = Math.max(m, e.measureText(t.label).width + v));
	let b = {
		...l,
		w: h ? l.w : Math.min(l.w, m + 2 * d)
	}, x = b.x + d, S = b.x + b.w - d, C = /* @__PURE__ */ new Map();
	e.font = `500 ${p}px ${o.ui}`;
	for (let t of a) if (t.kind === "text") {
		let n = [], r = "";
		for (let i of t.label.split(" ")) {
			let t = r ? `${r} ${i}` : i;
			r && e.measureText(t).width > S - x ? (n.push(r), r = i) : r = t;
		}
		r && n.push(r), C.set(t, n);
	}
	let w = (e) => (C.get(e)?.length ?? 0) * p * 1.3 + p * .3, T = 2 * d + f + a.reduce((e, t) => e + (t.kind === "text" ? w(t) : y(t)), 0);
	X({
		x: b.x,
		y: b.y,
		w: b.w,
		h: T
	}), e.globalAlpha = .9 * s, e.fillStyle = o.panel, e.fillRect(b.x, b.y, b.w, T), $e({
		x: b.x,
		y: b.y,
		w: b.w,
		h: T
	}), e.globalAlpha = s, e.textBaseline = "top", e.textAlign = "left", e.fillStyle = o.text, e.font = `600 ${u}px ${o.ui}`, e.fillText(i, x, b.y + d, S - x), e.font = `500 ${u}px ${o.ui}`, e.strokeStyle = o.text, e.lineWidth = Math.max(1, u * .06);
	let E = b.y + d + f;
	for (let t of a) {
		if (t.kind === "text") {
			e.font = `500 ${p}px ${o.ui}`, e.fillStyle = o.text, C.get(t).forEach((t, n) => e.fillText(t, x, E + n * p * 1.3)), e.font = `500 ${u}px ${o.ui}`, E += w(t);
			continue;
		}
		let n = u * .9, r = _(t);
		if (r) {
			let n = y(t), i = P(r, x + F(r) * g / 2, E + n - u * .15, g);
			e.drawImage(r.img, i.x, i.y, i.w, i.h), e.fillStyle = o.text, e.textBaseline = "middle", e.fillText(t.label, x + v, E + n - u * .15 - g / 2, S - x - v), e.textBaseline = "top", E += n;
		} else {
			if (t.kind === "line") e.strokeStyle = t.color, e.lineWidth = Math.max(2, u * .15), e.beginPath(), e.moveTo(x, E + n / 2 + u * .1), e.lineTo(x + n, E + n / 2 + u * .1), e.stroke(), e.strokeStyle = o.text, e.lineWidth = Math.max(1, u * .06);
			else if (t.kind === "cased") {
				let r = E + n / 2 + u * .1;
				e.strokeStyle = t.edge ?? o.text, e.lineWidth = Math.max(4, u * .3), e.beginPath(), e.moveTo(x, r), e.lineTo(x + n, r), e.stroke(), e.strokeStyle = t.color, e.lineWidth = Math.max(2, u * .17), e.setLineDash([u * .27, u * .17]), e.beginPath(), e.moveTo(x, r), e.lineTo(x + n, r), e.stroke(), e.setLineDash([]), e.strokeStyle = o.text, e.lineWidth = Math.max(1, u * .06);
			} else if (t.kind === "point") e.fillStyle = t.color, e.beginPath(), e.arc(x + n / 2, E + n / 2 + u * .1, n * .42, 0, Math.PI * 2), e.fill(), e.stroke();
			else if (t.kind === "dashed") e.strokeStyle = t.color, e.lineWidth = Math.max(2, u * .15), e.setLineDash([u * .3, u * .2]), e.beginPath(), e.moveTo(x, E + n / 2 + u * .1), e.lineTo(x + n, E + n / 2 + u * .1), e.stroke(), e.setLineDash([]), e.strokeStyle = o.text, e.lineWidth = Math.max(1, u * .06);
			else if (t.kind === "hex") {
				e.fillStyle = t.color, e.beginPath();
				for (let t = 0; t < 6; t++) {
					let r = Math.PI / 3 * t, i = x + n / 2 + n * .5 * Math.cos(r), a = E + n / 2 + u * .1 + n * .5 * Math.sin(r);
					t ? e.lineTo(i, a) : e.moveTo(i, a);
				}
				e.closePath(), e.fill(), e.stroke();
			} else if (t.kind === "tree") {
				let t = x + n / 2, r = E + n + u * .1, i = n * .36;
				e.fillStyle = "#5c4a3a", e.fillRect(t - n * .05, r - n * .42, n * .1, n * .42), e.fillStyle = "#4f6b4a", e.beginPath(), e.arc(t, r - n * .42 - i * .8, i, 0, Math.PI * 2), e.fill(), e.stroke();
			} else if (t.kind === "poly") e.fillStyle = t.color, e.beginPath(), [
				[.05, .75],
				[.2, .15],
				[.7, .05],
				[.95, .55],
				[.55, .95]
			].forEach(([t, r], i) => {
				let a = x + n * t, o = E + u * .1 + n * r;
				i ? e.lineTo(a, o) : e.moveTo(a, o);
			}), e.closePath(), e.fill(), e.stroke();
			else if (t.kind === "size") {
				e.fillStyle = o.text, e.globalAlpha *= .5;
				for (let [t, r] of [
					[.2, .14],
					[.55, .26],
					[1, .42]
				]) e.beginPath(), e.arc(x + n * t * .9, E + n / 2 + u * .1, n * r, 0, Math.PI * 2), e.fill();
				e.globalAlpha /= .5;
			} else t.color && (e.fillStyle = t.color, e.fillRect(x, E + u * .1, n, n), e.strokeRect(x, E + u * .1, n, n));
			e.fillStyle = o.text, e.fillText(t.label, x + v, E, S - x - v), E += f;
		}
	}
	e.restore();
}
function ct(t, n, r, i, a, o, s, c, l = {}) {
	if (s <= 0 || !a.circles?.length) return;
	let u = Z(n, r, i), { size: d, pad: f } = u, p = a.scale ?? r / 1080, m = K(a.circles, p, d * 1.4);
	if (!m.kept.length) return;
	let h = Math.max(...m.kept.map((e) => e.r)), g = Math.max(1.2, 1.3 * p), _ = h + Math.max(8, d * .6);
	t.save(), t.font = `600 ${d}px ${o.ui}`;
	let v = t.measureText(a.label).width;
	t.font = `500 ${d}px ${o.ui}`;
	let y = m.kept.map((e) => `${a.circles.find((t) => t.value === e.value).text}${e.unit && a.unit ? ` ${a.unit}` : ""}`), b = Math.max(...y.map((e) => t.measureText(e).width)), x = Math.max(v, h + _ + d * .4 + b), S = x + 2 * f, C = d * .7, w = 2 * f + d * 1.45 + C + m.height + d * .6, T = l.right ? n - e(i).right * n - S : u.x, E = c - w;
	X({
		x: T,
		y: E,
		w: S,
		h: w
	}), t.globalAlpha = .9 * s, t.fillStyle = o.panel, t.fillRect(T, E, S, w), t.globalAlpha = s, t.textBaseline = "top", t.textAlign = "left", t.fillStyle = o.text, t.font = `600 ${d}px ${o.ui}`, t.fillText(a.label, T + f, E + f, x);
	let D = T + f + h, O = E + f + d * 1.45 + C + 2 * h;
	t.font = `500 ${d}px ${o.ui}`, m.kept.forEach((e, n) => {
		let r = O - e.r, i = O - 2 * e.r;
		t.beginPath(), t.arc(D, r, e.r, 0, Math.PI * 2), t.globalAlpha = s, t.strokeStyle = o.text, t.lineWidth = Math.max(1, 1.3 * p), t.stroke(), t.setLineDash([g * 2, g * 2]), t.lineWidth = g, t.strokeStyle = o.text, t.beginPath(), t.moveTo(D, i), t.lineTo(D + _, i), t.stroke(), t.setLineDash([]), t.fillStyle = o.text, t.textBaseline = "middle", t.fillText(y[n], D + _ + d * .3, i), t.textBaseline = "top";
	}), t.restore();
}
function lt(e, t, n, r, i, a, o, s) {
	if (o <= 0 || !i.prisms?.length) return;
	let c = Z(t, n, r), { size: l, pad: u } = c, d = i.scale ?? n / 1080, f = re(i.prisms, d, l * 1.4);
	if (!f.kept.length) return;
	let p = l * 1.5, m = l * .35, h = .5, g = Math.max(1.2, 1.3 * d);
	e.save(), e.font = `600 ${l}px ${a.ui}`;
	let _ = e.measureText(i.label).width;
	e.font = `500 ${l}px ${a.ui}`;
	let v = f.kept.map((e) => `${i.prisms.find((t) => t.value === e.value).text}${e.unit && i.unit ? ` ${i.unit}` : ""}`), y = Math.max(...v.map((t) => e.measureText(t).width)), b = f.kept.length * (p + m) + Math.max(8, l * .6), x = Math.max(_, b + l * .4 + y), S = x + 2 * u, C = l * .7, w = 2 * u + l * 1.45 + C + f.height + p * h + l * .6, T = c.x, E = s - w;
	X({
		x: T,
		y: E,
		w: S,
		h: w
	}), e.globalAlpha = .9 * o, e.fillStyle = a.panel, e.fillRect(T, E, S, w), e.globalAlpha = o, e.textBaseline = "top", e.textAlign = "left", e.fillStyle = a.text, e.font = `600 ${l}px ${a.ui}`, e.fillText(i.label, T + u, E + u, x);
	let D = E + u + l * 1.45 + C + f.height + p * h * .5, O = (t, n) => {
		e.beginPath();
		for (let r = 0; r < 6; r++) {
			let i = Math.PI / 3 * r, a = t + p / 2 * Math.cos(i), o = n + p / 2 * h * Math.sin(i);
			r ? e.lineTo(a, o) : e.moveTo(a, o);
		}
		e.closePath();
	};
	e.font = `500 ${l}px ${a.ui}`, f.kept.forEach((t, n) => {
		let r = T + u + p / 2 + n * (p + m);
		e.fillStyle = i.prisms.find((e) => e.value === t.value).color, e.strokeStyle = a.text, e.lineWidth = Math.max(1, l * .05), e.beginPath(), e.rect(r - p / 2, D - t.h, p, t.h), e.fill(), O(r, D), e.fill(), e.globalAlpha = o * .55, e.fillStyle = "#ffffff", O(r, D - t.h), e.fill(), e.globalAlpha = o, e.beginPath(), e.moveTo(r - p / 2, D), e.lineTo(r - p / 2, D - t.h), e.moveTo(r + p / 2, D), e.lineTo(r + p / 2, D - t.h), e.stroke(), O(r, D - t.h), e.stroke(), e.setLineDash([g * 2, g * 2]), e.lineWidth = g, e.beginPath(), e.moveTo(r, D - t.h), e.lineTo(T + u + b, D - t.h), e.stroke(), e.setLineDash([]), e.fillStyle = a.text, e.textBaseline = "middle", e.fillText(v[n], T + u + b + l * .3, D - t.h), e.textBaseline = "top";
	}), e.restore();
}
function ut(e, t, n, r, i, a, o = {}) {
	if (r[0] < 0 || r[1] < 0 || r[0] > t || r[1] > n) return null;
	let s = Math.max(n / 1080 * 14, Z(t, n, "16x9").size * .9), c = s * 2.4, l = -s * (o.rise ?? 1.8), u = r[0], d = r[1] - (o.lift ?? 0), f = u > t * .7, p = u + (f ? -c : c), m = d + l;
	e.save(), e.font = `600 ${s}px ${a.ui}`;
	let h = e.measureText(i).width;
	e.restore();
	let g = f ? p - s * .3 - h : p + s * .3;
	return {
		x: Math.min(g, u) - s * .2,
		y: m - s * .7,
		w: Math.abs(g - u) + h + s * .4,
		h: Math.max(s * 1.4, d - m + s * .7)
	};
}
function dt(e, t, n, r, i, a, o, s = {}) {
	if (o <= 0 || r[0] < 0 || r[1] < 0 || r[0] > t || r[1] > n) return;
	let c = Math.max(n / 1080 * 14, Z(t, n, "16x9").size * .9), l = c * 2.4, u = -c * (s.rise ?? 1.8), d = [r[0], r[1] - (s.lift ?? 0)], f = d[0] > t * .7, p = d[0] + (f ? -l : l), m = d[1] + u;
	e.save(), e.globalAlpha = o, e.strokeStyle = a.text, e.lineWidth = Math.max(1, c * .07), ae(e, d, [p, m]), e.font = `600 ${c}px ${a.ui}`, e.textBaseline = "middle", e.textAlign = f ? "right" : "left", e.lineJoin = "round", e.lineWidth = c * .3, e.strokeStyle = a.panel, e.strokeText(i, p + (f ? -c * .3 : c * .3), m), e.fillStyle = a.text, e.fillText(i, p + (f ? -c * .3 : c * .3), m), e.restore();
}
var ft = (e) => 1 - (1 - Math.min(1, Math.max(0, e))) ** 3;
function pt(e, t) {
	if (t >= 1) return e;
	let n = /\d[\d., \s]*\d|\d/.exec(e);
	if (!n) return e;
	let r = n[0], i = /([.,])(\d{1,2})$/.exec(r), a = i && !(r.split(i[1]).length > 2) ? i[1] : null, o = a ? i[2].length : 0, s = a ? r.slice(0, r.lastIndexOf(a)) : r, c = /[., \s]/.exec(s)?.[0] ?? "", l = Number(s.replace(/[., \s]/g, "") + (a ? `.${i[2]}` : ""));
	if (!Number.isFinite(l)) return e;
	let [u, d] = (l * ft(t)).toFixed(o).split("."), f = c ? u.replace(/\B(?=(\d{3})+(?!\d))/g, c) : u, p = d ? `${f}${a}${d}` : f;
	return e.slice(0, n.index) + p + e.slice(n.index + r.length);
}
function mt(e, t, n) {
	let r = e.filter((e) => e !== null && Number.isFinite(e));
	if (r.length < 2) return [];
	let i = Math.min(...r), a = Math.max(...r) - i || 1, o = [], s = [];
	return e.forEach((r, c) => {
		r === null || !Number.isFinite(r) ? (s.length > 1 && o.push(s), s = []) : s.push([c / Math.max(1, e.length - 1) * t, n - (r - i) / a * n]);
	}), s.length > 1 && o.push(s), o;
}
var ht = .9, gt = {
	min: .84,
	max: .95,
	bare: .88
}, _t = 4.5, vt = (e) => `#${e.map((e) => Math.round(e).toString(16).padStart(2, "0")).join("")}`, yt = (e, t, n) => [
	e[0] + (t[0] - e[0]) * n,
	e[1] + (t[1] - e[1]) * n,
	e[2] + (t[2] - e[2]) * n
];
function bt(e) {
	let n = t(e);
	if (n) return {
		rgb: n,
		a: 1
	};
	let r = e.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i);
	if (!r) return null;
	let i = r[4] === void 0 ? 1 : r[4].endsWith("%") ? parseFloat(r[4]) / 100 : parseFloat(r[4]);
	return {
		rgb: [
			+r[1],
			+r[2],
			+r[3]
		],
		a: i
	};
}
var xt = (e, t, n = ht) => yt(t, e, n);
function St(e) {
	return [
		[
			255,
			255,
			255
		],
		[
			0,
			0,
			0
		],
		bt(e)?.rgb ?? [
			4,
			14,
			20
		]
	];
}
function Ct(e, t, r) {
	return Math.min(...St(r).map((r) => n(e, vt(xt(t, r)))));
}
function wt(e, t, n) {
	let r = bt(e)?.rgb;
	if (!r || Ct(e, t, n) >= _t) return e;
	let i = [[
		255,
		255,
		255
	], [
		0,
		0,
		0
	]].sort((e, r) => Ct(vt(r), t, n) - Ct(vt(e), t, n))[0];
	for (let e = .05; e <= 1.0001; e += .05) {
		let a = vt(yt(r, i, Math.min(1, e)));
		if (Ct(a, t, n) >= _t) return a;
	}
	return vt(i);
}
function Tt(e) {
	let t = bt(e.panel) ?? {
		rgb: [
			4,
			14,
			20
		],
		a: 1
	}, [n, r, i] = t.rgb.map(Math.round);
	return {
		cardBg: `rgba(${n}, ${r}, ${i}, ${ht})`,
		text: wt(e.text, t.rgb, e.bg),
		secondary: wt(e.secondary, t.rgb, e.bg),
		muted: wt(e.muted, t.rgb, e.bg),
		key: wt(e.accent, t.rgb, e.bg)
	};
}
function Et(e) {
	let t = Tt({
		panel: e.panel,
		text: e.text,
		secondary: e.secondary,
		muted: e.muted ?? e.secondary,
		accent: e.accent,
		bg: e.bg ?? "#040e14"
	});
	return {
		...e,
		panel: t.cardBg,
		text: t.text,
		secondary: t.secondary,
		muted: t.muted,
		accent: t.key
	};
}
function Dt(e) {
	return {
		"--clip-card-bg": e.panel,
		"--clip-card-text": e.text,
		"--clip-card-muted": e.muted ?? e.secondary,
		"--clip-card-key": e.accent,
		"--clip-card-line": e.border
	};
}
function Ot(e) {
	return {
		fill: e.accent,
		halo: e.panel
	};
}
function kt() {
	let e = getComputedStyle(document.documentElement), t = (t, n) => e.getPropertyValue(t).trim() || n;
	return {
		panel: t("--surface-panel", "rgba(4, 14, 20, 0.82)"),
		border: t("--border-default", "#15323d"),
		text: t("--text-primary", "#d2ffff"),
		secondary: t("--text-secondary", "#9fd3d6"),
		accent: t("--clip-accent", "") || t("--accent-primary", "#00f6ff"),
		ui: t("--font-ui", "Inter, sans-serif"),
		mono: t("--font-mono", "monospace"),
		display: t("--font-display", "") || t("--font-ui", "Inter, sans-serif"),
		muted: t("--text-muted", "#6f9ea3"),
		bg: t("--bg", "") || t("--surface-map", "#040e14"),
		...t("--accent-warm-tint", "") ? { warm: {
			ink: t("--accent-warm", ""),
			tint: t("--accent-warm-tint", "")
		} } : {}
	};
}
var Q = {
	ro: {
		day: "Ziua",
		source: "Sursa",
		panelTitle: "Reglaj",
		panelTime: "ora",
		panelDate: "data",
		panelTheme: "tema",
		panelLayers: "straturi",
		drawn: "desenat de",
		note: "notă",
		relief: "relief",
		orientation: "orientare",
		area: "suprafață",
		population: "populație",
		elevation: "altitudine",
		scale: "scară",
		north: "nord",
		projection: "proiecție",
		sources: "surse",
		when: "data și ora",
		place: "loc",
		approx: "la centru, aprox."
	},
	en: {
		day: "Day",
		source: "Source",
		panelTitle: "Tune",
		panelTime: "time",
		panelDate: "date",
		panelTheme: "theme",
		panelLayers: "layers",
		drawn: "drawn by",
		note: "note",
		relief: "relief",
		orientation: "orientation",
		area: "area",
		population: "population",
		elevation: "elevation",
		scale: "scale",
		north: "north",
		projection: "projection",
		sources: "sources",
		when: "date and time",
		place: "place",
		approx: "at center, approx."
	}
};
function At(e, t, n, r = 0) {
	let i = e.canvas;
	if (!i || !("filter" in e) || n <= 0 || t.w <= 0 || t.h <= 0) return;
	let a = Math.ceil(n * 3);
	e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, r), e.clip(), e.filter = `blur(${n}px)`, e.globalAlpha = 1, e.drawImage(i, t.x - a, t.y - a, t.w + 2 * a, t.h + 2 * a, t.x - a, t.y - a, t.w + 2 * a, t.h + 2 * a), e.restore();
}
function jt(t, n, r, i, a, o, c, l, u) {
	let d = i === "4x5" ? .78 : i === "1x1" ? .7 : i === "9x16" ? .52 : 1, f = r / 100 * d, p = e(i, u?.captions), m = u?.room, h = s(n, r, i, u?.captions, u?.sourceRows), g = Math.max(p.left * n, m?.left ?? 0), _ = n - p.right * n, v = p.top * r, y = Math.min(h.above, m?.bottom ?? r), b = {
		g: t,
		w: n,
		h: r,
		u: f,
		pad: 1.8 * f,
		L: g,
		R: _,
		Tp: v,
		B: y,
		bottom: y,
		foot: h,
		format: i,
		c,
		lang: l,
		cards: a,
		vis: o,
		frame: u,
		font: (e, t, n = 400) => `${n} ${e}px ${t}`,
		box: (e, n, r, i, a) => {
			u?.blur && a > .5 && At(t, {
				x: e,
				y: n,
				w: r,
				h: i
			}, 1.5 * f), t.globalAlpha = a, t.fillStyle = c.panel, t.fillRect(e, n, r, i), t.strokeStyle = c.border, t.lineWidth = Math.max(1, f * .1), t.strokeRect(e, n, r, i);
		},
		width: (e, n) => (t.font = n, t.measureText(e).width)
	};
	t.save(), t.textBaseline = "top", u?.hud && Qt(t, n, r, u.hud, u.globe ?? null, c, {
		L: g,
		R: _,
		Tp: v,
		B: y
	}), Ft(b), It(b), Lt(b), Rt(b), zt(b), Bt(b), Vt(b), Ht(b), Ut(b), Wt(b), Kt(b), Gt(b), qt(b), Jt(b), t.restore();
}
function Mt(e, t, n) {
	let r = [], i = "";
	for (let a of t.split(" ")) {
		let t = i ? `${i} ${a}` : a;
		e.measureText(t).width > n && i ? (r.push(i), i = a) : i = t;
	}
	return i && r.push(i), r;
}
var Nt = !1, Pt = (e) => {
	Nt = e;
}, $ = (e) => Nt ? e : e.toUpperCase();
function Ft(e) {
	let { g: t, u: n, pad: r, L: i, R: a, Tp: o, format: s, c, lang: l, cards: u, vis: d, frame: f, font: p, box: m, width: h } = e;
	if (d.title > 0) {
		let g = Nt ? "#30DayMapChallenge" : "#30DAYMAPCHALLENGE", _ = u.title.day > 0 ? `${g} · ${$(Q[l].day)} ${u.title.day} · ${$(u.title.challenge)}` : `${g} · ${$(u.title.challenge)}`, v = s === "9x16" ? 1.9 : 1, y = p(1.5 * n * (v > 1 ? 1.3 : 1), c.mono, 600), b = p(4.4 * n * v, c.display ?? c.ui, 600), x = p(1.6 * n * (v > 1 ? 1.3 : 1), c.mono), S = c.ornament ? Se(e.w, e.h) : 0, C = S ? .6 * r : 0, w = a - i - 2 * r - (S ? S + C : 0);
		t.font = b;
		let T = Mt(t, u.title.title, w), E = 5.4 * n * v, D = Math.min(a - i, Math.max(h(_, y), ...T.map((e) => h(e, b)), h(u.title.place, x)) + 2 * r + (S ? S + C : 0)), O = 1.5 * n * (v > 1 ? 1.3 : 1) + .8 * n + E * T.length - .6 * n * v + .6 * n + 1.6 * n * (v > 1 ? 1.3 : 1) + 2 * r;
		f?.look?.titleStyle === "bar" ? (t.globalAlpha = d.title, t.fillStyle = c.accent, t.fillRect(i, o, Math.max(2, f.look.titleBar * n), O)) : (f?.look?.titleStyle === "print" && (t.globalAlpha = d.title, t.fillStyle = c.text, t.fillRect(i + .7 * n, o + .7 * n, D, O)), m(i, o, D, O, d.title)), c.ornament && xe(t, i + D - r - S, o + .8 * r, S, c.ornament.ink);
		let k = o + r;
		t.fillStyle = c.accent, t.font = y, t.fillText(_, i + r, k), k += 2.3 * n * (v > 1 ? 1.3 : 1), t.fillStyle = c.text, t.font = b;
		for (let e of T) t.fillText(e, i + r, k, w), k += E;
		t.fillStyle = c.secondary, t.font = x, t.fillText(u.title.place, i + r, k);
	}
}
function It(e) {
	let { g: t, u: n, c: r, lang: i, cards: a, vis: o, font: s, box: l, width: u, foot: f } = e;
	if (!a.source) return;
	let g = !!e.frame?.bistro, _ = g ? Ie(f.size) : s(f.size, r.mono), v = f.R - (e.frame?.brandW ?? 0), y = c ? Math.min(v - f.L, (f.R - f.L) * d) - 2.4 * n : v - f.L - 2.4 * n, b = h(Q[i].source, a.source, y, (e) => u(e, _), 2, e.frame?.compact), x = p(b, y, (e) => u(e, _)), S = x.length > f.rows ? [...x.slice(0, f.rows - 1), x.slice(f.rows - 1).join(" ")] : x, C = Math.min(v - f.L, Math.max(...S.map((e) => u(e, _))) + 2.4 * n), w = c ? m ? Math.min((f.L + f.R) / 2 - C / 2, v - C) : (f.L + f.R) / 2 - C / 2 : v - C, T = f.size + 1 * n + (S.length - 1) * f.lh, E = f.B - T;
	g ? (t.globalAlpha = o.source, Le(t, w, E - .3 * n, C, f.size, o.source)) : l(w, E, C, T, o.source), t.fillStyle = g ? J : r.secondary, t.font = _, S.forEach((e, r) => t.fillText(e, c ? w + Math.max(1.2 * n, (C - u(e, _)) / 2) : w + 1.2 * n, E + .5 * n + r * f.lh, C - 2.4 * n));
}
function Lt(e) {
	let { g: t, u: n, pad: r, L: i, bottom: a, c: o, cards: s, vis: c, frame: l, font: u, box: d, width: f } = e;
	if (c.number > 0 && s.number) {
		let e = l?.look, p = u(8 * n, o.mono, 600), m = u(2.2 * n, o.ui), h = e?.countUp && l?.numberAge !== void 0 ? l.numberAge / e.countUp : 1, g = pt(s.number.value, h), _ = s.fact?.series && s.fact.series.kind !== "categories" ? s.fact.series : null, v = e?.sparkHeight && _ ? e.sparkHeight * n : 0, y = e?.accentBar ? .7 * n : 0, b = Math.max(f(s.number.value, p), f(s.number.label, m)) + 2 * r + y, x = 8 * n + .4 * n + 2.6 * n + 2 * r + (v ? v + 1 * n : 0);
		d(i, a - x, b, x, c.number);
		let S = i + r + y;
		if (y && (t.fillStyle = o.accent, t.fillRect(i, a - x, y, x)), t.fillStyle = o.accent, t.font = p, t.fillText(g, S, a - x + r), t.fillStyle = o.secondary, t.font = m, t.fillText(s.number.label, S, a - x + r + 8.4 * n), v && _) {
			let e = S, i = a - r - v, s = b - 2 * r - y;
			t.strokeStyle = o.accent, t.lineWidth = Math.max(1, n * .22), t.lineJoin = "round", t.lineCap = "round";
			for (let n of mt(_.values, s, v)) t.beginPath(), n.forEach(([n, r], a) => a ? t.lineTo(e + n, i + r) : t.moveTo(e + n, i + r)), t.stroke();
		}
	}
}
function Rt(e) {
	let { g: t, u: n, pad: r, L: i, bottom: a, c: o, cards: s, vis: c, font: l, box: u, width: d } = e;
	if (c.compare > 0 && s.compare) {
		let e = s.compare, f = l(1.5 * n, o.mono, 600), p = l(4.6 * n, o.mono, 600), m = l(1.8 * n, o.ui), h = l(1.3 * n, o.mono), g = (e) => Math.max(d(e.value, p), d(e.place, m), e.source ? d(e.source, h) : 0), _ = 3 * n, v = g(e.a) + _ + g(e.b) + 2 * r, y = 1.5 * n + .8 * n + 4.8 * n + 2 * n + (e.a.source || e.b.source ? 1.7 * n : 0) + 2 * r;
		u(i, a - y, v, y, c.compare);
		let b = a - y + r;
		t.fillStyle = o.accent, t.font = f, t.fillText($(e.label), i + r, b), b += 2.3 * n, [e.a, e.b].forEach((a, s) => {
			let c = i + r + (s ? g(e.a) + _ : 0);
			t.fillStyle = s ? o.text : o.accent, t.font = p, t.fillText(a.value, c, b), t.fillStyle = o.secondary, t.font = m, t.fillText(a.place, c, b + 4.9 * n), a.source && (t.font = h, t.fillText(a.source, c, b + 7 * n));
		});
	}
}
function zt(e) {
	let { g: t, u: n, pad: r, L: i, R: a, bottom: o, format: s, c, cards: l, vis: u, font: d, box: f } = e;
	if (u.fact > 0 && l.fact) {
		let e = d(2.2 * n, c.ui), p = s === "16x9" ? Math.min((a - i) * .34, 46 * n) : a - i;
		t.font = e;
		let m = Mt(t, l.fact.text, p - 2 * r), h = m.length * 2.9 * n + 2 * r, g = s === "16x9" ? a - p : i;
		f(g, o - h, p, h, u.fact), t.fillStyle = c.text, m.forEach((e, i) => t.fillText(e, g + r, o - h + r + i * 2.9 * n));
	}
}
function Bt(e) {
	let { g: t, u: n, pad: r, L: i, R: a, Tp: o, format: s, c, lang: l, cards: u, vis: d, frame: f, font: p, box: m, width: h } = e;
	if (d.panel > 0 && u.panel) {
		let e = p(1.35 * n, c.mono), g = p(1.35 * n, c.mono, 600), _ = p(1.2 * n, c.mono, 600), v = f?.clock?.slice(11, 16) ?? "--:--", y = [
			[Q[l].panelDate, f?.clock?.slice(0, 10) ?? "-"],
			[Q[l].panelTheme, u.panel.theme],
			[Q[l].panelLayers, u.panel.layers.join(", ")]
		], b = Math.min((a - i) * (s === "16x9" ? .3 : .9), Math.max(30 * n, ...y.map(([t, r]) => h(t, e) + 1.5 * n + h(r, g))) + 2 * r), x = 2.3 * n, S = 2.2 * n + 3.4 * n + y.length * x + 2 * r, C = a - b, w = o + 3.6 * n + (d.clock > 0 && f?.clock ? (f.look?.clockSize ?? 8) * n * 1.28 + .6 * n + 2 * r + 1 * n : 0);
		m(C, w, b, S, d.panel), t.globalAlpha = d.panel;
		let T = w + r;
		t.fillStyle = c.accent, t.font = _, t.fillText($(Q[l].panelTitle), C + r, T), T += 2.2 * n;
		let E = h("00:00", g), D = C + r + h(Q[l].panelTime, e) + 1.5 * n, O = b - 2 * r - (D - C - r) - E - 1.2 * n;
		t.fillStyle = c.secondary, t.font = e, t.fillText(Q[l].panelTime, C + r, T + .4 * n);
		let k = f?.clock ? Number(v.slice(0, 2)) + Number(v.slice(3, 5)) / 60 : 12, A = D + O * Math.min(24, Math.max(0, k)) / 24, j = T + 1.1 * n;
		if (t.strokeStyle = c.border, t.lineWidth = Math.max(1, n * .18), t.beginPath(), t.moveTo(D, j), t.lineTo(D + O, j), t.stroke(), t.strokeStyle = c.accent, t.beginPath(), t.moveTo(D, j), t.lineTo(A, j), t.stroke(), t.fillStyle = c.accent, t.beginPath(), t.arc(A, j, .7 * n, 0, Math.PI * 2), t.fill(), t.fillStyle = c.text, t.font = g, t.fillText(v, C + b - r - E, T + .4 * n), f?.moving) {
			let e = A + .4 * n, r = j + .3 * n, i = 1.6 * n;
			t.fillStyle = "#ffffff", t.strokeStyle = "#000000", t.lineWidth = Math.max(1, n * .12), t.beginPath(), t.moveTo(e, r), t.lineTo(e, r + i), t.lineTo(e + i * .28, r + i * .75), t.lineTo(e + i * .62, r + i * .62), t.closePath(), t.fill(), t.stroke();
		}
		T += 3.4 * n;
		for (let [i, a] of y) t.fillStyle = c.secondary, t.font = e, t.fillText(i, C + r, T), t.fillStyle = c.text, t.font = g, t.fillText(a, C + r + h(i, e) + 1.5 * n, T, b - 2 * r - h(i, e) - 1.5 * n), T += x;
	}
}
function Vt(e) {
	let { g: t, u: n, pad: r, L: i, R: a, Tp: o, c: s, frame: c, font: l, box: u, width: d } = e;
	if (c?.year && c.year.size > 0) {
		let e = c.year.size * n, f = c.year.text ? e * .62 : e, p = l(f, s.mono, 700), m = l(e * .22, s.ui), h = c.year.text ?? String(Math.floor(c.year.value)), g = Math.max(d(h, p), d(c.year.label, m)) + 2 * r, _ = f + e * .22 + .4 * n + 2 * r, v = (i + a) / 2 - g / 2, y = Math.max(o, rt()), b = c.quiet ?? 1;
		if (b <= 0) return;
		u(v, y, g, _, .9 * b), t.globalAlpha = b, t.textAlign = "center", t.fillStyle = s.text, t.font = p, t.fillText(h, (i + a) / 2, y + r), t.fillStyle = s.secondary, t.font = m, t.fillText(c.year.label, (i + a) / 2, y + r + f + .4 * n), t.textAlign = "left";
	}
}
function Ht(e) {
	let { g: t, u: n, L: r, R: i, Tp: a, B: o, c: s, cards: c, vis: l, frame: u, font: d } = e;
	if (l.hook > 0 && c.hook) {
		let e = u?.look, f = (e?.hookSize ?? 6) * n;
		t.font = d(f, s.display ?? s.ui, 700);
		let p = (i - r) * .86, m = Mt(t, c.hook, p).slice(0, 3), h = f * 1.15, g = (a + o) / 2 - m.length * h / 2;
		t.globalAlpha = l.hook, t.textAlign = "center", m.forEach((n, a) => {
			let o = g + a * h;
			t.lineWidth = Math.max(2, f * .08), t.strokeStyle = "rgba(0,0,0,0.55)", t.lineJoin = "round", t.strokeText(n, (r + i) / 2, o), a === 1 && e?.hookOutline ? (t.lineWidth = Math.max(1.5, f * .05), t.strokeStyle = s.text, t.strokeText(n, (r + i) / 2, o)) : (t.fillStyle = s.text, t.fillText(n, (r + i) / 2, o));
		}), t.textAlign = "left";
	}
}
function Ut(e) {
	let { g: t, u: n, pad: r, R: i, Tp: a, c: o, cards: s, vis: c, frame: l, font: u, box: d, width: f } = e;
	if (c.clock > 0 && l?.clock) {
		let e = l.look, p = (e?.clockSize ?? 8) * n, m = u(p, o.mono, 600), h = u(p * .28, o.mono), g = l.clock.slice(11, 16), _ = l.clock.slice(0, 10), v = Math.max(f(g, m), f(_, h)) + 2 * r, y = p + (e?.clockDate === !1 ? 0 : p * .28 + .6 * n) + 2 * r, b = i - v, x = a + 3.6 * n + (c.panel > 0 && s.panel, 0);
		d(b, x, v, y, c.clock), t.globalAlpha = c.clock, t.fillStyle = o.text, t.font = m, t.fillText(g, b + r, x + r), e?.clockDate !== !1 && (t.fillStyle = o.secondary, t.font = h, t.fillText(_, b + r, x + r + p + .6 * n));
	}
}
function Wt(e) {
	let { g: t, u: n, pad: r, L: i, R: a, bottom: o, c: s, cards: c, vis: l, font: u, box: d, width: f } = e;
	if (l.credit > 0 && c.sources.length) {
		let e = u(1.9 * n, s.mono, 600), p = u(1.6 * n, s.mono), m = c.sources.map((e) => e.source).join(" · "), h = c.sources.map((e) => `${e.layer}: ${e.license}${e.tier ? ` [${e.tier}]` : ""}, ${e.extracted}`).join(" · "), g = Math.min(a - i, Math.max(f(m, e), f(h, p)) + 2 * r), _ = 1.9 * n + .7 * n + 1.6 * n + 2 * r, v = o - _ - (c.source, 0);
		d(i, v, g, _, l.credit), t.globalAlpha = l.credit, t.fillStyle = s.text, t.font = e, t.fillText(m, i + r, v + r, g - 2 * r), t.fillStyle = s.secondary, t.font = p, t.fillText(h, i + r, v + r + 2.6 * n, g - 2 * r);
	}
}
function Gt(e) {
	let { g: t, u: n, pad: r, R: i, h: a, c: o, cards: s, vis: c, frame: l, font: u, box: d, width: f } = e, p = s.legend;
	if (!(c.legend > 0) || !p) return;
	let m = u(1.3 * n, o.mono, 600), h = u(1.5 * n, o.ui), g = 2.4 * n, _ = 1.6 * n, v = Math.min(28 * n, Math.max(f($(p.title), m), ...p.items.map((e) => f(e.label, h) + _ + 1.2 * n)) + 2 * r), y = 2 * r + 2.2 * n + p.items.length * g, b = i - v, x = l?.room?.sheet ? (l.room.right ?? e.bottom) - y : (a - y) / 2;
	d(b, x, v, y, c.legend), t.fillStyle = o.secondary, t.font = m, t.fillText($(p.title), b + r, x + r, v - 2 * r), p.items.forEach((e, i) => {
		let a = x + r + 2.2 * n + i * g, s = a + g / 2 - .3 * n;
		if (t.fillStyle = e.color, t.strokeStyle = e.color, t.lineWidth = Math.max(1, .35 * n), e.kind === "line" || e.kind === "dashed" || e.kind === "dotted") {
			let i = t.lineCap;
			e.kind === "dotted" && (t.lineCap = "round"), t.setLineDash(e.kind === "dashed" ? [.5 * n, .4 * n] : e.kind === "dotted" ? [.01, .45 * n] : []), t.beginPath(), t.moveTo(b + r, s), t.lineTo(b + r + _, s), t.stroke(), t.setLineDash([]), t.lineCap = i;
		} else if (e.kind === "point" && e.rings?.length) {
			let n = t.globalAlpha, i = e.rings.length;
			e.rings.forEach((e, a) => {
				t.globalAlpha = n * e.opacity, t.fillStyle = e.color, t.beginPath(), t.arc(b + r + _ / 2, s, _ / 2 * (i === 1 ? .7 : 1 - .72 * a / (i - 1)), 0, Math.PI * 2), t.fill();
			}), t.globalAlpha = n;
		} else e.kind === "point" ? (t.beginPath(), t.arc(b + r + _ / 2, s, _ / 3, 0, Math.PI * 2), t.fill()) : t.fillRect(b + r, s - _ / 2, _, _);
		t.fillStyle = o.text, t.font = h, t.fillText(e.label, b + r + _ + 1.2 * n, a, v - 2 * r - _ - 1.2 * n);
	}), t.globalAlpha = 1;
}
function Kt(e) {
	let { g: t, w: n, u: i, pad: a, L: o, R: s, Tp: c, B: l, bottom: u, format: d, c: f, lang: p, cards: m, vis: h, frame: g, font: _, width: v } = e;
	if (h.cartouche > 0 && m.cartouche) {
		let e = g?.look, y = m.cartouche, b = (e?.cartoucheOpacity ?? .92) * h.cartouche, x = _(1.15 * i, f.mono, 600), S = _(1.5 * i, f.ui), C = _(2.3 * i, f.display ?? f.ui, 600), w = _(1.2 * i, f.mono), T = d === "16x9" ? Math.min(s - o, (e?.cartoucheWidth ?? 28) / 100 * n) : s - o, E = 3.3 * i, D = 4.6 * i, O = [[Q[p].place, y.place], [Q[p].when, g?.clock ? `${g.clock.slice(0, 10)}  ${g.clock.slice(11, 16)}` : "-"]];
		y.drawnBy && O.push([Q[p].drawn, y.drawnBy]);
		for (let e of [
			"area",
			"population",
			"elevation"
		]) {
			let t = y.facts?.[e];
			t && O.push([Q[p][e], t]);
		}
		O.push([Q[p].projection, y.projection]);
		for (let e of y.notes ?? []) O.push([Q[p].note, e]);
		let k = g?.exaggeration;
		k && Math.abs(k - 1) >= .05 && O.push([Q[p].relief, p === "ro" ? `înălțimi exagerate x${k.toFixed(1).replace(".", ",")}, nu la scară` : `heights exaggerated x${k.toFixed(1)}, not to scale`]);
		let A = g?.cam ? Math.round((g.cam[3] % 360 + 540) % 360 - 180) : 0;
		Math.abs(A) >= 1 && O.push([Q[p].orientation, p === "ro" ? `nordul rotit cu ${Math.abs(A)} grade ${A > 0 ? "spre stânga" : "spre dreapta"}` : `north turned ${Math.abs(A)} degrees ${A > 0 ? "to the left" : "to the right"}`]);
		let j = e?.cartoucheSources === !1 ? [] : m.sources.map((e) => `${e.source} (${e.license}${e.tier ? `, ${e.tier}` : ""})`), ee = (e?.cartoucheScale !== !1 || e?.cartoucheNorth !== !1) && g?.cam ? 1 : 0, M = g?.recipe && g.recipe.pics.length === 3 ? g.recipe : null, N = M ? (T - 4 * a) / 3 : 0, P = M ? N + 3 * i : 0, F = D + O.length * E + (ee ? 4.2 * i : 0) + P + (j.length ? 1.6 * i + j.length * 1.7 * i + .8 * i : 0), I = e?.cartouchePosition ?? "bottom-right", L = I === "bottom-left" ? o : s - T, R = I === "top-right" ? c + 3.6 * i : (I === "bottom-left" ? u : l) - F;
		t.globalAlpha = b, t.fillStyle = f.panel, t.fillRect(L, R, T, F), t.strokeStyle = f.text, t.lineWidth = Math.max(1, i * .12), t.strokeRect(L, R, T, F), t.lineWidth = Math.max(1, i * .06);
		let z = R, B = e?.titleStyle === "print";
		B && (t.fillStyle = f.text, t.fillRect(L, R, T, D)), t.fillStyle = B ? f.panel : f.text, t.font = C, t.fillText(y.title, L + a, z + 1.1 * i, T - 2 * a), z += D, t.beginPath(), t.moveTo(L, z), t.lineTo(L + T, z), t.stroke();
		let V = Math.max(...O.map(([e]) => v($(e), x))) + 2 * a;
		for (let [e, n] of O) t.fillStyle = f.secondary, t.font = x, t.fillText($(e), L + a, z + 1 * i), t.fillStyle = f.text, t.font = S, t.fillText(n, L + V + a, z + .85 * i, T - V - 2 * a), z += E, t.beginPath(), t.moveTo(L, z), t.lineTo(L + T, z), t.stroke();
		if (t.beginPath(), t.moveTo(L + V, R + D), t.lineTo(L + V, z), t.stroke(), ee && g?.cam) {
			let [, n, o, s, c] = g.cam, l = 40075016.686 * Math.cos(n * Math.PI / 180) / (512 * 2 ** o), u = (T - V - 2 * a) * .5 * l, d = [
				10,
				20,
				50,
				100,
				200,
				500,
				1e3,
				2e3,
				5e3,
				1e4,
				2e4,
				5e4
			].reduce((e, t) => Math.abs(t - u) < Math.abs(e - u) ? t : e), m = d / l, h = z + 2.1 * i;
			if (e?.cartoucheScale !== !1 && r(c ?? 0)) {
				t.fillStyle = f.secondary, t.font = x, t.fillText($(Q[p].scale), L + a, z + .7 * i);
				let e = L + V + a;
				t.strokeStyle = f.text, t.lineWidth = Math.max(1, i * .14), t.beginPath(), t.moveTo(e, h), t.lineTo(e + m, h), t.moveTo(e, h - .6 * i), t.lineTo(e, h + .6 * i), t.moveTo(e + m, h - .6 * i), t.lineTo(e + m, h + .6 * i), t.stroke(), t.fillStyle = f.text, t.font = w, t.fillText(d >= 1e3 ? `${d / 1e3} km` : `${d} m`, e + m + .8 * i, h - .7 * i), t.fillStyle = f.secondary, t.font = _(.95 * i, f.mono), t.fillText(Q[p].approx, e, h + .9 * i);
			}
			if (e?.cartoucheNorth !== !1) {
				let e = L + T - a - 1.8 * i, n = h, r = 1.6 * i;
				t.save(), t.translate(e, n), t.rotate(-s * Math.PI / 180), t.strokeStyle = f.text, t.lineWidth = Math.max(1, i * .1), t.beginPath(), t.arc(0, 0, r, 0, Math.PI * 2), t.stroke(), t.fillStyle = f.accent, t.beginPath(), t.moveTo(0, -r * .95), t.lineTo(-r * .3, r * .25), t.lineTo(0, 0), t.lineTo(r * .3, r * .25), t.closePath(), t.fill(), t.fillStyle = f.text, t.font = _(1 * i, f.mono, 600), t.textAlign = "center", t.fillText("N", 0, -r - 1.3 * i), t.textAlign = "left", t.restore();
			}
			z += 4.2 * i, t.strokeStyle = f.text, t.lineWidth = Math.max(1, i * .06), t.beginPath(), t.moveTo(L, z), t.lineTo(L + T, z), t.stroke();
		}
		M && (M.pics.forEach((e, n) => {
			let r = L + a + n * (N + a);
			t.drawImage(e, r, z + .8 * i, N, N), t.fillStyle = f.secondary, t.font = w, t.fillText(M.labels[n], r, z + 1.2 * i + N, N);
		}), z += P, t.strokeStyle = f.text, t.lineWidth = Math.max(1, i * .06), t.beginPath(), t.moveTo(L, z), t.lineTo(L + T, z), t.stroke()), j.length && (t.fillStyle = f.secondary, t.font = x, t.fillText($(Q[p].sources), L + a, z + .5 * i), t.fillStyle = f.text, t.font = w, j.forEach((e, n) => t.fillText(e, L + a, z + 1.9 * i + n * 1.7 * i, T - 2 * a)));
	}
}
function qt(e) {
	let { g: t, u: n, L: r, cards: i, vis: a, font: o, width: s } = e;
	if (!(a.stamp > 0) || !i.stamp) return;
	let c = 1.9 * n, l = 1.2 * n, u = .8 * n, d = o(c, e.c.mono, 600), f = s(i.stamp, d) + 2 * l, p = c + 2 * u, m = r, h = e.bottom - p - 2.5 * n;
	t.save(), t.globalAlpha = a.stamp, t.translate(m + f / 2, h + p / 2), t.rotate(-.025), t.translate(-f / 2, -p / 2), t.shadowColor = "rgba(0,0,0,0.35)", t.shadowBlur = 1.2 * n, t.shadowOffsetY = .3 * n, t.fillStyle = "#f2ede1", t.fillRect(0, 0, f, p), t.shadowColor = "transparent", t.strokeStyle = "#8a7f6a", t.lineWidth = Math.max(1, .12 * n), t.strokeRect(.4 * n, .4 * n, f - .8 * n, p - .8 * n), t.font = d, t.fillStyle = "#1f1d1a", t.fillText(i.stamp, l, u), t.restore();
}
function Jt(e) {
	let { g: t, u: n, L: r, R: i, cards: a, vis: o, font: s, c } = e;
	if (!(o.conclusion > 0) || !a.conclusion) return;
	let l = 3 * n, u = 1.5 * n, d = 1.4 * n, f = i - r - 2 * d;
	t.save(), t.globalAlpha = o.conclusion, t.font = s(l, c.display ?? c.ui, 600);
	let p = Mt(t, a.conclusion.text, f), m = p.length * l * 1.2 + d * 2 + (a.conclusion.source ? u * 1.6 : 0), h = e.bottom - m - 1.5 * n;
	t.fillStyle = c.panel, t.globalAlpha = .92 * o.conclusion, t.fillRect(r, h, i - r, m), t.fillStyle = c.accent, t.globalAlpha = o.conclusion, t.fillRect(r, h, .5 * n, m), t.fillStyle = c.text, p.forEach((e, n) => t.fillText(e, r + d, h + d + n * l * 1.2)), a.conclusion.source && (t.font = s(u, c.mono, 400), t.fillStyle = c.secondary, t.fillText(a.conclusion.source, r + d, h + d + p.length * l * 1.2 + .3 * n, f)), t.restore();
}
function Yt(t, n, r, i, a, o, s = 1) {
	let c = i === "4x5" ? .78 : i === "1x1" ? .7 : i === "9x16" ? .52 : 1, l = r / 100 * c, d = e(i), f = u(n, r, i), p = .8 * l;
	t.save(), t.textBaseline = "top", t.font = `500 ${f}px ${o.mono}`;
	let m = t.measureText(a).width, h = n - d.right * n - m - 2 * p, g = d.top * r;
	t.globalAlpha = .85 * s, t.fillStyle = o.panel, t.fillRect(h, g, m + 2 * p, f + 2 * p), t.globalAlpha = s, t.fillStyle = o.text, t.fillText(a, h + p, g + p), t.restore();
}
function Xt(e, t, n, r, i, a) {
	let o = n / 100, c = 3.1 * o, l = .7 * o, u = c + 2 * l, d = i.split("\n");
	e.save(), e.textBaseline = "top", e.textAlign = "center", e.font = `500 ${c}px ${a.ui}`;
	let f = s(t, n, r).above - u * d.length;
	for (let n of d) {
		let r = e.measureText(n).width;
		e.fillStyle = "rgba(0, 0, 0, 0.78)", e.fillRect(t / 2 - r / 2 - 1.4 * l, f, r + 2.8 * l, u), e.fillStyle = "#ffffff", e.fillText(n, t / 2, f + l), f += u;
	}
	e.restore();
}
function Zt(t, n, r, i, a, o, c, u = 1, d = s(n, r, i).above) {
	let f = e(i), { size: p, pad: m, lh: h, y: g, h: _ } = l(n, r, i, c, a.length, d);
	t.save(), t.textBaseline = "top", t.font = `500 ${p}px ${o.ui}`;
	let v = Math.max(...a.map((e) => t.measureText(e).width)) + 2 * m, y = n - f.right * n - v;
	t.globalAlpha = .85 * u, t.fillStyle = o.panel, t.fillRect(y, g, v, _), t.globalAlpha = u, a.forEach((e, n) => {
		t.fillStyle = n === 0 ? o.text : o.secondary, t.fillText(e, y + m, g + m + n * h);
	}), t.restore();
}
function Qt(e, t, n, r, i, a, o) {
	let s = Math.min(t, n);
	if (r.viewfinder) {
		let i = s * r.viewfinderSize / 100, o = s * r.viewfinderInset / 100;
		e.save(), e.strokeStyle = a.text, e.globalAlpha = .85, e.lineWidth = Math.max(1.5, s * .0028), e.lineCap = "square";
		for (let [r, a, s, c] of [
			[
				o,
				o,
				1,
				1
			],
			[
				t - o,
				o,
				-1,
				1
			],
			[
				t - o,
				n - o,
				-1,
				-1
			],
			[
				o,
				n - o,
				1,
				-1
			]
		]) e.beginPath(), e.moveTo(r + s * i, a), e.lineTo(r, a), e.lineTo(r, a + c * i), e.stroke();
		if (r.viewfinderCross) {
			let r = i * .35;
			e.beginPath(), e.moveTo(t / 2 - r, n / 2), e.lineTo(t / 2 + r, n / 2), e.moveTo(t / 2, n / 2 - r), e.lineTo(t / 2, n / 2 + r), e.stroke();
		}
		e.restore();
	}
	if (r.miniGlobe && i) {
		let t = n * r.miniGlobeSize / 100, s = r.miniGlobePosition === "top-right" ? o.R - t : o.L, c = r.miniGlobePosition === "bottom-left" ? o.B - t : o.Tp + (r.miniGlobePosition === "top-left" ? n * .2 : 0);
		e.save(), e.globalAlpha = 1, e.drawImage(i, s, c, t, t), e.beginPath(), e.arc(s + t / 2, c + t / 2, t / 2, 0, Math.PI * 2), e.strokeStyle = a.accent, e.lineWidth = Math.max(1, t * .012), e.stroke(), e.restore();
	}
}
function $t(e, t, n, r) {
	if (r <= 0) return;
	let { fill: i, halo: a } = Ot(n);
	e.save(), e.globalAlpha = Math.min(1, r), e.textBaseline = "top", e.textAlign = "center", e.lineJoin = "round", e.font = f(t.size, n.display ?? n.ui), t.lines.forEach((n, r) => {
		let o = t.y + r * t.lh + (t.lh - t.size) / 2;
		e.lineWidth = t.size * .16, e.strokeStyle = a, e.strokeText(n, t.cx, o), e.fillStyle = i, e.fillText(n, t.cx, o);
	}), e.restore();
}
export { B as $, ke as A, Ae as B, tt as C, q as D, et as E, Re as F, ae as G, ye as H, Ke as I, ne as J, re as K, ve as L, _e as M, Oe as N, me as O, Fe as P, z as Q, xe as R, $e as S, Ze as T, Ue as U, Ge as V, ie as W, V as X, G as Y, H as Z, st as _, Yt as a, ut as b, Pt as c, Et as d, it as f, ct as g, ot as h, Xt as i, Se as j, he as k, gt as l, dt as m, $t as n, Zt as o, lt as p, K as q, jt as r, kt as s, At as t, Dt as u, Z as v, nt as w, X as x, rt as y, De as z };
