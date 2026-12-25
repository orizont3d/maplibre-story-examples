import { r as e } from "./fx-BVC9kUCe.js";
import { a as t, c as n, l as r, n as i, r as a } from "./tree-order-BTgh6zle.js";
import { a as o, l as s, r as c, s as l, u } from "./tree-bloom-DNdn394A.js";
import { a as d, i as f, n as p, o as m, r as h, s as g, t as _ } from "./tree-light-Dmu-XkWD.js";
import { t as v } from "./motion-jNm3kfKg.js";
import { n as y, t as b } from "./anim-clock-CYCznRoQ.js";
import { t as x } from "./frame-cap-iHRzfy7X.js";
var S = [
	"od:copaci-glow",
	"od:copaci-halo",
	"od:copaci"
], C = [
	"od:copaci-padure",
	"od:copaci-coroane-glow",
	"od:copaci-coroane"
], w = [
	"od:copaci-group-glow",
	"od:copaci-group-ring",
	"od:copaci-group-count"
], T = [
	"to-number",
	[
		"slice",
		["get", "id"],
		2
	],
	0
], E = "three:tree-bloom", D = "three:tree-bloom-kept", O = /* @__PURE__ */ new WeakMap(), k = /* @__PURE__ */ new WeakMap(), A = /* @__PURE__ */ new WeakMap();
function j(e, t = !1) {
	e.getLayer(E) && e.removeLayer(E), !t && e.getLayer(D) && e.removeLayer(D);
}
async function M(e, t, n, r, i = 0) {
	let a = t.keep && t.seconds > 0;
	j(e, !a && u(t));
	let s = e.getLayer("od:copaci")?.source;
	if (!t.bloom || !s) return null;
	let c = t.hero ? {
		node: t.hero.id ? Number(t.hero.id.slice(2)) : -1,
		near: t.hero.near,
		crown: t.hero.crown,
		peak: t.hero.peak
	} : void 0, l = t.order === "radial" && t.centre ? {
		lng: t.centre[0],
		lat: t.centre[1],
		total: i
	} : void 0;
	try {
		let { TreeBloomLayer: i } = await import("./tree-bloom-layer-C6Q3LUxM.js"), d = o(e.getPaintProperty("od:copaci", "circle-color")) ?? o(e.getPaintProperty("od:copaci-halo", "circle-color"));
		if (!d) return null;
		let f = new i(s, t.ids, d, n, c, l, {
			keep: t.keep || !!t.hero?.keep,
			firstSlow: t.firstLife && t.life ? t.firstLife / t.life : 1,
			id: a ? D : E
		});
		return e.getStyle() ? (e.addLayer(f, r && e.getLayer(r) ? r : void 0), await f.ready, f.ok ? f : (j(e, !a && u(t)), null)) : null;
	} catch {
		return j(e, !a && u(t)), null;
	}
}
function N(e, t, n) {
	let r = 1 / (111320 * Math.cos(t * Math.PI / 180)), i = [];
	for (let a = 0; a <= 48; a++) {
		let o = a / 48 * 2 * Math.PI;
		i.push([e + Math.cos(o) * n * r, t + Math.sin(o) * n / 110540]);
	}
	return {
		type: "Polygon",
		coordinates: [i]
	};
}
function P(e, t) {
	let n = e.getLayer("od:copaci")?.source;
	if (!n) return null;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.querySourceFeatures(n, { sourceLayer: "trees" })) {
		let e = t.properties.id;
		typeof e == "string" && t.geometry.type === "Point" && !r.has(e) && r.set(e, t.geometry.coordinates);
	}
	let i = r.get(t.id);
	if (!i) return null;
	let a = Math.max(0, Math.round(t.near ?? 0)), o = Math.cos(i[1] * Math.PI / 180), s = [...r.entries()].filter(([e]) => e !== t.id).map(([e, t]) => ({
		id: e,
		d: Math.hypot((t[0] - i[0]) * o, t[1] - i[1])
	})).sort((e, t) => e.d - t.d || (e.id < t.id ? -1 : 1)).slice(0, a);
	return g(t, s.map((e) => e.id));
}
async function F(o, g, E) {
	let D = e(g).treeOrder, F = {};
	k.set(o, F);
	let I = O.get(o);
	I?.stop();
	let L = (e) => {
		for (let t of S) o.getLayer(t) && (o.setFilter(t, null), e.has(t) && o.setPaintProperty(t, "circle-opacity", e.get(t)));
		for (let t of C) o.getLayer(t) && e.has(t) && o.setPaintProperty(t, "circle-opacity", e.get(t));
		for (let e of w) o.getLayer(e) && o.setLayoutProperty(e, "visibility", "visible");
	}, R = I?.base ?? A.get(o) ?? null;
	if (I && O.delete(o), R && A.set(o, R), !R && D.groups !== !1) for (let e of w) o.getLayer(e) && o.setLayoutProperty(e, "visibility", "visible");
	if (D.groups === !1) for (let e of w) o.getLayer(e) && o.setLayoutProperty(e, "visibility", "none");
	let z = D.seconds > 0 && D.ids.length >= 2, B = f(D);
	if (!z && !D.first && !D.opening && !D.hero && B <= 0 || !o.getLayer("od:copaci")) {
		R && (L(R), A.delete(o)), j(o, u(D)), a(null), t(null);
		return;
	}
	let V = v() && !y(), H = r(), U = H?.now?.count ?? Number(H?.values[H.values.length - 1] ?? 0), W = D.hero ? await M(o, D, () => 0, E) : V || !z ? (j(o, u(D)), null) : await M(o, D, (e) => l(0, D, H).birth(e), E, U);
	if (k.get(o) !== F) return;
	let G = R ? new Map(R) : /* @__PURE__ */ new Map();
	if (!R) for (let e of [...C, ...S]) o.getLayer(e) && G.set(e, o.getPaintProperty(e, "circle-opacity"));
	A.delete(o);
	let K = null, q = (e) => {
		let n = h(D, e), r = d(D.opening, e), a = D.first || r === 0 ? -Infinity : Infinity, u = null;
		if (z) {
			let n = l(e, D, H), o = W?.ok ? W : null;
			if (a = (n.reach >= 1 ? Infinity : o?.idUpTo(n.reach) ?? null) ?? i(o || D.pace === "series" ? n.reach : n.clock, D.ids), D.order === "radial") {
				if (e < .6) {
					let t = Math.max(0, e / c);
					r = 1 - t * t * (3 - 2 * t), a = Infinity;
				} else {
					let e = n.reach >= 1 ? null : o?.radiusUpTo(n.reach) ?? null;
					a = n.reach >= 1 || !o ? Infinity : -Infinity, e && e.metres >= 0 && (u = ["within", N(e.lng, e.lat, e.metres + .5)]);
				}
			}
			o?.setSpan(n.span, n.maxBirth), o?.setProgress(n.clock), t(n.share);
		}
		D.hero && W?.ok && (W.setSpan(1), W.setProgress(s(D.hero, e))), D.first && !K && (K = P(o, D.first));
		let f = K ?? [], p = f.filter((t) => m(e, t) > 0).map((e) => e.id), g = u ?? (Number.isFinite(a) ? [
			"<=",
			T,
			a
		] : a > 0), _ = D.first ? [
			"any",
			g,
			[
				"in",
				["get", "id"],
				["literal", p]
			]
		] : g === !0 ? null : g, v = f.filter((t) => {
			let n = m(e, t);
			return n > 0 && n < 1;
		});
		for (let t of S) if (o.getLayer(t)) {
			o.setFilter(t, _);
			let n = G.get(t), i = JSON.stringify(n ?? null).includes("\"zoom\""), a = v.length ? [
				"*",
				n,
				[
					"match",
					["get", "id"],
					...v.flatMap((t) => [t.id, m(e, t)]),
					1
				]
			] : n;
			G.has(t) && !i && o.setPaintProperty(t, "circle-opacity", r !== null && r < 1 ? [
				"*",
				a,
				r
			] : a);
		}
		for (let e of C) o.getLayer(e) && G.has(e) && o.setPaintProperty(e, "circle-opacity", [
			"*",
			G.get(e),
			n
		]);
		for (let e of w) o.getLayer(e) && o.setLayoutProperty(e, "visibility", n >= 1 && D.groups !== !1 ? "visible" : "none");
	}, J = D.first ? Math.max((D.first.at ?? 0) + _, (D.first.to ?? D.first.from ?? 0) + p) : 0, Y = Math.max(z ? D.seconds + (D.start ?? 0) : 0, B === Infinity ? 0 : B + D.crowns, J, D.opening ? D.opening.hold + D.opening.back : 0, D.hero ? D.hero.at + D.hero.life : 0), X = 0, Z = !1;
	if (O.set(o, {
		stop: () => {
			Z || cancelAnimationFrame(X), Z = !0, a(null), t(null);
		},
		base: G
	}), a((e) => q(V ? Y : e)), y()) {
		let e = n();
		e !== null && q(e);
		return;
	}
	if (V) {
		q(Y);
		return;
	}
	let Q = b(), $ = () => {
		if (Z) return;
		let e = n() ?? b() - Q;
		q(e), e < Y ? (X = requestAnimationFrame($), x(o)) : Z = !0;
	};
	$();
}
export { F as setTreeOrderLook };
