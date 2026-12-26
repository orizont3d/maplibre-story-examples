var e = {
	enabled: !1,
	mode: "season",
	window: "winter",
	preload: "",
	series: null,
	secondsPerDay: .1,
	startAt: 0,
	loop: !0,
	dayFrom: 8,
	dayTo: 20,
	calmKmh: 2,
	density: 10,
	radius: 6e3,
	center: null,
	trail: .3,
	travel: 300,
	life: 3,
	width: 2,
	color: "",
	opacity: .55,
	drawnTurbulence: 0,
	reducedMotion: "arrows",
	quality: "auto",
	height: 0,
	seed: 19,
	minZoom: 9,
	style: "comet",
	backdrop: "light",
	coverage: "view",
	spacing: 40,
	speed: 14,
	maxParticles: 4e3,
	smooth: .35,
	halo: .7,
	haloColor: "",
	headDot: 1.3,
	taper: .35,
	variation: .6,
	bundles: .8,
	minLength: 7,
	calmOpacity: .6,
	emitters: [],
	carry: 0,
	tintStrength: 1,
	tintMode: "replace",
	tintDensity: 2.5,
	stillDrift: 3,
	accumulate: 4,
	grid: "",
	gridHour: 14,
	gridSeconds: 12
}, t = {
	style: {
		comet: {
			width: 3,
			opacity: .85,
			trail: .6
		},
		manga: {
			width: 3.2,
			opacity: 1,
			trail: .5,
			halo: 0,
			headDot: 0,
			spacing: 34,
			minLength: 10,
			color: "#161616"
		}
	},
	backdrop: {
		light: {},
		dark: {
			halo: .6,
			opacity: .8
		}
	}
};
function n(n) {
	let r = { ...n }, i = e, a = n.style === "manga" ? "manga" : "comet", o = n.backdrop === "dark" ? "dark" : "light";
	for (let e of [t.backdrop[o], t.style[a]]) for (let [t, n] of Object.entries(e)) r[t] === i[t] && (r[t] = n);
	return r.style = a, r.backdrop = o, r.coverage = n.coverage === "box" ? "box" : "view", r.tintMode = n.tintMode === "beside" ? "beside" : "replace", r.emitters = Array.isArray(n.emitters) ? n.emitters : [], r;
}
var r = 6e3, i = Math.PI / 180, a = (e) => typeof e == "number" && Number.isFinite(e);
function o(e, t, n) {
	if (!e || !Array.isArray(e.hour) || !Array.isArray(e.kmh) || !Array.isArray(e.dir)) return [];
	let r = [], i = Math.min(e.hour.length, e.kmh.length, e.dir.length);
	for (let o = 0; o < i; o++) {
		let i = e.hour[o];
		!a(i) || i < t || i > n || r.push({
			kmh: a(e.kmh[o]) ? e.kmh[o] : null,
			from: a(e.dir[o]) ? e.dir[o] : null,
			hour: i
		});
	}
	return r;
}
function s(e) {
	return Array.isArray(e) ? e.map((e) => ({
		kmh: Array.isArray(e) && a(e[0]) ? e[0] : null,
		from: Array.isArray(e) && a(e[1]) ? e[1] : null
	})) : [];
}
var c = (e, t) => !a(e.kmh) || !a(e.from) || e.kmh < t;
function l(e, t, n) {
	if (c(e, n)) return [0, 0];
	let r = (e.from + 180) * i, a = e.kmh * t;
	return [Math.sin(r) * a, Math.cos(r) * a];
}
var u = [
	"N",
	"NE",
	"E",
	"SE",
	"S",
	"SW",
	"W",
	"NW"
], d = (e) => Math.floor(((e % 360 + 360) % 360 + 22.5) / 45) % 8;
function f(e, t) {
	let n = Array(8).fill(0), r = Array(8).fill(0), i = 0;
	for (let a of e) {
		if (c(a, t)) continue;
		let e = d(a.from);
		n[e]++, r[e] += a.kmh, i++;
	}
	if (!i) return null;
	let a = 0;
	for (let e = 1; e < 8; e++) n[e] > n[a] && (a = e);
	return {
		sector: a,
		name: u[a],
		fromDeg: a * 45,
		share: n[a] / i,
		hours: i,
		meanKmh: r[a] / n[a],
		shares: n.map((e) => e / i)
	};
}
function p(e, t) {
	let n = e.length, r = Math.max(1e-4, t.dt), i = new Float64Array(n), a = new Float64Array(n), o = new Float64Array(n + 1), s = new Float64Array(n + 1), u = new Uint8Array(n);
	for (let d = 0; d < n; d++) {
		let [n, f] = l(e[d], t.travel, t.calmKmh);
		i[d] = n, a[d] = f, u[d] = +!!c(e[d], t.calmKmh), o[d + 1] = o[d] + n * r, s[d + 1] = s[d] + f * r;
	}
	return {
		n,
		dt: r,
		duration: n * r,
		loop: t.loop !== !1,
		u: i,
		v: a,
		cumX: o,
		cumY: s,
		calm: u
	};
}
function m(e, t) {
	if (e.mode === "still") return p([{
		kmh: null,
		from: null
	}], {
		dt: 1,
		travel: e.travel,
		calmKmh: e.calmKmh,
		loop: !0
	});
	if (e.mode === "season") {
		let n = Math.max(1, Math.round(e.dayTo - e.dayFrom + 1));
		return p(t, {
			dt: e.secondsPerDay / n,
			travel: e.travel,
			calmKmh: e.calmKmh,
			loop: e.loop
		});
	}
	let n = f(t, e.calmKmh);
	return p(n ? [{
		kmh: n.meanKmh,
		from: n.fromDeg
	}] : [], {
		dt: 1,
		travel: e.travel,
		calmKmh: e.calmKmh,
		loop: !0
	});
}
function h(e, t, n) {
	if (!e.n) {
		n[0] = 0, n[1] = 0;
		return;
	}
	let r = 0, i = t;
	e.loop ? (r = Math.floor(t / e.duration), i = t - r * e.duration) : i = Math.min(e.duration, Math.max(0, t));
	let a = Math.min(e.n - 1, Math.max(0, Math.floor(i / e.dt))), o = i - a * e.dt;
	n[0] = r * e.cumX[e.n] + e.cumX[a] + e.u[a] * o, n[1] = r * e.cumY[e.n] + e.cumY[a] + e.v[a] * o;
}
function g(e, t) {
	return e === "auto" ? Math.min(3, Math.max(0, Math.round(t))) : {
		full: 0,
		balanced: 1,
		light: 2,
		minimal: 3
	}[e] ?? 0;
}
var _ = (e, t) => 40075016.686 * Math.cos(e * i) / (512 * 2 ** t), v = (e, t) => `data/${e}/wind-flow-${t.replace(/[^a-z0-9-]/gi, "")}.json`;
export { f as a, m as c, v as d, h as i, n as l, r as n, g as o, o as r, _ as s, e as t, s as u };
