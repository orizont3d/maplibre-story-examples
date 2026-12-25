import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { _ as n, i as r, v as i } from "./taste-palette-BuY5PxX-.js";
import { A as a, C as o, M as s, N as c, P as l, Q as u, S as d, d as f, j as p, st as m, x as h } from "./taste-relief-nCWlJZLl.js";
import { t as g } from "./motion-jNm3kfKg.js";
import { n as _, t as v } from "./anim-clock-CYCznRoQ.js";
import { r as y } from "./clip-plan-DpDibCQg.js";
import { t as b } from "./dish-morph-BAaV9j1x.js";
import { groundReader as x } from "./sight-profile-C8GXOdEa.js";
import { t as ee } from "./frame-cap-iHRzfy7X.js";
import { o as S } from "./side-dishes-CdnW3rIo.js";
import { n as C, r as te } from "./window-view-DxA7Ha3w.js";
var w = {
	sigma: 110,
	coverage: .5,
	breaks: [
		5,
		10,
		15
	],
	ramp: [...n]
}, T = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / Math.max(1e-9, t - e)));
	return r * r * (3 - 2 * r);
};
function ne(e) {
	let t = e?.features;
	if (!Array.isArray(t)) return [];
	let n = [];
	for (let e of t) {
		let t = e?.properties?.walk_min;
		if (typeof t != "number" || !Number.isFinite(t)) continue;
		let r = e.geometry, i = r?.type === "Polygon" ? r.coordinates[0] : r?.type === "MultiPolygon" ? r.coordinates[0]?.[0] : null;
		if (!i || i.length < 4) continue;
		let a = i.slice(0, -1);
		n.push({
			lng: a.reduce((e, t) => e + t[0], 0) / a.length,
			lat: a.reduce((e, t) => e + t[1], 0) / a.length,
			min: t
		});
	}
	return n;
}
function re(e, t) {
	let n = e.filter((e) => e && Number.isFinite(e.lng) && Number.isFinite(e.lat) && Number.isFinite(e.min));
	if (!n.length) return null;
	let r = Infinity, i = -Infinity, a = Infinity, o = -Infinity;
	for (let e of n) r = Math.min(r, e.lng), i = Math.max(i, e.lng), a = Math.min(a, e.lat), o = Math.max(o, e.lat);
	let s = 110574, c = 111320 * Math.cos((a + o) / 2 * Math.PI / 180), { cell: l, sigma: u } = t, d = 4 * u, f = t.coverage ?? w.coverage, p = Math.ceil(((i - r) * c + 2 * d) / l) + 1, m = Math.ceil(((o - a) * s + 2 * d) / l) + 1, h = [r - d / c, a - d / s], g = new Float32Array(p * m), _ = new Float32Array(p * m), v = Math.ceil(d / l), y = 1 / (2 * u * u);
	for (let e of n) {
		let t = (e.lng - h[0]) * c, n = (e.lat - h[1]) * s, r = Math.round(t / l), i = Math.round(n / l);
		for (let a = Math.max(0, i - v); a <= Math.min(m - 1, i + v); a++) for (let i = Math.max(0, r - v); i <= Math.min(p - 1, r + v); i++) {
			let r = i * l - t, o = a * l - n, s = Math.exp(-(r * r + o * o) * y);
			_[a * p + i] += s, g[a * p + i] += s * e.min;
		}
	}
	let b = new Float32Array(p * m), x = new Float32Array(p * m), ee = t.breaks.length + 1, S = 0, C = 0;
	for (let e = 0; e < b.length; e++) {
		_[e] > 1e-6 && (b[e] = g[e] / _[e]), _[e] >= f && b[e] > S && (S = b[e], C = e);
		let n = 1;
		for (let r of t.breaks) n += T(r, r * 1.06, b[e]);
		x[e] = t.height * T(f, f * 1.25, _[e]) * n / ee;
	}
	return {
		origin: h,
		kx: c,
		ky: s,
		cell: l,
		cols: p,
		rows: m,
		v: b,
		max: S,
		peak: [h[0] + C % p * l / c, h[1] + Math.floor(C / p) * l / s],
		places: n.length,
		sigma: u,
		mask: _,
		maskLevel: f,
		z: x
	};
}
function E(e) {
	let t = e?.coordinates;
	return e?.type === "Polygon" ? [t[0]].filter(Boolean) : e?.type === "MultiPolygon" ? t.map((e) => e[0]).filter(Boolean) : e?.type === "LineString" ? [t] : e?.type === "MultiLineString" ? t : [];
}
function D(e) {
	let t = 0, n = 0, r = 0;
	for (let i = 0, a = e.length - 1; i < e.length; a = i++) {
		let o = e[a][0] * e[i][1] - e[i][0] * e[a][1];
		t += o, n += (e[a][0] + e[i][0]) * o, r += (e[a][1] + e[i][1]) * o;
	}
	return Math.abs(t) < 1e-9 ? {
		x: e[0]?.[0] ?? 0,
		y: e[0]?.[1] ?? 0,
		area: 0
	} : {
		x: n / (3 * t),
		y: r / (3 * t),
		area: Math.abs(t / 2)
	};
}
var O = (e, t) => new Intl.NumberFormat(t === "ro" ? "ro-RO" : "en-US", {
	minimumFractionDigits: 1,
	maximumFractionDigits: 2
}).format(e);
function k(e, t = 2048) {
	if (typeof document > "u") return null;
	let [n, a, o, s] = e.bbox, c = Math.cos((a + s) / 2 * Math.PI / 180), l = t, u = Math.max(64, Math.round(t * (s - a) / Math.max(1e-9, (o - n) * c))), f = document.createElement("canvas");
	f.width = l, f.height = u;
	let p = f.getContext("2d");
	if (!p) return null;
	let m = (e) => [(e[0] - n) / (o - n) * l, (1 - (e[1] - a) / (s - a)) * u], h = (e, t) => {
		p.beginPath(), e.forEach((e, t) => {
			let [n, r] = m(e);
			t ? p.lineTo(n, r) : p.moveTo(n, r);
		}), t && p.closePath();
	}, g = l / 2048;
	p.fillStyle = e.paper, p.fillRect(0, 0, l, u), p.lineJoin = "round", p.lineCap = "round";
	let _ = () => {
		p.fillStyle = i;
		for (let t of e.lakes) h(t, !0), p.fill();
		p.strokeStyle = i, p.lineWidth = 7 * g;
		for (let t of e.rivers) h(t, !1), p.stroke();
	}, v = e.rates;
	if (v) {
		let t = document.createElement("canvas");
		t.width = t.height = Math.max(8, Math.round(14 * g));
		let n = t.getContext("2d");
		n.fillStyle = e.paper, n.fillRect(0, 0, t.width, t.height), n.strokeStyle = e.ink, n.globalAlpha = .55, n.lineWidth = Math.max(1, 1.4 * g);
		for (let e of [
			-t.width,
			0,
			t.width
		]) n.beginPath(), n.moveTo(e, t.height), n.lineTo(e + t.width, 0), n.stroke();
		let r = p.createPattern(t, "repeat");
		for (let t of e.districts) {
			let n = v.values.get(t.name);
			p.fillStyle = n === void 0 ? r ?? e.paper : v.ramp[Math.min(v.ramp.length - 1, d(n, v.breaks))];
			for (let e of t.polygons) h(e, !0), p.fill();
		}
		_(), p.strokeStyle = e.ink, p.lineWidth = 5 * g;
		for (let t of e.districts) for (let e of t.polygons) h(e, !0), p.stroke();
	} else {
		_(), p.strokeStyle = e.ink, p.globalAlpha = .45, p.lineWidth = 1.6 * g;
		for (let t of e.districts) for (let e of t.polygons) h(e, !0), p.stroke();
		p.globalAlpha = 1;
	}
	p.textAlign = "center", p.textBaseline = "middle";
	for (let t of e.districts) {
		let n = t.polygons.map((e) => ({
			r: e,
			c: D(e.map(m))
		})).sort((e, t) => t.c.area - e.c.area)[0];
		if (!n || n.c.x < 0 || n.c.x > l || n.c.y < 0 || n.c.y > u) continue;
		let i = n.r.map((e) => m(e)[0]), a = Math.max(...i) - Math.min(...i), o = v?.values.get(t.name), s = o === void 0 || !v ? -1 : d(o, v.breaks), c = t.name.toUpperCase(), f = (v ? 26 : 22) * g;
		p.font = `600 ${f}px "Cormorant SC", "Cormorant Garamond", Georgia, serif`;
		try {
			p.letterSpacing = `${(2.2 * g).toFixed(1)}px`;
		} catch {}
		if (!(p.measureText(c).width > a * .9) && (p.fillStyle = v ? s >= 2 ? e.paper : e.ink : r, p.fillText(c, n.c.x, n.c.y - (o !== void 0 && v ? f * .55 : 0)), o !== void 0 && v)) {
			try {
				p.letterSpacing = "0px";
			} catch {}
			p.font = `600 ${34 * g}px Inter, system-ui, sans-serif`, p.fillText(O(o, e.lang), n.c.x, n.c.y + f * .75);
		}
	}
	return f;
}
var A = "three:taste-relief", ie = (e) => e === "cabbage" ? `${A}-cabbage` : e === "walk" ? `${A}-walk` : e === "districts" ? `${A}-districts` : A, ae = [
	A,
	`${A}-walk`,
	`${A}-districts`,
	`${A}-cabbage`
], j = /* @__PURE__ */ new WeakMap(), M = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new WeakMap(), P = /* @__PURE__ */ new Map(), F = /* @__PURE__ */ new Map(), I = "textures/day23/comfy_cafe_2k.hdr", L;
function oe() {
	return L ??= (async () => {
		let [e, { HDRLoader: t }, { FloatType: n }] = await Promise.all([
			fetch(`/${I}`),
			import("./HDRLoader-BYHUq3_p.js"),
			import("./three.module-DNVJTf8V.js").then((e) => e.o)
		]);
		if (!e.ok) return null;
		let r = new t().setDataType(n).parse(await e.arrayBuffer());
		return u(r.data, r.width, r.height);
	})().catch((e) => (console.info("taste relief: the room HDRI was not read, the plate keeps the even studio", e), null)), L;
}
var R = /* @__PURE__ */ new Map();
function se(e, t) {
	let n = `${e.id}:${JSON.stringify(t)}`, r = R.get(n);
	if (!r) {
		let i = e.sources.terrain, a = 111320 * Math.cos(t.eye[1] * Math.PI / 180), o = (t.reach + 2 * t.cell) / a, s = (t.reach + 2 * t.cell) / 110574;
		r = (i?.kind === "raster-dem" ? x(i.url, 10)([t.eye[0] - o, t.eye[1] - s], [t.eye[0] + o, t.eye[1] + s]).catch(() => null) : Promise.resolve(null)).then((e) => {
			let n = C(e, t);
			return console.info(`taste relief: the window's landscape ${n.relief ? `baked from the terrain (eye ${t.eye.join(", ")}, looking ${t.look} degrees, heights x ${t.exaggeration}, drawn sky)` : "has NO relief (the terrain was not read): the drawn sky alone"}`), n;
		}), R.set(n, r);
	}
	return r;
}
var z = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new WeakMap();
function ce(e, t) {
	let n = B.get(e);
	n || (n = /* @__PURE__ */ new Set(), B.set(e, n));
	for (let [r, i] of z) if (!n.has(r)) {
		n.add(r);
		try {
			i(e.sceneGroup(), e.tableFrame(), t);
		} catch (e) {
			console.info(`taste relief: the table's ${r} was not mounted`, e);
		}
	}
}
var V = ["poi", "aerodrome_label"], H = /* @__PURE__ */ new WeakMap(), U = (e) => e.type === "symbol" && (e.id === "fx:landmarks" || V.includes(String(e["source-layer"] ?? "")));
function le(e, t) {
	let n = e.getStyle();
	if (!n) return;
	let r = H.get(e);
	r || (r = /* @__PURE__ */ new Map(), H.set(e, r));
	for (let i of n.layers) if (U(i)) try {
		if (t) r.has(i.id) || r.set(i.id, [e.getPaintProperty(i.id, "icon-opacity"), e.getPaintProperty(i.id, "text-opacity")]), e.setPaintProperty(i.id, "icon-opacity", 0), e.setPaintProperty(i.id, "text-opacity", 0);
		else if (r.has(i.id)) {
			let [t, n] = r.get(i.id);
			e.setPaintProperty(i.id, "icon-opacity", t), e.setPaintProperty(i.id, "text-opacity", n), r.delete(i.id);
		}
	} catch (e) {
		console.info(`taste relief: the plate could not quiet ${i.id}`, e);
	}
}
function W(t, n, r) {
	let i = r && t.sources?.[r]?.url || `data/${t.id}/${n}`, a = P.get(i);
	return a || (a = fetch(e(i)).then((e) => e.ok ? e.json() : null).catch(() => (P.delete(i), null)), P.set(i, a)), a;
}
var G = (e) => {
	let t = j.get(e);
	return t || (t = /* @__PURE__ */ new Map(), j.set(e, t)), t;
};
function K(e, t) {
	let n = y("tasteRelief");
	for (let r of ae) r !== t && e.getLayer(r) && (n ? e.getLayoutProperty(r, "visibility") !== "none" && e.setLayoutProperty(r, "visibility", "none") : (e.removeLayer(r), G(e).delete(r)), h(null, r));
}
async function ue(e, t, n, r) {
	let [i, a, o, s] = await Promise.all([
		W(e, "districts.geojson", "districts"),
		W(e, "relief-lakes.geojson"),
		W(e, "rivers-context.geojson"),
		n.content === "districts" ? W(e, "manifest.json") : null
	]), c = (i?.features ?? []).map((e) => ({
		name: String(e.properties?.name ?? ""),
		polygons: E(e.geometry)
	})).filter((e) => e.name && e.polygons.length), l;
	if (n.content === "districts") {
		let [e, t] = n.series.split("."), r = s?.[e]?.series?.find((e) => e.id === t);
		l = {
			values: new Map((r?.x ?? []).map((e, t) => [e, r.values[t]]).filter(([, e]) => typeof e == "number" && Number.isFinite(e))),
			breaks: n.breaks,
			ramp: n.ramp
		}, r || console.info(`taste relief: no series ${n.series} in the manifest, the districts are hatched`);
	}
	let u = t.origin[0], d = t.origin[1];
	return k({
		bbox: [
			u,
			d,
			u + (t.cols - 1) * t.cell / t.kx,
			d + (t.rows - 1) * t.cell / t.ky
		],
		paper: n.paper,
		ink: n.ink,
		districts: c,
		lakes: (a?.features ?? []).flatMap((e) => E(e.geometry)),
		rivers: (o?.features ?? []).flatMap((e) => E(e.geometry)),
		rates: l,
		lang: r
	});
}
async function q(e, n, r, i, u = typeof document < "u" && document.documentElement.lang === "ro" ? "ro" : "en") {
	let d = c({ tasteRelief: t(r).tasteRelief }), y = m(t(r).tasteRelief.scene), C = te(y.view), w = {};
	N.set(e, w), M.get(e)?.(), M.delete(e);
	let T = d.enabled && d.content === "cabbage" && d.plate;
	if (le(e, T), !d.enabled) {
		K(e);
		return;
	}
	let E = ie(d.content), D = b(await W(n, "dish-places.geojson", "dish-places")), O = d.content === "walk" ? ne(await W(n, "food-access.geojson", "food-access")) : [], k = d.content === "cabbage" && d.plate, [A, ae, j] = await Promise.all([
		k && d.env ? oe() : null,
		k && d.wall && y.windowSeen && C.enabled ? se(n, C) : null,
		k && y.menu.enabled ? import("./menu-card-j4Bgg9zQ.js").catch((e) => (console.info("taste relief: the menu card was not read", e), null)) : null
	]);
	if (N.get(e) !== w || !e.getStyle()) return;
	let P = d.board || d.content === "cabbage", I = P ? d.cell : 200, L = [
		n.id,
		d.content === "walk" ? "walk" : "density",
		I,
		d.sigma,
		P ? [
			d.center,
			d.blockW,
			d.blockH,
			d.relief
		] : "all",
		d.content === "walk" ? [
			d.height,
			d.breaks,
			d.coverage
		] : ""
	].join(":");
	if (!F.has(L)) {
		let e = d.content === "walk" ? re(O, {
			cell: I,
			sigma: d.sigma,
			height: d.height,
			breaks: d.breaks,
			coverage: d.coverage
		}) : a(D, {
			cell: I,
			sigma: d.sigma
		});
		F.set(L, e && P ? f(e, d.center ?? e.peak, d.blockW / 2, d.blockH / 2) : e);
	}
	let R = F.get(L) ?? null, z = n.sources.terrain;
	if (R && P && d.relief > 0 && !R.base && z?.kind === "raster-dem" && !F.has(`${L}:relief-tried`)) {
		let t = R, n = t.origin[0] + (t.cols - 1) * t.cell / t.kx, r = t.origin[1] + (t.rows - 1) * t.cell / t.ky, i = await x(z.url, 12)([t.origin[0], t.origin[1]], [n, r]).catch(() => null);
		if (N.get(e) !== w || !e.getStyle()) return;
		F.set(`${L}:relief-tried`, null);
		let a = new Float32Array(t.cols * t.rows);
		if (i) for (let e = 0; e < t.rows; e++) for (let n = 0; n < t.cols; n++) a[e * t.cols + n] = i(t.origin[0] + n * t.cell / t.kx, t.origin[1] + e * t.cell / t.ky);
		let s = i ? o(a, d.relief) : null;
		s && (R = {
			...t,
			base: s
		}, F.set(L, R)), console.info(`taste relief: the ground under the board ${s ? `read (exaggerated ${d.relief} times, ${Math.round(s.reduce((e, t) => Math.max(e, t), 0) / d.relief)} m between its lowest and highest point)` : "NOT read, the board stays flat"}`);
	}
	if (console.info(`taste relief (${d.content}): ${n.id}, ${d.content === "walk" ? `${O.length} samples` : `${D.length} places`}, grid ${R ? `${R.cols}x${R.rows} at ${R.cell} m, sigma ${R.sigma} m, max ${R.max.toFixed(1)}` : "MISSING"}, height ${d.height} m, plinth ${d.board ? d.plinth : "none"}`), !R) {
		K(e);
		return;
	}
	K(e, E);
	let B = JSON.stringify([
		L,
		r.id,
		d,
		y
	]), V = G(e).get(E);
	V && V.gridKey !== L && (e.getLayer(E) && e.removeLayer(E), G(e).delete(E), V = void 0);
	let H = !e.getLayer(E) || e.getLayoutProperty(E, "visibility") === "none", U = V && V.key === B && !H ? V.arrival : v(), q = d.board || d.content === "cabbage" ? void 0 : i && e.getLayer(i) ? i : void 0, J;
	try {
		if (V) J = V.layer, J.setLang(u), J.setLook(d), e.getLayer(E) ? (e.moveLayer(E, q), H && e.setLayoutProperty(E, "visibility", "visible")) : e.addLayer(J, q);
		else {
			let { TasteReliefLayer: t } = await import("./taste-relief-layer-DNEg5zI5.js");
			if (N.get(e) !== w || G(e).get(E) || !e.getStyle()) return;
			J = new t(E, R, d.content === "density" || d.content === "grains" || d.content === "cabbage" ? D : [], d, u), e.addLayer(J, q);
		}
	} catch (t) {
		console.info("taste relief: not drawn", t), K(e);
		return;
	}
	if (A && J.setEnv(A), J.setRoom(y, C), k && (J.setWindowView(ae), ce(J, u)), J.setMenu(k && j ? j.buildMenuCard : null), d.content === "cabbage") {
		let i = t(r).sideDishes ?? r.fx?.sideDishes;
		J.setDishes(k ? S(i) : null, i?.standing === !0), W(n, "manifest.json").then((t) => {
			let n = t?.["dish-places"]?.stats;
			G(e).get(E)?.layer === J && n && Number.isFinite(n.peak_lng) && Number.isFinite(n.peak_lat) && J.setPeak([n.peak_lng, n.peak_lat]);
		});
	}
	let Y = d.board ? `${d.content === "districts" ? `${d.series}:${d.breaks}:${d.ramp}` : "base"}:${u}` : "", X = {
		layer: J,
		gridKey: L,
		key: B,
		arrival: U,
		sheetKey: V?.sheetKey ?? ""
	};
	G(e).set(E, X), Y && X.sheetKey !== Y && ue(n, R, d, u).then((t) => {
		G(e).get(E) === X && (J.setSheet(t), X.sheetKey = Y);
	}), le(e, T);
	let Z = s(d), de = g() && !_(), Q = (e) => J.set(l(d, e, de));
	if (h((e) => Q(e), E), _()) {
		Q(p() ?? Z);
		return;
	}
	if (de) {
		Q(Z);
		return;
	}
	let fe = 0, $ = !1, pe = () => {
		if ($) return;
		let t = p() ?? v() - U;
		Q(t), p() !== null || t < Z ? (fe = requestAnimationFrame(pe), ee(e)) : $ = !0;
	};
	pe(), M.set(e, () => {
		$ || cancelAnimationFrame(fe), $ = !0;
	});
}
export { q as setTasteRelief };
