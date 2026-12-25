import { Vr as e, r as t } from "./fx-BVC9kUCe.js";
import { t as n } from "./maplibre-gl-DSJk2B9l.js";
import { i as r, n as i, r as a } from "./relief-analysis-CC7hveW9.js";
var o = !1;
function s() {
	o || (o = !0, n("odrelief", async (e, t) => {
		let n = new URL(e.url.replace("odrelief://", "http://x/")), [, o, s, c, l] = n.pathname.split("/"), u = n.searchParams.get("src").replace("{z}", s).replace("{x}", c).replace("{y}", l), d = await fetch(u, { signal: t.signal });
		if (!d.ok) throw Error(`terrain tile ${d.status}`);
		let f = await createImageBitmap(await d.blob()), p = new OffscreenCanvas(f.width, f.height), m = p.getContext("2d", { willReadFrequently: !0 });
		m.drawImage(f, 0, 0);
		let h = m.getImageData(0, 0, f.width, f.height), g = new Float32Array(f.width * f.height);
		for (let e = 0; e < g.length; e++) g[e] = a(h.data[e * 4], h.data[e * 4 + 1], h.data[e * 4 + 2]);
		return h.data.set(i(o, g, f.width, f.height, r(+s, +l, f.width), +s, [+c * f.width, +l * f.height])), m.putImageData(h, 0, 0), { data: await (await p.convertToBlob({ type: "image/png" })).arrayBuffer() };
	}));
}
function c(n, r, i) {
	let a = t(i).relief, o = r.sources.terrain, c = e.includes(a.mode) ? a.mode : null, l = "fx:relief-analysis";
	n.getLayer(l) && n.removeLayer(l);
	for (let t of e) n.getSource(`relief-${t}`) && t !== c && n.removeSource(`relief-${t}`);
	if (!c || !o) return;
	s();
	let u = `relief-${c}`;
	n.getSource(u) || n.addSource(u, {
		type: "raster",
		tiles: [`odrelief://${c}/{z}/{x}/{y}?src=${encodeURIComponent(o.url)}`],
		tileSize: 256,
		maxzoom: 15
	});
	let d = n.getStyle().layers.find((e) => e.type === "line")?.id;
	n.addLayer({
		id: l,
		type: "raster",
		source: u,
		paint: {
			"raster-opacity": a.opacity,
			"raster-resampling": "nearest"
		}
	}, d);
}
export { c as setReliefAnalysis };
