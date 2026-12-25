import { t as e } from "./data-B5gVUXGp.js";
import { Fr as t, Ir as n, Lr as r, r as i } from "./fx-BVC9kUCe.js";
import { t as a } from "./maplibre-gl-DSJk2B9l.js";
import { n as o } from "./esm-BUcuXUhx.js";
var s = null, c = null, l = !1;
function u() {
	l || (l = !0, a("odlight", async (e) => {
		let [t, i, a] = e.url.replace("odlight://", "").split("?")[0].split("/").map(Number);
		if (!s || !c) return { data: /* @__PURE__ */ new ArrayBuffer(0) };
		let o = await s.tiles.getZxy(t, i, a);
		if (!o?.data) return { data: /* @__PURE__ */ new ArrayBuffer(0) };
		let l = await createImageBitmap(new Blob([o.data]), {
			premultiplyAlpha: "none",
			colorSpaceConversion: "none"
		}), u = new OffscreenCanvas(l.width, l.height), d = u.getContext("2d", { willReadFrequently: !0 });
		d.drawImage(l, 0, 0);
		let f = d.getImageData(0, 0, l.width, l.height), p = f.data;
		for (let e = 0; e < p.length; e += 4) {
			if (p[e + 3] === 0) continue;
			let [t, i, a, o] = n(r(p[e], p[e + 1], p[e + 2], c), c);
			p[e] = t, p[e + 1] = i, p[e + 2] = a, p[e + 3] = o;
		}
		return d.putImageData(f, 0, 0), { data: await (await u.convertToBlob({ type: "image/png" })).arrayBuffer() };
	}));
}
function d(n, r, a) {
	let l = i(a), d = "fx:relief-light", f = "fx:relief-lakes";
	for (let e of [d, f]) n.getLayer(e) && n.removeLayer(e);
	for (let e of [d, f]) n.getSource(e) && n.removeSource(e);
	let p = r.sources["relief-light"];
	if (l.relief.mode !== "light" || !p) return;
	let m = e(p.url);
	s?.url !== m && (s = {
		url: m,
		tiles: new o(m)
	}), c = l.reliefLight, u();
	let h = Object.values(c).map((e) => e.toFixed(2)).join(",");
	n.addSource(d, {
		type: "raster",
		tiles: [`odlight://{z}/{x}/{y}?k=${h}&p=${r.id}`],
		tileSize: 256,
		minzoom: 10,
		maxzoom: 12,
		bounds: void 0,
		attribution: r.credits[p.credit ?? "terrain"]?.text
	});
	let g = n.getStyle().layers.find((e) => e.type === "line")?.id;
	n.addLayer({
		id: d,
		type: "raster",
		source: d,
		paint: {
			"raster-opacity": l.relief.opacity,
			"raster-resampling": "linear"
		}
	}, g);
	let _ = r.sources["relief-lakes"];
	if (!c.lakes || !_) return;
	let v = n.getPaintProperty("water", "fill-color"), y = typeof v == "string" && v.startsWith("#") ? v : "#6fa8dc";
	n.addSource(f, {
		type: "geojson",
		data: e(_.url),
		attribution: r.credits[_.credit ?? "osm"]?.text
	}), n.addLayer({
		id: f,
		type: "fill",
		source: f,
		layout: { "fill-sort-key": ["get", "depth"] },
		paint: {
			"fill-color": [
				"match",
				["get", "depth"],
				0,
				t(y, 0, c.lakeDepth),
				1,
				t(y, 1, c.lakeDepth),
				2,
				t(y, 2, c.lakeDepth),
				3,
				t(y, 3, c.lakeDepth),
				t(y, 4, c.lakeDepth)
			],
			"fill-antialias": !0
		}
	}, g);
}
export { d as setReliefLight };
