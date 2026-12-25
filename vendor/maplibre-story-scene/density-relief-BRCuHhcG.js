import { t as e } from "./data-B5gVUXGp.js";
import { di as t, fi as n, hi as r, mi as i, pi as a, r as o } from "./fx-BVC9kUCe.js";
import { t as s } from "./motion-jNm3kfKg.js";
import { n as c, t as l } from "./anim-clock-CYCznRoQ.js";
import { t as u } from "./frame-cap-iHRzfy7X.js";
var d = "three:density-relief", f = /* @__PURE__ */ new WeakMap(), p = /* @__PURE__ */ new WeakMap(), m = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new Map(), g = (t) => {
	let n = h.get(t.id);
	return n || (n = fetch(e(`data/${t.id}/density-grid.json`)).then((e) => e.ok ? e.json() : null).catch(() => null), h.set(t.id, n)), n;
};
function _(e) {
	p.get(e)?.(), p.delete(e), r(null), e.getLayer(d) && e.removeLayer(d), f.delete(e);
}
async function v(e, d, h, v) {
	let y = o(h).densityRelief, b = {};
	if (m.set(e, b), p.get(e)?.(), p.delete(e), !y.enabled) {
		_(e);
		return;
	}
	let x = await g(d);
	if (m.get(e) !== b) return;
	if (console.info(`density relief: ${d.id}, grid ${x ? `${x.cols}x${x.rows}, max ${x.max}` : "MISSING"}, height ${y.height} m, projection ${e.getProjection?.()?.type ?? "mercator"}`), !x) {
		_(e);
		return;
	}
	y = i(y, x);
	let S = f.get(e) ?? null;
	try {
		if (S) S.setLook(y);
		else {
			let { DensityReliefLayer: t } = await import("./density-relief-layer-C_ji0gPZ.js");
			if (m.get(e) !== b || !e.getStyle()) return;
			let n = h.mode === "dark";
			S = new t(x, y, n ? void 0 : {
				low: "#c9d8ee",
				mid: "#b7791f",
				high: "#8b5a00",
				line: "#1b2430"
			}), e.addLayer(S, v && e.getLayer(v) ? v : void 0), f.set(e, S);
		}
	} catch {
		_(e);
		return;
	}
	let C = t(y), w = (e) => S.set(a(e, y)), T = s() && !c();
	if (r((e) => w(T ? C : e)), c()) {
		w(n() ?? C);
		return;
	}
	if (T) {
		w(C);
		return;
	}
	let E = l(), D = 0, O = !1, k = () => {
		if (O) return;
		let t = n() ?? l() - E;
		w(t), n() !== null || t < C ? (D = requestAnimationFrame(k), u(e)) : O = !0;
	};
	k(), p.set(e, () => {
		O || cancelAnimationFrame(D), O = !0;
	});
}
export { v as setDensityRelief };
