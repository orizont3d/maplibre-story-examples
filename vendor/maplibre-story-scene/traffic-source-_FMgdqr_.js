import { n as e } from "./clock-curve-Dtn3G53C.js";
var t = {
	source: "model",
	cars: !0,
	ribbons: !0,
	rest: "none",
	max: 1500,
	run: 1,
	start: 0,
	headlights: 0,
	pulse: [],
	pulseColor: "#ffffff",
	bodyZoom: 15.5,
	dotZoom: 12.5,
	dotPx: 2.4,
	dayLights: .35,
	realistic: !1,
	color: "#ffd166",
	gain: 1,
	fullFlow: 2400,
	ribbonPx: 3,
	ribbonShare: 1,
	colorBy: "one",
	node: "",
	bundleColor: "#c8207f",
	bundleGlow: "#d75ff5",
	bundleEnd: "#4a1245",
	nodesBefore: "",
	bundlePast: "#3b2f45",
	bundleStyle: "organic",
	restGain: .08,
	gainGamma: .5,
	widthFloor: .35,
	gapPx: 0,
	split: {
		source: "",
		tauOffset: 0,
		ratio: .5
	},
	loadSteps: [
		1.25,
		1.5,
		2
	],
	loadColors: [
		"#2ee6ff",
		"#7a6cff",
		"#ff4fd8",
		"#ff3b1f"
	],
	cycles: !1,
	cycleSeconds: 20,
	cycleMetres: 1.6,
	cyclePx: 2,
	cycleGain: 1,
	boot: !1
}, n = (e) => e === "sumo-pm" ? "pm" : e === "sumo-base" ? "base" : null, r = (e) => `traffic-${e}`, i = [
	1,
	.6,
	.35,
	.2
], a = (e) => i[Math.min(i.length - 1, Math.max(0, Math.round(e)))], o = 86400, s = (e) => Date.parse(e.length <= 16 ? `${e}:00Z` : `${e}Z`), c = (e) => (e / 1e3 % o + o) % o;
function l(n, r, i = !1) {
	if (!n.steps.length) return;
	let a = 0, o = 0;
	for (; o < n.steps.length && !(r < a + n.steps[o].duration || o === n.steps.length - 1); o++) a += n.steps[o].duration;
	let l = n.steps[o], u = l.t ?? n.t;
	if (!u) return;
	let d = s(u);
	if (!Number.isFinite(d)) return;
	if (l.t2) {
		let t = s(l.t2);
		if (Number.isFinite(t)) return c(d + (t - d) * e((r - a) / Math.max(1e-9, l.duration), l.tSlow, l.tCurve));
	}
	let f = l.fx?.trafficScenario, p = f?.run, m = typeof p == "number" && Number.isFinite(p) ? Math.max(0, p) : t.run, h = i ? 0 : Math.min(Math.max(0, r - a), l.duration) * m, g = typeof f?.start == "number" && Number.isFinite(f.start) ? Math.max(0, f.start) : t.start;
	return c(d) + g + h;
}
var u = null, d = (e) => {
	u = e ?? null;
}, f = () => u;
function p(e) {
	return e.still ? e.hour * 3600 : e.clip === null ? e.hour * 3600 + Math.max(0, e.sinceHour) * e.run : e.clip;
}
function m(e, t, r, i) {
	return n(e) ? t === "failed" ? {
		drawn: "model",
		fallback: "load failed"
	} : t !== "loaded" || !r ? {
		drawn: "model",
		fallback: "not loaded"
	} : i >= r.t0 && i <= r.t1 ? { drawn: e } : {
		drawn: "model",
		fallback: "outside the simulated window"
	} : { drawn: "model" };
}
var h = /* @__PURE__ */ new WeakMap(), g = /* @__PURE__ */ new WeakMap(), _ = (e) => e ? h.get(e) : void 0;
function v(e, t) {
	let n = h.get(e);
	t ? h.set(e, t) : h.delete(e), ((n?.drawn ?? "model") !== (t?.drawn ?? "model") || n?.rest !== t?.rest || n?.ribbons !== t?.ribbons || n?.cars !== t?.cars || n?.edges !== t?.edges) && g.set(e, (g.get(e) ?? 0) + 1);
}
var y = (e) => e ? g.get(e) ?? 0 : 0, b = (e) => {
	let t = _(e);
	return !!t && t.drawn !== "model" && t.cars;
}, x = (e) => {
	let t = _(e);
	return !!t && t.drawn !== "model" && t.rest === "none";
}, S = (e) => {
	let t = _(e);
	return t && t.drawn !== "model" && t.rest === "model" && t.ribbons && t.edges ? t.edges : null;
};
export { m as a, v as c, r as d, n as f, y as h, a as i, f as l, p as m, S as n, b as o, l as p, x as r, d as s, t, _ as u };
