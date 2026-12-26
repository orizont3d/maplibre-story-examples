import { t as e } from "./data-12-ixFeH.js";
import { C as t, a as n, c as r, h as i, l as a, o, r as s, t as c, u as l } from "./hex-trees-Ke4wSHDp.js";
import { p as u } from "./ez-trees-B_YENdiD.js";
import { t as d } from "./tree-species-NqIdhlne.js";
import { a as f, i as p, r as m, t as h } from "./tree-thumbs-Ccl56tM_.js";
import { t as g } from "./species-h-d0iqvc.js";
import { t as _ } from "./tree-lod-B7-bAm81.js";
import { a as v, n as y } from "./clip-plan-D74wQFst.js";
import { n as b, r as x } from "./tree-labels-Mj59c_yT.js";
var S = (e) => new URLSearchParams(e).get("treeSheet") === "1", C = null, w = null;
function T(e, n, r) {
	if (typeof document > "u") return;
	let a = () => {
		let a = n.filter((e) => f(e.key));
		if (!a.length) return;
		let o = e.getZoom(), s = e.getCenter().lat, c = e.getPitch(), [l, u] = r.map((e) => i(e, o, s, c)), d = Math.max(...a.map((e) => m(f(e.key)) * l)) + 40, h = Math.max(640, d * a.length + 40), g = 70 + l + 60 + 60 + 90, _ = window.devicePixelRatio || 1;
		C || (C = document.createElement("canvas"), Object.assign(C.style, {
			position: "fixed",
			left: "12px",
			top: "12px",
			zIndex: "9999",
			boxShadow: "0 2px 12px rgba(0,0,0,.35)",
			cursor: "pointer"
		}), C.title = "Tree models (click to close)", C.setAttribute("role", "img"), C.addEventListener("click", () => {
			C?.remove(), C = null, w?.(), w = null;
		}), document.body.appendChild(C)), C.setAttribute("aria-label", `Tree models: ${a.map((e) => e.label).join(", ")}`), C.width = Math.round(h * _), C.height = Math.round(g * _), C.style.width = `${h}px`, C.style.height = `${g}px`;
		let v = C.getContext("2d");
		v.setTransform(_, 0, 0, _, 0, 0), v.fillStyle = "#f4f4f2", v.fillRect(0, 0, h, g), v.fillStyle = "#111", v.font = "600 14px system-ui, sans-serif", v.textBaseline = "top", v.fillText(`At the step's scale (zoom ${o.toFixed(2)}, pitch ${c.toFixed(0)}): ${r[0]} m and ${r[1]} m`, 16, 12);
		let y = 50 + l;
		t.forEach((e, t) => {
			v.fillStyle = e, v.fillRect(0, y + t * 4, h, 4);
		}), a.forEach((e, t) => {
			let n = f(e.key), r = 20 + d * (t + .5);
			for (let [e, t] of [[l, -.18], [u, .3]]) {
				let i = p(n, r + t * d, y, e);
				v.drawImage(n.img, i.x, i.y, i.w, i.h);
			}
		});
		let b = y + 40 + 30;
		v.fillStyle = "#111", v.fillText("At the legend's size (30 px at 1080p)", 16, y + 22), a.forEach((e, t) => {
			let n = f(e.key), r = 20 + d * (t + .5), i = p(n, r, b, 30);
			v.drawImage(n.img, i.x, i.y, i.w, i.h), v.fillStyle = e.color, v.fillRect(r - 30, b + 12, 14, 14), v.strokeStyle = "#111", v.strokeRect(r - 30, b + 12, 14, 14), v.fillStyle = "#111", v.font = "500 13px system-ui, sans-serif", v.fillText(e.label, r - 12, b + 12), v.fillText(e.color, r - 12, b + 30);
		});
	};
	w?.(), w = h(a), a();
}
var E = "three:hex-trees", D = /* @__PURE__ */ new WeakMap(), O = /* @__PURE__ */ new WeakMap(), k = /* @__PURE__ */ new Map(), A = (t) => (k.has(t) || k.set(t, fetch(e(t)).then((e) => e.ok ? e.json() : { features: [] }).then((e) => e.features ?? []).catch(() => (k.delete(t), []))), k.get(t));
function j(e, t, n, r, i) {
	let a = `od:${n}`, o = `${a}-flat`, s = e.getLayer(a);
	s && s.type === "fill-extrusion" && (r ? (e.getLayer(o) || e.addLayer({
		id: o,
		type: "fill",
		source: s.source,
		paint: {
			"fill-color": [
				"interpolate",
				["linear"],
				[
					"coalesce",
					["get", "species"],
					0
				],
				...g.flat()
			],
			"fill-opacity": .85,
			"fill-outline-color": "#ffffff"
		}
	}, a), e.setLayoutProperty(a, "visibility", "none")) : (e.getLayer(o) && e.removeLayer(o), e.setLayoutProperty(a, "visibility", "visible")));
}
async function M(e, t, r, i) {
	let o = n(r.fx), s = D.get(e), c = t.sources?.[o.source];
	if (!o.enabled || !c?.url) {
		let t = O.get(e);
		t && (j(e, r, t, !1, o.hexColor), O.delete(e)), y(e, E, "hexTrees", () => {
			e.getLayer("three:hex-trees") && e.removeLayer(E), D.delete(e);
		});
		return;
	}
	j(e, r, o.module, !0, o.hexColor), O.set(e, o.module);
	let l = JSON.stringify([t.id, o]);
	if (s?.key === l) {
		(!e.getLayer("three:hex-trees") || e.getLayoutProperty("three:hex-trees", "visibility") === "none") && s.layer.regrow(), v(e, E), e.getLayer("three:hex-trees") || e.addLayer(s.layer, i);
		return;
	}
	let [d, { EzTreesLayer: f }] = await Promise.all([A(c.url), import("./ez-trees-layer-DlS0Oo36.js").then((e) => e.n)]);
	if (!e.getStyle() || !d.length) return;
	let p = a(d, o);
	if (b(x(d, o)), await import("./grow-async-C1xmmR98.js").then((e) => e.growVariants(p.look.variants.map((e, t) => ({
		name: e,
		seed: u(p.look, t),
		detail: o.detail
	})))).catch(() => void 0), !e.getStyle()) return;
	let m = {
		..._,
		enabled: !1
	}, h = D.get(e);
	if (h) {
		h.layer.set(p.trees, p.look, m), h.key = l, v(e, E), e.getLayer("three:hex-trees") || e.addLayer(h.layer, i), P(e, h.layer, o, p.max);
		return;
	}
	let g = new f(E, p.trees, p.look, m);
	e.addLayer(g, i), D.set(e, {
		key: l,
		layer: g
	}), P(e, g, o, p.max);
}
var N = /* @__PURE__ */ new Set();
function P(e, t, n, i) {
	let a = JSON.stringify([
		n.generic,
		n.autumn,
		n.leaf,
		n.bark,
		n.ambient,
		n.sun,
		n.lift,
		n.keepLeaves,
		n.legendView
	]), u = typeof location < "u" && S(location.search) ? () => T(e, [...Object.keys(s).filter((e) => [
		"artar",
		"castan",
		"carpen",
		"salcam"
	].includes(e)), c].map((e) => ({
		key: r(e, n),
		label: e === "generic" ? d.en : s[e].en,
		color: e === "generic" ? n.leaf : o(e, n)
	})), [l(i, i, n), l(0, i, n)]) : void 0;
	N.has(a) ? u?.() : (N.add(a), t.wantThumbs(256, void 0, u, n.legendView));
}
export { M as setHexTrees };
