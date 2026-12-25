import { a as e } from "./series-cards-DVKHJZNp.js";
import { O as t, R as n, j as r, t as i } from "./draw-cards-DWGJeXox.js";
import { I as a, N as o, x as s } from "./clip-layout-DFXpm0B6.js";
function c(n, i, c, l, u, d, f, p) {
	let m = e(c), h = o(i, c), g = m.left * n, _ = n - m.right * n, v = m.top * i, y = c === "9x16", b = s(n, i), x = Math.max(b, (y ? 2.1 : 1.7) * h), S = Math.max(b, (y ? 7.2 : 4.8) * h), C = 2.2 * h, w = c === "16x9" ? Math.min(_ - g, .5 * n) : _ - g, T = !!f.ornament, E = f.ornament ? r(n, i) : 0, D = E && !T ? E + 1.32 * h : 0, O = T ? `600 ${x * 1.25}px ${t}` : `600 ${x}px ${f.mono}`, k = `600 ${S}px ${f.display ?? f.ui}`, A = a(u, k, w - 2 * C - D, d);
	if (A.length > 1) {
		let e = (w - 2 * C - D) * .3, t = w - 2 * C - D;
		for (let n = 0; n < 16; n++) {
			let n = (e + t) / 2;
			a(u, k, n, d).length > A.length ? e = n : t = n;
		}
		A = a(u, k, t, d);
	}
	let j = S * 1.15, M = Math.max(b, S * .5), N = `500 ${M}px ${f.ui}`, P = M * 1.3, F = p ? a(p, N, Math.max(...A.map((e) => d(e, k)), (w - 2 * C) * .6), d) : [], I = Math.max(d(l, O), ...A.map((e) => d(e, k)), ...F.map((e) => d(e, N))), L = T ? w : Math.min(w, I + 2 * C + D), R = F.length ? .9 * h + F.length * P : 0, z = T ? E + 1.4 * h : 0, B = T && c === "16x9" ? (n - L) / 2 : g, V = z + C + x * 1.3 + 1.2 * h + A.length * j + R + C, H = v + z + C + x * 1.3 + 1.2 * h, U = H + A.length * j + .9 * h;
	return {
		...F.length ? { dek: {
			lines: F.map((e, t) => ({
				text: e,
				y: U + t * P + (P - M) / 2
			})),
			font: N,
			size: M
		} } : {},
		card: {
			x: B,
			y: v,
			w: L,
			h: V,
			r: T ? 0 : .9 * h,
			pad: C
		},
		...T ? { menu: !0 } : {},
		...f.ornament ? { ornament: T ? {
			x: B + (L - E) / 2,
			y: v + C * .5,
			size: E,
			ink: f.ornament.ink
		} : {
			x: g + L - C - E,
			y: v + C * .8,
			size: E,
			ink: f.ornament.ink
		} } : {},
		eyebrow: {
			text: l,
			font: O,
			y: v + z + C,
			size: x
		},
		lines: A.map((e, t) => ({
			text: e,
			y: H + t * j + (j - S) / 2
		})),
		lineFont: k,
		lineSize: S
	};
}
function l(e, t, r, a, s, l, u, d = !0, f) {
	let p = c(t, r, a, s, l, (t, n) => (e.font = n, e.measureText(t).width), u, f), { x: m, y: h, w: g, h: _, r: v, pad: y } = p.card;
	if (e.save(), e.textBaseline = "top", p.menu) {
		let t = m + g / 2, i = o(r, a), s = Math.max(1, i * .1), c = (t) => {
			e.strokeStyle = "#2B3A42", e.lineWidth = s, e.beginPath(), e.moveTo(m, t), e.lineTo(m + g, t), e.stroke(), e.strokeStyle = "#D9CDB6", e.lineWidth = Math.max(.5, s / 2), e.beginPath(), e.moveTo(m, t + 4 * s), e.lineTo(m + g, t + 4 * s), e.stroke();
		};
		c(h), c(h + _ - 4 * s), e.textAlign = "center", e.font = p.eyebrow.font, e.fillStyle = u.accent, e.letterSpacing = `${(p.eyebrow.size * .2).toFixed(2)}px`, e.fillText(p.eyebrow.text.toUpperCase(), t, p.eyebrow.y, g - 2 * y), e.letterSpacing = "0px", e.font = p.lineFont, e.fillStyle = "#2B3A42";
		for (let n of p.lines) e.fillText(n.text, t, n.y, g - 2 * y);
		if (p.ornament && n(e, p.ornament.x, p.ornament.y, p.ornament.size, p.ornament.ink), p.dek) {
			e.font = p.dek.font, e.fillStyle = "#2B3A42";
			for (let n of p.dek.lines) e.fillText(n.text, t, n.y, g - 2 * y);
		}
		e.restore();
	} else {
		d && i(e, {
			x: m,
			y: h,
			w: g,
			h: _
		}, 1.5 * o(r, a), v), e.fillStyle = u.panel, e.beginPath(), e.roundRect(m, h, g, _, v), e.fill(), e.strokeStyle = u.border, e.lineWidth = Math.max(1, .1 * o(r, a)), e.beginPath(), e.roundRect(m, h, g, _, v), e.stroke(), e.font = p.eyebrow.font, e.fillStyle = u.accent, e.fillText(p.eyebrow.text, m + y, p.eyebrow.y, g - 2 * y), e.font = p.lineFont, e.fillStyle = u.text;
		for (let t of p.lines) e.fillText(t.text, m + y, t.y, g - 2 * y);
		if (p.ornament && n(e, p.ornament.x, p.ornament.y, p.ornament.size, p.ornament.ink), p.dek) {
			e.font = p.dek.font, e.fillStyle = u.secondary ?? u.text;
			for (let t of p.dek.lines) e.fillText(t.text, m + y, t.y, g - 2 * y);
		}
		e.restore();
	}
}
export { c as coverLayout, l as drawCover };
