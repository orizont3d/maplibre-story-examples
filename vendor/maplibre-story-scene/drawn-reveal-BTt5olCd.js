import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = /* @__PURE__ */ e({
	DRAWN: () => n,
	FLY_OUT_DISSOLVE: () => v,
	SHEET_LOOK: () => f,
	SHEET_LOOK_KEYS: () => p,
	WASH: () => l,
	WASH_FLAT: () => u,
	WASH_UNION: () => d,
	bakeDeadline: () => i,
	bbox: () => b,
	drawnBackfill: () => o,
	drawnClock: () => h,
	drawnLeave: () => j,
	drawnLength: () => F,
	drawnStage: () => A,
	flatPatch: () => S,
	flyOutDissolve: () => y,
	flyOutPaper: () => _,
	followMatrix: () => g,
	grown: () => C,
	holdClipStart: () => a,
	inkFrameTime: () => s,
	networkTimes: () => O,
	revealFront: () => c,
	ringArea: () => x,
	shoreLines: () => m,
	timeScene: () => k,
	viewReadable: () => r,
	washFrom: () => P,
	windowRevealAt: () => N,
	wipeRadius: () => M,
	yearWash: () => w
}), n = {
	enabled: !1,
	paper: "#f3eee0",
	fibres: .75,
	sheet: 1,
	cx: .5,
	cy: .55,
	delay: .2,
	inkTime: 2.6,
	settle: .5,
	washTime: 3.6,
	washFrom: null,
	dry: .7,
	order: "streets",
	stagger: .12,
	rag: 3,
	rim: .26,
	rimPx: 2,
	wet: .6,
	inkColor: "#3b3229",
	line: 1.1,
	washOpacity: .5,
	wobble: 1,
	grain: .35,
	pool: .3,
	treeInk: .45,
	treeCrowd: .8,
	vignette: .7,
	buildingsFrom: "",
	marksFrom: "",
	strokesFrom: "",
	leave: 0,
	leaveAt: 0,
	window: !1,
	windowReveal: .8,
	wipe: 0,
	keep: "",
	windowFrom: "",
	washGreen: !0,
	trace: !0,
	reveal: 0,
	continue: !1,
	tearRough: .55,
	tearEdge: "burnt-portal",
	treesAsSigns: !1,
	greenClasses: null,
	greenColor: "",
	roadsEven: !1,
	windowHalo: "warm",
	windowLens: !1,
	lensEdge: "ink",
	lensFringe: !0,
	lensSepia: !1,
	lensGrain: !0,
	lensGlow: !0,
	lensZoom: 1,
	buildingsFlat: !1,
	buildingsMono: !1,
	drape: !1,
	treeOutline: !0
};
function r(e) {
	return e.tilesLoaded && e.sourcesIn || e.waited > e.deadline;
}
function i(e, t) {
	return Math.max(.6, Math.min(6, e - t - 3));
}
function a(e, t, n = 3) {
	return !e && t < n;
}
function o(e, t, n) {
	let r = (t) => {
		let r = e[t]?.fx?.drawn;
		return r?.enabled ? {
			...n,
			...r
		} : null;
	}, i = r(t);
	if (!i) return [];
	let a = [];
	if (i.windowFrom) for (let e = t - 1; e >= 0; e--) {
		let n = r(e);
		if (n && n.keep === i.windowFrom) {
			a.push({
				look: n,
				keep: n.keep,
				previous: i.wipe > 0 && e === t - 1
			});
			break;
		}
	}
	if (i.wipe > 0 && !a.some((e) => e.previous)) {
		let e = r(t - 1);
		e && a.push({
			look: e,
			keep: e.keep || null,
			previous: !0
		});
	}
	return a;
}
var s = (e) => e.delay + e.inkTime + e.settle;
function c(e, t, n, r) {
	if (!(e.reveal > 0)) return null;
	let i = Math.min(1, Math.max(0, (t - e.delay) / Math.max(.01, e.inkTime)));
	return i * i * (3 - 2 * i) * Math.hypot(n, r) * .5 * 1.1;
}
var l = {
	water: "#8fb0c6",
	green: "#a3b27a",
	unknown: "#c9bfae",
	tree: "#8aa462",
	canopy: "#a7b98a",
	treeShade: "#5f7a45",
	treeShadow: "#9a9a86",
	orchard: "#a9ad74",
	orchardB: "#b4b27c",
	houseShade: "#6b665c"
}, u = "#8f8878", d = /* @__PURE__ */ new Set([
	l.green,
	l.orchard,
	l.orchardB,
	u,
	l.water
]), f = {
	inkColor: "#4a4740",
	line: 1.1,
	washOpacity: .55,
	paper: "#cbc8bd",
	fibres: .75,
	buildingsFlat: !0,
	buildingsMono: !1,
	washGreen: !0,
	greenClasses: [
		"park",
		"wood",
		"forest",
		"orchard",
		"garden"
	],
	greenColor: l.orchard,
	treesAsSigns: !0,
	treeOutline: !1,
	roadsEven: !0
}, p = Object.keys(f);
function m(e, t = 40) {
	let n = [], r = [], i = e.length > 2 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e : [...e, e[0]];
	for (let e = 0; e < i.length - 1; e++) {
		let a = i[e], o = i[e + 1];
		(Math.abs(a[0] - o[0]) < .6 || Math.abs(a[1] - o[1]) < .6) && Math.hypot(a[0] - o[0], a[1] - o[1]) > t ? (r.length > 1 && n.push(r), r = []) : (r.length || r.push(a), r.push(o));
	}
	return r.length > 1 && n.push(r), n;
}
var h = (e, t) => e.continue ? Infinity : t;
function g(e, t) {
	let n = [e[1][0] - e[0][0], e[1][1] - e[0][1]], r = [t[1][0] - t[0][0], t[1][1] - t[0][1]], i = Math.hypot(n[0], n[1]);
	if (!(i > 1e-6)) return null;
	let a = Math.hypot(r[0], r[1]) / i, o = Math.atan2(r[1], r[0]) - Math.atan2(n[1], n[0]);
	if (!Number.isFinite(a) || !Number.isFinite(o)) return null;
	let s = a * Math.cos(o), c = a * Math.sin(o);
	return [
		s,
		c,
		-c,
		s,
		t[0][0] - (s * e[0][0] - c * e[0][1]),
		t[0][1] - (c * e[0][0] + s * e[0][1])
	];
}
var _ = (e, t = 11, n = 8.5) => Math.max(0, Math.min(1, (e - n) / (t - n))), v = 1.2, y = (e) => {
	let t = Math.min(1, Math.max(0, e / v));
	return 1 - t * t * (3 - 2 * t);
};
function b(e) {
	let t = Infinity, n = Infinity, r = -Infinity, i = -Infinity;
	for (let [a, o] of e) a < t && (t = a), o < n && (n = o), a > r && (r = a), o > i && (i = o);
	return [
		t,
		n,
		r,
		i
	];
}
function x(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let [r, i] = e[n], [a, o] = e[(n + 1) % e.length];
		t += r * o - a * i;
	}
	return Math.abs(t) / 2;
}
function S(e, t) {
	let n = x(e);
	if (n < (2 * t) ** 2 * 3) {
		let [n, r] = D(e), i = t;
		return [
			[n - i, r - i],
			[n + i, r - i],
			[n + i, r + i],
			[n - i, r + i]
		];
	}
	let r = Math.sqrt(n / Math.PI);
	return C(e, Math.max(.5, 1 - 1.2 / r));
}
function C(e, t) {
	let n = D(e);
	return e.map(([e, r]) => [n[0] + (e - n[0]) * t, n[1] + (r - n[1]) * t]);
}
function w(e) {
	return !e || e <= 0 ? l.unknown : e < 1850 ? "#c07a5c" : e < 1919 ? "#d29a6a" : e < 1950 ? "#dcb47c" : e < 1990 ? "#b6b294" : "#9fb0bb";
}
var T = /* @__PURE__ */ new Set([
	"motorway",
	"trunk",
	"primary",
	"secondary"
]), E = (e) => {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0) / 4294967296;
}, D = (e) => {
	let t = 0, n = 0;
	for (let r of e) t += r[0], n += r[1];
	return [t / e.length, n / e.length];
};
function O(e, t, n) {
	let r = (e) => `${Math.round(e[0] / 2)},${Math.round(e[1] / 2)}`, i = /* @__PURE__ */ new Map(), a = [], o = [], s = (e) => {
		let t = r(e), n = i.get(t);
		return n === void 0 && (n = a.length, i.set(t, n), a.push(e), o.push([])), n;
	}, c = e.map((e) => e.map(s));
	for (let e of c) for (let t = 1; t < e.length; t++) {
		let n = e[t - 1], r = e[t];
		if (n === r) continue;
		let i = Math.hypot(a[n][0] - a[r][0], a[n][1] - a[r][1]);
		o[n].push([r, i]), o[r].push([n, i]);
	}
	let l = a.map(([e, r]) => Math.hypot(e - t, r - n) * 1.5), u = 0;
	for (let e = 1; e < a.length; e++) l[e] < l[u] && (u = e);
	a.length && (l[u] /= 1.5);
	let d = [], f = (e, t) => {
		d.push([e, t]);
		let n = d.length - 1;
		for (; n > 0;) {
			let e = n - 1 >> 1;
			if (d[e][0] <= d[n][0]) break;
			[d[e], d[n]] = [d[n], d[e]], n = e;
		}
	}, p = () => {
		let e = d[0], t = d.pop();
		if (d.length) {
			d[0] = t;
			let e = 0;
			for (;;) {
				let t = 2 * e + 1, n = t + 1, r = e;
				if (t < d.length && d[t][0] < d[r][0] && (r = t), n < d.length && d[n][0] < d[r][0] && (r = n), r === e) break;
				[d[r], d[e]] = [d[e], d[r]], e = r;
			}
		}
		return e;
	};
	for (let e = 0; e < a.length; e++) f(l[e], e);
	let m = new Uint8Array(a.length);
	for (; d.length;) {
		let [e, t] = p();
		if (!(m[t] || e > l[t])) {
			m[t] = 1;
			for (let [n, r] of o[t]) e + r < l[n] && (l[n] = e + r, f(l[n], n));
		}
	}
	return c.map((e) => e.map((e) => l[e]));
}
function k(e, t, n, r) {
	r.trace === !1 && (e = {
		...e,
		roads: [],
		water: [],
		green: [],
		buildings: e.houses ? e.buildings.filter((e) => e.id.startsWith("h")) : []
	});
	let i = Math.max(1, e.w / 1920), a = Math.hypot(e.w, e.h) || 1, o = (e) => Math.hypot(e[0] - t, e[1] - n) / a, s = Math.max(1, e.roads.length), c = r.order === "length" ? e.roads.map((e, t) => {
		let n = (e.rank ?? t) / s * .75 * (r.line, 1), i = e.line.length;
		return e.line.map((e, t) => (n + .1 * t / Math.max(1, i - 1)) * 1e3);
	}) : r.order === "streets" ? O(e.roads.map((e) => e.line), t, n) : e.roads.map((e) => e.line.map((e) => o(e) * a)), d = 0;
	for (let e of c) for (let t of e) d = Math.max(d, t);
	let f = c.map((e) => e.map((e) => d > 0 ? e / d * .85 : 0)), p = e.roads.map((e, t) => ({
		pts: e.line,
		t: f[t],
		width: r.line * i * (!r.roadsEven && T.has(e.cls) ? 1.8 : 1)
	})), h = e.buildings.map((e) => e.year ?? 0).filter((e) => e > 0).sort((e, t) => e - t), g = (e) => {
		if (!e || !h.length) return .9;
		let t = 0, n = h.length;
		for (; t < n;) {
			let r = t + n >> 1;
			h[r] < e ? t = r + 1 : n = r;
		}
		return t / h.length * .85;
	};
	for (let t of e.buildings) {
		if (t.ring.length < 3 || r.buildingsFlat) continue;
		let e = Math.min(.97, (r.order === "year" ? g(t.year) : Math.min(.85, o(D(t.ring)) * 1.4)) + E(t.id) * r.stagger);
		p.push({
			pts: [...t.ring, t.ring[0]],
			t: t.ring.map((n, r) => e + .03 * r / t.ring.length).concat(e + .03),
			width: r.line * i * .8,
			building: !0
		});
	}
	for (let t of e.water) if (t.length > 2) {
		let e = Math.min(.9, o(D(t)) * 1.4);
		for (let n of m(t)) p.push({
			pts: n,
			t: n.map(() => e),
			width: r.line * i * 1.3
		});
	}
	let _ = (e, t = 1, n = 0, r = 0, i = 1) => {
		let a = (t) => E(`${e.id}:${t}`), o = 6 + Math.floor(a("n") * 5), s = a("a") * Math.PI * 2, c = [], l = Array.from({ length: o }, (e, t) => .75 + .5 * a(`b${t}`)), u = o * (e.symbol ? 3 : 6);
		for (let d = 0; d < u; d++) {
			let f = d / u, p = s + f * Math.PI * 2, m = Math.floor(f * o), h = f * o - m, g = e.r * t * (.78 + .22 * Math.sin(h * Math.PI) * l[m]) * (1 + .12 * Math.cos(p - a("l") * 6));
			c.push([e.p[0] + n + Math.cos(p) * g, e.p[1] + r + Math.sin(p) * g * i]);
		}
		return c;
	}, v = Math.max(5 / (e.mpp ?? 1), 2.4 * i), y = /* @__PURE__ */ new Map(), x = Math.max(8, v * 4), C = (e) => `${Math.floor(e[0] / x)}:${Math.floor(e[1] / x)}`, k = /* @__PURE__ */ new Map();
	if (r.buildingsFlat) for (let t of e.buildings) {
		let e = b(t.ring);
		for (let t = Math.floor(e[0] / x); t <= Math.floor(e[2] / x); t++) for (let n = Math.floor(e[1] / x); n <= Math.floor(e[3] / x); n++) {
			let r = `${t}:${n}`, i = k.get(r);
			i ? i.push(e) : k.set(r, [e]);
		}
	}
	let A = (e.trees ?? []).filter((e) => {
		if (!e.symbol) return !0;
		let [t, n] = e.p, r = e.r;
		for (let i of k.get(C(e.p)) ?? []) if (t >= i[0] - r && t <= i[2] + r && n >= i[1] - r && n <= i[3] + r) return !1;
		let i = Math.floor(t / x), a = Math.floor(n / x);
		for (let e = -1; e <= 1; e++) for (let o = -1; o <= 1; o++) for (let s of y.get(`${i + e}:${a + o}`) ?? []) if (Math.hypot(s[0] - t, s[1] - n) < 2 * r) return !1;
		let o = C(e.p), s = y.get(o);
		return s ? s.push(e.p) : y.set(o, [e.p]), !0;
	}).map((e) => ({
		t: e,
		ring: _(e)
	}));
	for (let { t: e, ring: t } of A) {
		if (!e.mapped || e.r < 2 || r.treeOutline === !1 || e.symbol) continue;
		let n = Math.min(.97, Math.min(.85, o(e.p) * 1.4) + E(e.id) * r.stagger), a = Math.floor(t.length * (.08 + .12 * E(`${e.id}:gap`))), s = Math.floor(E(`${e.id}:s`) * t.length), c = Array.from({ length: t.length - a }, (e, n) => t[(s + n) % t.length]);
		if (p.push({
			pts: c,
			t: c.map((e, t) => n + .025 * t / c.length),
			width: r.line * i * .7,
			tree: !0
		}), e.r >= 5) for (let t = 0; t < 3; t++) {
			let a = Math.PI * (.05 + .4 * E(`${e.id}:t${t}`)), o = e.r * (.3 + .35 * E(`${e.id}:r${t}`)), s = e.r * .35, c = [e.p[0] + Math.cos(a) * o, e.p[1] + Math.sin(a) * o], l = [
				0,
				1,
				2,
				3
			].map((e) => {
				let t = e / 3 - .5;
				return [c[0] + t * s, c[1] - Math.sin(e / 3 * Math.PI) * s * .35];
			});
			p.push({
				pts: l,
				t: l.map(() => n + .03),
				width: r.line * i * .55,
				tree: !0
			});
		}
	}
	let j = (e, t) => Math.min(1, o(D(e)) * 1.3 + E(t) * .08), M = [
		...e.water.map((e, t) => ({
			ring: e,
			color: l.water,
			t: j(e, `w${t}`)
		})),
		...r.washGreen === !1 ? [] : e.green.map((t, n) => ({
			ring: t,
			color: r.greenColor || l.green,
			t: j(t, `g${n}`),
			cls: e.greenClass?.[n] ?? ""
		})).filter((e) => !r.greenClasses || r.greenClasses.includes(e.cls)).map(({ ring: e, color: t, t: n }) => ({
			ring: e,
			color: t,
			t: n
		})),
		...(e.fields ?? []).map((e, t) => ({
			ring: e.ring,
			color: e.color,
			t: j(e.ring, `f${t}`)
		})),
		...e.buildings.map((e) => r.buildingsFlat ? {
			ring: S(e.ring, v),
			color: u,
			t: j(e.ring, e.id)
		} : {
			ring: e.ring,
			color: r.buildingsMono ? l.unknown : w(e.year),
			t: j(e.ring, e.id)
		}),
		...A.flatMap(({ t: e, ring: t }) => {
			let n = j(t, e.id);
			return e.mapped ? [
				{
					ring: _(e, 1, e.r * .45, e.r * .55, .55),
					color: l.treeShadow,
					t: n
				},
				{
					ring: t,
					color: l.tree,
					t: n
				},
				{
					ring: _(e, .6, e.r * .28, e.r * .3),
					color: l.treeShade,
					t: Math.min(1, n + .03)
				}
			] : [{
				ring: t,
				color: l.canopy,
				t: n
			}];
		})
	];
	return {
		w: e.w,
		h: e.h,
		lines: p,
		washes: M,
		buildings: e.buildings.length
	};
}
function A(e, t) {
	let n = t - e.delay;
	return n < 0 ? "wait" : n < e.inkTime ? "ink" : n < e.inkTime + e.settle ? "settle" : n < e.inkTime + e.settle + e.washTime + e.dry ? "wash" : "dry";
}
function j(e, t) {
	if (!(e.leave > 0)) return 1;
	let n = Math.min(1, Math.max(0, (t - (e.leaveAt ?? 0)) / e.leave));
	return 1 - n * n * (3 - 2 * n);
}
function M(e, t, n, r) {
	if (!(e.wipe > 0) || t >= e.wipe) return null;
	let i = Math.max(0, t / e.wipe);
	return i * i * (3 - 2 * i) * Math.hypot(n, r) * .5 * 1.02;
}
function N(e, t) {
	let n = Math.min(1, Math.max(0, (t - e.delay) / Math.max(.01, e.inkTime)));
	return e.windowReveal * n * n * (3 - 2 * n);
}
var P = (e) => e.washFrom !== null && e.washFrom !== void 0 && e.washFrom >= 0 ? e.washFrom : e.inkTime + e.settle, F = (e) => e.delay + Math.max(e.inkTime + e.settle, P(e) + e.washTime) + e.dry;
export { N as _, o as a, F as c, g as d, a as f, P as g, r as h, i, t as l, k as m, l as n, h as o, c as p, d as r, j as s, n as t, y as u };
