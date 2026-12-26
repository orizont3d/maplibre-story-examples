import { t as e } from "./data-12-ixFeH.js";
import { r as t } from "./fx-C6A3OkC5.js";
import { a as n } from "./streets-8PL3bRzj.js";
import { d as r, s as i } from "./disc-clip-CGte5u5q.js";
import { t as a } from "./building-pick-BTwEGE-e.js";
var o = "three:shop-signs", s = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new WeakMap();
async function d(d, f, p) {
	let m = t(p).shopSigns, h = `${f.id}|${p.id}|${JSON.stringify(m)}`;
	if (m.enabled && c.get(d) === h && d.getLayer(o)) return;
	c.set(d, h);
	let g = s.get(d);
	if (g && (d.off("idle", g), s.delete(d)), !m.enabled || !f.sources.shops) {
		d.getLayer(o) && d.removeLayer(o), u.delete(d);
		return;
	}
	let _ = l.get(f.id);
	_ || (_ = ((await fetch(e(f.sources.shops.url)).then((e) => e.ok ? e.json() : null).catch(() => null))?.features ?? []).filter((e) => e.properties?.name).map((e) => ({
		at: e.geometry.coordinates,
		name: e.properties.name
	})), l.set(f.id, _));
	let { ShopSignsLayer: v } = await import("./shop-signs-layer-CYEZR2Ku.js");
	if (!d.getStyle()) return;
	let y = d.getLayer(o) ? u.get(d) : void 0;
	y || (y = new v(m.board || p.palette.bg, m.ink || p.palette.ink), d.addLayer(y, n(d)), u.set(d, y));
	let b = _, x = y, S = () => {
		if (d.getZoom() < m.minZoom) {
			x.set([0, 0], []);
			return;
		}
		let e = a.filter((e) => d.getLayer(e)), n = d.getBounds(), o = d.getCenter(), s = i(t(p)), c = b.filter((e) => n.contains(e.at) && r(s, e.at[0], e.at[1])).sort((e, t) => Math.hypot(e.at[0] - o.lng, e.at[1] - o.lat) - Math.hypot(t.at[0] - o.lng, t.at[1] - o.lat)).slice(0, 80), l = [];
		for (let t of c) {
			let n = d.project(t.at), r = (e.length ? d.queryRenderedFeatures([n.x, n.y], { layers: e })[0] : void 0)?.geometry, i = r?.type === "Polygon" ? r.coordinates[0] : r?.type === "MultiPolygon" ? r.coordinates[0][0] : null;
			i && l.push({
				name: t.name,
				at: t.at,
				ring: i
			});
		}
		x.set([o.lng, o.lat], l);
	};
	s.set(d, S), d.on("idle", S), S();
}
export { d as setShopSigns };
