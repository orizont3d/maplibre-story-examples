import { i as e, r as t } from "./series-cards-wmlLO6AD.js";
import { a as n } from "./stories-DDDFEyUg.js";
import { r } from "./modules-7tARvoka.js";
import { o as i, r as a } from "./config-e5L0LIOz.js";
import { n as o, r as s, t as c } from "./module-CIXTzNct.js";
import { r as l } from "./ask-api-BrPcoh8u.js";
var u = [
	"compass",
	"scale",
	"legend",
	"camera",
	"labels",
	"weather",
	"towns"
];
function d(e) {
	if (e === null) return;
	if (e === "none") return [];
	let t = e.split(",").filter((e) => u.includes(e));
	return t.length ? u.filter((e) => t.includes(e)) : void 0;
}
function f(e) {
	return (e ?? "").replace(/\s+/g, " ").trim().slice(0, 80) || void 0;
}
var p = (e, t, n, r, i) => ({
	id: e,
	kinds: [e],
	label: {
		ro: t,
		en: n
	},
	tags: "",
	words: {
		ro: r,
		en: i
	}
}), m = [
	p("pharmacy", "farmacii", "pharmacies", [
		"farmacii",
		"farmaciile",
		"farmacia",
		"farmacie"
	], ["pharmacies", "pharmacy"]),
	p("park", "parcuri", "parks", [
		"parcuri",
		"parcurile",
		"parcul",
		"parc"
	], ["parks", "park"]),
	p("stops", "stații de transport public", "public transport stops", [
		"statii",
		"statiile",
		"statie",
		"statia",
		"opriri"
	], [
		"public transport stops",
		"transit stops",
		"stops"
	]),
	p("bus_stops", "stații de autobuz", "bus stops", ["statii de autobuz", "statia de autobuz"], ["bus stops", "bus stop"]),
	p("tram_stops", "stații de tramvai", "tram stops", ["statii de tramvai", "statia de tramvai"], ["tram stops", "tram stop"]),
	p("trolleybus_stops", "stații de troleibuz", "trolleybus stops", ["statii de troleibuz", "statia de troleibuz"], ["trolleybus stops", "trolleybus stop"])
];
[...l, ...m];
var h = [
	"first",
	"second",
	"third",
	"fourth",
	"fifth",
	"sixth",
	"seventh",
	"eighth",
	"ninth"
], g = [
	"tenth",
	"eleventh",
	"twelfth",
	"thirteenth",
	"fourteenth",
	"fifteenth",
	"sixteenth",
	"seventeenth",
	"eighteenth",
	"nineteenth"
], _ = [
	"twentieth",
	"thirtieth",
	"fortieth",
	"fiftieth",
	"sixtieth",
	"seventieth",
	"eightieth",
	"ninetieth"
];
Object.fromEntries([
	...h.map((e, t) => [e, t + 1]),
	...g.map((e, t) => [e, t + 10]),
	..._.map((e, t) => [e, (t + 2) * 10])
]);
function ee(e) {
	return (e ?? "").replace(/\s+/g, " ").trim().slice(0, 200) || void 0;
}
var v = "ui-vechi", y = [
	"export",
	"cut",
	"verify",
	"glcensus"
], te = (e) => new URLSearchParams(e).getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim().toLowerCase());
function ne(e = typeof location < "u" ? location.search : "") {
	let t = new URLSearchParams(e);
	return !y.some((e) => t.has(e)) && !te(e).includes(v);
}
var b = [
	"stories",
	"layers",
	"data",
	"analyses",
	"time"
], x = ((e) => e ? [
	"stories",
	"layers",
	"data"
] : b)(!0), S = [
	"layers",
	"data",
	"analyses",
	"time"
], C = (e) => `od-panel-${e}`, w = {
	left: null,
	right: null
};
function T() {
	try {
		return typeof localStorage > "u" ? null : localStorage;
	} catch {
		return null;
	}
}
function E(e, t = null) {
	let n = new URLSearchParams(e), r = n.get("open"), i = (e) => x.includes(e);
	if (r !== null) {
		let e = r.split(",").filter(i);
		return {
			left: e.includes("stories") ? "stories" : null,
			right: e.find((e) => e !== "stories") ?? null
		};
	}
	let a = (e) => {
		try {
			return x.includes(e) && t?.getItem(C(e)) === "0";
		} catch {
			return !1;
		}
	}, o = {
		left: a("stories") ? "stories" : null,
		right: S.find(a) ?? null
	};
	return n.get("story") && !n.get("tour") && (o.left = "stories"), o;
}
function D(e, t, n = !1) {
	return n ? O(e, t) ? w : {
		left: t === "stories" ? t : null,
		right: t === "stories" ? null : t
	} : t === "stories" ? {
		...e,
		left: e.left === "stories" ? null : "stories"
	} : {
		...e,
		right: e.right === t ? null : t
	};
}
var O = (e, t) => e.left === t || e.right === t;
function re(e, t) {
	let n = new URLSearchParams(e), r = [t.left, t.right].filter(Boolean);
	r.length ? n.set("open", r.join(",")) : n.delete("open");
	let i = n.toString().replace(/%2C/g, ",");
	return i ? `?${i}` : "";
}
var k = null, ie = /* @__PURE__ */ new Set();
function A() {
	return k ||= E(typeof location < "u" ? location.search : ""), k;
}
function j(e, t = !0) {
	if (k = e, t) {
		let t = T();
		for (let n of b) try {
			t?.setItem(C(n), O(e, n) ? "0" : "1");
		} catch {}
		try {
			new URLSearchParams(window.location.search).toString() && window.history.replaceState(window.history.state, "", `${window.location.pathname}${re(window.location.search, e)}${window.location.hash}`);
		} catch {}
	}
	ie.forEach((e) => e());
}
var M = (e, t = !0) => {
	x.includes(e) && !O(A(), e) && j(D(A(), e), t);
};
function N(e = typeof location < "u" ? location.search : "", t = !0) {
	return t ? !0 : new URLSearchParams(e).getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim().toLowerCase()).includes("loc");
}
typeof location < "u" && N(location.search);
var P = (e) => {
	let t = Number(e.toFixed(4));
	return t === 0 ? 0 : t;
};
function F(e, t) {
	return !Number.isFinite(e) || !Number.isFinite(t) || Math.abs(e) > 90 || Math.abs(t) > 180 ? null : {
		lat: P(e),
		lon: P(t)
	};
}
function I(e) {
	let t = /^\s*(-?\d{1,2}(?:\.\d{1,12})?)\s*,\s*(-?\d{1,3}(?:\.\d{1,12})?)\s*$/.exec(e ?? "");
	return t ? F(Number(t[1]), Number(t[2])) : null;
}
function L(n, r) {
	let i = new URLSearchParams(n), a = {
		place: i.get("place") || r.place,
		theme: i.get("theme") || r.theme,
		modules: (i.get("m") || "").split(",").filter(Boolean),
		view: i.get("view") === "list" ? "list" : "map"
	}, o = i.get("cam")?.split(",").map(Number);
	if (o && o.length === 5 && o.every((e) => Number.isFinite(e))) {
		let [e, t, n, r, i] = o;
		a.cam = {
			lng: e,
			lat: t,
			zoom: n,
			bearing: r,
			pitch: i
		};
	}
	i.get("t") && (a.t = i.get("t")), i.get("sel") && (a.sel = i.get("sel"));
	let s = f(i.get("go"));
	s && (a.go = s);
	let c = ee(i.get("q"));
	if (c && (a.q = c), i.get("story") && (a.story = i.get("story")), i.get("tour") && (a.story = `tour-${i.get("tour")}`, a.place = i.get("tour")), !i.get("place") && !i.get("story") && !i.get("tour") && (a.home = !0), N(n)) {
		let e = I(i.get("loc"));
		e && (a.loc = e);
	}
	(i.get("l") === "ro" || i.get("l") === "en") && (a.lang = i.get("l")), i.get("p") === "1" && (a.photo = !0), i.get("only") === "map" && (a.bare = !0), i.get("global") === "1" && (a.global = !0), i.get("plan") === "1" && (a.plan = !0), i.get("walk") === "1" && (a.walk = !0);
	let l = (i.get("ui") ?? "").split(",");
	l.includes("full") && (a.uiFull = !0);
	let u = d(i.get("ui") === null ? null : l.filter((e) => e !== "full").join(","));
	u && (a.ui = u);
	let p = i.getAll("mode").find((e) => e === "scroll" || e === "slides" && !1);
	p && (a.mode = p);
	let m = (i.get("w") ?? "").replace(/Z$/, "");
	/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(m) && (a.when = m), i.get("s") && Number.isInteger(Number(i.get("s"))) && Number(i.get("s")) > 0 && (a.step = Number(i.get("s")) - 1), i.get("e") && Number.isFinite(Number(i.get("e"))) && (a.epoch = Number(i.get("e")));
	let h = (i.get("split") ?? "").split(",").map(Number);
	h.length === 2 && h.every((e) => Number.isInteger(e) && e > 1e3) && h[0] !== h[1] && (a.split = [h[0], h[1]]), i.get("v") && (a.variant = Object.fromEntries(i.get("v").split(",").map((e) => e.split(":")).filter((e) => e.length === 2 && e[0] && e[1]))), (i.get("proj") === "globe" || i.get("proj") === "mercator") && (a.projection = i.get("proj"));
	let g = t(i.get("card"));
	g.length && (a.cards = g);
	let _ = e(i.get("fmt"));
	return _ && (a.format = _), a;
}
var R = "glob-f2";
function z(e = typeof location < "u" ? location.search : "") {
	return new URLSearchParams(e).getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim().toLowerCase()).includes(R);
}
var B = "od-last-zone", V = (e) => typeof e == "number" && Number.isFinite(e);
function H(e) {
	let t = e;
	return !!t && V(t.lng) && V(t.lat) && V(t.zoom) && V(t.bearing) && V(t.pitch) && Math.abs(t.lng) <= 180 && Math.abs(t.lat) <= 90 && t.zoom >= 0 && t.zoom <= 24 && t.pitch >= 0 && t.pitch <= 85;
}
function U(e, t = () => !0, n = W()) {
	try {
		let r = n?.getItem(B);
		if (!r) return null;
		let i = JSON.parse(r);
		if (!i || typeof i.place != "string" || !e(i.place)) return null;
		let a = { place: i.place };
		return typeof i.theme == "string" && t(i.theme) && (a.theme = i.theme), H(i.cam) && (a.cam = {
			lng: i.cam.lng,
			lat: i.cam.lat,
			zoom: i.cam.zoom,
			bearing: i.cam.bearing,
			pitch: i.cam.pitch
		}), a;
	} catch {
		return null;
	}
}
function W() {
	try {
		return typeof localStorage > "u" ? null : localStorage;
	} catch {
		return null;
	}
}
var G = (e) => e.type === "oras", K = (e) => !!e && q(e) !== null;
function q(e) {
	let t = /^loc-([ns])(\d{1,2}\.\d{4})-([ew])(\d{1,3}\.\d{4})$/.exec(e);
	return t ? F((t[1] === "s" ? -1 : 1) * Number(t[2]), (t[3] === "w" ? -1 : 1) * Number(t[4])) : null;
}
function J(e, t) {
	let n = null, r = Infinity;
	for (let i of t) {
		if (i.type !== "oras" && i.type !== "comuna") continue;
		let [t, a, o, s] = i.bbox;
		if (e.lon < t || e.lon > o || e.lat < a || e.lat > s) continue;
		let c = (o - t) * (s - a);
		c < r && (r = c, n = i);
	}
	return n;
}
var ae = /^[a-z0-9][a-z0-9-]{0,60}$/;
function oe(e, t = ce()) {
	try {
		let n = t?.getItem("od-style") ?? null;
		return n && ae.test(n) && e(n) ? n : null;
	} catch {
		return null;
	}
}
function se(e, t, n, r) {
	return new URLSearchParams(e).get("theme") ? t : n || (r ?? t);
}
function ce() {
	try {
		return typeof localStorage > "u" ? null : localStorage;
	} catch {
		return null;
	}
}
var Y = "cluj-napoca", X = () => a[Y] ? Y : Object.keys(a)[0] ?? Y;
function Z(e) {
	let t = new URLSearchParams(e);
	return !t.get("place") && !t.get("story") && !t.get("tour") && !t.has("home") && !t.has("w") && !t.has("only") && !t.has("space");
}
var le = (e, t = !0) => !t && ne(e) && Z(e), Q = {
	lng: -32,
	lat: 25,
	zoom: 1.7,
	bearing: 0,
	pitch: 0
}, $ = !1, ue = () => $;
function de() {
	let e = L(window.location.search, {
		place: X(),
		theme: a[X()].defaultTheme
	}), t = n(e.story);
	if (t && !e.modules.length) {
		$ = !0;
		let n = t.steps[Math.min(e.step ?? 0, t.steps.length - 1)], [r, i, a, o, s] = n.cam;
		Object.assign(e, {
			place: n.place ?? t.place,
			theme: n.theme ?? t.theme,
			modules: [...n.modules ?? t.modules],
			t: e.t ?? n.t ?? t.t,
			projection: n.projection ?? t.projection
		}), e.cam ||= {
			lng: r,
			lat: i,
			zoom: a,
			bearing: o,
			pitch: s
		};
	}
	e.story || (e.theme = se(window.location.search, e.theme, null, oe((e) => i.includes(e))));
	let l = window.location.search;
	if (e.home && !e.loc && z(l) && Z(l)) {
		let t = U((e) => !!a[e] && G(a[e]), (e) => i.includes(e));
		t && Object.assign(e, {
			home: !1,
			place: t.place,
			theme: t.theme ?? a[t.place].defaultTheme,
			modules: [],
			...t.cam ? { cam: t.cam } : {}
		});
	}
	if (K(e.place)) {
		let t = N(l) ? q(e.place) : null;
		t && !e.loc && (e.loc = t), e.story?.startsWith("mine-loc-") && (delete e.story, delete e.step), t ? (e.home = !0, delete e.cam) : e.place = X();
	}
	if (e.loc && e.home) {
		let t = J(e.loc, Object.values(a));
		t && (Object.assign(e, {
			home: !1,
			place: t.id,
			theme: t.defaultTheme,
			modules: []
		}), delete e.loc);
	}
	e.home && !e.loc && le(window.location.search) && (e.home = !1, e.place = X(), e.theme = a[X()].defaultTheme), e.home && (e.projection = "globe", e.theme = "noapte", e.modules = [], e.cam ||= Q), a[e.place] || (e.place = X()), i.includes(e.theme) || (e.theme = a[e.place].defaultTheme);
	let u = o(r, a[e.place]).map((e) => e.id), d = e.story ? c(e.modules, r, a[e.place]).map((e) => e.id) : u;
	return e.modules = e.modules.filter((e) => d.includes(e)), !e.home && !e.story && !new URLSearchParams(l).has("m") && (e.modules = s(o(r, a[e.place]))), e;
}
export { M as i, de as n, ue as r, Q as t };
