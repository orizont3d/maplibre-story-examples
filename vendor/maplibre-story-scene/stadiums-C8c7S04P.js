import { t as e } from "./data-12-ixFeH.js";
import { r as t } from "./fx-C6A3OkC5.js";
import { c as n, o as r } from "./stadium-BDySsaLt.js";
var i = /* @__PURE__ */ new WeakMap(), a = [
	"od:cladiri-3d",
	"od:cladiri-3d-glow",
	"od:cladiri-3d-parts"
];
function o(e, t) {
	let n = i.get(e);
	if (n && (e.off("idle", n.apply), e.off("styledata", n.apply), i.delete(e)), !t.length) {
		if (n?.ids.length) {
			for (let t of a) if (e.getLayer(t)) {
				let r = e.getFilter(t);
				Array.isArray(r) && r[0] === "all" && JSON.stringify(r[r.length - 1]).includes(n.ids[0]) ? e.setFilter(t, r.length === 3 ? r[1] : r.slice(0, -1)) : r && JSON.stringify(r).includes(n.ids[0]) && r[0] === "!" && e.setFilter(t, null);
			}
		}
		return;
	}
	let o = {
		rings: t,
		ids: [],
		apply: () => {
			if (!e.getStyle() || !e.getSource("buildings")) return;
			let n = r(e.querySourceFeatures("buildings", { sourceLayer: "buildings" }).flatMap((e) => {
				let t = e.geometry, n = t.type === "Polygon" ? t.coordinates[0]?.[0] : t.type === "MultiPolygon" ? t.coordinates[0]?.[0]?.[0] : void 0;
				return n && e.properties?.id != null ? [{
					id: String(e.properties.id),
					at: n
				}] : [];
			}), t);
			for (let e of n) o.ids.includes(e) || o.ids.push(e);
			if (!o.ids.length) return;
			let i = ["!", [
				"in",
				["get", "id"],
				["literal", o.ids]
			]];
			for (let t of a) {
				if (!e.getLayer(t)) continue;
				let n = e.getFilter(t);
				if (JSON.stringify(n ?? null).includes(JSON.stringify(o.ids))) continue;
				let r = (e) => Array.isArray(e) && e[0] === "!" && JSON.stringify(e).includes(`"${o.ids[0]}"`), a = Array.isArray(n) && n[0] === "all" ? n.slice(1).filter((e) => !r(e)) : n && !r(n) ? [n] : [];
				e.setFilter(t, a.length ? [
					"all",
					...a,
					i
				] : i);
			}
		}
	};
	i.set(e, o), e.on("idle", o.apply), e.on("styledata", o.apply), o.apply();
}
var s = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new Map();
async function l(r, i, a, l) {
	let u = t(a).stadiums, d = i.sources.stadiums, f = s.get(r);
	if (!u.enabled || !d) {
		f && r.getLayer("three:stadiums") && r.removeLayer("three:stadiums"), s.delete(r), o(r, []);
		return;
	}
	c.has(d.url) || c.set(d.url, fetch(e(d.url)).then((e) => e.ok ? e.json() : null).catch(() => null));
	let p = await c.get(d.url), m = n(p);
	if (!p || !m.length || !r.getStyle()) return;
	if (o(r, u.hideBuildings ? p.features.filter((e) => e.geometry?.type === "Polygon" && m.includes(e.properties)).map((e) => e.geometry.coordinates[0]) : []), f) {
		f.setLook(u), r.getLayer("three:stadiums") || r.addLayer(f, l);
		return;
	}
	if (s.get(r)) return;
	let { StadiumsLayer: h } = await import("./stadiums-layer-CQx9VdVc.js");
	if (s.get(r) || !r.getStyle()) return;
	let g = new h(m, u);
	r.addLayer(g, l), s.set(r, g);
}
export { l as setStadiums };
