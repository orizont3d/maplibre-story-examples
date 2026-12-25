import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { r as n } from "./modules-DivNV2EQ.js";
import { a as r, d as i, f as a, g as o, h as s, i as c, n as l, o as u, p as d, s as f, u as p, v as m } from "./hectare-rise-BuyNsUVH.js";
import { d as h } from "./volumes-DH5cxlYH.js";
import { t as g } from "./motion-jNm3kfKg.js";
import { n as _, t as v } from "./anim-clock-CYCznRoQ.js";
import { t as y } from "./lite-mode-BNaZpmel.js";
import { n as b } from "./line-focus-BUjuXlJF.js";
import { t as x } from "./frame-cap-iHRzfy7X.js";
var S = "three:hectare-rise", C = ["od:crestere", "od:crestere-nou"], w = /* @__PURE__ */ new WeakMap(), T = /* @__PURE__ */ new WeakMap(), E = /* @__PURE__ */ new WeakMap(), D = /* @__PURE__ */ new Map(), ee = (t) => {
	let n = D.get(t.id);
	return n || (n = fetch(e(`data/${t.id}/manifest.json`)).then((e) => e.ok ? e.json() : null).catch(() => null), D.set(t.id, n)), n;
}, O = /* @__PURE__ */ new WeakSet();
function k(e, t, n) {
	for (let r of C) e.getLayer(r) && (e.setLayoutProperty(r, "visibility", t ? "visible" : "none"), n !== void 0 && r === C[0] && (e.setFilter(r, n), O.add(e)));
}
function A(e) {
	k(e, !0), O.has(e) && e.getLayer(C[0]) && e.setFilter(C[0], null), O.delete(e);
}
function j(e) {
	T.get(e)?.(), T.delete(e), d(null), e.getLayer(S) && e.removeLayer(S), w.delete(e);
}
async function M(e, D, M, N) {
	let P = t(M).hectareRise, F = {};
	E.set(e, F), T.get(e)?.(), T.delete(e);
	let I = n.crestere, L = e.getLayer(C[0])?.source;
	if (!P.enabled || !I?.epochs || !L) {
		let t = !!e.getLayer(S) || O.has(e);
		j(e), t && A(e);
		return;
	}
	let R = await ee(D);
	if (E.get(e) !== F) return;
	let z = p(I.epochs.values, u(R?.growth?.series?.find((e) => e.id === "built_ha_by_epoch")), P.groups), B = z.epochs, V = o(P, B, z.ha), H = I.layers(M)[0].paint?.["fill-color"], U = (e, t, n) => {
		let r = z.of(t), i = l(e, r, V, P, n), a = V.find((e) => e.epoch === r), o = a && Number.isFinite(a.start), s = o ? V.filter((e) => Number.isFinite(e.start) && e.start > a.start).map((e) => e.start) : [], u = o ? s.length ? Math.min(...s) : 1e6 : -1e6;
		return i === Infinity ? null : {
			start: i,
			height: c(r, B, P),
			color: m(H, t) ?? M.palette.accent,
			until: u,
			floor: a ? a.start : -Infinity
		};
	}, W = w.get(e) ?? null;
	try {
		if (y()) throw Error("2D");
		if (W) W.setLook(U, P);
		else {
			let { HectareRiseLayer: t } = await import("./hectare-rise-layer-DgF89t2_.js");
			if (E.get(e) !== F || !e.getStyle()) return;
			W = new t(L, U, P), e.addLayer(W, N && e.getLayer(N) ? N : void 0), w.set(e, W);
		}
		W.setSun(h(315, 45));
	} catch {
		e.getLayer(S) && e.removeLayer(S), w.delete(e), W = null;
	}
	let G = s(V, P) + (P.down > 0 ? P.down : 0) + (P.grow === "water" ? .2 * P.rise + Math.max(0, P.halo) : 0), K = P.upTo > 0 ? P.upTo : Infinity, q = (e) => r(e, P.cut), J = (t) => {
		let n = q(t), r = W?.ok && W.built ? W : null;
		if (r) {
			r.setTime(n), r.setLift(a(t, P));
			let i = b()?.cell ?? 0;
			r.setFocus(P.focusAfter > 0 && n === t ? Math.min(1, Math.max(0, t)) : 0, 1 - .6 * i);
			let o = b();
			r.setShown(o?.cells ?? 1), k(e, !1);
			return;
		}
		let i = Math.min(f(n, V) ?? -Infinity, K);
		k(e, !0, Number.isFinite(i) ? [
			"any",
			["!", ["has", "epoch"]],
			[
				"<=",
				["get", "epoch"],
				i
			]
		] : [
			"==",
			["get", "epoch"],
			-1
		]);
	}, Y = g() && !_();
	W?.setCalm(Y);
	let X = G;
	if (d((e) => {
		X = Y ? G : e, J(X);
	}), W && (W.onFail = () => J(X)), _()) {
		J(X = i() ?? G);
		return;
	}
	if (Y || !(P.seconds > 0)) {
		J(G);
		return;
	}
	let te = v(), Z = 0, Q = !1, $ = () => {
		if (Q) return;
		let t = X = i() ?? v() - te;
		J(t), t < G ? (Z = requestAnimationFrame($), x(e)) : Q = !0;
	};
	$(), T.set(e, () => {
		Q || cancelAnimationFrame(Z), Q = !0;
	});
}
export { M as setHectareRise };
