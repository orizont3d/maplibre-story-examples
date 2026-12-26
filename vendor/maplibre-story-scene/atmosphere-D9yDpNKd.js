import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { Ht as t, Vt as n, r } from "./fx-C6A3OkC5.js";
import { n as i } from "./color-BFu_iter.js";
import { a, c as o, i as s, l as c, o as l, s as u } from "./volumes-DeAY5zQN.js";
import { n as d, r as ee, t as te } from "./suncalc-dIwAZAEE.js";
import { r as ne } from "./sun-arc-C3fbMohG.js";
import { i as f } from "./time-DD9ivmcf.js";
import { c as p, d as m, o as re } from "./realism-light-DNH_0NFx.js";
import { a as ie, r as ae } from "./street-BeqSKzbA.js";
var h = [
	"custom",
	"hillshade",
	"fill-extrusion",
	"color-relief",
	"line",
	"symbol",
	"raster",
	"circle",
	"heatmap"
], g = typeof location < "u" ? ((e) => (new URLSearchParams(e).get("flyout") ?? "").split(",").filter((e) => [
	"off",
	"fills",
	"bg",
	"nosky"
].includes(e)))(location.search) : [], _ = /* @__PURE__ */ new WeakMap(), v = {
	"sky-color": "rgba(2, 7, 12, 0)",
	"horizon-color": "rgba(2, 7, 12, 0)",
	"fog-color": "rgba(2, 7, 12, 0)",
	"fog-ground-blend": 0,
	"horizon-fog-blend": 0,
	"sky-horizon-blend": 0,
	"atmosphere-blend": 0
}, y = !1, oe = (e) => {
	y = e;
};
function se(e, t, n = []) {
	if (t >= 8 || n.includes("off")) return y && !n.includes("off") ? e.filter((e) => (e.type === "symbol" || e.type === "hillshade") && !e.id.startsWith("fx:country-border")).map((e) => e.id) : [];
	let r = e.some((e) => e.id === "fx:d25-world");
	return e.filter((e) => !e.id.startsWith("fx:country-border") && !/^fx:d25-(world|city)$/.test(e.id) && !(r && e.id === "water")).filter((e) => h.includes(e.type) || e.type === "fill" && (n.includes("fills") || e.paint?.["fill-pattern"] !== void 0) || e.type === "background" && n.includes("bg")).map((e) => e.id);
}
var b = /* @__PURE__ */ new WeakMap();
function x(e, t) {
	b.set(e, t);
}
var S = (e) => e.filter((e) => e.type === "custom").map((e) => e.id);
function C(e, t) {
	let n = e.getStyle();
	if (!n) return;
	let r = e.getZoom() < 8 && !g.includes("off") && !g.includes("nosky"), i = /* @__PURE__ */ new Set([...se(n.layers, e.getZoom(), g), ...b.get(e) ? S(n.layers) : []]);
	for (let n of i) !t.has(n) && e.getLayer(n) && (t.set(n, e.getLayoutProperty(n, "visibility") ?? "visible"), e.setLayoutProperty(n, "visibility", "none"));
	for (let [n, r] of [...t]) i.has(n) || (e.getLayer(n) && e.setLayoutProperty(n, "visibility", r), t.delete(n));
	r && !_.has(e) ? (_.set(e, e.getSky()), e.setSky(v), T.delete(e)) : !r && _.has(e) && (e.setSky(_.get(e) ?? {}), _.delete(e), T.delete(e));
}
function w(e, t) {
	return _.has(e) ? (_.set(e, {
		..._.get(e) ?? {},
		...t
	}), !0) : !1;
}
var T = /* @__PURE__ */ new WeakMap();
function ce(e, t) {
	_.has(e) ? T.get(e) !== t && (T.set(e, t), e.setSky({
		...v,
		"atmosphere-blend": t
	})) : T.delete(e);
}
function le(e, t) {
	T.delete(e), _.has(e) && (e.setSky(_.get(e) ?? {}), _.delete(e));
	for (let [n, r] of t) e.getLayer(n) && e.setLayoutProperty(n, "visibility", r);
	t.clear();
}
var E = /* @__PURE__ */ new WeakMap(), D = (e) => ({
	...s,
	...e ?? {}
});
function O(e, t) {
	let n = o(a(t, e.sun.azimuth, e.sun.altitude), e.sun.altitude, e.look);
	return {
		fog: l(e.fog, e.warm, e.cool, n),
		horizon: l(e.horizon, e.warm, e.cool, {
			warm: n.warm * .5,
			cool: n.cool * .5
		})
	};
}
function ue(e, t, n, r, i) {
	let a = D(n), o = E.get(e);
	if (!(a.sun > 0) || typeof t["fog-color"] != "string" || typeof t["horizon-color"] != "string") return o && (e.off("move", o.onMove), E.delete(e)), t;
	let s = e.getBearing(), l = {
		fog: t["fog-color"],
		horizon: t["horizon-color"],
		warm: c(a, i),
		cool: a.sunCoolColor,
		sun: r,
		look: a,
		bearing: s,
		onMove: o?.onMove ?? (() => k(e))
	};
	o || e.on("move", l.onMove), E.set(e, l);
	let u = O(l, s);
	return {
		...t,
		"fog-color": u.fog,
		"horizon-color": u.horizon
	};
}
function k(e) {
	let t = E.get(e);
	if (!t) return;
	let n = e.getBearing();
	if (Math.abs((n - t.bearing + 540) % 360 - 180) < 1) return;
	t.bearing = n;
	let r = O(t, n), i = {
		...e.getSky() ?? {},
		"fog-color": r.fog,
		"horizon-color": r.horizon
	};
	w(e, i) || e.setSky(i);
}
function de(e, t, n, r) {
	let i = D(e);
	return i.sun > 0 ? u(i, t, n, r) : null;
}
function fe(e) {
	let t = Math.min(4e4, Math.max(1e3, e)) / 100, n = t <= 66 ? 255 : 329.698727446 * (t - 60) ** -.1332047592, r = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * (t - 60) ** -.0755148492, i = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307, a = (e) => Math.round(Math.min(255, Math.max(0, e))).toString(16).padStart(2, "0");
	return `#${a(n)}${a(r)}${a(i)}`;
}
function A(e, t, n) {
	let r = e > 0 ? 1 - Math.min(1, Math.max(0, (e - 5) / 25)) : 0, i = e > 5 ? n.rakingBoost * r : 0;
	return Math.min(1, (n.dayIntensity + n.dayGain * t + i) * n.exposure);
}
var j = (e, t) => Math.min(1, Math.max(0, e * t)), M = (e, t = 2) => {
	let n = Math.min(1, Math.max(0, (e + 6) / (t + 6)));
	return n * n * (3 - 2 * n);
}, N = (e, t) => e > 0 ? Math.max(e, t.minAltitude ?? 0) : e, P = /* @__PURE__ */ e({
	METRE_STOPS: () => ae,
	applyLight: () => G,
	applySky: () => Z,
	atmosphereBlend: () => J,
	goldenWeight: () => Y,
	haze: () => Q,
	lightColour: () => K,
	lightTints: () => q,
	metresToPixels: () => ie,
	mix: () => V,
	neutralFog: () => X,
	nightLight: () => W,
	setOrthoHaze: () => $,
	skyFor: () => U,
	smoothstep: () => L,
	sunAt: () => R,
	warm: () => F
}), F = (e) => (e?.fx)?.light?.sunColor ?? e?.ui?.sun ?? "#ffd166", I = (e) => Math.min(1, Math.max(0, e)), L = (e, t, n) => {
	let r = I((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function R(e, t) {
	let n = t ? f(t, e.timezone) : /* @__PURE__ */ new Date(), r = ee(n, e.center[1], e.center[0]), i = r.altitude, a = (r.azimuth % 360 + 360) % 360, o = L(6, 18, i), s = 1 - L(-10, -2, i), c = i > 0 ? ne(n, e.center[1], e.center[0]).obscured : 0, l = d(n, e.center[1], e.center[0]), u = {
		altitude: l.altitude,
		azimuth: (l.azimuth % 360 + 360) % 360,
		lit: te(n).fraction
	};
	return {
		altitude: i,
		azimuth: a,
		day: o,
		night: s,
		golden: Math.max(0, 1 - o - s),
		...c > 0 ? { eclipse: c } : {},
		moon: u
	};
}
var z = (e) => i(e) ?? [
	0,
	0,
	0
], B = (e) => `#${e.map((e) => Math.round(Math.min(255, Math.max(0, e))).toString(16).padStart(2, "0")).join("")}`;
function V(e, t) {
	let n = t.reduce((e, t) => e + t, 0);
	if (!n) return B(z(e[0]));
	let r = [
		0,
		0,
		0
	];
	return e.forEach((e, i) => {
		let a = z(e);
		for (let e = 0; e < 3; e++) r[e] += a[e] * t[i] / n;
	}), B(r);
}
var H = {
	night: {
		sky: "#02030a",
		horizon: "#1a1f3a",
		fog: "#0d1624"
	},
	golden: {
		sky: "#1a3550",
		horizon: "#ffd166",
		fog: "#3a3a3a"
	},
	day: {
		sky: "#3d5878",
		horizon: "#8ea3c6",
		fog: "#5f7391"
	},
	"atmosphere-blend": .8
};
function U(e, i) {
	let a = p(e);
	if (a.enabled) return m(re(i.altitude, a));
	let o = r(e).twilightSky, s = o ? t(i.altitude) : null;
	if (s) return {
		sky: s.zenith,
		horizon: s.horizon,
		fog: s.horizon
	};
	if (o === "full") {
		let e = n(i.altitude);
		return {
			sky: e.zenith,
			horizon: e.horizon,
			fog: e.fog
		};
	}
	let c = {
		...H,
		...e.sky ?? {}
	}, l = [
		i.night,
		i.golden,
		i.day
	], u = (e) => V([
		c.night[e],
		c.golden[e],
		c.day[e]
	], l);
	return {
		sky: u("sky"),
		horizon: u("horizon"),
		fog: u("fog")
	};
}
function W(e, t) {
	let n = t.moon && e.moon && e.moon.altitude > 0 ? e.moon : null;
	if (!n) return {
		anchor: "map",
		position: [
			1.3,
			210,
			55
		],
		intensity: t.nightIntensity,
		color: t.nightColor
	};
	let r = n.lit * Math.sin(Math.min(n.altitude, 60) * Math.PI / 180);
	return {
		anchor: "map",
		position: [
			1.3,
			n.azimuth,
			Math.max(30, 90 - n.altitude)
		],
		intensity: t.nightIntensity * (1 + .8 * r),
		color: V([t.nightColor, "#c9d6ff"], [1 - .5 * r, .5 * r])
	};
}
function G(e, t, n) {
	let i = r(n).light;
	if (i.neutral) {
		let n = Math.min(1, Math.max(0, (t.altitude + 1) / 3)), r = n * n * (3 - 2 * n), a = N(Math.max(t.altitude, .01), i);
		e.setLight({
			anchor: "map",
			position: [
				1.15,
				r > 0 ? t.azimuth : 210,
				55 + (90 - a - 55) * r
			],
			intensity: i.nightIntensity + (A(a, t.day, i) - i.nightIntensity) * r,
			color: "#ffffff"
		});
	} else t.altitude <= 0 ? e.setLight(W(t, i)) : e.setLight({
		anchor: "map",
		position: [
			1.15,
			t.azimuth,
			90 - t.altitude
		],
		intensity: A(t.altitude, t.day, i) * (1 - (t.eclipse ?? 0)),
		color: K(t, n)
	});
}
function K(e, t) {
	let n = r(t).light;
	if (n.neutral) return "#ffffff";
	if (e.altitude <= 0) return String(W(e, n).color ?? "#ffffff");
	let i = V(["#ffffff", F(t)], [e.day + .2, e.golden]), a = n.hemiIntensity;
	return a > 0 ? V([
		i,
		n.hemiSky,
		n.hemiGround
	], [
		1 - a,
		a * (.4 + .6 * e.day),
		a * (1 - e.day) * .8
	]) : i;
}
var q = (e, t) => Math.min(...z(K(e, t))) < 230, J = (e) => [
	"interpolate",
	["linear"],
	["zoom"],
	4.5,
	0,
	7,
	e
];
function Y(e, t) {
	return e !== "full" || t < -1 ? 0 : 1 - L(4, 12, t);
}
function X(e, t) {
	let [n, r, i] = z(e), a = (.2126 * n + .7152 * r + .0722 * i) * (.55 + .45 * L(0, 15, t));
	return B([
		a * .97,
		a,
		a * 1.04
	]);
}
function Z(e, t, n) {
	let i = U(t, n), a = Y(r(t).twilightSky, n.altitude), o = Number(t.sky?.["atmosphere-blend"] ?? H["atmosphere-blend"]) * (1 - a), s = r(t).fog, c = !!s.neutral, l = {
		"sky-color": i.sky,
		"horizon-color": i.horizon,
		"fog-color": c ? X(i.fog, n.altitude) : i.fog,
		"fog-ground-blend": Q.on ? .12 : s.groundBlend,
		"horizon-fog-blend": Q.on ? .95 : c ? s.horizonBlend * (1 - a) : s.horizonBlend + (.92 - s.horizonBlend) * a,
		"sky-horizon-blend": s.skyHorizonBlend + (.95 - s.skyHorizonBlend) * a,
		"atmosphere-blend": J(o)
	}, u = Q.on ? l : ue(e, l, r(t).aerial, n, F(t));
	w(e, u) || e.setSky(u);
}
var Q = { on: !1 };
function $(e, t, n, r) {
	Q.on = r;
	for (let t = 0; t < 6; t++) e.getLayer(`fx:ortho-haze-${t}`) && e.removeLayer(`fx:ortho-haze-${t}`);
	r && e.setSky({
		"fog-color": n.imageryFog ?? (n.mode === "dark" ? "#0a1620" : "#cfdbe0"),
		"fog-ground-blend": .12,
		"horizon-fog-blend": .95
	});
}
export { ce as C, oe as S, de as _, Q as a, le as b, $ as c, R as d, F as f, j as g, N as h, P as i, U as l, fe as m, Z as n, q as o, M as p, J as r, V as s, G as t, L as u, w as v, x, C as y };
