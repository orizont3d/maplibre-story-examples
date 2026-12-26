import { n as e, t } from "./viewshed-_XRtg9jG.js";
async function n(n, r, i, a, o, s = 15, c) {
	let l = Math.min(s, c ?? (r >= 512 ? 9 : 10)), u = o / (111.32 * Math.cos(a * Math.PI / 180)), d = o / 110.54, f = t(i - u, a + d, l), p = t(i + u, a - d, l), m = /* @__PURE__ */ new Map(), h = [];
	for (let t = Math.floor(f.x); t <= Math.floor(p.x); t++) for (let r = Math.floor(f.y); r <= Math.floor(p.y); r++) h.push((async () => {
		try {
			let i = await fetch(n.replace("{z}", String(l)).replace("{x}", String(t)).replace("{y}", String(r)));
			if (!i.ok) return;
			let a = await createImageBitmap(await i.blob(), {
				colorSpaceConversion: "none",
				premultiplyAlpha: "none"
			}), o = new OffscreenCanvas(a.width, a.height).getContext("2d", { willReadFrequently: !0 });
			o.drawImage(a, 0, 0);
			let s = o.getImageData(0, 0, a.width, a.height).data, c = new Float32Array(a.width * a.height);
			for (let t = 0; t < c.length; t++) c[t] = e(s[t * 4], s[t * 4 + 1], s[t * 4 + 2]);
			m.set(`${t}/${r}`, {
				w: a.width,
				h: c
			});
		} catch {}
	})());
	await Promise.all(h);
	let g = 2 ** l;
	return (e, t) => {
		let n = (e + 180) / 360 * g, r = (1 - Math.asinh(Math.tan(t * Math.PI / 180)) / Math.PI) / 2 * g, i = m.get(`${Math.floor(n)}/${Math.floor(r)}`);
		if (!i) return null;
		let a = Math.min(i.w - 1, Math.floor(n % 1 * i.w)), o = Math.min(i.w - 1, Math.floor(r % 1 * i.w));
		return i.h[o * i.w + a];
	};
}
export { n as t };
