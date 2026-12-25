import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { o as n, r } from "./pixel-cloud-zAUZ9qtk.js";
import { n as i } from "./settle-wait-1LOfbh81.js";
import "./point-look-DnJFUSe7.js";
var a = [
	"===",
	"!==",
	"==",
	"!=",
	"<=",
	">=",
	"<",
	">"
];
function o(e, t) {
	let n = e.trim(), r = /^\$\{(?:feature\['([^']+)'\]|([A-Za-z_][A-Za-z0-9_]*))\}$/.exec(n);
	if (r) {
		let e = t[r[1] ?? r[2]];
		return e === void 0 ? null : e;
	}
	if (n === "true") return !0;
	if (n === "false") return !1;
	if (/^-?\d+(\.\d+)?$/.test(n)) return Number(n);
	let i = /^'([^']*)'$|^"([^"]*)"$/.exec(n);
	if (i) return i[1] ?? i[2];
	throw Error(`style: cannot read "${n}"`);
}
function s(e, t) {
	for (let n of a) {
		let r = e.indexOf(n);
		if (r < 0) continue;
		let i = o(e.slice(0, r), t), a = o(e.slice(r + n.length), t), s = i === null ? 0 : i, c = a === null ? 0 : a;
		switch (n) {
			case "===":
			case "==": return s === c;
			case "!==":
			case "!=": return s !== c;
			case "<=": return s <= c;
			case ">=": return s >= c;
			case "<": return s < c;
			case ">": return s > c;
		}
	}
	let n = o(e, t);
	return n === !0 || typeof n == "number" && n !== 0;
}
function c(e, t) {
	let n = e.trim().replace(/^"(.*)"$/, "$1");
	return n === "true" || n !== "false" && n.split("||").some((e) => e.split("&&").every((e) => s(e.trim(), t)));
}
function l(e) {
	let t = e.trim(), n = /color\s*\(\s*['"]#([0-9a-fA-F]{6})['"]\s*(?:,\s*[0-9.]+\s*)?\)/.exec(t) ?? /^#([0-9a-fA-F]{6})$/.exec(t);
	if (n) return `#${n[1].toLowerCase()}`;
	let r = /^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*[0-9.]+\s*)?\)$/.exec(t);
	return r ? `#${[
		r[1],
		r[2],
		r[3]
	].map((e) => Math.min(255, Number(e)).toString(16).padStart(2, "0")).join("")}` : null;
}
function u(e, t) {
	for (let [n, r] of e.color?.conditions ?? []) if (c(n, t)) return l(r) ?? "#ffffff";
	return "#ffffff";
}
function d(e, t, n) {
	let r = [];
	for (let i of t.values) for (let a of n.values) r.push(u(e, {
		[t.name]: i,
		[n.name]: a
	}));
	return r;
}
var f = /* @__PURE__ */ new Map();
function p(t) {
	let n = f.get(t);
	return n || (n = fetch(e(t)).then((e) => e.ok ? e.json() : Promise.reject(/* @__PURE__ */ Error(`${e.status}`))).then((e) => d(e, {
		name: "height_source",
		values: Array.from({ length: 10 }, (e, t) => t)
	}, {
		name: "classification",
		values: [
			2,
			6,
			64,
			5,
			65,
			66
		]
	})).catch((e) => (console.error(`pixel cloud: the style ${t} could not be read (${e instanceof Error ? e.message : e}); its colors are white`), null)), f.set(t, n)), n;
}
var m = "tiles-gl-pixel-cloud", h = /* @__PURE__ */ new WeakMap(), g = "pixel-cloud-dem", _ = "pixel-cloud-dem-hs", v = "fx:pixel-cloud-hillshade";
function y(t, n) {
	if (!n.enabled || !n.url) {
		t.getTerrain()?.source === g && t.setTerrain(null), t.getLayer(v) && t.removeLayer(v);
		return;
	}
	let r = `pmtiles://${e(n.url)}`;
	if (t.getSource(g) || t.addSource(g, {
		type: "raster-dem",
		url: r,
		encoding: "terrarium",
		tileSize: 512
	}), n.hillshade > 0 && !t.getLayer(v)) {
		t.getSource(_) || t.addSource(_, {
			type: "raster-dem",
			url: r,
			encoding: "terrarium",
			tileSize: 512
		});
		let e = t.getStyle()?.layers.find((e) => e.type !== "background")?.id;
		t.addLayer({
			id: v,
			type: "hillshade",
			source: _,
			paint: {
				"hillshade-exaggeration": n.hillshade,
				"hillshade-shadow-color": "#000000",
				"hillshade-highlight-color": "#3a4654",
				"hillshade-accent-color": "#0b1016",
				"hillshade-illumination-anchor": "map"
			}
		}, e);
	}
	let i = t.getTerrain();
	(i?.source !== g || i.exaggeration !== 1) && t.setTerrain({
		source: g,
		exaggeration: 1
	});
}
var b = /* @__PURE__ */ new WeakMap();
function x(e) {
	let t = e.getStyle();
	if (t) for (let n of t.layers) n.id === "tiles-gl-pixel-cloud" || n.type !== "fill-extrusion" && n.type !== "custom" || e.getLayoutProperty(n.id, "visibility") !== "none" && e.setLayoutProperty(n.id, "visibility", "none");
}
function S(e, t) {
	let n = b.get(e);
	if (!t) {
		n && (n(), b.delete(e));
		return;
	}
	if (x(e), n) return;
	let r = () => x(e);
	e.on("styledata", r), b.set(e, () => e.off("styledata", r));
}
async function C(a, o) {
	let s = n(t(o).pixelCloud);
	a.getStyle() && S(a, s.enabled && s.onlyCloud), a.getStyle() && y(a, s.enabled ? s.terrain : {
		enabled: !1,
		url: "",
		hillshade: 0
	});
	let c = h.get(a);
	if (!s.enabled || !s.url) {
		c && (a.getLayer("tiles-gl-pixel-cloud") && a.removeLayer(m), c.off(), c.layer.dispose(), h.delete(a), r(null));
		return;
	}
	let l = e(s.url);
	if (c && c.layer.url === l) {
		c.layer.setLook(s), a.getLayer("tiles-gl-pixel-cloud") || a.addLayer(c.layer);
		return;
	}
	c && (a.getLayer("tiles-gl-pixel-cloud") && a.removeLayer(m), c.off(), c.layer.dispose(), h.delete(a));
	let { PixelCloudLayer: u } = await import("./pixel-cloud-layer-TYrNa1Q0.js");
	if (h.get(a) || !a.getStyle()) return;
	let d = new u({
		id: "pixel-cloud",
		kind: "3dtiles",
		url: l,
		provenance: { source: "MApN orthophoto 1:5000 (2017-2020) pixels at modeled heights (GLO-30, buildings height cascade): pipeline/day29_particles.py" },
		license: {
			name: "CC-BY-4.0 (photo); Copernicus (GLO-30); ODbL-1.0 (footprints)",
			tier: "A"
		}
	}, s);
	a.addLayer(d);
	let f = !s.style;
	s.style && p(s.style).then((e) => {
		f = !0, e && d.setStyleColors(e);
	}), h.set(a, {
		layer: d,
		off: i(a, "tiles3d:pixel-cloud", () => d.pending() || !f)
	}), r(() => a.triggerRepaint());
}
export { C as applyPixelCloud };
