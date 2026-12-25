import { i as e } from "./hud-Uc0jy8PL.js";
import { a as t, o as n } from "./globe-math-Cbq0OgZm.js";
import { i as r, n as i, r as a, t as o } from "./globe-skin-DMHpoiUl.js";
var s = { enabled: !1 };
async function c(e) {
	let t = await createImageBitmap(await (await fetch(e)).blob()), n = new OffscreenCanvas(t.width, t.height).getContext("2d");
	return n.drawImage(t, 0, 0), {
		w: t.width,
		h: t.height,
		data: n.getImageData(0, 0, t.width, t.height).data
	};
}
function l(e, t, n, r) {
	let i = (t + 180) / 360 * e.w - .5, a = Math.min(e.h - 1, Math.max(0, (90 - n) / 180 * e.h - .5)), o = Math.floor(i), s = Math.floor(a), c = i - o, l = a - s, u = (o % e.w + e.w) % e.w, d = (u + 1) % e.w, f = Math.min(e.h - 1, s + 1), p = [];
	for (let t = 0; t < r; t++) {
		let n = (n, r) => e.data[(r * e.w + n) * 4 + t], r = n(u, s) + (n(d, s) - n(u, s)) * c, i = n(u, f) + (n(d, f) - n(u, f)) * c;
		p.push((r + (i - r) * l) / 255);
	}
	return p;
}
async function u(u, d, f, p, m = {}) {
	try {
		let [h, g, _, v] = await Promise.all([
			c(`${u}textures/earth-day.jpg`),
			c(`${u}textures/night.jpg`),
			c(`${u}textures/earth-night-glow.jpg`),
			s.enabled ? c(`${u}textures/earth-water.png`) : null
		]), y = a(m.warm ?? o.warm), b = a(m.rim ?? o.rim), x = m.when ? t(m.when) : i(d, f), S = n(x.lng, x.lat), C = Math.max(16, Math.round(p)), w = new OffscreenCanvas(C, C), T = w.getContext("2d"), E = T.createImageData(C, C);
		for (let t = 0; t < C; t++) for (let i = 0; i < C; i++) {
			let a = (i + .5) / C * 2 - 1, s = 1 - (t + .5) / C * 2, c = e(a, s, d, f);
			if (!c) continue;
			let u = n(c[0], c[1]), p = u[0] * S[0] + u[1] * S[1] + u[2] * S[2], m = Math.sqrt(Math.max(0, 1 - a * a - s * s)), x = r(l(h, c[0], c[1], 3), l(g, c[0], c[1], 3), l(_, c[0], c[1], 1)[0], p, m, y, b, o.lightsGlow, v ? l(v, c[0], c[1], 1)[0] : 0), w = (t * C + i) * 4;
			E.data[w] = x[0] * 255, E.data[w + 1] = x[1] * 255, E.data[w + 2] = x[2] * 255, E.data[w + 3] = 255 * Math.min(1, (1 - Math.hypot(a, s)) * C * .5);
		}
		T.putImageData(E, 0, 0);
		let D = Math.max(1.5, C * .015), O = T.createRadialGradient(C / 2, C / 2, D, C / 2, C / 2, D * 3.2);
		return O.addColorStop(0, "rgba(255,106,0,0.55)"), O.addColorStop(1, "rgba(255,106,0,0)"), T.fillStyle = O, T.beginPath(), T.arc(C / 2, C / 2, D * 3.2, 0, Math.PI * 2), T.fill(), T.beginPath(), T.arc(C / 2, C / 2, D, 0, Math.PI * 2), T.fillStyle = "#ff6a00", T.fill(), w;
	} catch {
		return null;
	}
}
export { u as t };
