import { t as e } from "./data-B5gVUXGp.js";
import { n as t } from "./esm-BUcuXUhx.js";
import { t as n } from "./motion-jNm3kfKg.js";
import { n as r } from "./fx-off-BNtySoDK.js";
import { r as i, t as a } from "./pbf-ek21XMTG.js";
import { a as o, c as s, i as c, l, n as u, o as d, r as f, s as p, t as m, u as h } from "./park-fx-common-CteX0g7K.js";
var g = /* @__PURE__ */ new Map();
function _(e, t) {
	let n = g.get(e);
	return n || (n = t(), g.set(e, n)), n;
}
var v = (t, n) => _(`hero:${t.id}:${n ?? ""}`, async () => ((await fetch(e(n ?? `data/${t.id}/utopia-hero.geojson`)).then((e) => e.ok ? e.json() : null).catch(() => null))?.features ?? []).flatMap((e) => e.geometry.type === "Polygon" ? [e.geometry.coordinates] : e.geometry.type === "MultiPolygon" ? e.geometry.coordinates : [])), y = (t) => _(`manifest:${t.id}`, () => fetch(e(`data/${t.id}/manifest.json`)).then((e) => e.ok ? e.json() : null).catch(() => null)), b = async (e, t) => (await y(e))?.[t]?.stats ?? {}, x = (e, t) => Math.floor((e + 180) / 360 * 2 ** t), S = (e, t) => {
	let n = e * Math.PI / 180;
	return Math.floor((1 - Math.log(Math.tan(n) + 1 / Math.cos(n)) / Math.PI) / 2 * 2 ** t);
}, C = (n) => _(`parks:${n.id}`, async () => {
	let r = n.sources?.utopia;
	if (!r?.url) return [];
	try {
		let n = new t(e(r.url)), o = await n.getHeader(), s = o.minZoom, c = [];
		for (let e = x(o.minLon, s); e <= x(o.maxLon, s); e++) for (let t = S(o.maxLat, s); t <= S(o.minLat, s); t++) {
			let r = await n.getZxy(s, e, t), o = r && new i(new a(new Uint8Array(r.data))).layers.candidates;
			if (o) for (let n = 0; n < o.length; n++) {
				let r = o.feature(n);
				r.properties.kind === "parking" && c.push(r.toGeoJSON(e, t, s));
			}
		}
		return m(c);
	} catch {
		return [];
	}
}), ee = (t) => _(`wind:${t.id}`, () => fetch(e(`data/${t.id}/wind.json`)).then((e) => e.ok ? e.json() : null).catch(() => null)), w = (t) => _(`gj:${t}`, () => fetch(e(t)).then((e) => e.ok ? e.json() : null).catch(() => null)), T = {
	enabled: !1,
	ring: 170,
	width: 12,
	span: .16,
	color: "#c8f59a",
	front: !0,
	frontWidth: 110,
	frontColor: "#8fdc6e"
};
function E(e, t) {
	let n = t.map((t) => d(e, [t.lng, t.lat]));
	return {
		d: n,
		max: Math.max(1, ...n)
	};
}
function te(e, t, n, r, i) {
	let a = (u(r) * t * (1 + i.span) - e) / Math.max(1, i.span * t);
	if (a <= 0 || a >= .999) return null;
	let o = .35 + .65 * Math.min(1, Math.sqrt(Math.max(0, n) / 2));
	return {
		r: i.ring * o * (.12 + .88 * h(a)),
		a: (1 - a) ** 1.4
	};
}
function ne(e, t, n) {
	return t <= .001 || t >= .999 ? null : {
		r: t * e * (1 + n),
		a: .55 * Math.sin(Math.PI * t)
	};
}
var re = {
	enabled: !1,
	perHa: .1,
	arc: 160,
	color: "#9ee37d",
	flight: .6
};
function D(e, t, n, r) {
	let i = [];
	e.forEach((e, n) => {
		let a = Math.max(1, Math.round(e.ha / r));
		for (let e = 0; e < a; e++) i.push({
			p: t[n],
			seed: n * 1031 + e + 1,
			park: n
		});
	}), i.sort((e, t) => e.p[0] - t.p[0] || e.p[1] - t.p[1]);
	let a = Math.ceil(Math.sqrt(i.length)), o = n / a, s = [];
	for (let e = 0; e < a; e++) for (let t = 0; t < a; t++) s.push([-n / 2 + (e + .5) * o, -n / 2 + (t + .5) * o]);
	return i.map((e, t) => ({
		from: e.p,
		to: s[t],
		seed: e.seed,
		park: e.park
	}));
}
function ie(e, t, n) {
	let r = l(e.seed, 3) * (1 - n.flight), i = u((t - r) / n.flight);
	if (t <= r) return null;
	let a = h(i);
	return {
		x: e.from[0] + (e.to[0] - e.from[0]) * a,
		y: e.from[1] + (e.to[1] - e.from[1]) * a,
		z: n.arc * Math.sin(Math.PI * i) * (.7 + .3 * l(e.seed, 4)),
		landed: i
	};
}
var ae = {
	enabled: !1,
	count: 70,
	speed: 1.3,
	size: 3.2,
	colors: [
		"#ffe2b8",
		"#ff9f80",
		"#a8d8ff",
		"#f4f4f4",
		"#ffd166"
	]
};
function oe(e, t, n = 8) {
	let r = p(e, t * 2, n), i = [];
	for (let e = 0; e + 1 < r.length; e += 2) i.push({
		a: r[e],
		b: r[e + 1],
		len: Math.max(1, Math.hypot(r[e + 1][0] - r[e][0], r[e + 1][1] - r[e][1])),
		phase: l(n + e, 5),
		seed: n + e
	});
	return i;
}
function se(e, t, n) {
	let r = ((t / (2 * e.len / Math.max(.1, n) + 3) + e.phase) % 1 + 1) % 1, i = h(r < .5 ? r * 2 : 2 - r * 2);
	return [e.a[0] + (e.b[0] - e.a[0]) * i, e.a[1] + (e.b[1] - e.a[1]) * i];
}
var ce = (e, t, n) => n >= .35 + e / Math.max(1, t) * .6, O = {
	enabled: !1,
	count: 26,
	radius: 90,
	low: 22,
	high: 48,
	speed: .22,
	size: 3.4,
	color: "#1b2029",
	arrive: .55,
	flapHz: 3
};
function k(e, t, n, r) {
	let i = l(e + 1, 1) * .25, a = u((n - r.arrive - i) / Math.max(.05, 1 - r.arrive - .25));
	if (n < r.arrive + i) return null;
	let o = (l(e + 1, 2) < .5 ? 1 : -1) * t * r.speed * (.8 + .4 * l(e + 1, 3)) + l(e + 1, 4) * 6.283, s = r.radius * (.55 + .6 * l(e + 1, 5)) + Math.sin(t * .4 + e) * 8, c = r.low + (r.high - r.low) * l(e + 1, 6) + Math.sin(t * .7 + e * 1.7) * 3, d = h(a);
	return {
		x: Math.cos(o) * s * d + (-700 - 200 * l(e + 1, 7)) * (1 - d),
		y: Math.sin(o) * s * d + (l(e + 1, 8) - .5) * 300 * (1 - d),
		z: c + 60 * (1 - d),
		beat: .75 + .25 * Math.abs(Math.sin(t * r.flapHz * Math.PI + e))
	};
}
var A = {
	enabled: !1,
	count: 160,
	height: 16,
	rise: .45,
	size: 1.4,
	color: "#ffe7a3"
};
function j(e, t, n) {
	let r = f(l(e + 1, 1) + t * n.rise * (.6 + .8 * l(e + 1, 2)) / n.height), i = Math.min(1, r * 6) * (1 - r) ** 1.5 * (.7 + .3 * Math.sin(t * (2 + 3 * l(e + 1, 3)) + e));
	return {
		z: .5 + r * n.height,
		dx: Math.sin(t * .5 + e) * 1.5 * r,
		dy: Math.cos(t * .37 + e * 1.3) * 1.5 * r,
		glow: Math.max(0, i)
	};
}
var M = (e, t) => Math.round(e * Math.max(0, Math.min(1, (t - .5) / .5))), N = {
	enabled: !1,
	count: 140,
	reach: 260,
	height: 18,
	minSpeed: .8,
	size: 1.3,
	colors: [
		"#d9822b",
		"#b5541c",
		"#e3b23c",
		"#8c3b1a",
		"#c76b2a"
	],
	always: !1
};
function P(e, t, n) {
	if (e == null || !Number.isFinite(e)) return {
		dir: [1, 0],
		speed: n,
		known: !1
	};
	let r = (e + 180) * Math.PI / 180;
	return {
		dir: [Math.sin(r), Math.cos(r)],
		speed: Math.max(n, (Number(t) || 0) / 3.6),
		known: !0
	};
}
function F(e, t, n, r) {
	let i = n.speed * (.7 + .6 * l(e + 1, 1)), a = (f(l(e + 1, 2) + t * i / r.reach) - .5) * r.reach, o = (l(e + 1, 3) - .5) * r.reach + Math.sin(t * 1.3 + e) * 2.5, s = r.height * (1 - f(l(e + 1, 4) + t * .05 * (.6 + l(e + 1, 5)))) + Math.sin(t * 2.1 + e * .7) * .8;
	return {
		x: n.dir[0] * a - n.dir[1] * o,
		y: n.dir[1] * a + n.dir[0] * o,
		z: Math.max(.3, s),
		spin: t * (1.5 + 3 * l(e + 1, 6)) * (e % 2 ? 1 : -1)
	};
}
var I = {
	enabled: !1,
	reach: 260,
	width: 9,
	color: "#e9f1ff",
	doneColor: "#c8f59a"
};
function L(e, t, n) {
	let r = [], i = 1 - e;
	if (e > .001 || i > 0) for (let e = 0; e < 3; e++) {
		let t = u((i - e * .08) / .55);
		t > 0 && t < .999 && r.push({
			r: n.reach * (.1 + .9 * h(t)),
			a: .8 * (1 - t) ** 1.3,
			done: !1
		});
	}
	let a = u((t - .9) / .1);
	return a > 0 && a < .999 && r.push({
		r: n.reach * 1.4 * h(a),
		a: .6 * Math.sin(Math.PI * a),
		done: !0
	}), r;
}
var R = {
	enabled: !1,
	perPark: 2,
	height: 90,
	loop: 9,
	size: 20,
	color: "#a9dcff",
	label: !0,
	lift: 120
};
function z(e, t, n, r) {
	let i = f(l(e, 1) + t / (r.loop * (.8 + .4 * l(e, 2))));
	return {
		z: 5 + i * r.height,
		a: u(n) * .4 * Math.min(1, i * 5) * (1 - i),
		dx: Math.sin(t * .3 + e) * 12 * i,
		dy: Math.cos(t * .23 + e * 1.7) * 12 * i
	};
}
function B(e, t) {
	let n = Number(e.gap_c);
	if (!Number.isFinite(n) || !n) return [];
	let r = n.toLocaleString(t === "ro" ? "ro-RO" : "en-GB", { maximumFractionDigits: 1 });
	return t === "ro" ? [`-${r} °C`, "cartierele verzi, vara (Landsat)"] : [`-${r} °C`, "greener neighbourhoods, summer (Landsat)"];
}
var V = {
	enabled: !1,
	lift: 45,
	cps: 30
}, H = (e) => e.replace(/^(Parcare|Parking)\s+/i, "").trim() || e;
function U(e, t) {
	let n = e.spaces.toLocaleString(t === "ro" ? "ro-RO" : "en-GB"), r = e.in_osm ? e.ground ? t === "ro" ? "la sol" : "at ground level" : t === "ro" ? "subteran / etaje" : "underground / floors" : t === "ro" ? "lipsește din OSM" : "not on OSM";
	return [H(e.name), `${n} ${t === "ro" ? "locuri" : "spaces"}, ${r}`];
}
var W = (e, t) => Math.max(0, Math.floor(e * t)), G = {
	enabled: !1,
	perDot: 100,
	size: 16,
	color: "#ffd59a",
	period: 4.5,
	withCity: !0
};
function le(e, t) {
	let n = [];
	return e.forEach((e, r) => {
		let i = Math.round(Math.max(0, e.people) / t), a = e.ring.map((e) => e[0]), o = e.ring.map((e) => e[1]), s = Math.min(...a), c = Math.max(...a), u = Math.min(...o), d = Math.max(...o);
		for (let e = 0; e < i; e++) n.push([s + l(r * 7919 + e + 1, 1) * (c - s), u + l(r * 7919 + e + 1, 2) * (d - u)]);
	}), n;
}
var ue = (e, t, n) => .5 + .5 * Math.sin((t / n - e / 3e3) * Math.PI * 2), K = {
	enabled: !1,
	size: 140,
	period: 5,
	color: "#9be07a",
	strength: .45
};
function de(e, t, n, r, i, a, o = .16) {
	let s = u((u(r) * t * (1 + o) - e) / Math.max(1, o * t) - .5), c = .5 + .5 * Math.sin((i / a.period - e / 4e3) * Math.PI * 2);
	return {
		size: a.size * Math.sqrt(Math.max(.05, n)) * (.85 + .3 * c),
		a: s * a.strength * (.45 + .55 * c)
	};
}
var fe = {
	enabled: !1,
	drops: 260,
	jet: 9,
	spread: 1.4,
	basin: 9,
	size: .45,
	color: "#e6f4ff",
	ringColor: "#bfe3ff",
	from: .8
}, q = 9.81;
function pe(e, t, n) {
	let r = n.jet * (.85 + .3 * l(e + 1, 1)), i = 2 * r / q, a = f(l(e + 1, 2) + t / i) * i, o = l(e + 1, 3) * Math.PI * 2, s = n.spread * Math.sqrt(l(e + 1, 4)), c = r * a - .5 * q * a * a;
	return {
		x: Math.cos(o) * s * a,
		y: Math.sin(o) * s * a,
		z: Math.max(0, c),
		a: c > 0 ? .85 : 0
	};
}
function me(e, t, n, r) {
	let i = f(n / 2.4 + e / t);
	return {
		r: .6 + i * (r - .6),
		a: .7 * (1 - i)
	};
}
var he = {
	enabled: !1,
	radius: 22,
	offset: [45, 30],
	drops: 12,
	ring: 4.5,
	life: 2.2,
	color: "#d6ecff",
	edgeColor: "#7fb6d9",
	from: .7
};
function ge(e, t, n) {
	let r = t / n.life + l(e + 1, 1), i = Math.floor(r), a = f(r), o = l(e * 31 + i, 2) * Math.PI * 2, s = (n.radius - n.ring) * Math.sqrt(l(e * 31 + i, 3));
	return {
		x: Math.cos(o) * s,
		y: Math.sin(o) * s,
		r: .2 + a * n.ring,
		a: .75 * (1 - a) ** 1.5
	};
}
var _e = {
	enabled: !1,
	spacing: 9,
	size: 7,
	rate: 500,
	ground: "#9be07a",
	off: "#8fc3ff",
	missing: "#b7bcc6"
};
function ve(e, t) {
	let n = Math.max(0, Math.round(e)), r = Math.ceil(Math.sqrt(n)), i = [];
	for (let e = 0; e < n; e++) i.push([(e % r - (r - 1) / 2) * t, (Math.floor(e / r) - (Math.ceil(n / r) - 1) / 2) * t]);
	return i;
}
var ye = (e) => e.in_osm ? e.ground ? "ground" : "off" : "missing", be = {
	enabled: !1,
	paths: 4,
	step: 1.4,
	size: 2.2,
	color: "#e8dcc0",
	from: .05,
	to: .5
};
function xe(e, t, n = 3) {
	let r = p(e, t.paths * 2, n), i = [], a = Math.floor(r.length / 2);
	for (let o = 0; o < a; o++) {
		let s = r[o * 2], u = r[o * 2 + 1], d = Math.hypot(u[0] - s[0], u[1] - s[1]), f = (l(n + o, 9) - .5) * .5 * d, p = [(s[0] + u[0]) / 2 - (u[1] - s[1]) / Math.max(1, d) * f, (s[1] + u[1]) / 2 + (u[0] - s[0]) / Math.max(1, d) * f], m = Math.max(2, Math.ceil(d / t.step));
		for (let t = 0; t <= m; t++) {
			let n = t / m, r = (1 - n) ** 2 * s[0] + 2 * (1 - n) * n * p[0] + n * n * u[0], l = (1 - n) ** 2 * s[1] + 2 * (1 - n) * n * p[1] + n * n * u[1];
			e.some((e) => c(r, l, e)) && i.push({
				x: r,
				y: l,
				at: (o + n) / a
			});
		}
	}
	return i;
}
var Se = {
	enabled: !1,
	count: 260,
	box: 9e3,
	low: 120,
	high: 420,
	size: 26,
	color: "#dff3ff",
	opacity: .4
};
function Ce(e, t, n) {
	let r = t * (4 + 6 * l(e + 1, 1));
	return {
		x: (f(l(e + 1, 2) + r / n.box) - .5) * n.box,
		y: (l(e + 1, 3) - .5) * n.box + Math.sin(t * .2 + e) * 20,
		z: n.low + (n.high - n.low) * l(e + 1, 4) + Math.sin(t * .3 + e * .7) * 10,
		kind: l(e + 1, 5) < .5 ? 0 : 1,
		tw: .6 + .4 * Math.sin(t * (.8 + l(e + 1, 6)) + e)
	};
}
var we = {
	enabled: !1,
	count: 420,
	length: 170,
	lift: 45,
	size: 2.6,
	color: "#b9f08f"
};
function Te(e, t, n) {
	let r = Math.floor(t * .2);
	if (e < r) return [0, (e / Math.max(1, r - 1) - .5) * n];
	let i = (e - r) / Math.max(1, t - r) * 2, a = i < 1 ? 1 : -1, o = i < 1 ? i : 2 - i;
	return [a * (Math.sin(Math.PI * o) * (.32 + .06 * Math.sin(Math.PI * o * 3)) * n) * (.5 + .5 * l(e + 1, 1) ** .15), (o - .5) * n];
}
function Ee(e, t) {
	return {
		u: h(u((1 - e) / .8)),
		a: e >= .999 ? 0 : u((1 - t) / .3) * u((1 - e) * 5)
	};
}
var De = {
	enabled: !1,
	lift: 70
};
function Oe(e, t, n, r, i = .16) {
	let a = t.reduce((e, t) => e + t, 0);
	if (a <= 0) return 0;
	let o = u(r) * n * (1 + i), s = 0;
	return e.forEach((e, n) => {
		e <= o && (s += t[n]);
	}), u(s / a);
}
var J = (e, t, n) => e.toLocaleString(n === "ro" ? "ro-RO" : "en-GB", {
	minimumFractionDigits: t,
	maximumFractionDigits: t
});
function ke(e, t, n, r) {
	let i = Number(n.hero_ha) || 0, a = Number(n.parking_ha) || 0;
	if (!i || !a) return {
		lines: [],
		alpha: 0
	};
	if (e.city > .001) {
		let n = Math.max(i, a * t), o = e.city >= .999;
		return {
			lines: [`${J(o ? a : n, +!o, r)} ha`, r === "ro" ? "de parcări la sol devenite parc" : "of surface car parks turned park"],
			alpha: u(1 - e.square * 1.5)
		};
	}
	if (e.hero > .001) {
		let t = e.hero >= .999;
		return {
			lines: [`${J(i * e.hero, t ? 2 : 1, r)} ha`, r === "ro" ? "de asfalt devenit parc" : "of asphalt turned park"],
			alpha: u(e.hero * 4)
		};
	}
	return {
		lines: [],
		alpha: 0
	};
}
var Y = /* @__PURE__ */ new WeakMap();
async function X(e) {
	let t = await b(e, "utopia");
	return Number.isFinite(Number(t.hero_lng)) && t.hero_lng !== void 0 ? [Number(t.hero_lng), Number(t.hero_lat)] : null;
}
var Ae = {
	key: "greenWave",
	base: T,
	async make(e, t, n) {
		let [r, i] = await Promise.all([X(t), C(t)]);
		if (!r || !i.length) return null;
		let { d: a, max: o } = E(r, i), { FxRingsLayer: c } = await import("./fx-rings-layer-BVODr0RS.js"), l = null, u = new Float32Array(i.length).fill(NaN);
		return new c("three:green-wave", r, i.length + 1, (t, c, d, f) => {
			let p = n.current, m = c.city;
			if (m <= .001 || m >= .999) return 0;
			l ??= i.map((e) => f(e.lng, e.lat));
			let h = s(p.color), g = s(p.frontColor), _ = e.queryTerrainElevation?.(r) ?? 0, v = 0, y = p.front ? ne(o, m, p.span) : null;
			return y && (d.ring.set([
				0,
				0,
				y.r,
				p.frontWidth
			], 0), d.col.set([...g, y.a * .6], 0), d.z[0] = _, v = 1), i.forEach((t, n) => {
				let r = te(a[n], o, t.ha, m, p);
				r && (Number.isNaN(u[n]) && (u[n] = e.queryTerrainElevation?.([t.lng, t.lat]) ?? _), d.ring.set([
					l[n][0],
					l[n][1],
					r.r,
					p.width
				], v * 4), d.col.set([...h, r.a], v * 4), d.z[v] = u[n], v++);
			}), v;
		}, { absolute: !0 });
	}
}, Z = () => typeof document < "u" && document.documentElement.lang === "ro" ? "ro" : "en", je = {
	key: "haCounter",
	base: De,
	async make(e, t, n) {
		let [r, i, a] = await Promise.all([
			X(t),
			C(t),
			b(t, "utopia")
		]);
		if (!r) return null;
		let { d: o, max: s } = E(r, i), c = i.map((e) => e.ha), { FxLabelsLayer: l } = await import("./fx-labels-layer-CpH3M_aE.js");
		return new l("three:ha-counter", r, [{
			at: r,
			lift: n.current.lift
		}], (e, t) => [ke(t, Oe(o, c, s, t.city, T.span), a, Z())]);
	}
}, Q = [23.66, 46.745], Me = {
	key: "gatherSquare",
	base: re,
	async make(e, t, n) {
		let [r, i] = await Promise.all([C(t), b(t, "utopia")]), a = Number(i.parking_square_side_m) || 0;
		if (!r.length || !a) return null;
		let { FxPointsLayer: o } = await import("./fx-points-layer-C0y5Of8s.js"), c = null, l = null, u = n.current.perHa, d = 0, f = r.reduce((e, t) => e + Math.max(1, Math.round(t.ha / Math.min(u, .05))), 0);
		return new o("three:gather-square", Q, f, "dot", (t, i, o, p) => {
			let m = n.current;
			if (i.square <= .001) return 0;
			(!c || u !== m.perHa) && (u = m.perHa, c = D(r, r.map((e) => p(e.lng, e.lat)), a, Math.max(.05, u)).slice(0, f), l = new Float32Array(r.length).fill(NaN), d = e.queryTerrainElevation?.(Q) ?? 0);
			let h = s(m.color), g = 0;
			for (let t of c) {
				let n = ie(t, i.square, m);
				if (!n) continue;
				let a = t.park;
				Number.isNaN(l[a]) && (l[a] = e.queryTerrainElevation?.([r[a].lng, r[a].lat]) ?? d);
				let s = l[a] + (d - l[a]) * n.landed;
				o.pos.set([
					n.x,
					n.y,
					s + n.z + 2
				], g * 3), o.size[g] = 12 + 16 * n.landed, o.spin[g] = 0, o.col.set([...h, .95], g * 4), g++;
			}
			return g;
		}, { absolute: !0 });
	}
};
async function $(e, t) {
	let [n, r] = await Promise.all([v(e, t), X(e)]), i = n[0]?.[0], a = t && i?.length ? [i.reduce((e, t) => e + t[0], 0) / i.length, i.reduce((e, t) => e + t[1], 0) / i.length] : r;
	return !n.length || !a ? null : {
		hero: a,
		polys: n,
		local: (e) => n.map((t) => t.map((t) => t.map(([t, n]) => e(t, n))))
	};
}
var Ne = [
	Ae,
	je,
	Me,
	{
		key: "parkPeople",
		base: ae,
		async make(e, t, n) {
			let r = await $(t, n.src);
			if (!r) return null;
			let { FxPointsLayer: i } = await import("./fx-points-layer-C0y5Of8s.js"), a = null, o = 0;
			return new i("three:park-people", r.hero, 400, "dot", (e, t, i, c) => {
				let l = n.current;
				if (t.hero <= .3) return 0;
				(!a || o !== l.count) && (o = Math.min(400, l.count), a = oe(r.local(c), o));
				let u = l.colors.map(s), d = 0;
				return a.forEach((n, r) => {
					if (!ce(r, a.length, t.hero)) return;
					let [o, s] = se(n, e, l.speed);
					i.pos.set([
						o,
						s,
						1.2
					], d * 3), i.size[d] = l.size, i.spin[d] = 0, i.col.set([...u[r % u.length], 1], d * 4), d++;
				}), d;
			});
		}
	},
	{
		key: "parkBirds",
		base: O,
		async make(e, t, n) {
			let r = await X(t);
			if (!r) return null;
			let { FxPointsLayer: i } = await import("./fx-points-layer-C0y5Of8s.js");
			return new i("three:park-birds", r, 200, "bird", (e, t, r) => {
				let i = n.current, a = s(i.color), o = 0;
				for (let n = 0; n < Math.min(200, i.count); n++) {
					let s = k(n, e, t.hero, i);
					s && (r.pos.set([
						s.x,
						s.y,
						s.z
					], o * 3), r.size[o] = i.size * s.beat, r.spin[o] = 0, r.col.set([...a, .95], o * 4), o++);
				}
				return o;
			});
		}
	},
	{
		key: "parkMotes",
		base: A,
		async make(e, t, n) {
			let r = await $(t, n.src);
			if (!r) return null;
			let { FxPointsLayer: i } = await import("./fx-points-layer-C0y5Of8s.js"), a = null, o = 0;
			return new i("three:park-motes", r.hero, 600, "glow", (e, t, i, c) => {
				let l = n.current, u = M(Math.min(600, l.count), t.hero);
				if (!u) return 0;
				(!a || o !== l.count) && (o = l.count, a = p(r.local(c), Math.min(600, l.count), 61));
				let d = s(l.color), f = 0;
				for (let t = 0; t < Math.min(u, a.length); t++) {
					let n = j(t, e, l);
					i.pos.set([
						a[t][0] + n.dx,
						a[t][1] + n.dy,
						n.z
					], f * 3), i.size[f] = l.size, i.spin[f] = 0, i.col.set([...d, n.glow], f * 4), f++;
				}
				return f;
			}, { additive: !0 });
		}
	},
	{
		key: "windLeaves",
		base: N,
		async make(e, t, n) {
			let [r, i] = await Promise.all([X(t), ee(t)]);
			if (!r) return null;
			let a = P(i?.direction_deg, i?.speed_kmh, n.current.minSpeed), { FxPointsLayer: o } = await import("./fx-points-layer-C0y5Of8s.js");
			return new o("three:wind-leaves", r, 500, "leaf", (e, t, r) => {
				let i = n.current, o = i.always ? 1 : Math.max(0, Math.min(1, t.hero * 1.5)), c = Math.round(Math.min(500, i.count) * o);
				if (!c) return 0;
				let l = i.colors.map(s), u = {
					dir: a.dir,
					speed: Math.max(i.minSpeed, a.speed)
				};
				for (let t = 0; t < c; t++) {
					let n = F(t, e, u, i);
					r.pos.set([
						n.x,
						n.y,
						n.z
					], t * 3), r.size[t] = i.size, r.spin[t] = n.spin, r.col.set([...l[t % l.length], .95], t * 4);
				}
				return c;
			});
		}
	},
	{
		key: "sinkRipple",
		base: I,
		async make(e, t, n) {
			let r = await X(t);
			if (!r) return null;
			let { FxRingsLayer: i } = await import("./fx-rings-layer-BVODr0RS.js");
			return new i("three:sink-ripple", r, 4, (e, t, r) => {
				let i = n.current, a = L(t.asphalt, t.hero, i);
				return a.forEach((e, t) => {
					r.ring.set([
						0,
						0,
						e.r,
						i.width
					], t * 4), r.col.set([...s(e.done ? i.doneColor : i.color), e.a], t * 4), r.z[t] = 0;
				}), a.length;
			});
		}
	},
	{
		key: "coolAir",
		base: R,
		async make(e, t, n) {
			let [r, i, a] = await Promise.all([
				X(t),
				C(t),
				b(t, "heat-equity")
			]);
			if (!r || !i.length) return null;
			let { d: o, max: c } = E(r, i), [{ FxPointsLayer: l }, { FxLabelsLayer: u }] = await Promise.all([import("./fx-points-layer-C0y5Of8s.js"), import("./fx-labels-layer-CpH3M_aE.js")]), d = null, f = new Float32Array(i.length).fill(NaN), p = new l("three:cool-air", r, i.length * 4, "glow", (t, r, a, l) => {
				let u = n.current;
				if (r.city <= .001) return 0;
				d ??= i.map((e) => l(e.lng, e.lat));
				let p = Math.min(1, r.city) * c * (1 + T.span), m = s(u.color), h = Math.min(4, u.perPark), g = 0;
				return i.forEach((n, i) => {
					let s = (p - o[i]) / (T.span * c);
					if (!(s <= 0)) {
						Number.isNaN(f[i]) && (f[i] = e.queryTerrainElevation?.([n.lng, n.lat]) ?? 0);
						for (let e = 0; e < h; e++) {
							let n = z(i * 5 + e + 1, t, s * (1 - r.square * .5), u);
							a.pos.set([
								d[i][0] + n.dx,
								d[i][1] + n.dy,
								f[i] + n.z
							], g * 3), a.size[g] = u.size, a.spin[g] = 0, a.col.set([...m, n.a], g * 4), g++;
						}
					}
				}), g;
			}, {
				additive: !0,
				absolute: !0
			}), m = B(a, Z());
			return !n.current.label || !m.length ? p : [p, new u("three:cool-air-card", r, [{
				at: r,
				lift: n.current.lift
			}], (e, t) => [{
				lines: B(a, Z()),
				alpha: Math.max(0, Math.min(1, (t.city - .6) / .3)) * (1 - t.square)
			}])];
		}
	},
	{
		key: "placeNotes",
		base: V,
		async make(e, t, n) {
			let r = t.sources?.["parking-check"], i = ((r?.url ? await w(r.url) : null)?.features ?? []).filter((e) => e.geometry?.type === "Point").map((e) => ({
				at: e.geometry.coordinates,
				p: e.properties
			}));
			if (!i.length) return null;
			let a = i.reduce((e, t) => [e[0] + t.at[0] / i.length, e[1] + t.at[1] / i.length], [0, 0]), { FxLabelsLayer: o } = await import("./fx-labels-layer-CpH3M_aE.js"), s = -1;
			return new o("three:place-notes", a, i.map((e) => ({
				at: e.at,
				lift: n.current.lift
			})), (e) => {
				s < 0 && (s = e);
				let t = W(e - s, n.current.cps);
				return i.map((e) => ({
					lines: U(e.p, Z()),
					alpha: 1,
					chars: t
				}));
			});
		}
	},
	{
		key: "breathingDensity",
		base: G,
		async make(e, t, n) {
			let r = t.sources?.["census-grid"], i = ((r?.url ? await w(r.url) : null)?.features ?? []).filter((e) => e.geometry?.type === "Polygon").map((e) => ({
				ring: e.geometry.coordinates[0],
				people: Number(e.properties?.census) || 0
			}));
			if (!i.length) return null;
			let a = t.center, { FxPointsLayer: o } = await import("./fx-points-layer-C0y5Of8s.js"), c = null, l = [], u = /* @__PURE__ */ new Float32Array(), d = /* @__PURE__ */ new Float32Array(), f = 0;
			return new o("three:breathing-density", a, 8e3, "dot", (t, r, a, o) => {
				let p = n.current, m = p.withCity ? Math.min(1, r.city * 2) : 1;
				if (m <= .001) return 0;
				(!c || f !== p.perDot) && (f = p.perDot, c = le(i, Math.max(20, f)).slice(0, 8e3), l = c.map(([e, t]) => o(e, t)), u = Float32Array.from(l, ([e, t]) => Math.hypot(e, t)), d = new Float32Array(c.length).fill(NaN));
				let h = s(p.color);
				for (let n = 0; n < l.length; n++) {
					Number.isNaN(d[n]) && (d[n] = e.queryTerrainElevation?.(c[n]) ?? 0);
					let r = ue(u[n], t, p.period);
					a.pos.set([
						l[n][0],
						l[n][1],
						d[n] + 3
					], n * 3), a.size[n] = p.size * (.7 + .4 * r), a.spin[n] = 0, a.col.set([...h, m * (.35 + .45 * r)], n * 4);
				}
				return l.length;
			}, { absolute: !0 });
		}
	},
	{
		key: "parkBreath",
		base: K,
		async make(e, t, n) {
			let [r, i] = await Promise.all([X(t), C(t)]);
			if (!r || !i.length) return null;
			let { d: a, max: o } = E(r, i), { FxPointsLayer: c } = await import("./fx-points-layer-C0y5Of8s.js"), l = null, u = new Float32Array(i.length).fill(NaN);
			return new c("three:park-breath", r, i.length, "glow", (t, r, c, d) => {
				let f = n.current;
				if (r.city <= .001) return 0;
				l ??= i.map((e) => d(e.lng, e.lat));
				let p = s(f.color), m = 0;
				return i.forEach((n, i) => {
					let s = de(a[i], o, n.ha, r.city, t, f, T.span);
					s.a <= .001 || (Number.isNaN(u[i]) && (u[i] = e.queryTerrainElevation?.([n.lng, n.lat]) ?? 0), c.pos.set([
						l[i][0],
						l[i][1],
						u[i] + 4
					], m * 3), c.size[m] = s.size, c.spin[m] = 0, c.col.set([...p, s.a], m * 4), m++);
				}), m;
			}, {
				additive: !0,
				absolute: !0
			});
		}
	},
	{
		key: "parkFountain",
		base: fe,
		async make(e, t, n) {
			let r = await X(t);
			if (!r) return null;
			let [{ FxPointsLayer: i }, { FxRingsLayer: a }] = await Promise.all([import("./fx-points-layer-C0y5Of8s.js"), import("./fx-rings-layer-BVODr0RS.js")]), o = new i("three:park-fountain", r, 800, "drop", (e, t, r) => {
				let i = n.current;
				if (t.hero < i.from) return 0;
				let a = s(i.color), o = Math.min(1, (t.hero - i.from) / Math.max(.01, 1 - i.from) * 2), c = 0;
				for (let t = 0; t < Math.min(800, i.drops); t++) {
					let n = pe(t, e, i);
					n.a <= 0 || (r.pos.set([
						n.x,
						n.y,
						n.z + .4
					], c * 3), r.size[c] = i.size, r.spin[c] = 0, r.col.set([...a, n.a * o], c * 4), c++);
				}
				return c;
			}, { additive: !0 });
			return [new a("three:park-fountain-basin", r, 4, (e, t, r) => {
				let i = n.current;
				if (t.hero < i.from) return 0;
				let a = s(i.ringColor);
				r.ring.set([
					0,
					0,
					i.basin,
					.5
				], 0), r.col.set([...a, .8], 0), r.z[0] = 0;
				for (let t = 0; t < 3; t++) {
					let n = me(t, 3, e, i.basin);
					r.ring.set([
						0,
						0,
						n.r,
						.25
					], (t + 1) * 4), r.col.set([...a, n.a], (t + 1) * 4), r.z[t + 1] = 0;
				}
				return 4;
			}), o];
		}
	},
	{
		key: "pondRipples",
		base: he,
		async make(e, t, n) {
			let r = await X(t);
			if (!r) return null;
			let { FxRingsLayer: i } = await import("./fx-rings-layer-BVODr0RS.js");
			return new i("three:pond-ripples", r, 41, (e, t, r) => {
				let i = n.current;
				if (t.hero < i.from) return 0;
				let [a, o] = i.offset, c = Math.min(1, (t.hero - i.from) / Math.max(.01, 1 - i.from) * 2);
				r.ring.set([
					a,
					o,
					i.radius,
					.8
				], 0), r.col.set([...s(i.edgeColor), .9 * c], 0), r.z[0] = 0;
				let l = s(i.color), u = 1;
				for (let t = 0; t < Math.min(40, i.drops); t++) {
					let n = ge(t, e, i);
					r.ring.set([
						a + n.x,
						o + n.y,
						n.r,
						.18
					], u * 4), r.col.set([...l, n.a * c], u * 4), r.z[u] = 0, u++;
				}
				return u;
			});
		}
	},
	{
		key: "spaceDots",
		base: _e,
		async make(e, t, r) {
			let i = t.sources?.["parking-check"], a = ((i?.url ? await w(i.url) : null)?.features ?? []).filter((e) => e.geometry?.type === "Point").map((e) => ({
				at: e.geometry.coordinates,
				p: e.properties
			})), o = a.reduce((e, t) => e + Math.max(0, Math.round(t.p.spaces)), 0);
			if (!o) return null;
			let c = a.reduce((e, t) => [e[0] + t.at[0] / a.length, e[1] + t.at[1] / a.length], [0, 0]), { FxPointsLayer: l } = await import("./fx-points-layer-C0y5Of8s.js"), u = null, d = 0, f = -1;
			return new l("three:space-dots", c, o, "dot", (t, i, o, c) => {
				let l = r.current;
				(!u || d !== l.spacing) && (d = l.spacing, u = a.flatMap((t) => {
					let [n, r] = c(t.at[0], t.at[1]), i = e.queryTerrainElevation?.(t.at) ?? 0, a = ye(t.p);
					return ve(t.p.spaces, d).map(([e, t]) => ({
						x: n + e,
						y: r + t,
						z: i + 2,
						kind: a
					}));
				})), f < 0 && (f = t);
				let p = n() ? u.length : Math.min(u.length, Math.floor((t - f) * l.rate)), m = {
					ground: s(l.ground),
					off: s(l.off),
					missing: s(l.missing)
				};
				return u.forEach((e, t) => {
					o.pos.set([
						e.x,
						e.y,
						e.z
					], t * 3), o.size[t] = l.size, o.spin[t] = 0, o.col.set([...m[e.kind], t < p ? 1 : .18], t * 4);
				}), u.length;
			}, { absolute: !0 });
		}
	},
	{
		key: "parkPaths",
		base: be,
		async make(e, t, n) {
			let r = await $(t, n.src);
			if (!r) return null;
			let { FxPointsLayer: i } = await import("./fx-points-layer-C0y5Of8s.js"), a = null, o = "";
			return new i("three:park-paths", r.hero, 4e3, "dot", (e, t, i, c) => {
				let l = n.current, u = `${l.paths}|${l.step}`;
				if (t.hero <= l.from && t.asphalt > .999) return 0;
				(!a || o !== u) && (o = u, a = xe(r.local(c), l).slice(0, 4e3));
				let d = Math.max(0, Math.min(1, (t.hero - l.from) / Math.max(.01, l.to - l.from))), f = s(l.color), p = 0;
				for (let e of a) e.at > d || (i.pos.set([
					e.x,
					e.y,
					.8
				], p * 3), i.size[p] = l.size, i.spin[p] = 0, i.col.set([...f, .9], p * 4), p++);
				return p;
			});
		}
	},
	{
		key: "floatingGlyphs",
		base: Se,
		async make(e, t, n) {
			let r = await X(t);
			if (!r) return null;
			let { FxPointsLayer: i } = await import("./fx-points-layer-C0y5Of8s.js"), a = NaN;
			return new i("three:floating-glyphs", r, 1e3, "glyph", (t, i, o) => {
				let c = n.current, l = Math.min(1, i.city * 3) * (1 - i.square);
				if (l <= .001) return 0;
				Number.isNaN(a) && (a = e.queryTerrainElevation?.(r) ?? 0);
				let u = s(c.color), d = Math.min(1e3, c.count);
				for (let e = 0; e < d; e++) {
					let n = Ce(e, t, c);
					o.pos.set([
						n.x,
						n.y,
						a + n.z
					], e * 3), o.size[e] = c.size, o.spin[e] = n.kind === 0 ? 0 : 3 + e % 4 * .39, o.col.set([...u, c.opacity * n.tw * l], e * 4);
				}
				return d;
			}, {
				additive: !0,
				absolute: !0
			});
		}
	},
	{
		key: "morphLeaf",
		base: we,
		async make(e, t, n) {
			let r = await $(t, n.src);
			if (!r) return null;
			let { FxPointsLayer: i } = await import("./fx-points-layer-C0y5Of8s.js"), a = null, o = 0;
			return new i("three:morph-leaf", r.hero, 2e3, "glow", (e, t, i, c) => {
				let l = n.current, u = Ee(t.asphalt, t.hero);
				if (u.a <= .001) return 0;
				(!a || o !== l.count) && (o = Math.min(2e3, l.count), a = p(r.local(c), o, 97));
				let d = s(l.color);
				return a.forEach(([e, t], n) => {
					let [r, o] = Te(n, a.length, l.length);
					i.pos.set([
						e + (r - e) * u.u,
						t + (o - t) * u.u,
						1 + l.lift * u.u
					], n * 3), i.size[n] = l.size, i.spin[n] = 0, i.col.set([...d, u.a * .9], n * 4);
				}), a.length;
			}, { additive: !0 });
		}
	}
];
async function Pe(e, t, n, i) {
	let a = Y.get(e);
	a || (a = /* @__PURE__ */ new Map(), Y.set(e, a));
	for (let s of Ne) {
		let c = o(n, s.key, s.base), l = a.get(s.key), u = c.enabled && !r(s.key);
		if (l && (!u || l.place !== t.id)) {
			for (let t of l.layers) e.getLayer(t.id) && e.removeLayer(t.id);
			a.delete(s.key);
		}
		if (!u) continue;
		let d = i && e.getLayer(i) ? i : void 0, f = a.get(s.key);
		if (f) {
			f.look.current = c;
			for (let t of f.layers) e.getLayer(t.id) || e.addLayer(t, d);
			continue;
		}
		let p = { current: c }, m = await s.make(e, t, p), h = m ? Array.isArray(m) ? m : [m] : [];
		if (h.length && !a.has(s.key) && e.getStyle()) {
			for (let t of h) e.addLayer(t, d);
			a.set(s.key, {
				place: t.id,
				layers: h,
				look: p
			});
		}
	}
}
export { Pe as setParkFx };
