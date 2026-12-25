import { t as e } from "./data-B5gVUXGp.js";
import { n as t } from "./esm-BUcuXUhx.js";
import { t as n } from "./road-effects-rvFU1T7k.js";
import { r, t as i } from "./pbf-ek21XMTG.js";
import { t as a } from "./terrain-heights-D671ZoIR.js";
import { _ as o, a as s, c, d as l, f as u, g as d, h as f, i as p, l as m, m as h, o as g, r as _, s as v, t as y, u as b, y as x } from "./voxels-CEwMN4fC.js";
var S = (e, t, n) => {
	let r = 2 ** n, i = t * Math.PI / 180;
	return [Math.floor((e + 180) / 360 * r), Math.floor((1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * r)];
};
async function C(e, t) {
	let n = await e.getHeader(), a = Math.max(n.minZoom, Math.min(14, n.maxZoom)), [o, s] = S(n.minLon, n.maxLat, a), [c, l] = S(n.maxLon, n.minLat, a), u = [];
	for (let n = s; n <= l; n++) for (let s = o; s <= c; s++) u.push((async () => {
		let o = await e.getZxy(a, s, n), c = [];
		if (!o?.data) return c;
		let l = new r(new i(new Uint8Array(o.data))).layers.buildings;
		for (let e = 0; l && e < l.length; e++) {
			let r = l.feature(e), i = r.properties, o = i.id === void 0 || i.id === null ? "" : String(i.id);
			if (!o) continue;
			let u = r.toGeoJSON(s, n, a).geometry, d = u.type === "Polygon" ? [u.coordinates] : u.type === "MultiPolygon" ? u.coordinates : [];
			for (let e of d) c.push({
				id: o,
				h: typeof i.h == "number" ? i.h : null,
				src: typeof i.h_src == "string" ? i.h_src : null,
				rings: e.map((e) => e.map((e) => t(e[0], e[1])))
			});
		}
		return c;
	})());
	return (await Promise.all(u)).flat();
}
var w = "three:voxels", T = "voxeli", E = 13, D = 20, O = 400, k = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new WeakMap(), j = /* @__PURE__ */ new WeakMap();
function M(n) {
	let r = k.get(n.id);
	return r || (r = (async () => {
		let r = n.sources?.buildings?.url;
		if (!r || !n.bbox) return null;
		let i = n.center, o = l(i), s = _(n.bbox, o), c = h(await C(new t(e(r)), o.toLocal)), u = n.sources?.terrain, d = null;
		if (u?.url) {
			let e = Math.max(s.x1, -s.x0, s.y1, -s.y0) / 1e3 + 1;
			try {
				d = await a(u.url, u.tileSize ?? 256, i[0], i[1], e, u.maxzoom, E);
			} catch {
				d = null;
			}
		}
		let p = m(f(s, D, o, d ?? (() => null)));
		return {
			center: i,
			world: {
				ground: p.ground,
				floor: p.floor,
				exaggeration: 1,
				bounds: s
			},
			base: c,
			classes: v(c.buildings),
			sizes: /* @__PURE__ */ new Map(),
			cache: /* @__PURE__ */ new Map()
		};
	})().catch(() => null), k.set(n.id, r), r.then((e) => {
		e || k.delete(n.id);
	})), r;
}
function N(e, t) {
	return (n, r, i) => {
		let a = u(i, t), l = o(n, r, a, e.world.bounds), d = e.sizes.get(a);
		if (!d) {
			let t = c(e.base, a);
			e.sizes.set(a, d = {
				raster: t,
				chunks: s(t)
			});
		}
		let f = l.map(([t, n]) => {
			let r = `${a}:${g(t, n)}`, i = e.cache.get(r);
			return i ? e.cache.delete(r) : i = p(a, t, n, e.world, d.chunks.get(g(t, n)), e.base.buildings), e.cache.set(r, i), i;
		});
		for (let t of e.cache.keys()) {
			if (e.cache.size <= O) break;
			e.cache.delete(t);
		}
		let m = l[0], h = l[l.length - 1];
		return {
			key: m ? `${a}|${m[0]},${m[1]}|${h[0]},${h[1]}` : `${a}|none`,
			size: a,
			chunks: f
		};
	};
}
function P(e) {
	e.getLayer("three:voxels") && e.removeLayer(w), A.delete(e), d(null);
}
async function F(e, t, r, i, a) {
	let o = {};
	if (j.set(e, o), !i.some((e) => e.id === "voxeli")) {
		P(e);
		return;
	}
	let s = await M(t);
	if (j.get(e) !== o || !e.getStyle()) return;
	if (!s) {
		console.info(`voxels: ${t.id}, the buildings could not be read (source buildings): nothing drawn`), P(e);
		return;
	}
	let c = x(n(e).variant?.[T]), l = { colors: y[r.mode] }, u = `${c}|${r.mode}`, f = A.get(e);
	try {
		if (f && f.place === t.id) f.key !== u && (f.layer.set(N(s, c), l), f.key = u), e.getLayer("three:voxels") || e.addLayer(f.layer, a && e.getLayer(a) ? a : void 0);
		else {
			f && P(e);
			let { VoxelLayer: n } = await import("./voxel-layer-CoXxLMbm.js");
			if (j.get(e) !== o || !e.getStyle()) return;
			let r = new n(w, s.center, N(s, c), l);
			e.addLayer(r, a && e.getLayer(a) ? a : void 0), f = {
				layer: r,
				key: u,
				place: t.id
			}, A.set(e, f), console.info(`voxels: ${t.id}, ${s.base.buildings.length} buildings on ${s.base.cells.size} cells of 5 m (${Object.entries(s.classes).map(([e, t]) => `${e} ${t}`).join(", ")}), cube chosen ${c} m`);
		}
	} catch {
		P(e);
		return;
	}
	f.layer.onView = (t, r) => d({
		size: t,
		chosen: x(n(e).variant?.[T]),
		buildings: s.classes,
		instances: r.instances,
		cubes: r.cubes,
		total: r.total,
		flat: r.flat,
		bytes: b(r.total)
	}), e.triggerRepaint();
}
export { F as setVoxels };
