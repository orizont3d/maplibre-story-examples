import { t as e } from "./data-12-ixFeH.js";
import { r as t } from "./fx-C6A3OkC5.js";
import { A as n, F as r, I as i, M as a, N as o, R as s, j as c, k as ee } from "./simulator-look-C-Z8jizG.js";
import { n as l } from "./esm-BUcuXUhx.js";
import { t as te } from "./motion-jNm3kfKg.js";
import { n as u, t as d } from "./anim-clock-CcNz7O9S.js";
import { n as ne } from "./fx-off-lvSz9sae.js";
import { r as f, t as p } from "./pbf-ek21XMTG.js";
import { i as re, n as m } from "./perf-nhry_G8k.js";
import { t as ie } from "./frame-cap-CHsbSzOC.js";
var h = (e) => (e + 180) / 360, g = (e) => {
	let t = e * Math.PI / 180;
	return (1 - Math.log(Math.tan(t) + 1 / Math.cos(t)) / Math.PI) / 2;
};
function _(e, t, n) {
	let r = n * 1.05 + .05, i = r / 110.574, a = r / (111.32 * Math.cos(t * Math.PI / 180));
	return [
		h(e - a),
		g(t + i),
		h(e + a),
		g(t - i)
	];
}
var v = "fx:viewshed-reveal", y = "fx:viewshed-reveal", b = "fx:viewshed-reveal-ring", x = "fx:viewshed-reveal-ring", S = 2048, C = 11, w = 2, T = /* @__PURE__ */ new Map(), E = (e) => {
	let t = T.get(e);
	for (t && (T.delete(e), T.set(e, t)); T.size > w;) T.delete(T.keys().next().value);
	return t;
}, D = (e) => e.type === "Polygon" ? [e.coordinates] : e.type === "MultiPolygon" ? e.coordinates : [];
async function ae(t, n, r, i, a) {
	let o = new l(e(t)), s = 2 ** C, c = [];
	for (let e = Math.floor(n * s); e <= Math.floor(i * s); e++) for (let t = Math.floor(r * s); t <= Math.floor(a * s); t++) {
		let n = await o.getZxy(C, e, t), r = n?.data ? new f(new p(new Uint8Array(n.data))).layers.viewshed : void 0;
		for (let n = 0; r && n < r.length; n++) c.push(...D(r.feature(n).toGeoJSON(e, t, C).geometry));
	}
	return c;
}
var O = null, k = 0, A = /* @__PURE__ */ new Map();
function j(e) {
	O || (O = new Worker(new URL(/* @vite-ignore */
		"./assets/reveal-mask-worker-BxU1nePp.js",
		"" + import.meta.url
	), { type: "module" }), O.onmessage = (e) => {
		let t = A.get(e.data.id);
		A.delete(e.data.id), t?.(e.data.ok ? {
			box: e.data.box,
			inside: e.data.inside,
			km: e.data.km,
			deg: e.data.deg
		} : null);
	}, O.onerror = () => {
		for (let e of A.values()) e(null);
		A.clear();
	});
	let t = ++k;
	return new Promise((n) => {
		A.set(t, n), O.postMessage({
			id: t,
			...e
		});
	});
}
function oe(e, t, n, r, i) {
	E(e) || T.set(e, (async () => {
		try {
			let e = _(t, n, r);
			return await j({
				lng: t,
				lat: n,
				side: S,
				box: e,
				polys: await i(...e)
			});
		} catch {
			return null;
		}
	})());
	let a = T.get(e);
	return E(e), a;
}
function M(e) {
	let t = e?.features?.[0], n = t?.properties?.origin;
	return t && Array.isArray(n) && n.length >= 2 ? {
		origin: [Number(n[0]), Number(n[1])],
		polys: D(t.geometry)
	} : null;
}
var N = /* @__PURE__ */ new Map();
function se(t) {
	let n = `data/${t.id}/isovist.geojson`;
	return N.has(n) || N.set(n, fetch(e(n)).then((e) => e.ok ? e.json() : null).then(M).catch(() => null)), N.get(n);
}
var P = /* @__PURE__ */ new Map();
function ce(t) {
	return P.has(t.id) || P.set(t.id, fetch(e(`data/${t.id}/boundary.geojson`)).then((e) => e.ok ? e.json() : null).then((e) => {
		let t = e?.features?.[0]?.geometry ?? e?.geometry ?? e;
		return t ? D(t).flat() : null;
	}).catch(() => null)), P.get(t.id);
}
var F = /* @__PURE__ */ new WeakMap(), I = /* @__PURE__ */ new WeakMap(), L = /* @__PURE__ */ new WeakMap();
function R(e) {
	c(null), F.get(e)?.(), F.delete(e), n(null);
	for (let t of [y, x]) e.getLayer(t) && e.removeLayer(t);
	for (let t of [v, b]) e.getSource(t) && e.removeSource(t);
	I.delete(e);
}
var le = (e) => {
	let t = e.replace("#", ""), n = t.length === 3 ? t.split("").map((e) => e + e).join("") : t.slice(0, 6), r = parseInt(n, 16);
	return Number.isFinite(r) ? [
		r >> 16 & 255,
		r >> 8 & 255,
		r & 255
	] : [
		80,
		170,
		255
	];
};
async function z(e, l, f, p) {
	let h = t(f).viewshedReveal, g = {};
	if (L.set(e, g), F.get(e)?.(), F.delete(e), !h.enabled || ne("reveal")) {
		R(e);
		return;
	}
	let _ = null, C = "", w = null;
	if (h.source === "isovist") {
		let e = await se(l);
		e && (_ = e.origin, C = `isovist:${l.id}`, w = async () => e.polys);
	} else {
		let e = l.viewpoints?.[0], t = h.file ? `data/${l.id}/${h.file}` : l.sources.viewshed?.url;
		e && t && (_ = [e.lon, e.lat], C = `viewshed:${t}`, w = (e, n, r, i) => ae(t, e, n, r, i));
	}
	if (!_ || !w) {
		L.get(e) === g && R(e);
		return;
	}
	let T = h.bound === "city" ? await ce(l) : null, E = T?.length ? Math.ceil(ee(_[0], _[1], T) * 100) / 100 : h.radiusKm;
	h = {
		...h,
		radiusKm: E
	};
	let D = performance.now(), O = await oe(`${C}|${_.join()}|${h.radiusKm}`, _[0], _[1], h.radiusKm, w);
	if (re("reveal mask", performance.now() - D), L.get(e) !== g || !e.getStyle()) return;
	if (!O) {
		R(e);
		return;
	}
	let k = `${C}|${h.radiusKm}`;
	I.get(e) !== k && (R(e), I.set(e, k));
	let A = {
		lon: _[0],
		lat: _[1]
	}, j = f.palette.accent, [M, N, P] = le(j), z = document.createElement("canvas");
	z.width = S, z.height = S;
	let B = z.getContext("2d"), V = B.createImageData(S, S), [H, U, W, G] = [
		O.box[0],
		O.box[3],
		O.box[2],
		O.box[1]
	];
	e.getSource(v) || e.addSource(v, {
		type: "canvas",
		canvas: z,
		coordinates: [
			[H, G],
			[W, G],
			[W, U],
			[H, U]
		],
		animate: !1
	}), e.getLayer(y) || e.addLayer({
		id: y,
		type: "raster",
		source: v,
		paint: {
			"raster-opacity": 1,
			"raster-fade-duration": 0,
			"raster-resampling": "linear"
		}
	}, p && e.getLayer(p) ? p : void 0);
	let K = T?.length ? {
		type: "Feature",
		properties: {},
		geometry: {
			type: "MultiLineString",
			coordinates: T
		}
	} : {
		type: "Feature",
		properties: {},
		geometry: {
			type: "LineString",
			coordinates: i(A.lon, A.lat, h.radiusKm)
		}
	};
	e.getSource(b) ? e.getSource(b).setData(K) : e.addSource(b, {
		type: "geojson",
		data: K
	}), e.getLayer(x) || e.addLayer({
		id: x,
		type: "line",
		source: b,
		paint: {
			"line-color": h.ringColor || j,
			"line-width": 1.2,
			"line-opacity": 0
		}
	}, p && e.getLayer(p) ? p : void 0);
	let q = -1, J = V.data, ue = Math.round(255 * h.opacity);
	for (let e = 0; e < S * S; e++) {
		let t = e * 4;
		J[t] = M, J[t + 1] = N, J[t + 2] = P, J[t + 3] = 0;
	}
	let de = m("reveal buckets", () => a(O, h, [
		M,
		N,
		P
	])), Y = (t) => {
		let n = r(t, h);
		if (c({
			lng: A.lon,
			lat: A.lat,
			front: n.front,
			look: h
		}), e.getLayer(x) && e.setPaintProperty(x, "line-opacity", h.ring * n.ring), Math.abs(n.front - q) < 1e-4) return;
		m("reveal frame", () => de(J, ue, q, n.front)), q = n.front, B.putImageData(V, 0, 0);
		let i = e.getSource(v);
		i?.play(), i?.pause(), e.triggerRepaint();
	}, X = o(h), Z = te() && !u();
	if (n((e) => Y(Z ? X : e)), u()) {
		Y(s() ?? X);
		return;
	}
	if (Z) {
		Y(X);
		return;
	}
	let fe = d(), pe = 0, Q = !1, $ = () => {
		if (Q) return;
		let t = s() ?? d() - fe;
		Y(t), s() !== null || t < X ? (pe = requestAnimationFrame($), ie(e)) : Q = !0;
	};
	$(), F.set(e, () => {
		Q || cancelAnimationFrame(pe), Q = !0;
	});
}
export { z as setViewshedReveal };
