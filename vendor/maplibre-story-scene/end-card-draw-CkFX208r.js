import { a as e } from "./series-cards-wmlLO6AD.js";
import { o as t } from "./hud-C7ftgwuz.js";
import { j as n } from "./clip-layout-pRsGieF0.js";
import { a as r, n as i, t as a } from "./constellation-CSO4wRnT.js";
import { n as o } from "./start-credit-BaRVPbsF.js";
import { t as s } from "./mini-globe-draw-CbR5qOZp.js";
import { LATE_THEMES as c, SERIES_TITLE as l, boxState as u, dayLabel as d, ringAt as f } from "./end-card-BWTrvHn5.js";
var p = .625, m = 80;
function h(e, t, n, r, i, a, o = {}) {
	if (!n || !r) return [];
	let s = n - i, c = i + s / 2, l = r * (o.cy ?? (a ? .62 : .5)), u = s * (o.rx ?? (a ? .44 : .42)), d = r * (o.ry ?? (a ? .12 : .4)), h = d, g = o.base ?? (a ? 80 : 130), _ = f(e, t, c, l, u, h), v = 2 * Math.PI / 30 * u < g * 1.6 ? 1.35 : 1.6, y = _.map((e, t) => {
		let n = e.state === "current" ? Math.min(e.scale, v * (e.scale / 1.6)) : e.scale, r = g * n;
		return {
			day: e.day,
			x: e.x,
			y: e.y,
			w: r,
			h: r * p,
			scale: n,
			depth: e.depth,
			z: t
		};
	}), b = o.bottom === void 0 ? r - r / 1440 * m : r * o.bottom, x = y.reduce((e, t) => t.y + t.h / 2 > e.y + e.h / 2 ? t : e, y[0]), S = x.y + x.h / 2 - b;
	if (S > 0) {
		h = Math.max(h * .5, h - S), l -= Math.max(0, S - (d - h));
		for (let e of y) e.y = l + h * e.depth;
	}
	for (let t = 0; t < 30; t++) {
		let t = !1;
		for (let n = 0; n < y.length; n++) for (let r = n + 1; r < y.length; r++) {
			let i = y[n], a = y[r], o = Math.abs(i.x - a.x), s = Math.abs(i.y - a.y), c = (i.w + a.w) / 2, l = (i.h + a.h) / 2;
			if (o >= c || s >= l) continue;
			let u = Math.max(o / c, s / l) * .96, d = i.day === e ? i : a.day === e ? a : null, f = d === i ? a : i, m = d && f.w * u * u >= g * .45;
			for (let e of m ? [f] : [i, a]) {
				let t = m ? u * u : u;
				e.w *= t, e.h = e.w * p, e.scale *= t;
			}
			t = !0;
		}
		if (!t) break;
	}
	return y;
}
var g = Object.fromEntries(Object.entries(/* @__PURE__ */ Object.assign({})).map(([e, t]) => [e.split("/").pop().replace(/\.webp$/, ""), t]));
function _(e, t, n) {
	let r;
	return Promise.race([e, new Promise((e, i) => {
		r = setTimeout(() => i(/* @__PURE__ */ Error(`${n} in ${t} s`)), t * 1e3);
	})]).finally(() => clearTimeout(r));
}
async function v(e, t, n) {
	try {
		return await _(e, t, n);
	} catch (e) {
		return console.warn(`export: ${n}: ${e instanceof Error ? e.message : String(e)}; the fallback stands in`), null;
	}
}
async function y(e) {
	if (!e) return null;
	try {
		return await createImageBitmap(await (await fetch(e)).blob());
	} catch {
		return null;
	}
}
async function b(e, n, o, l, u, d = null, f = null, p, m, h = null) {
	let _ = e.day, b = (t) => n.filter((e) => e.day === t).sort((t, n) => Number(!!n.posted) - Number(!!t.posted) || Number(n.place === e.place) - Number(t.place === e.place)), x = Array.from({ length: 30 }, (e, t) => b(t + 1)[0]?.challenge ?? c[t + 1] ?? ""), S = e.clip?.ringThumbs ?? {}, w = (t) => S[String(t)] && g[S[String(t)]] ? S[String(t)] : (t === _ ? e : b(t)[0])?.id ?? "", T = await Promise.all(Array.from({ length: 30 }, (e, t) => !h && t + 1 <= _ ? y(g[w(t + 1)]) : Promise.resolve(null))), E = await (async () => {
		try {
			let e = new Image();
			return e.src = "/brand/maptheclouds-mark-light.svg", await e.decode(), await createImageBitmap(e, {
				resizeWidth: 600,
				resizeHeight: 140
			});
		} catch {
			return null;
		}
	})(), D = null, O = [];
	if (m) {
		let t = m.scale ?? 1, { globeStill: n } = await import("./still-D9lZcGm1.js"), r = await v(n({
			width: m.w * t,
			height: m.h * t,
			when: m.when,
			lng: o[0],
			lat: o[1],
			radiusPx: l / 2 * t,
			cy: m.h * C * t,
			cities: m.cities,
			focus: e.place,
			accent: "#ff6a00"
		}), 25, "the end card globe still");
		r && (D = r.image, O = r.labels.map((e) => ({
			name: e.name,
			x: e.x / t,
			y: e.y / t,
			focus: e.focus
		})));
	}
	let k = D ? null : await v(s("/", o[0], o[1], Math.round(l)), 15, "the end card disc"), A = null;
	if (_ === 30 && t === "public" && p && !h) {
		let e = /* @__PURE__ */ new Map();
		for (let t = 1; t <= 30; t++) {
			let r = n.filter((e) => e.day === t);
			e.set(t, [...new Set(r.flatMap((e) => i(p(e))))]);
		}
		A = { lines: r(e).map((e) => ({
			label: a.find((t) => t.id === e.id)[u],
			days: e.days
		})) };
	}
	return {
		day: _,
		lang: u,
		sky: D,
		labels: O,
		globe: k,
		thumbs: T,
		themes: x,
		weight: d,
		source: f,
		constellation: A,
		logo: E,
		...h ? { app: h } : {}
	};
}
function x(e, t) {
	let n = e.width;
	if (!n || t < 0 || t >= e.height) return null;
	let r = new OffscreenCanvas(n, 1).getContext("2d", { willReadFrequently: !0 });
	r.drawImage(e, 0, -Math.round(t));
	let i = r.getImageData(0, 0, n, 1).data, a = -1, o = -1;
	for (let e = 0; e < n; e++) i[e * 4 + 3] > 8 && (a < 0 && (a = e), o = e);
	return a <= 0 || o >= n - 1 ? null : (o - a + 1) / 2;
}
var S = (e, t, n) => n === "9x16" ? e * .46 : t * .34, C = .42;
function w(e, t, n, r, i = 1) {
	return h(e, 0, t, n, 0, !1, r === "9x16" ? {
		base: t * .13,
		cy: .42,
		rx: .3,
		ry: .12,
		bottom: Math.min(.62, i)
	} : {
		base: n * .085,
		cy: .42,
		rx: .4,
		ry: .26,
		bottom: Math.min(.74, i)
	}).map((t) => ({
		...t,
		state: u(t.day, e)
	})).sort((e, t) => e.depth - t.depth);
}
function T(t, n, r, i, a, s) {
	let c = i === "9x16", l = e(i), u = Math.max(13, Math.round(c ? n * .03 : r * .02)), d = Math.max(12, Math.round(c ? n * .016 : r * .0125)), f = r * l.top, p = n * (1 - 2 * Math.max(l.left, l.right));
	t.font = `400 ${d}px ${s.ui}`;
	let m = [];
	for (let e of o(a).split(" ")) {
		let n = m[m.length - 1];
		n !== void 0 && t.measureText(`${n} ${e}`).width <= p ? m[m.length - 1] = `${n} ${e}` : m.push(e);
	}
	let h = f + u * 1.6;
	return {
		titleSize: u,
		titleY: f,
		creditSize: d,
		creditY: h,
		lines: m,
		lead: d * 1.35,
		room: p,
		bottom: h + m.length * d * 1.35
	};
}
var E = {
	ring: 1,
	text: 1,
	thumb: 1
};
function D(e, t, n, r = 2) {
	let i = [], a = "";
	for (let o of e.split(/\s+/)) {
		let e = a ? `${a} ${o}` : o;
		a && n(e) > t && i.length < r - 1 ? (i.push(a), a = o) : a = e;
	}
	return a && i.push(a), i;
}
function O(t, r, i, a, o, s) {
	let c = a === "9x16", l = e(a, o.captions), u = l.left * r, f = r - l.right * r, p = i - l.bottom * i, m = r / 2, h = [], g = Math.round(c ? r * .024 : i * .017), _ = `400 ${g}px ${s.mono}`;
	t.font = _;
	let v = c ? Math.round(r * .0205) : g, y = `400 ${v}px ${s.mono}`;
	t.font = y;
	let b = (e) => t.measureText(e).width, x = Math.min(r * .44, f - u), S = o.source && b(o.source) <= x ? x : f - u, C = o.source ? n(o.source, S, b) : [], w = o.source && C.length > 2 ? ((e) => e.split(" ").reduce((e, t) => {
		let n = e[e.length - 1];
		return n !== void 0 && b(`${n} ${t}`) <= S ? e[e.length - 1] = `${n} ${t}` : e.push(t), e;
	}, []))(o.source) : C, T = w.length ? Math.min(Math.max(...w.map((e) => t.measureText(e).width)), S) : 0;
	t.font = _;
	let E = o.weight ? Math.min(t.measureText(o.weight).width, f - u) : 0, O = !w.length || !o.weight || w.length === 1 && u + E + g * 2 <= f - T, k = g * 1.2, A = v * 1.2;
	w.forEach((e, t) => h.push({
		text: e,
		font: y,
		x: f,
		y: p - (w.length - 1 - t) * A,
		align: "right",
		baseline: "bottom",
		max: S,
		alpha: .6
	})), o.weight && h.push({
		text: o.weight,
		font: _,
		x: u,
		y: O ? p : p - A * w.length,
		align: "left",
		baseline: "bottom",
		max: O ? r * .5 : f - u,
		alpha: .6
	});
	let j = O ? p - Math.max(k, A * w.length) : p - A * w.length - k, M = Math.min(r, i) * .0236, N = 600 / 140 * M, P = o.logo ? {
		x: u,
		y: (o.weight ? j - .4 * g : p) - M,
		w: N,
		h: M
	} : null, F = Math.min(j, P?.y ?? j), I = F;
	if (o.cartouche) {
		let e = Math.max(g, Math.round(18 / 1080 * Math.min(r, i))), n = Math.round(e * 1.12), l = e * 1.32, d = `400 ${e}px ${s.mono}`, p = `500 ${n}px ${s.ui}`, m = c || a === "4x5" ? f - u : Math.min(f - u, r * .5), v = (e, n, r) => (t.font = n, D(e, m, (e) => t.measureText(e).width, r)), y = [...v(o.cartouche.title, p, 2).map((e) => ({
			text: e,
			font: p,
			lead: n * 1.3,
			alpha: .92
		})), ...o.cartouche.lines.flatMap((e) => v(e, d, 2)).map((e) => ({
			text: e,
			font: d,
			lead: l,
			alpha: .62
		}))], b = F - (P ? .9 * g : .5 * g);
		for (let e of [...y].reverse()) h.push({
			text: e.text,
			font: e.font,
			x: u,
			y: b,
			align: "left",
			baseline: "bottom",
			max: m,
			alpha: e.alpha
		}), b -= e.lead;
		I = b, t.font = _;
	}
	let L = Math.min(j, P?.y ?? j, I) - (c ? r * .03 : i * .025), R = 2 * Math.min(m - u, f - m), z = Math.round(c ? r * .075 : i * .06), B = [], V = [{
		text: d(o.day, o.lang),
		font: `600 ${z}px ${s.display || s.ui}`,
		off: 0
	}];
	if (o.app) {
		let e = Math.round(c ? r * .052 : i * .042), n = `600 ${e}px ${s.display || s.ui}`;
		t.font = n, V = D(o.app.title, R, (e) => t.measureText(e).width, 2).map((t, r) => ({
			text: t,
			font: n,
			off: r * e * 1.15
		})), t.font = _;
	}
	let H = V[V.length - 1].off, U = Math.max(0, ...B.map((e) => H + e.off + e.size * .25)), W = Math.min(c ? i * .7 : i * .8, L - U);
	for (let e of V) h.push({
		text: e.text,
		font: e.font,
		x: m,
		y: W + e.off,
		align: "center",
		baseline: "alphabetic",
		max: R,
		alpha: 1
	});
	if (o.app) for (let e of B) e.off += H;
	for (let e of B) h.push({
		text: e.text,
		font: e.font,
		x: m,
		y: W + e.off,
		align: "center",
		baseline: "alphabetic",
		max: R,
		alpha: e.alpha
	});
	return {
		lines: h,
		logo: P,
		ringBottom: (W - z * .9 - (c ? r * .03 : i * .02)) / i
	};
}
function k(e, t, n, r, i, a) {
	let o = t / 2, s = n * C, c = n / 2 + (s - n / 2) * a.e, l = S(t, n, r) / 2;
	e.save(), e.translate(o, c), e.scale(a.scale, a.scale), e.translate(-o, -s), e.beginPath(), e.arc(o, s, l + 1, 0, Math.PI * 2), e.clip(), i.sky ? e.drawImage(i.sky, 0, 0, t, n) : i.globe && e.drawImage(i.globe, o - l, s - l, l * 2, l * 2), e.restore();
}
function A(e, t, n, r, i, a, o, s = E) {
	let c = r === "9x16";
	if (s.globe) {
		k(e, t, n, r, a, s.globe);
		return;
	}
	e.save(), a.sky ? e.drawImage(a.sky, 0, 0, t, n) : (e.fillStyle = "#03060c", e.fillRect(0, 0, t, n));
	let u = O(e, t, n, r, a, o), d = t / 2, f = n * C, p = a.app ? [] : w(a.day, t, n, r, u.ringBottom), m = S(t, n, r) / 2, h = (t) => {
		let n = Math.min(Math.abs(t.day - a.day), 30 - Math.abs(t.day - a.day)) / 15, r = Math.min(1, Math.max(0, (s.ring - .5 * n) / .5));
		if (r <= 0) return;
		let i = .85 + .15 * r, c = t.w * i, l = t.h * i, u = t.x - c / 2, d = t.y - l / 2, f = (.75 + .25 * ((t.depth + 1) / 2)) * r;
		e.globalAlpha = f, e.fillStyle = "#0b1220", e.fillRect(u, d, c, l);
		let p = a.thumbs[t.day - 1], m = t.state === "current" ? s.thumb : 1;
		if (t.state !== "future" && p && m > 0) {
			let t = Math.max(c / p.width, l / p.height), n = p.width * t, r = p.height * t;
			e.save(), e.globalAlpha = f * m, e.beginPath(), e.rect(u, d, c, l), e.clip(), e.drawImage(p, u + (c - n) / 2, d + (l - r) / 2, n, r), e.restore();
		}
		e.lineWidth = t.state === "current" ? Math.max(2, c * .025) : 1, e.strokeStyle = t.state === "current" ? o.accent : t.state === "past" ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.28)", e.strokeRect(u, d, c, l), e.textAlign = "center", e.textBaseline = "middle", t.state === "future" ? (e.fillStyle = "rgba(255,255,255,0.7)", e.font = `600 ${Math.round(l * .36)}px ${o.mono}`, e.fillText(String(t.day), t.x, d + l * .38), e.font = `400 ${Math.max(8, Math.round(l * .14))}px ${o.ui}`, e.fillText(a.themes[t.day - 1] ?? "", t.x, d + l * .76, c * .92)) : (e.fillStyle = "rgba(3,6,12,0.7)", e.fillRect(u, d, c * .22, l * .26), e.fillStyle = "#ffffff", e.font = `600 ${Math.round(l * .18)}px ${o.mono}`, e.fillText(String(t.day), u + c * .11, d + l * .13)), e.globalAlpha = 1;
	};
	for (let e of p) e.depth < 0 && h(e);
	a.sky ? (e.save(), e.beginPath(), e.arc(d, f, m + 1, 0, Math.PI * 2), e.clip(), e.drawImage(a.sky, 0, 0, t, n), e.restore()) : a.globe && e.drawImage(a.globe, d - m, f - m, m * 2, m * 2);
	for (let e of p) e.depth >= 0 && h(e);
	if (a.labels?.length && (s.labels ?? 1) > 0 && (e.save(), e.globalAlpha = s.labels ?? 1, M(e, t, n, r, a.labels, o), e.restore()), a.sky) {
		let i = T(e, t, n, r, a.lang, o);
		e.save(), e.textAlign = "center", e.textBaseline = "top", e.fillStyle = "#ffffff", e.shadowColor = "#03060c", e.font = `400 ${i.titleSize}px ${o.mono}`, a.app || j(e, `${(.22 * i.titleSize).toFixed(1)}px`, () => {
			for (let t of [8, 4]) e.shadowBlur = t, e.fillText(l, d, i.titleY);
		}), e.font = `400 ${i.creditSize}px ${o.ui}`, e.fillStyle = "#e6edf5", e.shadowBlur = 4, i.lines.forEach((t, n) => e.fillText(t, d, i.creditY + n * i.lead, i.room)), e.restore();
	}
	if (a.constellation && !a.app) {
		let r = Math.min(1, i / 1.2) * s.ring, l = new Map(p.map((e) => [e.day, e]));
		e.save(), e.lineWidth = Math.max(1, t * .0012), a.constellation.lines.forEach((i, a) => {
			let s = i.days.map((e) => l.get(e)).filter((e) => !!e);
			s.length < 2 || (e.globalAlpha = .28 * r, e.strokeStyle = a % 2 ? "#8fb8e0" : "#ff952f", e.beginPath(), s.forEach((t, n) => n ? e.lineTo(t.x, t.y) : e.moveTo(t.x, t.y)), e.stroke(), e.globalAlpha = .85 * r, e.fillStyle = e.strokeStyle, e.font = `500 ${Math.round(c ? t * .022 : n * .016)}px ${o.ui}`, e.textAlign = "left", e.fillText(i.label, s[0].x + 6, s[0].y - 6));
		}), e.restore();
	}
	let g = s.text;
	e.fillStyle = "#ffffff";
	for (let t of u.lines) e.globalAlpha = t.alpha * g, e.font = t.font, e.textAlign = t.align, e.textBaseline = t.baseline, e.fillText(t.text, t.x, t.y, t.max);
	a.logo && u.logo && (e.globalAlpha = .54 * g, e.drawImage(a.logo, u.logo.x, u.logo.y, u.logo.w, u.logo.h)), e.globalAlpha = 1, e.restore();
}
function j(e, t, n) {
	e.save(), e.letterSpacing = t, n(), e.restore();
}
function M(e, t, n, r, i, a) {
	let o = Math.max(12, Math.round(r === "9x16" ? t * .024 : n * .0148)), s = o / 16;
	e.save(), e.font = `500 ${o}px ${a.ui}`, e.textBaseline = "middle";
	for (let n of i) {
		let r = e.createRadialGradient(n.x, n.y, 5 * s, n.x, n.y, 11 * s);
		r.addColorStop(0, "rgba(255,106,0,0.55)"), r.addColorStop(1, "rgba(255,106,0,0)"), e.fillStyle = r, e.beginPath(), e.arc(n.x, n.y, 11 * s, 0, Math.PI * 2), e.arc(n.x, n.y, 5 * s, 0, Math.PI * 2, !0), e.fill();
		let i = 0;
		j(e, `${(.08 * o).toFixed(1)}px`, () => {
			i = e.measureText(n.name).width;
		});
		let a = n.x + 10 * s + i > t - 8 * s;
		e.textAlign = a ? "right" : "left";
		let c = a ? n.x - 10 * s : n.x + 10 * s;
		e.fillStyle = "#f2f6fb", e.shadowColor = "#03060c", j(e, `${(.08 * o).toFixed(1)}px`, () => {
			for (let t of [
				6,
				3,
				2
			]) e.shadowBlur = t * s, e.fillText(n.name, c, n.y);
		}), e.shadowBlur = 0;
	}
	e.restore();
}
export { C as END_GLOBE_CY, A as drawEndCard, S as endGlobePx, x as globeWidthOn, b as prepareEndCard };
