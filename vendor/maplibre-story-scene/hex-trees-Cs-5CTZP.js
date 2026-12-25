import { t as e } from "./data-B5gVUXGp.js";
import { C as t, a as n, c as r, h as i, l as a, o, r as s, t as c, u as l } from "./hex-trees-DxAgN3_N.js";
import { p as u } from "./ez-trees-B1N_HW6N.js";
import { t as d } from "./tree-species-CP6giKpo.js";
import { t as f } from "./species-D5V61Y9x.js";
import { t as p } from "./tree-lod-B7-bAm81.js";
import { a as m, n as h } from "./clip-plan-DpDibCQg.js";
import { a as g, i as _, r as v, t as y } from "./tree-thumbs-BU9YiJwr.js";
import { n as b, r as x } from "./tree-labels-CqHgeK2Z.js";
var S = (e) => new URLSearchParams(e).get("treeSheet") === "1", C = null, w = null;
function T(e, n, r) {
	if (typeof document > "u") return;
	let a = () => {
		let a = n.filter((e) => g(e.key));
		if (!a.length) return;
		let o = e.getZoom(), s = e.getCenter().lat, c = e.getPitch(), [l, u] = r.map((e) => i(e, o, s, c)), d = Math.max(...a.map((e) => v(g(e.key)) * l)) + 40, f = Math.max(640, d * a.length + 40), p = 70 + l + 60 + 60 + 90, m = window.devicePixelRatio || 1;
		C || (C = document.createElement("canvas"), Object.assign(C.style, {
			position: "fixed",
			left: "12px",
			top: "12px",
			zIndex: "9999",
			boxShadow: "0 2px 12px rgba(0,0,0,.35)",
			cursor: "pointer"
		}), C.title = "Tree models (click to close)", C.setAttribute("role", "img"), C.addEventListener("click", () => {
			C?.remove(), C = null, w?.(), w = null;
		}), document.body.appendChild(C)), C.setAttribute("aria-label", `Tree models: ${a.map((e) => e.label).join(", ")}`), C.width = Math.round(f * m), C.height = Math.round(p * m), C.style.width = `${f}px`, C.style.height = `${p}px`;
		let h = C.getContext("2d");
		h.setTransform(m, 0, 0, m, 0, 0), h.fillStyle = "#f4f4f2", h.fillRect(0, 0, f, p), h.fillStyle = "#111", h.font = "600 14px system-ui, sans-serif", h.textBaseline = "top", h.fillText(`At the step's scale (zoom ${o.toFixed(2)}, pitch ${c.toFixed(0)}): ${r[0]} m and ${r[1]} m`, 16, 12);
		let y = 50 + l;
		t.forEach((e, t) => {
			h.fillStyle = e, h.fillRect(0, y + t * 4, f, 4);
		}), a.forEach((e, t) => {
			let n = g(e.key), r = 20 + d * (t + .5);
			for (let [e, t] of [[l, -.18], [u, .3]]) {
				let i = _(n, r + t * d, y, e);
				h.drawImage(n.img, i.x, i.y, i.w, i.h);
			}
		});
		let b = y + 40 + 30;
		h.fillStyle = "#111", h.fillText("At the legend's size (30 px at 1080p)", 16, y + 22), a.forEach((e, t) => {
			let n = g(e.key), r = 20 + d * (t + .5), i = _(n, r, b, 30);
			h.drawImage(n.img, i.x, i.y, i.w, i.h), h.fillStyle = e.color, h.fillRect(r - 30, b + 12, 14, 14), h.strokeStyle = "#111", h.strokeRect(r - 30, b + 12, 14, 14), h.fillStyle = "#111", h.font = "500 13px system-ui, sans-serif", h.fillText(e.label, r - 12, b + 12), h.fillText(e.color, r - 12, b + 30);
		});
	};
	w?.(), w = y(a), a();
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
				...f.flat()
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
		t && (j(e, r, t, !1, o.hexColor), O.delete(e)), h(e, E, "hexTrees", () => {
			e.getLayer("three:hex-trees") && e.removeLayer(E), D.delete(e);
		});
		return;
	}
	j(e, r, o.module, !0, o.hexColor), O.set(e, o.module);
	let l = JSON.stringify([t.id, o]);
	if (s?.key === l) {
		(!e.getLayer("three:hex-trees") || e.getLayoutProperty("three:hex-trees", "visibility") === "none") && s.layer.regrow(), m(e, E), e.getLayer("three:hex-trees") || e.addLayer(s.layer, i);
		return;
	}
	let [d, { EzTreesLayer: f }] = await Promise.all([A(c.url), import("./ez-trees-layer-qRQZj4Mk.js").then((e) => e.n)]);
	if (!e.getStyle() || !d.length) return;
	let g = a(d, o);
	if (b(x(d, o)), await import("./grow-async-CwTrEPM6.js").then((e) => e.growVariants(g.look.variants.map((e, t) => ({
		name: e,
		seed: u(g.look, t),
		detail: o.detail
	})))).catch(() => void 0), !e.getStyle()) return;
	let _ = {
		...p,
		enabled: !1
	}, v = D.get(e);
	if (v) {
		v.layer.set(g.trees, g.look, _), v.key = l, m(e, E), e.getLayer("three:hex-trees") || e.addLayer(v.layer, i), P(e, v.layer, o, g.max);
		return;
	}
	let y = new f(E, g.trees, g.look, _);
	e.addLayer(y, i), D.set(e, {
		key: l,
		layer: y
	}), P(e, y, o, g.max);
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
