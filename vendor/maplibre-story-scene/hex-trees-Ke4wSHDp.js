import { i as e } from "./ez-trees-B_YENdiD.js";
import { n as t, t as n } from "./tree-species-NqIdhlne.js";
var r = {
	A: {
		dark: "#2F7D4A",
		darkOutline: "#1f5a35",
		light: "#A8D5A2",
		lightOutline: "#4d8f56",
		ramp: [
			"#E8F3DC",
			"#B9DDA6",
			"#74B26F",
			"#2F7D4A"
		]
	},
	B: {
		dark: "#4F7F5C",
		darkOutline: "#37604a",
		light: "#B9D2B5",
		lightOutline: "#5f8a68",
		ramp: [
			"#EAF1E6",
			"#C9DCC5",
			"#8FB394",
			"#4F7F5C"
		]
	},
	C: {
		dark: "#3E9B3A",
		darkOutline: "#2c7a29",
		light: "#B8E0A0",
		lightOutline: "#478f36",
		ramp: [
			"#EAF6DF",
			"#B8E0A0",
			"#7CC06A",
			"#3E9B3A"
		]
	}
}.C;
r.dark, r.light;
var i = r.dark, a = r.darkOutline, o = r.light, s = r.lightOutline, c = r.ramp, l = "#5b6068", u = "#2f3338", d = [
	5,
	15,
	35,
	80
], f = (e) => [
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16));
function p(e) {
	let t = Math.min(Math.max(e, d[0]), d[3]), n = 0;
	for (; n < 2 && t > d[n + 1];) n++;
	let r = (t - d[n]) / (d[n + 1] - d[n]), i = f(c[n]), a = f(c[n + 1]);
	return `#${i.map((e, t) => Math.round(e + (a[t] - e) * r).toString(16).padStart(2, "0")).join("")}`;
}
var m = {
	trees: {
		fill: a,
		outline: "#1a4d18"
	},
	water: {
		fill: "#3a9fa0",
		outline: "#226566"
	},
	waste: {
		fill: "#b5b83a",
		outline: "#6b6d1f"
	},
	other: {
		fill: "#c9d3c0",
		outline: "#6d7867"
	}
}, h = 1.5, g = .5, _ = (e) => h + Math.max(g, 6 * e), v = (e, t) => 78271.517 * Math.cos(t * Math.PI / 180) / 2 ** e, y = (e, t, n, r) => e / v(t, n) * Math.sin(r * Math.PI / 180), b = {
	width: 1.3,
	color: "#6b7075",
	opacity: .7,
	subjectExtra: .5,
	label: {
		size: 12,
		color: "#7a8088",
		opacity: .9
	}
}, x = Object.fromEntries(Object.entries(t).map(([e, t]) => [e, {
	en: t.en,
	ro: t.ro,
	genus: t.genus,
	species: t.species,
	summer: t.summer,
	autumn: t.autumn
}])), S = "generic";
function C(e) {
	if (!e) return {
		model: S,
		by: "no-record"
	};
	for (let [t, n] of Object.entries(x)) if (n.species.includes(e)) return {
		model: t,
		by: "species"
	};
	let t = e.split(" ")[0];
	for (let [e, n] of Object.entries(x)) if (n.genus === t) return {
		model: e,
		by: "genus"
	};
	return {
		model: S,
		by: "no-model"
	};
}
var w = {
	enabled: !1,
	source: "species-trees-a",
	module: "viata-deschis",
	minM: 120,
	maxM: 1170,
	generic: n.name,
	height: [120, 1170],
	max: 1e3,
	variants: [],
	seed: 16,
	leaf: n.leaf,
	bark: n.bark,
	hexColor: o,
	wind: 0,
	detail: "lite",
	autumn: 1,
	spread: 0,
	lighten: 0,
	lift: .6,
	ambient: 1.6,
	sun: 1,
	light: "fixed",
	grow: .6,
	keepLeaves: !0
}, T = (e) => ({
	...w,
	...e?.hexTrees ?? {}
});
function E(e, t, n = w) {
	let r = Math.max(0, Math.min(t, e ?? 0));
	return t > 0 ? n.minM + (n.maxM - n.minM) * r / t : n.minM;
}
var D = (e = w.hexColor) => ({
	"fill-extrusion-color": e,
	"fill-extrusion-base": h,
	"fill-extrusion-height": h + g,
	"fill-extrusion-opacity": 1,
	"fill-extrusion-vertical-gradient": !1
});
function O(t, n) {
	let r = t.reduce((e, t) => Math.max(e, t.properties.species ?? 0), 0), i = t.map((e) => ({
		f: e,
		...C(e.properties.tree)
	})), a = [...Object.keys(x).filter((e) => i.some((t) => t.model === e)), ...i.some((e) => e.model === "generic") ? [S] : []], o = a.map((e) => e === "generic" ? n.generic : e), s = a.map((e) => k(e)), c = {}, l = {
		species: 0,
		genus: 0,
		"no-model": 0,
		"no-record": 0
	};
	return {
		trees: i.map(({ f: t, model: i, by: o }) => {
			c[i] = (c[i] ?? 0) + 1, l[o] += 1;
			let s = 0;
			for (let e of t.properties.id) s = Math.imul(s, 31) + e.charCodeAt(0) | 0;
			return {
				lng: t.geometry.coordinates[0],
				lat: t.geometry.coordinates[1],
				variant: a.indexOf(i),
				h: E(t.properties.species, r, n),
				rot: e(s, 16, n.seed) * Math.PI * 2,
				z: h + g
			};
		}),
		look: {
			...n,
			variants: o,
			seeds: s
		},
		max: r,
		byModel: c,
		byMatch: l
	};
}
var k = (e) => t[e]?.seed ?? n.seed, A = (e, t = w) => e === "generic" ? t.generic : e;
function j(e, t = w) {
	let n = x[e];
	if (!n) return t.leaf;
	let r = Math.max(0, Math.min(1, t.autumn ?? 0)), i = (e) => [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)), a = i(n.summer), o = i(n.autumn);
	return `#${a.map((e, t) => Math.round(e + (o[t] - e) * r).toString(16).padStart(2, "0")).join("")}`;
}
function M(e, t, r, i = w) {
	return [...Object.entries(x).filter(([, n]) => (e(`${t}${n.genus.toLowerCase()}`) ?? 0) > 0).map(([e, t]) => ({
		label: `${t[r]} (${t.genus})`,
		color: j(e, i),
		kind: "tree",
		model: e
	})), {
		label: r === "ro" ? n.ro : n.en,
		color: i.leaf,
		kind: "tree",
		model: A(S, { generic: i.generic ?? w.generic })
	}];
}
export { c as C, p as E, u as S, d as T, i as _, T as a, s as b, A as c, M as d, h as f, _ as g, y as h, D as i, O as l, b as m, w as n, j as o, g as p, x as r, C as s, S as t, E as u, a as v, m as w, l as x, o as y };
