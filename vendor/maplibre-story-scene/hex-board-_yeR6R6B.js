import { t as e } from "./data-12-ixFeH.js";
import { er as t, r as n } from "./fx-C6A3OkC5.js";
import { $ as r, A as i, B as a, E as o, F as s, G as c, H as l, I as u, L as d, M as f, N as p, P as m, R as h, S as g, T as _, U as v, V as y, Y as b, Z as x, a as S, b as C, d as w, f as T, g as E, j as D, k as O, m as k, p as A, q as j, r as M, u as ee, v as te, w as N, x as P, z as F } from "./hex-board-BzZj2_j1.js";
import { i as I } from "./maplibre-gl-DSJk2B9l.js";
import { n as L } from "./esm-BUcuXUhx.js";
import { i as R, n as ne } from "./day20-caption-CrogZJ_Y.js";
import { t as re } from "./motion-jNm3kfKg.js";
import { n as z, t as B } from "./anim-clock-CcNz7O9S.js";
import { i as ie } from "./quality-D_gPlJE4.js";
import { a as ae, n as oe } from "./clip-plan-D74wQFst.js";
import { r as V, t as se } from "./pbf-ek21XMTG.js";
import { t as ce } from "./frame-cap-CHsbSzOC.js";
import { t as le } from "./terrain-heights-B21hcJXv.js";
var ue = (e, t) => t.reduce((t, n) => e >= n ? t + 1 : t, 0), H = "three:hex-board", U = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new Map(), de = /* @__PURE__ */ new Map(), fe = /* @__PURE__ */ new Map();
function pe(t) {
	let n = fe.get(t.id);
	return n || (n = fetch(e(`data/${t.id}/manifest.json`)).then((e) => e.ok ? e.json() : null).then((e) => e?.["park-access"]?.stats ?? null).catch(() => null), fe.set(t.id, n)), n;
}
var me = /* @__PURE__ */ new Map(), he = /* @__PURE__ */ new Set([
	"water",
	"pond",
	"reservoir",
	"river",
	"lake",
	"basin"
]), ge = /* @__PURE__ */ new Set([
	"rau",
	"river",
	"canal"
]);
function _e(t) {
	let n = me.get(t.id);
	return n || (n = (async () => {
		let n = {
			lakes: [],
			rivers: [],
			woods: [],
			named: [],
			districts: []
		}, r = t.sources?.water?.url;
		if (r) try {
			let e = await Y(r, ["areas", "lines"], 13);
			for (let t of e.areas) he.has(String(t.props.kind)) && !/rezervor/i.test(String(t.props.name ?? "")) && n.lakes.push(...X(t.geom));
			for (let t of e.lines) if (ge.has(String(t.props.kind)) && String(t.props.name ?? "") !== "Canalul Morii") {
				let e = t.geom, r = e.type === "LineString" ? [e.coordinates] : e.type === "MultiLineString" ? e.coordinates : [];
				n.rivers.push(...r);
				let i = String(t.props.name ?? "");
				if (i) for (let e of r) n.named.push({
					name: i,
					line: e
				});
			}
		} catch {}
		try {
			let r = await fetch(e(`data/${t.id}/smell-green.geojson`));
			if (r.ok) {
				let e = await r.json();
				for (let t of e.features) t.properties.kind === "wood" && n.woods.push(...X(t.geometry));
			}
		} catch {}
		try {
			let r = await fetch(e(`data/${t.id}/subunits.geojson`));
			if (r.ok) {
				let e = await r.json();
				for (let t of e.features) {
					let e = X(t.geometry)[0]?.[0];
					t.properties.name && e && n.districts.push({
						name: t.properties.name,
						ring: e
					});
				}
			}
		} catch {}
		return n;
	})(), me.set(t.id, n)), n;
}
var ve = (e) => {
	let t = Infinity, n = -Infinity, r = Infinity, i = -Infinity;
	for (let a of e[0] ?? []) t = Math.min(t, a[0]), n = Math.max(n, a[0]), r = Math.min(r, a[1]), i = Math.max(i, a[1]);
	return {
		x0: t,
		x1: n,
		y0: r,
		y1: i
	};
};
function ye(e, t) {
	let n = 0;
	for (let [r, i] of t) e.some(({ poly: e, b: t }) => r >= t.x0 && r <= t.x1 && i >= t.y0 && i <= t.y1 && Z(e, r, i)) && (n += 1);
	return n / t.length;
}
function be(e, t, n) {
	let r = Infinity;
	for (let i of e) for (let e = 1; e < i.length; e++) {
		let [a, o] = i[e - 1], [s, c] = i[e], l = s - a, u = c - o, d = l * l + u * u, f = d > 0 ? Math.max(0, Math.min(1, ((t - a) * l + (n - o) * u) / d)) : 0;
		r = Math.min(r, Math.hypot(t - (a + f * l), n - (o + f * u)));
	}
	return r;
}
var q = /* @__PURE__ */ new WeakMap();
function J(e, t) {
	let n = q.get(e);
	if (t) {
		let t = n ?? {
			vis: /* @__PURE__ */ new Map(),
			terrain: e.getTerrain()
		};
		for (let n of e.getStyle().layers) {
			if (n.type === "background" || n.id === "three:hex-board") continue;
			let r = String(e.getLayoutProperty(n.id, "visibility") ?? "visible");
			r !== "none" && (t.vis.has(n.id) || t.vis.set(n.id, r), e.setLayoutProperty(n.id, "visibility", "none"));
		}
		e.getTerrain() && (n || (t.terrain = e.getTerrain()), e.setTerrain(null)), t.watch || (t.watch = () => {
			q.get(e) && J(e, !0);
		}, e.on("styledata", t.watch)), q.set(e, t), typeof document < "u" && (document.documentElement.dataset.tray = "1");
	} else if (n) {
		n.watch && e.off("styledata", n.watch), q.delete(e);
		for (let [t, r] of n.vis) e.getLayer(t) && e.setLayoutProperty(t, "visibility", r);
		n.terrain && !e.getTerrain() && e.setTerrain(n.terrain), q.delete(e), typeof document < "u" && delete document.documentElement.dataset.tray;
	}
}
var xe = /* @__PURE__ */ new WeakMap(), Se = (e, t, n) => {
	let r = 2 ** n, i = t * Math.PI / 180;
	return [Math.floor((e + 180) / 360 * r), Math.floor((1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * r)];
};
async function Y(t, n, r = 12) {
	let i = new L(e(t)), a = await i.getHeader(), o = Math.max(a.minZoom, Math.min(r, a.maxZoom)), s = (e) => {
		let [t, n] = Se(a.minLon, a.maxLat, e), [r, i] = Se(a.maxLon, a.minLat, e);
		return {
			x0: t,
			y0: n,
			x1: r,
			y1: i,
			n: (r - t + 1) * (i - n + 1)
		};
	};
	for (; o > a.minZoom && s(o).n > 64;) --o;
	let { x0: c, y0: l, x1: u, y1: d } = s(o), f = Object.fromEntries(n.map((e) => [e, []])), p = [];
	for (let e = c; e <= u; e++) for (let t = l; t <= d; t++) p.push((async () => {
		let r = await i.getZxy(o, e, t);
		if (!r?.data) return;
		let a = new V(new se(new Uint8Array(r.data)));
		for (let r of n) {
			let n = a.layers[r];
			for (let i = 0; n && i < n.length; i++) {
				let a = n.feature(i);
				f[r].push({
					props: a.properties,
					geom: a.toGeoJSON(e, t, o).geometry
				});
			}
		}
	})());
	return await Promise.all(p), f;
}
var X = (e) => e.type === "Polygon" ? [e.coordinates] : e.type === "MultiPolygon" ? e.coordinates : [];
async function Ce(e) {
	let t = e.sources?.play?.url;
	if (!t) return null;
	let n = await Y(t, ["cells", "places"]), r = /* @__PURE__ */ new Map();
	for (let e of n.cells) {
		let t = String(e.props.id ?? ""), n = Number(e.props.pop), i = Number(e.props.park_ok_pct);
		if (!t || !Number.isFinite(n)) continue;
		let a = r.get(t);
		a || r.set(t, a = {
			x0: Infinity,
			x1: -Infinity,
			y0: Infinity,
			y1: -Infinity,
			pop: n,
			share: n > 0 && Number.isFinite(i) ? i : null
		});
		for (let t of X(e.geom)) for (let e of t[0] ?? []) a.x0 = Math.min(a.x0, e[0]), a.x1 = Math.max(a.x1, e[0]), a.y0 = Math.min(a.y0, e[1]), a.y1 = Math.max(a.y1, e[1]);
	}
	let i = [...r].filter(([, e]) => Number.isFinite(e.x0)).map(([e, t]) => ({
		id: e,
		lng: (t.x0 + t.x1) / 2,
		lat: (t.y0 + t.y1) / 2,
		pop: t.pop,
		share: t.share
	}));
	if (i.length < 2) return null;
	let a = n.places.filter((e) => e.props.kind === "park" && e.props.free !== !1).flatMap((e) => X(e.geom)), o = null, s = e.sources?.hex?.url;
	if (s) try {
		let e = await Y(s, ["hex"]);
		o = /* @__PURE__ */ new Map();
		for (let t of e.hex) {
			let e = String(t.props.id ?? ""), n = Number(t.props.trees);
			e && Number.isFinite(n) && !o.has(e) && o.set(e, n);
		}
	} catch {
		o = null;
	}
	return {
		centre: [i.reduce((e, t) => e + t.lng, 0) / i.length, i.reduce((e, t) => e + t.lat, 0) / i.length],
		cells: i,
		parks: a,
		trees: o
	};
}
var we = (e, t, n) => {
	let r = !1;
	for (let i = 0, a = e.length - 1; i < e.length; a = i++) {
		let [o, s] = e[i], [c, l] = e[a];
		s > n != l > n && t < (c - o) * (n - s) / (l - s) + o && (r = !r);
	}
	return r;
}, Z = (e, t, n) => !!e[0] && we(e[0], t, n) && !e.slice(1).some((e) => we(e, t, n));
function Te(t, n) {
	let r = `${t.id}|${n}`, i = K.get(r);
	return i || (i = (async () => {
		let r = await Ce(t);
		if (!r) return null;
		let i = I.fromLngLat(r.centre, 0), a = i.meterInMercatorCoordinateUnits(), o = (e, t) => {
			let n = I.fromLngLat([e, t], 0);
			return [(n.x - i.x) / a, -(n.y - i.y) / a];
		}, c = (e, t) => {
			let n = new I(i.x + e * a, i.y - t * a, 0).toLngLat();
			return [n.lng, n.lat];
		}, l = r.cells.map((e) => {
			let [t, n] = o(e.lng, e.lat);
			return {
				...e,
				x: t,
				y: n
			};
		}), u = 0;
		for (let e of l) u = Math.max(u, Math.hypot(e.x, e.y));
		let d = t.sources?.terrain, f = null;
		if (d?.url) try {
			f = await le(d.url, d.tileSize ?? 256, r.centre[0], r.centre[1], (u + n + 2e3) / 1e3, d.maxzoom);
		} catch {
			f = null;
		}
		let p = 0, m = (e, t, n, r) => {
			let i = f ? s((e, t) => {
				let [n, r] = c(e, t);
				return f(n, r);
			}, e, t, n, r) : null;
			return i === null && (p += 1), i;
		}, h = P(l.map((e) => ({
			id: e.id,
			x: e.x,
			y: e.y,
			pop: e.pop,
			sharePct: e.share,
			elev: null
		})));
		if (!h) return null;
		let g = h.hex[9], _ = l.map((e) => {
			let t = F(e.x, e.y, g.radius, g.rot).map((e) => c(e.x, e.y)), n = r.parks.length ? t.filter(([e, t]) => r.parks.some((n) => Z(n, e, t))).length / t.length : null;
			return {
				id: e.id,
				x: e.x,
				y: e.y,
				pop: e.pop,
				sharePct: e.share,
				elev: m(e.x, e.y, g.radius, g.rot),
				green: n,
				trees: r.trees ? r.trees.get(e.id) ?? 0 : null
			};
		}), v = await fetch(e(`data/${t.id}/boundary.geojson`)).then((e) => e.ok ? e.json() : null).catch(() => null), y = v?.features?.[0]?.geometry ?? v?.geometry ?? null, b = y ? X(y) : [], x = b.length ? (e, t) => {
			let [n, r] = c(e, t);
			return b.some((e) => Z(e, n, r));
		} : void 0, S = P(_, m, x);
		if (!S) return null;
		let C = await fetch(e(`data/${t.id}/manifest.json`)).then((e) => e.ok ? e.json() : null).then((e) => e?.["hex-pop"]?.stats ?? null).catch(() => null), w = [
			1,
			2,
			3,
			4
		].map((e) => Number(C?.[`r9_q5_break_${e}`])), T = w.every(Number.isFinite) && w.every((e, t) => t === 0 || e > w[t - 1]) ? w : null, E = T ? await fetch(e(`data/${t.id}/hex-pop.json`)).then((e) => e.ok ? e.json() : null).then((e) => e?.cells ?? null).catch(() => null) : null;
		if (E) for (let e of S.cells[9]) {
			let t = E[e.id];
			t && Number.isFinite(t[1]) && (e.density = t[1]);
		}
		else T = null;
		if (b.length) {
			let e = S.hex[9].radius;
			for (let t of S.cells[9]) t.filler && (t.edge = [[0, 0], ...Array.from({ length: 12 }, (t, n) => [Math.cos(n * Math.PI / 6) * .92 * e, Math.sin(n * Math.PI / 6) * .92 * e])].some(([e, n]) => {
				let [r, i] = c(t.x + e, t.y + n);
				return b.some((e) => Z(e, r, i));
			}));
		}
		let D = Number(C?.r9_height_m_per_1000), O = Number.isFinite(D) && D > 0 ? D : null;
		return {
			centre: r.centre,
			grid: S,
			elevAt: m,
			flat: p,
			toLngLat: c,
			toLocal: o,
			densityBreaks: T,
			per1000: O
		};
	})().catch(() => null), K.set(r, i), i.then((e) => {
		e || K.delete(r);
	})), i;
}
function Ee(e, t, n, i, a = null) {
	let o = O(n.quality, i), s = `${e.id}|${n.apron}|${o.apron}|${n.apronRes}`, c = de.get(s);
	c || (c = T(t.grid, n.apron, n.apronRes === 9 ? o.apron * 7 : o.apron, t.elevAt, n.apronRes), de.set(s, c));
	let u = n.resolution, f = n.from && n.from !== n.resolution ? n.from : n.resolution;
	if (n.residentsMatch && t.per1000) n = {
		...n,
		residentsGain: t.per1000 / (600 / x * 1e3)
	};
	else if (n.residentsMatch) {
		let e = E(t.grid, c), i = -Infinity, a = 0;
		for (let e of t.grid.cells[9]) e.elev !== null && Number.isFinite(e.elev) && !t.grid.holes?.has(e.id) && (i = Math.max(i, e.elev)), Number.isFinite(e.density) && (a = Math.max(a, e.density));
		let o = e !== null && Number.isFinite(i) ? (i - e) * n.exaggeration : null, s = r(a);
		o && s && (n = {
			...n,
			residentsGain: o / s
		});
	}
	let p = g(t.grid, c, n, f, u), m = E(t.grid, c), v = t.grid.cells[f], y = h(v, n), C = [];
	if (n.pieces) for (let e of f === u ? [u] : [f, u]) {
		let r = t.grid.cells[e], i = new Map(r.map((e) => [e.id, e])), a = e === f ? new Map(v.map((e, t) => [e.id, y[t]])) : null;
		for (let s of _(r, t.grid.hex[e], o.pieces)) C.push({
			...s,
			top: d(i.get(s.cell), n, m),
			delay: a?.get(s.cell) ?? 0
		});
	}
	let D = Infinity, k = -Infinity, A = Infinity, j = -Infinity, N = 0;
	for (let e of p) D = Math.min(D, e.to.x), k = Math.max(k, e.to.x), A = Math.min(A, e.to.y), j = Math.max(j, e.to.y), N = Math.max(N, e.to.height, e.from.height);
	let P = n.clouds ? te(e.id, n.cloudCount || o.clouds, {
		x0: D,
		x1: k,
		y0: A,
		y1: j,
		top: Math.max(N, 600)
	}) : [];
	if (n.classPalette === "violet") {
		let e = new Map(b.map((e, t) => [e.toLowerCase(), w[t]]));
		for (let t of p) for (let n of [t.from, t.to]) {
			let t = e.get(n.color.toLowerCase());
			t && (n.color = t);
		}
	}
	if (n.colorBy === "density" && !t.densityBreaks && console.warn("hex board: no hex-pop for", e.id, "- density classes not drawn"), n.colorBy === "density") {
		let e = t.densityBreaks, r = n.tray ? 15 - S : n.plinth;
		l(e);
		let i = new Map([
			7,
			8,
			9
		].flatMap((e) => t.grid.cells[e].map((e) => [e.id, e])));
		for (let t of p) {
			let a = i.get(t.id);
			if (a?.filler && a.edge) {
				t.to.color = M[0], t.to.hatch = !1, t.to.layer = n.textures ? 0 : -1, t.to.height = r;
				continue;
			}
			if (a?.filler) {
				t.to.color = ee, t.to.hatch = !1, t.to.outline = !0, t.to.layer = -1, n.tray && (t.to.height = 1);
				continue;
			}
			if (!a || !(a.pop > 0)) {
				a && (t.to.color = M[0], t.to.hatch = !1, t.to.layer = n.textures ? 0 : -1, t.to.height = r);
				continue;
			}
			let o = a.density ?? NaN, s = Number.isFinite(o) && e !== null ? ue(o, e) : -1;
			for (let e of [t.from, t.to]) e.color = s >= 0 ? M[s] : n.sideColor, e.hatch = !1, s >= 0 && n.textures && (e.layer = s);
		}
	}
	let F = {
		prisms: p,
		pieces: C,
		clouds: P,
		from: f,
		to: u,
		sideColor: n.sideColor,
		gap: n.gap,
		cellRise: n.cellRise,
		opacity: n.opacity
	};
	return (n.top !== "class" || n.tray) && a && Ne(e, t, n, c, F, o.pieces, a), n.tray && n.labels !== "none" && a && ke(e, t, n, F, a), {
		draw: F,
		apron: c
	};
}
var De = [
	"Mănăștur",
	"Gheorgheni",
	"Mărăști",
	"Grigorescu",
	"Zorilor",
	"Gruia",
	"Someșeni"
], Oe = ["Someșul Mic", "Nadăș"];
function ke(e, t, n, r, i) {
	let o = r.prisms.filter((e) => !e.to.hidden), s = o.filter((e) => e.to.layer !== 5), c = o.filter((e) => e.to.layer === 5);
	if (!s.length) return;
	let l = s[0].to.radius, u = l * Math.sqrt(3), d = n.labels === "small" ? .6 : 1, f = (e) => c.some((t) => Math.hypot(t.to.x - e.to.x, t.to.y - e.to.y) < 1.15 * u), p = [], m = (e, t, n = () => !0) => {
		let r = null, i = Infinity;
		for (let a of s) {
			if (!n(a) || p.some((e) => Math.hypot(e.x - a.to.x, e.y - a.to.y) < 4 * u)) continue;
			let o = Math.hypot(a.to.x - e, a.to.y - t);
			o < i && (i = o, r = a);
		}
		return r && p.push({
			x: r.to.x,
			y: r.to.y
		}), r;
	}, h = [], g = (e, t, n, r = 1) => {
		e && h.push({
			x: e.to.x,
			y: e.to.y,
			top: e.to.height,
			delay: e.delay,
			text: t,
			kind: n,
			mast: (n === "flag" ? 4.6 : 2.2) * l * d * r,
			h: (n === "flag" ? 1.7 : 1.15) * l * d * r
		});
	}, [_, v] = t.toLocal(e.center[0], e.center[1]);
	g(m(_, v), e.name?.ro ?? "Cluj-Napoca", "flag", 1.35);
	for (let e of De) {
		let n = i.districts.find((t) => t.name === e);
		if (!n) continue;
		let r = 0, a = 0, o = 0;
		for (let e of t.grid.cells[9]) {
			if (e.filler || !(e.pop > 0)) continue;
			let [i, s] = t.toLngLat(e.x, e.y);
			Z([n.ring], i, s) && (r += e.x * e.pop, a += e.y * e.pop, o += e.pop);
		}
		if (!(o > 0)) {
			r = 0, a = 0, o = 0;
			for (let [e, i] of n.ring) {
				let [n, s] = t.toLocal(e, i);
				r += n, a += s, o += 1;
			}
		}
		g(m(r / o, a / o), e, "flag");
	}
	for (let e of Oe) {
		let n = [];
		for (let r of i.named.filter((t) => t.name === e)) for (let [e, i] of r.line) {
			let r = t.toLocal(e, i);
			c.some((e) => Math.hypot(e.to.x - r[0], e.to.y - r[1]) < u) && n.push(r);
		}
		if (!n.length) continue;
		let r = n[Math.floor(n.length / 2)];
		g(m(r[0], r[1], f), e, "sign");
	}
	if (r.labels = h, n.labels === "full") for (let e of s) {
		if (!f(e)) continue;
		let t = a(D(`${e.id}|bank`));
		if (!(t() > .5)) for (let n = 0, i = 1 + Math.floor(t() * 2); n < i; n++) {
			let n = t() * Math.PI * 2, i = .5 * l * t(), a = .11 * l * (.7 + .5 * t());
			r.pieces.push({
				kind: "bankstone",
				cell: e.id,
				res: -1,
				x: e.to.x + i * Math.cos(n),
				y: e.to.y + i * Math.sin(n),
				r: a,
				h: a * .8,
				turn: t() * Math.PI * 2,
				top: e.to.height,
				delay: e.delay
			});
		}
	}
}
var Ae = /* @__PURE__ */ new Map();
function Q(e, t, n, r, i, a, o) {
	let s = Ae.get(e.id);
	s || (s = /* @__PURE__ */ new Map(), Ae.set(e.id, s));
	let c = `${Math.round(r)}|${Math.round(i)}|${Math.round(a)}`, l = s.get(c);
	if (!l) {
		let u = Me(e, t, n), d = F(r, i, a, o).map((e) => t.toLngLat(e.x, e.y));
		l = {
			water: u.lakes.length > 0 && ye(u.lakes, d) >= .4 || be(u.rivers, r, i) < .87 * a,
			wood: u.woods.length ? ye(u.woods, d) : null
		}, s.set(c, l);
	}
	return l;
}
var je = /* @__PURE__ */ new Map();
function Me(e, t, n) {
	let r = je.get(e.id);
	return r || (r = {
		lakes: n.lakes.map((e) => ({
			poly: e,
			b: ve(e)
		})),
		woods: n.woods.map((e) => ({
			poly: e,
			b: ve(e)
		})),
		rivers: n.rivers.map((e) => e.map(([e, n]) => t.toLocal(e, n)))
	}, je.set(e.id, r)), r;
}
function Ne(e, t, n, r, a, o, s) {
	let l = t.grid, u = E(l, r), f = [...l.cells[9].filter((e) => !l.holes?.has(e.id)).map((e) => e.elev), ...r.map((e) => e.elev)], p = A(f), m = Infinity, g = -Infinity;
	for (let e of f) e !== null && Number.isFinite(e) && (m = Math.min(m, e), g = Math.max(g, e));
	y(p ? {
		edges: p,
		lo: m,
		hi: g
	} : null);
	let _ = (e) => u === null ? null : u + Math.max(0, e - n.plinth) / n.exaggeration, v = (e) => `${Math.round(e.x)}|${Math.round(e.y)}`, b = n.water ? a.prisms.map((e) => e.to).filter((n) => !n.hidden && Q(e, t, s, n.x, n.y, n.radius, n.rot).water) : [], x = new Set(b.filter((e) => !b.some((t) => t !== e && Math.hypot(e.x - t.x, e.y - t.y) < 1.9 * e.radius)).map(v)), C = a.prisms.map((e) => e.to).filter((e) => !e.hidden), w = new Set(b.map(v).filter((e) => !x.has(e))), T = (e) => C.filter((t) => t !== e && Math.hypot(e.x - t.x, e.y - t.y) < 1.9 * e.radius), D = (e) => {
		let t = T(e), n = t.filter((e) => w.has(v(e))).length;
		return n >= 5 || t.length < 6 && t.length >= 2 && n === t.length;
	}, O = C.filter((e) => !w.has(v(e)) && D(e)), ee = new Set(O.map(v)), te = C.filter((e) => w.has(v(e))), N = (e) => {
		let t = T(e).filter((e) => w.has(v(e)));
		if (t.length <= 1) return !0;
		let n = /* @__PURE__ */ new Set([v(t[0])]), r = [t[0]];
		for (; r.length;) {
			let t = r.pop();
			for (let i of te) {
				let a = v(i);
				i === e || n.has(a) || Math.hypot(t.x - i.x, t.y - i.y) >= 1.9 * t.radius || (n.add(a), r.push(i));
			}
		}
		return t.every((e) => n.has(v(e)));
	}, P = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Set();
	for (let e of O) {
		let t = T(e).filter((e) => w.has(v(e)) && !P.has(v(e))).filter((t) => T(t).some((t) => t !== e && !w.has(v(t)) && !ee.has(v(t)))).find((e) => {
			w.delete(v(e));
			let t = N(e);
			return t || w.add(v(e)), t;
		});
		t ? P.add(v(t)) : F.add(v(e));
	}
	let I = (e) => {
		let [n, r] = e.split("|").map(Number);
		return t.toLngLat(n, r).map((e) => Number(e.toFixed(5)));
	};
	P.size && console.info("hex board: islands joined to the bank with sand", [...P].map(I)), F.size && console.info("hex board: lone land cells drawn as water", [...F].map(I)), x.size && console.info("hex board: lone water cells drawn as land", [...x].map((e) => {
		let [n, r] = e.split("|").map(Number);
		return t.toLngLat(n, r).map((e) => Number(e.toFixed(5)));
	}));
	let L = (r) => {
		if (n.top === "class") return r;
		let a = _(r.height);
		if (P.has(v(r))) return {
			...r,
			color: M[1],
			hatch: !1,
			layer: 1
		};
		if (n.water && (F.has(v(r)) || !x.has(v(r)) && Q(e, t, s, r.x, r.y, r.radius, r.rot).water)) return {
			...r,
			height: n.tray ? 1 : n.plinth * .85,
			color: M[5],
			hatch: !1,
			layer: 5
		};
		if (n.top === "gray" || !p || a === null) return {
			...r,
			color: i(a, m, g),
			hatch: !1,
			layer: -1
		};
		let o = k(a, p);
		return {
			...r,
			color: M[o],
			hatch: !1,
			layer: o
		};
	}, R = n.fadeTo === "class", ne = new Map(l.cells[9].map((e) => [e.id, e])), re = (e) => {
		let t = ne.get(e.id);
		return t?.filler && n.colorBy === "density" && n.tray ? t.edge ? 15 - S : 1 : t && !t.filler && !(t.pop > 0) && n.colorBy === "density" && n.tray ? 15 - S : t ? d({
			...t,
			res: 9
		}, {
			...n,
			heightMode: "residents"
		}, u) : n.plinth;
	};
	if (a.prisms = a.prisms.map((e) => {
		let t = L(e.from);
		return {
			...e,
			from: t,
			to: R ? {
				...e.to,
				height: re(e),
				layer: n.colorBy === "density" ? e.to.layer ?? -1 : -1
			} : L(e.to)
		};
	}), a.style = {
		textures: n.textures && (n.top === "bands" || n.colorBy === "density"),
		texMeters: n.texMeters,
		light: n.light,
		snow: n.snow,
		lowpoly: !0,
		fade: R,
		wave: n.wave
	}, n.tray) {
		let e = 0, t = 0, r = 0, i = 0;
		for (let n of a.prisms) n.to.hidden || (e += n.to.x, t += n.to.y, r += 1);
		e /= Math.max(1, r), t /= Math.max(1, r);
		for (let n of a.prisms) n.to.hidden || (i = Math.max(i, Math.hypot(n.to.x - e, n.to.y - t) + n.to.radius));
		let o = n.plinth * .66;
		a.style.globe = {
			r: i * 1.08,
			cx: e,
			cy: t,
			seaTop: o,
			wallTop: o + Math.max(8, i * .004)
		};
		let s = i * 1.08;
		if (a.clouds = a.clouds.map((n, r, i) => {
			let a = n.turn + r * 2 * Math.PI / Math.max(1, i.length), o = s + n.r * 1.3 + n.z % 300;
			return {
				...n,
				x: e + Math.cos(a) * o,
				y: t + Math.sin(a) * o,
				z: 120 + n.z % 200
			};
		}), n.twin) {
			let n = i * 1.08, r = typeof document < "u" && document.documentElement.lang === "ro";
			a.style.globe.twin = 2.25 * n, a.style.globe.align = 6;
			let o = (r, i) => ({
				x: e,
				y: t + .97 * n,
				top: 0,
				delay: 0,
				text: r,
				kind: "sign",
				mast: .2 * n,
				h: .085 * n,
				tray: i
			});
			a.labels = [o(r ? "Eșantionează terenul" : "Samples the ground", 1), o(r ? "Numără oameni" : "Counts people", 2)];
		}
	}
	if (!(n.forest || n.stones || n.pieces)) {
		a.pieces = [];
		return;
	}
	let z = [], B = a.from === a.to ? [a.to] : [a.from, a.to], ie = l.cells[a.from], ae = h(ie, n), oe = new Map(ie.map((e, t) => [e.id, ae[t]]));
	for (let r of B) {
		let i = l.hex[r];
		for (let o of l.cells[r]) {
			let c = Q(e, t, s, o.x, o.y, i.radius, i.rot), l = d(o, n, u), f = _(l);
			z.push({
				id: o.id,
				res: r,
				x: o.x,
				y: o.y,
				radius: i.radius,
				rot: i.rot,
				wood: c.wood,
				water: c.water,
				band: p && f !== null ? k(f, p) : 0,
				pop: o.filler ? 0 : o.pop,
				areaKm2: j[r],
				top: l,
				delay: r === a.from ? oe.get(o.id) ?? 0 : 0
			});
		}
	}
	let V = l.hex[n.apronRes], se = Math.max(0, n.rise - n.cellRise);
	r.forEach((r, i) => {
		if (r.under.includes(a.to)) return;
		let o = Q(e, t, s, r.x, r.y, V.radius, V.rot), c = d({
			elev: r.elev,
			filler: !0
		}, n, u), l = _(c);
		z.push({
			id: `apron-${i}`,
			res: -1,
			x: r.x,
			y: r.y,
			radius: V.radius,
			rot: V.rot,
			wood: o.wood,
			water: o.water,
			band: p && l !== null ? k(l, p) : 0,
			pop: 0,
			areaKm2: j[8],
			top: c,
			delay: n.rise > 0 ? se : 0
		});
	});
	let ce = new Map(z.map((e) => [`${e.res}|${e.id}`, e]));
	a.pieces = c(z, n, o).map((e) => {
		let t = ce.get(`${e.res}|${e.cell}`);
		return {
			...e,
			top: t.top,
			delay: t.delay
		};
	}), console.info(`hex board style: ${e.id}, bands ${p ? p.join(" / ") : "none"} m (heights ${Math.round(m)}-${Math.round(g)} m), water ${a.prisms.filter((e) => e.to.layer === 5 || e.from.layer === 5).length} prisms, symbols ${a.pieces.length} (trees ${a.pieces.filter((e) => e.kind === "tree").length}, stones ${a.pieces.filter((e) => e.kind === "stone").length}, houses ${a.pieces.filter((e) => e.kind === "house").length}), lakes ${s.lakes.length}, rivers ${s.rivers.length}, woods ${s.woods.length}`);
}
function $(e) {
	W.get(e)?.(), W.delete(e), u(null), e.getLayer("three:hex-board") && e.removeLayer(H), U.delete(e), xe.delete(e), J(e, !1), v(null), y(null), R(null);
}
var Pe = (e, t, n) => JSON.stringify([
	e.id,
	n,
	t.resolution,
	t.from,
	t.heightMode,
	t.exaggeration,
	t.residentsGain,
	t.residentsMatch,
	t.sideColor,
	t.pieces,
	t.clouds,
	t.rise,
	t.cellRise,
	t.apron,
	t.apronRes,
	t.plinth,
	t.gap,
	t.quality,
	t.opacity,
	t.top,
	t.textures,
	t.texMeters,
	t.water,
	t.forest,
	t.stones,
	t.light,
	t.snow,
	t.fadeTo,
	t.fadeAt,
	t.fade,
	t.wave,
	t.tray,
	t.cloudCount,
	t.labels,
	t.classPalette,
	t.colorBy,
	t.twin
]);
async function Fe(e, r, i, a) {
	let s = m(n(i)), c = {};
	G.set(e, c), W.get(e)?.(), W.delete(e);
	let l = typeof location < "u" && p(location.search) || t("zi20-tabla");
	if (!s.enabled || !l) {
		u(null), oe(e, H, "hexBoard", () => $(e)), (!e.getLayer("three:hex-board") || e.getLayoutProperty("three:hex-board", "visibility") === "none") && v(null);
		return;
	}
	let d = await Te(r, s.apron);
	if (G.get(e) !== c || !e.getStyle()) return;
	if (!d) {
		console.info(`hex board: ${r.id}, the cells could not be read (source play, layer cells): nothing drawn`), $(e);
		return;
	}
	let h = s.top !== "class" || s.labels !== "none" ? await _e(r) : null;
	if (G.get(e) !== c || !e.getStyle()) return;
	let g = ie(e), _ = Pe(r, s, g), { draw: y, apron: b } = Ee(r, d, s, g, h), x = U.get(e);
	try {
		if (x && x.place === r.id) x.key !== _ && (x.layer.set(y), x.key = _), ae(e, H), e.getLayer("three:hex-board") || e.addLayer(x.layer, a && e.getLayer(a) ? a : void 0);
		else {
			x && $(e);
			let { HexBoardLayer: t } = await import("./hex-board-layer-lMPDSrtD.js");
			if (G.get(e) !== c || !e.getStyle()) return;
			let n = new t(H, d.centre, y);
			e.addLayer(n, a && e.getLayer(a) ? a : void 0), x = {
				layer: n,
				key: _,
				place: r.id
			}, U.set(e, x), console.info(`hex board: ${r.id}, ${d.grid.cells[9].filter((e) => !e.filler).length} cells + ${d.grid.atoms.filter((e) => e.filler).length} terrain-only parts, apron ${b.length}, symbols ${y.pieces.length}, hexagons without terrain ${d.flat}, relief x${s.exaggeration}`);
		}
	} catch (t) {
		console.info("hex board: could not mount", t instanceof Error ? `${t.message} ${t.stack?.split("\n")[1] ?? ""}` : t), $(e);
		return;
	}
	xe.set(e, {
		grid: d.grid,
		apron: b,
		look: s,
		draw: y
	}), J(e, s.tray), s.tray ? R(null) : pe(r).then((t) => {
		G.get(e) === c && R(ne(t, s));
	}), v({
		res: y.to,
		rows: {
			en: o(d.grid, b, s, y.to, "en"),
			ro: o(d.grid, b, s, y.to, "ro")
		},
		exaggeration: s.exaggeration,
		heightMode: s.heightMode,
		palette: s.classPalette
	});
	let S = x.layer, w = C(s), T = re() && !z(), E = (e) => S.phase(N(s, e, T));
	u(E);
	let D = B();
	if (z() && (E(f() ?? Math.max(0, B() - D)), f() !== null)) return;
	let O = 0, k = !1, A = () => {
		if (k) return;
		let t = f() ?? B() - D;
		E(t), f() !== null || t < w ? (O = requestAnimationFrame(A), ce(e)) : k = !0;
	};
	A(), W.set(e, () => {
		k || cancelAnimationFrame(O), k = !0;
	});
}
export { Fe as setHexBoard };
