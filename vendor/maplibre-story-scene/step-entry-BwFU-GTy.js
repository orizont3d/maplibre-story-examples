import { o as e } from "./ease-jpKcqCFy.js";
import { i as t } from "./scale-D5LnHFay.js";
var n = [
	1975,
	1980,
	1985,
	1990,
	1995,
	2e3,
	2005,
	2010,
	2015,
	2020
], r = {
	a: {
		light: [
			"#c8c9cf",
			"#b3b6c2",
			"#9da1b4",
			"#8a8cab",
			"#83759b",
			"#94627f",
			"#b2483a",
			"#c4573f",
			"#d26b4a",
			"#dd855c"
		],
		dark: [
			"#2b3342",
			"#333e55",
			"#3e4a68",
			"#4e5479",
			"#686589",
			"#8a6f8c",
			"#ad4436",
			"#c4523b",
			"#d36345",
			"#e07a52"
		]
	},
	b: {
		light: [
			"#c9c8c6",
			"#b5b5b8",
			"#a0a2ab",
			"#8c8ea3",
			"#837996",
			"#916577",
			"#a24c3c",
			"#b65d43",
			"#c7734f",
			"#d48c62"
		],
		dark: [
			"#2a3038",
			"#333b48",
			"#3d485b",
			"#4a536f",
			"#666882",
			"#a07c88",
			"#93473a",
			"#ab5940",
			"#bf6e4a",
			"#d08758"
		]
	},
	vivid: {
		light: [
			"#c3c8d4",
			"#a9b0c6",
			"#9097b8",
			"#7c7aa6",
			"#8a5f98",
			"#9e3f70",
			"#c23a2a",
			"#da5230",
			"#ee6e38",
			"#fa8f4c"
		],
		dark: [
			"#26324a",
			"#2f3e63",
			"#3c4c80",
			"#5a5a9a",
			"#8a6eaa",
			"#b5568a",
			"#d23a2c",
			"#ec4f32",
			"#fd6e3e",
			"#ff9256"
		]
	}
}, i = {
	dark: [
		"#3e4a68",
		"#8a6f8c",
		"#c4523b"
	],
	light: [
		"#9da1b4",
		"#94627f",
		"#b2483a"
	]
}, a = (e) => [
	e[0],
	e[1],
	e[1],
	e[1],
	e[1],
	e[1],
	e[2],
	e[2],
	e[2],
	e[2]
];
r.classes = {
	light: a(i.light),
	dark: a(i.dark)
};
var o = (e) => r[typeof e == "string" && e in r ? e : "a"];
r.a;
var s = (e) => o(e.fx?.hectareRise?.ramp)[e.mode], c = (e, t) => e === 1975 ? t === "ro" ? "inainte de 1975" : "before 1975" : `${e - 5}-${e}`, l = {
	id: "crestere",
	engine: "g5-people",
	title: {
		ro: "Cresterea orasului",
		en: "How the city grew"
	},
	question: {
		ro: "Când s-a construit fiecare bucată de oraș?",
		en: "When was each patch of the city built?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["growth"],
	credits: (e) => [e.sources.growth?.credit ?? "ghsl"],
	epochs: {
		field: "epoch",
		values: n,
		label: {
			ro: "Construit pana in",
			en: "Built by"
		},
		note: {
			ro: "epoca primei construiri, celulă de 1 ha, nu anul clădirii",
			en: "epoch of first built-up, 1 ha cell, not the building's year"
		}
	},
	slope: {
		from: "built_1975_ha",
		to: "built_2020_ha",
		moments: ["1975", "2020"],
		label: {
			ro: "Hectare construite pe cartiere, 1975 și 2020",
			en: "Built-up hectares by neighborhood, 1975 and 2020"
		},
		unit: "ha"
	},
	subunit: {
		metric: "growth_2010_2020_pct",
		label: {
			ro: "Construit in plus 2010-2020",
			en: "Built-up growth 2010-2020"
		},
		unit: "%",
		signed: !0
	},
	layers: (e) => [
		{
			id: "crestere",
			type: "fill",
			source: "growth",
			"source-layer": "growth",
			metadata: { "od:under-roads": !0 },
			paint: {
				"fill-color": [
					"step",
					["get", "epoch"],
					s(e)[0],
					...n.slice(1).flatMap((t, n) => [t, s(e)[n + 1]])
				],
				"fill-opacity": [
					"interpolate",
					["linear"],
					["zoom"],
					10,
					.85,
					15,
					.55
				],
				"fill-outline-color": "rgba(0,0,0,0)"
			}
		},
		{
			id: "crestere-nou",
			type: "fill",
			source: "growth",
			"source-layer": "growth",
			filter: [
				"==",
				["get", "epoch"],
				-1
			],
			metadata: { "od:under-roads": !0 },
			paint: {
				"fill-pattern": `hatch:${(e.ui?.["text-primary"] ?? e.palette.ink).replace("#", "").slice(0, 6)}`,
				"fill-opacity": .75
			}
		},
		{
			id: "crestere-raster",
			type: "raster",
			source: "growth",
			metadata: { "od:under-roads": !0 },
			paint: {
				"raster-opacity": .85,
				"raster-resampling": "nearest",
				"raster-fade-duration": 0
			}
		}
	],
	legend: (e) => [...n.map((t, n) => ({
		label: {
			ro: c(t, "ro"),
			en: c(t, "en")
		},
		color: s(e)[n]
	})), {
		label: {
			ro: "hasurat: nou fata de pasul de dinainte",
			en: "hatched: new since the step before"
		},
		color: e.ui?.["text-primary"] ?? e.palette.ink
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				epoch: Number(e.epoch),
				ha: Number(e.ha)
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => {
		let r = /* @__PURE__ */ new Map();
		for (let t of e) r.set(Number(t.epoch), (r.get(Number(t.epoch)) ?? 0) + Number(t.ha));
		let i = [...r.values()].reduce((e, t) => e + t, 0) || 1;
		return {
			caption: {
				ro: "Suprafata construita din zona vizibila, pe epoci",
				en: "Built-up area in view, by epoch"
			},
			columns: [
				{
					key: "label",
					label: {
						ro: "Epoca",
						en: "Epoch"
					}
				},
				{
					key: "ha",
					label: {
						ro: "Hectare",
						en: "Hectares"
					},
					format: "number"
				},
				{
					key: "pct",
					label: {
						ro: "%",
						en: "%"
					},
					format: "number"
				}
			],
			rows: n.filter((e) => r.has(e)).map((e) => ({
				id: String(e),
				label: c(e, t),
				ha: Math.round(r.get(e)),
				pct: Math.round(100 * r.get(e) / i)
			}))
		};
	},
	stats: (e) => {
		let t = (t) => e.filter(t).reduce((e, t) => e + Number(t.ha), 0), n = t(() => !0) || 1, r = t((e) => Number(e.epoch) === 1975), i = t((e) => Number(e.epoch) > 2e3);
		return [
			{
				label: {
					ro: "Suprafata construita in zona vizibila",
					en: "Built-up area in view"
				},
				value: Math.round(n),
				unit: "ha"
			},
			{
				label: {
					ro: "Construit înainte de 1975",
					en: "Built before 1975"
				},
				value: Math.round(100 * r / n),
				unit: "%"
			},
			{
				label: {
					ro: "Construit dupa 2000",
					en: "Built after 2000"
				},
				value: Math.round(100 * i / n),
				unit: "%"
			}
		];
	},
	distribution: (e, t, r) => n.map((n, i) => ({
		label: c(n, r),
		value: e.filter((e) => Number(e.epoch) === n).reduce((e, t) => e + Number(t.ha), 0),
		color: s(t)[i]
	})).filter((e) => e.value > 0),
	gradient: (e) => ({
		colors: s(e),
		ticks: [
			"<1975",
			"1990",
			"2005",
			"2020"
		]
	}),
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} ha construite în zona vizibilă; ${e[1].value}% înainte de 1975, ${e[2].value}% după 2000.` : `${t.name.en}: ${e[0].value} ha built in view; ${e[1].value}% before 1975, ${e[2].value}% after 2000.`
}, u = [
	{
		id: "both_quiet",
		color: "#009E73",
		dash: null,
		label: {
			en: "Quiet on both maps",
			ro: "Liniștit pe ambele hărți"
		}
	},
	{
		id: "official_only",
		color: "#56B4E9",
		dash: [3, 2],
		label: {
			en: "Quiet on the official map only",
			ro: "Liniștit doar pe harta oficială"
		}
	},
	{
		id: "ours_only",
		color: "#E69F00",
		dash: [.1, 2.2],
		label: {
			en: "Quiet on our estimate only",
			ro: "Liniștit doar în estimarea noastră"
		}
	},
	{
		id: "neither",
		color: "#707070",
		dash: null,
		label: {
			en: "Quiet on neither",
			ro: "Liniștit pe niciuna"
		}
	}
], d = 1920;
function f(e, t) {
	let n = Math.PI / 180, r = (t[1] - e[1]) * n, i = (t[0] - e[0]) * n, a = Math.sin(r / 2) ** 2 + Math.cos(e[1] * n) * Math.cos(t[1] * n) * Math.sin(i / 2) ** 2;
	return 12742017.6 * Math.asin(Math.min(1, Math.sqrt(a)));
}
function p(e, n, r) {
	if ((e.place ?? r) !== (n.place ?? r)) return !1;
	let i = (e) => d / 2 * t(e.cam[1], e.cam[2]);
	return f([e.cam[0], e.cam[1]], [n.cam[0], n.cam[1]]) <= i(e) + i(n);
}
function m(e, t) {
	let n = e.steps[t];
	if (!n || n.clip === !1) return "fly";
	let r = t - 1;
	for (; r >= 0 && e.steps[r].clip === !1;) r--;
	if (r < 0) return "fly";
	let i = n.entry ?? (n.cut ? "cut" : "fly"), a = n.dissolveHold !== void 0 || n.dissolveS !== void 0;
	return i === "dissolve" ? !a && p(e.steps[r], n, e.place) ? "fly" : "dissolve" : i;
}
function h(e) {
	if (!e.steps.some((e) => e.entry !== void 0)) return e;
	let t = e.steps.map((t, n) => {
		if (t.entry === void 0) return t;
		let r = m(e, n);
		if (r === "fly") {
			let { entry: e, ...n } = t;
			return n;
		}
		return {
			...t,
			entry: r,
			cut: !0
		};
	});
	return {
		...e,
		steps: t
	};
}
function g(e, t) {
	return new URLSearchParams(t).get("entry") === "dissolve" ? h({
		...e,
		steps: e.steps.map((e, t) => t > 0 && e.entry === void 0 && !e.cut ? {
			...e,
			entry: "dissolve"
		} : e)
	}) : e;
}
var _ = (e, t = !1) => t && e.clip?.reducedMotion === "dissolve" || e.steps.some((e, t) => t > 0 && e.entry === "dissolve");
function v(t, n, r = !1) {
	let { i, start: a } = e(t, n);
	if (i === 0 || !(t.steps[i].entry === "dissolve" || r && t.clip?.reducedMotion === "dissolve")) return 0;
	let o = t.steps[i], s = Math.max(0, o.dissolveHold ?? 0), c = Math.max(.05, o.dissolveS ?? .45);
	if (n - a < s && n >= a) return 1;
	let l = (n - a - s) / c;
	return l >= 1 || l < 0 ? 0 : 1 - l * l * (3 - 2 * l);
}
var y = (t, n) => e(t, n).i, b = /* @__PURE__ */ new WeakMap();
function x(e) {
	if (e.clip?.reducedMotion !== "dissolve") return e;
	let t = b.get(e);
	return t || (t = {
		...e,
		clip: {
			...e.clip,
			reducedMotion: "stills"
		}
	}, b.set(e, t)), t;
}
export { h as a, l as c, x as i, o as l, v as n, g as o, _ as r, u as s, y as t };
