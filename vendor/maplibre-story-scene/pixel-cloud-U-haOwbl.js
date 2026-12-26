var e = [
	"ground_glo30",
	"measured",
	"levels",
	"urban_atlas",
	"globfp",
	"unknown_9m",
	"canopy_chm",
	"mapillary_sfm",
	"landmark_model",
	"canopy_shell"
], t = {
	ground_glo30: "#6b6f76",
	measured: "#f0e442",
	levels: "#009e73",
	urban_atlas: "#56b4e9",
	globfp: "#cc79a7",
	unknown_9m: "#d55e00",
	canopy_chm: "#7fbf5f",
	mapillary_sfm: "#ffffff",
	landmark_model: "#e05fa0",
	canopy_shell: "#a6d96a"
}, n = {
	enabled: !1,
	url: "",
	spacing: 1.5,
	fill: .45,
	fillFar: .6,
	minPx: 1,
	errorTarget: 1,
	stagger: .6,
	opacity: 1,
	lift: [1, 1],
	recolor: [0, 0],
	boxes: [0, 0],
	show: [1, 1],
	square: 0,
	seconds: 0,
	delay: 0,
	colors: { ...t },
	budget: 26e5,
	shape: "circle",
	size: "adaptive",
	maxPx: 32,
	colorMode: "source",
	classes: {
		ground: !0,
		building: !0,
		facade: !0,
		vegetation: !0,
		facade_sfm: !0,
		landmark: !0
	},
	edl: {
		enabled: !0,
		strength: 1,
		radius: 1.4,
		threshold: .02
	},
	heightRange: [0, 60],
	rgb: {
		gamma: 1,
		brightness: 0,
		contrast: 1.1,
		saturation: 1.15
	},
	terrain: {
		enabled: !1,
		url: "",
		hillshade: .35
	},
	onlyCloud: !0,
	style: ""
};
function r(t, n = []) {
	return {
		budget: t.budget,
		shape: t.shape,
		size: t.size,
		sizeM: t.spacing,
		fill: t.fill,
		fillFar: t.fillFar,
		wallScale: .9,
		styleColors: n,
		minPx: t.minPx,
		maxPx: t.maxPx,
		colorMode: t.colorMode,
		colorMix: 0,
		heightRange: t.heightRange,
		sourceColors: e.map((e) => t.colors[e]),
		classes: { ...t.classes },
		edl: { ...t.edl },
		rgb: { ...t.rgb },
		raise: t.terrain?.enabled ? .6 : 0,
		overMap: !!t.terrain?.enabled,
		opacity: t.opacity
	};
}
var i = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
}, a = (e, t) => Array.isArray(e) && e.length === 2 && e.every((e) => typeof e == "number" && Number.isFinite(e)) ? [e[0], e[1]] : t;
function o(e) {
	let r = e ?? {};
	return {
		...n,
		...r,
		lift: a(r.lift, n.lift),
		recolor: a(r.recolor, n.recolor),
		boxes: a(r.boxes, n.boxes),
		show: a(r.show, n.show),
		square: typeof r.square == "number" ? r.square : 0,
		colors: {
			...t,
			...r.colors ?? {}
		},
		classes: {
			...n.classes,
			...r.classes ?? {}
		},
		edl: {
			...n.edl,
			...r.edl ?? {}
		},
		heightRange: a(r.heightRange, n.heightRange),
		rgb: {
			...n.rgb,
			...r.rgb ?? {}
		},
		terrain: {
			...n.terrain,
			...r.terrain ?? {}
		}
	};
}
function s(e, t) {
	let n = e.seconds > 0 ? i((t - e.delay) / e.seconds) : 1, r = (e) => e[0] + (e[1] - e[0]) * n;
	return {
		lift: r(e.lift),
		recolor: r(e.recolor),
		boxes: r(e.boxes),
		show: r(e.show),
		square: e.square
	};
}
function c(e, t) {
	let n = 0;
	for (let r of e.steps) {
		if (t < n + r.duration || r === e.steps[e.steps.length - 1]) {
			let e = r.fx?.pixelCloud;
			return e?.enabled ? s(o(e), t - n) : null;
		}
		n += r.duration;
	}
	return null;
}
var l = "\nfloat pointSeed(vec2 p, float cell) {\n  uvec2 v = uvec2(ivec2(floor(p / cell)));\n  v = v * 1664525u + 1013904223u;\n  v.x += v.y * 1664525u; v.y += v.x * 1664525u;\n  v = v ^ (v >> 16u);\n  v.x += v.y * 1664525u; v.y += v.x * 1664525u;\n  v = v ^ (v >> 16u);\n  return float(v.x ^ v.y) / 4294967296.0;\n}", u = null, d = null;
function f(e) {
	e === u || e && u && e.lift === u.lift && e.recolor === u.recolor && e.boxes === u.boxes && e.show === u.show && e.square === u.square || (u = e, d?.());
}
var p = () => u;
function m(e) {
	d = e;
}
export { s as a, r as c, c as i, f as l, l as n, o, m as r, p as s, n as t };
