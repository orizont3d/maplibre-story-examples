import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { $ as t, Br as n, Hr as r, K as i, Rr as a, X as o, Y as s, et as c, r as l, zr as u } from "./fx-C6A3OkC5.js";
import { C as ee, J as d, O as f, Q as p, X as m, Y as h, Z as te, d as ne, et as re, h as ie, i as ae, r as oe, t as se, y as ce } from "./hex-board-BzZj2_j1.js";
import { n as le } from "./noise-waves-ums3iJoi.js";
import { i as ue, n as de, t as fe } from "./noise-volume-CUMoot2-.js";
import { t as pe } from "./sound-legend-DJw9nSMD.js";
import { n as me, r as he, t as ge } from "./building-look-DAJu8qf3.js";
import { D as _e, T as ve, w as ye } from "./simulator-look-C-Z8jizG.js";
import { t as be } from "./color-BFu_iter.js";
import { o as xe } from "./hud-C7ftgwuz.js";
import { T as Se } from "./quake-pulses-J5LNtOrk.js";
import { l as Ce, m as we } from "./scale-D5LnHFay.js";
import { n as Te } from "./taste-palette-BlDz3Ebv.js";
import { n as Ee } from "./globfp-flag-Dtk2yEl-.js";
import { n as De, p as Oe } from "./tracks-6GA5FWTK.js";
import { a as ke, l as Ae, n as je, r as Me, s as Ne, t as Pe } from "./gap-colours-861jq5gF.js";
import { C as g, S as Fe, _, b as Ie, m as v, v as Le, x as Re, y as ze } from "./hex-trees-Ke4wSHDp.js";
import { a as Be, c as Ve, s as y } from "./step-entry-Bay40G0g.js";
import { n as He } from "./energie-CKBRNrng.js";
import { n as Ue } from "./species-h-d0iqvc.js";
import { t as We } from "./epoch-new-BtRSuJoj.js";
import { r as Ge, t as Ke } from "./day20-caption-CrogZJ_Y.js";
var qe = {
	id: "activitati",
	engine: "g5-people",
	title: {
		ro: "Ce poți face în jur",
		en: "What you can do around"
	},
	question: {
		ro: "Unde poți merge pe jos, cățăra, vizita?",
		en: "Where can you hike, climb, visit?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["activities"],
	credits: () => ["osm"],
	layers: (e) => {
		let t = e.fx?.iconKinds, n = !t || [
			"in",
			["get", "kind"],
			["literal", t]
		], r = e.fx?.iconNames ?? [];
		return [{
			id: "activitati",
			type: "symbol",
			source: "activities",
			minzoom: 11,
			filter: [
				"all",
				[
					"!=",
					["get", "kind"],
					"hike"
				],
				n
			],
			paint: {
				"text-color": "#4a3f35",
				"text-halo-color": "#fbf6ea",
				"text-halo-width": 2
			},
			layout: {
				"icon-image": [
					"concat",
					"act-",
					["get", "kind"]
				],
				"icon-size": 1,
				"text-field": [
					"case",
					[
						"in",
						["get", "name"],
						["literal", r]
					],
					["get", "name"],
					""
				],
				"text-font": ["Inter Regular"],
				"text-size": 15,
				"text-offset": [0, 1.4],
				"text-anchor": "top",
				"text-optional": !0,
				"text-padding": 4,
				"icon-allow-overlap": !1,
				"icon-ignore-placement": !1,
				"icon-padding": 4,
				"symbol-sort-key": [
					"match",
					["get", "kind"],
					"castle",
					0,
					"cave",
					1,
					"waterfall",
					1,
					"viewpoint",
					2,
					"climb",
					3,
					5
				]
			}
		}, {
			id: "activitati-trasee",
			type: "symbol",
			source: "activities",
			minzoom: 11,
			filter: t && !t.includes("hike") ? !1 : [
				"==",
				["get", "kind"],
				"hike"
			],
			layout: {
				"icon-image": "act-hike",
				"icon-size": .9,
				"icon-allow-overlap": !1,
				"icon-padding": 4
			}
		}];
	},
	legend: () => [{
		label: {
			ro: "activitate (pictogramă)",
			en: "activity (pictogram)"
		},
		color: "#3d4650",
		kind: "point"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Activități",
			en: "Activities"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ce poți face în jur.` : `${t.name.en}: what you can do around.`
}, Je = {
	light: "#1f7fb0",
	dark: "#4fd1f0"
};
function b(e, t) {
	let n = (e.fx?.water?.ramp ?? "").split(",").map((e) => e.trim()).filter(Boolean);
	return n.length ? n[Math.min(n.length - 1, Math.round(t * (n.length - 1)))] : null;
}
function Ye(e) {
	return b(e, 0) ? [
		"match",
		["get", "kind"],
		"sant",
		b(e, .15),
		"parau",
		b(e, .3),
		"canal",
		b(e, .55),
		"rau",
		b(e, .85),
		b(e, .5)
	] : Je[e.mode];
}
function Xe(e) {
	return b(e, 0) ? [
		"match",
		["get", "kind"],
		["pond", "basin"],
		b(e, .35),
		[
			"lake",
			"reservoir",
			"water"
		],
		b(e, .7),
		"river",
		b(e, .85),
		b(e, .6)
	] : Je[e.mode];
}
var Ze = {
	id: "ape",
	engine: "g3-terrain",
	title: {
		ro: "Apele, vazute si ascunse",
		en: "Waters, seen and hidden"
	},
	question: {
		ro: "Pe unde curge apa prin oraș, și pe unde curge pe dedesubt?",
		en: "Where does water run through the city, and where does it run underneath?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["water"],
	credits: (e) => [e.sources.water?.credit ?? "osm"],
	layers: (e) => [
		{
			id: "ape-lacuri",
			type: "fill",
			source: "water",
			"source-layer": "areas",
			paint: {
				"fill-color": Xe(e),
				"fill-opacity": b(e, 0) ? .85 : .45
			}
		},
		{
			id: "ape-halo",
			type: "line",
			source: "water",
			"source-layer": "lines",
			filter: [
				"==",
				["get", "hidden"],
				0
			],
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": Ye(e),
				"line-width": [
					"match",
					["get", "kind"],
					"rau",
					14,
					"canal",
					8,
					5
				],
				"line-blur": 6,
				"line-opacity": e.mode === "dark" ? .5 : .25
			}
		},
		{
			id: "ape",
			type: "line",
			source: "water",
			"source-layer": "lines",
			filter: [
				"==",
				["get", "hidden"],
				0
			],
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": Ye(e),
				"line-width": [
					"match",
					["get", "kind"],
					"rau",
					3,
					"canal",
					2,
					1.2
				],
				"line-opacity": .95
			}
		},
		{
			id: "ape-ascunse",
			type: "line",
			source: "water",
			"source-layer": "lines",
			filter: [
				"==",
				["get", "hidden"],
				1
			],
			paint: {
				"line-color": e.mode === "dark" ? "#d2fa23" : "#c2185b",
				"line-width": 2.5,
				"line-dasharray": [1.5, 2],
				"line-opacity": .95
			}
		},
		{
			id: "ape-nume",
			type: "symbol",
			source: "water",
			"source-layer": "lines",
			minzoom: 11,
			filter: [
				"all",
				["has", "name"],
				[
					"!=",
					["get", "name"],
					""
				],
				[
					"in",
					["get", "kind"],
					["literal", [
						"rau",
						"canal",
						"parau"
					]]
				]
			],
			layout: {
				"symbol-placement": "line",
				"symbol-spacing": e.fx?.waterLabels?.spacing ?? 450,
				"text-field": ["get", "name"],
				"text-font": [e.fx?.waterLabels?.font ?? "Noto Sans Italic"],
				"text-letter-spacing": e.fx?.waterLabels?.letterSpacing ?? .2,
				"text-size": [
					"interpolate",
					["linear"],
					["zoom"],
					11,
					(e.fx?.waterLabels?.size ?? 11.5) * .85,
					14,
					e.fx?.waterLabels?.size ?? 11.5,
					18,
					(e.fx?.waterLabels?.size ?? 11.5) * 1.35
				],
				"text-rotation-alignment": "map",
				"text-pitch-alignment": "viewport",
				"text-max-angle": 30
			},
			paint: {
				"text-color": e.fx?.waterLabels?.color || (e.mode === "dark" ? "#bfe9fa" : "#1b5f85"),
				"text-opacity": e.fx?.waterLabels?.opacity ?? .9,
				"text-halo-color": e.palette.bg,
				"text-halo-width": 1.3
			}
		}
	],
	legend: (e) => [
		...b(e, 0) ? [
			{
				label: {
					ro: "parau, sant",
					en: "stream, ditch"
				},
				color: b(e, .3)
			},
			{
				label: {
					ro: "canal",
					en: "canal"
				},
				color: b(e, .55)
			},
			{
				label: {
					ro: "rau",
					en: "river"
				},
				color: b(e, .85)
			}
		] : [{
			label: {
				ro: "rau, parau, canal",
				en: "river, stream, canal"
			},
			color: Je[e.mode]
		}],
		{
			label: {
				ro: "curge ascuns (canalizat, acoperit)",
				en: "runs hidden (culverted, covered)"
			},
			color: e.mode === "dark" ? "#d2fa23" : "#c2185b"
		},
		{
			label: {
				ro: "lacuri, balti",
				en: "lakes, ponds"
			},
			color: b(e, .7) ?? Je[e.mode],
			kind: "fill"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:ape" && n.layer.id !== "od:ape-ascunse") continue;
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				name: e.name ?? null,
				kind: e.kind ?? null,
				hidden: Number(e.hidden)
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => {
		let n = /* @__PURE__ */ new Map();
		for (let r of e) {
			let e = r.name ? String(r.name) : t === "ro" ? "fara nume" : "unnamed", i = n.get(e) ?? {
				kind: String(r.kind),
				hidden: 0,
				n: 0
			};
			n.set(e, {
				kind: i.kind,
				hidden: i.hidden + Number(r.hidden),
				n: i.n + 1
			});
		}
		return {
			caption: {
				ro: "Apele din zona vizibila",
				en: "Waters in view"
			},
			columns: [
				{
					key: "label",
					label: {
						ro: "Apa",
						en: "Water"
					}
				},
				{
					key: "kind",
					label: {
						ro: "Tip",
						en: "Kind"
					}
				},
				{
					key: "hiddenLabel",
					label: {
						ro: "Ascunsa?",
						en: "Hidden?"
					}
				}
			],
			rows: [...n.entries()].sort((e, t) => t[1].hidden - e[1].hidden || t[1].n - e[1].n).slice(0, 40).map(([e, n]) => ({
				id: e,
				label: e,
				kind: n.kind,
				hiddenLabel: n.hidden ? t === "ro" ? "partial sub pamant" : "partly underground" : "-"
			}))
		};
	},
	stats: (e) => [{
		label: {
			ro: "Cursuri de apa in zona",
			en: "Watercourses in view"
		},
		value: e.length
	}, {
		label: {
			ro: "Segmente ascunse",
			en: "Hidden segments"
		},
		value: e.filter((e) => Number(e.hidden) === 1).length
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} cursuri de apa in zona vizibila, ${e[1].value} segmente curg ascunse.` : `${t.name.en}: ${e[0].value} watercourses in view, ${e[1].value} segments run hidden.`
}, Qe = "#2b9666", $e = [
	">",
	[
		"coalesce",
		["get", "in_place_ha"],
		0
	],
	0
], et = {
	id: "arii-in-oras",
	engine: "g3-terrain",
	title: {
		ro: "Ariile protejate care intră în oraș",
		en: "The protected areas that reach into the city"
	},
	question: {
		ro: "Ce arii protejate intră în oraș?",
		en: "Which protected areas reach into the city?"
	},
	appliesTo: ["oras"],
	requires: ["protected", "protected-labels"],
	credits: () => ["mmap-arii"],
	certainty: "likely",
	layers: () => [{
		id: "arii-in-oras-contur",
		type: "line",
		source: "protected",
		filter: $e,
		paint: {
			"line-color": Qe,
			"line-width": 1.6,
			"line-opacity": .75,
			"line-dasharray": [3, 1.5]
		}
	}, {
		id: "arii-in-oras-nume",
		type: "symbol",
		source: "protected-labels",
		layout: {
			"text-field": ["get", "label"],
			"text-font": ["Noto Sans Bold"],
			"text-size": 14,
			"text-max-width": 12,
			"text-variable-anchor": [
				"top",
				"bottom",
				"left",
				"right"
			],
			"text-radial-offset": .5,
			"text-allow-overlap": !1,
			"text-ignore-placement": !1,
			"symbol-sort-key": [
				"-",
				0,
				["get", "in_place_ha"]
			]
		},
		paint: {
			"text-color": "#1f5a35",
			"text-halo-color": "#ffffff",
			"text-halo-width": 2
		}
	}],
	legend: () => [{
		label: {
			ro: "Arie protejata care intra in Cluj-Napoca",
			en: "Protected area reaching into Cluj-Napoca"
		},
		color: Qe,
		kind: "dashed"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Ariile protejate din oraș",
			en: "Protected areas in the city"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ariile protejate care intră în oraș.` : `${t.name.en}: the protected areas that reach into the city.`
}, x = {
	national: {
		ro: "Rezervatie sau monument al naturii",
		en: "Nature reserve or monument",
		color: "#2b9666"
	},
	sci: {
		ro: "Natura 2000, habitate (SCI / SAC)",
		en: "Natura 2000, habitats (SCI / SAC)",
		color: "#56c08a"
	},
	spa: {
		ro: "Natura 2000, pasari (SPA)",
		en: "Natura 2000, birds (SPA)",
		color: "#4c8fe0"
	}
}, tt = (e, t) => x[String(e)]?.[t] ?? String(e ?? ""), nt = {
	id: "arii-protejate",
	engine: "g3-terrain",
	title: {
		ro: "Arii naturale protejate",
		en: "Protected natural areas"
	},
	question: {
		ro: "Ce natură e protejată în oraș și în jurul lui?",
		en: "What nature is protected in and around the city?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["protected"],
	credits: () => ["mmap-arii"],
	limits: {
		ro: "Setul national al Ministerului Mediului (2025), simplificat la ~10 m: contururile sunt orientative, nu cadastrale. OSM nu e folosit (are doar 9 obiecte in zona).",
		en: "The Ministry of Environment's national set (2025), simplified to ~10 m: the outlines are indicative, not cadastral. OSM is not used (it has only 9 objects here)."
	},
	layers: (e) => [
		{
			id: "arii-protejate",
			type: "fill",
			source: "protected",
			filter: [
				"==",
				["get", "kind"],
				"national"
			],
			paint: {
				"fill-color": x.national.color,
				"fill-opacity": .28
			}
		},
		{
			id: "arii-protejate-n2k",
			type: "line",
			source: "protected",
			filter: [
				"!=",
				["get", "kind"],
				"national"
			],
			paint: {
				"line-color": [
					"match",
					["get", "kind"],
					"spa",
					x.spa.color,
					x.sci.color
				],
				"line-width": 2,
				"line-dasharray": [3, 2]
			}
		},
		{
			id: "arii-protejate-contur",
			type: "line",
			source: "protected",
			filter: [
				"==",
				["get", "kind"],
				"national"
			],
			paint: {
				"line-color": x.national.color,
				"line-width": 1.5
			}
		},
		{
			id: "arii-protejate-nume",
			type: "symbol",
			source: "protected",
			minzoom: 10.5,
			layout: {
				"text-field": [
					"concat",
					["get", "name"],
					"\n",
					["get", "code"]
				],
				"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
				"text-size": 11,
				"text-max-width": 12,
				"symbol-placement": "point",
				"text-optional": !0
			},
			paint: {
				"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
				"text-halo-color": e.palette.bg,
				"text-halo-width": 1.4
			}
		}
	],
	legend: () => [
		{
			label: {
				ro: x.national.ro,
				en: x.national.en
			},
			color: x.national.color,
			kind: "fill"
		},
		{
			label: {
				ro: x.sci.ro,
				en: x.sci.en
			},
			color: x.sci.color,
			kind: "dashed"
		},
		{
			label: {
				ro: x.spa.ro,
				en: x.spa.en
			},
			color: x.spa.color,
			kind: "dashed"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (!n.layer.id.startsWith("od:arii-protejate") || n.layer.id.endsWith("-nume")) continue;
			let e = n.properties;
			t.has(String(e.code)) || t.set(String(e.code), {
				id: String(e.code),
				code: e.code ?? null,
				name: e.name ?? null,
				kind: e.kind ?? null,
				ha: e.ha ?? null,
				in_place_ha: e.in_place_ha ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Ariile protejate din zona vizibila",
			en: "Protected areas in view"
		},
		columns: [
			{
				key: "name",
				label: {
					ro: "Nume",
					en: "Name"
				}
			},
			{
				key: "code",
				label: {
					ro: "Cod",
					en: "Code"
				}
			},
			{
				key: "kindLabel",
				label: {
					ro: "Tip",
					en: "Kind"
				}
			},
			{
				key: "ha",
				label: {
					ro: "ha in total",
					en: "ha in all"
				},
				format: "number"
			},
			{
				key: "in_place_ha",
				label: {
					ro: "ha in oras",
					en: "ha in the city"
				},
				format: "number"
			}
		],
		rows: e.map((e) => ({
			...e,
			kindLabel: tt(e.kind, t)
		})).sort((e, t) => Number(t.in_place_ha ?? 0) - Number(e.in_place_ha ?? 0) || String(e.name).localeCompare(String(t.name)))
	}),
	stats: (e) => [{
		label: {
			ro: "Arii in zona vizibila",
			en: "Areas in view"
		},
		value: e.length
	}, {
		label: {
			ro: "Din care intra in oras",
			en: "Of which enter the city"
		},
		value: e.filter((e) => Number(e.in_place_ha ?? 0) > 0).length
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} arii protejate în zona vizibilă, ${e[1].value} intră în oraș.` : `${t.name.en}: ${e[0].value} protected areas in view, ${e[1].value} enter the city.`
}, rt = {
	id: "arii-protejate-tur",
	engine: "g3-terrain",
	title: {
		ro: "Arii protejate (OSM)",
		en: "Protected areas (OSM)"
	},
	question: {
		ro: "Ce e protejat în jur?",
		en: "What is protected around?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["protected-areas"],
	credits: () => ["eea-cdda", "mmap-arii"],
	layers: (e) => {
		let t = e.fx?.protectedNames ?? [], n = e.fx?.protectedLabel, r = n ? typeof location < "u" && new URLSearchParams(location.search).get("lang") === "ro" ? n.ro : n.en : void 0, i = [
			"in",
			["get", "name"],
			["literal", t]
		];
		return [
			...t.length ? [{
				id: "arii-linie-pas",
				type: "line",
				source: "protected-areas",
				filter: i,
				paint: {
					"line-color": "#3f7d3a",
					"line-width": 1
				}
			}] : [],
			{
				id: "arii-linie",
				type: "line",
				source: "protected-areas",
				paint: {
					"line-color": "#3f7d3a",
					"line-width": 1
				}
			},
			{
				id: "arii-nume",
				type: "symbol",
				source: "protected-areas",
				filter: [
					"in",
					["get", "name"],
					["literal", t]
				],
				layout: {
					"text-field": r ?? ["get", "name"],
					"symbol-placement": r ? "line" : "point",
					"text-font": ["Cormorant SemiBold Italic"],
					"text-size": 22,
					"text-allow-overlap": !1,
					"text-padding": 6
				},
				paint: {
					"text-color": "#2f5e2b",
					"text-halo-color": "#fbf6ea",
					"text-halo-width": 1.6
				}
			}
		];
	},
	legend: () => [{
		label: {
			ro: "arie protejată",
			en: "protected area"
		},
		color: "#3f7d3a",
		kind: "line"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Arii protejate",
			en: "Protected areas"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ariile protejate.` : `${t.name.en}: the protected areas.`
}, it = "#c9ccd1", S = "#14181c", at = () => typeof document < "u" && document.documentElement.lang === "ro" ? "ro" : "en";
function ot(e, t, n) {
	let r = (e) => [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)), i = r(e), a = r(t);
	return `#${i.map((e, t) => Math.round(e + (a[t] - e) * Math.max(0, Math.min(1, n))).toString(16).padStart(2, "0")).join("")}`;
}
var st = (e = null) => {
	let t = (t) => e ? ot(t, e.color, e.k) : t;
	return [
		"case",
		["get", "is_place"],
		t(S),
		["get", "gray"],
		t(Fe),
		t(Le)
	];
}, ct = () => [
	"case",
	["get", "gray"],
	it,
	[
		"match",
		[
			"coalesce",
			["get", "cls"],
			-1
		],
		0,
		g[0],
		1,
		g[1],
		2,
		g[2],
		3,
		g[3],
		it
	]
], lt = {
	id: "bani-orase",
	engine: "g5-people",
	title: {
		ro: "Banii pe parcuri, marile orașe ale României",
		en: "Parks spending, Romania's largest cities"
	},
	question: {
		ro: "Cât raportează marile orașe că cheltuie pe parcuri și zone verzi, pe locuitor?",
		en: "How much do Romania's largest cities report spending on parks and green areas, per resident?"
	},
	appliesTo: ["oras"],
	requires: ["budget-cities"],
	credits: () => ["transparenta", "uat-borders"],
	certainty: "likely",
	limits: {
		ro: "Execuția bugetară (plăți efectuate) pe codul 67.05.03, media 2022-2025 pe anii cu date; populația de la recensământul din 2021. Doar acest cod: orașele care întrețin parcurile prin societăți ale primăriei sau prin alte instituții raportează aici mai puțin. Bucureștiul este primăria municipiului plus cele șase sectoare. Orașele: Bucureștiul și cele mai mari 20 de municipii după populație (recensământul din 2021).",
		en: "Budget execution (payments made) on code 67.05.03, the 2022 to 2025 average over the years with data; population of the 2021 census. This code only: cities that maintain parks through municipal companies or other bodies report less here. Bucharest is the city hall plus its six sectors. The cities: Bucharest and the 20 largest municipalities by population (2021 census)."
	},
	layers: (e) => [
		{
			id: "bani-orase-cerc",
			type: "circle",
			source: "budget-cities",
			filter: [
				"all",
				["!", ["get", "reference"]],
				[
					"!=",
					["get", "mean_lei_m"],
					null
				]
			],
			layout: { "circle-sort-key": [
				"-",
				0,
				["get", "mean_per_resident"]
			] },
			paint: {
				"circle-radius": Ne(),
				"circle-color": ct(),
				"circle-opacity": .9,
				"circle-stroke-color": st(),
				"circle-stroke-width": [
					"case",
					["get", "is_place"],
					3,
					1.4
				]
			}
		},
		{
			id: "bani-orase-reper",
			type: "circle",
			source: "budget-cities",
			filter: ["get", "reference"],
			paint: {
				"circle-radius": 4,
				"circle-color": "#ffffff",
				"circle-stroke-color": S,
				"circle-stroke-width": 1.5
			}
		},
		{
			id: "bani-orase-reper-nume",
			type: "symbol",
			source: "budget-cities",
			filter: ["get", "reference"],
			layout: {
				"text-field": [
					"concat",
					["get", "name"],
					" ",
					["to-string", ["round", ["get", "mean_per_resident"]]]
				],
				"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
				"text-size": 13,
				"text-anchor": "right",
				"text-offset": [-.6, 0],
				"text-allow-overlap": !0,
				"text-ignore-placement": !0
			},
			paint: {
				"text-color": S,
				"text-halo-color": "#ffffff",
				"text-halo-width": 2,
				"text-halo-blur": .3
			}
		},
		{
			id: "bani-orase-nume",
			type: "symbol",
			source: "budget-cities",
			filter: [
				"all",
				["get", "labeled"],
				["!", ["get", "reference"]]
			],
			layout: {
				"text-field": [
					"format",
					[
						"coalesce",
						["get", at() === "ro" ? "label_ro" : "label_en"],
						["get", at() === "ro" ? "name" : "name_en"]
					],
					{
						"font-scale": 1,
						"text-font": ["literal", ["Noto Sans Bold"]]
					},
					"\n",
					{},
					["get", "value_line"],
					{ "font-scale": .85 }
				],
				"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
				"text-size": 15,
				"text-variable-anchor": ["top"],
				"text-radial-offset": [
					"+",
					.5,
					[
						"/",
						[
							"coalesce",
							Ne(),
							0
						],
						15
					]
				],
				"text-allow-overlap": !0,
				"text-ignore-placement": !0,
				"text-justify": "center"
			},
			paint: {
				"text-color": S,
				"text-halo-color": "#ffffff",
				"text-halo-width": 2,
				"text-halo-blur": .3
			}
		}
	],
	legend: () => [
		{
			label: {
				ro: "{budget_cities.b3} lei sau mai mult",
				en: "{budget_cities.b3} lei or more"
			},
			color: g[3],
			kind: "point"
		},
		{
			label: {
				ro: "de la {budget_cities.b2} la {budget_cities.b3} lei",
				en: "{budget_cities.b2} to {budget_cities.b3} lei"
			},
			color: g[2],
			kind: "point"
		},
		{
			label: {
				ro: "de la {budget_cities.b1} la {budget_cities.b2} lei",
				en: "{budget_cities.b1} to {budget_cities.b2} lei"
			},
			color: g[1],
			kind: "point"
		},
		{
			label: {
				ro: "sub {budget_cities.gray_below} lei: probabil raportat pe alt cod",
				en: "under {budget_cities.gray_below} lei: probably reported on another code"
			},
			color: it,
			kind: "point"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:bani-orase-cerc") continue;
			let e = n.properties;
			t.has(String(e.siruta)) || t.set(String(e.siruta), {
				id: String(e.siruta),
				name: e.name ?? null,
				name_en: e.name_en ?? null,
				rank: e.rank ?? null,
				mean_per_resident: e.mean_per_resident ?? null,
				mean_lei: e.mean_lei ?? null,
				years_with_data: e.years_with_data ?? null,
				population: e.population ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Cheltuielile pe parcuri ale marilor orașe din zona vizibilă",
			en: "Parks spending of the largest cities in view"
		},
		columns: [
			{
				key: "rank",
				label: {
					ro: "Locul",
					en: "Rank"
				},
				format: "number"
			},
			{
				key: "label",
				label: {
					ro: "Orașul",
					en: "City"
				}
			},
			{
				key: "mean_per_resident",
				label: {
					ro: "Lei pe locuitor pe an",
					en: "Lei per resident a year"
				},
				format: "number"
			},
			{
				key: "mean_lei",
				label: {
					ro: "Lei pe an",
					en: "Lei a year"
				},
				format: "number"
			},
			{
				key: "years_with_data",
				label: {
					ro: "Ani cu date (din 4)",
					en: "Years with data (of 4)"
				},
				format: "number"
			},
			{
				key: "population",
				label: {
					ro: "Populația (2021)",
					en: "Population (2021)"
				},
				format: "number"
			}
		],
		rows: [...e].map((e) => ({
			...e,
			label: t === "ro" ? e.name : e.name_en
		})).sort((e, t) => Number(e.rank ?? 99) - Number(t.rank ?? 99))
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? "Marile orașe ale României: cheltuielile pe parcuri și zone verzi, pe locuitor." : "Romania's largest cities: spending on parks and green areas, per resident."
}, ut = "#d5d8dd", dt = {
	id: "bani-vecini",
	engine: "g5-people",
	title: {
		ro: "Banii pe parcuri, Cluj-Napoca și vecinii",
		en: "Parks spending, Cluj-Napoca and its neighbors"
	},
	question: {
		ro: "Cât cheltuie pe parcuri și zone verzi primăriile din jurul Clujului, pe locuitor?",
		en: "How much do the town halls around Cluj-Napoca spend on parks and green areas, per resident?"
	},
	appliesTo: ["oras"],
	requires: ["budget-neighbors", "budget-neighbors-points"],
	credits: () => ["transparenta", "uat-borders"],
	certainty: "likely",
	limits: {
		ro: "Execuția bugetară (plăți efectuate) pe codul 67.05.03, media 2022-2025 pe anii cu date; populația de la recensământul din 2021. Codul include și lucrările de capital, deci un singur an poate urca media. Gri: nicio cheltuială raportată pe acest cod (alte coduri pot acoperi parcuri).",
		en: "Budget execution (payments made) on code 67.05.03, the 2022 to 2025 average over the years with data; population of the 2021 census. The code includes capital works, so a single year can lift the average. Gray: no spending reported on this code (other codes may cover parks)."
	},
	layers: (e) => [
		{
			id: "bani-vecini-fill",
			type: "fill",
			source: "budget-neighbors",
			paint: {
				"fill-color": [
					"match",
					[
						"coalesce",
						["get", "cls"],
						-1
					],
					0,
					g[0],
					1,
					g[1],
					2,
					g[2],
					3,
					g[3],
					ut
				],
				"fill-opacity": .85
			}
		},
		{
			id: "bani-vecini-contur",
			type: "line",
			source: "budget-neighbors",
			filter: ["!", ["get", "no_data"]],
			paint: {
				"line-color": Le,
				"line-width": [
					"case",
					["get", "is_place"],
					2,
					1.2
				]
			}
		},
		{
			id: "bani-vecini-contur-gol",
			type: "line",
			source: "budget-neighbors",
			filter: ["get", "no_data"],
			paint: {
				"line-color": Fe,
				"line-width": 1.2,
				"line-dasharray": [2, 2]
			}
		},
		{
			id: "bani-vecini-cerc",
			type: "circle",
			source: "budget-neighbors-points",
			filter: ["!", ["get", "no_data"]],
			layout: { "circle-sort-key": [
				"-",
				0,
				["get", "mean_lei_m"]
			] },
			paint: {
				"circle-radius": ke(),
				"circle-color": "#ffffff",
				"circle-opacity": .92,
				"circle-stroke-color": "#14181c",
				"circle-stroke-width": 2
			}
		},
		{
			id: "bani-vecini-nume",
			type: "symbol",
			source: "budget-neighbors-points",
			layout: {
				"text-field": [
					"format",
					["get", "name"],
					{
						"font-scale": 1,
						"text-font": ["literal", ["Noto Sans Bold"]]
					},
					"\n",
					{},
					["get", "value_line"],
					{ "font-scale": .85 }
				],
				"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
				"text-size": 15,
				"text-variable-anchor": ["top"],
				"text-radial-offset": [
					"+",
					.5,
					[
						"/",
						[
							"coalesce",
							ke(),
							0
						],
						15
					]
				],
				"text-allow-overlap": !0,
				"text-ignore-placement": !0,
				"text-justify": "center"
			},
			paint: {
				"text-color": "#14181c",
				"text-halo-color": "#ffffff",
				"text-halo-width": 2,
				"text-halo-blur": .3
			}
		}
	],
	legend: () => [
		{
			label: {
				ro: "{budget_neighbors.b3} lei sau mai mult",
				en: "{budget_neighbors.b3} lei or more"
			},
			color: g[3],
			kind: "fill"
		},
		{
			label: {
				ro: "de la {budget_neighbors.b2} la {budget_neighbors.b3} lei",
				en: "{budget_neighbors.b2} to {budget_neighbors.b3} lei"
			},
			color: g[2],
			kind: "fill"
		},
		{
			label: {
				ro: "de la {budget_neighbors.b1} la {budget_neighbors.b2} lei",
				en: "{budget_neighbors.b1} to {budget_neighbors.b2} lei"
			},
			color: g[1],
			kind: "fill"
		},
		{
			label: {
				ro: "sub {budget_neighbors.b1} lei",
				en: "under {budget_neighbors.b1} lei"
			},
			color: g[0],
			kind: "fill"
		},
		{
			label: {
				ro: "nicio cheltuiala raportata pe acest cod",
				en: "no spending reported on this code"
			},
			color: ut,
			kind: "fill"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:bani-vecini-fill") continue;
			let e = n.properties;
			t.has(String(e.siruta)) || t.set(String(e.siruta), {
				id: String(e.siruta),
				name: e.name ?? null,
				mean_per_resident: e.mean_per_resident ?? null,
				mean_lei: e.mean_lei ?? null,
				years_with_data: e.years_with_data ?? null,
				capital_pct: e.capital_pct ?? null,
				population: e.population ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Cheltuielile pe parcuri ale UAT-urilor din zona vizibila",
			en: "Parks spending of the UATs in view"
		},
		columns: [
			{
				key: "name",
				label: {
					ro: "UAT",
					en: "UAT"
				}
			},
			{
				key: "mean_per_resident",
				label: {
					ro: "Lei pe locuitor pe an",
					en: "Lei per resident a year"
				},
				format: "number"
			},
			{
				key: "mean_lei",
				label: {
					ro: "Lei pe an",
					en: "Lei a year"
				},
				format: "number"
			},
			{
				key: "years_with_data",
				label: {
					ro: "Ani cu date (din 4)",
					en: "Years with data (of 4)"
				},
				format: "number"
			},
			{
				key: "capital_pct",
				label: {
					ro: "Lucrari de capital, %",
					en: "Capital works, %"
				},
				format: "number"
			},
			{
				key: "population",
				label: {
					ro: "Populatia (2021)",
					en: "Population (2021)"
				},
				format: "number"
			}
		],
		rows: [...e].sort((e, t) => Number(t.mean_per_resident ?? -1) - Number(e.mean_per_resident ?? -1))
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro} și vecinii: cheltuielile pe parcuri și zone verzi, pe locuitor.` : `${t.name.en} and its neighbors: spending on parks and green areas, per resident.`
}, ft = {
	id: "cartiere-verzi",
	engine: "g5-people",
	title: {
		ro: "Limitele cartierelor din OSM",
		en: "Neighborhood borders from OSM"
	},
	question: {
		ro: "Ce cartiere are harta OpenStreetMap, ca poligoane?",
		en: "Which neighborhoods does the OpenStreetMap map have, as polygons?"
	},
	appliesTo: ["oras"],
	requires: ["green-districts"],
	credits: () => ["osm"],
	certainty: "likely",
	limits: {
		ro: "Limitele cartierelor așa cum sunt cartate în OpenStreetMap (22 de poligoane); șapte locuri sunt în OSM doar ca puncte și nu au limită aici.",
		en: "Neighborhood borders as OpenStreetMap maps them (22 polygons); seven places are only points in OSM and have no border here."
	},
	layers: () => [{
		id: "cartiere-limite",
		type: "line",
		source: "green-districts",
		paint: {
			"line-color": v.color,
			"line-width": v.width * .6,
			"line-opacity": .55
		}
	}],
	legend: () => [{
		label: {
			ro: "Limita cartierului (OpenStreetMap)",
			en: "Neighborhood border (OpenStreetMap)"
		},
		color: v.color,
		kind: "line"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Cartiere",
			en: "Neighborhoods"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: limitele cartierelor din OpenStreetMap.` : `${t.name.en}: the neighborhood borders from OpenStreetMap.`
}, pt = [
	{
		key: "transport",
		label: {
			ro: "Transport și infrastructură",
			en: "Transport and infrastructure"
		},
		color: "#0072b2"
	},
	{
		key: "mediu",
		label: {
			ro: "Mediu, paduri, apa, aer",
			en: "Environment, forests, water, air"
		},
		color: "#009e73"
	},
	{
		key: "urbanism",
		label: {
			ro: "Locuire si urbanism",
			en: "Housing and planning"
		},
		color: "#e69f00"
	},
	{
		key: "educatie",
		label: {
			ro: "Educatie",
			en: "Education"
		},
		color: "#56b4e9"
	},
	{
		key: "jocuri",
		label: {
			ro: "Jocuri de noroc și adicții",
			en: "Gambling and addictions"
		},
		color: "#d55e00"
	},
	{
		key: "drepturi",
		label: {
			ro: "Drepturi si discriminare",
			en: "Rights and discrimination"
		},
		color: "#cc79a7"
	}
], mt = {
	ro: "Alte teme",
	en: "Other themes"
}, ht = "#8a8f98", gt = {
	...Object.fromEntries(pt.map((e) => [e.key, e.label])),
	animale: {
		ro: "Animale",
		en: "Animals"
	},
	democratie: {
		ro: "Democratie si alegeri",
		en: "Democracy and elections"
	},
	justitie: {
		ro: "Justiție și stat de drept",
		en: "Justice and rule of law"
	},
	munca: {
		ro: "Salarii si munca",
		en: "Wages and work"
	},
	sanatate: {
		ro: "Sanatate",
		en: "Health"
	},
	energie: {
		ro: "Energie si clima",
		en: "Energy and climate"
	},
	altele: {
		ro: "Altele",
		en: "Other"
	}
}, _t = (e, t) => gt[String(e)]?.[t] ?? String(e ?? ""), vt = {
	"in curs": {
		ro: "in curs",
		en: "open"
	},
	victorie: {
		ro: "victorie declarata",
		en: "declared win"
	},
	necunoscut: {
		ro: "necunoscut",
		en: "unknown"
	}
}, yt = (e, t) => e ? vt[String(e)]?.[t] ?? String(e) : vt.necunoscut[t], bt = {
	loc: {
		ro: "locul numit",
		en: "the named place"
	},
	zona: {
		ro: "cartierul / zona",
		en: "the neighborhood / area"
	},
	localitate: {
		ro: "localitatea",
		en: "the town"
	}
}, xt = [
	"match",
	["get", "theme"],
	"mediu",
	_,
	Re
], St = {
	id: "cetateni",
	engine: "p5-participation",
	title: {
		ro: "Ce cer cetatenii",
		en: "What the citizens ask"
	},
	question: {
		ro: "Ce au cerut oamenii din Cluj-Napoca si Florești, si unde?",
		en: "What have people in Cluj-Napoca and Florești asked for, and where?"
	},
	appliesTo: ["oras"],
	requires: ["petitions"],
	credits: () => ["declic", "osm"],
	certainty: "likely",
	cartoucheNote: {
		ro: "Petitii, nu un sondaj; semnaturile nu sunt persoane unice",
		en: "Petitions, not a poll; signatures are not unique people"
	},
	notice: {
		ro: "Petițiile nu sunt un sondaj: arată ce a cerut comunitatea Declic, nu ce crede tot orașul. Semnăturile nu sunt persoane unice. Tema e atribuită automat (85-92% corect pe un eșantion verificat de mână), rezultatul e cel declarat pe platformă, iar locul e pus de mână pe hartă; petițiile fără un loc clar sunt doar în listă.",
		en: "Petitions are not a poll: they show what the Declic community asked for, not what the whole city thinks. Signatures are not unique people. The theme is assigned automatically (85-92% right on a hand-checked sample), the result is the one declared on the platform, and the place is set by hand on the map; petitions without a clear place are in the list only."
	},
	limits: {
		ro: "Doar petitiile locale din Cluj-Napoca si Florești de pe Declic / CampaniaMEA, cu acordul scris al Declic din 16 nov 2026 (pentru Cluj-Napoca, extins la Florești); cele din alte localitati, fara localitate, fara categorie sau ascunse de moderare lipsesc, iar un loc din afara orasului ramane in lista. Pe harta: titlul scurt, anul, semnaturile, tema si linkul, fara textul petitiei si fara date despre semnatari.",
		en: "Only the local petitions from Cluj-Napoca and Florești on Declic / CampaniaMEA, with the written agreement of Declic of 16 Nov 2026 (for Cluj-Napoca, extended to Florești); those from other places, without a place, without a category or hidden by moderation are missing, and a place outside the city stays in the list. On the map: the short title, the year, the signatures, the theme and the link, not the petition text and no signer data."
	},
	fullList: {
		file: "petitions-list.json",
		caption: {
			ro: "Toate petițiile locale, și cele fără loc pe hartă",
			en: "Every local petition, those without a place on the map too"
		},
		columns: [
			{
				key: "title",
				label: {
					ro: "Petitia",
					en: "Petition"
				}
			},
			{
				key: "year",
				label: {
					ro: "An",
					en: "Year"
				},
				format: "year"
			},
			{
				key: "signatures",
				label: {
					ro: "Semnaturi",
					en: "Signatures"
				},
				format: "number"
			},
			{
				key: "themeLabel",
				label: {
					ro: "Tema",
					en: "Theme"
				}
			},
			{
				key: "where",
				label: {
					ro: "Pe harta",
					en: "On the map"
				}
			},
			{
				key: "resultLabel",
				label: {
					ro: "Rezultat",
					en: "Result"
				}
			},
			{
				key: "link",
				label: {
					ro: "Link",
					en: "Link"
				}
			}
		],
		row: (e, t) => ({
			...e,
			themeLabel: _t(e.theme, t),
			resultLabel: yt(e.result, t),
			where: e.on_map ? `${e.place} (${bt[String(e.precision)]?.[t] ?? ""})` : `${t === "ro" ? "nu" : "no"}: ${e.why_not ?? ""}`
		})
	},
	layers: (e) => [{
		id: "cetateni",
		type: "circle",
		source: "petitions",
		layout: { "circle-sort-key": [
			"case",
			[
				"==",
				["get", "theme"],
				"mediu"
			],
			[
				"-",
				0,
				["get", "signatures"]
			],
			[
				"-",
				-1e6,
				["get", "signatures"]
			]
		] },
		paint: {
			"circle-color": xt,
			"circle-radius": Ae(),
			"circle-opacity": .82,
			"circle-stroke-color": e.mode === "dark" ? e.palette.bg : e.ui?.["text-primary"] ?? e.palette.ink,
			"circle-stroke-width": 1.2
		}
	}],
	legend: () => [{
		label: {
			ro: "Petitii de mediu",
			en: "Environment petitions"
		},
		color: _,
		kind: "point"
	}, {
		label: {
			ro: "Alte petitii",
			en: "Other petitions"
		},
		color: Re,
		kind: "point"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:cetateni") continue;
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				title: e.title ?? null,
				year: e.year ?? null,
				signatures: e.signatures ?? null,
				theme: e.theme ?? null,
				place: e.place ?? null,
				result: e.result ?? null,
				link: e.link ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Petitiile cu loc din zona vizibila",
			en: "Placed petitions in view"
		},
		columns: [
			{
				key: "title",
				label: {
					ro: "Petitia",
					en: "Petition"
				}
			},
			{
				key: "year",
				label: {
					ro: "An",
					en: "Year"
				},
				format: "year"
			},
			{
				key: "signatures",
				label: {
					ro: "Semnaturi",
					en: "Signatures"
				},
				format: "number"
			},
			{
				key: "themeLabel",
				label: {
					ro: "Tema",
					en: "Theme"
				}
			},
			{
				key: "place",
				label: {
					ro: "Loc",
					en: "Place"
				}
			},
			{
				key: "resultLabel",
				label: {
					ro: "Rezultat",
					en: "Result"
				}
			},
			{
				key: "link",
				label: {
					ro: "Link",
					en: "Link"
				}
			}
		],
		rows: e.map((e) => ({
			...e,
			themeLabel: _t(e.theme, t),
			resultLabel: yt(e.result, t)
		})).sort((e, t) => Number(t.signatures) - Number(e.signatures))
	}),
	stats: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) t.set(String(n.theme), (t.get(String(n.theme)) ?? 0) + 1);
		let n = [...t.entries()].sort((e, t) => t[1] - e[1])[0];
		return [
			{
				label: {
					ro: "Petitii cu loc in zona vizibila",
					en: "Placed petitions in view"
				},
				value: e.length
			},
			{
				label: {
					ro: "Semnaturi (nu persoane unice)",
					en: "Signatures (not unique people)"
				},
				value: e.reduce((e, t) => e + Number(t.signatures ?? 0), 0)
			},
			{
				label: {
					ro: "Tema cu cele mai multe petitii",
					en: "Theme with the most petitions"
				},
				value: n ? n[0] : null
			}
		];
	},
	distribution: (e, t, n) => {
		let r = /* @__PURE__ */ new Map();
		for (let t of e) {
			let e = pt.some((e) => e.key === t.theme) ? String(t.theme) : "other";
			r.set(e, (r.get(e) ?? 0) + 1);
		}
		return [...pt.map((e) => ({
			label: e.label[n],
			value: r.get(e.key) ?? 0,
			color: e.color
		})), {
			label: mt[n],
			value: r.get("other") ?? 0,
			color: ht
		}].filter((e) => e.value > 0);
	},
	story: (e, t, n) => {
		let r = e[2].value === null ? null : _t(e[2].value, n).toLowerCase();
		return n === "ro" ? `${t.name.ro}: ${e[0].value} petitii locale cu loc in zona vizibila, ${Number(e[1].value).toLocaleString("ro-RO")} de semnaturi${r ? `; cele mai multe despre ${r}` : ""}. Petitiile nu sunt un sondaj.` : `${t.name.en}: ${e[0].value} placed local petitions in view, ${Number(e[1].value).toLocaleString("en-US")} signatures${r ? `; most of them about ${r.toLowerCase()}` : ""}. Petitions are not a poll.`;
	}
};
function Ct(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = n.properties, r = String(e.id);
		t.has(r) || t.set(r, {
			id: r,
			name: e.name ?? null,
			addr: e.addr ?? null,
			kind: e.kind ?? null,
			levels: e.levels ?? null,
			h: e.h ?? null,
			h_src: e.h_src ?? null,
			year: e.year ?? null
		});
	}
	return [...t.values()];
}
function wt(e) {
	if (!e.length) return null;
	let t = [...e].sort((e, t) => e - t), n = t.length >> 1;
	return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2;
}
var C = (e, t) => t ? Math.round(100 * e / t) : 0;
function Tt(e) {
	let t = e.map((e) => e.h).filter((e) => typeof e == "number"), n = e.map((e) => e.year).filter((e) => typeof e == "number"), r = wt(t);
	return [
		{
			label: {
				ro: "Cladiri in zona vizibila",
				en: "Buildings in view"
			},
			value: e.length
		},
		{
			label: {
				ro: "Inaltimea mediana",
				en: "Median height"
			},
			value: r === null ? null : Math.round(r),
			unit: "m"
		},
		{
			label: {
				ro: "Cea mai inalta",
				en: "Tallest"
			},
			value: t.length ? Math.round(Math.max(...t)) : null,
			unit: "m"
		},
		{
			label: {
				ro: "Cu inaltime cunoscuta",
				en: "With a known height"
			},
			value: C(t.length, e.length),
			unit: "%"
		},
		{
			label: {
				ro: "Cu anul constructiei",
				en: "With a construction year"
			},
			value: C(n.length, e.length),
			unit: "%"
		},
		{
			label: {
				ro: "Cea mai veche (an)",
				en: "Oldest (year)"
			},
			value: n.length ? Math.min(...n) : null
		},
		{
			label: {
				ro: "Inaltime masurata",
				en: "Height measured"
			},
			value: e.length ? C(e.filter((e) => e.h_src === "m").length, e.length) : null,
			unit: "%"
		},
		{
			label: {
				ro: "Inaltime estimata din etaje",
				en: "Height estimated from floors"
			},
			value: e.length ? C(e.filter((e) => e.h_src === "l").length, e.length) : null,
			unit: "%"
		},
		{
			label: {
				ro: "Inaltime din harta Urban Atlas (media blocului)",
				en: "Height from Urban Atlas (block value)"
			},
			value: e.length ? C(e.filter((e) => e.h_src === "ua" || !Ee.enabled && e.h_src === "globfp").length, e.length) : null,
			unit: "%"
		},
		...Ee.enabled ? [{
			label: {
				ro: "Inaltime din 3D-GloBFP (estimata pe cladire)",
				en: "Height from 3D-GloBFP (modeled per building)"
			},
			value: e.length ? C(e.filter((e) => e.h_src === "globfp").length, e.length) : null,
			unit: "%"
		}] : [],
		{
			label: {
				ro: "Inaltime necunoscuta",
				en: "Height unknown"
			},
			value: e.length ? C(e.filter((e) => ![
				"m",
				"l",
				"ua",
				"globfp"
			].includes(e.h_src)).length, e.length) : null,
			unit: "%"
		}
	];
}
var Et = (e) => [e.sources.buildings?.credit ?? "osm", ...["urban-atlas-bbh", ...Ee.enabled ? ["3d-globfp"] : []].filter((t) => e.credits?.[t])], w = {
	light: "#c9ccd1",
	dark: "#4a5162"
}, Dt = {
	apartments: {
		ro: "Bloc",
		en: "Apartment block"
	},
	residential: {
		ro: "Locuinte",
		en: "Residential building"
	},
	house: {
		ro: "Casa",
		en: "House"
	},
	detached: {
		ro: "Casa",
		en: "House"
	},
	commercial: {
		ro: "Cladire comerciala",
		en: "Commercial building"
	},
	retail: {
		ro: "Magazin",
		en: "Shop"
	},
	office: {
		ro: "Birouri",
		en: "Office building"
	},
	industrial: {
		ro: "Cladire industriala",
		en: "Industrial building"
	},
	warehouse: {
		ro: "Depozit",
		en: "Warehouse"
	},
	construction: {
		ro: "Santier",
		en: "Under construction"
	},
	school: {
		ro: "Scoala",
		en: "School"
	},
	university: {
		ro: "Universitate",
		en: "University building"
	},
	hospital: {
		ro: "Spital",
		en: "Hospital"
	},
	church: {
		ro: "Biserica",
		en: "Church"
	},
	hotel: {
		ro: "Hotel",
		en: "Hotel"
	},
	garage: {
		ro: "Garaj",
		en: "Garage"
	},
	garages: {
		ro: "Garaje",
		en: "Garages"
	}
};
function Ot(e, t) {
	if (e.name) return String(e.name);
	let n = e.kind ? Dt[String(e.kind)]?.[t] : null;
	if (e.addr) return n ? `${n}, ${e.addr}` : String(e.addr);
	let r = n ?? (t === "ro" ? "Cladire" : "Building"), i = e.levels ? t === "ro" ? `, ${e.levels} etaje` : `, ${e.levels} floors` : "";
	return `${r} ${t === "ro" ? "fara nume" : "without a name"}${i}`;
}
var kt = (e, t) => e.map((e) => ({
	...e,
	label: Ot(e, t)
})), At = 9, jt = (e) => l(e).ink.enabled ? l(e).ink.paper : l(e).extrusion.color || e.palette.ramp[e.palette.ramp.length - 1], Mt = (e) => l(e).ink.enabled ? l(e).ink.paper : l(e).extrusion.unknownColor || w[e.mode];
function Nt(e) {
	if (l(e).extrusion.mode === "use") return _e();
	if (l(e).extrusion.mode === "grey") {
		let [t, n, r] = e.mode === "dark" ? [
			"#8a9099",
			"#c3c8cf",
			"#7a808a"
		] : [
			"#8c9198",
			"#c4c8cd",
			"#a3a7ad"
		];
		return [
			"case",
			[
				"==",
				["get", "h"],
				null
			],
			r,
			[
				"interpolate",
				["linear"],
				["get", "h"],
				3,
				t,
				60,
				n
			]
		];
	}
	let t = l(e).ink.enabled || l(e).extrusion.mode === "mono" ? jt(e) : l(e).extrusion.mode === "hue" ? [
		"interpolate",
		["linear"],
		["get", "h"],
		...o(l(e).extrusion.hue)
	] : [
		"interpolate",
		["linear"],
		["get", "h"],
		...ge.flatMap((t, n) => [t, e.palette.ramp[n]])
	], n = l(e).extrusion.glass, r = n?.fromH > 0 ? [
		"case",
		[
			">=",
			[
				"coalesce",
				["get", "h"],
				0
			],
			n.fromH
		],
		n.color,
		t
	] : t, i = [
		"case",
		[
			"==",
			["get", "h"],
			null
		],
		Mt(e),
		r
	], a = l(e).roofs.enabled && l(e).roofs.tagColours ? [
		"coalesce",
		["get", "colour"],
		i
	] : i, s = l(e).seen;
	return s.enabled && s.key ? [
		"case",
		[
			"==",
			[
				"coalesce",
				["get", s.key],
				0
			],
			1
		],
		e.palette.accent,
		a
	] : a;
}
function Pt(e) {
	if (!l(e).roofs.enabled) return [
		"coalesce",
		["get", "h"],
		At
	];
	let t = [
		"coalesce",
		["get", "h"],
		[
			"case",
			[
				"all",
				[
					"==",
					["get", "roof_src"],
					"inferred"
				],
				[
					"match",
					["get", "roof"],
					[...he],
					!0,
					!1
				]
			],
			me,
			At
		]
	];
	return [
		"max",
		[
			"coalesce",
			["get", "base"],
			0
		],
		[
			"-",
			t,
			[
				"match",
				["get", "roof"],
				[...he],
				[
					"min",
					[
						"coalesce",
						["get", "roof_h"],
						0
					],
					[
						"*",
						.5,
						t
					]
				],
				0
			]
		]
	];
}
var Ft = {
	id: "cladiri-3d",
	engine: "p1-fabric",
	group: "cladiri",
	title: {
		ro: "Cladirile in 3D",
		en: "Buildings in 3D"
	},
	question: {
		ro: "Cât de înalt e orașul și unde?",
		en: "How tall is the city, and where?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	limits: {
		ro: "Multe clădiri nu au înălțimea în sursă (Overture / OSM): sunt desenate joase și gri, nu ghicite. Anul construcției lipsește aproape peste tot.",
		en: "Many buildings have no height in the source (Overture / OSM): they are drawn low and gray, not guessed. The build year is missing almost everywhere."
	},
	requires: ["buildings"],
	optional: ["building-parts"],
	subunit: {
		metric: "h_median",
		label: {
			ro: "inaltimea mediana",
			en: "median height"
		},
		unit: "m"
	},
	credits: Et,
	layers: (e) => {
		let t = l(e).ghost, n = l(e).roofs, r = n.enabled && n.parts, i = [...t.enabled ? [[
			"!=",
			["get", "h"],
			null
		]] : [], ...r ? [[
			"!=",
			["get", "parts"],
			1
		]] : []], a = l(e).extrusion.fromZoom ?? 0, s = (e) => a > 0 ? [
			"interpolate",
			["linear"],
			["zoom"],
			a - .6,
			0,
			a,
			e
		] : e, c = s(l(e).ink.enabled ? 1 : l(e).extrusion.opacity), u = l(e).extrusion.shader, ee = { layout: { visibility: "visible" } }, d = !l(e).ink.enabled && l(e).extrusion.verticalGradient, f = {
			id: "cladiri-3d",
			type: "fill-extrusion",
			source: "buildings",
			"source-layer": "buildings",
			minzoom: 12,
			...i.length ? { filter: i.length === 1 ? i[0] : ["all", ...i] } : {},
			...ee,
			paint: {
				"fill-extrusion-height": Pt(e),
				"fill-extrusion-color": Nt(e),
				"fill-extrusion-opacity": c,
				"fill-extrusion-vertical-gradient": d
			}
		}, p = l(e).extrusion, m = p.contactShadow > 0 ? [{
			id: "cladiri-3d-contact",
			type: "line",
			source: "buildings",
			"source-layer": "buildings",
			minzoom: 14,
			paint: {
				"line-color": e.mode === "dark" ? "#000000" : "#3a3026",
				"line-width": p.contactWidth,
				"line-blur": p.contactWidth * .9,
				"line-opacity": s(p.contactShadow)
			}
		}] : [], h = p.hue, te = p.mode === "hue" && h.glow > 0 && !l(e).ink.enabled ? [{
			id: "cladiri-3d-glow",
			type: "line",
			source: "buildings",
			"source-layer": "buildings",
			minzoom: 13,
			filter: [
				"!=",
				["get", "h"],
				null
			],
			layout: { "line-join": "round" },
			paint: {
				"line-color": [
					"interpolate",
					["linear"],
					["get", "h"],
					...o(h)
				],
				"line-width": [
					"interpolate",
					["linear"],
					["zoom"],
					13,
					h.glowWidth * .3,
					16,
					h.glowWidth,
					18,
					h.glowWidth * 1.8
				],
				"line-blur": [
					"interpolate",
					["linear"],
					["zoom"],
					13,
					h.glowWidth * .3,
					16,
					h.glowWidth,
					18,
					h.glowWidth * 1.8
				],
				"line-opacity": s(Math.min(1, h.glow))
			}
		}] : [], ne = u ? [{
			id: "cladiri-3d-pick",
			type: "fill",
			source: "buildings",
			"source-layer": "buildings",
			minzoom: 12,
			...i.length ? { filter: i.length === 1 ? i[0] : ["all", ...i] } : {},
			paint: { "fill-opacity": 0 }
		}] : [], re = r ? [{
			id: "cladiri-3d-parts",
			type: "fill-extrusion",
			source: "building-parts",
			"source-layer": "parts",
			minzoom: 12,
			...ee,
			paint: {
				"fill-extrusion-height": Pt(e),
				"fill-extrusion-base": [
					"coalesce",
					["get", "base"],
					0
				],
				"fill-extrusion-color": Nt(e),
				"fill-extrusion-opacity": c,
				"fill-extrusion-vertical-gradient": d
			}
		}] : [];
		if (!t.enabled) return [
			...m,
			...te,
			f,
			...ne,
			...re
		];
		let ie = t.color || Mt(e);
		return [
			...m,
			...te,
			f,
			...ne,
			...re,
			{
				id: "cladiri-3d-ghost",
				type: "fill-extrusion",
				source: "buildings",
				"source-layer": "buildings",
				minzoom: 13,
				filter: [
					"==",
					["get", "h"],
					null
				],
				paint: {
					"fill-extrusion-height": t.height,
					"fill-extrusion-color": ie,
					"fill-extrusion-opacity": s(t.wallOpacity),
					"fill-extrusion-vertical-gradient": !1
				}
			},
			{
				id: "cladiri-3d-ghost-edge",
				type: "line",
				source: "buildings",
				"source-layer": "buildings",
				minzoom: 14,
				filter: [
					"==",
					["get", "h"],
					null
				],
				paint: {
					"line-color": ie,
					"line-opacity": s(t.edgeOpacity),
					"line-width": 1,
					"line-dasharray": [2, 2]
				}
			}
		];
	},
	legend: (e) => l(e).extrusion.mode === "use" ? [...Object.values(ve).map((e) => ({
		label: e.label,
		color: e.color
	})), {
		label: {
			ro: "fără folosință înregistrată",
			en: "no recorded use"
		},
		color: ye
	}] : [
		...l(e).ink.enabled || l(e).extrusion.mode === "mono" ? [{
			label: {
				ro: "clădire (înălțime cunoscută)",
				en: "building (known height)"
			},
			color: jt(e)
		}] : l(e).extrusion.mode === "hue" ? s(l(e).extrusion.hue, 4).map((e) => ({
			label: {
				ro: `${e.h} m`,
				en: `${e.h} m`
			},
			color: e.color
		})) : ge.map((t, n) => ({
			label: {
				ro: `${t}+ m`,
				en: `${t}+ m`
			},
			color: e.palette.ramp[n]
		})),
		l(e).ghost.enabled ? {
			label: {
				ro: "înălțime necunoscută: fantomă de înălțime nominală, contur punctat",
				en: "unknown height: a ghost of nominal height, dashed footprint"
			},
			color: l(e).ghost.color || Mt(e),
			kind: "dashed"
		} : {
			label: {
				ro: "inaltime necunoscuta",
				en: "unknown height"
			},
			color: Mt(e)
		},
		...l(e).maquettes.enabled ? [{
			label: {
				ro: "reper ca macheta simplificata (proportii estimate, surse in date)",
				en: "landmark as a simplified maquette (estimated proportions, sources in the data)"
			},
			color: jt(e)
		}] : []
	],
	rows: Ct,
	listView: (e, t) => ({
		caption: {
			ro: "Cele mai înalte 50 de clădiri din zona vizibilă",
			en: "The 50 tallest buildings in view"
		},
		columns: [
			{
				key: "label",
				label: {
					ro: "Cladire",
					en: "Building"
				}
			},
			{
				key: "h",
				label: {
					ro: "Inaltime",
					en: "Height"
				},
				format: "m"
			},
			{
				key: "year",
				label: {
					ro: "An",
					en: "Year"
				},
				format: "year"
			}
		],
		rows: kt(e.filter((e) => e.h !== null).sort((e, t) => Number(t.h) - Number(e.h)).slice(0, 50), t)
	}),
	stats: Tt,
	distribution: (e, t, n) => {
		let r = [
			[0, 12],
			[12, 30],
			[30, 80],
			[80, Infinity]
		].map(([n, r], i) => ({
			label: r === Infinity ? `>${n} m` : `${n}-${r} m`,
			value: e.filter((e) => typeof e.h == "number" && e.h >= n && e.h < r).length,
			color: t.palette.ramp[Math.min(i, t.palette.ramp.length - 1)]
		}));
		return r.push({
			label: n === "ro" ? "necunoscut" : "unknown",
			value: e.filter((e) => typeof e.h != "number").length,
			color: w[t.mode]
		}), r.filter((e) => e.value > 0);
	},
	gradient: (e) => ({
		colors: e.palette.ramp,
		ticks: [
			"0",
			"12",
			"30",
			"80"
		],
		unit: "m"
	}),
	story: (e, t, n) => {
		let [r, i, a, o] = e.map((e) => e.value);
		return n === "ro" ? `${t.name.ro}: ${r} clădiri în zona vizibilă, înălțimea mediană ${i ?? "-"} m, cea mai înaltă ${a ?? "-"} m. ${o}% au înălțimea cunoscută.` : `${t.name.en}: ${r} buildings in view, median height ${i ?? "-"} m, tallest ${a ?? "-"} m. ${o}% have a known height.`;
	}
}, It = [
	{
		from: 0,
		color: "#8e3b2c",
		ro: "înainte de 1500",
		en: "before 1500"
	},
	{
		from: 1500,
		color: "#b5643c",
		ro: "1500-1699",
		en: "1500 to 1699"
	},
	{
		from: 1700,
		color: "#c99a4d",
		ro: "1700-1849",
		en: "1700 to 1849"
	},
	{
		from: 1850,
		color: "#d9c29b",
		ro: "1850-1944",
		en: "1850 to 1944"
	},
	{
		from: 1945,
		color: "#e8e1d3",
		ro: "1945 și după",
		en: "1945 and later"
	}
], Lt = {
	id: "cladiri-timewalk",
	engine: "g5-people",
	group: "cladiri",
	title: {
		ro: "Clădirile în anul lor (TimeWalk)",
		en: "Buildings in their year (TimeWalk)"
	},
	question: {
		ro: "Câte clădiri au anul pe hartă?",
		en: "How many buildings have their year on the map?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["buildings"],
	epochs: {
		field: "year",
		values: [
			1400,
			1500,
			1700,
			1850,
			1900,
			1945,
			2025
		],
		label: {
			ro: "Anul",
			en: "Year"
		},
		eras: It.map((e) => e.from)
	},
	credits: Et,
	layers: () => [{
		id: "cladiri-timewalk",
		type: "fill",
		source: "buildings",
		"source-layer": "buildings",
		minzoom: 12,
		paint: { "fill-opacity": 0 }
	}],
	legend: () => [
		...It.map((e) => ({
			label: {
				ro: e.ro,
				en: e.en
			},
			color: e.color
		})),
		{
			label: {
				ro: "construită în ultimii 15 ani",
				en: "built in the last 15 years"
			},
			color: "#f2b630"
		},
		{
			label: {
				ro: "an necunoscut (nu e ghicit)",
				en: "year unknown (never guessed)"
			},
			color: "#8d949a"
		}
	],
	rows: Ct,
	listView: (e, t) => ({
		caption: {
			ro: "Clădirile cu an din zona vizibilă, cele mai vechi întâi",
			en: "The buildings with a year in view, oldest first"
		},
		columns: [
			{
				key: "label",
				label: {
					ro: "Clădire",
					en: "Building"
				}
			},
			{
				key: "year",
				label: {
					ro: "An",
					en: "Year"
				},
				format: "year"
			},
			{
				key: "h",
				label: {
					ro: "Înălțime",
					en: "Height"
				},
				format: "m"
			}
		],
		rows: kt(e.filter((e) => e.year !== null).sort((e, t) => Number(e.year) - Number(t.year)).slice(0, 50), t)
	}),
	stats: Tt,
	story: (e, t, n) => {
		let r = e[0].value, i = e[4].value, a = e[5].value;
		return n === "ro" ? `${t.name.ro}: ${r} clădiri în zona vizibilă; ${i}% au anul construcției în date${a ? `, cea mai veche din ${a}` : ""}.` : `${t.name.en}: ${r} buildings in view; ${i}% have a construction year in the data${a ? `, the oldest from ${a}` : ""}.`;
	}
}, Rt = {
	id: "contururi-cartiere",
	engine: "g5-people",
	title: {
		ro: "Contururile cartierelor",
		en: "The districts' outlines"
	},
	question: {
		ro: "Unde începe și unde se termină fiecare cartier, așa cum e cartat?",
		en: "Where does each district begin and end, as mapped?"
	},
	appliesTo: ["oras"],
	requires: ["districts"],
	credits: () => ["osm"],
	limits: {
		ro: "Doar cartierele pe care OpenStreetMap le are ca poligoane; cele cartate doar ca punct nu au contur aici.",
		en: "Only the districts OpenStreetMap maps as polygons; those mapped as a point alone have no outline here."
	},
	layers: (e) => [{
		id: "contururi-cartiere",
		type: "line",
		source: "districts",
		paint: {
			"line-color": e.palette.ink,
			"line-opacity": .45,
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				10,
				.8,
				14,
				1.6
			],
			"line-dasharray": [3, 2]
		}
	}],
	legend: (e) => [{
		label: {
			ro: "contur de cartier (OSM)",
			en: "district outline (OSM)"
		},
		color: e.palette.ink,
		kind: "line"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (!n.layer.id.startsWith("od:contururi-cartiere")) continue;
			let e = String(n.properties.name ?? "");
			e && !t.has(e) && t.set(e, {
				id: e,
				name: e
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Cartierele din zona vizibila",
			en: "Districts in view"
		},
		columns: [{
			key: "name",
			label: {
				ro: "Nume",
				en: "Name"
			}
		}],
		rows: e
	}),
	stats: (e) => [{
		label: {
			ro: "Cartiere in zona vizibila",
			en: "Districts in view"
		},
		value: e.length
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} cartiere in zona vizibila.` : `${t.name.en}: ${e[0].value} districts in view.`
}, T = {
	light: {
		core: "#1f7a3a",
		halo: "#59c27a",
		glow: "#8fdcaa",
		canopy: "#4f9a6c"
	},
	dark: {
		core: "#e9fff0",
		halo: "#2fe08a",
		glow: "#1fbf74",
		canopy: "#7fe3b0"
	}
}, zt = [
	"interpolate",
	["linear"],
	["sqrt", ["get", "point_count"]],
	1,
	9,
	80,
	30
], Bt = [
	"case",
	[
		">=",
		["get", "point_count"],
		1e3
	],
	[
		"concat",
		[
			"/",
			["round", [
				"/",
				["get", "point_count"],
				100
			]],
			10
		],
		"K"
	],
	["to-string", ["get", "point_count"]]
], Vt = (e) => [
	"interpolate",
	["linear"],
	["zoom"],
	14,
	e,
	15,
	0
], Ht = (e) => [
	"interpolate",
	["exponential", 2],
	["zoom"],
	11,
	e * .7,
	14,
	e * 1.2,
	17,
	[
		"*",
		e * 1.8,
		[
			"/",
			[
				"min",
				30,
				[
					"max",
					5,
					[
						"coalesce",
						["get", "h"],
						12
					]
				]
			],
			12
		]
	]
], Ut = [
	"match",
	["get", "src"],
	"nyc",
	.6,
	1
], Wt = (e) => [
	"interpolate",
	["exponential", 2],
	["zoom"],
	11,
	[
		"*",
		Ut,
		e * .9
	],
	14,
	[
		"*",
		Ut,
		e * 1.6
	],
	17,
	[
		"*",
		Ut,
		e * 2.2,
		[
			"/",
			[
				"coalesce",
				["get", "dbh"],
				16.8
			],
			12
		]
	]
];
function Gt(e) {
	if (!e.length) return null;
	let t = [...e].sort((e, t) => e - t);
	return t[t.length >> 1];
}
var Kt = {
	id: "copaci",
	engine: "g3-terrain",
	title: {
		ro: "Copacii",
		en: "Trees"
	},
	question: {
		ro: "Cati copaci are orasul si ce specii?",
		en: "How many trees does the city have, and which kinds?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["trees"],
	subunit: {
		metric: "trees",
		label: {
			ro: "copaci pe km² (numarul)",
			en: "trees per km² (the count)"
		},
		perKm2: !0,
		noun: {
			ro: "copaci",
			en: "trees"
		}
	},
	optional: ["trees-groups", "trees-canopy"],
	credits: (e) => [e.sources.trees?.credit ?? "osm", ...e.sources["trees-canopy"]?.credit ? [e.sources["trees-canopy"].credit] : []],
	layers: (e) => [
		{
			id: "copaci-padure",
			type: "circle",
			source: "trees-canopy",
			"source-layer": "trees",
			filter: ["has", "f"],
			paint: {
				"circle-color": T[e.mode].canopy,
				"circle-radius": Ht(1.6),
				"circle-blur": 1,
				"circle-opacity": e.mode === "dark" ? .35 : .3
			}
		},
		{
			id: "copaci-coroane-glow",
			type: "circle",
			source: "trees-canopy",
			"source-layer": "trees",
			filter: ["!", ["has", "f"]],
			paint: {
				"circle-color": T[e.mode].canopy,
				"circle-radius": Ht(5),
				"circle-blur": 1,
				"circle-opacity": e.mode === "dark" ? .16 : .14
			}
		},
		{
			id: "copaci-coroane",
			type: "circle",
			source: "trees-canopy",
			"source-layer": "trees",
			filter: ["!", ["has", "f"]],
			paint: {
				"circle-color": T[e.mode].canopy,
				"circle-radius": Ht(1.1),
				"circle-blur": .4,
				"circle-opacity": .75
			}
		},
		{
			id: "copaci-glow",
			type: "circle",
			source: "trees",
			"source-layer": "trees",
			paint: {
				"circle-color": T[e.mode].glow,
				"circle-radius": Wt(7),
				"circle-blur": 1,
				"circle-opacity": [
					"*",
					[
						"match",
						["get", "src"],
						"nyc",
						.45,
						1
					],
					e.mode === "dark" ? .22 : .18
				]
			}
		},
		{
			id: "copaci-halo",
			type: "circle",
			source: "trees",
			"source-layer": "trees",
			paint: {
				"circle-color": T[e.mode].halo,
				"circle-radius": Wt(3.2),
				"circle-blur": .85,
				"circle-opacity": .7
			}
		},
		{
			id: "copaci",
			type: "circle",
			source: "trees",
			"source-layer": "trees",
			paint: {
				"circle-color": T[e.mode].core,
				"circle-radius": Wt(1.3),
				"circle-blur": .25,
				"circle-opacity": 1
			}
		},
		{
			id: "copaci-group-glow",
			type: "circle",
			source: "trees-groups",
			"source-layer": "trees",
			maxzoom: 15,
			filter: ["has", "point_count"],
			paint: {
				"circle-color": T[e.mode].halo,
				"circle-radius": [
					"+",
					zt,
					8
				],
				"circle-blur": 1,
				"circle-opacity": Vt(.3)
			}
		},
		{
			id: "copaci-group-ring",
			type: "circle",
			source: "trees-groups",
			"source-layer": "trees",
			maxzoom: 15,
			filter: ["has", "point_count"],
			metadata: { "od:block-labels": !0 },
			paint: {
				"circle-color": e.palette.bg,
				"circle-opacity": Vt(.55),
				"circle-radius": zt,
				"circle-stroke-color": T[e.mode].core,
				"circle-stroke-width": 1.2,
				"circle-stroke-opacity": Vt(1)
			}
		},
		{
			id: "copaci-group-count",
			type: "symbol",
			source: "trees-groups",
			"source-layer": "trees",
			maxzoom: 15,
			filter: ["has", "point_count"],
			layout: {
				"text-field": Bt,
				"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
				"text-size": 11,
				"text-allow-overlap": !0,
				"text-ignore-placement": !0
			},
			paint: {
				"text-color": T[e.mode].core,
				"text-opacity": Vt(1)
			}
		}
	],
	legend: (e, t, n) => {
		let r = n ? n.sources["trees-canopy"] : { forests: void 0 }, i = r?.forests;
		return [{
			label: {
				ro: "un copac cartografiat (marimea = grosimea trunchiului)",
				en: "a mapped tree (size = trunk diameter)"
			},
			color: T[e.mode].halo,
			kind: "point",
			layers: [
				"copaci-glow",
				"copaci-halo",
				"copaci"
			]
		}, ...r ? [{
			label: {
				ro: "o coroană văzută din satelit, model (mărimea = înălțimea)",
				en: "a crown seen from space, a model (size = height)"
			},
			color: T[e.mode].canopy,
			kind: "point",
			layers: ["copaci-coroane-glow", "copaci-coroane"]
		}, {
			label: i ? {
				ro: `padurile din jur (${i.ro}), doar desenate, nenumarate`,
				en: `the forests around (${i.en}), drawn, not counted`
			} : {
				ro: "padurile din jur, doar desenate, nenumarate",
				en: "the forests around, drawn, not counted"
			},
			color: T[e.mode].canopy,
			kind: "point",
			layers: ["copaci-padure"]
		}] : []];
	},
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties;
			n.layer.id === "od:copaci" && (t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				species: e.species ?? null,
				common: e.common ?? null,
				dbh: e.dbh ?? null
			}));
		}
		return [...t.values()];
	},
	listView: (e, t) => {
		let n = /* @__PURE__ */ new Map();
		for (let t of e) {
			let e = t.species ? String(t.species) : "", r = n.get(e) ?? {
				n: 0,
				common: t.common ?? null,
				dbh: []
			};
			r.n += 1, typeof t.dbh == "number" && r.dbh.push(t.dbh), n.set(e, r);
		}
		let r = t === "ro" ? "specie necunoscuta" : "unknown species";
		return {
			caption: {
				ro: "Speciile din zona vizibila",
				en: "Species in view"
			},
			columns: [
				{
					key: "label",
					label: {
						ro: "Specie",
						en: "Species"
					}
				},
				{
					key: "n",
					label: {
						ro: "Copaci",
						en: "Trees"
					},
					format: "number"
				},
				{
					key: "dbh",
					label: {
						ro: "Trunchi (median)",
						en: "Trunk (median)"
					},
					format: "cm"
				}
			],
			rows: [...n.entries()].sort((e, t) => t[1].n - e[1].n).slice(0, 30).map(([e, t]) => ({
				id: e || "unknown",
				label: e ? t.common ? `${t.common} (${e})` : e : r,
				n: t.n,
				dbh: Gt(t.dbh)
			}))
		};
	},
	stats: (e) => {
		let t = new Set(e.map((e) => e.species).filter(Boolean)), n = e.filter((e) => e.species).length, r = Gt(e.map((e) => e.dbh).filter((e) => typeof e == "number"));
		return [
			{
				label: {
					ro: "Copaci in zona vizibila",
					en: "Trees in view"
				},
				value: e.length
			},
			{
				label: {
					ro: "Specii",
					en: "Species"
				},
				value: t.size
			},
			{
				label: {
					ro: "Cu specia cunoscuta",
					en: "With a known species"
				},
				value: e.length ? Math.round(100 * n / e.length) : 0,
				unit: "%"
			},
			{
				label: {
					ro: "Trunchi median",
					en: "Median trunk"
				},
				value: r,
				unit: "cm"
			}
		];
	},
	distribution: (e, t, n) => {
		let r = /* @__PURE__ */ new Map();
		for (let t of e) r.set(t.species ? String(t.common ?? t.species) : "", (r.get(t.species ? String(t.common ?? t.species) : "") ?? 0) + 1);
		let i = [...r.entries()].filter(([e]) => e).sort((e, t) => t[1] - e[1]).slice(0, 5), a = e.length - i.reduce((e, [, t]) => e + t, 0) - (r.get("") ?? 0), o = [
			T[t.mode].core,
			T[t.mode].halo,
			"#7ccf9a",
			"#5aa37a",
			"#3f7d5c"
		];
		return [
			...i.map(([e, t], n) => ({
				label: e,
				value: t,
				color: o[n]
			})),
			...a > 0 ? [{
				label: n === "ro" ? "alte specii" : "other species",
				value: a,
				color: "#2f5a44"
			}] : [],
			...(r.get("") ?? 0) > 0 ? [{
				label: n === "ro" ? "specie necunoscuta" : "unknown species",
				value: r.get("") ?? 0,
				color: t.mode === "dark" ? "#4a5162" : "#c9ccd1"
			}] : []
		];
	},
	story: (e, t, n) => {
		let [r, i, a] = e.map((e) => e.value);
		return n === "ro" ? `${t.name.ro}: ${r} copaci in zona vizibila, ${i} specii; ${a}% au specia cunoscuta.` : `${t.name.en}: ${r} trees in view, ${i} species; ${a}% have a known species.`;
	}
}, E = [
	0,
	1,
	1,
	1,
	2
], qt = {
	light: [
		"#d9c9a8",
		"#e8743b",
		"#7f0000"
	],
	dark: [
		"#4b4a52",
		"#c8693a",
		"#ffd27a"
	]
}, Jt = [
	1.2,
	2.6,
	4.4
], Yt = [
	{
		ro: "prioritate mai mica (scor sub 40,6)",
		en: "lower priority (score under 40.6)"
	},
	{
		ro: "prioritate medie",
		en: "middle priority"
	},
	{
		ro: "clasa de sus (scorul cel mai mare, cu egalitatile)",
		en: "the top class (the highest score, ties included)"
	}
], D = (e) => [
	"match",
	["get", "cls"],
	0,
	e[E[0]],
	1,
	e[E[1]],
	2,
	e[E[2]],
	3,
	e[E[3]],
	4,
	e[E[4]],
	e[0]
], Xt = {
	residential: {
		ro: "strada rezidentiala",
		en: "residential street"
	},
	tertiary: {
		ro: "strada terta",
		en: "tertiary road"
	},
	secondary: {
		ro: "strada secundara",
		en: "secondary road"
	},
	primary: {
		ro: "strada principala",
		en: "primary road"
	},
	pedestrian: {
		ro: "pietonala",
		en: "pedestrian street"
	}
}, O = (e) => typeof e == "number" && Number.isFinite(e) ? e : null;
function Zt(e) {
	if (!e.length) return null;
	let t = [...e].sort((e, t) => e - t);
	return t[t.length >> 1];
}
var Qt = {
	id: "copaci-lipsa",
	engine: "p3-scenario",
	title: {
		ro: "Copacii care lipsesc (explorator)",
		en: "The missing trees (exploratory)"
	},
	question: {
		ro: "Pe ce străzi lipsesc cel mai mult copacii, unde soarele de vară bate cel mai tare?",
		en: "On which streets are trees missing the most, where the summer sun is strongest?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["missing-trees"],
	credits: () => [
		"osm",
		"chm",
		"esa-worldcover",
		"overture"
	],
	certainty: "foreseeable",
	notice: {
		ro: "EXPLORATORIU: o harta de prioritati de cercetat, nu o decizie si nu o lista oficiala. Scorul compara strazile orasului intre ele (clasa de sus pe cuantile, nu un prag fix; cu egalitatile, clasa de sus are 43% din lungimea strazilor, nu 10%) si combina coronamentul vazut din satelit (2018-2020, imagini aproape toate de iarna, fara frunze: coroanele par mai mici decat vara), copacii cartografiati si soarele de vara pe la amiaza lasat de cladiri. O strada cu scor mic poate avea totusi nevoie de copaci; spatiul de sub strada (retele, parcari) nu e cunoscut.",
		en: "EXPLORATORY: a map of priorities to look into, not a decision and not an official list. The score ranks the city's streets against each other (the top class by quantile, not a fixed threshold; with the ties, the top class holds 43% of the street length, not 10%) and combines the canopy seen from space (2018-2020, imagery almost all from winter, leaves off: the crowns look smaller than in summer), the mapped trees and the summer midday sun the buildings leave. A street with a low score may still need trees; the space under the street (utilities, parking) is not known."
	},
	simulation: {
		ro: [
			"Nu include: umbra copacilor (soarele e doar ce lasă clădirile, ca umbra lor să nu se numere de două ori), copertinele, mobilierul stradal, spațiul de plantare de sub stradă, proprietarul trotuarului, vârsta și specia copacilor.",
			"Estimează: ponderea coronamentului în 15 m de o parte și de alta a străzii (înălțime de cel puțin 5 m, fără acoperișuri), copacii cartografiați la 100 m, ponderea străzii în soare direct pe 15 iulie între 11:00 și 16:00 (test de umbră pe clădirile cu înălțimea lor, 9 m când e necunoscută) și un scor ca medie geometrică a rangurilor; ponderile sunt o alegere de proiectare.",
			"Nu e o listă oficială și nu spune unde se poate planta: e un loc de unde să începi verificarea pe teren."
		],
		en: [
			"Left out: the trees' own shade (the sun is only what the buildings leave, so their shade never counts twice), awnings, street furniture, the planting space under the street, who owns the sidewalk, the age and the species of the trees.",
			"Estimated: the share of the 15 m on each side of the street under canopy of at least 5 m (roofs left out), the mapped trees per 100 m, the share of the street in direct sun on 15 July between 11:00 and 16:00 (a shadow test on the buildings with their heights, 9 m when unknown) and a score as the geometric mean of ranks; the weights are a design choice.",
			"Not an official list, and it does not say where one can plant: it is where to start checking on the ground."
		]
	},
	limits: {
		ro: "Coronamentul e un model al imaginilor Maxar din 2018-2020 (Meta și WRI, 1 m): copacii tăiați sau plantați după aceea lipsesc. Copacii din OSM sunt cei cartografiați de oameni, deci incompleți (un zero poate fi un copac necartografiat; de aceea cantitatea de coronament contează de trei ori mai mult). Înălțimile clădirilor vin în cascadă: înălțimea sau etajele din OSM, altfel Urban Atlas Building Block Height 2021, altfel 3D-GloBFP (încă nelegat), altfel 9 m; în Cluj-Napoca cam 28% din clădiri sunt luate de 9 m. Doar străzile cu nume din cinci clase (rezidențiale, terțe, secundare, principale, pietonale).",
		en: "The canopy is a model of the Maxar imagery of 2018-2020 (Meta and WRI, 1 m): trees cut or planted since are missing. The OSM trees are the ones people mapped, so incomplete (a zero may be an unmapped tree; that is why the canopy counts three times as much). Building heights come in a cascade: the OSM height or levels, else Urban Atlas Building Block Height 2021, else 3D-GloBFP (not linked yet), else 9 m; in Cluj-Napoca about 28% of the buildings are taken as 9 m. Only named streets of five classes (residential, tertiary, secondary, primary, pedestrian)."
	},
	layers: (e) => {
		let t = qt[e.mode];
		return [{
			id: "copaci-lipsa-casing",
			type: "line",
			source: "missing-trees",
			"source-layer": "segments",
			minzoom: 11,
			layout: {
				"line-cap": "round",
				"line-join": "round",
				"line-sort-key": ["get", "cls"]
			},
			paint: {
				"line-color": e.palette.bg,
				"line-opacity": .55,
				"line-width": [
					"interpolate",
					["linear"],
					["zoom"],
					11,
					1.2,
					16,
					[
						"+",
						3,
						D(Jt)
					]
				]
			}
		}, {
			id: "copaci-lipsa",
			type: "line",
			source: "missing-trees",
			"source-layer": "segments",
			minzoom: 11,
			layout: {
				"line-cap": "round",
				"line-join": "round",
				"line-sort-key": ["get", "cls"]
			},
			paint: {
				"line-color": D(t),
				"line-opacity": [
					"match",
					["get", "cls"],
					0,
					.7,
					1
				],
				"line-width": [
					"interpolate",
					["linear"],
					["zoom"],
					11,
					[
						"*",
						.6,
						D(Jt)
					],
					16,
					[
						"+",
						1,
						D(Jt)
					]
				]
			}
		}];
	},
	legend: (e) => qt[e.mode].map((e, t) => ({
		label: Yt[t],
		color: e,
		kind: "line",
		layers: ["copaci-lipsa"]
	})),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:copaci-lipsa") continue;
			let e = n.properties, r = String(e.id);
			t.has(r) || t.set(r, {
				id: r,
				name: e.name ?? null,
				hw: e.hw ?? null,
				len: e.len ?? null,
				canopy: e.canopy ?? null,
				trees: e.trees ?? null,
				sun: e.sun ?? null,
				score: e.score ?? null,
				cls: e.cls ?? null,
				pr: e.pr ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Segmentele de stradă din zona vizibilă, de la scorul cel mai mare (explorator; scor 0-100 față de străzile orașului)",
			en: "Street segments in view, highest score first (exploratory; score 0-100 against the city's streets)"
		},
		columns: [
			{
				key: "label",
				label: {
					ro: "Strada",
					en: "Street"
				}
			},
			{
				key: "kind",
				label: {
					ro: "Clasa",
					en: "Class"
				}
			},
			{
				key: "score",
				label: {
					ro: "Scor",
					en: "Score"
				},
				format: "number"
			},
			{
				key: "canopy",
				label: {
					ro: "Coronament (%)",
					en: "Canopy (%)"
				},
				format: "number"
			},
			{
				key: "trees",
				label: {
					ro: "Copaci carto. / 100 m",
					en: "Mapped trees / 100 m"
				},
				format: "number"
			},
			{
				key: "sun",
				label: {
					ro: "Soare direct (%)",
					en: "Direct sun (%)"
				},
				format: "number"
			},
			{
				key: "len",
				label: {
					ro: "Lungime",
					en: "Length"
				},
				format: "m"
			}
		],
		rows: [...e].sort((e, t) => (O(t.score) ?? -1) - (O(e.score) ?? -1)).slice(0, 40).map((e) => ({
			id: e.id,
			label: e.name ? String(e.name) : t === "ro" ? "fara nume" : "unnamed",
			kind: Xt[String(e.hw)]?.[t] ?? String(e.hw ?? ""),
			score: O(e.score),
			canopy: O(e.canopy),
			trees: O(e.trees),
			sun: O(e.sun),
			len: O(e.len)
		}))
	}),
	fullList: {
		file: "missing-trees-list.json",
		caption: {
			ro: "Toate străzile cu nume, de la scorul cel mai mare (explorator)",
			en: "Every named street, highest score first (exploratory)"
		},
		columns: [
			{
				key: "name",
				label: {
					ro: "Strada",
					en: "Street"
				}
			},
			{
				key: "score",
				label: {
					ro: "Scor mediu (0-100)",
					en: "Mean score (0-100)"
				},
				format: "number"
			},
			{
				key: "worst",
				label: {
					ro: "Cel mai mare segment",
					en: "Highest segment"
				},
				format: "number"
			},
			{
				key: "canopy",
				label: {
					ro: "Coronament (%)",
					en: "Canopy (%)"
				},
				format: "number"
			},
			{
				key: "trees",
				label: {
					ro: "Copaci carto. / 100 m",
					en: "Mapped trees / 100 m"
				},
				format: "number"
			},
			{
				key: "sun",
				label: {
					ro: "Soare direct (%)",
					en: "Direct sun (%)"
				},
				format: "number"
			},
			{
				key: "km",
				label: {
					ro: "Lungime (km)",
					en: "Length (km)"
				},
				format: "number"
			}
		],
		row: (e) => ({ ...e })
	},
	stats: (e) => {
		let t = e.filter((e) => e.cls === 4), n = (e) => Math.round(e.reduce((e, t) => e + (O(t.len) ?? 0), 0) / 100) / 10;
		return [
			{
				label: {
					ro: "Segmente in zona vizibila",
					en: "Segments in view"
				},
				value: e.length
			},
			{
				label: {
					ro: "Lungime",
					en: "Length"
				},
				value: n(e),
				unit: "km"
			},
			{
				label: {
					ro: "In clasa de sus (scorul cel mai mare, cu egalitatile)",
					en: "In the top class (the highest score, ties included)"
				},
				value: n(t),
				unit: "km"
			},
			{
				label: {
					ro: "Coronament median",
					en: "Median canopy"
				},
				value: Zt(e.map((e) => O(e.canopy)).filter((e) => e !== null)),
				unit: "%"
			},
			{
				label: {
					ro: "Soare direct median",
					en: "Median direct sun"
				},
				value: Zt(e.map((e) => O(e.sun)).filter((e) => e !== null)),
				unit: "%"
			}
		];
	},
	distribution: (e, t, n) => {
		let r = [
			0,
			0,
			0
		];
		for (let t of e) typeof t.cls == "number" && t.cls >= 0 && t.cls <= 4 && (r[E[t.cls]] += O(t.len) ?? 0);
		return r.map((e, r) => ({
			label: Yt[r][n],
			value: e,
			color: qt[t.mode][r]
		})).filter((e) => e.value > 0);
	},
	story: (e, t, n) => {
		let [r, i, a, o, s] = e.map((e) => e.value);
		return n === "ro" ? `${t.name.ro}, explorator: ${r} segmente de stradă (${i} km) în zona vizibilă, dintre care ${a} km în clasa de sus a orașului după lipsa de copaci și soarele de vară; coronament median ${o}%, soare direct ${s}%. Un loc de verificat pe teren, nu o decizie.` : `${t.name.en}, exploratory: ${r} street segments (${i} km) in view, ${a} km of them in the city's top class for missing trees and summer sun; median canopy ${o}%, direct sun ${s}%. A place to check on the ground, not a decision.`;
	}
}, $t = "#7f0000", en = {
	light: "#6e665a",
	dark: "#8a8794"
}, tn = {
	...Qt,
	id: "copaci-lipsa-umbra",
	title: {
		ro: "Străzi fără umbră de copac la amiază (estimat)",
		en: "Streets with no tree shade at noon (estimated)"
	},
	layers: (e) => [{
		id: "copaci-lipsa-umbra",
		type: "line",
		source: "missing-trees",
		"source-layer": "segments",
		minzoom: 11,
		layout: {
			"line-cap": "round",
			"line-join": "round",
			"line-sort-key": ["get", "low"]
		},
		paint: {
			"line-color": [
				"match",
				["get", "low"],
				1,
				$t,
				en[e.mode]
			],
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				11,
				[
					"match",
					["get", "low"],
					1,
					1.6,
					.6
				],
				16,
				[
					"match",
					["get", "low"],
					1,
					5,
					1.5
				]
			],
			"line-opacity": [
				"match",
				["get", "low"],
				1,
				1,
				.7
			]
		}
	}],
	legend: (e) => [{
		label: {
			ro: "fără umbră de copac la amiază",
			en: "no tree shade at noon"
		},
		color: $t,
		kind: "line",
		layers: ["copaci-lipsa-umbra"]
	}, {
		label: {
			ro: "cu ceva umbră de copac",
			en: "some tree shade"
		},
		color: en[e.mode],
		kind: "line",
		layers: ["copaci-lipsa-umbra"]
	}]
}, nn = [
	"all",
	[
		">=",
		["get", "curvy"],
		1
	],
	[
		"==",
		["get", "surface_class"],
		"paved"
	],
	[
		"in",
		["get", "highway"],
		["literal", [
			"primary",
			"secondary",
			"tertiary"
		]]
	]
], rn = {
	id: "drumuri-moto",
	engine: "g5-people",
	title: {
		ro: "Drumurile de condus",
		en: "The roads to ride"
	},
	question: {
		ro: "Pe ce drumuri ajungi la trasee, și care sunt cele mai curbate?",
		en: "Which roads reach the trails, and which are the curviest?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["moto-roads"],
	credits: () => ["osm"],
	limits: {
		ro: "Drumurile și suprafața lor din OpenStreetMap; unde suprafața nu e etichetată, e necunoscută, nu asfalt. Curbura e o euristică după metoda publică roadcurvature.com (Adam Franco).",
		en: "Roads and their surface from OpenStreetMap; where the surface is not tagged it is unknown, not asphalt. The curvature is a heuristic after roadcurvature.com's public method (Adam Franco)."
	},
	layers: (e) => {
		let t = e.fx?.highlightRoad ?? "", n = [
			"all",
			[
				"in",
				["get", "highway"],
				["literal", [
					"primary",
					"secondary",
					"tertiary",
					"trunk",
					"motorway"
				]]
			],
			["!", [
				"in",
				"DC",
				[
					"coalesce",
					["get", "ref"],
					""
				]
			]]
		];
		return [
			{
				id: "drumuri-moto-halo",
				type: "line",
				source: "moto-roads",
				minzoom: 11,
				filter: nn,
				paint: {
					"line-color": "#c08a3e",
					"line-width": 5,
					"line-blur": 1,
					"line-opacity": .22
				}
			},
			{
				id: "drumuri-moto-casing",
				type: "line",
				source: "moto-roads",
				minzoom: 11,
				filter: n,
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": "#fbf6ea",
					"line-width": 3.7,
					"line-opacity": .85
				}
			},
			{
				id: "drumuri-moto",
				type: "line",
				source: "moto-roads",
				minzoom: 11,
				filter: [
					"all",
					n,
					[
						"==",
						["get", "surface_class"],
						"paved"
					]
				],
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": "#4a3f35",
					"line-width": 2.2,
					"line-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						11,
						0,
						11.3,
						.85
					]
				}
			},
			{
				id: "drumuri-moto-neasfaltat",
				type: "line",
				source: "moto-roads",
				minzoom: 11,
				filter: [
					"all",
					n,
					[
						"==",
						["get", "surface_class"],
						"unpaved"
					]
				],
				paint: {
					"line-color": "#4a3f35",
					"line-width": 1.8,
					"line-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						11,
						0,
						11.3,
						.85
					],
					"line-dasharray": [3, 1.5]
				}
			},
			{
				id: "drumuri-moto-necunoscut",
				type: "line",
				source: "moto-roads",
				minzoom: 11,
				filter: [
					"all",
					n,
					[
						"==",
						["get", "surface_class"],
						"unknown"
					]
				],
				paint: {
					"line-color": "#4a3f35",
					"line-width": 2.2,
					"line-opacity": .55
				}
			},
			...t ? [{
				id: "drumuri-moto-subiect-halo",
				type: "line",
				source: "moto-roads",
				minzoom: 11,
				filter: [
					"==",
					["get", "ref"],
					t
				],
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": "#fbf6ea",
					"line-width": 8
				}
			}, {
				id: "drumuri-moto-subiect",
				type: "line",
				source: "moto-roads",
				minzoom: 11,
				filter: [
					"==",
					["get", "ref"],
					t
				],
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": "#00b8d9",
					"line-width": 4.5
				}
			}] : []
		];
	},
	legend: () => [
		{
			label: {
				ro: "drum asfaltat (OSM)",
				en: "paved road (OSM)"
			},
			color: "#2b2f33",
			kind: "line"
		},
		{
			label: {
				ro: "drum neasfaltat",
				en: "unpaved road"
			},
			color: "#2b2f33",
			kind: "dashed"
		},
		{
			label: {
				ro: "suprafață necunoscută",
				en: "surface unknown"
			},
			color: "#6b7682",
			kind: "dashed"
		}
	],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Drumurile de condus",
			en: "The roads to ride"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: drumurile de condus.` : `${t.name.en}: the roads to ride.`
}, an = "#fbf6ea", on = {
	id: "etichete-tur",
	engine: "g1-data",
	title: {
		ro: "Reperele de pe hartă",
		en: "The map's landmarks"
	},
	question: {
		ro: "Unde suntem?",
		en: "Where are we?"
	},
	helper: !0,
	appliesTo: ["oras", "zona"],
	requires: ["tour-labels"],
	credits: () => ["osm"],
	layers: (e) => {
		let t = [
			"in",
			["get", "name"],
			["literal", e.fx?.labels ?? []]
		];
		return [
			{
				id: "etichete-tur-rau",
				type: "symbol",
				source: "tour-labels",
				filter: [
					"all",
					t,
					[
						"==",
						["get", "kind"],
						"river"
					]
				],
				layout: {
					"symbol-placement": "line",
					"symbol-spacing": 600,
					"text-field": ["get", "name"],
					"text-font": ["Cormorant SemiBold Italic"],
					"text-size": 18,
					"text-letter-spacing": .08,
					"text-max-angle": 25,
					"text-allow-overlap": !1,
					"text-padding": 6,
					"symbol-sort-key": 3
				},
				paint: {
					"text-color": e.fx?.riverInk ?? "#2f6f9f",
					"text-halo-color": an,
					"text-halo-width": 1.6
				}
			},
			{
				id: "etichete-tur-varf",
				type: "symbol",
				source: "tour-labels",
				filter: [
					"all",
					t,
					[
						"==",
						["get", "kind"],
						"peak"
					]
				],
				layout: {
					"text-field": [
						"concat",
						"▲ ",
						["get", "name"],
						" ",
						["to-string", ["round", [
							"to-number",
							["get", "ele"],
							0
						]]],
						" m"
					],
					"text-font": ["Inter Regular"],
					"text-size": [
						"step",
						[
							"to-number",
							["get", "ele"],
							0
						],
						11,
						900,
						12.5,
						1300,
						14
					],
					"text-allow-overlap": !1,
					"text-padding": 6,
					"symbol-sort-key": 4
				},
				paint: {
					"text-color": "#7a4e2d",
					"text-halo-color": an,
					"text-halo-width": 1.8
				}
			},
			{
				id: "etichete-tur-sat",
				type: "symbol",
				source: "tour-labels",
				filter: [
					"all",
					t,
					[
						"in",
						["get", "kind"],
						["literal", [
							"village",
							"town",
							"city"
						]]
					]
				],
				layout: {
					"text-field": ["get", "name"],
					"text-font": [
						"match",
						["get", "kind"],
						"city",
						["literal", ["Cormorant SC SemiBold"]],
						["literal", ["Inter Regular"]]
					],
					"text-size": [
						"match",
						["get", "kind"],
						"city",
						32,
						"town",
						22,
						19
					],
					"text-letter-spacing": [
						"match",
						["get", "kind"],
						"city",
						.12,
						.02
					],
					"text-allow-overlap": !1,
					"text-padding": 6,
					"symbol-sort-key": 2
				},
				paint: {
					"text-color": "#2b2420",
					"text-halo-color": an,
					"text-halo-width": 2
				}
			}
		];
	},
	legend: () => [],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Repere",
			en: "Landmarks"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: reperele.` : `${t.name.en}: the landmarks.`
}, sn = [
	{
		id: "holocene",
		color: "#fef2e0",
		ro: "Holocen (aluviuni de azi)",
		en: "Holocene (today's alluvium)"
	},
	{
		id: "quaternary",
		color: "#f9f97f",
		ro: "Cuaternar (terase, depozite fluviatile)",
		en: "Quaternary (terraces, river deposits)"
	},
	{
		id: "pliocene",
		color: "#ffff99",
		ro: "Pliocen",
		en: "Pliocene"
	},
	{
		id: "miocene",
		color: "#ffff00",
		ro: "Miocen (inclusiv Sarmatian)",
		en: "Miocene (Sarmatian included)"
	},
	{
		id: "oligocene",
		color: "#fec07a",
		ro: "Oligocen",
		en: "Oligocene"
	},
	{
		id: "eocene",
		color: "#fdb46c",
		ro: "Eocen",
		en: "Eocene"
	},
	{
		id: "paleocene",
		color: "#fda75f",
		ro: "Paleocen",
		en: "Paleocene"
	},
	{
		id: "cretaceous-upper",
		color: "#a6d84a",
		ro: "Cretacic superior",
		en: "Upper Cretaceous"
	},
	{
		id: "cretaceous",
		color: "#7fc64e",
		ro: "Cretacic",
		en: "Cretaceous"
	},
	{
		id: "jurassic",
		color: "#34b2c9",
		ro: "Jurasic",
		en: "Jurassic"
	},
	{
		id: "triassic",
		color: "#812b92",
		ro: "Triasic",
		en: "Triassic"
	},
	{
		id: "precambrian",
		color: "#f74370",
		ro: "Precambrian (sisturi cristaline)",
		en: "Precambrian (crystalline schists)"
	},
	{
		id: "igneous",
		color: "#c1272d",
		ro: "Roci magmatice (andezite)",
		en: "Igneous rocks (andesites)"
	},
	{
		id: "salt",
		color: "#9ed7e7",
		ro: "Sare la zi",
		en: "Salt at the surface"
	}
], cn = Object.fromEntries(sn.map((e) => [e.id, e])), ln = {
	id: "geologie",
	engine: "g3-terrain",
	title: {
		ro: "Geologia, ce e sub oras",
		en: "Geology, what lies under the city"
	},
	question: {
		ro: "Pe ce roci stă orașul și cât de vechi sunt?",
		en: "What rocks does the city stand on, and how old are they?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["geology"],
	credits: (e) => [e.sources.geology?.credit ?? "igr-geology"],
	terrain: 1.3,
	limits: {
		ro: "Harta e la 1:1.000.000 (1978): o schiță, limitele unităților au sute de metri incertitudine. Pentru o parcelă sau o fundație contează harta 1:50.000 și forajele, nu aceasta.",
		en: "The map is at 1:1,000,000 (1978): a sketch, the units' limits are uncertain by hundreds of meters. For a plot or a foundation the 1:50,000 map and boreholes count, not this one."
	},
	layers: () => [
		{
			id: "geologie",
			type: "fill",
			source: "geology",
			"source-layer": "geology",
			paint: {
				"fill-color": ["get", "color"],
				"fill-opacity": .62
			}
		},
		{
			id: "geologie-limite",
			type: "line",
			source: "geology",
			"source-layer": "geology",
			paint: {
				"line-color": "#5c4a3a",
				"line-width": .6,
				"line-opacity": .6
			}
		},
		{
			id: "geologie-simbol",
			type: "symbol",
			source: "geology",
			"source-layer": "geology",
			minzoom: 11,
			layout: {
				"text-field": ["get", "label"],
				"text-font": ["Noto Sans Italic"],
				"text-size": 12,
				"symbol-placement": "point"
			},
			paint: {
				"text-color": "#3a2a1e",
				"text-halo-color": "#ffffff",
				"text-halo-width": 1.2
			}
		}
	],
	legend: () => sn.map((e) => ({
		label: {
			ro: e.ro,
			en: e.en
		},
		color: e.color,
		kind: "fill"
	})),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:geologie") continue;
			let e = n.properties;
			t.has(e.unit) || t.set(e.unit, {
				id: e.unit,
				unit: e.unit,
				label: e.label ?? "",
				period: e.period,
				note: e.note ?? ""
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Unitatile geologice din zona vizibila",
			en: "Geological units in view"
		},
		columns: [
			{
				key: "unit",
				label: {
					ro: "Unitatea",
					en: "Unit"
				}
			},
			{
				key: "label",
				label: {
					ro: "Simbol",
					en: "Symbol"
				}
			},
			{
				key: "age",
				label: {
					ro: "Varsta",
					en: "Age"
				}
			}
		],
		rows: e.map((e) => ({
			id: String(e.id),
			unit: e.unit,
			label: e.label,
			age: cn[String(e.period)]?.[t] ?? "-"
		}))
	}),
	stats: (e) => [{
		label: {
			ro: "Unitati geologice in zona",
			en: "Geological units in view"
		},
		value: e.length
	}, {
		label: {
			ro: "Varste diferite",
			en: "Different ages"
		},
		value: new Set(e.map((e) => e.period)).size
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} unitati geologice in zona vizibila, de ${e[1].value} varste.` : `${t.name.en}: ${e[0].value} geological units in view, of ${e[1].value} ages.`
}, un = 8, k = {
	dark: ["#1d2b45", "#7fd6ff"],
	light: ["#dbe9f4", "#0b4f7a"]
}, dn = (e) => [
	"interpolate",
	["linear"],
	[
		"coalesce",
		["get", "k"],
		0
	],
	0,
	k[e][0],
	un,
	k[e][1]
], fn = {
	id: "goluri",
	engine: "g5-people",
	title: {
		ro: "Serviciile la 10 minute pe jos",
		en: "Services within a 10-minute walk"
	},
	question: {
		ro: "Câte tipuri de servicii au oamenii la 10 minute de mers, și unde sunt golurile?",
		en: "How many kinds of service do people have within a 10-minute walk, and where are the gaps?"
	},
	appliesTo: ["oras"],
	requires: ["reach"],
	credits: () => ["osm", "ghsl-pop"],
	certainty: "likely",
	simulation: {
		ro: [
			"Nu include pantele, programul de funcționare și trecerile reale de pietoni.",
			"Serviciile sunt locurile cartate în OpenStreetMap (mai complet în centru decât la periferie), locuitorii sunt estimați pe celule de 100 m (GHSL 2025), mersul la 4,5 km/h pe rețeaua OSM.",
			"O estimare, nu o harta oficiala de accesibilitate."
		],
		en: [
			"It leaves out slopes, opening hours and the real crossings.",
			"The services are the places mapped in OpenStreetMap (more complete in the center than at the edges), the residents are estimated on 100 m cells (GHSL 2025), walking at 4.5 km/h on the OSM network.",
			"An estimate, not an official accessibility map."
		]
	},
	limits: {
		ro: "Un tip \"ajuns\" înseamnă cel puțin un loc cartat de acel tip la 10 minute, nu că e deschis, bun sau destul. Piețele sunt puține și rar aproape, de aceea 8 din 8 e mai rar decât 7 din 8.",
		en: "A kind \"reached\" means at least one mapped place of that kind within 10 minutes, not that it is open, good or enough. Markets are few and seldom near, which is why 8 of 8 is rarer than 7 of 8."
	},
	layers: (e) => [{
		id: "goluri",
		type: "fill",
		source: "reach",
		filter: [
			">",
			["get", "pop"],
			0
		],
		paint: {
			"fill-color": dn(e.mode),
			"fill-opacity": [
				"interpolate",
				["linear"],
				["get", "pop"],
				0,
				0,
				40,
				.2,
				400,
				.55,
				2e3,
				.85
			],
			"fill-outline-color": "rgba(0,0,0,0)"
		}
	}],
	legend: (e) => [
		{
			label: {
				ro: "0 tipuri la 10 minute (un gol)",
				en: "0 kinds within 10 minutes (a gap)"
			},
			color: k[e.mode][0],
			kind: "fill"
		},
		{
			label: {
				ro: "toate cele 8 tipuri la 10 minute",
				en: "all 8 kinds within 10 minutes"
			},
			color: k[e.mode][1],
			kind: "fill"
		},
		{
			label: {
				ro: "mai transparent = mai putini locuitori (estimat)",
				en: "more transparent = fewer residents (estimated)"
			},
			color: k[e.mode][1],
			kind: "fill"
		}
	],
	gradient: (e) => ({
		colors: k[e.mode],
		ticks: [
			"0",
			"4",
			"8 / 8"
		]
	}),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties, r = String(e.id);
			t.has(r) || t.set(r, {
				id: r,
				k: e.k === null ? null : Number(e.k),
				pop: Number(e.pop ?? 0)
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Celulele din zona vizibilă: tipuri de servicii la 10 minute și locuitori (estimat)",
			en: "Cells in view: kinds of service within 10 minutes and residents (estimated)"
		},
		columns: [
			{
				key: "id",
				label: {
					ro: "Celula H3",
					en: "H3 cell"
				}
			},
			{
				key: "k",
				label: {
					ro: "Tipuri (din 8)",
					en: "Kinds (of 8)"
				},
				format: "number"
			},
			{
				key: "pop",
				label: {
					ro: "Locuitori",
					en: "Residents"
				},
				format: "number"
			}
		],
		rows: [...e].sort((e, t) => Number(e.k ?? 0) - Number(t.k ?? 0) || Number(t.pop) - Number(e.pop))
	}),
	stats: (e) => {
		let t = e.reduce((e, t) => e + Number(t.pop || 0), 0), n = t ? Math.round(e.reduce((e, t) => e + Number(t.pop || 0) * Number(t.k ?? 0), 0) / t * 10) / 10 : null, r = e.filter((e) => Number(e.k ?? 0) <= 2).reduce((e, t) => e + Number(t.pop || 0), 0);
		return [
			{
				label: {
					ro: "Locuitori in zona vizibila (estimat)",
					en: "Residents in view (estimated)"
				},
				value: Math.round(t)
			},
			{
				label: {
					ro: "Tipuri la 10 minute, in medie",
					en: "Kinds within 10 minutes, on average"
				},
				value: n
			},
			{
				label: {
					ro: "Locuitori cu cel mult 2 tipuri",
					en: "Residents with 2 kinds at most"
				},
				value: Math.round(r)
			}
		];
	},
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: in zona vizibila, ${e[0].value} de locuitori (estimat) au in medie ${e[1].value} din 8 tipuri de servicii la 10 minute pe jos.` : `${t.name.en}: in view, ${e[0].value} residents (estimated) have on average ${e[1].value} of 8 kinds of service within a 10-minute walk.`
}, pn = [
	"1",
	"2",
	"3",
	"5",
	"8"
], A = (e) => Number(e && pn.includes(e) ? e : "2"), mn = {
	id: "inundatie",
	engine: "p3-scenario",
	certainty: "hypothetical",
	title: {
		ro: "Daca apa ar urca",
		en: "If the water rose"
	},
	question: {
		ro: "Până unde ar ajunge râul dacă ar crește cu câțiva metri, și câte clădiri ar atinge?",
		en: "How far would the river reach if it rose a few meters, and how many buildings would it touch?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["flood"],
	credits: (e) => [e.sources.flood?.credit ?? "copernicus-dem", "osm"],
	variants: pn.map((e) => ({
		id: e,
		label: {
			ro: `+${e} m`,
			en: `+${e} m`
		}
	})),
	limits: {
		ro: "Ilustrativ, NU hartă de risc: apa urcă la fel peste tot, fără debit, diguri sau canalizare, pe un model de suprafață de 30 m (clădirile și copacii contează ca teren, deci în centrele dense apa e subestimată). Pentru risc: hărțile oficiale de hazard (ANAR, Directiva Inundații; FEMA la New York).",
		en: "Illustrative, NOT a risk map: the water rises evenly, without flow, levees or sewers, on a 30 m surface model (buildings and trees count as ground, so in dense centers the water is underestimated). For risk: the official hazard maps (ANAR, the Floods Directive; FEMA in New York)."
	},
	simulation: {
		ro: [
			"Lasă deoparte debitul, digurile, canalizarea și timpul: apa e un nivel, nu o viitură.",
			"Estimează înălțimea față de cel mai apropiat râu din altitudinile Copernicus de 30 m.",
			"Nu e o hartă oficială și nu a fost comparată cu o inundație reală: referința sunt hărțile oficiale (ANAR în România, FEMA la New York)."
		],
		en: [
			"It leaves out flow, levees, sewers and time: the water is a level, not a flood wave.",
			"It estimates the height above the nearest river from Copernicus 30 m heights.",
			"It is not an official map and has not been checked against a real flood: the official maps are the reference (ANAR in Romania, FEMA in New York)."
		]
	},
	layers: (e, t) => [{
		id: "inundatie",
		type: "fill",
		source: "flood",
		"source-layer": "flood",
		filter: [
			"==",
			["get", "level"],
			A(t)
		],
		paint: {
			"fill-color": e.mode === "dark" ? "#4fa8e0" : "#2b7bbd",
			"fill-opacity": .5
		}
	}, {
		id: "inundatie-margine",
		type: "line",
		source: "flood",
		"source-layer": "flood",
		filter: [
			"==",
			["get", "level"],
			A(t)
		],
		paint: {
			"line-color": e.mode === "dark" ? "#bfe9fa" : "#14507f",
			"line-width": 1,
			"line-opacity": .8
		}
	}],
	legend: (e, t) => [{
		label: {
			ro: `apa la +${A(t)} m (ilustrativ)`,
			en: `water at +${A(t)} m (illustrative)`
		},
		color: e.mode === "dark" ? "#4fa8e0" : "#2b7bbd",
		kind: "fill"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:inundatie") continue;
			let e = n.properties;
			t.set(String(e.level), {
				id: String(e.level),
				level: e.level,
				km2: e.km2,
				buildings: e.buildings
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Apa la nivelul ales, in tot locul (ilustrativ)",
			en: "The water at the chosen level, over the whole place (illustrative)"
		},
		columns: [
			{
				key: "rise",
				label: {
					ro: "Cresterea",
					en: "Rise"
				}
			},
			{
				key: "km2",
				label: {
					ro: "Suprafata acoperita (km2)",
					en: "Area covered (km2)"
				}
			},
			{
				key: "buildings",
				label: {
					ro: "Cladiri atinse",
					en: "Buildings reached"
				},
				format: "number"
			}
		],
		rows: e.map((e) => ({
			id: e.id,
			rise: `+${e.level} m`,
			km2: e.km2,
			buildings: e.buildings
		}))
	}),
	stats: (e, t) => {
		let n = e.find((e) => Number(e.level) === A(t)) ?? e[0];
		return [
			{
				label: {
					ro: "Cresterea apei",
					en: "Water rise"
				},
				value: A(t),
				unit: "m"
			},
			{
				label: {
					ro: "Cladiri atinse (tot locul)",
					en: "Buildings reached (whole place)"
				},
				value: n ? Number(n.buildings) : null
			},
			{
				label: {
					ro: "Suprafata acoperita (tot locul)",
					en: "Area covered (whole place)"
				},
				value: n ? Number(n.km2) : null,
				unit: "km2"
			}
		];
	},
	story: (e, t, n) => e[1].value === null ? "" : n === "ro" ? `${t.name.ro}, ilustrativ: dacă râul ar urca ${e[0].value} m, apa ar acoperi ${e[2].value} km2 și ar atinge ${e[1].value} clădiri. Nu e o hartă de risc.` : `${t.name.en}, illustrative: if the river rose ${e[0].value} m, the water would cover ${e[2].value} km2 and reach ${e[1].value} buildings. Not a risk map.`
}, hn = [
	1e3,
	100,
	10
], gn = {
	10: {
		ro: "1 la 10 ani",
		en: "1 in 10 years"
	},
	100: {
		ro: "1 la 100 de ani",
		en: "1 in 100 years"
	},
	1e3: {
		ro: "1 la 1000 de ani",
		en: "1 in 1000 years"
	}
}, _n = {
	10: "0.1",
	100: "0.01",
	1e3: "0.001"
}, vn = {
	light: {
		10: "#08306b",
		100: "#2171b5",
		1e3: "#9ecae1"
	},
	dark: {
		10: "#deebf7",
		100: "#6baed6",
		1e3: "#2b5f8f"
	}
}, yn = {
	light: "#08306b",
	dark: "#deebf7"
}, bn = [
	{
		ro: "sub 0,5 m",
		en: "under 0.5 m"
	},
	{
		ro: "0,5 - 1 m",
		en: "0.5 to 1 m"
	},
	{
		ro: "1 - 2 m",
		en: "1 to 2 m"
	},
	{
		ro: "peste 2 m",
		en: "over 2 m"
	},
	{
		ro: "adancime nedata",
		en: "depth not given"
	}
], xn = "https://harticiclul2.inundatii.ro/", Sn = (e) => ({
	ro: `harta oficiala de hazard, scenariul unei inundatii cu probabilitatea ${_n[e]} pe an, nu o prognoza`,
	en: `official hazard map, scenario of a flood with probability ${_n[e]} per year, not a prediction`
}), Cn = (e) => typeof e == "number" ? e : null, wn = {
	id: "inundatii-oficiale",
	engine: "g3-terrain",
	certainty: "foreseeable",
	title: {
		ro: "Unde ajunge apa, pe harta oficiala",
		en: "Where the water reaches, on the official map"
	},
	question: {
		ro: "Unde ajunge apa Someșului într-o inundație de 1 la 10, 1 la 100 sau 1 la 1000 de ani, după hărțile oficiale?",
		en: "Where does the Somes reach in a flood of 1 in 10, 1 in 100 or 1 in 1000 years, on the official maps?"
	},
	appliesTo: ["oras"],
	requires: ["flood-anar"],
	credits: () => [
		"anar-hazard",
		"anar-depth",
		"osm"
	],
	notice: {
		ro: "Harta oficială de hazard a ANAR (Directiva Inundații, ciclul II): un SCENARIU cu probabilitate pe an, nu o prognoză și nu o inundație cu dată. Valurile și reflexiile sunt un aspect; extinderea și clasele de adâncime sunt harta oficială. Verifică sursa: harticiclul2.inundatii.ro.",
		en: "The official ANAR hazard map (Floods Directive, cycle II): a SCENARIO with a probability per year, not a forecast and not a flood with a date. The waves and reflections are a look; the extent and the depth classes are the official map. Verify the source: harticiclul2.inundatii.ro."
	},
	limits: {
		ro: "Doar ce modeleaza harta oficiala: Somesul, cu cate afluenti are modelati ANAR (daca un afluent lipseste, nu stim, nu desenam nimic). Adancimea e cea maxima a scenariului, pixel de 2 m, nu un nivel la un moment dat. Extinderile sunt CC BY 4.0 (ANAR Open Data); clasele de adancime vin din serviciul WCS, tot CC BY 4.0. Nu arata apa din ploaie in strazi (canalizarea).",
		en: "Only what the official map models: the Somes, and the tributaries ANAR modeled (if one is missing we do not know, so nothing is drawn). The depth is the scenario's maximum on a 2 m pixel, not a level at a moment. The extents are CC BY 4.0 (ANAR Open Data); the depth classes come from the WCS, also CC BY 4.0. It does not show rain water in the streets (sewers)."
	},
	layers: (e) => [
		...hn.map((t) => ({
			id: `inundatii-oficiale-${t}`,
			type: "fill",
			source: "flood-anar",
			"source-layer": "flood-anar",
			filter: [
				"==",
				["get", "rp"],
				t
			],
			paint: {
				"fill-color": vn[e.mode][t],
				"fill-opacity": t === 1e3 ? .55 : .6
			}
		})),
		...hn.map((t) => ({
			id: `inundatii-oficiale-urcare-${t}`,
			type: "fill-extrusion",
			source: "flood-anar",
			"source-layer": "flood-anar",
			filter: [
				"==",
				["get", "rp"],
				t
			],
			paint: {
				"fill-extrusion-color": vn[e.mode][t],
				"fill-extrusion-opacity": 0,
				"fill-extrusion-height": 0,
				"fill-extrusion-base": 0,
				"fill-extrusion-vertical-gradient": !1
			}
		})),
		...hn.map((t) => ({
			id: `inundatii-oficiale-margine-${t}`,
			type: "line",
			source: "flood-anar",
			"source-layer": "flood-anar",
			filter: [
				"==",
				["get", "rp"],
				t
			],
			paint: {
				"line-color": yn[e.mode],
				"line-width": t === 10 ? .9 : .5,
				"line-opacity": .55
			}
		}))
	],
	legend: (e) => [...hn].reverse().map((t) => ({
		label: gn[t],
		color: vn[e.mode][t],
		kind: "fill",
		layers: [`inundatii-oficiale-${t}`]
	})),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (!n.layer.id.startsWith("od:inundatii-oficiale-") || n.layer.id.includes("margine")) continue;
			let e = n.properties, r = `${e.rp}-${e.band}`;
			t.has(r) || t.set(r, {
				id: r,
				rp: Cn(e.rp),
				band: Cn(e.band),
				from_m: Cn(e.depth_from_m),
				to_m: Cn(e.depth_to_m),
				layer: String(e.layer ?? "")
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Scenariile hartii oficiale in vedere, cu adancimea maxima pe clase (harta oficiala de hazard ANAR, nu o prognoza)",
			en: "The official map's scenarios in view, with the maximum depth by class (ANAR official hazard map, not a prediction)"
		},
		columns: [
			{
				key: "scenario",
				label: {
					ro: "Scenariul",
					en: "Scenario"
				}
			},
			{
				key: "depth",
				label: {
					ro: "Adancimea maxima",
					en: "Maximum depth"
				}
			},
			{
				key: "label",
				label: {
					ro: "Ce este",
					en: "What it is"
				}
			},
			{
				key: "source",
				label: {
					ro: "Strat sursa (de verificat)",
					en: "Source layer (verify)"
				}
			}
		],
		rows: [...e].sort((e, t) => Number(e.rp) - Number(t.rp) || Number(e.band) - Number(t.band)).map((e) => ({
			id: e.id,
			scenario: gn[Number(e.rp)]?.[t ?? "en"] ?? String(e.rp),
			depth: bn[Number(e.band)]?.[t ?? "en"] ?? "",
			label: Sn(Number(e.rp))[t ?? "en"],
			source: `${e.layer} (${xn})`
		}))
	}),
	stats: (e) => {
		let t = new Set(e.map((e) => Number(e.rp))), n = Math.max(-1, ...e.filter((e) => Number(e.band) < 4).map((e) => Number(e.band)));
		return [{
			label: {
				ro: "Scenarii oficiale in vedere",
				en: "Official scenarios in view"
			},
			value: e.length ? t.size : null
		}, {
			label: {
				ro: "Cea mai adanca clasa in vedere (m)",
				en: "Deepest class in view (m)"
			},
			value: n < 0 ? null : bn[n].en
		}];
	},
	headline: (e) => {
		let t = e.stats?.f100_buildings;
		return typeof t == "number" ? {
			label: {
				ro: "clădiri în extinderea \"1 la 100 de ani\" (harta oficială, scenariu, nu prognoză)",
				en: "buildings in the \"1 in 100 years\" extent (official map, scenario, not a prediction)"
			},
			value: t
		} : null;
	},
	story: (e, t, n) => e[0].value === null ? "" : n === "ro" ? `${t.name.ro}, harta oficiala de hazard la inundatii (ANAR): in vedere, ${e[0].value} scenarii (1 la 10, 1 la 100, 1 la 1000 de ani). Un scenariu cu probabilitate pe an, nu o prognoza.` : `${t.name.en}, the official flood hazard map (ANAR): ${e[0].value} scenarios in view (1 in 10, 1 in 100, 1 in 1000 years). A scenario with a probability per year, not a prediction.`
};
function Tn(e, t, n, r) {
	return {
		id: e,
		engine: "g5-people",
		group: "istorie",
		title: n,
		question: r,
		appliesTo: [
			"oras",
			"comuna",
			"zona"
		],
		requires: [t],
		credits: (e) => [e.sources[t]?.credit ?? "osm"],
		layers: () => [{
			id: e,
			type: "raster",
			source: t,
			paint: {
				"raster-opacity": .92,
				"raster-fade-duration": 300,
				"raster-saturation": -.1
			}
		}],
		legend: () => [{
			label: {
				ro: "harta veche, pe relieful de azi",
				en: "the old map, on today's terrain"
			},
			color: "#d9c9a3"
		}],
		rows: () => [],
		listView: () => ({
			caption: {
				ro: "O harta scanata nu are tabel; sursa si anul sunt in credite si in poveste.",
				en: "A scanned map has no table; the source and year are in the credits and the story."
			},
			columns: [{
				key: "label",
				label: {
					ro: "-",
					en: "-"
				}
			}],
			rows: []
		}),
		stats: (e) => [],
		story: (e, n, r) => {
			let i = n.sources[t], a = i?.title?.[r] ?? (r === "ro" ? "harta veche" : "old map");
			return r === "ro" ? `${n.name.ro}: ${a}, ${i?.year ?? ""}, asezata pe relieful de azi.` : `${n.name.en}: ${a}, ${i?.year ?? ""}, laid over today's terrain.`;
		}
	};
}
var En = Tn("istorie", "historic", {
	ro: "Harta veche",
	en: "The old map"
}, {
	ro: "Cum arată orașul pe harta de atunci?",
	en: "What did the city look like on the map of its time?"
}), Dn = Tn("istorie-200k", "historic-s-200k", {
	ro: "Harta seria S, 1:200.000",
	en: "Series S map, 1:200,000"
}, {
	ro: "Cum arată Clujul pe foaia la 1:200.000?",
	en: "What does Cluj look like on the 1:200,000 sheet?"
}), On = Tn("istorie-50k", "historic-s-50k", {
	ro: "Harta seria S, 1:50.000",
	en: "Series S map, 1:50,000"
}, {
	ro: "Cum arată Clujul pe foaia la 1:50.000?",
	en: "What does Cluj look like on the 1:50,000 sheet?"
}), kn = [
	"#0f5e66",
	"#2f7d84",
	"#6fa9ab",
	"#b5d3d2"
], An = [
	{
		en: "0-15 min",
		ro: "0-15 min"
	},
	{
		en: "15-30 min",
		ro: "15-30 min"
	},
	{
		en: "30-45 min",
		ro: "30-45 min"
	},
	{
		en: "45-60 min",
		ro: "45-60 min"
	}
], jn = {
	id: "izocrone-mers",
	engine: "g5-people",
	title: {
		ro: "Cât de departe de drum",
		en: "How far from the road"
	},
	question: {
		ro: "Cât de departe e fiecare loc de drum?",
		en: "How far is each place from the road?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["walk-iso-areas", "walk-iso-places"],
	credits: () => ["osm"],
	limits: {
		ro: "Timpul pe jos de la cel mai apropiat drum asfaltat, parcare sau stație, pe rețeaua pietonală din OpenStreetMap; la urcare mai încet (funcția de drumeție a lui Tobler, înălțimile din Copernicus GLO-30, un model de suprafață); până la o oră, doar în zonele turului.",
		en: "Walking times from the nearest paved road, parking or stop, on the OpenStreetMap walking network; uphill slower (Tobler's hiking function, heights from Copernicus GLO-30, a surface model); up to an hour, in the tour's zones only."
	},
	layers: () => [...[
		3,
		2,
		1,
		0
	].map((e) => ({
		id: `izocrone-arie-${e}`,
		type: "fill",
		source: "walk-iso-areas",
		filter: [
			"==",
			["get", "band"],
			e
		],
		paint: {
			"fill-color": kn[e],
			"fill-opacity": [
				.35,
				.28,
				.22,
				.16
			][e],
			"fill-antialias": !1
		}
	})), {
		id: "izocrone-drum",
		type: "circle",
		source: "walk-iso-places",
		filter: [
			"all",
			[
				"==",
				["get", "access"],
				!0
			],
			[
				"!=",
				["get", "for"],
				"Avenul din Tăul Morii"
			]
		],
		layout: {},
		paint: {
			"circle-radius": 2.6,
			"circle-color": "#2b2420",
			"circle-stroke-color": "#fbf6ea",
			"circle-stroke-width": 1
		}
	}],
	legend: () => An.map((e, t) => ({
		label: {
			ro: `${e.ro} pe jos de la drum`,
			en: `${e.en} on foot from the road`
		},
		color: kn[t],
		kind: "fill"
	})),
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Benzile de mers pe jos",
			en: "The walking bands"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? "Cât de departe e fiecare loc de drum, pe jos." : "How far each place is from the road, on foot."
}, Mn = {
	id: "limite-2011",
	engine: "g5-people",
	title: {
		ro: "Limitele rezervației, harta mea din 2011",
		en: "The reserve limits, my 2011 map"
	},
	question: {
		ro: "Unde se termină rezervația și zona tampon?",
		en: "Where do the reserve and its buffer zone end?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["limite-2011"],
	credits: () => ["maptheclouds-map-2011"],
	limits: {
		ro: "Liniile de pe harta mea din 2011, nu o limită oficială; limita oficială e cea a ministerului.",
		en: "The lines of my 2011 map, not an official boundary; the official one is the ministry's."
	},
	layers: () => [{
		id: "limite-2011",
		type: "raster",
		source: "limite-2011",
		paint: {
			"raster-opacity": 1,
			"raster-fade-duration": 0,
			"raster-resampling": "linear"
		}
	}],
	legend: () => [{
		label: {
			ro: "Rezervația și zona tampon, harta mea din 2011",
			en: "Reserve and buffer zone, my 2011 map"
		},
		color: "#3f7d3a",
		kind: "line"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Limite",
			en: "Limits"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? "Limitele rezervației de pe harta mea din 2011." : "The reserve limits from my 2011 map."
}, Nn = {
	id: "limite-admin",
	engine: "g5-people",
	title: {
		ro: "Limitele administrative",
		en: "Administrative boundaries"
	},
	question: {
		ro: "Unde sunt limitele județelor și ale comunelor?",
		en: "Where are the county and commune borders?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["tour-admin"],
	credits: () => ["ancpi-uat"],
	layers: (e) => [...e.fx?.trailZone ? [{
		id: "limite-uat",
		type: "line",
		source: "tour-admin",
		filter: [
			"==",
			["get", "kind"],
			"uat"
		],
		paint: {
			"line-color": "#a39a90",
			"line-width": .7,
			"line-opacity": .7,
			"line-dasharray": [
				6,
				2,
				1,
				2
			]
		}
	}] : [], {
		id: "limite-judet",
		type: "line",
		source: "tour-admin",
		filter: [
			"==",
			["get", "kind"],
			"county"
		],
		paint: {
			"line-color": "#8a8178",
			"line-width": 1.2,
			"line-dasharray": [
				6,
				2,
				1,
				2
			]
		}
	}],
	legend: () => [{
		label: {
			ro: "limită de județ",
			en: "county border"
		},
		color: "#8a8178",
		kind: "dashed"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Limite",
			en: "Boundaries"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: limitele.` : `${t.name.en}: the boundaries.`
}, Pn = {
	id: "limite-uat",
	engine: "g5-people",
	uats: ["cluj-napoca", "floresti"],
	title: {
		ro: "Limitele UAT",
		en: "UAT boundaries"
	},
	question: {
		ro: "Unde sunt limitele celor doua UAT?",
		en: "Where are the boundaries of the two UATs?"
	},
	helper: !0,
	appliesTo: ["oras"],
	requires: [
		"green",
		"green-boundaries",
		"budget-neighbors-points"
	],
	credits: () => ["osm"],
	certainty: "likely",
	layers: (e) => [
		{
			id: "limite-uat-linie",
			type: "line",
			source: "green-boundaries",
			paint: {
				"line-color": v.color,
				"line-width": v.width,
				"line-dasharray": [3, 2],
				"line-opacity": v.opacity
			}
		},
		{
			id: "limite-uat-oras",
			type: "line",
			source: "green-boundaries",
			filter: [
				"==",
				["get", "uat"],
				"cluj-napoca"
			],
			layout: { "line-join": "round" },
			paint: {
				"line-color": "#3d4247",
				"line-width": 2.2,
				"line-opacity": .85
			}
		},
		{
			id: "limite-uat-nume",
			type: "symbol",
			source: "budget-neighbors-points",
			filter: [
				"in",
				["get", "name"],
				["literal", ["Cluj-Napoca", "Florești"]]
			],
			layout: {
				"text-field": ["get", "name"],
				"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
				"text-size": v.label.size,
				"text-letter-spacing": .04,
				"symbol-placement": "point",
				"text-allow-overlap": !0,
				"text-ignore-placement": !0
			},
			paint: {
				"text-color": v.label.color,
				"text-opacity": v.label.opacity,
				"text-halo-color": e.palette.bg,
				"text-halo-width": 1
			}
		}
	],
	legend: () => [{
		label: {
			ro: "Limita UAT",
			en: "UAT boundary"
		},
		color: v.color,
		kind: "dashed"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Limitele UAT",
			en: "UAT boundaries"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: limitele UAT.` : `${t.name.en}: the UAT boundaries.`
}, Fn = {
	id: "limite-uat-tema",
	engine: "g5-people",
	title: {
		ro: "Limitele UAT, accentuate",
		en: "UAT boundaries, emphasised"
	},
	question: {
		ro: "Unde sunt limitele celor doua UAT?",
		en: "Where are the boundaries of the two UATs?"
	},
	helper: !0,
	appliesTo: ["oras"],
	requires: [
		"green",
		"green-boundaries",
		"uat-shared-border"
	],
	credits: () => ["osm", "uat-borders"],
	certainty: "likely",
	layers: () => [
		{
			id: "limite-uat-granita-halo",
			type: "line",
			source: "uat-shared-border",
			paint: {
				"line-color": "#ffffff",
				"line-width": v.width * 2.6 + 3,
				"line-opacity": 0
			}
		},
		{
			id: "limite-uat-granita",
			type: "line",
			source: "uat-shared-border",
			paint: {
				"line-color": Le,
				"line-width": v.width * 2.6,
				"line-opacity": 0
			}
		},
		{
			id: "limite-uat-tema-linie",
			type: "line",
			source: "green-boundaries",
			paint: {
				"line-color": v.color,
				"line-width": v.width,
				"line-dasharray": [3, 2],
				"line-opacity": v.subjectExtra
			}
		}
	],
	legend: () => [],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Limitele UAT",
			en: "UAT boundaries"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: limitele UAT.` : `${t.name.en}: the UAT boundaries.`
}, In = {
	id: "locuri-tur",
	engine: "g5-people",
	title: {
		ro: "Ce poți vizita în zonă",
		en: "What you can visit in the zone"
	},
	question: {
		ro: "Ce e de văzut lângă trasee?",
		en: "What is there to see near the trails?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["tour-sights"],
	credits: () => ["osm"],
	layers: (e) => {
		let t = e.fx?.trailZone ?? "";
		return [{
			id: "locuri-tur-nume",
			type: "symbol",
			source: "tour-sights",
			filter: t ? [
				"all",
				[
					"==",
					["get", "zone"],
					t
				],
				[
					"<=",
					[
						"coalesce",
						["get", "rank"],
						99
					],
					2
				]
			] : [
				"<=",
				[
					"coalesce",
					["get", "rank"],
					99
				],
				1
			],
			layout: {
				"icon-image": [
					"case",
					[
						"in",
						["get", "kind"],
						["literal", [
							"climb",
							"camp",
							"cave",
							"castle",
							"viewpoint",
							"ski"
						]]
					],
					[
						"concat",
						"act-",
						["get", "kind"]
					],
					""
				],
				"icon-size": 1,
				"icon-padding": 4,
				"icon-allow-overlap": !1,
				"text-field": ["get", "name"],
				"text-size": [
					"interpolate",
					["linear"],
					["zoom"],
					10,
					22,
					11,
					15
				],
				"text-offset": [0, 1.4],
				"text-font": ["Inter Regular"],
				"text-anchor": "top",
				"text-optional": !0,
				"text-allow-overlap": !1,
				"text-padding": 6,
				"symbol-sort-key": ["get", "rank"]
			},
			paint: {
				"text-color": "#13202a",
				"text-halo-color": "#ffffff",
				"text-halo-width": 1.8
			}
		}];
	},
	legend: () => [{
		label: {
			ro: "loc de vizitat (OSM)",
			en: "place to visit (OSM)"
		},
		color: "#13202a",
		kind: "point"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Locuri de vizitat",
			en: "Places to visit"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ce e de văzut.` : `${t.name.en}: what to see.`
}, Ln = (e, t, n) => le.includes(t) ? Math.max(40, Math.min(e, Math.round(e + de[n]))) : e, Rn = ue.map(([, e]) => e), j = ue.map(([e]) => e), zn = [
	"step",
	["get", "db"],
	pe[0][1],
	...pe.slice(1).flatMap(([e, t]) => [e, t])
], Bn = {
	id: "zgomot",
	engine: "g4-environment",
	title: {
		ro: "Zgomotul strazilor (estimat)",
		en: "Street noise (estimated)"
	},
	question: {
		ro: "Unde e orașul cel mai zgomotos, și unde e liniște?",
		en: "Where is the city loudest, and where is it quiet?"
	},
	certainty: "foreseeable",
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["noise"],
	subunit: {
		metric: "noise_db",
		label: {
			ro: "zgomot mediu (estimat)",
			en: "mean noise (estimated)"
		},
		unit: "dB"
	},
	credits: (e) => [e.sources.noise?.credit ?? "osm"],
	simulation: {
		ro: [
			"Nu include traficul real, viteza, ecranarea de către clădiri și relieful.",
			"Porneste de la niveluri presupuse de noi pentru fiecare clasa de drum din OpenStreetMap (de la 45 dB pe o strada pietonala la 80 dB pe autostrada), nu luate dintr-o masuratoare.",
			"Nu e comparată cu măsurători: harta oficială a orașului (HCL 680/2025) nu e date deschise, deci abaterea nu o știm."
		],
		en: [
			"It leaves out the real traffic, speed, the screening by buildings and the terrain.",
			"It starts from levels assumed by us for each OpenStreetMap road class (from 45 dB on a pedestrian street to 80 dB on a motorway), not taken from a measurement.",
			"It is not checked against measurements: the city's official map (HCL 680/2025) is not open data, so the deviation is unknown."
		]
	},
	layers: (e) => [{
		id: "zgomot-halo",
		type: "line",
		source: "noise",
		"source-layer": "noise",
		minzoom: 10,
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": zn,
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				10,
				[
					"*",
					.08,
					[
						"-",
						["get", "db"],
						40
					]
				],
				15,
				[
					"interpolate",
					["linear"],
					["get", "db"],
					45,
					2,
					55,
					6,
					65,
					32,
					80,
					64
				],
				20,
				[
					"interpolate",
					["linear"],
					["get", "db"],
					45,
					2.5,
					55,
					8,
					65,
					32,
					80,
					64
				]
			],
			"line-blur": [
				"interpolate",
				["linear"],
				["zoom"],
				10,
				4,
				15,
				30
			],
			"line-opacity": [
				"interpolate",
				["linear"],
				["get", "db"],
				50,
				e.mode === "dark" ? .22 : .15,
				60,
				e.mode === "dark" ? .5 : .35
			]
		}
	}, {
		id: "zgomot",
		type: "line",
		source: "noise",
		"source-layer": "noise",
		minzoom: 10,
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": zn,
			"line-width": [
				"interpolate",
				["linear"],
				["zoom"],
				15,
				[
					"interpolate",
					["linear"],
					["get", "db"],
					45,
					.4,
					55,
					1.4,
					65,
					3,
					80,
					5
				],
				20,
				[
					"interpolate",
					["linear"],
					["get", "db"],
					45,
					1.5,
					55,
					3,
					80,
					10
				]
			],
			"line-opacity": [
				"interpolate",
				["linear"],
				["get", "db"],
				50,
				.6,
				60,
				.9
			]
		}
	}],
	legend: () => pe.map(([e, t], n) => {
		let r = pe[n + 1]?.[0];
		return {
			label: {
				en: n === 0 ? "under 50 dB" : r ? `${e}-${r} dB` : `${e} dB or more`,
				ro: n === 0 ? "sub 50 dB" : r ? `${e}-${r} dB` : `${e} dB sau mai mult`
			},
			color: t,
			kind: "line"
		};
	}),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:zgomot") continue;
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				name: e.name ?? null,
				cls: e.cls ?? null,
				db: Number(e.db),
				km: Number(e.km)
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => {
		let n = /* @__PURE__ */ new Map();
		for (let r of e) {
			let e = r.name ? String(r.name) : t === "ro" ? "strazi fara nume" : "unnamed streets", i = n.get(e) ?? {
				db: 0,
				km: 0,
				cls: ""
			}, a = Number(r.db) > i.db;
			n.set(e, {
				db: Math.max(i.db, Number(r.db)),
				km: i.km + Number(r.km),
				cls: a ? String(r.cls ?? "") : i.cls
			});
		}
		return {
			caption: {
				ro: "Cele mai zgomotoase străzi din zona vizibilă (estimat)",
				en: "The loudest streets in view (estimated)"
			},
			columns: [
				{
					key: "label",
					label: {
						ro: "Strada",
						en: "Street"
					}
				},
				{
					key: "db",
					label: {
						ro: "~dB",
						en: "~dB"
					},
					format: "number"
				},
				{
					key: "km",
					label: {
						ro: "km",
						en: "km"
					},
					format: "number"
				},
				...fe.map((e) => ({
					key: `h${e}`,
					label: {
						ro: `~dB la ${e}:00 (estimat)`,
						en: `~dB at ${e}:00 (estimated)`
					},
					format: "number"
				}))
			],
			rows: [...n.entries()].sort((e, t) => t[1].db - e[1].db || t[1].km - e[1].km).slice(0, 40).map(([e, t]) => ({
				id: e,
				label: e,
				db: t.db,
				km: Math.round(t.km * 10) / 10,
				...Object.fromEntries(fe.map((e, n) => [`h${e}`, Ln(t.db, t.cls, n)]))
			}))
		};
	},
	stats: (e) => {
		let t = (e) => [
			"rail",
			"tram",
			"runway"
		].includes(String(e.cls)), n = (t) => e.filter(t).reduce((e, t) => e + Number(t.km), 0), r = n((e) => !t(e)) || 1;
		return [
			{
				label: {
					ro: "Drumuri și cale ferată în zona vizibilă",
					en: "Roads and rail in view"
				},
				value: Math.round(n(() => !0)),
				unit: "km"
			},
			{
				label: {
					ro: "Drumuri zgomotoase (~70 dB sau mai mult)",
					en: "Loud roads (~70 dB or more)"
				},
				value: Math.round(100 * n((e) => !t(e) && Number(e.db) >= 70) / r),
				unit: "%"
			},
			{
				label: {
					ro: "Drumuri mai linistite (sub 53 dB)",
					en: "Quieter roads (under 53 dB)"
				},
				value: Math.round(100 * n((e) => !t(e) && Number(e.db) < 53) / r),
				unit: "%"
			},
			{
				label: {
					ro: "Calea ferata (separat)",
					en: "Railway (apart)"
				},
				value: Math.round(n((e) => String(e.cls) === "rail")),
				unit: "km"
			}
		];
	},
	distribution: (e) => j.map((t, n) => ({
		label: n === j.length - 1 ? `>${t} dB` : `${t}-${j[n + 1]} dB`,
		value: e.filter((e) => Number(e.db) >= t && (n === j.length - 1 || Number(e.db) < j[n + 1])).reduce((e, t) => e + (Number(t.km) || 0), 0),
		color: Rn[n]
	})).filter((e) => e.value > 0),
	gradient: () => ({
		colors: Rn,
		ticks: j.map(String),
		unit: "dB"
	}),
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} km de drumuri și cale ferată în zona vizibilă, ${e[1].value}% din drumuri zgomotoase (~70 dB sau mai mult), ${e[2].value}% mai liniștite (sub 53 dB), calea ferată separat: ${e[3].value} km (estimare după clasa drumului, nu măsurătoare).` : `${t.name.en}: ${e[0].value} km of roads and rail in view, ${e[1].value}% of the roads loud (~70 dB or more), ${e[2].value}% quieter (under 53 dB), the railway apart: ${e[3].value} km (estimated from road class, not measured).`
}, Vn = {
	...Bn,
	id: "marea-sunet",
	engine: "g4-environment",
	title: {
		ro: "Marea de sunet (estimat)",
		en: "Sea of sound (estimated)"
	},
	question: {
		ro: "Cât de înalt e zgomotul orașului, oră cu oră?",
		en: "How high does the city's noise rise, hour by hour?"
	},
	subunit: void 0,
	simulation: {
		ro: [
			"Nu include ecranarea de către clădiri, relieful și vântul; străzile nu se aud dincolo de 200 m.",
			"Nivelul fiecărei străzi e estimat după clasa ei (OSM) și scade cu 3 dB la dublarea distanței; drumurile scad după un profil orar ilustrativ, nu numărători de trafic.",
			"O estimare, nu harta oficiala de zgomot."
		],
		en: [
			"It leaves out the screening by buildings, the terrain and the wind; streets are not heard beyond 200 m.",
			"Each street's level is estimated from its class (OSM) and falls by 3 dB per doubling of distance; the roads fall with an illustrative hourly profile, not traffic counts.",
			"An estimate, not the official noise map."
		]
	},
	certainty: "foreseeable",
	layers: () => [{
		id: "marea-sunet",
		type: "line",
		source: "noise",
		"source-layer": "noise",
		paint: {
			"line-opacity": 0,
			"line-width": 6
		}
	}],
	rows: (e) => Bn.rows(e.map((e) => e.layer.id === "od:marea-sunet" ? {
		...e,
		layer: {
			...e.layer,
			id: "od:zgomot"
		}
	} : e))
}, M = {
	hypothesis: {
		en: "hypothesis: a wood is mapped, its smell is assumed",
		ro: "ipoteză: pădurea e cartată, mirosul ei e presupus"
	},
	"nothing recorded": {
		en: "nothing recorded here (not the same as no smell)",
		ro: "nimic înregistrat aici (nu înseamnă că nu miroase)"
	},
	observed: {
		en: "observed by people (GBIF), its smell assumed",
		ro: "observat de oameni (GBIF), mirosul presupus"
	},
	mapped: {
		en: "mapped in OpenStreetMap",
		ro: "cartat în OpenStreetMap"
	}
}, N = "#D55E00", Hn = "#56B4E9", Un = "#0072B2", Wn = {
	winter: {
		ro: "iarna",
		en: "winter",
		slug: "iarna"
	},
	spring: {
		ro: "primăvara",
		en: "spring",
		slug: "primavara"
	},
	summer: {
		ro: "vara",
		en: "summer",
		slug: "vara"
	},
	autumn: {
		ro: "toamna",
		en: "autumn",
		slug: "toamna"
	}
};
function P(e, t = "winter", n = {}) {
	let r = n.id ?? (e ? `miros-depozit-${Wn[e].slug}` : "miros-depozit"), i = e ? `waste_${e}_pct` : "waste_downwind_pct", a = e ? `waste_${e}_ratio` : "waste_ratio", o = e ?? t;
	return {
		id: r,
		engine: "g4-environment",
		title: e ? {
			ro: `Depozitul de deșeuri și vântul, ${Wn[e].ro}`,
			en: `The waste deposit and the wind, in ${Wn[e].en}`
		} : {
			ro: "Depozitul de deseuri si vantul, ca ipoteza",
			en: "The waste deposit and the wind, as a hypothesis"
		},
		question: {
			ro: "Vantul e masurat, mirosul e presupus: cat din timp bate vantul dinspre depozit spre fiecare cartier?",
			en: "The wind is measured, the smell is assumed: how often does the wind blow from the deposit towards each neighborhood?"
		},
		appliesTo: ["oras"],
		requires: ["smell-green"],
		credits: () => ["osm", "open-meteo"],
		certainty: "hypothetical",
		simulation: {
			ro: [
				"Nu exista masuratori de miros: nimic de aici nu e o concentratie, o intensitate sau o distanta la care ajunge un miros.",
				"Sursa e depozitul de deseuri cartat in OpenStreetMap (cel inchis si cel temporar); statutul lor e cel din numele din OSM, de verificat. Centrul de management integrat e cartat, dar fara pana: nimic nu spune ca e o sursa.",
				"Cercul unui cartier arata cat din orele de zi ale sezonului vantul real bate dinspre cel mai apropiat depozit (la cel mult 6 km), in +-22,5 grade; la vant uniform ar fi 12,5 %."
			],
			en: [
				"There are no smell measurements: nothing here is a concentration, an intensity or a distance a smell travels.",
				"The source is the waste deposit mapped in OpenStreetMap (the closed one and the temporary one); their status is what the OSM names say, still to be checked. The integrated waste center is mapped but has no plume: nothing says it is a source.",
				"A neighborhood's circle shows how much of the season's daytime hours the real wind blows from its nearest deposit (within 6 km), within +-22.5 degrees; with an even wind it would be 12.5%."
			]
		},
		limits: {
			ro: "Vantul e reanaliza ERA5 (Open-Meteo, ~30 km) intr-un singur punct, aprilie-iunie 2025, orele 8-20; relieful canalizeaza altfel vantul. Plangerile locuitorilor sunt un semn, nu o validare; Garda de Mediu a dat si alta explicatie. Pe profilul public vantul poarta eticheta \"necomercial\" (Open-Meteo, nivel B). Harta vorbeste despre depozit; locuitorii apar doar ca cei mai expusi, estimati (GHS-POP).",
			en: "The wind is the ERA5 reanalysis (Open-Meteo, ~30 km) at one point, April to June 2025, hours 8 to 20; the relief channels the wind differently. Residents' complaints are a sign, not a validation; the Environmental Guard gave another explanation too. On the public profile the wind carries the label \"non-commercial\" (Open-Meteo, level B). The map speaks of the deposit; residents appear only as the most exposed, estimated (GHS-POP)."
		},
		layers: (e) => {
			let t = e.layers ?? {}, s = t.data?.waste?.line ?? N, c = t.data?.district?.line ?? "#0072B2", l = Hn, u = [
				{
					id: `${r}-izo-arie`,
					type: "fill",
					source: "smell-green",
					filter: [
						"all",
						[
							"==",
							["get", "kind"],
							"iso"
						],
						[
							"==",
							["get", "of"],
							"waste"
						],
						[
							"==",
							["get", "season"],
							o
						]
					],
					paint: {
						"fill-color": N,
						"fill-opacity": .045
					}
				},
				{
					id: `${r}-izo`,
					type: "line",
					source: "smell-green",
					filter: [
						"all",
						[
							"==",
							["get", "kind"],
							"iso"
						],
						[
							"==",
							["get", "of"],
							"waste"
						],
						[
							"==",
							["get", "season"],
							o
						]
					],
					paint: {
						"line-color": s,
						"line-width": 1.1,
						"line-opacity": [
							"-",
							.95,
							[
								"*",
								.17,
								["get", "k"]
							]
						]
					}
				},
				{
					id: `${r}-roza-egal`,
					type: "line",
					source: "smell-green",
					filter: [
						"all",
						[
							"==",
							["get", "kind"],
							"rose-even"
						],
						[
							"==",
							["get", "of"],
							"waste"
						],
						[
							"==",
							["get", "season"],
							o
						]
					],
					paint: {
						"line-color": e.ui?.["text-primary"] ?? e.palette.ink,
						"line-opacity": .7,
						"line-width": 1.2,
						"line-dasharray": [2, 2]
					}
				},
				{
					id: `${r}-roza`,
					type: "fill",
					source: "smell-green",
					filter: [
						"all",
						[
							"==",
							["get", "kind"],
							"rose"
						],
						[
							"==",
							["get", "of"],
							"waste"
						],
						[
							"==",
							["get", "season"],
							o
						]
					],
					paint: {
						"fill-color": Un,
						"fill-opacity": .78,
						"fill-outline-color": e.palette.bg
					}
				},
				{
					id: `${r}-cartier`,
					type: "circle",
					source: "smell-green",
					filter: [
						"all",
						[
							"==",
							["get", "kind"],
							"district"
						],
						[
							"!=",
							["get", i],
							null
						]
					],
					paint: {
						"circle-radius": [
							"interpolate",
							["linear"],
							["zoom"],
							11,
							[
								"max",
								2,
								[
									"*",
									1.6,
									["sqrt", ["get", i]]
								]
							],
							13,
							[
								"max",
								3,
								[
									"*",
									3.4,
									["sqrt", ["get", i]]
								]
							]
						],
						"circle-color": l,
						"circle-opacity": [
							"case",
							[
								">=",
								[
									"coalesce",
									["get", a],
									0
								],
								4 / 3
							],
							.6,
							.25
						],
						"circle-stroke-color": c,
						"circle-stroke-width": [
							"case",
							[
								">=",
								[
									"coalesce",
									["get", a],
									0
								],
								4 / 3
							],
							2,
							.8
						]
					}
				},
				{
					id: `${r}-cartier-nume`,
					type: "symbol",
					source: "smell-green",
					filter: [
						"all",
						[
							"==",
							["get", "kind"],
							"district"
						],
						[
							">=",
							[
								"coalesce",
								["get", a],
								0
							],
							4 / 3
						]
					],
					layout: {
						"text-field": [
							"concat",
							["get", "name"],
							" ",
							["to-string", ["round", ["get", i]]],
							"%"
						],
						"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
						"text-size": 18,
						"text-variable-anchor": [
							"left",
							"right",
							"top",
							"bottom"
						],
						"text-radial-offset": 1.7,
						"text-justify": "auto",
						"text-max-width": 12,
						"text-allow-overlap": !1,
						"text-optional": !1
					},
					paint: {
						"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
						"text-halo-color": e.palette.bg,
						"text-halo-width": 1.6
					}
				},
				{
					id: r,
					type: "circle",
					source: "smell-green",
					filter: [
						"==",
						["get", "kind"],
						"waste"
					],
					paint: {
						"circle-radius": 7,
						"circle-color": "rgba(0,0,0,0)",
						"circle-stroke-color": s,
						"circle-stroke-width": 2.4
					}
				},
				{
					id: `${r}-nume`,
					type: "symbol",
					source: "smell-green",
					minzoom: 10,
					filter: [
						"==",
						["get", "kind"],
						"waste"
					],
					layout: {
						"text-field": ["get", "name"],
						"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
						"text-size": 11,
						"text-offset": [0, 1.3],
						"text-anchor": "top",
						"text-max-width": 10,
						"text-optional": !0
					},
					paint: {
						"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
						"text-halo-color": e.palette.bg,
						"text-halo-width": 1.4
					}
				}
			];
			return n.rose === !1 ? u.filter((e) => !/-roza(-egal)?$/.test(e.id)) : u;
		},
		legend: () => [
			{
				label: {
					ro: "linii de contur în jurul depozitului, întinse de vânt (schiță: forma urmează direcțiile vântului măsurat, mărimea e schematică, nu o distanță la care ajunge un miros)",
					en: "contour lines around the deposit, stretched by the wind (a sketch: the shape follows the measured wind's directions, the size is schematic, not a distance a smell travels)"
				},
				color: N,
				kind: "line"
			},
			{
				label: {
					ro: "cerc = cât din orele de zi bate vântul dinspre depozit spre cartier (aria după procent); numele și procentul la cartierele cu cel puțin o treime peste un vânt uniform",
					en: "circle = how much of the daytime the wind blows from the deposit towards the neighborhood (area follows the share); the name and the share on the neighborhoods at least a third above an even wind"
				},
				color: Hn,
				kind: "point"
			},
			{
				label: {
					ro: `depozit de deseuri cartat in OSM (contur ${N}; ${M.hypothesis.ro})`,
					en: `waste deposit mapped in OSM (outline; ${M.hypothesis.en})`
				},
				color: N,
				kind: "point"
			}
		],
		rows: (e) => {
			let t = /* @__PURE__ */ new Map();
			for (let n of e) {
				if (n.layer.id !== `od:${r}-cartier`) continue;
				let e = n.properties;
				t.has(e.name) || t.set(e.name, {
					id: e.name,
					name: e.name,
					dist_m: e.waste_dist_m,
					from_to: e.waste_from_to,
					share: e[i] ?? null,
					residents: e.residents
				});
			}
			return [...t.values()];
		},
		listView: (e) => ({
			caption: {
				ro: "Cartierele din zona vizibila: cat din orele de zi bate vantul dinspre depozit (ipoteza, nu masuratoare); locuitorii sunt estimati",
				en: "Neighborhoods in view: how much of the daytime the wind blows from the deposit (a hypothesis, not a measurement); residents are estimated"
			},
			columns: [
				{
					key: "name",
					label: {
						ro: "Cartier",
						en: "Neighborhood"
					}
				},
				{
					key: "dist_m",
					label: {
						ro: "Distanta pana la depozit (m)",
						en: "Distance to the deposit (m)"
					},
					format: "number"
				},
				{
					key: "from_to",
					label: {
						ro: "Directia depozitului",
						en: "Direction of the deposit"
					}
				},
				{
					key: "share",
					label: {
						ro: "% din orele de zi, vant dinspre depozit",
						en: "% of daytime hours, wind from the deposit"
					},
					format: "number"
				},
				{
					key: "residents",
					label: {
						ro: "Locuitori (estimat)",
						en: "Residents (estimated)"
					},
					format: "number"
				}
			],
			rows: [...e].sort((e, t) => Number(t.share ?? -1) - Number(e.share ?? -1))
		}),
		stats: (e) => [{
			label: {
				ro: "Cartiere cu un depozit pe 6 km",
				en: "Neighborhoods with a deposit within 6 km"
			},
			value: e.filter((e) => e.share != null).length
		}, {
			label: {
				ro: "Cartiere fara depozit pe 6 km (nimic spus)",
				en: "Neighborhoods with no deposit within 6 km (nothing said)"
			},
			value: e.filter((e) => e.share == null).length
		}],
		story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} cartiere cu un depozit pe 6 km, ipoteza dupa vantul real; ${e[1].value} fara depozit in raza, despre care harta nu spune nimic.` : `${t.name.en}: ${e[0].value} neighborhoods have a deposit within 6 km, a hypothesis after the real wind; ${e[1].value} have none in range, and the map says nothing about them.`
	};
}
var Gn = P("winter", "winter", {
	rose: !1,
	id: "miros-depozit-expusi"
}), Kn = P("winter"), qn = P("spring"), Jn = P("autumn"), Yn = P("summer"), F = {
	flowers: {
		ro: "flori (primavara, inceput de vara)",
		en: "flowers (spring, early summer)",
		color: "#CC79A7"
	},
	bread: {
		ro: "paine, cuptoare",
		en: "bread, ovens",
		color: "#E69F00"
	},
	malt: {
		ro: "malț (fabrica de bere, până în 2010)",
		en: "malt (the brewery, until 2010)",
		color: "#0072B2"
	},
	waste: {
		ro: "gunoi (scenariu)",
		en: "waste (scenario)",
		color: "#D55E00"
	}
}, Xn = [
	"match",
	["get", "family"],
	...Object.entries(F).flatMap(([e, t]) => [e, t.color]),
	"#8a8f98"
], Zn = xe === "commercial" ? ["all", [
	"!=",
	["get", "tier"],
	"B"
]] : ["all", [
	"!=",
	[
		"coalesce",
		["get", "profile"],
		""
	],
	"commercial"
]], Qn = {
	id: "miros",
	engine: "g4-environment",
	title: {
		ro: "Mirosurile orasului",
		en: "The smells of the city"
	},
	question: {
		ro: "Unde miroase orașul și până unde îl duce vântul?",
		en: "Where does the city smell, and how far does the wind carry it?"
	},
	appliesTo: ["oras"],
	requires: ["smells"],
	credits: () => ["gbif-a", "osm"],
	certainty: "likely",
	simulation: {
		ro: [
			"Nu include relieful, clădirile, ploaia și chimia mirosului: inelele se întind doar după vânt.",
			"Pornește de la sursele din date (GBIF, OpenStreetMap, fabrica istorică, depozitele) și de la vântul real al orei; raza primului inel și intensitatea (1-5) sunt estimate pe familie.",
			"Nu există măsurători de miros cu care să o comparăm; la Pata Rât plângerile locuitorilor sunt singurul semn, nu o validare."
		],
		en: [
			"It leaves out the terrain, the buildings, rain and the chemistry of smell: the rings stretch only with the wind.",
			"It starts from the sources in the data (GBIF, OpenStreetMap, the historic brewery, the landfills) and the hour's real wind; the first ring's radius and the intensity (1-5) are estimated per family.",
			"There are no smell measurements to compare it with; at Pata Rat the residents' complaints are the only sign, not a validation."
		]
	},
	limits: {
		ro: "Inelele sunt un model după vântul real al orei, nu mirosuri măsurate; numărul de inele e intensitatea (1-5), o estimare. Florile sunt observații GBIF, cu lunile de înflorire generale ale speciei, nu observate la Cluj; datele publice păstrează doar înregistrările CC0 și CC BY. Teiul de pe profilul comercial e ilustrativ (aleile parcurilor mari). Fabrica Ursus e istorică (producția mutată în 2010). Pata Rât e un scenariu, cu plângerile citate, fără acuzații.",
		en: "The rings are a model after the hour's real wind, not measured smells; the number of rings is the intensity (1-5), an estimate. The flowers are GBIF observations, with the species' general flowering months, not observed in Cluj; the public data keeps only the records under CC0 or CC BY. The linden on the commercial profile is illustrative (the paths of the large parks). The Ursus brewery is historic (production moved in 2010). Pata Rat is a scenario, the complaints quoted, no accusation."
	},
	layers: (e) => [
		{
			id: "miros-alee",
			type: "line",
			source: "smells",
			filter: [
				"all",
				[
					"==",
					["geometry-type"],
					"LineString"
				],
				Zn
			],
			paint: {
				"line-color": F.flowers.color,
				"line-width": 1.4,
				"line-opacity": .7,
				"line-dasharray": [2, 2]
			}
		},
		{
			id: "miros",
			type: "circle",
			source: "smells",
			filter: [
				"all",
				[
					"==",
					["geometry-type"],
					"Point"
				],
				Zn
			],
			paint: {
				"circle-color": [
					"case",
					[
						"==",
						["get", "how"],
						"historic"
					],
					"rgba(0,0,0,0)",
					Xn
				],
				"circle-radius": [
					"interpolate",
					["linear"],
					["zoom"],
					11,
					[
						"+",
						1.5,
						[
							"*",
							.6,
							["get", "intensity"]
						]
					],
					16,
					[
						"+",
						3,
						[
							"*",
							1.4,
							["get", "intensity"]
						]
					]
				],
				"circle-stroke-color": [
					"case",
					[
						"==",
						["get", "how"],
						"historic"
					],
					F.malt.color,
					e.mode === "dark" ? e.palette.bg : e.ui?.["text-primary"] ?? e.palette.ink
				],
				"circle-stroke-width": [
					"case",
					[
						"==",
						["get", "how"],
						"historic"
					],
					2.2,
					1
				]
			}
		},
		{
			id: "miros-nume",
			type: "symbol",
			source: "smells",
			minzoom: 13,
			filter: [
				"all",
				[
					"==",
					["geometry-type"],
					"Point"
				],
				[
					">=",
					["get", "intensity"],
					4
				],
				Zn
			],
			layout: {
				"text-field": ["get", "name_ro"],
				"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
				"text-size": 11,
				"text-offset": [0, 1.2],
				"text-anchor": "top",
				"text-max-width": 10,
				"text-optional": !0
			},
			paint: {
				"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
				"text-halo-color": e.palette.bg,
				"text-halo-width": 1.4
			}
		}
	],
	legend: (e) => [
		...Object.values(F).map((e) => ({
			label: {
				ro: e.ro,
				en: e.en
			},
			color: e.color,
			kind: "point"
		})),
		{
			label: {
				ro: "inele: unde îl duce vântul (modelat după vânt, nu măsurat); 1-5 inele = intensitatea",
				en: "rings: where the wind carries it (modeled after the wind, not measured); 1-5 rings = intensity"
			},
			color: e.ui?.["text-primary"] ?? e.palette.ink,
			kind: "line"
		},
		{
			label: {
				ro: "punctat: scenariu, istoric sau ilustrativ",
				en: "dashed: a scenario, historic or illustrative"
			},
			color: e.ui?.["text-secondary"] ?? e.palette.ink,
			kind: "line"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:miros") continue;
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				family: e.family ?? null,
				name: e.name_ro ?? null,
				name_en: e.name_en ?? null,
				intensity: e.intensity ?? null,
				how: e.how ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Sursele de miros din zona vizibila",
			en: "Sources of smell in view"
		},
		columns: [
			{
				key: "label",
				label: {
					ro: "Sursa",
					en: "Source"
				}
			},
			{
				key: "familyLabel",
				label: {
					ro: "Familia",
					en: "Family"
				}
			},
			{
				key: "intensity",
				label: {
					ro: "Intensitate (1-5)",
					en: "Intensity (1-5)"
				}
			},
			{
				key: "how",
				label: {
					ro: "Cum stim",
					en: "How we know"
				}
			}
		],
		rows: e.map((e) => ({
			...e,
			label: t === "ro" ? e.name : e.name_en,
			familyLabel: F[String(e.family)]?.[t] ?? String(e.family ?? "")
		})).sort((e, t) => Number(t.intensity) - Number(e.intensity))
	}),
	stats: (e) => [{
		label: {
			ro: "Surse in zona vizibila",
			en: "Sources in view"
		},
		value: e.length
	}, ...Object.entries(F).map(([t, n]) => ({
		label: {
			ro: n.ro,
			en: n.en
		},
		value: e.filter((e) => e.family === t).length
	}))],
	distribution: (e, t, n) => Object.entries(F).map(([t, r]) => ({
		label: r[n],
		value: e.filter((e) => e.family === t).length,
		color: r.color
	})).filter((e) => e.value > 0),
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} surse de miros in zona vizibila.` : `${t.name.en}: ${e[0].value} sources of smell in view.`
}, $n = "#CC79A7", er = xe === "commercial" ? [
	"!=",
	["get", "tier"],
	"B"
] : [
	"!=",
	[
		"coalesce",
		["get", "profile"],
		""
	],
	"commercial"
], tr = {
	...Qn,
	id: "miros-flori",
	engine: "g4-environment",
	title: {
		ro: "Pomii în floare notați de oameni",
		en: "Trees in bloom, recorded by people"
	},
	question: {
		ro: "Unde au văzut oamenii pomi în floare, și ce nu știm despre mirosul lor?",
		en: "Where did people see trees in bloom, and what do we not know about their smell?"
	},
	layers: (e) => {
		let t = (e.layers ?? {}).data?.flowers?.line ?? (e.mode === "dark" ? e.palette.bg : e.ui?.["text-primary"] ?? e.palette.ink);
		return [{
			id: "miros-flori",
			type: "circle",
			source: "smells",
			filter: [
				"all",
				[
					"==",
					["geometry-type"],
					"Point"
				],
				[
					"==",
					["get", "family"],
					"flowers"
				],
				[
					"==",
					["get", "how"],
					"observed"
				],
				er
			],
			paint: {
				"circle-color": $n,
				"circle-radius": [
					"interpolate",
					["linear"],
					["zoom"],
					11,
					[
						"+",
						1.5,
						[
							"*",
							.6,
							["get", "intensity"]
						]
					],
					16,
					[
						"+",
						3,
						[
							"*",
							1.4,
							["get", "intensity"]
						]
					]
				],
				"circle-stroke-color": t,
				"circle-stroke-width": 1.4
			}
		}];
	},
	legend: () => [{
		label: {
			ro: "pom în floare, notat de un om (GBIF); mirosul nu e măsurat",
			en: "tree in bloom, recorded by a person (GBIF); its smell is not measured"
		},
		color: $n,
		kind: "point"
	}, {
		label: {
			ro: "inele, desenate: până unde ar putea ajunge mirosul (un model, nu o măsurătoare)",
			en: "rings, drawn: how far the smell might reach (a model, not a measurement)"
		},
		color: $n,
		kind: "line",
		custom: !0
	}],
	rows: (e) => Qn.rows(e.filter((e) => e.layer.id === "od:miros-flori").map((e) => ({
		...e,
		layer: {
			...e.layer,
			id: "od:miros"
		}
	})))
}, nr = "#009E73", rr = "#56B4E9", ir = {
	id: "miros-verde",
	engine: "g4-environment",
	title: {
		ro: "Pădurile și mirosul, ca ipoteză",
		en: "Woods and smell, as a hypothesis"
	},
	question: {
		ro: "Ce știm despre mirosul pădurilor din jurul orașului, și ce doar presupunem?",
		en: "What do we know about the smell of the woods around the city, and what do we only assume?"
	},
	appliesTo: ["oras"],
	requires: ["smell-green"],
	credits: () => ["osm", "open-meteo"],
	certainty: "hypothetical",
	simulation: {
		ro: [
			"Nu exista masuratori de miros in Cluj-Napoca: nimic de aici nu e o concentratie, o intensitate sau o distanta la care ajunge un miros.",
			"Pădurile sunt cele cartate în OpenStreetMap (Hoia și Făget, găsite după numele din OSM); ca miros, e doar o presupunere.",
			"Cercul unui cartier arată cât din orele de zi ale sezonului vântul real bate dinspre cea mai apropiată pădure (la cel mult 3 km), în +-22,5 grade; la vânt uniform ar fi 12,5 %."
		],
		en: [
			"There are no smell measurements in Cluj-Napoca: nothing here is a concentration, an intensity or a distance a smell travels.",
			"The woods are those mapped in OpenStreetMap (Hoia and Faget, found by their OSM names); that they smell is only an assumption.",
			"A neighborhood's circle shows how much of the season's daytime hours the real wind blows from its nearest wood (within 3 km), within +-22.5 degrees; with an even wind it would be 12.5%."
		]
	},
	limits: {
		ro: "Vântul e reanaliza ERA5 (Open-Meteo, grila de ~30 km) într-un singur punct, aprilie-iunie 2025, orele 8-20, fără orele cu vânt sub 2 km/h; relieful canalizează altfel vântul la Hoia și în vale. Zonele \"nimic înregistrat\" sunt celule de 250 m fără nicio sursă de miros din date și fără pădure pe 500 m: lipsa din date, nu lipsa mirosului. Pe profilul public vântul poartă eticheta \"necomercial\" (Open-Meteo, nivel B).",
		en: "The wind is the ERA5 reanalysis (Open-Meteo, a ~30 km grid) at one point, April to June 2025, hours 8 to 20, hours under 2 km/h left out; the relief channels the wind differently at Hoia and in the valley. The \"nothing recorded\" areas are 250 m cells with no smell source in the data and no wood within 500 m: absence in the data, not absence of smell. On the public profile the wind carries the label \"non-commercial\" (Open-Meteo, level B)."
	},
	layers: (e) => {
		let t = e.layers ?? {}, n = t.data?.woods?.line ?? nr, r = t.data?.district?.line ?? "#0072B2", i = rr;
		return [
			{
				id: "miros-verde-padure",
				type: "fill",
				source: "smell-green",
				filter: [
					"==",
					["get", "kind"],
					"wood"
				],
				paint: {
					"fill-color": nr,
					"fill-opacity": .34,
					"fill-antialias": !1
				}
			},
			{
				id: "miros-verde-contur",
				type: "line",
				source: "smell-green",
				filter: [
					"==",
					["get", "kind"],
					"wood"
				],
				paint: {
					"line-color": n,
					"line-width": 1.4,
					"line-dasharray": [2, 2]
				}
			},
			{
				id: "miros-verde-izo-arie",
				type: "fill",
				source: "smell-green",
				filter: [
					"all",
					[
						"==",
						["get", "kind"],
						"iso"
					],
					[
						"==",
						["get", "of"],
						"wood"
					],
					[
						"==",
						["get", "season"],
						"flowers"
					]
				],
				paint: {
					"fill-color": nr,
					"fill-opacity": .045
				}
			},
			{
				id: "miros-verde-izo",
				type: "line",
				source: "smell-green",
				filter: [
					"all",
					[
						"==",
						["get", "kind"],
						"iso"
					],
					[
						"==",
						["get", "of"],
						"wood"
					],
					[
						"==",
						["get", "season"],
						"flowers"
					]
				],
				paint: {
					"line-color": n,
					"line-width": 1.1,
					"line-opacity": [
						"-",
						.95,
						[
							"*",
							.17,
							["get", "k"]
						]
					]
				}
			},
			{
				id: "miros-verde-roza-egal",
				type: "line",
				source: "smell-green",
				filter: [
					"all",
					[
						"==",
						["get", "kind"],
						"rose-even"
					],
					[
						"==",
						["get", "of"],
						"wood"
					],
					[
						"==",
						["get", "season"],
						"flowers"
					]
				],
				paint: {
					"line-color": e.ui?.["text-primary"] ?? e.palette.ink,
					"line-opacity": .7,
					"line-width": 1.2,
					"line-dasharray": [2, 2]
				}
			},
			{
				id: "miros-verde-roza",
				type: "fill",
				source: "smell-green",
				filter: [
					"all",
					[
						"==",
						["get", "kind"],
						"rose"
					],
					[
						"==",
						["get", "of"],
						"wood"
					],
					[
						"==",
						["get", "season"],
						"flowers"
					]
				],
				paint: {
					"fill-color": "#0072B2",
					"fill-opacity": .78,
					"fill-outline-color": e.palette.bg
				}
			},
			{
				id: "miros-verde-cartier",
				type: "circle",
				source: "smell-green",
				filter: [
					"all",
					[
						"==",
						["get", "kind"],
						"district"
					],
					[
						"!=",
						["get", "downwind_pct"],
						null
					]
				],
				paint: {
					"circle-radius": [
						"interpolate",
						["linear"],
						["zoom"],
						11,
						[
							"max",
							2,
							[
								"*",
								1.6,
								["sqrt", ["get", "downwind_pct"]]
							]
						],
						13,
						[
							"max",
							3,
							[
								"*",
								3.4,
								["sqrt", ["get", "downwind_pct"]]
							]
						]
					],
					"circle-color": i,
					"circle-opacity": [
						"case",
						[
							">=",
							[
								"coalesce",
								["get", "ratio"],
								0
							],
							4 / 3
						],
						.6,
						.25
					],
					"circle-stroke-color": r,
					"circle-stroke-width": [
						"case",
						[
							">=",
							[
								"coalesce",
								["get", "ratio"],
								0
							],
							4 / 3
						],
						2,
						.8
					]
				}
			},
			{
				id: "miros-verde-cartier-nume",
				type: "symbol",
				source: "smell-green",
				filter: [
					"all",
					[
						"==",
						["get", "kind"],
						"district"
					],
					[
						">=",
						[
							"coalesce",
							["get", "ratio"],
							0
						],
						4 / 3
					]
				],
				layout: {
					"text-field": [
						"concat",
						["get", "name"],
						" ",
						["to-string", ["round", ["get", "downwind_pct"]]],
						"%"
					],
					"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
					"text-size": 18,
					"text-variable-anchor": [
						"left",
						"right",
						"top",
						"bottom"
					],
					"text-radial-offset": 1.7,
					"text-justify": "auto",
					"text-max-width": 12,
					"text-allow-overlap": !1,
					"text-optional": !1
				},
				paint: {
					"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
					"text-halo-color": e.palette.bg,
					"text-halo-width": 1.6
				}
			},
			{
				id: "miros-verde-nume",
				type: "symbol",
				source: "smell-green",
				minzoom: 11,
				filter: [
					"all",
					[
						"==",
						["get", "kind"],
						"wood"
					],
					[
						"!=",
						["get", "name"],
						null
					]
				],
				layout: {
					"text-field": ["get", "name"],
					"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
					"text-size": 11,
					"text-optional": !0,
					"text-max-width": 8,
					"text-padding": 160,
					"symbol-avoid-edges": !0
				},
				paint: {
					"text-color": n,
					"text-halo-color": e.palette.bg,
					"text-halo-width": 1.4
				}
			}
		];
	},
	legend: () => [{
		label: {
			ro: `padure cartata in OSM (verde, contur punctat: ${M.hypothesis.ro})`,
			en: `wood mapped in OSM (green, dashed outline: ${M.hypothesis.en})`
		},
		color: nr,
		kind: "fill"
	}, {
		label: {
			ro: "cerc = cât din orele de zi vântul bate dinspre cea mai apropiată pădure (aria după procent; vânt uniform = 12,5 %)",
			en: "circle = how much of the daytime hours the wind blows from the nearest wood (area follows the share; an even wind = 12.5%)"
		},
		color: rr,
		kind: "point"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:miros-verde-cartier") continue;
			let e = n.properties;
			t.has(e.name) || t.set(e.name, {
				id: e.name,
				name: e.name,
				wood: e.wood,
				dist_m: e.dist_m,
				from_to: e.from_to,
				downwind_pct: e.downwind_pct,
				ratio: e.ratio
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Cartierele din zona vizibilă: cea mai apropiată pădure și cât din orele de zi bate vântul dinspre ea (ipoteză, nu măsurătoare)",
			en: "Neighborhoods in view: the nearest wood and how much of the daytime the wind blows from it (a hypothesis, not a measurement)"
		},
		columns: [
			{
				key: "name",
				label: {
					ro: "Cartier",
					en: "Neighborhood"
				}
			},
			{
				key: "wood",
				label: {
					ro: "Cea mai apropiata padure",
					en: "Nearest wood"
				}
			},
			{
				key: "dist_m",
				label: {
					ro: "Distanta (m)",
					en: "Distance (m)"
				},
				format: "number"
			},
			{
				key: "from_to",
				label: {
					ro: "Directia padurii",
					en: "Direction of the wood"
				}
			},
			{
				key: "downwind_pct",
				label: {
					ro: "% din orele de zi, vant dinspre padure",
					en: "% of daytime hours, wind from the wood"
				},
				format: "number"
			}
		],
		rows: [...e].sort((e, t) => Number(t.downwind_pct ?? -1) - Number(e.downwind_pct ?? -1))
	}),
	stats: (e) => [{
		label: {
			ro: "Cartiere cu o padure pe 3 km",
			en: "Neighborhoods with a wood within 3 km"
		},
		value: e.filter((e) => e.downwind_pct != null).length
	}, {
		label: {
			ro: "Cartiere fără pădure pe 3 km (nimic spus)",
			en: "Neighborhoods with no wood within 3 km (nothing said)"
		},
		value: e.filter((e) => e.downwind_pct == null).length
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} cartiere cu o pădure pe 3 km, ipoteză după vântul real; ${e[1].value} fără pădure în rază, despre care harta nu spune nimic.` : `${t.name.en}: ${e[0].value} neighbourhoods have a wood within 3 km, a hypothesis after the real wind; ${e[1].value} have none in range, and the map says nothing about them.`
}, ar = "#E69F00", or = "#009E73", sr = {
	...ir,
	id: "miros-goluri",
	engine: "g4-environment",
	title: {
		ro: "Unde nu e nimic înregistrat",
		en: "Where nothing is recorded"
	},
	question: {
		ro: "Unde nu are harta nicio sursă de miros și nicio pădure?",
		en: "Where does the map hold no smell source and no wood?"
	},
	layers: (e) => {
		let t = (e.layers ?? {}).patterns?.noData, n = ir.layers(e).filter((e) => /^miros-verde-(padure|nume)$/.test(e.id)).map((e) => ({
			...e,
			id: e.id.replace("miros-verde", "miros-goluri")
		}));
		return [{
			id: "miros-goluri-gol",
			type: "fill",
			source: "smell-green",
			filter: [
				"==",
				["get", "kind"],
				"gap"
			],
			paint: t ? {
				"fill-pattern": t,
				"fill-opacity": .9
			} : {
				"fill-color": ar,
				"fill-opacity": e.mode === "dark" ? .16 : .38,
				"fill-outline-color": ar
			}
		}, ...n];
	},
	legend: () => [{
		label: {
			ro: M["nothing recorded"].ro,
			en: M["nothing recorded"].en
		},
		color: ar,
		kind: "fill"
	}, {
		label: {
			ro: "pădure cartată în OpenStreetMap",
			en: "wood mapped in OpenStreetMap"
		},
		color: or,
		kind: "fill"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties;
			n.layer.id === "od:miros-goluri-padure" && e.id && !t.has(e.id) && t.set(e.id, {
				id: e.id,
				name: e.name ?? null,
				area_ha: e.area_ha ?? null,
				what: "wood"
			}), n.layer.id === "od:miros-goluri-gol" && !t.has("gap") && t.set("gap", {
				id: "gap",
				name: null,
				area_ha: null,
				what: "nothing recorded"
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Pădurile cartate din zona vizibilă și zonele fără nimic înregistrat (lipsa din date nu e lipsa mirosului)",
			en: "The mapped woods in view and the areas with nothing recorded (absence in the data is not absence of smell)"
		},
		columns: [
			{
				key: "what",
				label: {
					ro: "Ce este",
					en: "What it is"
				}
			},
			{
				key: "name",
				label: {
					ro: "Nume",
					en: "Name"
				}
			},
			{
				key: "area_ha",
				label: {
					ro: "Suprafață (ha)",
					en: "Area (ha)"
				},
				format: "number"
			}
		],
		rows: [...e].sort((e, t) => Number(t.area_ha ?? -1) - Number(e.area_ha ?? -1))
	}),
	stats: (e) => [{
		label: {
			ro: "Păduri cartate în zona vizibilă",
			en: "Mapped woods in view"
		},
		value: e.filter((e) => e.what === "wood").length
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} păduri cartate în zona vizibilă; zonele hașurate nu au nimic înregistrat în date, ceea ce nu înseamnă aer curat.` : `${t.name.en}: ${e[0].value} mapped woods in view; the hatched areas have nothing recorded in the data, which does not mean clean air.`
}, cr = [
	"coalesce",
	["get", "old"],
	["get", "hu"],
	["get", "de"],
	""
], lr = {
	id: "nume",
	engine: "g1-data",
	title: {
		ro: "Celelalte nume ale orașului",
		en: "The city's other names"
	},
	question: {
		ro: "Cum se mai numesc străzile și locurile?",
		en: "What else are the streets and places called?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["names"],
	credits: () => ["osm"],
	limits: {
		ro: "Doar ce au scris cartografii în OpenStreetMap: numele vechi (old_name) acolo unde le știau, apoi cel maghiar și cel german. Numele maghiar al unei străzi e adesea traducerea folosită azi, nu un nume istoric.",
		en: "Only what mappers wrote in OpenStreetMap: the old name (old_name) where they knew it, then the Hungarian and the German one. A street's Hungarian name is often today's translation, not a historic name."
	},
	layers: (e) => [{
		id: "nume-strazi",
		type: "symbol",
		source: "names",
		minzoom: 14,
		filter: [
			"==",
			["get", "kind"],
			"street"
		],
		layout: {
			"symbol-placement": "line",
			"text-field": [
				"format",
				["get", "name"],
				{},
				"\n",
				{},
				cr,
				{ "font-scale": .85 }
			],
			"text-font": ["Noto Sans Italic"],
			"text-size": 12,
			"symbol-spacing": 420
		},
		paint: {
			"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
			"text-halo-color": e.palette.bg,
			"text-halo-width": 1.4
		}
	}, {
		id: "nume-locuri",
		type: "symbol",
		source: "names",
		minzoom: 13,
		filter: [
			"!=",
			["get", "kind"],
			"street"
		],
		layout: {
			"text-field": [
				"format",
				["get", "name"],
				{},
				"\n",
				{},
				cr,
				{ "font-scale": .85 }
			],
			"text-font": ["Noto Sans Italic"],
			"text-size": 12,
			"text-max-width": 14,
			"text-optional": !0
		},
		paint: {
			"text-color": e.ui?.["accent-secondary"] ?? e.palette.ink,
			"text-halo-color": e.palette.bg,
			"text-halo-width": 1.4
		}
	}],
	legend: (e) => [{
		label: {
			ro: "numele de azi, sub el numele vechi sau bilingv",
			en: "today's name, under it the old or bilingual one"
		},
		color: e.palette.ink
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (!n.layer.id.startsWith("od:nume")) continue;
			let e = n.properties;
			t.set(String(e.name), {
				id: String(e.name),
				name: e.name ?? null,
				old: e.old ?? null,
				hu: e.hu ?? null,
				de: e.de ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Numele din zona vizibila",
			en: "The names in view"
		},
		columns: [
			{
				key: "name",
				label: {
					ro: "Azi",
					en: "Today"
				}
			},
			{
				key: "old",
				label: {
					ro: "Vechi",
					en: "Old"
				}
			},
			{
				key: "hu",
				label: {
					ro: "Maghiara",
					en: "Hungarian"
				}
			},
			{
				key: "de",
				label: {
					ro: "Germana",
					en: "German"
				}
			}
		],
		rows: [...e].sort((e, t) => String(e.name).localeCompare(String(t.name)))
	}),
	stats: (e) => [{
		label: {
			ro: "Nume in zona vizibila",
			en: "Names in view"
		},
		value: e.length
	}, {
		label: {
			ro: "Cu nume vechi",
			en: "With an old name"
		},
		value: e.filter((e) => e.old).length
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}, in zona vizibila: ${e[0].value} locuri cu un alt nume in OSM, ${e[1].value} cu un nume vechi.` : `${t.name.en}, in view: ${e[0].value} places with another name in OSM, ${e[1].value} with an old name.`
}, ur = [
	"w/541159820",
	"w/541159821",
	"w/541159822"
], dr = {
	id: "nume-inzel",
	engine: "g1-data",
	title: {
		ro: "Pârâul Inzel",
		en: "The Inzel stream"
	},
	question: {
		ro: "Cum se numește pârâul din chei?",
		en: "What is the gorge's stream called?"
	},
	helper: !0,
	appliesTo: ["oras", "zona"],
	requires: ["rivers"],
	credits: () => ["osm"],
	layers: () => [{
		id: "nume-inzel",
		type: "symbol",
		source: "rivers",
		filter: [
			"in",
			["get", "id"],
			["literal", ur]
		],
		layout: {
			"symbol-placement": "line",
			"symbol-spacing": 4e3,
			"text-field": "Inzel",
			"text-font": ["Cormorant SemiBold Italic"],
			"text-size": 19,
			"text-letter-spacing": .06,
			"text-max-angle": 30
		},
		paint: {
			"text-color": "#2f6f9f",
			"text-halo-color": "#fbf6ea",
			"text-halo-width": 2
		}
	}],
	legend: () => [],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Pârâu",
			en: "Stream"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? "Pârâul Inzel." : "The Inzel stream."
};
function fr(e) {
	return e.nearZoom > e.farZoom && e.farSaturation !== e.saturation ? [
		"interpolate",
		["linear"],
		["zoom"],
		e.farZoom,
		e.farSaturation,
		e.nearZoom,
		e.saturation
	] : e.saturation;
}
var pr = {
	id: "ortofoto",
	engine: "g3-terrain",
	title: {
		ro: "Din aer: ortofoto pe relief",
		en: "From the air: orthophoto on the relief"
	},
	question: {
		ro: "Cum arată locul de sus, pe relieful lui real?",
		en: "What does the place look like from above, on its real relief?"
	},
	appliesTo: [
		"zona",
		"oras",
		"comuna"
	],
	requires: ["ortho", "terrain"],
	credits: () => ["mapn-ortho"],
	terrain: 1,
	layers: (e) => [{
		id: "ortofoto",
		type: "raster",
		source: "ortho",
		paint: {
			"raster-opacity": 1,
			"raster-fade-duration": 200,
			"raster-contrast": l(e).imagery.contrast,
			"raster-saturation": fr(l(e).imagery),
			"raster-brightness-max": l(e).imagery.brightnessMax
		}
	}],
	legend: () => [{
		label: {
			ro: "ortofoto MApN 1:5000 (1,5 m, 2017-2020) drapat pe relief, fără exagerare",
			en: "MApN 1:5000 orthophoto (1.5 m, 2017-2020) draped on the relief, no exaggeration"
		},
		color: "#5a7a4a",
		kind: "fill"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Imaginea nu are obiecte de listat; sursa si data zborului sunt in credite",
			en: "The image has no objects to list; the source and the flight dates are in the credits"
		},
		columns: [],
		rows: []
	}),
	stats: () => [{
		label: {
			ro: "Rezolutia la sol",
			en: "Ground resolution"
		},
		value: 1.5,
		unit: "m"
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro} de sus: ortofoto la 1,5 m pe relieful real.` : `${t.name.en} from above: a 1.5 m orthophoto on the real relief.`
}, mr = 11.8, hr = {
	id: "ortofoto-lin",
	engine: "g3-terrain",
	title: {
		ro: "Ortofoto MApN, de aproape",
		en: "MApN orthophoto, close in"
	},
	question: {
		ro: "Cum arată traseul din aer?",
		en: "What does the trail look like from the air?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["ortho-mapn"],
	credits: () => ["mapn-ortho"],
	layers: () => [{
		id: "ortofoto-lin",
		type: "raster",
		source: "ortho-mapn",
		minzoom: mr,
		paint: {
			"raster-fade-duration": 300,
			"raster-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				mr,
				0,
				12.8,
				1
			],
			"raster-saturation": -.1
		}
	}],
	legend: () => [{
		label: {
			ro: "ortofoto MApN 1:5000 (1,5 m, 2017-2020)",
			en: "MApN 1:5000 orthophoto (1.5 m, 2017-2020)"
		},
		color: "#5a7a4a",
		kind: "fill"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Imaginea nu are obiecte de listat",
			en: "The image has no objects to list"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro} din aer.` : `${t.name.en} from the air.`
}, gr = {
	id: "osm-verde",
	engine: "g3-terrain",
	title: {
		ro: "Spatii verzi cartate in OSM",
		en: "Green areas mapped in OSM"
	},
	question: {
		ro: "Unde sunt spatiile verzi cartate in OpenStreetMap?",
		en: "Where are the green areas mapped in OpenStreetMap?"
	},
	appliesTo: ["oras"],
	requires: ["green"],
	credits: () => ["osm"],
	certainty: "likely",
	limits: {
		ro: "Parcuri, grădini publice, terenuri de sport și de agrement din OpenStreetMap; arată cartarea, nu parcuri noi, iar OSM nu e complet.",
		en: "Parks, public gardens, sports and leisure grounds from OpenStreetMap; it shows mapping, not new parks, and OSM is not complete."
	},
	layers: () => [{
		id: "osm-verde-fill",
		type: "fill",
		source: "green",
		filter: [
			"==",
			["get", "uat"],
			"cluj-napoca"
		],
		paint: {
			"fill-color": _,
			"fill-opacity": .75
		}
	}, {
		id: "osm-verde-contur",
		type: "line",
		source: "green",
		filter: [
			"==",
			["get", "uat"],
			"cluj-napoca"
		],
		paint: {
			"line-color": Le,
			"line-width": .8
		}
	}],
	legend: () => [{
		label: {
			ro: "Cartat in OpenStreetMap",
			en: "Mapped in OpenStreetMap"
		},
		color: _,
		kind: "fill"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Spatii verzi cartate",
			en: "Mapped green areas"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: spatiile verzi cartate in OpenStreetMap.` : `${t.name.en}: the green areas mapped in OpenStreetMap.`
}, _r = {
	id: "osm-verde-ani",
	engine: "g1-data",
	title: {
		ro: "Spatii verzi cartate in OSM, pe ani",
		en: "Green areas mapped in OSM, by year"
	},
	question: {
		ro: "Cand au aparut spatiile verzi pe harta OpenStreetMap?",
		en: "When did the green areas appear on the OpenStreetMap map?"
	},
	appliesTo: ["oras"],
	requires: ["green"],
	epochs: {
		field: "year",
		values: Array.from({ length: 19 }, (e, t) => 2008 + t),
		label: {
			ro: "Spații verzi cartate până la sfârșitul anului",
			en: "Green areas mapped by the end of the year"
		}
	},
	credits: () => ["osm"],
	certainty: "likely",
	limits: {
		ro: "Anul primei versiuni cu eticheta verde (parc, grădină publică, teren de sport și de agrement), din istoricul OpenStreetMap al fiecărui obiect; arată cartarea, nu parcuri noi, iar OSM nu e complet.",
		en: "The year of the first version with a green tag (park, public garden, sports and leisure ground), from each object's OpenStreetMap history; it shows mapping, not new parks, and OSM is not complete."
	},
	helper: !0,
	layers: () => [],
	legend: () => [{
		label: {
			ro: "Cartat în OpenStreetMap până în anul arătat",
			en: "Mapped in OpenStreetMap by the year shown"
		},
		color: _,
		kind: "fill"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Spatii verzi cartate",
			en: "Mapped green areas"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: spatiile verzi cartate in OpenStreetMap, pe ani.` : `${t.name.en}: the green areas mapped in OpenStreetMap, by year.`
}, vr = {
	light: Te,
	dark: "#ffb454"
}, yr = {
	light: "#5b3d1f",
	dark: "#f2d29b"
}, br = [
	"all",
	[
		"==",
		["geometry-type"],
		"Point"
	],
	[
		"in",
		["get", "family"],
		["literal", ["bread", "malt"]]
	]
], xr = {
	id: "paine-ursus",
	engine: "g4-environment",
	title: {
		ro: "Mirosul pâinii și al berii",
		en: "The smell of bread and beer"
	},
	question: {
		ro: "De unde ar putea veni mirosul de paine proaspata?",
		en: "Where could the smell of fresh bread come from?"
	},
	appliesTo: ["oras"],
	requires: ["smells"],
	credits: () => ["osm"],
	limits: {
		ro: "Brutăriile și cofetăriile sunt locuri cartate în OpenStreetMap, nu surse măsurate de miros: nu știm care coace pe loc la ora cutare, iar nicio măsurătoare de miros nu există. Ursus e istoric (producția s-a mutat în 2010), din presă.",
		en: "The bakeries and pastry shops are places mapped in OpenStreetMap, not measured sources of smell: we do not know which one bakes on site at a given hour, and no smell was measured. Ursus is historic (production moved in 2010), from press reports."
	},
	cartoucheNote: {
		ro: "Surse posibile de miros (presupuse, nemasurate)",
		en: "Possible sources of smell (assumed, not measured)"
	},
	certainty: "hypothetical",
	layers: (e) => [{
		id: "paine-ursus-halo",
		type: "circle",
		source: "smells",
		filter: br,
		paint: {
			"circle-color": vr[e.mode],
			"circle-radius": [
				"interpolate",
				["linear"],
				["zoom"],
				11,
				3,
				16,
				12
			],
			"circle-blur": 1,
			"circle-opacity": .35
		}
	}, {
		id: "paine-ursus",
		type: "circle",
		source: "smells",
		filter: br,
		paint: {
			"circle-color": [
				"match",
				["get", "family"],
				"malt",
				"rgba(0,0,0,0)",
				vr[e.mode]
			],
			"circle-radius": [
				"interpolate",
				["linear"],
				["zoom"],
				11,
				[
					"match",
					["get", "family"],
					"malt",
					11,
					1.8
				],
				16,
				[
					"match",
					["get", "family"],
					"malt",
					11,
					5
				]
			],
			"circle-stroke-color": [
				"match",
				["get", "family"],
				"malt",
				yr[e.mode],
				e.palette.bg
			],
			"circle-stroke-width": [
				"match",
				["get", "family"],
				"malt",
				2,
				.6
			]
		}
	}],
	legend: (e) => [
		{
			label: {
				ro: "brutarie sau cofetarie cartata (sursa posibila)",
				en: "bakery or pastry shop mapped (a possible source)"
			},
			color: vr[e.mode],
			kind: "point"
		},
		{
			label: {
				ro: "fosta fabrică Ursus, până în 2010 (istoric)",
				en: "the former Ursus brewery, until 2010 (historic)"
			},
			color: yr[e.mode],
			kind: "point"
		},
		{
			label: {
				ro: "presupus, nemasurat",
				en: "assumed, not measured"
			},
			color: e.palette.ink,
			kind: "point"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties;
			n.layer.id === "od:paine-ursus" && !t.has(String(e.id)) && t.set(String(e.id), {
				id: String(e.id),
				family: String(e.family),
				name: e.name_en ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Locurile din zona vizibila de unde ar putea veni mirosul (presupuse)",
			en: "Places in view a smell could come from (assumed)"
		},
		columns: [{
			key: "name",
			label: {
				ro: "Loc",
				en: "Place"
			}
		}, {
			key: "family",
			label: {
				ro: "Tip",
				en: "Kind"
			}
		}],
		rows: e.map((e) => ({
			...e,
			family: e.family === "malt" ? t === "ro" ? "istoric" : "historic" : t === "ro" ? "brutarie / cofetarie" : "bakery / pastry shop",
			name: e.name ?? (t === "ro" ? "fara nume" : "unnamed")
		}))
	}),
	stats: (e) => [{
		label: {
			ro: "Brutării și cofetării în zona vizibilă",
			en: "Bakeries and pastry shops in view"
		},
		value: e.filter((e) => e.family === "bread").length
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} brutării și cofetării cartate în zona vizibilă, surse posibile de miros (presupuse).` : `${t.name.en}: ${e[0].value} bakeries and pastry shops mapped in view, possible sources of smell (assumed).`
}, Sr = {
	id: "partii",
	engine: "g5-people",
	title: {
		ro: "Pârtiile de schi (OSM)",
		en: "Ski runs (OSM)"
	},
	question: {
		ro: "Unde se schiază în jurul Clujului?",
		en: "Where do people ski around Cluj-Napoca?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["ski"],
	credits: () => ["osm"],
	layers: () => [
		{
			id: "partii-casing",
			type: "line",
			source: "ski",
			filter: [
				"==",
				["get", "kind"],
				"piste"
			],
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": "#3d4650",
				"line-width": [
					"interpolate",
					["linear"],
					["zoom"],
					10,
					2.5,
					15,
					8
				]
			}
		},
		{
			id: "partii",
			type: "line",
			source: "ski",
			filter: [
				"==",
				["get", "kind"],
				"piste"
			],
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": "#ffffff",
				"line-width": [
					"interpolate",
					["linear"],
					["zoom"],
					10,
					1.2,
					15,
					5
				]
			}
		},
		{
			id: "partii-instalatii",
			type: "line",
			source: "ski",
			filter: [
				"==",
				["get", "kind"],
				"lift"
			],
			paint: {
				"line-color": "#13202a",
				"line-width": 1.4,
				"line-dasharray": [.5, 2]
			}
		}
	],
	legend: () => [{
		label: {
			ro: "pârtie (OSM)",
			en: "ski run (OSM)"
		},
		color: "#ffffff",
		kind: "line"
	}, {
		label: {
			ro: "instalație de transport pe cablu",
			en: "ski lift"
		},
		color: "#13202a",
		kind: "dashed"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Pârtii",
			en: "Ski runs"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: pârtiile din jur.` : `${t.name.en}: the ski runs around.`
}, Cr = {
	id: "recensamant",
	engine: "g1-data",
	title: {
		ro: "Recensamant fata de model",
		en: "Census against the model"
	},
	question: {
		ro: "Unde gresesc hartile globale de populatie?",
		en: "Where do the global population maps go wrong?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["census-grid"],
	credits: () => ["eurostat-census", "ghsl-pop"],
	limits: {
		ro: "Recensământul 2021 pe grila de 1 km a Eurostat (măsurat) și modelul GHS-POP 2025 (estimat) adunat pe aceleași celule. Două momente diferite (2021, 2025) și o grilă grosieră: diferența arată unde modelul pierde un cartier nou sau pune oameni unde nu sunt, nu o eroare exactă pe stradă.",
		en: "The 2021 census on Eurostat's 1 km grid (measured) and the GHS-POP 2025 model (estimated) summed on the same cells. Two moments (2021, 2025) and a coarse grid: the gap shows where the model misses a new neighborhood or puts people where there are none, not an exact error by street."
	},
	layers: (e) => [{
		id: "recensamant",
		type: "fill",
		source: "census-grid",
		paint: {
			"fill-color": [
				"case",
				[
					"any",
					[
						"==",
						["get", "gap_pct"],
						null
					],
					[
						"<",
						[
							"coalesce",
							["get", "census"],
							0
						],
						100
					]
				],
				Pe,
				[
					"interpolate",
					["linear"],
					["get", "gap_pct"],
					-80,
					Me,
					0,
					e.palette.bg,
					80,
					je
				]
			],
			"fill-opacity": .6
		}
	}, {
		id: "recensamant-contur",
		type: "line",
		source: "census-grid",
		paint: {
			"line-color": e.ui?.["border-strong"] ?? e.palette.ink,
			"line-width": .6,
			"line-opacity": .6
		}
	}],
	legend: () => [
		{
			label: {
				ro: "modelul pune prea putini oameni",
				en: "the model puts too few people"
			},
			color: Me,
			kind: "fill"
		},
		{
			label: {
				ro: "modelul pune prea multi oameni",
				en: "the model puts too many people"
			},
			color: je,
			kind: "fill"
		},
		{
			label: {
				ro: "sub 100 de locuitori la recensământ",
				en: "under 100 people at the census"
			},
			color: Pe,
			kind: "fill"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (!n.layer.id.startsWith("od:recensamant")) continue;
			let e = n.properties;
			t.set(String(e.id), {
				id: String(e.id),
				census: e.census ?? null,
				model: e.model ?? null,
				gap_pct: e.gap_pct ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Celulele de 1 km din zona vizibila",
			en: "The 1 km cells in view"
		},
		columns: [
			{
				key: "census",
				label: {
					ro: "Recensamant 2021",
					en: "Census 2021"
				},
				format: "number"
			},
			{
				key: "model",
				label: {
					ro: "Model GHS-POP",
					en: "GHS-POP model"
				},
				format: "number"
			},
			{
				key: "gap_pct",
				label: {
					ro: "Diferenta (%)",
					en: "Gap (%)"
				},
				format: "number"
			}
		],
		rows: [...e].sort((e, t) => Number(t.census ?? 0) - Number(e.census ?? 0))
	}),
	stats: (e) => {
		let t = e.reduce((e, t) => e + Number(t.census ?? 0), 0), n = e.reduce((e, t) => e + Number(t.model ?? 0), 0);
		return [{
			label: {
				ro: "Oameni la recensamant, in zona vizibila",
				en: "People at the census, in view"
			},
			value: t
		}, {
			label: {
				ro: "Oameni după model, pe aceleași celule",
				en: "People by the model, on the same cells"
			},
			value: Math.round(n)
		}];
	},
	story: (e, t, n) => n === "ro" ? `${t.name.ro}, in zona vizibila: recensamantul numara ${Number(e[0].value).toLocaleString("ro-RO")} de oameni, modelul ${Number(e[1].value).toLocaleString("ro-RO")}.` : `${t.name.en}, in view: the census counts ${Number(e[0].value).toLocaleString("en-US")} people, the model ${Number(e[1].value).toLocaleString("en-US")}.`
}, wr = {
	ro: [
		"N",
		"NE",
		"E",
		"SE",
		"S",
		"SV",
		"V",
		"NV"
	],
	en: [
		"N",
		"NE",
		"E",
		"SE",
		"S",
		"SW",
		"W",
		"NW"
	]
}, Tr = {
	id: "relief",
	engine: "g3-terrain",
	title: {
		ro: "Relieful",
		en: "Terrain"
	},
	question: {
		ro: "Pe ce sta orasul?",
		en: "What does the city stand on?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["terrain"],
	credits: (e) => [e.sources.terrain?.credit ?? "terrain"],
	terrain: 1.3,
	recipe: {
		kind: "terrain",
		caption: {
			ro: "Un tile de teren pe drumul lui spre harta",
			en: "One terrain tile on its way to the map"
		},
		steps: [
			{
				ro: "Inaltimi",
				en: "Heights"
			},
			{
				ro: "+ Culoare",
				en: "+ Color"
			},
			{
				ro: "+ Umbrire",
				en: "+ Hillshade"
			}
		]
	},
	layers: (e) => [{
		id: "relief-umbra",
		type: "hillshade",
		source: "terrain",
		paint: {
			"hillshade-exaggeration": e.mode === "dark" ? .35 : .5,
			"hillshade-shadow-color": e.fx?.hillshade?.shadow || (e.mode === "dark" ? "#000000" : "#5b6170"),
			"hillshade-highlight-color": e.fx?.hillshade?.highlight || (e.mode === "dark" ? [
				"interpolate",
				["linear"],
				["zoom"],
				15,
				"#3a4356",
				17,
				"#5d7290"
			] : "#ffffff"),
			"hillshade-accent-color": e.fx?.hillshade?.accent || (e.mode === "dark" ? "#0b0e18" : "#9aa3b5")
		}
	}],
	legend: (e) => {
		let t = e.fx?.relief?.mode;
		return t === "slope" ? r.map(([e, t], n) => ({
			label: {
				ro: `panta ${n ? r[n - 1][0] : 0}-${e === 90 ? "90" : e} grade`,
				en: `slope ${n ? r[n - 1][0] : 0}-${e === 90 ? "90" : e} degrees`
			},
			color: t,
			kind: "fill"
		})) : t === "aspect" ? [...a.map((e, t) => ({
			label: {
				ro: `orientat spre ${wr.ro[t]}`,
				en: `facing ${wr.en[t]}`
			},
			color: e,
			kind: "fill"
		})), {
			label: {
				ro: "plat",
				en: "flat"
			},
			color: u,
			kind: "fill"
		}] : t === "aspect-slope" ? [{
			label: {
				ro: "culoarea = orientarea, intensitatea = panta",
				en: "color = direction, strength = steepness"
			},
			color: a[4],
			kind: "fill"
		}, {
			label: {
				ro: "plat",
				en: "flat"
			},
			color: u,
			kind: "fill"
		}] : t === "contours" ? [{
			label: {
				ro: "curbe de nivel (10 m de aproape, mai rare de departe)",
				en: "contours (10 m close, sparser further out)"
			},
			color: "#8c6848",
			kind: "line"
		}, {
			label: {
				ro: "curba principala, la a cincea",
				en: "index contour, every fifth"
			},
			color: "#5c4028",
			kind: "line"
		}] : t === "tri" ? [{
			label: {
				ro: "teren neted",
				en: "smooth ground"
			},
			color: "#fff7ec",
			kind: "fill"
		}, {
			label: {
				ro: "teren accidentat (TRI 25 m+)",
				en: "rugged ground (TRI 25 m+)"
			},
			color: "#7f0000",
			kind: "fill"
		}] : t === "tpi" ? [{
			label: {
				ro: "creste, deasupra imprejurimilor",
				en: "ridges, above their surroundings"
			},
			color: "#a6611a",
			kind: "fill"
		}, {
			label: {
				ro: "vai, sub imprejurimi",
				en: "valleys, below their surroundings"
			},
			color: "#016690",
			kind: "fill"
		}] : t === "curvature" ? [{
			label: {
				ro: "convex (muchii)",
				en: "convex (edges)"
			},
			color: "#ffffff",
			kind: "fill"
		}, {
			label: {
				ro: "concav (scobituri)",
				en: "concave (hollows)"
			},
			color: "#202020",
			kind: "fill"
		}] : t === "tanaka" ? [{
			label: {
				ro: "curbe luminate spre nord-vest (Tanaka)",
				en: "contours lit from the north-west (Tanaka)"
			},
			color: "#ffffff",
			kind: "line"
		}, {
			label: {
				ro: "curbe in umbra",
				en: "contours in shadow"
			},
			color: "#14141e",
			kind: "line"
		}] : t === "hexes" ? [{
			label: {
				ro: "aceleași înălțimi pe hexagoane: fiecare o fațetă luminată dinspre nord-vest după panta ei",
				en: "the same heights as hexagons: each a facet lit from the north-west by its slope"
			},
			color: "#e4ded0",
			kind: "fill"
		}] : t === "cs" ? [
			{
				label: {
					ro: "scobituri și văi (concav)",
					en: "hollows and valleys (concave)"
				},
				color: "#2c7bb6",
				kind: "fill"
			},
			{
				label: {
					ro: "creste și muchii (convex)",
					en: "crests and ridges (convex)"
				},
				color: "#c8402c",
				kind: "fill"
			},
			{
				label: {
					ro: "mai inchis = mai abrupt (relief CS)",
					en: "darker = steeper (CS relief)"
				},
				color: "#595959",
				kind: "fill"
			}
		] : t === "svf" ? [{
			label: {
				ro: "vede mult cer (creste, platouri)",
				en: "sees much sky (crests, plateaus)"
			},
			color: "#ffffff",
			kind: "fill"
		}, {
			label: {
				ro: "inchis (vai adanci, chei)",
				en: "enclosed (deep valleys, gorges)"
			},
			color: "#303030",
			kind: "fill"
		}] : t === "hachures" ? [{
			label: {
				ro: "hasuri pe directia pantei, mai dese unde e abrupt (Imhof)",
				en: "hachures down the slope, denser where steep (Imhof)"
			},
			color: "#46321e",
			kind: "line"
		}] : t === "swiss" ? [{
			label: {
				ro: "umbrire elvetiana: vai albastrui, inaltimi calde",
				en: "Swiss shading: bluish valleys, warm heights"
			},
			color: "#b8c8d0",
			kind: "fill"
		}, {
			label: {
				ro: "lumina din nord-vest",
				en: "light from the north-west"
			},
			color: "#f0e6c8",
			kind: "fill"
		}] : t === "geomorphons" ? n.map((e) => ({
			label: e.name,
			color: e.color,
			kind: "fill"
		})) : [{
			label: {
				ro: "umbrirea reliefului (3D)",
				en: "hillshade (3D terrain)"
			},
			color: e.mode === "dark" ? "#3a4356" : "#9aa3b5"
		}];
	},
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Relieful nu are lista: terenul se descrie prin punctele de vedere (modulul Vederea).",
			en: "Terrain has no list: the ground is described through the viewpoints (Sight module)."
		},
		columns: [{
			key: "label",
			label: {
				ro: "-",
				en: "-"
			}
		}],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: relieful in 3D, din date deschise de elevatie.` : `${t.name.en}: the terrain in 3D, from open elevation data.`
}, Er = {
	...Tr,
	id: "relief-real",
	terrain: 1,
	title: {
		ro: "Relief, la scară reală",
		en: "Relief, at real scale"
	}
}, Dr = {
	ro: [
		"Nu include pantele, programul si capacitatea (o scoala mare si un cabinet mic conteaza la fel).",
		"Locurile sunt cele cartate in OpenStreetMap; locuitorii pe cartier sunt estimati din celulele de 100 m GHSL 2025, nu din recensamant (in Cluj estimarea iese peste recensamantul din 2021), iar cartierele sunt aproximative.",
		"Mersul pana la cel mai apropiat e mediana pe locuitori, la 4,5 km/h pe reteaua OSM: o estimare, nu o harta oficiala."
	],
	en: [
		"It leaves out slopes, opening hours and capacity (a big school and a small practice count the same).",
		"The places are those mapped in OpenStreetMap; the residents per neighborhood are estimated from GHSL 2025 100 m cells, not from a census (in Cluj the estimate is above the 2021 census), and the neighborhoods are approximate.",
		"The walk to the nearest one is the median over the residents, at 4.5 km/h on the OSM network: an estimate, not an official map."
	]
};
function Or(e) {
	let t = [
		"match",
		["get", "kind"],
		...e.kinds.flatMap((e) => [e.key, e.color]),
		"#8a8f98"
	], n = (t, n) => e.kinds.find((e) => e.key === t)?.label[n] ?? String(t ?? ""), r = [
		"==",
		["get", "cat"],
		e.cat
	];
	return {
		id: e.id,
		engine: e.engine,
		title: e.title,
		question: e.question,
		appliesTo: ["oras"],
		requires: ["services"],
		credits: () => ["osm", "ghsl-pop"],
		certainty: "likely",
		simulation: Dr,
		limits: e.limits,
		subunit: {
			metric: `${e.cat}_walk_min`,
			label: {
				ro: "minute pe jos pana la cel mai apropiat (cele mai departe intai)",
				en: "minutes on foot to the nearest one (the farthest first)"
			},
			unit: "min"
		},
		unitTable: {
			caption: {
				ro: `${e.noun.ro} pe cartiere`,
				en: `${e.noun.en} by neighborhood`
			},
			columns: [
				{
					metric: `${e.cat}_n`,
					label: {
						ro: "Cate sunt",
						en: "How many"
					}
				},
				{
					metric: "residents_est",
					label: {
						ro: "Locuitori (estimat)",
						en: "Residents (estimated)"
					}
				},
				{
					metric: `${e.cat}_per`,
					label: {
						ro: "Locuitori la una",
						en: "Residents per one"
					}
				},
				{
					metric: `${e.cat}_walk_min`,
					label: {
						ro: "Minute pe jos (mediana)",
						en: "Minutes on foot (median)"
					}
				}
			]
		},
		layers: (n) => [
			{
				id: `${e.id}-zone`,
				type: "line",
				source: "services",
				filter: [
					"==",
					["get", "cat"],
					`${e.cat}_zone`
				],
				paint: {
					"line-color": n.ui?.["text-primary"] ?? n.palette.ink,
					"line-width": .8,
					"line-opacity": l(n).serviceZones.enabled ? .35 : 0
				}
			},
			{
				id: e.id,
				type: "circle",
				source: "services",
				filter: r,
				paint: {
					"circle-color": t,
					"circle-radius": [
						"interpolate",
						["linear"],
						["zoom"],
						11,
						3,
						17,
						8
					],
					"circle-stroke-color": n.mode === "dark" ? n.palette.bg : n.ui?.["text-primary"] ?? n.palette.ink,
					"circle-stroke-width": 1.2
				}
			},
			{
				id: `${e.id}-nume`,
				type: "symbol",
				source: "services",
				minzoom: 15,
				filter: [
					"all",
					r,
					["has", "name"]
				],
				layout: {
					"text-field": ["get", "name"],
					"text-font": n.fonts?.labels ?? ["Noto Sans Regular"],
					"text-size": 11,
					"text-offset": [0, 1.1],
					"text-anchor": "top",
					"text-max-width": 9,
					"text-optional": !0
				},
				paint: {
					"text-color": n.ui?.["text-primary"] ?? n.palette.ink,
					"text-halo-color": n.palette.bg,
					"text-halo-width": 1.4
				}
			}
		],
		legend: (t) => [...e.kinds.map((e) => ({
			label: e.label,
			color: e.color,
			kind: "point"
		})), ...l(t).serviceZones.enabled ? [{
			label: {
				ro: "zona cea mai apropiata de fiecare (in linie dreapta)",
				en: "the zone nearest each one (straight line)"
			},
			color: t.ui?.["text-primary"] ?? t.palette.ink,
			kind: "line"
		}] : []],
		rows: (t) => {
			let n = /* @__PURE__ */ new Map();
			for (let r of t) {
				if (r.layer.id !== `od:${e.id}`) continue;
				let t = r.properties;
				n.has(String(t.id)) || n.set(String(t.id), {
					id: String(t.id),
					name: t.name ?? null,
					kind: t.kind ?? null
				});
			}
			return [...n.values()];
		},
		listView: (t, r) => ({
			caption: {
				ro: `${e.noun.ro} din zona vizibila`,
				en: `${e.noun.en} in view`
			},
			columns: [{
				key: "name",
				label: {
					ro: "Nume",
					en: "Name"
				}
			}, {
				key: "kindLabel",
				label: {
					ro: "Tip",
					en: "Kind"
				}
			}],
			rows: t.map((e) => ({
				...e,
				name: e.name ?? (r === "ro" ? "(fara nume in OSM)" : "(no name in OSM)"),
				kindLabel: n(e.kind, r)
			})).sort((e, t) => String(e.kindLabel).localeCompare(String(t.kindLabel)) || String(e.name).localeCompare(String(t.name)))
		}),
		stats: (t) => [{
			label: {
				ro: `${e.noun.ro} in zona vizibila`,
				en: `${e.noun.en} in view`
			},
			value: t.length
		}, ...e.kinds.map((e) => ({
			label: e.label,
			value: t.filter((t) => t.kind === e.key).length
		}))],
		distribution: (t, n, r) => e.kinds.map((e) => ({
			label: e.label[r],
			value: t.filter((t) => t.kind === e.key).length,
			color: e.color
		})).filter((e) => e.value > 0),
		story: (t, n, r) => {
			let i = t.slice(1).filter((e) => Number(e.value) > 0).map((e) => `${e.value} ${e.label[r].toLowerCase()}`).join(", ");
			return r === "ro" ? `${n.name.ro}: ${t[0].value} ${e.noun.ro.toLowerCase()} in zona vizibila${i ? ` (${i})` : ""}. Pe cartiere: cate sunt, locuitori la una si minutele pe jos pana la cel mai apropiat.` : `${n.name.en}: ${t[0].value} ${e.noun.en.toLowerCase()} in view${i ? ` (${i})` : ""}. By neighbourhood: how many, residents per one and the minutes on foot to the nearest one.`;
		}
	};
}
var kr = Or({
	id: "sanatate",
	engine: "g5-people",
	cat: "health",
	title: {
		ro: "Spitale si clinici",
		en: "Hospitals and clinics"
	},
	question: {
		ro: "Cat de departe e cel mai apropiat medic?",
		en: "How far is the nearest doctor?"
	},
	noun: {
		ro: "Locuri de sanatate",
		en: "Health places"
	},
	kinds: [
		{
			key: "hospital",
			label: {
				ro: "Spital",
				en: "Hospital"
			},
			color: "#d55e00"
		},
		{
			key: "clinic",
			label: {
				ro: "Clinica",
				en: "Clinic"
			},
			color: "#e69f00"
		},
		{
			key: "doctors",
			label: {
				ro: "Cabinet medical",
				en: "Doctor's practice"
			},
			color: "#cc79a7"
		}
	],
	limits: {
		ro: "Doar ce e cartat în OSM ca spital, clinică sau cabinet (amenity=hospital, clinic, doctors); farmaciile și stomatologiile nu intră. Cabinetele din blocuri lipsesc des, mai ales la periferie.",
		en: "Only what OSM maps as a hospital, clinic or practice (amenity=hospital, clinic, doctors); pharmacies and dentists are left out. Practices in apartment blocks are often missing, more so at the edges."
	}
}), Ar = {
	id: "satelit",
	engine: "g3-terrain",
	title: {
		ro: "Regiunea din satelit",
		en: "The region from a satellite"
	},
	question: {
		ro: "Cum arată regiunea de sus, pe relieful ei real?",
		en: "What does the region look like from above, on its real relief?"
	},
	appliesTo: [
		"zona",
		"oras",
		"comuna"
	],
	requires: ["s2", "terrain"],
	credits: () => ["copernicus-s2"],
	terrain: 1.5,
	layers: (e) => [{
		id: "satelit",
		type: "raster",
		source: "s2",
		paint: {
			"raster-opacity": 1,
			"raster-fade-duration": 200,
			"raster-contrast": l(e).imagery.contrast,
			"raster-saturation": fr(l(e).imagery),
			"raster-brightness-max": l(e).imagery.brightnessMax
		}
	}],
	legend: () => [{
		label: {
			ro: "Sentinel-2 culori reale (Copernicus, vara 2025, 20 m) drapat pe relief, fără exagerare",
			en: "Sentinel-2 true color (Copernicus, summer 2025, 20 m) draped on the relief, no exaggeration"
		},
		color: "#5a7a4a",
		kind: "fill"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Imaginea nu are obiecte de listat; sursa si datele scenelor sunt in credite",
			en: "The image has no objects to list; the source and the scene dates are in the credits"
		},
		columns: [],
		rows: []
	}),
	stats: () => [{
		label: {
			ro: "Rezolutia la sol",
			en: "Ground resolution"
		},
		value: 20,
		unit: "m"
	}],
	story: (e, t, n) => n === "ro" ? `Regiunea din jurul ${t.name.ro} din satelit, pe relieful real.` : `The region round ${t.name.en} from a satellite, on the real relief.`
}, jr = "#13202a", Mr = {
	id: "sectiune-chei",
	engine: "g3-terrain",
	title: {
		ro: "Linia profilului A-A′",
		en: "The profile line A-A′"
	},
	question: {
		ro: "Pe unde e tăiat profilul cheilor?",
		en: "Where is the gorge's profile cut?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["section-chei-line"],
	credits: () => ["laki"],
	layers: () => [
		{
			id: "sectiune-chei-halo",
			type: "line",
			source: "section-chei-line",
			filter: [
				"==",
				["get", "kind"],
				"line"
			],
			paint: {
				"line-color": "#ffffff",
				"line-width": 9,
				"line-opacity": .85
			}
		},
		{
			id: "sectiune-chei",
			type: "line",
			source: "section-chei-line",
			filter: [
				"==",
				["get", "kind"],
				"line"
			],
			paint: {
				"line-color": jr,
				"line-width": 5,
				"line-dasharray": [
					5,
					1.4,
					1,
					1.4
				]
			}
		},
		{
			id: "sectiune-chei-capete",
			type: "line",
			source: "section-chei-line",
			filter: [
				"in",
				["get", "kind"],
				["literal", ["tick", "arrow"]]
			],
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": jr,
				"line-width": 4
			}
		},
		{
			id: "sectiune-chei-litere",
			type: "symbol",
			source: "section-chei-line",
			filter: [
				"==",
				["get", "kind"],
				"end"
			],
			layout: {
				"text-field": ["get", "label"],
				"text-font": ["Noto Sans Bold"],
				"text-size": 26,
				"text-allow-overlap": !0
			},
			paint: {
				"text-color": "#2b2420",
				"text-halo-color": "#fbf6ea",
				"text-halo-width": 2.4
			}
		}
	],
	legend: () => [{
		label: {
			ro: "linia secțiunii A-A'",
			en: "the section line A-A'"
		},
		color: jr,
		kind: "dashed"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Secțiunea",
			en: "The section"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? "Linia A-A′ arată pe unde e tăiat profilul cheilor din grafic." : "The line A-A′ shows where the gorge's profile in the chart is cut."
}, Nr = "#4a3f35", Pr = "#fbf6ea", Fr = (e) => e.fx?.trailZone ?? "", Ir = (e) => [
	"in",
	`"${e}"`,
	["to-string", [
		"coalesce",
		["get", "zones"],
		["literal", []]
	]]
], Lr = {
	id: "semne-tur",
	engine: "g5-people",
	title: {
		ro: "Marcajele traseelor",
		en: "The trail marks"
	},
	question: {
		ro: "Ce marcaj are fiecare traseu?",
		en: "Which mark does each trail carry?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["hiking"],
	optional: [
		"activities",
		"tour-sights",
		"tour-zones-outline"
	],
	credits: () => ["osm"],
	limits: {
		ro: "Marcajul e cel etichetat în OpenStreetMap (osmc:symbol); unde lipsește, traseul nu primește semn. Altitudinea vârfurilor e eticheta ele din OSM.",
		en: "The mark is the one tagged in OpenStreetMap (osmc:symbol); where it is missing the trail gets no sign. A peak's altitude is the OSM ele tag."
	},
	layers: (e) => {
		let t = Fr(e), n = [
			"all",
			[
				"in",
				[
					"coalesce",
					["get", "mark_shape"],
					""
				],
				["literal", [
					"band",
					"cross",
					"triangle",
					"dot"
				]]
			],
			[
				"in",
				[
					"coalesce",
					["get", "mark_color"],
					""
				],
				["literal", [
					"red",
					"blue",
					"yellow"
				]]
			]
		];
		return [
			{
				id: "semne-tur-start",
				type: "circle",
				source: "activities",
				minzoom: 11,
				filter: [
					"==",
					["get", "kind"],
					"hike"
				],
				paint: {
					"circle-radius": [
						"interpolate",
						["linear"],
						["zoom"],
						11,
						2.6,
						14,
						4
					],
					"circle-color": Pr,
					"circle-stroke-color": Nr,
					"circle-stroke-width": 1.4,
					"circle-pitch-alignment": "viewport"
				}
			},
			{
				id: "semne-tur-scut",
				type: "symbol",
				source: "hiking",
				minzoom: 13,
				filter: t ? [
					"all",
					n,
					Ir(t)
				] : n,
				layout: {
					"symbol-placement": "line",
					"symbol-spacing": 160,
					"icon-image": [
						"concat",
						"semn-",
						["get", "mark_shape"],
						"-",
						["get", "mark_color"]
					],
					"icon-size": [
						"interpolate",
						["linear"],
						["zoom"],
						11,
						.6,
						13,
						.7,
						15,
						.9
					],
					"icon-rotation-alignment": "viewport",
					"icon-pitch-alignment": "viewport",
					"icon-allow-overlap": !1,
					"icon-padding": 2
				}
			},
			{
				id: "semne-tur-varf",
				type: "symbol",
				source: "tour-sights",
				filter: ((e) => t ? [
					"all",
					[
						"==",
						["get", "kind"],
						e
					],
					[
						"==",
						["get", "zone"],
						t
					]
				] : [
					"==",
					["get", "kind"],
					e
				])("peak"),
				layout: {
					"icon-image": "semn-varf",
					"icon-size": .8,
					"icon-allow-overlap": !0,
					"text-field": [
						"format",
						["get", "name"],
						{},
						[
							"case",
							[
								"==",
								["typeof", ["get", "ele"]],
								"number"
							],
							[
								"concat",
								"\n",
								["to-string", ["round", ["get", "ele"]]],
								" m"
							],
							""
						],
						{ "font-scale": .85 }
					],
					"text-font": ["Cormorant SemiBold Italic"],
					"text-size": 15,
					"text-line-height": 1,
					"text-anchor": "top",
					"text-offset": [0, .5],
					"text-optional": !0,
					"text-padding": 4
				},
				paint: {
					"text-color": Nr,
					"text-halo-color": "#f4efe4",
					"text-halo-width": 1.4
				}
			}
		];
	},
	legend: () => [{
		label: {
			ro: "marcajul traseului (OSM)",
			en: "the trail's mark (OSM)"
		},
		color: "#e5322d",
		kind: "point"
	}, {
		label: {
			ro: "început de traseu",
			en: "trailhead"
		},
		color: Nr,
		kind: "point"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Marcajele traseelor",
			en: "The trail marks"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: marcajele traseelor.` : `${t.name.en}: the trail marks.`
}, Rr = "od-donut:", zr = 20;
function Br(e) {
	let t = e.trim().toLowerCase();
	if (/^#[0-9a-f]{3}([0-9a-f]{3})?$/.test(t)) return t.slice(1);
	if (/^#[0-9a-f]{8}$/.test(t)) return t.slice(1, 7);
	let n = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(t);
	return n ? n.slice(1, 4).map((e) => Math.min(255, Number(e)).toString(16).padStart(2, "0")).join("") : "000000";
}
var Vr = Br;
function Hr(e, t) {
	let n = [
		"max",
		1,
		["+", ...t.map((e) => [
			"coalesce",
			["get", e.field],
			0
		])]
	];
	return [
		"concat",
		Rr,
		Vr(e),
		...t.flatMap((e) => [
			":",
			Vr(e.color),
			"=",
			["to-string", ["round", [
				"*",
				zr,
				[
					"/",
					[
						"coalesce",
						["get", e.field],
						0
					],
					n
				]
			]]]
		])
	];
}
function Ur(e) {
	if (!e.startsWith("od-donut:")) return null;
	let [t, ...n] = e.slice(9).split(":");
	if (!/^[0-9a-f]{3,8}$/.test(t)) return null;
	let r = [];
	for (let e of n) {
		let t = /^([0-9a-f]{3,8})=(\d+)$/.exec(e);
		if (!t) return null;
		let n = Number(t[2]);
		n > 0 && r.push({
			color: `#${t[1]}`,
			share: n / zr
		});
	}
	return {
		bg: `#${t}`,
		parts: r
	};
}
function Wr(e) {
	let t = e.parts.reduce((e, t) => e + t.share, 0);
	if (!t) return [];
	let n = -Math.PI / 2;
	return e.parts.map((e) => {
		let r = n;
		return n += 2 * Math.PI * e.share / t, {
			color: e.color,
			from: r,
			to: n
		};
	});
}
var I = {
	food: {
		ro: "Mancare si bautura",
		en: "Food and drink",
		color: "#f2994a"
	},
	market: {
		ro: "Piete",
		en: "Markets",
		color: "#e8c547"
	},
	shop: {
		ro: "Magazine",
		en: "Shops",
		color: "#4a90d9"
	},
	health: {
		ro: "Sanatate",
		en: "Health",
		color: "#e5484d"
	},
	education: {
		ro: "Educatie",
		en: "Education",
		color: "#9860f0"
	},
	culture: {
		ro: "Cultura si cult",
		en: "Culture and worship",
		color: "#c2477a"
	},
	sport: {
		ro: "Sport si recreere",
		en: "Sport and leisure",
		color: "#38c078"
	},
	public: {
		ro: "Servicii publice",
		en: "Public services",
		color: "#8a8f98"
	}
}, L = Object.keys(I), Gr = L.slice(0, -1).reduceRight((e, t) => [
	"case",
	[
		">=",
		[
			"coalesce",
			["get", t],
			0
		],
		["max", ...L.filter((e) => e !== t).map((e) => [
			"coalesce",
			["get", e],
			0
		])]
	],
	t,
	e
], L[L.length - 1]), Kr = () => {
	let e = [
		"match",
		[
			"coalesce",
			["get", "lead"],
			["get", "dominant"]
		],
		...L.flatMap((e) => [e, I[e].color]),
		"#8a8f98"
	], t = [
		"boolean",
		["feature-state", "hover"],
		!1
	];
	return [
		{
			id: "servicii-noduri",
			type: "fill",
			source: "knots",
			paint: {
				"fill-color": e,
				"fill-opacity": [
					"case",
					t,
					.3,
					.12
				]
			}
		},
		{
			id: "servicii-noduri-linie",
			type: "line",
			source: "knots",
			filter: [
				"==",
				["get", "stable"],
				!0
			],
			paint: {
				"line-color": e,
				"line-width": [
					"case",
					t,
					3,
					1.5
				]
			}
		},
		{
			id: "servicii-noduri-nestabil",
			type: "line",
			source: "knots",
			filter: [
				"!=",
				["get", "stable"],
				!0
			],
			paint: {
				"line-color": e,
				"line-width": [
					"case",
					t,
					3,
					1.2
				],
				"line-dasharray": [2, 2]
			}
		}
	];
}, qr = (e) => [{
	id: "servicii-noduri-nume",
	type: "symbol",
	source: "knots",
	minzoom: 11.5,
	layout: {
		"text-field": [
			"concat",
			["get", "name"],
			" · ",
			["to-string", ["get", "n"]]
		],
		"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
		"text-size": [
			"interpolate",
			["linear"],
			["get", "n"],
			30,
			10,
			300,
			12,
			1e3,
			14
		],
		"symbol-sort-key": [
			"-",
			0,
			["get", "n"]
		],
		"text-max-width": 9
	},
	paint: {
		"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
		"text-halo-color": e.palette.bg,
		"text-halo-width": 1.4
	}
}], Jr = (e) => [
	{
		id: "servicii-zone",
		type: "heatmap",
		source: "pois",
		"source-layer": "pois",
		maxzoom: 16,
		paint: {
			"heatmap-weight": [
				"coalesce",
				["get", "point_count"],
				1
			],
			"heatmap-intensity": c([
				"interpolate",
				["linear"],
				["zoom"],
				11,
				.6,
				15,
				1.6
			], l(e).heat.intensity),
			"heatmap-radius": c([
				"interpolate",
				["linear"],
				["zoom"],
				11,
				14,
				15,
				36
			], l(e).heat.radius),
			"heatmap-color": t(l(e).heat, [
				"interpolate",
				["linear"],
				["heatmap-density"],
				0,
				"rgba(13,22,36,0)",
				.25,
				e.mode === "dark" ? "rgba(255,209,102,0.35)" : "rgba(183,121,31,0.3)",
				.7,
				e.ui?.sun ?? "#ffd166",
				1,
				e.mode === "dark" ? "#d2fa23" : "#8b5a00"
			]),
			"heatmap-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				13,
				Math.min(1, .9 * l(e).heat.opacity),
				15.5,
				0
			]
		}
	},
	{
		id: "servicii-grup",
		type: "circle",
		source: "pois",
		"source-layer": "pois",
		maxzoom: 16,
		filter: ["has", "point_count"],
		paint: {
			"circle-color": [
				"match",
				Gr,
				...L.flatMap((e) => [e, I[e].color]),
				"#8a8f98"
			],
			"circle-radius": [
				"interpolate",
				["linear"],
				["zoom"],
				11,
				[
					"*",
					3,
					["sqrt", ["get", "point_count"]]
				],
				15,
				[
					"*",
					7,
					["sqrt", ["get", "point_count"]]
				]
			],
			"circle-blur": 1,
			"circle-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				13,
				[
					"*",
					.55,
					[
						"/",
						["max", ...L.map((e) => [
							"coalesce",
							["get", e],
							0
						])],
						[
							"max",
							1,
							["get", "point_count"]
						]
					]
				],
				15.5,
				0
			]
		}
	},
	{
		id: "servicii-cluster",
		type: "circle",
		source: "pois",
		"source-layer": "pois",
		filter: ["has", "point_count"],
		paint: {
			"circle-radius": 6,
			"circle-opacity": 0,
			"circle-stroke-width": 0
		}
	},
	{
		id: "servicii-icon",
		type: "symbol",
		source: "pois",
		"source-layer": "pois",
		minzoom: 11,
		maxzoom: 15,
		filter: [
			"all",
			["has", "point_count"],
			[
				">=",
				["get", "point_count"],
				12
			]
		],
		layout: {
			"icon-image": [
				"concat",
				"grp-",
				Gr,
				`-${e.id}`
			],
			"icon-size": .9,
			"icon-allow-overlap": !1,
			"icon-optional": !0,
			"symbol-sort-key": [
				"-",
				0,
				["get", "point_count"]
			]
		},
		paint: { "icon-opacity": [
			"interpolate",
			["linear"],
			["zoom"],
			14,
			1,
			15,
			0
		] }
	},
	{
		id: "servicii",
		type: "circle",
		source: "pois",
		"source-layer": "pois",
		filter: ["!", ["has", "point_count"]],
		paint: {
			"circle-color": [
				"match",
				["get", "group"],
				...L.flatMap((e) => [e, I[e].color]),
				"#8a8f98"
			],
			"circle-radius": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				2.5,
				17,
				6
			],
			"circle-stroke-color": e.palette.bg,
			"circle-stroke-width": .8
		}
	}
], Yr = (e) => [
	{
		id: "servicii-cluster",
		type: "circle",
		source: "pois",
		"source-layer": "pois",
		filter: ["has", "point_count"],
		paint: {
			"circle-radius": 6,
			"circle-opacity": 0,
			"circle-stroke-width": 0
		}
	},
	{
		id: "servicii-inel",
		type: "symbol",
		source: "pois",
		"source-layer": "pois",
		maxzoom: 14,
		filter: ["has", "point_count"],
		layout: {
			"icon-image": Hr(e.ui?.["surface-panel"] ?? e.palette.bg, L.map((e) => ({
				field: e,
				color: I[e].color
			}))),
			"icon-size": [
				"interpolate",
				["linear"],
				["get", "point_count"],
				...[
					2,
					.7,
					30,
					1,
					300,
					1.45,
					3e3,
					2
				].map((t, n) => n % 2 ? t * l(e).serviceRings.scale : t)
			],
			"icon-allow-overlap": !0,
			"text-allow-overlap": !0,
			"icon-ignore-placement": !0,
			"text-field": ["to-string", ["get", "point_count"]],
			"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
			"text-size": [
				"interpolate",
				["linear"],
				["get", "point_count"],
				...[
					2,
					10,
					300,
					12,
					3e3,
					14
				].map((t, n) => n % 2 ? t * l(e).serviceRings.scale : t)
			],
			"symbol-sort-key": [
				"-",
				0,
				["get", "point_count"]
			]
		},
		paint: {
			"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
			"icon-opacity": +!l(e).serviceRings.hidden,
			"text-opacity": +!l(e).serviceRings.hidden
		}
	},
	{
		id: "servicii",
		type: "circle",
		source: "pois",
		"source-layer": "pois",
		filter: ["!", ["has", "point_count"]],
		paint: {
			"circle-color": [
				"match",
				["get", "group"],
				...L.flatMap((e) => [e, I[e].color]),
				"#8a8f98"
			],
			"circle-radius": [
				"interpolate",
				["linear"],
				["zoom"],
				12,
				2.5,
				17,
				6
			],
			"circle-stroke-color": e.palette.bg,
			"circle-stroke-width": .8
		}
	}
], Xr = {
	id: "servicii",
	engine: "g5-people",
	title: {
		ro: "Serviciile orasului",
		en: "City services"
	},
	question: {
		ro: "Unde se aduna serviciile?",
		en: "Where do the services gather?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["pois"],
	subunit: {
		metric: "pois",
		label: {
			ro: "servicii pe km² (numarul)",
			en: "services per km² (the count)"
		},
		perKm2: !0,
		noun: {
			ro: "servicii",
			en: "services"
		}
	},
	credits: (e) => [e.sources.pois?.credit ?? "osm"],
	optional: ["knots"],
	limits: {
		ro: "Un punct e un loc cartat în OpenStreetMap, nu mărimea lui (un mall poate fi 1 sau 80 de puncte), iar OSM e mai complet în centru decât la periferie. Bisericile intră la cultură și cult, ceea ce umflă unele noduri.",
		en: "A point is a place mapped in OpenStreetMap, not its size (a mall can be 1 or 80 points), and OSM is more complete in the center than at the edges. Churches count under culture and worship, which swells some knots."
	},
	knots: {
		source: "knots",
		kinds: L.map((e) => ({
			key: e,
			label: {
				ro: I[e].ro,
				en: I[e].en
			},
			color: I[e].color
		}))
	},
	layers: (e) => [
		...Kr(),
		...l(e).heat.services === "glow" ? Jr(e) : Yr(e),
		...qr(e)
	],
	legend: (e) => [
		...L.map((e) => ({
			label: {
				ro: I[e].ro,
				en: I[e].en
			},
			color: I[e].color
		})),
		{
			label: {
				ro: "nod de servicii, numarat pe teren (punctat: nestabil)",
				en: "service knot, counted on the ground (dashed: not stable)"
			},
			color: e.ui?.["text-primary"] ?? e.palette.ink,
			kind: "line"
		},
		...l(e).heat.services === "glow" ? [] : [{
			label: {
				ro: "inel: grupare de afisare, se schimba cu zoomul",
				en: "ring: a display grouping, it changes with the zoom"
			},
			color: e.ui?.["text-secondary"] ?? e.palette.ink,
			kind: "point"
		}]
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id === "od:servicii-zone" || n.layer.id === "od:servicii-grup" || n.layer.id === "od:servicii-inel" || n.layer.id.startsWith("od:servicii-noduri")) continue;
			let e = n.properties, r = n.geometry.coordinates ?? [], i = e.point_count ? `c/${n.id ?? r.join(",")}` : String(e.id);
			if (t.has(i)) continue;
			let a = {
				id: i,
				name: e.name ?? null,
				group: e.group ?? null,
				n: Number(e.point_count ?? 1)
			};
			for (let t of L) a[t] = Number(e[t] ?? 0);
			t.set(i, a);
		}
		return [...t.values()];
	},
	listView: (e, t) => {
		let n = e.reduce((e, t) => e + Number(t.n), 0) || 1;
		return {
			caption: {
				ro: "Serviciile din zona vizibila, pe categorii",
				en: "Services in view, by kind"
			},
			columns: [
				{
					key: "label",
					label: {
						ro: "Categorie",
						en: "Kind"
					}
				},
				{
					key: "n",
					label: {
						ro: "Locuri",
						en: "Places"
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
			rows: L.map((t) => ({
				k: t,
				n: e.reduce((e, n) => e + Number(n[t]), 0)
			})).filter((e) => e.n > 0).sort((e, t) => t.n - e.n).map((e) => ({
				id: e.k,
				label: I[e.k][t],
				n: e.n,
				pct: Math.round(100 * e.n / n)
			}))
		};
	},
	stats: (e) => {
		let t = e.reduce((e, t) => e + Number(t.n), 0), n = L.map((t) => [t, e.reduce((e, n) => e + Number(n[t]), 0)]).sort((e, t) => t[1] - e[1])[0];
		return [
			{
				label: {
					ro: "Servicii in zona vizibila",
					en: "Services in view"
				},
				value: t
			},
			{
				label: {
					ro: "Cele mai multe",
					en: "Most common"
				},
				value: n && n[1] ? I[n[0]].en : null
			},
			{
				label: {
					ro: "Grupuri (clustere)",
					en: "Groups (clusters)"
				},
				value: e.filter((e) => Number(e.n) > 1).length
			}
		];
	},
	distribution: (e, t, n) => L.map((t) => ({
		k: t,
		v: e.reduce((e, n) => e + Number(n[t] ?? 0), 0)
	})).filter((e) => e.v > 0).map((e) => ({
		label: I[e.k][n],
		value: e.v,
		color: I[e.k].color
	})),
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} servicii in zona vizibila, in ${e[2].value} grupuri.` : `${t.name.en}: ${e[0].value} services in view, in ${e[2].value} groups.`
}, R = {
	centre: "#4b2a66",
	centreLine: "#2e1840",
	cluster: "#a8471f",
	clusterLine: "#7d3313",
	rural: "#cddbe0",
	ruralLine: "#5b7f8c",
	water: "#b8d4e6"
}, Zr = {
	urban: .85,
	rural: .8
}, Qr = {
	30: {
		ro: "centru urban",
		en: "urban center"
	},
	23: {
		ro: "cluster urban dens",
		en: "dense urban cluster"
	},
	22: {
		ro: "cluster urban semidens",
		en: "semi-dense urban cluster"
	},
	21: {
		ro: "zona suburbana sau periurbana",
		en: "suburban or peri-urban"
	},
	13: {
		ro: "sat (cluster rural)",
		en: "rural cluster"
	},
	12: {
		ro: "rural, densitate mica",
		en: "low density rural"
	},
	11: {
		ro: "rural, densitate foarte mica",
		en: "very low density rural"
	},
	10: {
		ro: "apa",
		en: "water"
	}
}, $r = {
	centre: {
		ro: "centru urban",
		en: "urban center"
	},
	cluster: {
		ro: "cluster urban",
		en: "urban cluster"
	},
	rural: {
		ro: "rural",
		en: "rural"
	},
	water: {
		ro: "apa",
		en: "water"
	}
}, ei = {
	urban_centre: "centre",
	urban_cluster: "cluster",
	rural: "rural",
	water: "water"
}, ti = (e, t, n, r) => [
	"match",
	["get", "group"],
	"urban_centre",
	e,
	"urban_cluster",
	t,
	"rural",
	n,
	r
], ni = [
	"!=",
	["get", "kind"],
	"outline"
], ri = {
	id: "smod",
	engine: "g5-people",
	title: {
		ro: "Gradul de urbanizare (model)",
		en: "Degree of urbanisation (model)"
	},
	question: {
		ro: "Cât de urban e locul, după modelul european?",
		en: "How urban is the place, by the European model?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["smod"],
	credits: () => ["degurba-model"],
	certainty: "likely",
	notice: {
		ro: "Un model (JRC GHS-SMOD 2025, metoda DEGURBA pe celule de 1 km), nu lista oficială Eurostat și nu statutul legal de comună sau oraș.",
		en: "A model (JRC GHS-SMOD 2025, the DEGURBA method on 1 km cells), not Eurostat's official list and not the legal status of commune or town."
	},
	limits: {
		ro: "Clasele vin din populatia modelata (GHS-POP 2025, 100 m): fiecare locuitor modelat al comunei ia clasa kilometrului patrat in care cade. Un model pe un model; celulele de 1 km trec peste hotarul comunei.",
		en: "The classes come from the modeled population (GHS-POP 2025, 100 m): each modeled resident of the commune takes the class of the square kilometer it falls in. A model of a model; the 1 km cells straddle the commune's boundary."
	},
	layers: (e) => [
		{
			id: "smod",
			type: "fill",
			source: "smod",
			filter: ni,
			metadata: { "od:under-roads": !0 },
			paint: {
				"fill-color": ti(R.centre, R.cluster, R.rural, R.water),
				"fill-opacity": [
					"match",
					["get", "group"],
					"rural",
					Zr.rural,
					"water",
					Zr.rural,
					Zr.urban
				],
				"fill-outline-color": "rgba(0,0,0,0)"
			}
		},
		{
			id: "smod-contur",
			type: "line",
			source: "smod",
			filter: ni,
			paint: {
				"line-color": ti(R.centreLine, R.clusterLine, R.ruralLine, R.ruralLine),
				"line-width": .9
			}
		},
		{
			id: "smod-hotar",
			type: "line",
			source: "smod",
			filter: [
				"==",
				["get", "kind"],
				"outline"
			],
			paint: {
				"line-color": e.ui?.["text-primary"] ?? e.palette.ink,
				"line-width": 2.2
			}
		}
	],
	legend: (e) => [
		{
			label: {
				ro: "centru urban (model, JRC GHS-SMOD)",
				en: "urban center (model, JRC GHS-SMOD)"
			},
			color: R.centre,
			kind: "fill"
		},
		{
			label: {
				ro: "cluster urban (model, JRC GHS-SMOD)",
				en: "urban cluster (model, JRC GHS-SMOD)"
			},
			color: R.cluster,
			kind: "fill"
		},
		{
			label: {
				ro: "rural (model, JRC GHS-SMOD)",
				en: "rural (model, JRC GHS-SMOD)"
			},
			color: R.rural,
			kind: "fill"
		},
		{
			label: {
				ro: "hotarul comunei",
				en: "the commune's boundary"
			},
			color: e.ui?.["text-primary"] ?? e.palette.ink,
			kind: "line"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (!n.layer.id.startsWith("od:smod")) continue;
			let e = n.properties;
			e.kind !== "outline" && e.id != null && t.set(String(e.id), {
				id: String(e.id),
				smod: Number(e.smod),
				group: ei[String(e.group)] ?? null,
				residents: Number(e.residents ?? 0),
				in_place: +(e.in_place === !0 || e.in_place === "true")
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Celulele de 1 km din zona vizibila (model JRC GHS-SMOD 2025)",
			en: "The 1 km cells in view (JRC GHS-SMOD 2025 model)"
		},
		columns: [
			{
				key: "group_label",
				label: {
					ro: "Grup",
					en: "Group"
				}
			},
			{
				key: "class_label",
				label: {
					ro: "Clasa (cod)",
					en: "Class (code)"
				}
			},
			{
				key: "residents",
				label: {
					ro: "Locuitori ai comunei (model)",
					en: "The commune's residents (model)"
				},
				format: "number"
			}
		],
		rows: [...e].sort((e, t) => Number(t.residents ?? 0) - Number(e.residents ?? 0)).map((e) => ({
			...e,
			residents: Math.round(Number(e.residents ?? 0)),
			group_label: $r[String(e.group)]?.[t] ?? "",
			class_label: `${Qr[Number(e.smod)]?.[t] ?? ""} (${e.smod})`
		}))
	}),
	headline: (e) => {
		let t = e.stats?.urban_cluster_pct;
		return typeof t == "number" ? {
			label: {
				ro: "din oamenii comunei, in cluster urban (model)",
				en: "of the commune's people, in an urban cluster (model)"
			},
			value: t,
			unit: "%"
		} : null;
	},
	distribution: (e, t, n) => [
		"centre",
		"cluster",
		"rural"
	].map((t) => ({
		label: $r[t][n],
		value: Math.round(e.filter((e) => e.group === t).reduce((e, t) => e + Number(t.residents ?? 0), 0)),
		color: R[t]
	})),
	stats: (e) => {
		let t = (t) => e.filter((e) => e.group === t).reduce((e, t) => e + Number(t.residents ?? 0), 0), n = t("centre") + t("cluster") + t("rural");
		return [{
			label: {
				ro: "Locuitori ai comunei pe celulele din zona vizibila (model)",
				en: "The commune's residents on the cells in view (model)"
			},
			value: Math.round(n)
		}, {
			label: {
				ro: "Dintre ei, in cluster urban",
				en: "Of them, in an urban cluster"
			},
			value: n ? Math.round(1e3 * t("cluster") / n) / 10 : 0,
			unit: "%"
		}];
	},
	story: (e, t, n) => n === "ro" ? `${t.name.ro}, în zona vizibilă: ${e[1].value}% din ${Number(e[0].value).toLocaleString("ro-RO")} de locuitori modelați trăiesc într-un cluster urban, după modelul JRC GHS-SMOD.` : `${t.name.en}, in view: ${e[1].value}% of ${Number(e[0].value).toLocaleString("en-US")} modeled residents live in an urban cluster, by the JRC GHS-SMOD model.`
}, ii = g[2], ai = "#5f8f55", oi = {
	id: "spatii-verzi-uat",
	engine: "g3-terrain",
	uats: ["cluj-napoca", "floresti"],
	title: {
		ro: "Spații verzi și sportive cartate, pe UAT",
		en: "Mapped green and sports areas, by UAT"
	},
	question: {
		ro: "Ce spații verzi și sportive sunt cartate în cele două UAT?",
		en: "What green and sports areas are mapped in the two UATs?"
	},
	appliesTo: ["oras"],
	requires: ["green", "green-boundaries"],
	credits: () => ["osm"],
	certainty: "likely",
	limits: {
		ro: "Ce e cartat in OpenStreetMap (parcuri, gradini publice, terenuri de sport si de agrement), nu unde s-au cheltuit banii: o linie bugetara nu are loc, iar OSM nu e complet.",
		en: "What is mapped in OpenStreetMap (parks, public gardens, sports and leisure grounds), not where the money was spent: a budget line has no place, and OSM is not complete."
	},
	layers: () => [
		{
			id: "spatii-verzi-fill",
			type: "fill",
			source: "green",
			paint: {
				"fill-color": ii,
				"fill-opacity": .8
			}
		},
		{
			id: "spatii-verzi-contur",
			type: "line",
			source: "green",
			paint: {
				"line-color": ai,
				"line-width": .8
			}
		},
		{
			id: "spatii-verzi-limita",
			type: "line",
			source: "green-boundaries",
			filter: [
				"==",
				["get", "uat"],
				"cluj-napoca"
			],
			paint: {
				"line-color": _,
				"line-width": 4
			}
		},
		{
			id: "spatii-verzi-limita-margine",
			type: "line",
			source: "green-boundaries",
			filter: [
				"==",
				["get", "uat"],
				"floresti"
			],
			paint: {
				"line-color": Ie,
				"line-width": 6
			}
		},
		{
			id: "spatii-verzi-limita-floresti",
			type: "line",
			source: "green-boundaries",
			filter: [
				"==",
				["get", "uat"],
				"floresti"
			],
			paint: {
				"line-color": ze,
				"line-width": 3.5,
				"line-dasharray": [1.6, 1]
			}
		}
	],
	legend: () => [
		{
			label: {
				ro: "Spații verzi și sportive cartate (OSM)",
				en: "Mapped green and sports areas (OSM)"
			},
			color: ii,
			kind: "fill"
		},
		{
			label: {
				ro: "Limita Cluj-Napoca",
				en: "Cluj-Napoca boundary"
			},
			color: _,
			kind: "line"
		},
		{
			label: {
				ro: "Limita Florești",
				en: "Florești boundary"
			},
			color: ze,
			kind: "cased",
			edge: Ie
		}
	],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Spatii verzi cartate",
			en: "Mapped green areas"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: spațiile verzi și sportive cartate în OpenStreetMap, pe UAT.` : `${t.name.en}: the green and sports areas mapped in OpenStreetMap, by UAT.`
}, si = {
	en: [
		"Dark soil",
		"Sand",
		"Grass",
		"Soil",
		"Stone"
	],
	ro: [
		"Pământ închis",
		"Nisip",
		"Iarbă",
		"Pământ",
		"Piatră"
	]
}, ci = (e, t) => e.toLocaleString(t === "ro" ? "ro-RO" : "en-US"), li = (e, t, n) => [
	0,
	1,
	2,
	3,
	4
].map((r) => r === 0 ? `${n === "ro" ? "sub" : "under"} ${ci(e[0], n)}${t}` : r === 4 ? `${ci(e[3], n)}+${t}` : `${ci(e[r - 1], n)}-${ci(e[r], n)}${t}`), ui = {
	id: "tabla-hex-stil",
	engine: "g5-people",
	group: "acces-parc",
	title: {
		ro: "Tabla de hexagoane: terenul și oamenii",
		en: "The hex board: ground and people"
	},
	question: {
		ro: "Ce se schimbă când aceleași hexagoane nu mai eșantionează terenul și încep să numere oameni?",
		en: "What changes when the same hexagons stop sampling the ground and start counting people?"
	},
	appliesTo: ["oras"],
	requires: ["play"],
	optional: ["hex", "terrain"],
	credits: () => [
		"terrain",
		"osm",
		"ghsl-pop",
		"lowpoly-textures"
	],
	certainty: "likely",
	counted: !1,
	simulation: {
		ro: [
			"Terenul: media înălțimii în fiecare hexagon de 0,11 km2, de trei ori mai mare; materialele sunt desenate, pe benzi stabilite din înălțimile orașului (cuantilele 5 / 25 / 70 / 93 %).",
			"Oamenii: locuitorii estimați (JRC GHS-POP 2025, celule de 100 m) pe aria reală a fiecărei celule; aceleași cinci materiale, pe cincimile celulelor locuite.",
			"Apa e acolo unde râul sau lacul ocupă cel puțin două celule (generalizare); copacii și pietrele sunt simboluri desenate."
		],
		en: [
			"The ground: the mean height in each hexagon of 0.11 km2, three times taller; the materials are drawn, on bands set from the city's own heights (the 5 / 25 / 70 / 93 % quantiles).",
			"The people: the estimated residents (JRC GHS-POP 2025, 100 m cells) on each cell's own area; the same five materials, on the fifths of the populated cells.",
			"Water is where the river or a lake spans at least two cells (a generalization); the trees and stones are drawn symbols."
		]
	},
	limits: {
		ro: "Locuitorii sunt o estimare pe celule de 100 m, nu un recensământ pe clădiri. Hexagoanele din afara limitei orașului nu au date despre locuitori și nu apar pe tava oamenilor; o celulă din oraș fără locuitori e gri.",
		en: "The residents are an estimate on 100 m cells, not a census by building. The hexagons outside the city limit have no data on residents and are left off the people's tray; a city cell without residents is gray."
	},
	layers: () => [],
	legend: () => {
		let e = ie(), t = ce(), n = [], r = e ? li(e.edges, " m", "en") : null, i = e ? li(e.edges, " m", "ro") : null, a = t ? li(t, " per km2", "en") : null, o = t ? li(t, " pe km2", "ro") : null;
		for (let e = 4; e >= 0; --e) n.push({
			label: {
				en: `Ground: ${si.en[e]}${r ? `, ${r[e]}` : ""}`,
				ro: `Teren: ${si.ro[e]}${i ? `, ${i[e]}` : ""}`
			},
			color: oe[e],
			kind: "fill"
		});
		n.push({
			label: {
				en: "Water: the river and the lakes (OpenStreetMap)",
				ro: "Apă: râul și lacurile (OpenStreetMap)"
			},
			color: oe[5],
			kind: "fill"
		});
		for (let e = 4; e >= 0; --e) n.push({
			label: {
				en: `People: ${si.en[e]}${a ? `, ${a[e]}` : ""}`,
				ro: `Oameni: ${si.ro[e]}${o ? `, ${o[e]}` : ""}`
			},
			color: oe[e],
			kind: "fill"
		});
		return n.push({
			label: {
				en: "No residents or no value: dark soil under the water",
				ro: "Fără locuitori sau fără valoare: pământ închis sub apă"
			},
			color: oe[0],
			kind: "fill"
		}), n.push({
			label: {
				en: "Height: the ground x3, or the residents per km2 (the densest cell as tall as the highest ground)",
				ro: "Înălțimea: terenul x3, sau locuitorii pe km2 (celula cea mai densă cât terenul cel mai înalt)"
			},
			color: "#b6ac9e",
			kind: "fill"
		}), n;
	},
	rows: () => [],
	listView: (e, t) => {
		let n = f(), r = n ? n.rows[t].map((e) => ({
			id: e.id,
			pop: e.pop,
			elev_m: e.elev_m,
			height_m: e.height_m
		})) : [];
		return {
			caption: {
				ro: `Celulele de 0,11 km2, cele mai locuite întâi: locuitori (estimat), înălțimea terenului și înălțimea desenată a prismei${n ? "" : " (tabla nu e pornită)"}.`,
				en: `Cells of 0.11 km2, most residents first: residents (estimated), the terrain's height and the prism's drawn height${n ? "" : " (the board is off)"}.`
			},
			columns: [
				{
					key: "id",
					label: {
						ro: "Celula H3",
						en: "H3 cell"
					}
				},
				{
					key: "pop",
					label: {
						ro: "Locuitori (estimat)",
						en: "Residents (estimated)"
					},
					format: "number"
				},
				{
					key: "elev_m",
					label: {
						ro: "Teren, media (m)",
						en: "Terrain, mean (m)"
					},
					format: "m"
				},
				{
					key: "height_m",
					label: {
						ro: "Prisma desenată (m)",
						en: "Prism as drawn (m)"
					},
					format: "m"
				}
			],
			rows: [...r].sort((e, t) => Number(t.pop ?? 0) - Number(e.pop ?? 0)).slice(0, 40)
		};
	},
	stats: () => {
		let e = f(), t = e ? e.rows.en : [], n = t.reduce((e, t) => e + Number(t.pop ?? 0), 0);
		return [
			{
				label: {
					ro: "Celule",
					en: "Cells"
				},
				value: t.length || null
			},
			{
				label: {
					ro: "Locuitori (estimat)",
					en: "Residents (estimated)"
				},
				value: t.length ? Math.round(n) : null
			},
			{
				label: {
					ro: "Celule fără locuitori",
					en: "Cells without residents"
				},
				value: t.length ? t.filter((e) => !(Number(e.pop) > 0)).length : null
			}
		];
	},
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: aceleași ${e[0].value ?? "-"} de hexagoane eșantionează terenul, apoi numără ${e[1].value ?? "-"} de locuitori (estimat).` : `${t.name.en}: the same ${e[0].value ?? "-"} hexagons sample the ground, then count ${e[1].value ?? "-"} residents (estimated).`
}, z = {
	tram: {
		ro: "Tramvai",
		en: "Tram",
		color: "#f28c28"
	},
	trolleybus: {
		ro: "Troleibuz",
		en: "Trolleybus",
		color: "#3fb950"
	},
	bus: {
		ro: "Autobuz",
		en: "Bus",
		color: "#4a90d9"
	},
	subway: {
		ro: "Metrou",
		en: "Subway",
		color: "#e5484d"
	},
	light_rail: {
		ro: "Tren usor",
		en: "Light rail",
		color: "#c870f8"
	},
	train: {
		ro: "Tren",
		en: "Train",
		color: "#8a8f98"
	},
	ferry: {
		ro: "Feribot",
		en: "Ferry",
		color: "#29b6c9"
	}
}, di = [
	"coalesce",
	["get", "colour"],
	[
		"match",
		["get", "mode"],
		...Object.entries(z).flatMap(([e, t]) => [e, t.color]),
		"#4a90d9"
	]
], fi = (e, t) => z[e]?.[t] ?? e, pi = {
	id: "transport",
	engine: "g5-people",
	title: {
		ro: "Transportul public",
		en: "Public transport"
	},
	question: {
		ro: "Pe unde merg liniile orașului?",
		en: "Where do the city lines run?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["transit"],
	subunit: {
		metric: "stops",
		label: {
			ro: "statii pe km² (numarul)",
			en: "stops per km² (the count)"
		},
		perKm2: !0,
		noun: {
			ro: "statii",
			en: "stops"
		}
	},
	credits: (e) => [e.sources.transit?.credit ?? "osm"],
	pick: {
		layer: "transport",
		variant: (e) => e.id ? `l:${e.id}` : void 0,
		picked: (e) => !!e && e.startsWith("l:")
	},
	pickList: (e, t) => e.filter((e) => e.kind === "line").sort((e, t) => String(e.ref ?? e.name).localeCompare(String(t.ref ?? t.name), void 0, { numeric: !0 })).map((e) => ({
		value: `l:${e.id}`,
		label: `${[e.ref, e.name].filter(Boolean).join(": ") || e.id} (${fi(String(e.mode), t)})`
	})),
	layers: (e, t) => {
		let n = t?.startsWith("l:") ? t.slice(2) : null, r = (e, t) => n ? [
			"case",
			[
				"==",
				["to-string", ["get", "id"]],
				n
			],
			e,
			t
		] : e;
		return [
			{
				id: "transport-halo",
				type: "line",
				source: "transit",
				"source-layer": "lines",
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": di,
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						10,
						3,
						15,
						9
					],
					"line-blur": 4,
					"line-opacity": r(e.mode === "dark" ? .55 : .25, .04)
				}
			},
			{
				id: "transport-casing",
				type: "line",
				source: "transit",
				"source-layer": "lines",
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": e.palette.bg,
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						10,
						2.2,
						15,
						5
					],
					"line-opacity": r(.85, .2)
				}
			},
			{
				id: "transport",
				type: "line",
				source: "transit",
				"source-layer": "lines",
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": di,
					"line-width": n ? [
						"interpolate",
						["linear"],
						["zoom"],
						10,
						[
							"case",
							[
								"==",
								["to-string", ["get", "id"]],
								n
							],
							2.5,
							1
						],
						15,
						[
							"case",
							[
								"==",
								["to-string", ["get", "id"]],
								n
							],
							6,
							3
						]
					] : [
						"interpolate",
						["linear"],
						["zoom"],
						10,
						1,
						15,
						3
					],
					"line-opacity": r(.95, .15)
				}
			},
			{
				id: "transport-statii",
				type: "circle",
				source: "transit",
				"source-layer": "stops",
				minzoom: 12,
				metadata: { "od:block-labels": !0 },
				paint: {
					"circle-color": e.palette.bg,
					"circle-stroke-color": e.palette.ink,
					"circle-stroke-width": 1.2,
					"circle-radius": [
						"interpolate",
						["linear"],
						["zoom"],
						12,
						1.5,
						16,
						4
					]
				}
			}
		];
	},
	legend: () => Object.values(z).map((e) => ({
		label: {
			ro: e.ro,
			en: e.en
		},
		color: e.color
	})),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties, r = n.layer.id === "od:transport-statii" ? "stop" : n.layer.id === "od:transport" ? "line" : null;
			r && !t.has(String(e.id)) && t.set(String(e.id), {
				id: String(e.id),
				kind: r,
				mode: e.mode ?? null,
				ref: e.ref ?? null,
				name: e.name ?? null,
				operator: e.operator ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Liniile din zona vizibila",
			en: "Lines in view"
		},
		columns: [{
			key: "label",
			label: {
				ro: "Linia",
				en: "Line"
			}
		}, {
			key: "modeLabel",
			label: {
				ro: "Tip",
				en: "Mode"
			}
		}],
		rows: e.filter((e) => e.kind === "line").sort((e, t) => String(e.ref ?? e.name).localeCompare(String(t.ref ?? t.name), void 0, { numeric: !0 })).slice(0, 60).map((e) => ({
			...e,
			label: [e.ref, e.name].filter(Boolean).join(": ") || e.id,
			modeLabel: fi(String(e.mode), t)
		}))
	}),
	stats: (e) => {
		let t = e.filter((e) => e.kind === "line"), n = new Set(t.map((e) => e.mode));
		return [
			{
				label: {
					ro: "Linii in zona vizibila",
					en: "Lines in view"
				},
				value: t.length
			},
			{
				label: {
					ro: "Statii in zona vizibila",
					en: "Stops in view"
				},
				value: e.length - t.length
			},
			{
				label: {
					ro: "Tipuri",
					en: "Modes"
				},
				value: n.size
			}
		];
	},
	distribution: (e, t, n) => Object.keys(z).map((t) => ({
		label: z[t][n],
		value: e.filter((e) => e.kind === "line" && e.mode === t).length,
		color: z[t].color
	})).filter((e) => e.value > 0),
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} linii și ${e[1].value} stații în zona vizibilă.` : `${t.name.en}: ${e[0].value} lines and ${e[1].value} stops in view.`
}, mi = "#6b7682", hi = (e) => e.fx?.trailZone ?? "", gi = (e) => [
	"in",
	`"${e}"`,
	["to-string", [
		"coalesce",
		["get", "zones"],
		["literal", []]
	]]
], _i = (e, t) => [
	"interpolate",
	["linear"],
	["zoom"],
	9,
	e,
	12,
	(e + t) / 2,
	15,
	t
], vi = {
	id: "trasee-tur",
	engine: "g5-people",
	title: {
		ro: "Traseele marcate din jurul Clujului-Napoca",
		en: "The marked trails around Cluj-Napoca"
	},
	question: {
		ro: "Ce trasee marcate sunt în jurul orașului și unde?",
		en: "Which marked trails are around the city, and where?"
	},
	appliesTo: ["oras", "zona"],
	requires: ["hiking"],
	optional: ["tour-zones-outline"],
	credits: () => ["osm"],
	terrain: 1.3,
	limits: {
		ro: "Traseele sunt relații OpenStreetMap route=hiking: ce au cartat voluntarii, nu un registru oficial. Culoarea e marcajul etichetat în OSM; gri unde nu e etichetat.",
		en: "The trails are OpenStreetMap route=hiking relations: what volunteers mapped, not an official register. The color is the mark tagged in OSM; gray where it is not tagged."
	},
	layers: (e) => {
		let t = hi(e), n = !t || gi(t), r = e.fx?.highlightTrails ?? [], i = [
			"==",
			["get", "main"],
			!0
		], a = [
			"in",
			[
				"coalesce",
				["get", "mark_shape"],
				""
			],
			["literal", ["triangle", "dot"]]
		], o = t ? [
			"case",
			gi(t),
			[
				"match",
				[
					"coalesce",
					["get", "mark_shape"],
					""
				],
				"band",
				2.6,
				"cross",
				2.2,
				2
			],
			1.4
		] : 1.5, s = [
			"match",
			[
				"coalesce",
				["get", "mark"],
				""
			],
			"#d94b3c",
			"#e5322d",
			"#3d7fd9",
			"#2f7fe0",
			"#e3b52b",
			"#f2b705",
			"",
			mi,
			["get", "mark"]
		];
		return [
			{
				id: "tur-halo",
				type: "line",
				source: "hiking",
				filter: t ? n : !1,
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": s,
					"line-width": _i(10, 18),
					"line-blur": 6,
					"line-opacity": .18
				}
			},
			{
				id: "tur-casing",
				type: "line",
				source: "hiking",
				...t ? {} : { filter: i },
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": "#fbf6ea",
					"line-width": [
						"+",
						o,
						t ? 2 : 1.6
					],
					"line-opacity": 1
				}
			},
			{
				id: "tur-galben-casing",
				type: "line",
				source: "hiking",
				filter: [
					"all",
					t ? !0 : i,
					[
						"==",
						["get", "mark"],
						"#e3b52b"
					]
				],
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": "#4a3f35",
					"line-width": [
						"+",
						o,
						1.2
					]
				}
			},
			{
				id: "trasee-tur",
				type: "line",
				source: "hiking",
				filter: [
					"all",
					t ? !0 : i,
					["!", a]
				],
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": s,
					"line-width": o,
					"line-opacity": 1
				}
			},
			{
				id: "trasee-tur-secundar",
				type: "line",
				source: "hiking",
				filter: [
					"all",
					t ? !0 : i,
					a
				],
				layout: {
					"line-cap": "butt",
					"line-join": "round"
				},
				paint: {
					"line-color": s,
					"line-width": o,
					"line-dasharray": [4, 2],
					"line-opacity": 1
				}
			},
			...r.length ? [{
				id: "tur-vorbit-halo",
				type: "line",
				source: "hiking",
				filter: [
					"in",
					["get", "id"],
					["literal", r]
				],
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": "#fbf6ea",
					"line-width": 7.5
				}
			}, {
				id: "tur-vorbit",
				type: "line",
				source: "hiking",
				filter: [
					"in",
					["get", "id"],
					["literal", r]
				],
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": "#00b8d9",
					"line-width": 4.5
				}
			}] : []
		];
	},
	legend: () => [{
		label: {
			ro: "traseu marcat, în culoarea marcajului (OSM)",
			en: "marked trail, in the color of its mark (OSM)"
		},
		color: "#d94b3c",
		kind: "line"
	}, {
		label: {
			ro: "marcaj necartat",
			en: "mark not mapped"
		},
		color: mi,
		kind: "line"
	}],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Traseele marcate",
			en: "The marked trails"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: traseele marcate din jur.` : `${t.name.en}: the marked trails around it.`
}, yi = (e) => e.ui?.["data-viewshed"] ?? e.palette.accent, bi = {
	id: "vedere",
	engine: "g3-terrain",
	title: {
		ro: "Vederea",
		en: "Sight"
	},
	question: {
		ro: "Ce se vede de aici?",
		en: "What can you see from here?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["viewshed"],
	optional: ["terrain"],
	credits: (e) => [e.sources.viewshed?.credit ?? "copernicus-dem"],
	limits: {
		ro: "Poligonul și km2 sunt calculate o dată, în limita orașului (OSM), pe pământ gol (Terrain Tiles, ~26 m, reeșantionat pe grila de 30 m), cu ochiul la 2 m (înălțimea standard în studiile de vizibilitate): copacii și clădirile nu sunt în el, deci e o limită de sus. Varianta pe modelul de suprafață Copernicus GLO-30 (cu copaci și clădiri, grosier) e în manifest, alături. Cele două tonuri de pe relief se calculează în browser pe terenul hărții: o previzualizare, nu o măsurătoare.",
		en: "The polygon and its km2 are computed once, inside the city's boundary (OSM), on bare ground (Terrain Tiles, ~26 m, resampled to a 30 m grid), with the eye at 2 m (the standard height in visibility studies): trees and buildings are not in it, so it is an upper bound. The Copernicus GLO-30 surface-model figure (trees and buildings, coarsely) is in the manifest beside it. The two tones on the relief are computed in the browser on the map's own terrain: a preview, not a survey."
	},
	pick: {
		layer: "*",
		variant: (e) => `${Number(e.lng).toFixed(4)}_${Number(e.lat).toFixed(4)}`,
		picked: (e) => !!e
	},
	layers: (e) => [{
		id: "vedere",
		type: "fill",
		source: "viewshed",
		"source-layer": "viewshed",
		paint: {
			"fill-color": yi(e),
			"fill-opacity": e.mode === "dark" ? .12 : .1
		}
	}, {
		id: "vedere-contur",
		type: "line",
		source: "viewshed",
		"source-layer": "viewshed",
		paint: {
			"line-color": yi(e),
			"line-width": 1.6,
			"line-opacity": .9,
			"line-dasharray": [3, 1.5]
		}
	}],
	legend: (e) => [
		{
			label: {
				ro: "se vede de aici (live, pe relieful hartii)",
				en: "seen from here (live, on the map's terrain)"
			},
			color: yi(e),
			kind: "fill"
		},
		{
			label: {
				ro: "ascuns de relief",
				en: "hidden by the relief"
			},
			color: e.mode === "dark" ? "#0b0e18" : "#2a3140",
			kind: "fill"
		},
		{
			label: {
				ro: "zona vizibilă calculată (pământ gol, ochiul la 2 m, în oraș)",
				en: "computed visible area (bare ground, eye at 2 m, inside the city)"
			},
			color: yi(e),
			kind: "dashed"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:vedere") continue;
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				name: e.name ?? null,
				name_ro: e.name_ro ?? null,
				km2: e.km2 ?? null,
				height: e.height ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Punctele de vedere și cât se vede din fiecare",
			en: "Viewpoints and how much each one sees"
		},
		columns: [
			{
				key: "label",
				label: {
					ro: "De pe",
					en: "From"
				}
			},
			{
				key: "km2",
				label: {
					ro: "Vizibil (km2)",
					en: "Visible (km2)"
				},
				format: "number"
			},
			{
				key: "height",
				label: {
					ro: "Inaltimea ochiului (m)",
					en: "Eye height (m)"
				},
				format: "number"
			}
		],
		rows: e.map((e) => ({
			...e,
			label: (t === "ro" ? e.name_ro : e.name) ?? e.id
		}))
	}),
	counted: !1,
	headline: (e) => {
		let t = Object.entries(e.stats).filter(([e, t]) => e.endsWith("_km2") && typeof t == "number").reduce((e, [, t]) => e + t, 0);
		return t > 0 ? {
			label: {
				ro: "vazut din punctele de vedere",
				en: "seen from the viewpoints"
			},
			value: t,
			unit: "km2"
		} : null;
	},
	stats: (e) => [{
		label: {
			ro: "Puncte de vedere in zona",
			en: "Viewpoints in view"
		},
		value: e.length
	}, {
		label: {
			ro: "Suprafata vizibila (total)",
			en: "Visible area (total)"
		},
		value: e.reduce((e, t) => e + Number(t.km2 ?? 0), 0),
		unit: "km2"
	}],
	story: (e, t, n, r) => {
		let i = n === "ro" ? `${t.name.ro}: ${e[1].value} km2 se vad din ${e[0].value} ${Number(e[0].value) === 1 ? "punct de vedere" : "puncte de vedere"}.` : `${t.name.en}: ${e[1].value} km2 can be seen from ${e[0].value} ${Number(e[0].value) === 1 ? "viewpoint" : "viewpoints"}.`;
		return r ? n === "ro" ? `${i} Relieful arată ce se vede din punctul ales (${r.replace("_", ", ")}).` : `${i} The relief shows what is seen from the chosen point (${r.replace("_", ", ")}).` : i;
	}
}, xi = Ue({
	id: "viata-deschis",
	engine: "g5-people",
	source: "species-hex-a",
	ramp: !0,
	credits: ["gbif-a"],
	profiles: ["public", "commercial"],
	title: {
		ro: "Cine mai trăiește în oraș (licențe deschise)",
		en: "Who else lives in the city (open licenses)"
	},
	note: {
		ro: "Doar observatiile cu licenta deschisa (CC0, CC BY): fauna mica e mai slab reprezentata.",
		en: "Only the openly licensed observations (CC0, CC BY): small fauna is less represented."
	}
}), Si = {
	light: "#1b5f85",
	dark: "#9ad7ff"
}, Ci = {
	light: "#8a6d3b",
	dark: "#e8c27a"
}, wi = {
	id: "zboruri",
	engine: "g5-people",
	title: {
		ro: "Zborurile",
		en: "Flights"
	},
	question: {
		ro: "Ce trece pe cer deasupra orașului într-o zi?",
		en: "What crosses the sky over the city in a day?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["flights"],
	credits: (e) => [e.sources.flights?.credit ?? "adsblol"],
	cartoucheNote: {
		ro: "Infrastructură, nu oameni: coduri anonime pe zi, fără înmatriculări",
		en: "Infrastructure, not people: daily anonymous codes, no registrations"
	},
	effect: "trails",
	loader: { kind: "flights" },
	limits: {
		ro: "Pozitii ADS-B receptionate in jurul aeroportului (adsb.lol), 11-17 oct 2026: cateva zile inregistrate, nu un an. Fiecare traseu are un cod anonim zilnic (fara hex, fara inmatriculare); indicativele apar doar la avioanele de linie; aeronavele marcate militar / privat au fost scoase inainte de procesare. Altitudinea e barometrica; ce nu s-a receptionat lipseste.",
		en: "ADS-B positions received around the airport (adsb.lol), 11-17 Oct 2026: a few recorded days, not a year. Every track carries a daily anonymous code (no hex, no registration); callsigns only for airliners; aircraft flagged military / private were dropped before processing. Altitude is barometric; what was not received is missing."
	},
	layers: (e) => [{
		id: "zboruri",
		type: "line",
		source: "flights",
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": [
				"match",
				["get", "kind"],
				"airline",
				Si[e.mode],
				Ci[e.mode]
			],
			"line-width": [
				"match",
				["get", "kind"],
				"airline",
				1,
				.7
			],
			"line-opacity": e.mode === "dark" ? .22 : .3
		}
	}],
	legend: (e) => [
		{
			label: {
				ro: "traseul unui avion de linie (ziua inregistrata)",
				en: "an airliner's track (the recorded day)"
			},
			color: Si[e.mode],
			kind: "line"
		},
		{
			label: {
				ro: "aviatie generala (anonim)",
				en: "general aviation (anonymous)"
			},
			color: Ci[e.mode],
			kind: "line"
		},
		{
			label: {
				ro: "dara de lumina: ultimele 15 minute pe ceas, culoarea = altitudinea",
				en: "light trail: the last 15 minutes on the clock, color = altitude"
			},
			color: e.palette.ramp[2],
			kind: "line"
		}
	],
	gradient: (e) => ({
		colors: e.palette.ramp,
		ticks: [
			"0",
			"3,7",
			"7,3",
			"11 km"
		],
		unit: "altitudine"
	}),
	pick: {
		layer: "zboruri",
		variant: (e) => e.id ? String(e.id) : void 0,
		picked: (e) => !!e
	},
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:zboruri") continue;
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				flight: e.flight ?? null,
				kind: e.kind ?? null,
				category: e.category ?? null,
				alt_max: e.alt_max ?? null,
				start: e.start ?? null,
				day: e.day ?? null,
				ground: e.ground ?? 0
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Zborurile din zona vizibila, in ziua inregistrata",
			en: "Flights in view, on the recorded day"
		},
		columns: [
			{
				key: "label",
				label: {
					ro: "Zbor",
					en: "Flight"
				}
			},
			{
				key: "kindLabel",
				label: {
					ro: "Tip",
					en: "Kind"
				}
			},
			{
				key: "time",
				label: {
					ro: "Ora primei pozitii",
					en: "First position"
				}
			},
			{
				key: "alt_max",
				label: {
					ro: "Altitudine max (m)",
					en: "Max altitude (m)"
				},
				format: "number"
			}
		],
		rows: e.sort((e, t) => Number(e.start ?? 0) - Number(t.start ?? 0)).slice(0, 80).map((e) => ({
			...e,
			label: e.flight ? String(e.flight) : t === "ro" ? "anonim" : "anonymous",
			kindLabel: e.kind === "airline" ? t === "ro" ? "linie" : "airliner" : t === "ro" ? "aviatie generala" : "general aviation",
			time: e.start === null ? "-" : `${String(Math.floor(Number(e.start) / 3600)).padStart(2, "0")}:${String(Math.floor(Number(e.start) % 3600 / 60)).padStart(2, "0")}`
		}))
	}),
	stats: (e) => {
		let t = e.filter((e) => e.kind === "airline").length, n = e.map((e) => e.alt_max).filter((e) => typeof e == "number");
		return [
			{
				label: {
					ro: "Trasee in zona vizibila",
					en: "Tracks in view"
				},
				value: e.length
			},
			{
				label: {
					ro: "Avioane de linie",
					en: "Airliners"
				},
				value: e.length ? Math.round(100 * t / e.length) : null,
				unit: "%"
			},
			{
				label: {
					ro: "Cel mai sus (m)",
					en: "Highest (m)"
				},
				value: n.length ? Math.max(...n) : null
			},
			{
				label: {
					ro: "Ziua inregistrata",
					en: "Recorded day"
				},
				value: e[0]?.day ?? null
			}
		];
	},
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} trasee inregistrate in ${e[3].value ?? "ziua aratata"}, ${e[1].value ?? "-"}% avioane de linie; cel mai sus la ${e[2].value ?? "-"} m.` : `${t.name.en}: ${e[0].value} recorded tracks on ${e[3].value ?? "the day shown"}, ${e[1].value ?? "-"}% airliners; the highest at ${e[2].value ?? "-"} m.`
}, Ti = {
	official_only: "#0072B2",
	ours_only: "#D55E00"
}, Ei = [
	"interpolate",
	["linear"],
	["zoom"],
	11,
	2,
	15,
	4
], Di = (e, t, n) => e.mode === "dark" ? n : Ti[t] ?? n, Oi = {
	id: "zgomot-acord",
	engine: "g4-environment",
	certainty: "likely",
	title: {
		ro: "Două hărți, aceeași întrebare: e liniște?",
		en: "Two maps, one question: is it quiet?"
	},
	question: {
		ro: "Pe ce străzi rezidențiale spun ambele hărți că e liniște?",
		en: "On which residential streets do both maps say it is quiet?"
	},
	appliesTo: ["oras"],
	requires: ["noise-agree"],
	credits: () => ["noise-estimate", "cluj-noise-pa"],
	limits: {
		ro: "Doar categorii: indicatorii diferă (oficial Lzsn pe fațade, după măsurile planului; al nostru un nivel tipic de zi după clasa drumului), deci nicio diferență în dB. Străzile rezidențiale și cele liniștite, eșantionate la 20 m acolo unde harta oficială are o bandă. Modele, nu măsurători.",
		en: "Categories only: the indicators differ (the official Lzsn on facades, after the plan's measures; ours a typical day level by road class), so no difference in dB. The residential and quiet streets, sampled every 20 m where the official map has a band. Models, not measurements."
	},
	layers: (e) => [
		{
			id: "zgomot-acord",
			type: "line",
			source: "noise-agree",
			"source-layer": "agree",
			minzoom: 11,
			filter: [
				"in",
				["get", "cat"],
				["literal", ["both_quiet", "neither"]]
			],
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": [
					"match",
					["get", "cat"],
					"both_quiet",
					y[0].color,
					y[3].color
				],
				"line-width": Ei,
				"line-opacity": .95
			}
		},
		{
			id: "zgomot-acord-oficial",
			type: "line",
			source: "noise-agree",
			"source-layer": "agree",
			minzoom: 11,
			filter: [
				"==",
				["get", "cat"],
				"official_only"
			],
			layout: {
				"line-join": "round",
				"line-cap": "butt"
			},
			paint: {
				"line-color": Di(e, "official_only", y[1].color),
				"line-width": Ei,
				"line-dasharray": y[1].dash,
				"line-opacity": .95
			}
		},
		{
			id: "zgomot-acord-noi",
			type: "line",
			source: "noise-agree",
			"source-layer": "agree",
			minzoom: 11,
			filter: [
				"==",
				["get", "cat"],
				"ours_only"
			],
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": Di(e, "ours_only", y[2].color),
				"line-width": Ei,
				"line-dasharray": y[2].dash,
				"line-opacity": .95
			}
		}
	],
	legend: (e) => y.map((t) => ({
		label: {
			en: `${t.label.en}${t.id === "both_quiet" ? " (ours under 53 dB, official Lzsn 50 dB or less)" : ""}`,
			ro: `${t.label.ro}${t.id === "both_quiet" ? " (al nostru sub 53 dB, oficial Lzsn 50 dB sau mai puțin)" : ""}`
		},
		color: Di(e, t.id, t.color),
		kind: t.id === "official_only" ? "dashed" : t.id === "ours_only" ? "dotted" : "line"
	})),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties;
			if (!n.layer.id.startsWith("od:zgomot-acord")) continue;
			let r = `${e.id}|${e.cat}`;
			e.id && !t.has(r) && t.set(r, {
				id: r,
				name: e.name ?? null,
				cat: e.cat ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Străzile din vedere, pe categorii (ambele hărți)",
			en: "The streets in view, by category (both maps)"
		},
		columns: [{
			key: "name",
			label: {
				ro: "Strada",
				en: "Street"
			}
		}, {
			key: "catLabel",
			label: {
				ro: "Categoria",
				en: "Category"
			}
		}],
		rows: e.map((e) => ({
			...e,
			catLabel: y.find((t) => t.id === e.cat)?.label[t] ?? e.cat
		}))
	}),
	stats: (e) => y.map((t) => ({
		label: {
			en: `${t.label.en}: street runs in view`,
			ro: `${t.label.ro}: tronsoane în vedere`
		},
		value: e.filter((e) => e.cat === t.id).length,
		unit: ""
	})),
	story: (e, t, n) => n === "ro" ? `${t.name.ro}, străzile din vedere: ${e[0].value} liniștite pe ambele hărți, ${e[1].value} doar pe harta oficială, ${e[2].value} doar în estimarea noastră. Modele, nu măsurători.` : `${t.name.en}, the streets in view: ${e[0].value} quiet on both maps, ${e[1].value} on the official map only, ${e[2].value} on our estimate only. Models, not measurements.`
}, B = [
	[50, "#e8f3c6"],
	[55, "#c9d94a"],
	[60, "#f2b134"],
	[65, "#f26b3a"],
	[70, "#e5484d"],
	[75, "#b4186b"]
], ki = [
	"step",
	["get", "db"],
	B[0][1],
	...B.slice(1).flatMap(([e, t]) => [e, t])
], Ai = {
	id: "zgomot-benzi",
	engine: "g4-environment",
	certainty: "foreseeable",
	title: {
		ro: "Zgomotul estimat, in benzi de 5 dB",
		en: "Estimated noise, in 5 dB bands"
	},
	question: {
		ro: "Unde ar fi străzile zgomotoase, după clasa drumului?",
		en: "Where would the streets be loud, by road class?"
	},
	appliesTo: ["oras"],
	requires: ["noise-bands"],
	credits: () => ["noise-estimate"],
	limits: {
		ro: "Estimare după clasa drumului din OpenStreetMap, pe o grilă de 25 m, în benzi de 5 dB (izolinii GDAL); nu măsurători, nu hartă oficială.",
		en: "An estimate by OpenStreetMap road class, on a 25 m grid, in 5 dB bands (GDAL isophones); not measurements, not the official map."
	},
	layers: () => [{
		id: "zgomot-benzi",
		type: "fill",
		source: "noise-bands",
		"source-layer": "bands",
		minzoom: 11,
		paint: {
			"fill-color": ki,
			"fill-opacity": .35
		}
	}],
	legend: () => B.map(([e, t], n) => ({
		label: {
			ro: n === B.length - 1 ? `${e} dB si peste` : `${e}-${e + 5} dB`,
			en: n === B.length - 1 ? `${e} dB and over` : `${e}-${e + 5} dB`
		},
		color: t,
		kind: "fill"
	})),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:zgomot-benzi") continue;
			let e = Number(n.properties.db), r = t.get(e) ?? {
				id: String(e),
				db: e,
				polygons: 0
			};
			r.polygons = Number(r.polygons) + 1, t.set(e, r);
		}
		return [...t.values()].sort((e, t) => Number(t.db) - Number(e.db));
	},
	listView: (e) => ({
		caption: {
			ro: "Benzile estimarii in zona vizibila",
			en: "The estimate's bands in view"
		},
		columns: [{
			key: "db",
			label: {
				ro: "Banda (dB)",
				en: "Band (dB)"
			},
			format: "number"
		}, {
			key: "polygons",
			label: {
				ro: "Poligoane in vedere",
				en: "Polygons in view"
			},
			format: "number"
		}],
		rows: e
	}),
	stats: (e) => [{
		label: {
			ro: "Banda cea mai zgomotoasa in vedere",
			en: "The loudest band in view"
		},
		value: e.length ? Number(e[0].db) : null,
		unit: "dB"
	}],
	story: (e, t, n) => e[0].value === null ? "" : n === "ro" ? `${t.name.ro}, estimarea după clasa drumului: în vedere, cea mai zgomotoasă bandă e ${e[0].value} dB. Nu sunt măsurători.` : `${t.name.en}, the road-class estimate: in view, the loudest band is ${e[0].value} dB. Not measurements.`
}, ji = [
	"#e8f3c6",
	"#c9d94a",
	"#f2b134",
	"#f26b3a",
	"#e5484d",
	"#b4186b",
	"#5e0b45"
], Mi = [
	50,
	55,
	60,
	65,
	70,
	75,
	80
], Ni = (e) => e === "noapte" ? "Ln" : "Lzsn", Pi = [
	"step",
	["get", "db"],
	ji[0],
	...Mi.slice(1).flatMap((e, t) => [e, ji[t + 1]])
], Fi = {
	id: "zgomot-oficial",
	engine: "p3-scenario",
	certainty: "likely",
	title: {
		ro: "Zgomotul din planul de acțiune (oficial, un model)",
		en: "Noise from the action plan (official, a model)"
	},
	question: {
		ro: "Unde ar rămâne străzile zgomotoase după măsurile planului?",
		en: "Where would the streets stay loud after the plan's measures?"
	},
	appliesTo: ["oras"],
	requires: ["noise-pa"],
	credits: () => ["cluj-noise-pa"],
	variants: [{
		id: "zi",
		label: {
			ro: "Zi-seara-noapte (Lzsn)",
			en: "Day-evening-night (Lden)"
		}
	}, {
		id: "noapte",
		label: {
			ro: "Noaptea (Ln)",
			en: "Night (Lnight)"
		}
	}],
	limits: {
		ro: "Scenariul planului de actiune 2026 DUPA masuri, calculat de VIBROCOMP din modelul de transport PMUD; nu sunt masuratori si nu e situatia din 2021. Doar traficul rutier urban (fara DN / DJ, tramvai, industrie). Refolosit în baza Legii 179/2022 după cererea scrisă 871215/2026, fără răspuns; retras dacă Primăria cere.",
		en: "The 2026 action plan's scenario AFTER its measures, computed by VIBROCOMP from the PMUD transport model; not measurements and not the 2021 situation. Urban road traffic only (no national / county roads, tram, industry). Reused under Law 179/2022 after a written request (871215/2026), unanswered; removed if the city asks."
	},
	layers: (e, t) => [{
		id: "zgomot-oficial",
		type: "fill",
		source: "noise-pa",
		"source-layer": "noise",
		minzoom: 11,
		filter: [
			"all",
			[
				"==",
				["get", "period"],
				Ni(t)
			],
			[
				">=",
				["get", "db"],
				50
			]
		],
		paint: {
			"fill-color": Pi,
			"fill-opacity": .35
		}
	}],
	legend: (e, t) => Mi.map((e, n) => ({
		label: t ? {
			ro: `${e}-${e + 5} dB ${Ni(t)}`,
			en: `${e}-${e + 5} dB ${Ni(t) === "Ln" ? "Lnight" : "Lden"}`
		} : {
			ro: `${e}-${e + 5} dB`,
			en: `${e}-${e + 5} dB`
		},
		color: ji[n],
		kind: "fill"
	})),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:zgomot-oficial") continue;
			let e = Number(n.properties.db), r = t.get(e) ?? {
				id: String(e),
				db: e,
				polygons: 0
			};
			r.polygons = Number(r.polygons) + 1, t.set(e, r);
		}
		return [...t.values()].sort((e, t) => Number(t.db) - Number(e.db));
	},
	listView: (e) => ({
		caption: {
			ro: "Benzile de zgomot in zona vizibila (scenariul planului)",
			en: "The noise bands in view (the plan's scenario)"
		},
		columns: [{
			key: "db",
			label: {
				ro: "Banda (dB)",
				en: "Band (dB)"
			},
			format: "number"
		}, {
			key: "polygons",
			label: {
				ro: "Poligoane in vedere",
				en: "Polygons in view"
			},
			format: "number"
		}],
		rows: e
	}),
	stats: (e) => [{
		label: {
			ro: "Banda cea mai zgomotoasa in vedere",
			en: "The loudest band in view"
		},
		value: e.length ? Number(e[0].db) : null,
		unit: "dB"
	}],
	story: (e, t, n) => e[0].value === null ? "" : n === "ro" ? `${t.name.ro}, scenariul planului de actiune 2026: in vedere, cea mai zgomotoasa banda e ${e[0].value} dB. Nu sunt masuratori.` : `${t.name.en}, the 2026 action plan's scenario: in view, the loudest band is ${e[0].value} dB. Not measurements.`
}, Ii = {
	wall: {
		ro: "zid",
		en: "wall"
	},
	tower: {
		ro: "turn sau bastion",
		en: "tower or bastion"
	},
	gate: {
		ro: "poarta",
		en: "gate"
	}
}, Li = {
	id: "ziduri",
	engine: "g3-terrain",
	title: {
		ro: "Zidurile cetatii",
		en: "The city walls"
	},
	question: {
		ro: "Ce a rămas din zidurile orașului?",
		en: "What is left of the city walls?"
	},
	appliesTo: ["oras"],
	requires: ["citywalls"],
	credits: () => ["osm"],
	limits: {
		ro: "Doar ce e cartat în OpenStreetMap: bucățile de zid și turnurile desenate de voluntari. Traseul pierdut al zidurilor nu e reconstituit; porțile cartate sunt ale cetății de pe Cetățuie, nu ale zidului, și nu sunt desenate aici.",
		en: "Only what is mapped in OpenStreetMap: the stretches of wall and the towers volunteers drew. The walls' lost course is not reconstructed; the mapped gates are the citadel's on Cetatuia, not the walls', and are not drawn here."
	},
	layers: (e) => {
		let t = e.ui?.["accent-graphic"] ?? e.palette.accent;
		return [
			{
				id: "ziduri",
				type: "line",
				source: "citywalls",
				filter: [
					"==",
					["get", "kind"],
					"wall"
				],
				paint: {
					"line-color": t,
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						13,
						2,
						17,
						7
					]
				}
			},
			{
				id: "ziduri-turnuri",
				type: "circle",
				source: "citywalls",
				filter: [
					"==",
					["get", "kind"],
					"tower"
				],
				paint: {
					"circle-radius": [
						"interpolate",
						["linear"],
						["zoom"],
						13,
						3,
						17,
						7
					],
					"circle-color": t,
					"circle-stroke-color": t,
					"circle-stroke-width": 2
				}
			},
			{
				id: "ziduri-nume",
				type: "symbol",
				source: "citywalls",
				filter: [
					"all",
					[
						"==",
						["get", "kind"],
						"tower"
					],
					["has", "name"]
				],
				minzoom: 14,
				layout: {
					"text-field": ["get", "name"],
					"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
					"text-size": 11.5,
					"text-anchor": "top",
					"text-offset": [0, .8],
					"text-max-width": 9
				},
				paint: {
					"text-color": e.palette.ink,
					"text-halo-color": e.palette.bg,
					"text-halo-width": 1.6
				}
			}
		];
	},
	legend: (e) => [{
		label: {
			ro: "zid medieval cartat (OSM)",
			en: "mapped stretch of wall (OSM)"
		},
		color: e.ui?.["accent-graphic"] ?? e.palette.accent,
		kind: "line"
	}, {
		label: {
			ro: "turn sau bastion",
			en: "tower or bastion"
		},
		color: e.ui?.["accent-graphic"] ?? e.palette.accent,
		kind: "point"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (!n.layer.id.startsWith("od:ziduri")) continue;
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				name: e.name ?? null,
				kind: String(e.kind),
				m: e.m ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Bucatile zidurilor din zona vizibila",
			en: "Pieces of the walls in view"
		},
		columns: [
			{
				key: "name",
				label: {
					ro: "Nume",
					en: "Name"
				}
			},
			{
				key: "kindName",
				label: {
					ro: "Ce e",
					en: "What"
				}
			},
			{
				key: "m",
				label: {
					ro: "Lungime",
					en: "Length"
				},
				format: "m"
			}
		],
		rows: e.map((e) => ({
			...e,
			kindName: Ii[e.kind]?.[t] ?? e.kind
		}))
	}),
	stats: (e) => [{
		label: {
			ro: "Zid cartat in zona vizibila",
			en: "Mapped wall in view"
		},
		value: e.reduce((e, t) => e + (typeof t.m == "number" ? t.m : 0), 0),
		unit: "m"
	}, {
		label: {
			ro: "Turnuri si bastioane",
			en: "Towers and bastions"
		},
		value: e.filter((e) => e.kind === "tower").length
	}],
	story: (e, t, n) => {
		let [r, i] = e.map((e) => e.value);
		return n === "ro" ? `${t.name.ro}: ${r} m de zid cartat, ${i} turnuri sau bastioane in zona vizibila.` : `${t.name.en}: ${r} m of mapped wall, ${i} towers or bastions in view.`;
	}
}, Ri = {
	id: "cluj-napoca",
	type: "oras",
	name: {
		ro: "Cluj-Napoca",
		en: "Cluj-Napoca"
	},
	codes: { siruta: "54975" },
	country: "RO",
	adminRegion: "RO11",
	center: [23.5899, 46.7697],
	bbox: [
		23.47,
		46.71,
		23.72,
		46.82
	],
	camera: {
		zoom: 13.2,
		pitch: 55,
		bearing: -20
	},
	visible: !0,
	timezone: "Europe/Bucharest",
	osmExtract: "europe/romania",
	osmBoundary: 3277038,
	subunits: [],
	sources: {
		crossings: {
			kind: "geojson",
			url: "data/cluj-napoca/crossings.geojson",
			credit: "osm"
		},
		furniture: {
			kind: "geojson",
			url: "data/cluj-napoca/furniture.geojson",
			credit: "osm"
		},
		buildings: {
			kind: "pmtiles",
			url: "data/cluj-napoca/buildings-cf.pmtiles",
			credit: "overture"
		},
		trees: {
			kind: "pmtiles",
			url: "data/cluj-napoca/trees.pmtiles",
			credit: "osm",
			seriesCredit: { mapped_by_year: "ohsome" }
		},
		"missing-trees": {
			kind: "pmtiles",
			url: "data/cluj-napoca/missing-trees.pmtiles",
			credit: "osm"
		},
		transit: {
			kind: "pmtiles",
			url: "data/cluj-napoca/transit.pmtiles",
			credit: "osm"
		},
		terrain: {
			kind: "raster-dem",
			url: "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",
			credit: "terrain"
		},
		noise: {
			kind: "pmtiles",
			url: "data/cluj-napoca/noise.pmtiles",
			credit: "osm"
		},
		water: {
			kind: "pmtiles",
			url: "data/cluj-napoca/water.pmtiles",
			credit: "osm"
		},
		flood: {
			kind: "pmtiles",
			url: "data/cluj-napoca/flood.pmtiles",
			credit: "copernicus-dem"
		},
		"flood-anar": {
			kind: "pmtiles",
			url: "data/cluj-napoca/flood-anar.pmtiles",
			credit: "anar-hazard"
		},
		geology: {
			kind: "pmtiles",
			url: "data/cluj-napoca/geology.pmtiles",
			credit: "igr-geology"
		},
		landmarks: {
			kind: "geojson",
			url: "data/cluj-napoca/landmarks.geojson",
			credit: "osm"
		},
		citywalls: {
			kind: "geojson",
			url: "data/cluj-napoca/citywalls.geojson",
			credit: "osm"
		},
		districts: {
			kind: "geojson",
			url: "data/cluj-napoca/districts.geojson",
			credit: "osm"
		},
		paving: {
			kind: "geojson",
			url: "data/cluj-napoca/paving.geojson",
			credit: "osm"
		},
		ortho: {
			kind: "pmtiles-raster",
			url: "data/cluj-napoca/ortho.pmtiles",
			credit: "mapn-ortho"
		},
		s2: {
			kind: "pmtiles-raster",
			url: "data/cluj-napoca/s2.pmtiles",
			credit: "copernicus-s2"
		},
		weather: {
			kind: "geojson",
			url: "data/cluj-napoca/weather-stations.geojson",
			credit: "anm"
		}
	},
	modules: [
		"geologie",
		"cladiri-3d",
		"copaci-lipsa",
		"copaci-lipsa-umbra",
		"relief-real",
		"relief",
		"zgomot",
		"marea-sunet",
		"ape",
		"inundatie",
		"inundatii-oficiale",
		"ortofoto",
		"satelit"
	],
	defaultTheme: "civic",
	layerCredits: {
		"dish-places": "osm",
		"hiking-around": ["osm", "copernicus-dem"],
		"tour-zones": ["osm", "copernicus-dem"],
		"trail-bands": "osm",
		"weather-grid": "anm",
		"ortho-mapn": "mapn-ortho",
		ski: "osm",
		"tour-labels": "osm",
		"walk-iso-areas": "osm",
		"access-osm": "osm",
		canal: "osm",
		"data-check": "osm",
		green_districts: "osm",
		"lamps-coverage": "osm",
		mountains: "osm",
		"osm-then-now": "osm",
		pavaj: "osm",
		tallest: "osm",
		"flood-walls": "anar-hazard",
		"hex-relief": "terrain",
		isovist: "overture",
		"noise-grid": ["noise-estimate", "overture"]
	},
	credits: {
		"noise-estimate": {
			text: "Roads: OpenStreetMap · noise: estimated by road class",
			short: {
				en: "Roads: OpenStreetMap · noise: estimated by road class",
				ro: "Drumuri: OpenStreetMap · zgomot: estimat după clasa drumului"
			},
			license: "Roads and railways ODbL-1.0; the noise levels are our estimate by road class, not a measurement",
			url: "https://www.openstreetmap.org/copyright",
			tier: "A"
		},
		chm: {
			text: "Meta and World Resources Institute (WRI) - 2024. High Resolution Canopy Height Maps (CHM). Source imagery for CHM © 2016 Maxar. Accessed 26 October 2026 from https://registry.opendata.aws/dataforgood-fb-forests/",
			short: {
				ro: "Coronament: Meta & WRI, CC BY 4.0",
				en: "Canopy: Meta & WRI, CC BY 4.0"
			},
			license: "CC BY 4.0",
			url: "https://registry.opendata.aws/dataforgood-fb-forests/",
			tier: "A"
		},
		osm: {
			text: "(c) OpenStreetMap contributors",
			short: "© OpenStreetMap contributors, ODbL",
			license: "ODbL-1.0",
			url: "https://www.openstreetmap.org/copyright",
			tier: "A",
			name: "OpenStreetMap"
		},
		"igr-geology": {
			text: "Harta geologica a Romaniei 1:1.000.000 (Institutul Geologic al Romaniei, 1978; Sandulescu, Krautner et al.), data.gov.ro",
			license: "CC BY 4.0",
			url: "https://data.gov.ro/dataset/harta-geologica-a-romaniei-scara-1-1-000-000",
			tier: "A"
		},
		openfreemap: {
			text: "OpenFreeMap",
			license: "see openfreemap.org",
			url: "https://openfreemap.org",
			tier: "A"
		},
		overture: {
			text: "© OpenStreetMap contributors, Overture Maps Foundation",
			short: "Overture Maps Foundation",
			license: "ODbL-1.0 (footprints and tags from OpenStreetMap); CDLA Permissive 2.0 (footprints detected from imagery)",
			url: "https://docs.overturemaps.org/attribution/",
			tier: "A"
		},
		terrain: {
			text: "Terrain Tiles (AWS Open Data). Europe terrain data produced using Copernicus data and information funded by the European Union - EU-DEM layers. United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. Global ETOPO1 terrain data U.S. National Oceanic and Atmospheric Administration",
			short: {
				ro: "Relief: Copernicus, USGS, NOAA",
				en: "Terrain: Copernicus, USGS, NOAA"
			},
			license: "open data, attribution",
			url: "https://registry.opendata.aws/terrain-tiles/",
			tier: "A"
		},
		"esa-worldcover": {
			text: "© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium",
			license: "CC BY 4.0",
			url: "https://esa-worldcover.org/en/data-access",
			tier: "A"
		},
		"copernicus-dem": {
			text: "Copernicus DEM GLO-30 (c) DLR / Airbus, provided under COPERNICUS by the EU and ESA",
			license: "free use with attribution",
			url: "https://registry.opendata.aws/copernicus-dem/",
			tier: "A",
			provider: "copernicus",
			part: "Copernicus DEM GLO-30 (c) DLR / Airbus"
		},
		"anar-hazard": {
			text: "Source: National Administration \"Romanian Waters\", datasets «Hazard 10% - ciclul II», «Hazard 1% - ciclul II», «Hazard 0.1% - ciclul II», licensed under CC BY 4.0.",
			textRo: "Sursa: Administrația Națională „Apele Române”, seturile de date «Hazard 10% - ciclul II», «Hazard 1% - ciclul II», «Hazard 0.1% - ciclul II», licențiate sub CC BY 4.0.",
			short: {
				en: "National Administration \"Romanian Waters\", «Hazard 10% / 1% / 0.1% - ciclul II», CC BY 4.0",
				ro: "Administrația Națională „Apele Române”, «Hazard 10% / 1% / 0.1% - ciclul II», CC BY 4.0"
			},
			license: "CC BY 4.0",
			url: "https://harticiclul2.inundatii.ro/",
			tier: "A",
			name: "ANAR"
		},
		"paving-model": {
			text: "Paving: modelled after my photos (illustrative); OpenStreetMap surface=sett",
			short: {
				en: "Paving: modeled after my photos (illustrative); OpenStreetMap surface=sett",
				ro: "Pavaj: modelat după pozele mele (ilustrativ); OpenStreetMap surface=sett"
			},
			license: "CC BY 4.0; the OpenStreetMap part ODbL-1.0",
			url: "https://maptheclouds.com/",
			tier: "A"
		},
		"mapn-ortho": {
			text: "Ortofoto 1:5000: MApN - Agentia de Informatii Geospatiale a Apararii, data.gov.ro",
			license: "CC BY 4.0",
			url: "https://data.gov.ro/dataset/ortofotoplan-scara-1-5000-pentru-teritoriul-romaniei",
			tier: "A"
		},
		"copernicus-s2": {
			text: "Contains modified Copernicus Sentinel data 2025 (Sentinel-2 L2A true colour, June-August 2025), via Earth Search (Element84, AWS open data)",
			short: {
				en: "Contains modified Copernicus Sentinel data 2025",
				ro: "Conține date Copernicus Sentinel modificate, 2025"
			},
			license: "Copernicus Sentinel data, free and open",
			url: "https://registry.opendata.aws/sentinel-2-l2a-cogs/",
			tier: "A"
		},
		anm: {
			text: "Weather and climate: ANM, Meteo Romania, Date deschise (opendata.geo.meteoromania.ro)",
			license: "CC BY 4.0",
			url: "https://opendata.geo.meteoromania.ro/",
			tier: "A"
		}
	},
	creditProviders: { copernicus: {
		ro: "{parts}, furnizate prin COPERNICUS de UE și ESA",
		en: "{parts}, provided under COPERNICUS by the EU and ESA"
	} },
	inferGables: !0,
	demolished: {
		ids: [
			"ov/ea5aadc6-5e03-4d27-927f-46032d8fcc69",
			"ov/6172c34e-d118-457e-926f-ff90d912ae56",
			"ov/846484b4-593f-46cf-813b-9ef964b90a81",
			"ov/0851b2f3-0a50-4457-8fa5-ff65333cc584"
		],
		source: "checked on site, Nov 2026",
		note: ""
	},
	buildingOverrides: {
		"ov/ff076f31-bb91-4102-b0f3-30fa078a2bd4": {
			h: 4,
			roof: "flat"
		},
		"ov/393b34cd-3281-40c6-a2eb-cadf22153669": { roof: "flat" },
		"ov/dcbd3fdc-1fa5-4ff3-865e-eba9831c1b47": {
			h: 5.2,
			base: 4.6,
			roof: "flat"
		}
	}
}, zi = {
	9: {
		ro: "celule de 0,11 km2",
		en: "cells of 0.11 km2"
	},
	8: {
		ro: "celule de 0,74 km2",
		en: "cells of 0.74 km2"
	},
	7: {
		ro: "celule de 5,2 km2",
		en: "cells of 5.2 km2"
	}
};
function Bi(e) {
	let t = `acces-parc-${e}`;
	return {
		id: t,
		engine: "g5-people",
		group: "acces-parc",
		title: {
			ro: `Drumul pe jos pana la un parc, ${zi[e].ro}`,
			en: `The walk to a park, ${zi[e].en}`
		},
		question: {
			ro: "Cati locuitori ajung pe jos in 10 minute la un parc, si ce se schimba cand schimbam marimea hexagonului?",
			en: "How many residents reach a park on foot in 10 minutes, and what changes when the hexagon changes size?"
		},
		appliesTo: ["oras"],
		requires: ["park-access"],
		credits: () => ["osm", "ghsl-pop"],
		certainty: "likely",
		simulation: {
			ro: [
				"Drumul pe jos e un model: reteaua OSM pe unde se poate merge, 4,5 km/h, 4 pe poteci, 2 pe scari, fara pante si fara asteptat la treceri.",
				"Un parc e atins la nodurile de langa conturul lui (la cel mult 50 m); OSM nu spune daca intrarea e deschisa sau drumul sigur.",
				"Locuitorii sunt estimati (JRC GHS-POP 2025, celule de 100 m) si sunt acelasi set la toate marimile hexagonului: procentul servit nu se schimba cu marimea, se schimba verdictul celulei."
			],
			en: [
				"The walk is a model: the OSM network where people may walk, 4.5 km/h, 4 on paths, 2 on steps, no slopes and no waiting at crossings.",
				"A park is reached at the network nodes next to its outline (within 50 m); OSM does not say whether an entrance is open or the way safe.",
				"Residents are estimated (JRC GHS-POP 2025, 100 m cells) and are the same set at every hexagon size: the share served does not change with the size, the cell's verdict does."
			]
		},
		limits: {
			ro: "Locuitorii sunt un model care subestimeaza locurile cu crestere rapida, ca Floresti (in afara limitei orasului, deci nenumarat aici); in oras modelul da mai multi oameni decat recensamantul din 2021. Parcurile sunt cele cartate in OSM; padurile (Hoia, Faget) sunt numarate separat. Nimic de aici nu masoara cine merge unde.",
			en: "Residents are a model that underestimates fast-growing places such as Floresti (outside the city line, so not counted here); in the city the model puts more people than the 2021 census counted. Parks are those mapped in OSM; the woods (Hoia, Faget) are counted apart. Nothing here measures who walks where."
		},
		layers: () => [{
			id: t,
			type: "fill-extrusion",
			source: "park-access",
			filter: [
				"all",
				[
					"==",
					["get", "res"],
					e
				],
				[
					">",
					["get", "pop"],
					0
				]
			],
			paint: {
				"fill-extrusion-height": [
					"interpolate",
					["linear"],
					[
						"coalesce",
						["get", "density_km2"],
						0
					],
					0,
					0,
					te,
					600
				],
				"fill-extrusion-color": [
					"step",
					[
						"coalesce",
						["get", "walk_pct"],
						0
					],
					h[0],
					d[0],
					h[1],
					d[1],
					h[2]
				],
				"fill-extrusion-opacity": .88,
				"fill-extrusion-vertical-gradient": !0
			}
		}],
		legend: () => re(null, e, "en").map((t, n) => ({
			label: {
				ro: re(null, e, "ro")[n].label,
				en: t.label
			},
			color: t.color
		})),
		rows: (e) => {
			let t = /* @__PURE__ */ new Map();
			for (let n of e) {
				let e = n.properties;
				t.has(String(e.id)) || t.set(String(e.id), {
					id: String(e.id),
					res: e.res,
					pop: e.pop,
					walk_pct: e.walk_pct,
					line_pct: e.line_pct,
					mean_min: e.mean_min,
					density_km2: e.density_km2
				});
			}
			return [...t.values()];
		},
		listView: (e) => ({
			caption: {
				ro: "Cele mai dense celule din zona vizibila: locuitori si cati ajung pe jos la un parc in 10 minute (estimat)",
				en: "The densest cells in view: residents and how many reach a park on foot in 10 minutes (estimated)"
			},
			columns: [
				{
					key: "id",
					label: {
						ro: "Celula H3",
						en: "H3 cell"
					}
				},
				{
					key: "pop",
					label: {
						ro: "Locuitori (estimat)",
						en: "Residents (estimated)"
					},
					format: "number"
				},
				{
					key: "walk_pct",
					label: {
						ro: "% la 10 min pe jos",
						en: "% within 10 min on foot"
					},
					format: "number"
				},
				{
					key: "line_pct",
					label: {
						ro: "% in cercul de 750 m",
						en: "% in the 750 m circle"
					},
					format: "number"
				},
				{
					key: "density_km2",
					label: {
						ro: "Locuitori pe km2",
						en: "Residents per km2"
					},
					format: "number"
				}
			],
			rows: [...e].sort((e, t) => Number(t.density_km2 ?? 0) - Number(e.density_km2 ?? 0)).slice(0, 30)
		}),
		stats: (e) => {
			let t = e.reduce((e, t) => e + Number(t.pop ?? 0), 0), n = e.reduce((e, t) => e + Number(t.pop ?? 0) * Number(t.walk_pct ?? 0) / 100, 0);
			return [
				{
					label: {
						ro: "Celule in zona",
						en: "Cells in view"
					},
					value: e.length
				},
				{
					label: {
						ro: "Locuitori in zona (estimat)",
						en: "Residents in view (estimated)"
					},
					value: Math.round(t)
				},
				{
					label: {
						ro: "Din ei, la 10 minute pe jos de un parc",
						en: "Of them, within 10 minutes' walk of a park"
					},
					value: t > 0 ? Math.round(100 * n / t) : null,
					unit: "%"
				}
			];
		},
		story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} celule in zona vizibila, ${e[1].value} locuitori (estimat), ${e[2].value ?? "-"} % la 10 minute pe jos de un parc.` : `${t.name.en}: ${e[0].value} cells in view, ${e[1].value} residents (estimated), ${e[2].value ?? "-"}% within 10 minutes' walk of a park.`
	};
}
var Vi = Bi(7), Hi = Bi(8), Ui = Bi(9), Wi = [
	[
		"#006400",
		"Copaci",
		"Tree cover"
	],
	[
		"#ffbb22",
		"Arbusti",
		"Shrubland"
	],
	[
		"#ffff4c",
		"Pajisti",
		"Grassland"
	],
	[
		"#f096ff",
		"Teren arabil",
		"Cropland"
	],
	[
		"#fa0000",
		"Construit",
		"Built-up"
	],
	[
		"#b4b4b4",
		"Teren gol",
		"Bare / sparse vegetation"
	],
	[
		"#0064c8",
		"Apa permanenta",
		"Permanent water"
	],
	[
		"#0096a0",
		"Zone umede",
		"Herbaceous wetland"
	]
], Gi = {
	id: "acoperire",
	engine: "g3-terrain",
	title: {
		ro: "Ce acopera pamantul",
		en: "What covers the ground"
	},
	question: {
		ro: "Cat e padure, camp, pajiste si cat e construit, vazut din satelit?",
		en: "How much is forest, field, meadow and how much is built, seen from the satellites?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["landcover"],
	credits: (e) => [e.sources.landcover?.credit ?? "esa-worldcover"],
	limits: {
		ro: "Clasificare automata din satelit la 10 m, anul 2021: o curte mica sau un sir de copaci pe strada se pierd, iar un acoperis verde poate iesi \"pajiste\". Acuratetea globala declarata de ESA e ~77 %.",
		en: "An automatic classification from the satellites at 10 m, year 2021: a small yard or a row of street trees are lost, and a green roof can come out as \"grassland\". ESA states ~77 % overall accuracy."
	},
	layers: () => [{
		id: "acoperire",
		type: "raster",
		source: "landcover",
		paint: {
			"raster-opacity": .75,
			"raster-resampling": "nearest",
			"raster-fade-duration": 0
		}
	}],
	legend: () => Wi.map(([e, t, n]) => ({
		label: {
			ro: t,
			en: n
		},
		color: e,
		kind: "fill"
	})),
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Un raster fara obiecte: ponderea fiecarei clase e in graficul de sub strat (si ca tabel)",
			en: "A raster without objects: each class's share is in the chart under the layer (and as a table)"
		},
		columns: [],
		rows: []
	}),
	stats: () => [{
		label: {
			ro: "Rezolutia la sol",
			en: "Ground resolution"
		},
		value: 10,
		unit: "m"
	}, {
		label: {
			ro: "Anul",
			en: "Year"
		},
		value: 2021
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro} vazut de sateliti: ce acopera pamantul, la 10 m (ESA WorldCover 2021).` : `${t.name.en} seen by the satellites: what covers the ground, at 10 m (ESA WorldCover 2021).`
}, Ki = [
	[-1e4, "#020a16"],
	[-6e3, "#06203a"],
	[-4e3, "#0a3354"],
	[-2e3, "#0f4a6e"],
	[-500, "#17668a"],
	[-120, "#2b8ca3"],
	[-20, "#5fb4bf"]
], qi = {
	id: "batimetrie",
	engine: "g3-terrain",
	title: {
		ro: "Fundul oceanelor",
		en: "The ocean floor"
	},
	question: {
		ro: "Cum arată Pământul sub apă?",
		en: "What does the Earth look like under the water?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["terrain"],
	credits: (e) => [e.sources.terrain?.credit ?? "terrain"],
	limits: {
		ro: "Adâncimile vin din dalele de teren deschise (ETOPO1 sub mare, ~1,8 km): munții și fosele mari se văd, detaliile de coastă nu. Uscatul rămâne al celorlalte straturi.",
		en: "The depths come from the open terrain tiles (ETOPO1 under the sea, ~1.8 km): the great ridges and trenches show, the coastal detail does not. The land is left to the other layers."
	},
	layers: () => [{
		id: "batimetrie",
		type: "color-relief",
		source: "terrain",
		maxzoom: 11,
		paint: {
			"color-relief-color": [
				"interpolate",
				["linear"],
				["elevation"],
				...Ki.flat(),
				-.5,
				"rgba(95,180,191,0.85)",
				0,
				"rgba(0,0,0,0)"
			],
			"color-relief-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				9,
				.9,
				10.5,
				0
			]
		}
	}],
	legend: () => [
		{
			label: {
				ro: "platforma continentala (0-120 m)",
				en: "continental shelf (0-120 m)"
			},
			color: "#2b8ca3",
			kind: "fill"
		},
		{
			label: {
				ro: "2.000 m",
				en: "2,000 m"
			},
			color: "#0f4a6e",
			kind: "fill"
		},
		{
			label: {
				ro: "6.000 m si mai adanc",
				en: "6,000 m and deeper"
			},
			color: "#06203a",
			kind: "fill"
		}
	],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Adancimile nu au obiecte de listat; sursa e in credite",
			en: "The depths have no objects to list; the source is in the credits"
		},
		columns: [],
		rows: []
	}),
	stats: () => [],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: fundul oceanelor din dalele de teren deschise.` : `${t.name.en}: the ocean floor from the open terrain tiles.`
}, Ji = {
	id: "caldura",
	engine: "g4-environment",
	title: {
		ro: "Caldura suprafetei, vara",
		en: "The ground's summer heat"
	},
	question: {
		ro: "Unde se încinge orașul vara?",
		en: "Where does the city heat up in summer?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["lst"],
	credits: () => ["usgs-landsat"],
	limits: {
		ro: "Temperatura suprafetei (acoperisuri, asfalt, iarba, frunze) masurata de satelit pe la ora 11, in zilele senine de vara, la 30 m: nu temperatura aerului, care e mult mai mica pe asfalt in plin soare. O medie a catorva zile, nu o zi anume.",
		en: "The temperature of the surface (roofs, asphalt, grass, leaves) measured by the satellite at about 11:00 on clear summer days, at 30 m: not the air's, which is far lower over asphalt in full sun. A mean of a few days, not a given day."
	},
	layers: () => [{
		id: "caldura",
		type: "raster",
		source: "lst",
		paint: {
			"raster-opacity": .8,
			"raster-resampling": "linear",
			"raster-fade-duration": 0
		}
	}],
	legend: () => [
		{
			label: {
				ro: "mai răcoros decât restul orașului",
				en: "cooler than the rest of the city"
			},
			color: "#3168b4",
			kind: "fill"
		},
		{
			label: {
				ro: "pe la mijloc",
				en: "about the middle"
			},
			color: "#faf0be",
			kind: "fill"
		},
		{
			label: {
				ro: "cel mai fierbinte din oraș",
				en: "the hottest in the city"
			},
			color: "#c82828",
			kind: "fill"
		}
	],
	rows: () => [],
	listView: () => ({
		caption: {
			ro: "Un raster fără obiecte: media pe cartiere e în graficul de sub strat (și ca tabel)",
			en: "A raster without objects: the neighborhoods' means are in the chart under the layer (and as a table)"
		},
		columns: [],
		rows: []
	}),
	stats: () => [{
		label: {
			ro: "Rezolutia la sol",
			en: "Ground resolution"
		},
		value: 30,
		unit: "m"
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro} vara, vazut de Landsat: unde se incinge suprafata, la 30 m.` : `${t.name.en} in summer, seen by Landsat: where the surface heats up, at 30 m.`
}, Yi = {
	id: "catarare",
	engine: "g5-people",
	title: {
		ro: "Catarare: zone si trasee",
		en: "Climbing: zones and routes"
	},
	question: {
		ro: "Unde se cațără aici și ce trasee sunt?",
		en: "Where do people climb here, and which routes?"
	},
	appliesTo: ["zona"],
	requires: ["climbing"],
	credits: () => ["cheileaiudului"],
	layers: (e) => {
		let t = e.mode === "dark" ? "#ff8a3d" : "#c2410c";
		return [
			{
				id: "catarare-halou",
				type: "circle",
				source: "climbing",
				filter: [
					"==",
					["get", "type"],
					"zone"
				],
				paint: {
					"circle-color": t,
					"circle-radius": [
						"*",
						5.8,
						["sqrt", [
							"max",
							1,
							[
								"coalesce",
								["get", "routes"],
								1
							]
						]]
					],
					"circle-blur": 1,
					"circle-opacity": .4
				}
			},
			{
				id: "catarare",
				type: "circle",
				source: "climbing",
				filter: [
					"==",
					["get", "type"],
					"route"
				],
				paint: {
					"circle-color": t,
					"circle-radius": .1,
					"circle-opacity": 0
				}
			},
			{
				id: "catarare-zone",
				type: "circle",
				source: "climbing",
				filter: [
					"==",
					["get", "type"],
					"zone"
				],
				paint: {
					"circle-color": t,
					"circle-radius": [
						"*",
						2.2,
						["sqrt", [
							"max",
							1,
							[
								"coalesce",
								["get", "routes"],
								1
							]
						]]
					],
					"circle-stroke-color": e.palette.bg,
					"circle-stroke-width": 1.5
				}
			},
			{
				id: "catarare-nume",
				type: "symbol",
				source: "climbing",
				filter: [
					"==",
					["get", "type"],
					"zone"
				],
				layout: {
					"text-field": [
						"concat",
						["get", "zone"],
						"\n",
						["to-string", ["get", "routes"]],
						" trasee"
					],
					"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
					"text-size": 12,
					"text-offset": [0, 1.3],
					"text-anchor": "top",
					"text-allow-overlap": !1
				},
				paint: {
					"text-color": e.palette.ink,
					"text-halo-color": e.palette.bg,
					"text-halo-width": 1.5
				}
			}
		];
	},
	legend: (e) => [{
		label: {
			ro: "zona de catarare (marimea = numarul de trasee); pozitie aproximativa",
			en: "climbing zone (size = number of routes); approximate position"
		},
		color: e.mode === "dark" ? "#ff8a3d" : "#c2410c",
		kind: "point"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:catarare") continue;
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				zone: e.zone ?? null,
				nr: e.nr ?? null,
				name: e.name ?? null,
				pitches: e.pitches ?? null,
				grade: e.grade ?? null,
				rank: e.rank ?? null,
				year: e.year ?? null,
				authors: e.authors ?? null,
				state: e.state ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Traseele din zona vizibila (lista cheileaiudului.ro, 2012)",
			en: "Routes in view (the cheileaiudului.ro list, 2012)"
		},
		columns: [
			{
				key: "zone",
				label: {
					ro: "Zona",
					en: "Zone"
				}
			},
			{
				key: "name",
				label: {
					ro: "Traseu",
					en: "Route"
				}
			},
			{
				key: "grade",
				label: {
					ro: "Grad",
					en: "Grade"
				}
			},
			{
				key: "pitches",
				label: {
					ro: "Lungimi de coarda / m",
					en: "Pitches / m"
				}
			},
			{
				key: "year",
				label: {
					ro: "Anul",
					en: "Year"
				}
			},
			{
				key: "authors",
				label: {
					ro: "Autori",
					en: "First ascent"
				}
			},
			{
				key: "state",
				label: {
					ro: "Stare (2012)",
					en: "State (2012)"
				}
			}
		],
		rows: [...e].sort((e, t) => String(e.zone).localeCompare(String(t.zone)) || Number(e.nr) - Number(t.nr))
	}),
	stats: (e) => {
		let t = e.map((e) => e.rank).filter((e) => typeof e == "number");
		return [
			{
				label: {
					ro: "Trasee in zona vizibila",
					en: "Routes in view"
				},
				value: e.length
			},
			{
				label: {
					ro: "Zone",
					en: "Zones"
				},
				value: new Set(e.map((e) => e.zone)).size
			},
			{
				label: {
					ro: "Cel mai greu (UIAA)",
					en: "Hardest (UIAA)"
				},
				value: t.length ? Math.max(...t) : null
			}
		];
	},
	story: (e, t, n) => {
		let [r, i] = e.map((e) => e.value);
		return n === "ro" ? `${t.name.ro}: ${r} trasee de catarare in ${i} zone in zona vizibila.` : `${t.name.en}: ${r} climbing routes in ${i} zones in view.`;
	}
}, Xi = [
	{
		from: 0,
		ro: "inainte de 1900",
		en: "before 1900"
	},
	{
		from: 1900,
		ro: "1900-1944",
		en: "1900-1944"
	},
	{
		from: 1945,
		ro: "1945-1989",
		en: "1945-1989"
	},
	{
		from: 1990,
		ro: "dupa 1990",
		en: "after 1990"
	}
], Zi = {
	id: "cladiri-an",
	engine: "g5-people",
	group: "cladiri",
	title: {
		ro: "Cladirile dupa an",
		en: "Buildings by year"
	},
	question: {
		ro: "Când a fost construit orașul?",
		en: "When was the city built?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["buildings"],
	epochs: {
		field: "year",
		values: [
			1850,
			1900,
			1930,
			1950,
			1970,
			1990,
			2010,
			2026
		],
		label: {
			ro: "Construite pana in",
			en: "Built by"
		},
		eras: Xi.map((e) => e.from)
	},
	subunit: {
		metric: "year_median",
		label: {
			ro: "anul median",
			en: "median year"
		}
	},
	credits: Et,
	layers: (e) => [{
		id: "cladiri-an",
		type: "fill",
		source: "buildings",
		"source-layer": "buildings",
		minzoom: 12,
		paint: {
			"fill-color": [
				"case",
				[
					"==",
					["get", "year"],
					null
				],
				w[e.mode],
				[
					"step",
					["get", "year"],
					e.palette.ramp[0],
					...Xi.slice(1).flatMap((t, n) => [t.from, e.palette.ramp[n + 1]])
				]
			],
			"fill-opacity": [
				"case",
				[
					"==",
					["get", "year"],
					null
				],
				.6,
				.95
			],
			"fill-outline-color": e.mode === "dark" ? "#0b0e18" : e.palette.bg
		}
	}],
	legend: (e) => [
		...Xi.map((t, n) => ({
			label: {
				ro: t.ro,
				en: t.en
			},
			color: e.palette.ramp[n]
		})),
		{
			label: {
				ro: "an necunoscut",
				en: "unknown year"
			},
			color: w[e.mode]
		},
		{
			label: {
				ro: "în creșterea pe ani, cu dungi: epoca zonei construite după GHSL (celula de 100 m), nu anul clădirii",
				en: "in the growth by year, striped: the built-up area's epoch by GHSL (100 m cell), not the building's year"
			},
			color: w[e.mode]
		}
	],
	rows: Ct,
	listView: (e, t) => ({
		caption: {
			ro: "Cele mai vechi 50 de clădiri din zona vizibilă",
			en: "The 50 oldest buildings in view"
		},
		columns: [
			{
				key: "label",
				label: {
					ro: "Cladire",
					en: "Building"
				}
			},
			{
				key: "year",
				label: {
					ro: "An",
					en: "Year"
				},
				format: "year"
			},
			{
				key: "h",
				label: {
					ro: "Inaltime",
					en: "Height"
				},
				format: "m"
			}
		],
		rows: kt(e.filter((e) => e.year !== null).sort((e, t) => Number(e.year) - Number(t.year)).slice(0, 50), t)
	}),
	stats: Tt,
	story: (e, t, n) => {
		let r = e[0].value, i = e[4].value, a = e[5].value;
		return n === "ro" ? `${t.name.ro}: ${r} clădiri în zona vizibilă; ${i}% au anul construcției în date${a ? `, cea mai veche din ${a}` : ""}.` : `${t.name.en}: ${r} buildings in view; ${i}% have a construction year in the data${a ? `, the oldest from ${a}` : ""}.`;
	}
}, Qi = [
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
], $i = {
	cluj: "Cluj-Napoca",
	floresti: "Florești",
	baciu: "Baciu",
	apahida: "Apahida"
}, V = {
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
}, ea = (e) => [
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
], ta = {
	id: "extindere",
	engine: "g5-people",
	title: {
		ro: "Extinderea Clujului, Floreștiului, Baciului si Apahidei",
		en: "The growth of Cluj-Napoca, Florești, Baciu and Apahida"
	},
	question: {
		ro: "Cand s-a construit fiecare bucata, masurat in hectare reale?",
		en: "When was each patch built, measured in true hectares?"
	},
	appliesTo: ["oras"],
	requires: ["expansion"],
	credits: () => ["ghsl", "ancpi"],
	epochs: {
		field: "epoch",
		values: Qi,
		label: {
			ro: "Construit pana in",
			en: "Built by"
		},
		note: {
			ro: "epoca primei constructii, celula de 1 ha, nu anul cladirii",
			en: "epoch of first construction, 1 ha cell, not the building's year"
		}
	},
	limits: {
		ro: "Satelit (GHSL GHS-AGE), celule de 100 m: o celula e \"construita\" daca are cladiri, oricat de putine. Epoca e cea a primei constructii: umplerea unui oras vechi (curti, parcele goale) nu apare ca extindere. Limitele comunelor sunt cele ANCPI; o celula apartine comunei care ii contine centrul.",
		en: "Satellite (GHSL GHS-AGE), 100 m cells: a cell is \"built\" if it holds any buildings, however few. The epoch is that of first construction: infill in an old town (yards, empty plots) does not show as expansion. The commune outlines are ANCPI's; a cell belongs to the commune that holds its center."
	},
	layers: (e) => [{
		id: "extindere",
		type: "fill",
		source: "expansion",
		"source-layer": "expansion",
		metadata: { "od:under-roads": !0 },
		paint: {
			"fill-color": [
				"step",
				["get", "epoch"],
				ea(V[e.mode])[0],
				...Qi.slice(1).flatMap((t, n) => [t, ea(V[e.mode])[n + 1]])
			],
			"fill-opacity": [
				"interpolate",
				["linear"],
				["zoom"],
				9,
				.9,
				14,
				.6
			],
			"fill-outline-color": "rgba(0,0,0,0)"
		}
	}],
	legend: (e) => [
		{
			label: {
				ro: "construit pana in 1975",
				en: "built by 1975"
			},
			color: V[e.mode][0],
			kind: "fill"
		},
		{
			label: {
				ro: "construit 1975-2000",
				en: "built 1975-2000"
			},
			color: V[e.mode][1],
			kind: "fill"
		},
		{
			label: {
				ro: "construit dupa 2000",
				en: "built after 2000"
			},
			color: V[e.mode][2],
			kind: "fill"
		},
		{
			label: {
				ro: "o celula = 1 ha, proiectie echivalenta",
				en: "one cell = 1 ha, an equal-area grid"
			},
			color: e.palette.ink,
			kind: "point"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				uat: String(e.uat),
				epoch: Number(e.epoch),
				ha: Number(e.ha)
			});
		}
		return [...t.values()];
	},
	listView: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = t.get(String(n.uat)) ?? {
				all: 0,
				after: 0
			};
			e.all += Number(n.ha), Number(n.epoch) > 2e3 && (e.after += Number(n.ha)), t.set(String(n.uat), e);
		}
		return {
			caption: {
				ro: "Suprafata construita din zona vizibila, pe comune",
				en: "Built-up area in view, by commune"
			},
			columns: [
				{
					key: "name",
					label: {
						ro: "Comuna",
						en: "Commune"
					}
				},
				{
					key: "ha",
					label: {
						ro: "Hectare construite",
						en: "Built-up hectares"
					},
					format: "number"
				},
				{
					key: "after",
					label: {
						ro: "Din care dupa 2000 (%)",
						en: "Of which after 2000 (%)"
					},
					format: "number"
				}
			],
			rows: [...t.entries()].sort((e, t) => t[1].all - e[1].all).map(([e, t]) => ({
				id: e,
				name: $i[e] ?? e,
				ha: Math.round(t.all),
				after: t.all ? Math.round(100 * t.after / t.all) : null
			}))
		};
	},
	stats: (e) => {
		let t = e.reduce((e, t) => e + Number(t.ha), 0), n = e.filter((e) => Number(e.epoch) > 2e3).reduce((e, t) => e + Number(t.ha), 0);
		return [{
			label: {
				ro: "Suprafata construita in zona vizibila",
				en: "Built-up area in view"
			},
			value: Math.round(t),
			unit: "ha"
		}, {
			label: {
				ro: "Construit dupa 2000",
				en: "Built after 2000"
			},
			value: t ? Math.round(100 * n / t) : null,
			unit: "%"
		}];
	},
	distribution: (e, t, n) => {
		let r = V[t.mode], i = (t) => e.filter((e) => t(Number(e.epoch))).reduce((e, t) => e + Number(t.ha), 0);
		return [
			{
				label: n === "ro" ? "pana in 1975" : "by 1975",
				value: i((e) => e <= 1975),
				color: r[0]
			},
			{
				label: "1975-2000",
				value: i((e) => e > 1975 && e <= 2e3),
				color: r[1]
			},
			{
				label: n === "ro" ? "dupa 2000" : "after 2000",
				value: i((e) => e > 2e3),
				color: r[2]
			}
		].filter((e) => e.value > 0);
	},
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} ha construite în zona vizibilă, ${e[1].value ?? "fără cifră"}% după 2000 (celule de 1 ha, proiecție echivalentă).` : `${t.name.en}: ${e[0].value} ha built in view, ${e[1].value ?? "no figure"}% after 2000 (1 ha cells, an equal-area grid).`
}, na = {
	id: "frecventa",
	engine: "g5-people",
	title: {
		ro: "Cat de des trec trenurile",
		en: "How often the trains pass"
	},
	question: {
		ro: "Pe unde trec cele mai multe trenuri intr-o ora de dimineata?",
		en: "Where do the most trains pass in a morning hour?"
	},
	appliesTo: ["oras"],
	requires: ["segments"],
	credits: (e) => [e.sources.segments?.credit ?? "mta"],
	limits: {
		ro: "Plecările din orar între 8:00 și 9:00 într-o zi lucrătoare, în ambele sensuri, pe fiecare tronson dintre două stații vecine; linie dreaptă între stații, nu traseul șinei. Orarul, nu trenurile care au circulat.",
		en: "The timetable's departures between 8:00 and 9:00 on a weekday, both directions, on each stretch between two neighboring stations; a straight line between the stations, not the track. The timetable, not the trains that ran."
	},
	layers: (e) => [{
		id: "frecventa",
		type: "line",
		source: "segments",
		layout: {
			"line-cap": "round",
			"line-join": "round"
		},
		paint: {
			"line-color": e.ui?.["accent-graphic"] ?? e.palette.accent,
			"line-opacity": .85,
			"line-width": [
				"interpolate",
				["linear"],
				["get", "tph"],
				0,
				.5,
				20,
				2,
				40,
				5,
				80,
				11
			]
		}
	}],
	legend: (e) => [{
		label: {
			ro: "10 trenuri pe ora",
			en: "10 trains an hour"
		},
		color: e.ui?.["accent-graphic"] ?? e.palette.accent,
		kind: "line"
	}, {
		label: {
			ro: "grosimea crește până la ~80 pe oră (ambele sensuri)",
			en: "the width grows to ~80 an hour (both directions)"
		},
		color: e.ui?.["accent-graphic"] ?? e.palette.accent,
		kind: "line"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:frecventa") continue;
			let e = n.properties, r = `${e.from}|${e.to}`;
			t.has(r) || t.set(r, {
				id: r,
				stretch: `${e.from} - ${e.to}`,
				tph: e.tph ?? null,
				routes: e.routes ?? null
			});
		}
		return [...t.values()];
	},
	listView: (e) => ({
		caption: {
			ro: "Tronsoanele din zona vizibila, cele mai circulate intai",
			en: "Stretches in view, the busiest first"
		},
		columns: [
			{
				key: "stretch",
				label: {
					ro: "Tronson",
					en: "Stretch"
				}
			},
			{
				key: "tph",
				label: {
					ro: "Trenuri 8-9",
					en: "Trains 8-9"
				},
				format: "number"
			},
			{
				key: "routes",
				label: {
					ro: "Linii",
					en: "Routes"
				}
			}
		],
		rows: [...e].sort((e, t) => Number(t.tph) - Number(e.tph)).slice(0, 100)
	}),
	stats: (e) => [{
		label: {
			ro: "Tronsoane in zona vizibila",
			en: "Stretches in view"
		},
		value: e.length
	}, {
		label: {
			ro: "Cel mai circulat, trenuri pe ora",
			en: "Busiest, trains an hour"
		},
		value: e.length ? Math.max(...e.map((e) => Number(e.tph))) : null
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} tronsoane, cel mai circulat cu ${e[1].value} trenuri pe ora.` : `${t.name.en}: ${e[0].value} stretches, the busiest with ${e[1].value} trains an hour.`
}, ra = Tn("harta-2022", "historic-2022", {
	ro: "Harta judetului din 2022",
	en: "The county map of 2022"
}, {
	ro: "Cum arată județul pe harta făcută în 2022, pe relieful de azi?",
	en: "What does the county look like on the 2022 map, on today's terrain?"
}), ia = [
	"#958cd6",
	"#aaa2e2",
	"#bdb7ec",
	"#d4cff3",
	"#eeeaff"
], aa = [
	"#6a5fb5",
	"#584da0",
	"#463c88",
	"#352c6e",
	"#241d52"
], oa = [
	1,
	2,
	3,
	4,
	5
], sa = .9, ca = .38, H = () => typeof document < "u" && document.documentElement.lang === "ro" ? "ro" : "en";
function la(e, t, n) {
	let r = (e) => [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)), i = r(e), a = r(t);
	return `#${i.map((e, t) => Math.round(n * e + (1 - n) * a[t]).toString(16).padStart(2, "0")).join("")}`;
}
function ua(e) {
	let t = (t) => be(la(t[0], e, sa), e);
	return t(ia) >= t(aa) ? ia : aa;
}
var da = (e) => [
	"interpolate",
	["linear"],
	[
		"coalesce",
		["get", "cdi"],
		1
	],
	...oa.flatMap((t, n) => [t, e[n]])
], fa = "quake", U = "quake-points", W = "iasp91", pa = (e, t = 1) => typeof e == "number" ? e.toFixed(t) : "-", ma = (e, t) => t === "ro" ? e.replace(".", ",") : e, G = {
	ro: [
		"nesimțit",
		"slab",
		"ușor",
		"moderat",
		"puternic",
		"foarte puternic"
	],
	en: [
		"not felt",
		"weak",
		"light",
		"moderate",
		"strong",
		"very strong"
	]
}, ha = (e, t) => {
	let n = Math.round(e);
	return G[t][n <= 1 ? 0 : n <= 3 ? 1 : n === 4 ? 2 : n === 5 ? 3 : n === 6 ? 4 : 5];
};
function ga(e, t) {
	let n = Number(e.cdi_n ?? 0), r = t === "ro" ? n === 1 ? "1 raportare" : `${n} raportări` : n === 1 ? "1 report" : `${n} reports`;
	return !n || e.cdi === null || e.cdi === void 0 ? t === "ro" ? "fără raportări" : "no reports" : e.few ? t === "ro" ? `prea puține raportări (${n})` : `too few reports (${n})` : `${ha(Number(e.cdi), t)}, ${r}`;
}
var _a = {
	id: "hazarde",
	engine: "g4-environment",
	title: {
		ro: "Hazarde: cutremure",
		en: "Hazards: earthquakes"
	},
	question: {
		ro: "Ce s-a simțit la mine și ce fac acum?",
		en: "What was felt where I live, and what do I do now?"
	},
	appliesTo: ["tara"],
	requires: [fa],
	optional: [U],
	credits: (e) => [
		"usgs-dyfi",
		"usgs-comcat",
		"emsc",
		"gfz",
		"infp"
	].filter((t) => e.credits[t]),
	certainty: "likely",
	notice: {
		ro: "Raportările oamenilor, nu măsurători cu aparate. Fiecare celulă de 10 km spune ce au raportat voluntarii care au completat chestionarul; unde sunt puține raportări, valoarea este nesigură (celula e mai pală). Fără raportări nu înseamnă că nu s-a simțit nimic, iar „s-a simțit” nu înseamnă „a produs pagube”. Pentru sfaturi, urmează sursele oficiale (IGSU, DSU, INFP).",
		en: "People's reports, not instrument readings. Each 10 km cell says what the volunteers who filled in the questionnaire reported; where reports are few, the value is uncertain (the cell is paler). No reports does not mean nothing was felt, and felt does not mean damage. For advice, follow the official sources (IGSU, DSU, INFP)."
	},
	cartoucheNote: {
		ro: "Raportări ale oamenilor, nu măsurători",
		en: "Felt reports, not instruments"
	},
	limits: {
		ro: "USGS „Did You Feel It?” (DYFI) adună chestionare voluntare: un eșantion care se alege singur, deci zonele rurale și montane au puține răspunsuri, iar o celulă cu 3 răspunsuri este o anecdotă, nu o măsurătoare. Lipsa raportărilor nu înseamnă lipsa zguduirii, iar „s-a simțit” nu înseamnă pagube. Magnitudinile diferă după agenție și tip (Mw, ML) și sunt toate arătate, niciuna mediată. Secundele dintre unde vin din modelul iasp91, calculate de la producerea cutremurului, nu de la o alertă.",
		en: "USGS Did You Feel It? (DYFI) collects voluntary questionnaires: a self-selected sample, so rural and mountain areas have few responses, and a cell with 3 responses is an anecdote, not a measurement. No reports is not the same as no shaking, and felt is not damage. Magnitudes differ by agency and type (Mw, ML); all are shown, none averaged. The seconds between the waves come from the iasp91 model, from the start of the earthquake, not from an alert."
	},
	simulation: {
		ro: [
			`Secundele dintre unda P și unda S sunt calculate cu modelul seismologic standard ${W}, nu măsurate la fața locului.`,
			"Modelul nu cunoaște solul de sub fiecare oraș; hipocentrele diferă după agenție (116-140 km adâncime), iar intervalul se vede în listă.",
			"Nu este o avertizare: timpii sunt de la producerea cutremurului, nu de la momentul unei alerte."
		],
		en: [
			`The seconds between the P wave and the S wave are computed with the standard seismological model ${W}, not measured on site.`,
			"The model does not know the ground under each city; hypocenters differ by agency (116-140 km deep), and the range is in the list.",
			"It is not a warning: the times run from the start of the earthquake, not from the moment of an alert."
		]
	},
	layers: (e) => {
		let t = ua(e.palette.bg), n = e.palette.ink, r = Se(e), i = e.hazards?.cells === !1 ? "none" : "visible", a = e.fonts?.labels ?? ["Noto Sans Regular"], o = [
			"case",
			[
				"==",
				[
					"coalesce",
					["get", "cdi_n"],
					0
				],
				0
			],
			H() === "ro" ? "fără raportări" : "no reports",
			["get", "few"],
			[
				"concat",
				H() === "ro" ? "prea puține raportări (" : "too few reports (",
				["to-string", ["get", "cdi_n"]],
				")"
			],
			[
				"concat",
				[
					"step",
					["round", ["get", "cdi"]],
					G[H()][0],
					2,
					G[H()][1],
					4,
					G[H()][2],
					5,
					G[H()][3],
					6,
					G[H()][4],
					7,
					G[H()][5]
				],
				", ",
				["to-string", ["get", "cdi_n"]],
				[
					"case",
					[
						"==",
						["get", "cdi_n"],
						1
					],
					H() === "ro" ? " raportare" : " report",
					H() === "ro" ? " raportări" : " reports"
				]
			]
		];
		return [
			{
				id: "hazarde-celule",
				type: "fill",
				source: fa,
				layout: { visibility: i },
				paint: {
					"fill-color": da(t),
					"fill-opacity": [
						"case",
						["get", "few"],
						ca,
						sa
					]
				}
			},
			{
				id: "hazarde-celule-contur",
				type: "line",
				source: fa,
				layout: { visibility: i },
				paint: {
					"line-color": da(t),
					"line-width": .6,
					"line-opacity": 1
				}
			},
			{
				id: "hazarde-1986",
				type: "line",
				source: U,
				filter: [
					"==",
					["get", "kind"],
					"reference-ring"
				],
				paint: {
					"line-color": n,
					"line-width": 1.4,
					"line-dasharray": [2, 2]
				}
			},
			{
				id: "hazarde-epicentre",
				type: "circle",
				source: U,
				filter: [
					"==",
					["get", "kind"],
					"epicenter"
				],
				paint: {
					"circle-radius": [
						"case",
						["get", "preferred"],
						4.5,
						4
					],
					"circle-color": [
						"case",
						["get", "preferred"],
						r,
						e.palette.bg
					],
					"circle-opacity": [
						"case",
						["get", "preferred"],
						1,
						0
					],
					"circle-stroke-color": [
						"case",
						["get", "preferred"],
						e.palette.bg,
						r
					],
					"circle-stroke-width": [
						"case",
						["get", "preferred"],
						1,
						1.6
					]
				}
			},
			{
				id: "hazarde-orase",
				type: "circle",
				source: U,
				filter: [
					"==",
					["get", "kind"],
					"city"
				],
				paint: {
					"circle-radius": 4,
					"circle-color": [
						"case",
						[
							"any",
							["get", "few"],
							[
								"==",
								[
									"coalesce",
									["get", "cdi_n"],
									0
								],
								0
							]
						],
						e.palette.bg,
						n
					],
					"circle-stroke-color": n,
					"circle-stroke-width": 1.6
				}
			},
			{
				id: "hazarde-orase-nume",
				type: "symbol",
				source: U,
				filter: [
					"==",
					["get", "kind"],
					"city"
				],
				layout: {
					"text-field": [
						"format",
						["get", H() === "ro" ? "name_ro" : "name_en"],
						{ "font-scale": 1 },
						"\n",
						{},
						o,
						{ "font-scale": .85 }
					],
					"text-font": a,
					"text-size": 12,
					"text-anchor": "top",
					"text-offset": [0, .7],
					"text-max-width": 12,
					"text-allow-overlap": !1,
					"symbol-sort-key": ["get", "epi_km"]
				},
				paint: {
					"text-color": n,
					"text-halo-color": e.palette.bg,
					"text-halo-width": 1.8
				}
			}
		];
	},
	legend: (e) => {
		let t = ua(e.palette.bg), n = e.palette.ink;
		return [
			{
				label: {
					ro: "abia simțit (raportat de oameni)",
					en: "barely felt (reported by people)"
				},
				color: t[0],
				kind: "fill"
			},
			{
				label: {
					ro: "slab",
					en: "weak"
				},
				color: t[1],
				kind: "fill"
			},
			{
				label: {
					ro: "slab, clar în interior",
					en: "weak, clearly indoors"
				},
				color: t[2],
				kind: "fill"
			},
			{
				label: {
					ro: "ușor",
					en: "light"
				},
				color: t[3],
				kind: "fill"
			},
			{
				label: {
					ro: "moderat și peste",
					en: "moderate and up"
				},
				color: t[4],
				kind: "fill"
			},
			{
				label: {
					ro: "celulă mai pală: sub 5 raportări, valoare nesigură",
					en: "paler cell: fewer than 5 reports, uncertain value"
				},
				color: t[2],
				kind: "fill"
			},
			{
				label: {
					ro: "fără culoare: nicio raportare (nu înseamnă că nu s-a simțit)",
					en: "no color: no reports (not the same as not felt)"
				},
				color: n,
				kind: "line"
			},
			{
				label: {
					ro: "oraș cu destule raportări (cerc plin)",
					en: "city with enough reports (filled circle)"
				},
				color: n,
				kind: "point"
			},
			{
				label: {
					ro: "oraș cu puține sau fără raportări (cerc gol)",
					en: "city with few or no reports (hollow circle)"
				},
				color: e.palette.bg,
				kind: "point"
			},
			{
				label: {
					ro: "epicentru USGS (plin); celelalte agenții, goale",
					en: "USGS epicenter (solid); other agencies, hollow"
				},
				color: Se(e),
				kind: "point"
			},
			{
				label: {
					ro: "1986, Mw 7,2, la aceeași adâncime: inel marcaj de 10 km, nu zonă de pagube",
					en: "1986, Mw 7.2, same depth: a 10 km marker ring, not a damage area"
				},
				color: n,
				kind: "dashed"
			}
		];
	},
	gradient: (e) => ({
		colors: ua(e.palette.bg),
		ticks: [
			"1",
			"2",
			"3",
			"4",
			"5"
		],
		unit: "CDI"
	}),
	fullList: {
		file: "hazard-us7000tyw8-cities.json",
		caption: {
			ro: `Toate orașele din listă: simțit, distanță și secundele dintre unde (model: ${W})`,
			en: `Every listed city: felt value, distance and the seconds between the waves (model: ${W})`
		},
		columns: [
			{
				key: "label",
				label: {
					ro: "Orașul",
					en: "City"
				}
			},
			{
				key: "felt",
				label: {
					ro: "Simțit (CDI, raportări)",
					en: "Felt (CDI, reports)"
				}
			},
			{
				key: "epi",
				label: {
					ro: "Distanța până la epicentru (km)",
					en: "Distance to the epicenter (km)"
				}
			},
			{
				key: "p",
				label: {
					ro: `Unda P (s, model: ${W})`,
					en: `P wave (s, model: ${W})`
				}
			},
			{
				key: "s",
				label: {
					ro: `Unda S (s, model: ${W})`,
					en: `S wave (s, model: ${W})`
				}
			},
			{
				key: "sp",
				label: {
					ro: `S minus P (s, model: ${W})`,
					en: `S minus P (s, model: ${W})`
				}
			}
		],
		row: (e, t) => va(e, t)
	},
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			if (n.layer.id !== "od:hazarde-orase") continue;
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				name_ro: String(e.name_ro),
				name_en: String(e.name_en),
				cdi: e.cdi ?? null,
				cdi_n: Number(e.cdi_n ?? 0),
				few: +!!e.few,
				epi_km: Number(e.epi_km),
				p_s: Number(e.p_s),
				s_s: Number(e.s_s),
				sp_s: Number(e.sp_s)
			});
		}
		return [...t.values()].sort((e, t) => Number(e.epi_km) - Number(t.epi_km));
	},
	listView: (e, t) => ({
		caption: {
			ro: `Orașele din zona vizibilă, de la cel mai apropiat de epicentru (secunde: model ${W})`,
			en: `Cities in view, nearest the epicenter first (seconds: model ${W})`
		},
		columns: [
			{
				key: "label",
				label: {
					ro: "Orașul",
					en: "City"
				}
			},
			{
				key: "felt",
				label: {
					ro: "Simțit (CDI, raportări)",
					en: "Felt (CDI, reports)"
				}
			},
			{
				key: "epi",
				label: {
					ro: "Distanța (km)",
					en: "Distance (km)"
				}
			},
			{
				key: "p",
				label: {
					ro: `Unda P (s, model: ${W})`,
					en: `P wave (s, model: ${W})`
				}
			},
			{
				key: "s",
				label: {
					ro: `Unda S (s, model: ${W})`,
					en: `S wave (s, model: ${W})`
				}
			},
			{
				key: "sp",
				label: {
					ro: `S minus P (s, model: ${W})`,
					en: `S minus P (s, model: ${W})`
				}
			}
		],
		rows: e.map((e) => ({
			id: e.id,
			...va({
				name_ro: e.name_ro,
				name_en: e.name_en,
				cdi: e.cdi,
				cdi_n: e.cdi_n,
				few: !!e.few,
				epi_km: e.epi_km,
				p_s: e.p_s,
				s_s: e.s_s,
				sp_s: e.sp_s
			}, t)
		}))
	}),
	stats: (e) => {
		let t = e.filter((e) => Number(e.cdi_n) > 0 && !e.few);
		return [
			{
				label: {
					ro: "Orașe în zona vizibilă",
					en: "Cities in view"
				},
				value: e.length
			},
			{
				label: {
					ro: "Cu destule raportări",
					en: "With enough reports"
				},
				value: t.length
			},
			{
				label: {
					ro: "Fără raportări",
					en: "With no reports"
				},
				value: e.filter((e) => !Number(e.cdi_n)).length
			}
		];
	},
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} orașe în zona vizibilă, ${e[1].value} cu destule raportări ale oamenilor și ${e[2].value} fără nicio raportare. Raportări, nu măsurători; fără raportări nu înseamnă că nu s-a simțit.` : `${t.name.en}: ${e[0].value} cities in view, ${e[1].value} with enough reports from people and ${e[2].value} with none. Reports, not measurements; no reports does not mean it was not felt.`
};
function va(e, t) {
	let n = t === "ro" ? e.name_ro : e.name_en;
	return {
		label: String(n ?? ""),
		felt: ga(e, t),
		epi: ma(pa(e.epi_km), t),
		p: ma(pa(e.p_s), t),
		s: ma(pa(e.s_s), t),
		sp: ma(pa(e.sp_s), t)
	};
}
var K = {
	trees: 120,
	pois: 80,
	buildings: 150
}, q = {
	trees: {
		ro: "copaci",
		en: "trees",
		color: "#d2fa23"
	},
	pois: {
		ro: "servicii",
		en: "services",
		color: "#ffd166"
	},
	buildings: {
		ro: "cladiri",
		en: "buildings",
		color: "#4fd1f0"
	}
};
function ya(e) {
	return e.fadeTo > e.fadeFrom ? [
		"interpolate",
		["linear"],
		["zoom"],
		e.fadeFrom,
		e.opacity,
		e.fadeTo,
		Math.min(e.opacity, e.fadeMin)
	] : e.opacity;
}
var ba = {
	id: "hexagoane",
	engine: "g5-people",
	title: {
		ro: "Orasul pe hexagoane",
		en: "The city on hexagons"
	},
	question: {
		ro: "Unde e orașul cel mai dens, în copaci, servicii și clădiri?",
		en: "Where is the city densest, in trees, services and buildings?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["hex"],
	credits: (e) => [e.sources.hex?.credit ?? "osm"],
	variants: [
		{
			id: "dominant",
			label: {
				ro: "Ce domina",
				en: "What dominates"
			}
		},
		{
			id: "trees",
			label: {
				ro: "Copaci",
				en: "Trees"
			}
		},
		{
			id: "pois",
			label: {
				ro: "Servicii",
				en: "Services"
			}
		},
		{
			id: "buildings",
			label: {
				ro: "Cladiri",
				en: "Buildings"
			}
		}
	],
	layers: (e, t = "dominant") => {
		let n = t in q ? t : null, r = n ? [
			"interpolate",
			["linear"],
			["get", n],
			0,
			e.palette.bg,
			4,
			e.mode === "dark" ? "#2a3550" : "#d8d4cb",
			K[n],
			q[n].color
		] : [
			"case",
			[
				">=",
				["get", "trees"],
				[
					"max",
					["get", "pois"],
					["get", "buildings"]
				]
			],
			q.trees.color,
			[
				">=",
				["get", "pois"],
				["get", "buildings"]
			],
			q.pois.color,
			q.buildings.color
		];
		return [{
			id: "hexagoane",
			type: "fill-extrusion",
			source: "hex",
			"source-layer": "hex",
			paint: {
				"fill-extrusion-height": [
					"+",
					l(e).hex.floor,
					[
						"*",
						(n ? 600 / K[n] : 2.5) * l(e).hex.heightScale,
						["get", n ?? "total"]
					]
				],
				"fill-extrusion-color": r,
				"fill-extrusion-opacity": ya(l(e).hex),
				"fill-extrusion-vertical-gradient": l(e).extrusion.verticalGradient
			}
		}];
	},
	legend: (e, t = "dominant") => {
		let n = t in q ? t : null;
		return n ? [
			{
				label: {
					ro: `0 ${q[n].ro} pe celula`,
					en: `0 ${q[n].en} per cell`
				},
				color: e.palette.bg
			},
			{
				label: {
					ro: `4 ${q[n].ro}`,
					en: `4 ${q[n].en}`
				},
				color: e.mode === "dark" ? "#2a3550" : "#d8d4cb"
			},
			{
				label: {
					ro: `${K[n]} ${q[n].ro} și peste (aceeași scară în toate orașele)`,
					en: `${K[n]} ${q[n].en} and more (the same scale in every city)`
				},
				color: q[n].color
			},
			{
				label: {
					ro: `înălțimea: ${K[n]} = 600 m, peste o podea de ${l(e).hex.floor} m (și celulele goale)`,
					en: `height: ${K[n]} = 600 m, over a ${l(e).hex.floor} m floor (empty cells too)`
				},
				color: q[n].color
			}
		] : [...Object.values(q).map((e) => ({
			label: {
				ro: `domina ${e.ro}`,
				en: `${e.en} dominate`
			},
			color: e.color
		})), {
			label: {
				ro: `înălțimea: totalul celulei, 1 = 2,5 m, peste o podea de ${l(e).hex.floor} m`,
				en: `height: the cell's total, 1 = 2.5 m, over a ${l(e).hex.floor} m floor`
			},
			color: e.palette.ink
		}];
	},
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				trees: Number(e.trees),
				pois: Number(e.pois),
				buildings: Number(e.buildings),
				total: Number(e.total)
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Cele mai dense hexagoane din zona vizibila (~0,1 km2 fiecare)",
			en: "The densest hexagons in view (~0.1 km2 each)"
		},
		columns: [
			{
				key: "id",
				label: {
					ro: "Celula H3",
					en: "H3 cell"
				}
			},
			{
				key: "buildings",
				label: {
					ro: t === "ro" ? "Cladiri" : "Buildings",
					en: "Buildings"
				},
				format: "number"
			},
			{
				key: "trees",
				label: {
					ro: "Copaci",
					en: "Trees"
				},
				format: "number"
			},
			{
				key: "pois",
				label: {
					ro: "Servicii",
					en: "Services"
				},
				format: "number"
			}
		],
		rows: [...e].sort((e, t) => Number(t.total) - Number(e.total)).slice(0, 30)
	}),
	stats: (e) => [{
		label: {
			ro: "Hexagoane in zona",
			en: "Hexagons in view"
		},
		value: e.length
	}, {
		label: {
			ro: "Copaci / servicii / clădiri",
			en: "Trees / services / buildings"
		},
		value: `${e.reduce((e, t) => e + Number(t.trees), 0)} / ${e.reduce((e, t) => e + Number(t.pois), 0)} / ${e.reduce((e, t) => e + Number(t.buildings), 0)}`
	}],
	distribution: (e, t, n) => Object.keys(q).map((t) => ({
		label: `${n === "ro" ? "domina" : "dominated by"} ${q[t][n]}`,
		value: e.filter((e) => Number(e[t]) >= Math.max(...Object.keys(q).map((t) => Number(e[t])))).length,
		color: q[t].color
	})).filter((e) => e.value > 0),
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} hexagoane în zona vizibilă; copaci / servicii / clădiri: ${e[1].value}.` : `${t.name.en}: ${e[0].value} hexagons in view; trees / services / buildings: ${e[1].value}.`
}, J = [
	"#fde68a",
	"#f59e0b",
	"#dc2626",
	"#7f1d1d"
], xa = 7, Sa = {
	id: "incendii",
	engine: "g4-environment",
	title: {
		ro: "Focurile vazute din spatiu",
		en: "Fires seen from space"
	},
	question: {
		ro: "Unde și când ard câmpurile și pădurile din jur?",
		en: "Where and when do the fields and forests around burn?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["fires"],
	credits: (e) => [e.sources.fires?.credit ?? "firms"],
	variants: [
		{
			id: "auto",
			label: {
				ro: "Hexagoane, apoi puncte",
				en: "Hexagons, then points"
			}
		},
		{
			id: "hex",
			label: {
				ro: "Doar hexagoane",
				en: "Hexagons only"
			}
		},
		{
			id: "puncte",
			label: {
				ro: "Doar puncte",
				en: "Points only"
			}
		}
	],
	limits: {
		ro: "Detectii de caldura ale satelitului VIIRS (375 m), produs in timp aproape real: NU de calitate stiintifica. Un punct poate fi un foc de miriste, de padure sau altceva fierbinte; norii ascund focuri. Sursele fixe (fabrici) sunt scoase.",
		en: "Heat detections by the VIIRS satellite (375 m), a near real time product: NOT science quality. A point can be a stubble, forest or other hot fire; clouds hide fires. Fixed sources (factories) are left out."
	},
	layers: (e, t) => {
		let n = t === "hex" ? 24 : t === "puncte" ? 0 : xa, r = t === "puncte" ? 0 : t === "hex" ? 24 : xa;
		return [...n > 0 ? [{
			id: "incendii-hex",
			type: "fill",
			source: "fires",
			"source-layer": "hex",
			maxzoom: n,
			paint: {
				"fill-color": [
					"interpolate",
					["linear"],
					["ln", [
						"+",
						1,
						["get", "n"]
					]],
					0,
					J[0],
					2,
					J[1],
					4,
					J[2],
					6.5,
					J[3]
				],
				"fill-opacity": .72,
				"fill-outline-color": e.palette.bg
			}
		}] : [], ...r < 24 ? [{
			id: "incendii",
			type: "circle",
			source: "fires",
			"source-layer": "points",
			minzoom: r,
			paint: {
				"circle-radius": [
					"interpolate",
					["linear"],
					["sqrt", ["get", "frp"]],
					0,
					1.5,
					5,
					4,
					20,
					12
				],
				"circle-color": [
					"interpolate",
					["linear"],
					["get", "frp"],
					2,
					J[0],
					10,
					J[1],
					50,
					J[2],
					300,
					J[3]
				],
				"circle-opacity": [
					"match",
					["get", "conf"],
					0,
					.3,
					1,
					.65,
					.95
				],
				"circle-stroke-color": e.mode === "dark" ? "#000000" : "#ffffff",
				"circle-stroke-width": .4
			}
		}] : []];
	},
	legend: () => [
		{
			label: {
				ro: "foc mic (FRP < 10 MW)",
				en: "small fire (FRP < 10 MW)"
			},
			color: J[1],
			kind: "point"
		},
		{
			label: {
				ro: "foc mare (FRP > 50 MW)",
				en: "large fire (FRP > 50 MW)"
			},
			color: J[2],
			kind: "point"
		},
		{
			label: {
				ro: "mai transparent = detectie mai nesigura",
				en: "more transparent = less certain detection"
			},
			color: J[0],
			kind: "point"
		},
		{
			label: {
				ro: "hexagon: 1 detectie (scara logaritmica)",
				en: "hexagon: 1 detection (log scale)"
			},
			color: J[0],
			kind: "fill"
		},
		{
			label: {
				ro: "hexagon: ~6 detectii",
				en: "hexagon: ~6 detections"
			},
			color: J[1],
			kind: "fill"
		},
		{
			label: {
				ro: "hexagon: ~54 detectii",
				en: "hexagon: ~54 detections"
			},
			color: J[2],
			kind: "fill"
		},
		{
			label: {
				ro: "hexagon: ~660 detecții și peste",
				en: "hexagon: ~660 detections and more"
			},
			color: J[3],
			kind: "fill"
		}
	],
	rows: (e) => {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) {
			if (r.layer.id !== "od:incendii") continue;
			let e = r.properties, [i, a] = r.geometry.coordinates, o = `${e.date}/${i.toFixed(4)}/${a.toFixed(4)}`;
			n.has(o) || (n.add(o), t.push({
				id: o,
				date: String(e.date),
				frp: Number(e.frp),
				conf: Number(e.conf),
				night: Number(e.night)
			}));
		}
		return t.sort((e, t) => Number(t.frp) - Number(e.frp));
	},
	listView: (e, t) => ({
		caption: {
			ro: "Detectiile din zona vizibila, cele mai puternice intai",
			en: "Detections in view, the strongest first"
		},
		columns: [
			{
				key: "date",
				label: {
					ro: "Data",
					en: "Date"
				}
			},
			{
				key: "frp",
				label: {
					ro: "Putere (MW)",
					en: "Power (MW)"
				}
			},
			{
				key: "certainty",
				label: {
					ro: "Incredere",
					en: "Confidence"
				}
			},
			{
				key: "when",
				label: {
					ro: "Zi / noapte",
					en: "Day / night"
				}
			}
		],
		rows: e.slice(0, 200).map((e) => ({
			id: e.id,
			date: e.date,
			frp: e.frp,
			certainty: [
				t === "ro" ? "scazuta" : "low",
				t === "ro" ? "normala" : "nominal",
				t === "ro" ? "ridicata" : "high"
			][Number(e.conf)] ?? "-",
			when: Number(e.night) ? t === "ro" ? "noapte" : "night" : t === "ro" ? "zi" : "day"
		}))
	}),
	stats: (e) => [{
		label: {
			ro: "Detectii in zona (punctele vizibile)",
			en: "Detections in view (points shown)"
		},
		value: e.length
	}, {
		label: {
			ro: "Cel mai puternic foc",
			en: "Strongest fire"
		},
		value: e.length ? Math.round(Number(e[0].frp)) : null,
		unit: "MW"
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} detectii de foc din satelit in zona vizibila; cel mai puternic, ${e[1].value ?? "-"} MW.` : `${t.name.en}: ${e[0].value} satellite fire detections in view; the strongest, ${e[1].value ?? "-"} MW.`
}, Ca = {
	id: "retea",
	engine: "g5-people",
	title: {
		ro: "Reteaua, ca schema",
		en: "The network as a diagram"
	},
	question: {
		ro: "Cum se leagă liniile, fără geografie?",
		en: "How do the lines connect, without the geography?"
	},
	appliesTo: ["oras"],
	requires: ["transit-schematic"],
	credits: (e) => [e.sources["transit-schematic"]?.credit ?? "osm"],
	certainty: "likely",
	limits: {
		ro: "O schemă, nu o hartă: distanțele și direcțiile sunt simplificate (unghiuri de 45 și 90 de grade, stații la distanțe egale), legăturile sunt cele reale. Desenată automat cu LOOM (Universitatea din Freiburg). Unde două stații n-au un drum geografic între ele în date, tronsonul lipsește.",
		en: "A diagram, not a map: distances and directions are simplified (45 and 90 degree angles, evenly spaced stations), the connections are the real ones. Drawn automatically with LOOM (University of Freiburg). Where two stations have no geographic path between them in the data, the stretch is left out."
	},
	layers: (e) => [
		{
			id: "retea",
			type: "line",
			source: "transit-schematic",
			filter: [
				"==",
				["geometry-type"],
				"LineString"
			],
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": ["get", "color"],
				"line-width": [
					"interpolate",
					["linear"],
					["zoom"],
					10,
					2,
					14,
					4.5
				],
				"line-offset": [
					"interpolate",
					["linear"],
					["zoom"],
					10,
					[
						"*",
						["get", "offset"],
						2.2
					],
					14,
					[
						"*",
						["get", "offset"],
						4.8
					]
				]
			}
		},
		{
			id: "retea-statii",
			type: "circle",
			source: "transit-schematic",
			filter: [
				"==",
				["geometry-type"],
				"Point"
			],
			paint: {
				"circle-color": "#ffffff",
				"circle-radius": [
					"interpolate",
					["linear"],
					["zoom"],
					10,
					2.4,
					14,
					5
				],
				"circle-stroke-color": e.mode === "dark" ? e.palette.bg : "#1a1a1a",
				"circle-stroke-width": 1.4
			}
		},
		{
			id: "retea-nume",
			type: "symbol",
			source: "transit-schematic",
			minzoom: 12.5,
			filter: [
				"==",
				["geometry-type"],
				"Point"
			],
			layout: {
				"text-field": ["get", "station"],
				"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
				"text-size": 11,
				"text-offset": [.8, 0],
				"text-anchor": "left",
				"text-optional": !0
			},
			paint: {
				"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
				"text-halo-color": e.palette.bg,
				"text-halo-width": 1.4
			}
		}
	],
	legend: (e) => [{
		label: {
			ro: "linie (culoarea ei; paralele pe acelasi coridor)",
			en: "a line (its color; side by side on a shared corridor)"
		},
		color: e.ui?.["accent-primary"] ?? e.palette.accent,
		kind: "line"
	}, {
		label: {
			ro: "statie",
			en: "station"
		},
		color: "#ffffff",
		kind: "point"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
		for (let r of e) {
			let e = r.properties;
			if (r.layer.id === "od:retea" && e.line) {
				let n = t.get(String(e.line)) ?? {
					id: `line/${e.line}`,
					kind: "line",
					name: String(e.line),
					stretches: 0
				};
				n.stretches = Number(n.stretches) + 1, t.set(String(e.line), n);
			} else r.layer.id === "od:retea-statii" && e.id && !n.has(String(e.id)) && n.set(String(e.id), {
				id: `station/${e.id}`,
				kind: "station",
				name: e.station ?? null
			});
		}
		return [...t.values(), ...n.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Liniile și stațiile din zona vizibilă",
			en: "Lines and stations in view"
		},
		columns: [
			{
				key: "kindLabel",
				label: {
					ro: "Ce",
					en: "What"
				}
			},
			{
				key: "name",
				label: {
					ro: "Nume",
					en: "Name"
				}
			},
			{
				key: "stretches",
				label: {
					ro: "Tronsoane",
					en: "Stretches"
				}
			}
		],
		rows: e.map((e) => ({
			...e,
			kindLabel: e.kind === "line" ? t === "ro" ? "linie" : "line" : t === "ro" ? "statie" : "station"
		})).sort((e, t) => String(e.kind).localeCompare(String(t.kind)) || String(e.name).localeCompare(String(t.name), void 0, { numeric: !0 }))
	}),
	stats: (e) => [{
		label: {
			ro: "Linii in zona vizibila",
			en: "Lines in view"
		},
		value: e.filter((e) => e.kind === "line").length
	}, {
		label: {
			ro: "Statii in zona vizibila",
			en: "Stations in view"
		},
		value: e.filter((e) => e.kind === "station").length
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} linii și ${e[1].value} stații, ca schemă.` : `${t.name.en}: ${e[0].value} lines and ${e[1].value} stations, as a diagram.`
}, wa = Or({
	id: "scoli",
	engine: "g5-people",
	cat: "schools",
	title: {
		ro: "Scoli si gradinite",
		en: "Schools and kindergartens"
	},
	question: {
		ro: "Cat de departe e cea mai apropiata scoala sau gradinita?",
		en: "How far is the nearest school or kindergarten?"
	},
	noun: {
		ro: "Scoli si gradinite",
		en: "Schools and kindergartens"
	},
	kinds: [{
		key: "school",
		label: {
			ro: "Scoala",
			en: "School"
		},
		color: "#0072b2"
	}, {
		key: "kindergarten",
		label: {
			ro: "Gradinita",
			en: "Kindergarten"
		},
		color: "#56b4e9"
	}],
	limits: {
		ro: "Cea mai apropiată școală nu e neapărat cea la care e arondat copilul: arondarea pe străzi nu e încă pe hartă. Universitățile și creșele cartate ca childcare nu intră.",
		en: "The nearest school is not always the one a child is assigned to: the street catchments are not on the map yet. Universities and nurseries mapped as childcare are left out."
	}
}), Ta = {
	id: "sesizari-zgomot",
	engine: "p5-participation",
	title: {
		ro: "Sesizari de zgomot (ultimul an)",
		en: "Noise complaints (last 12 months)"
	},
	question: {
		ro: "De unde se plang oamenii de zgomot?",
		en: "Where do people complain about noise?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["noise-reports"],
	subunit: {
		metric: "noise_reports",
		label: {
			ro: "sesizari pe km² (numarul)",
			en: "reports per km² (the count)"
		},
		perKm2: !0,
		noun: {
			ro: "sesizari",
			en: "reports"
		}
	},
	credits: (e) => [e.sources["noise-reports"]?.credit ?? "osm"],
	layers: (e) => [{
		id: "sesizari-zgomot",
		type: "circle",
		source: "noise-reports",
		"source-layer": "reports",
		paint: {
			"circle-color": e.mode === "dark" ? "#ff6b9d" : "#c2185b",
			"circle-radius": [
				"interpolate",
				["linear"],
				["zoom"],
				11,
				[
					"*",
					.4,
					["sqrt", ["get", "n"]]
				],
				15,
				[
					"*",
					2.2,
					["sqrt", ["get", "n"]]
				]
			],
			"circle-opacity": .45,
			"circle-blur": .6
		}
	}],
	legend: (e) => [{
		label: {
			ro: "sesizari pe 100 m (marimea = numarul)",
			en: "complaints per 100 m (size = count)"
		},
		color: e.mode === "dark" ? "#ff6b9d" : "#c2185b"
	}],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties;
			t.has(String(e.id)) || t.set(String(e.id), {
				id: String(e.id),
				n: Number(e.n)
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Celulele cu cele mai multe sesizari din zona vizibila",
			en: "Cells with the most complaints in view"
		},
		columns: [{
			key: "id",
			label: {
				ro: "Celula (lat/lon)",
				en: "Cell (lat/lon)"
			}
		}, {
			key: "n",
			label: {
				ro: t === "ro" ? "Sesizari" : "Complaints",
				en: "Complaints"
			},
			format: "number"
		}],
		rows: [...e].sort((e, t) => Number(t.n) - Number(e.n)).slice(0, 30)
	}),
	stats: (e) => [{
		label: {
			ro: "Sesizari in zona vizibila",
			en: "Complaints in view"
		},
		value: e.reduce((e, t) => e + Number(t.n), 0)
	}, {
		label: {
			ro: "Celule de 100 m",
			en: "100 m cells"
		},
		value: e.length
	}],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} sesizari de zgomot in zona vizibila, in ultimul an.` : `${t.name.en}: ${e[0].value} noise complaints in view, in the last 12 months.`
}, Y = [
	{
		key: "full",
		color: "#0072b2",
		label: {
			ro: "Fără scări, în ambele direcții",
			en: "Step-free, both directions"
		}
	},
	{
		key: "partial",
		color: "#f0e442",
		label: {
			ro: "Fără scări, într-o singură direcție",
			en: "Step-free, one direction only"
		}
	},
	{
		key: "none",
		color: "#d55e00",
		label: {
			ro: "Doar cu scări",
			en: "Stairs only"
		}
	}
], Ea = "#ffffff", Da = (e, t) => Y.find((t) => t.key === e)?.label[t] ?? (t === "ro" ? "necunoscut" : "unknown"), Oa = {
	id: "step-free-stations",
	engine: "g5-people",
	title: {
		ro: "Stații de metrou fără scări",
		en: "Step-free subway stations"
	},
	question: {
		ro: "În ce stații de metrou ajungi fără scări?",
		en: "Which subway stations can you reach without stairs?"
	},
	appliesTo: ["oras"],
	requires: ["stations-ada"],
	credits: () => ["mta-stations"],
	limits: {
		ro: "Lista spune unde există un traseu fără scări, nu dacă liftul merge azi: lifturile scoase din funcțiune nu sunt incluse. Stațiile sunt numărate ca în lista MTA, fiecare stație a unui complex separat.",
		en: "The list says where a step-free route exists, not whether its elevator works today: elevator outages are not included. Stations are counted as the MTA lists them, each station of a complex on its own."
	},
	layers: (e) => [{
		id: "step-free-stations",
		type: "circle",
		source: "stations-ada",
		paint: {
			"circle-color": [
				"match",
				["get", "ada"],
				...Y.flatMap((e) => [e.key, e.color]),
				Ea
			],
			"circle-radius": [
				"interpolate",
				["linear"],
				["zoom"],
				10,
				3,
				13,
				5.5,
				16,
				9
			],
			"circle-stroke-color": e.mode === "dark" ? e.palette.bg : e.ui?.["text-primary"] ?? e.palette.ink,
			"circle-stroke-width": 1.2
		}
	}, {
		id: "step-free-stations-name",
		type: "symbol",
		source: "stations-ada",
		minzoom: 14,
		layout: {
			"text-field": ["get", "name"],
			"text-font": e.fonts?.labels ?? ["Noto Sans Regular"],
			"text-size": 14,
			"text-offset": [0, 1.1],
			"text-anchor": "top",
			"text-max-width": 9,
			"text-optional": !0
		},
		paint: {
			"text-color": e.ui?.["text-primary"] ?? e.palette.ink,
			"text-halo-color": e.palette.bg,
			"text-halo-width": 1.4
		}
	}],
	legend: () => Y.map((e) => ({
		label: e.label,
		color: e.color,
		kind: "point"
	})),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
		for (let r of e) {
			if (r.layer.id !== "od:step-free-stations") continue;
			let e = r.properties, i = String(e.station_id), a = `${e.gtfs_stop_id ?? ""}|${e.routes ?? ""}`, o = t.get(i);
			if (!o) {
				t.set(i, {
					id: i,
					name: e.name ?? null,
					routes: e.routes ?? null,
					ada: e.ada ?? null,
					note: e.ada_notes ?? null
				}), n.set(i, /* @__PURE__ */ new Set([a]));
				continue;
			}
			let s = n.get(i);
			s.has(a) || (s.add(a), e.routes && !String(o.routes ?? "").split(" ").includes(String(e.routes)) && (o.routes = [o.routes, e.routes].filter(Boolean).join(" ")), o.ada !== e.ada && (o.ada = "partial"), e.ada_notes && e.ada_notes !== o.note && (o.note = [o.note, e.ada_notes].filter(Boolean).join("; ")));
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Stațiile de metrou din zona vizibilă",
			en: "Subway stations in view"
		},
		columns: [
			{
				key: "name",
				label: {
					ro: "Stație",
					en: "Station"
				}
			},
			{
				key: "routes",
				label: {
					ro: "Linii",
					en: "Routes"
				}
			},
			{
				key: "access",
				label: {
					ro: "Acces fără scări",
					en: "Step-free access"
				}
			},
			{
				key: "note",
				label: {
					ro: "Notă MTA",
					en: "MTA note"
				}
			}
		],
		rows: e.map((e) => ({
			...e,
			access: Da(e.ada, t)
		})).sort((e, t) => String(e.name).localeCompare(String(t.name)) || String(e.routes).localeCompare(String(t.routes)))
	}),
	stats: (e) => [{
		label: {
			ro: "Stații în zona vizibilă",
			en: "Stations in view"
		},
		value: e.length
	}, ...Y.map((t) => ({
		label: t.label,
		value: e.filter((e) => e.ada === t.key).length
	}))],
	distribution: (e, t, n) => Y.map((t) => ({
		label: t.label[n],
		value: e.filter((e) => e.ada === t.key).length,
		color: t.color
	})).filter((e) => e.value > 0),
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} stații de metrou în zona vizibilă, ${e[1].value} fără scări în ambele direcții, ${e[2].value} într-o singură direcție, ${e[3].value} doar cu scări. Lifturile scoase din funcțiune nu sunt incluse.` : `${t.name.en}: ${e[0].value} subway stations in view, ${e[1].value} step-free in both directions, ${e[2].value} in one direction only, ${e[3].value} with stairs only. Elevator outages are not included.`
}, ka = `${We}${ae.slice(1)}`, Aa = {
	9: {
		ro: "0,11 km2",
		en: "0.11 km2"
	},
	8: {
		ro: "0,74 km2",
		en: "0.74 km2"
	},
	7: {
		ro: "5,2 km2",
		en: "5.2 km2"
	}
}, ja = {
	id: "tabla-hex",
	engine: "g5-people",
	group: "acces-parc",
	title: {
		ro: "Tabla de hexagoane: drumul pe jos până la un parc",
		en: "The hex board: the walk to a park"
	},
	question: {
		ro: "Ce spune fiecare hexagon despre drumul pe jos până la un parc, și ce se schimbă când hexagonul crește?",
		en: "What does each hexagon say about the walk to a park, and what changes when the hexagon grows?"
	},
	appliesTo: ["oras"],
	requires: ["play"],
	optional: ["hex", "terrain"],
	credits: () => [
		"osm",
		"ghsl-pop",
		"terrain"
	],
	certainty: "likely",
	counted: !1,
	simulation: {
		ro: [
			"Drumul pe jos e un model: rețeaua OSM pe unde se poate merge, 4,5 km/h, fără pante și fără așteptat la treceri.",
			"Locuitorii sunt estimați (JRC GHS-POP 2025, celule de 100 m) și sunt aceiași la orice mărime de hexagon: procentul pe oraș nu se schimbă, se schimbă verdictul celulei.",
			"Înălțimea prismelor e terenul (media în celulă, exagerată) sau locuitorii pe km2; copacii și casele sunt simboluri desenate, nu obiecte cartate."
		],
		en: [
			"The walk is a model: the OSM network where people may walk, 4.5 km/h, no slopes and no waiting at crossings.",
			"Residents are estimated (JRC GHS-POP 2025, 100 m cells) and are the same at every hexagon size: the city's share does not change, the cell's verdict does.",
			"The prisms' height is the terrain (the mean in the cell, exaggerated) or the residents per km2; the trees and houses are drawn symbols, not mapped objects."
		]
	},
	limits: {
		ro: "Hexagoanele mari (0,74 și 5,2 km2) sunt desenate ca hexagoane regulate așezate pe centrele celulelor H3; conturul H3 adevărat diferă cu câțiva metri până la câteva zeci de metri. Hexagoanele simple din jurul orașului sunt doar teren, fără date despre locuitori. O celulă fără locuitori nu are procent și e hașurată.",
		en: "The large hexagons (0.74 and 5.2 km2) are drawn as regular hexagons placed on the H3 cells' centers; the true H3 outline differs by a few meters to a few tens of meters. The plain hexagons around the city are terrain only, with no data on residents. A cell without residents has no share and is hatched."
	},
	layers: () => [{
		id: "tabla-hex",
		type: "fill",
		source: "play",
		"source-layer": "cells",
		paint: {
			"fill-color": [
				"case",
				[
					">",
					[
						"coalesce",
						["get", "pop"],
						0
					],
					0
				],
				[
					"step",
					[
						"coalesce",
						["get", "park_ok_pct"],
						0
					],
					h[0],
					d[0],
					h[1],
					d[1],
					h[2]
				],
				se.sideColor
			],
			"fill-opacity": .9,
			"fill-outline-color": se.sideColor
		}
	}, {
		id: "tabla-hex-fara-date",
		type: "fill",
		source: "play",
		"source-layer": "cells",
		filter: [
			"<=",
			[
				"coalesce",
				["get", "pop"],
				0
			],
			0
		],
		paint: {
			"fill-pattern": ka,
			"fill-opacity": .9
		}
	}],
	legend: () => {
		let e = f()?.palette === "violet";
		return ee(se).map((t) => {
			let n = h.indexOf(t.color);
			return {
				label: t.label,
				color: e && n >= 0 ? ne[n] : t.color,
				kind: "fill"
			};
		});
	},
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties, r = String(e.id ?? ""), i = Number(e.pop);
			if (!r || t.has(r)) continue;
			let a = i > 0 && Number.isFinite(Number(e.park_ok_pct)) ? Number(e.park_ok_pct) : null;
			t.set(r, {
				id: r,
				res: 9,
				pop: Number.isFinite(i) ? i : null,
				share_pct: a,
				class: p(a) === null ? null : m.en[p(a)],
				elev_m: null,
				height_m: null
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => {
		let n = f(), r = n?.res ?? 9, i = n ? n.rows[t].map((e) => ({ ...e })) : e.map((e) => ({
			...e,
			class: e.share_pct == null ? null : m[t][p(Number(e.share_pct))]
		})), a = n ? Ge() : null, o = (e) => {
			let t = Ke(a, e);
			return t ? ` ${t}` : "";
		};
		return {
			caption: {
				ro: `Celulele de ${Aa[r].ro}, cele mai locuite întâi: locuitori (estimat), cât la sută ajung pe jos la un parc în 10 minute, înălțimea terenului și înălțimea desenată a prismei${n ? "" : " (tabla nu e pornită: fără înălțimi)"}.${o("ro")}`,
				en: `Cells of ${Aa[r].en}, most residents first: residents (estimated), the share within 10 minutes' walk of a park, the terrain's height and the prism's drawn height${n ? "" : " (the board is off: no heights)"}.${o("en")}`
			},
			columns: [
				{
					key: "id",
					label: {
						ro: "Celula H3",
						en: "H3 cell"
					}
				},
				{
					key: "pop",
					label: {
						ro: "Locuitori (estimat)",
						en: "Residents (estimated)"
					},
					format: "number"
				},
				{
					key: "share_pct",
					label: {
						ro: "% la 10 min pe jos de un parc",
						en: "% within 10 min on foot of a park"
					},
					format: "number"
				},
				{
					key: "class",
					label: {
						ro: "Clasa",
						en: "Class"
					}
				},
				{
					key: "elev_m",
					label: {
						ro: "Teren, media (m)",
						en: "Terrain, mean (m)"
					},
					format: "m"
				},
				{
					key: "height_m",
					label: {
						ro: "Prisma desenată (m)",
						en: "Prism as drawn (m)"
					},
					format: "m"
				}
			],
			rows: [...i].sort((e, t) => Number(t.pop ?? 0) - Number(e.pop ?? 0)).slice(0, 40)
		};
	},
	stats: (e) => {
		let t = f(), n = t ? t.rows.en : e, r = n.reduce((e, t) => e + Number(t.pop ?? 0), 0), i = n.reduce((e, t) => e + (t.share_pct == null ? 0 : Number(t.pop ?? 0) * Number(t.share_pct) / 100), 0);
		return [
			{
				label: {
					ro: "Celule",
					en: "Cells"
				},
				value: n.length
			},
			{
				label: {
					ro: "Locuitori (estimat)",
					en: "Residents (estimated)"
				},
				value: Math.round(r)
			},
			{
				label: {
					ro: "Din ei, la 10 minute pe jos de un parc",
					en: "Of them, within 10 minutes' walk of a park"
				},
				value: r > 0 ? Math.round(1e3 * i / r) / 10 : null,
				unit: "%"
			},
			{
				label: {
					ro: "Celule fără locuitori (fără procent)",
					en: "Cells without residents (no share)"
				},
				value: n.filter((e) => e.share_pct == null).length
			}
		];
	},
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value} celule, ${e[1].value} locuitori (estimat), ${e[2].value ?? "-"} % la 10 minute pe jos de un parc; ${e[3].value} celule fără locuitori nu au procent.` : `${t.name.en}: ${e[0].value} cells, ${e[1].value} residents (estimated), ${e[2].value ?? "-"}% within 10 minutes' walk of a park; ${e[3].value} cells without residents have no share.`
}, Ma = {
	observation: {
		ro: "observație",
		en: "observation"
	},
	model: {
		ro: "model",
		en: "model"
	},
	"official warning": {
		ro: "avertizare oficială",
		en: "official warning"
	}
}, Na = {
	observation: {
		ro: "stație ANM, măsurat",
		en: "ANM station, measured"
	},
	model: {
		ro: "grila ANM de 1 km, model ajustat pe stații, nu măsurat în celulă",
		en: "ANM 1 km grid, a model fitted to stations, not measured in the cell"
	},
	"official warning": {
		ro: "ANM, avertizare în vigoare",
		en: "ANM, warning in force"
	}
}, Pa = (e) => e === "observation" || e === "model" || e === "official warning";
function Fa(e, t) {
	return Pa(e) ? Ma[e][t] : t === "ro" ? "sursa necunoscută" : "unknown source";
}
function Ia(e, t) {
	return Pa(e) ? `${Ma[e][t]}: ${Na[e][t]}` : Fa(e, t);
}
var La = {
	id: "anomaly",
	unit: "°C",
	kind: "diverging",
	mid: 0,
	stops: [
		{
			value: -6,
			color: "#14307a"
		},
		{
			value: -3,
			color: "#4a86c8"
		},
		{
			value: -1,
			color: "#b9d6ec"
		},
		{
			value: 0,
			color: "#f1eee6"
		},
		{
			value: 1,
			color: "#f3cf9a"
		},
		{
			value: 3,
			color: "#e0883b"
		},
		{
			value: 6,
			color: "#c2561a"
		}
	]
};
function Ra(e, t, n = "#8d8d8d") {
	return [
		"case",
		[
			"==",
			["typeof", ["get", t]],
			"number"
		],
		[
			"interpolate",
			["linear"],
			["get", t],
			...e.stops.flatMap((e) => [e.value, e.color])
		],
		n
	];
}
var za = {
	ro: "fără date",
	en: "no data"
}, Ba = (e) => typeof e == "number" && Number.isFinite(e);
function Va(e, t, n) {
	let r = Number(e.toFixed(t));
	return (Object.is(r, -0) ? 0 : r).toLocaleString(n === "ro" ? "ro-RO" : "en-US", {
		minimumFractionDigits: t,
		maximumFractionDigits: t,
		useGrouping: !1
	});
}
function Ha(e, t, n = "C", r = 1) {
	if (!Ba(e)) return za[t];
	let i = n === "F" ? e * 9 / 5 : e, a = Number(i.toFixed(r));
	return `${a > 0 ? "+" : a < 0 ? "-" : ""}${Va(Math.abs(a), r, t)} °${n}`;
}
var X = {
	1: {
		en: "yellow",
		ro: "galben",
		color: "#d9a400",
		dash: []
	},
	2: {
		en: "orange",
		ro: "portocaliu",
		color: "#e0701f",
		dash: [4, 2]
	},
	3: {
		en: "red",
		ro: "roșu",
		color: "#c2271f",
		dash: [1, 2]
	}
}, Ua = (e, t) => e !== null && X[e] ? X[e][t] : t === "ro" ? "nivel necunoscut" : "unknown level", Wa = [
	"match",
	["get", "level"],
	1,
	X[1].color,
	2,
	X[2].color,
	3,
	X[3].color,
	"#8d8d8d"
], Z = (e) => typeof e == "number" && Number.isFinite(e) ? e : null, Q = (e) => typeof e == "string" ? e : null, Ga = {
	id: "vreme",
	engine: "g4-environment",
	title: {
		ro: "Vremea fata de normala",
		en: "The weather against its normal"
	},
	question: {
		ro: "Cât de neobișnuită e vremea de acum, și cât de sigur putem spune asta?",
		en: "How unusual is the weather right now, and how sure can we be?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["weather"],
	optional: ["weather-warnings"],
	credits: () => ["anm"],
	certainty: "near",
	limits: {
		ro: "Stațiile ANM măsoară; normala 1991-2020 e media aceleiași stații pe aceleași zile, cu cel puțin 20 de ani. Anomalia e media ultimelor 30 de zile minus normala, nu vremea de azi. Banda p10-p90 din grafic e din grila ANM de 1 km, un model ajustat pe stații (1961-2022 reașezat de ANM pe grila de după 2023, cu poziționare neconfirmată), deci indicativă la nivel de celulă. Avertizările sunt declarații oficiale despre prognoză, nu măsurători; un fenomen local poate trece de ele.",
		en: "ANM stations measure; the 1991-2020 normal is the mean of the same station over the same calendar days, with at least 20 years behind it. The anomaly is the last 30 days' mean minus the normal, not today's weather. The p10 to p90 band in the chart comes from ANM's 1 km grid, a model fitted to stations (1961-2022 resampled by ANM onto the post-2023 grid with a registration ANM has not confirmed), so it is indicative at the cell level. Warnings are official statements about the forecast, not measurements; a local event can fall outside them."
	},
	layers: () => [
		{
			id: "vreme-warn",
			type: "fill",
			source: "weather-warnings",
			paint: {
				"fill-color": Wa,
				"fill-opacity": .14
			}
		},
		{
			id: "vreme-warn-y",
			type: "line",
			source: "weather-warnings",
			filter: [
				"==",
				["get", "level"],
				1
			],
			paint: {
				"line-color": X[1].color,
				"line-width": 2
			}
		},
		{
			id: "vreme-warn-o",
			type: "line",
			source: "weather-warnings",
			filter: [
				"==",
				["get", "level"],
				2
			],
			paint: {
				"line-color": X[2].color,
				"line-width": 2.5,
				"line-dasharray": X[2].dash
			}
		},
		{
			id: "vreme-warn-r",
			type: "line",
			source: "weather-warnings",
			filter: [
				"==",
				["get", "level"],
				3
			],
			paint: {
				"line-color": X[3].color,
				"line-width": 3,
				"line-dasharray": X[3].dash
			}
		},
		{
			id: "vreme",
			type: "circle",
			source: "weather",
			paint: {
				"circle-color": Ra(La, "anomaly_c"),
				"circle-radius": [
					"interpolate",
					["linear"],
					["zoom"],
					8,
					7,
					13,
					12
				],
				"circle-stroke-color": "#111111",
				"circle-stroke-width": 1.5
			}
		}
	],
	legend: () => [
		{
			label: {
				ro: "stație ANM: mai rece decât normala 1991-2020",
				en: "ANM station: colder than the 1991-2020 normal"
			},
			color: La.stops[1].color,
			kind: "point"
		},
		{
			label: {
				ro: "statie ANM: ca normala (in jur de 0)",
				en: "ANM station: about the normal (near 0)"
			},
			color: La.stops[3].color,
			kind: "point"
		},
		{
			label: {
				ro: "stație ANM: mai caldă decât normala",
				en: "ANM station: warmer than the normal"
			},
			color: La.stops[5].color,
			kind: "point"
		},
		{
			label: {
				ro: "avertizare galbena (linie plina)",
				en: "yellow warning (solid line)"
			},
			color: X[1].color,
			kind: "line"
		},
		{
			label: {
				ro: "avertizare portocalie (linie intrerupta)",
				en: "orange warning (dashed line)"
			},
			color: X[2].color,
			kind: "dashed"
		},
		{
			label: {
				ro: "avertizare rosie (linie punctata)",
				en: "red warning (dotted line)"
			},
			color: X[3].color,
			kind: "dotted"
		}
	],
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties;
			if (n.layer.id === "od:vreme") t.set(`s-${e.id}`, {
				id: `s-${e.id}`,
				name: Q(e.name),
				kind: Q(e.kind),
				elevation_m: Z(e.elevation_m),
				tmean_c: Z(e.tmean_c),
				normal_tmean_c: Z(e.normal_tmean_c),
				anomaly_c: Z(e.anomaly_c),
				tx_last_c: Z(e.tx_last_c),
				tn_last_c: Z(e.tn_last_c),
				date: Q(e.last_date),
				level: null,
				expires: null
			});
			else if (n.layer.id.startsWith("od:vreme-warn")) {
				let n = `w-${e.id}-${e.area_code}`;
				t.has(n) || t.set(n, {
					id: n,
					name: Q(e.area_name),
					kind: Q(e.kind) ?? "official warning",
					elevation_m: null,
					tmean_c: null,
					normal_tmean_c: null,
					anomaly_c: null,
					tx_last_c: null,
					tn_last_c: null,
					date: null,
					level: Z(e.level),
					expires: Q(e.expires)
				});
			}
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Stațiile ANM și avertizările din zona vizibilă: ultimele 30 de zile față de normala 1991-2020",
			en: "ANM stations and warnings in view: the last 30 days against the 1991-2020 normal"
		},
		columns: [
			{
				key: "name",
				label: {
					ro: "Statie / zona",
					en: "Station / area"
				}
			},
			{
				key: "kindText",
				label: {
					ro: "Ce este",
					en: "What it is"
				}
			},
			{
				key: "tmean_c",
				label: {
					ro: "Medie 30 zile (C)",
					en: "30-day mean (C)"
				},
				format: "number"
			},
			{
				key: "normal_tmean_c",
				label: {
					ro: "Normala 1991-2020 (C)",
					en: "1991-2020 normal (C)"
				},
				format: "number"
			},
			{
				key: "anomaly_c",
				label: {
					ro: "Anomalie (C)",
					en: "Anomaly (C)"
				},
				format: "number"
			},
			{
				key: "tx_last_c",
				label: {
					ro: "Max ultima zi (C)",
					en: "Last day max (C)"
				},
				format: "number"
			},
			{
				key: "tn_last_c",
				label: {
					ro: "Min ultima zi (C)",
					en: "Last day min (C)"
				},
				format: "number"
			},
			{
				key: "date",
				label: {
					ro: "Ultima zi",
					en: "Last day"
				}
			},
			{
				key: "levelText",
				label: {
					ro: "Nivel avertizare",
					en: "Warning level"
				}
			},
			{
				key: "expires",
				label: {
					ro: "Expira",
					en: "Expires"
				}
			}
		],
		rows: e.map((e) => ({
			...e,
			kindText: Fa(e.kind, t),
			levelText: e.level === null ? null : Ua(Z(e.level), t)
		})).sort((e, t) => Number(t.anomaly_c ?? -99) - Number(e.anomaly_c ?? -99))
	}),
	stats: (e) => {
		let t = e.filter((e) => e.kind === "observation"), n = t.map((e) => Z(e.anomaly_c)).filter((e) => e !== null);
		return [
			{
				label: {
					ro: "Statii ANM in zona",
					en: "ANM stations in view"
				},
				value: t.length
			},
			{
				label: {
					ro: "Anomalie medie, ultimele 30 de zile",
					en: "Mean anomaly, last 30 days"
				},
				value: n.length ? Math.round(n.reduce((e, t) => e + t, 0) / n.length * 10) / 10 : null,
				unit: "C"
			},
			{
				label: {
					ro: "Avertizari in zona",
					en: "Warnings in view"
				},
				value: e.filter((e) => e.kind === "official warning").length
			}
		];
	},
	story: (e, t, n) => {
		let r = typeof e[1].value == "number" ? e[1].value : null;
		return n === "ro" ? `${t.name.ro}: ${e[0].value} statii ANM (observatii) in zona vizibila, anomalie medie ${Ha(r, "ro")} fata de normala 1991-2020 in ultimele 30 de zile; ${e[2].value} avertizari oficiale. ${Ia("observation", "ro")}.` : `${t.name.en}: ${e[0].value} ANM stations (observations) in view, mean anomaly ${Ha(r, "en")} against the 1991-2020 normal over the last 30 days; ${e[2].value} official warnings. ${Ia("observation", "en")}.`;
	}
}, $ = (e) => e, Ka = $({
	module: "acces-parc-7",
	level: "complete",
	inputs: {
		sources: [{
			id: "park-access",
			required: !0,
			fields: [
				"density_km2",
				"pop",
				"res",
				"walk_pct"
			]
		}],
		manifest: ["park-access"]
	},
	outputs: {
		layers: ["acces-parc-7"],
		legend: 4
	}
}), qa = $({
	module: "acces-parc-8",
	level: "complete",
	inputs: {
		sources: [{
			id: "park-access",
			required: !0,
			fields: [
				"density_km2",
				"pop",
				"res",
				"walk_pct"
			]
		}],
		manifest: ["park-access"]
	},
	outputs: {
		layers: ["acces-parc-8"],
		legend: 4
	}
}), Ja = $({
	module: "acces-parc-9",
	level: "complete",
	inputs: {
		sources: [{
			id: "park-access",
			required: !0,
			fields: [
				"density_km2",
				"pop",
				"res",
				"walk_pct"
			]
		}],
		manifest: ["park-access"]
	},
	outputs: {
		layers: ["acces-parc-9"],
		legend: 4
	}
}), Ya = $({
	module: "acoperire",
	level: "minimal",
	todo: "fields, manifest stats, fx, layers and legend not declared (not a launch module)",
	inputs: {
		sources: [{
			id: "landcover",
			required: !0
		}],
		manifest: []
	},
	outputs: {
		layers: [],
		legend: 0
	}
}), Xa = $({
	module: "activitati",
	level: "complete",
	inputs: {
		sources: [{
			id: "activities",
			required: !0,
			fields: ["kind", "name"]
		}],
		manifest: ["activities"]
	},
	outputs: {
		layers: ["activitati", "activitati-trasee"],
		legend: 1
	}
}), Za = $({
	module: "ape",
	level: "complete",
	inputs: {
		sources: [{
			id: "water",
			required: !0,
			fields: [
				"hidden",
				"kind",
				"name"
			]
		}],
		manifest: ["water"],
		fx: ["water", "waterLabels"]
	},
	outputs: {
		layers: [
			"ape-lacuri",
			"ape-halo",
			"ape",
			"ape-ascunse",
			"ape-nume"
		],
		legend: 3
	}
}), Qa = $({
	module: "arii-in-oras",
	level: "complete",
	inputs: {
		sources: [{
			id: "protected",
			required: !0,
			fields: ["in_place_ha"]
		}, {
			id: "protected-labels",
			required: !0,
			fields: ["in_place_ha", "label"]
		}],
		manifest: ["protected"]
	},
	outputs: {
		layers: ["arii-in-oras-contur", "arii-in-oras-nume"],
		legend: 1
	}
}), $a = $({
	module: "arii-protejate",
	level: "complete",
	inputs: {
		sources: [{
			id: "protected",
			required: !0,
			fields: [
				"code",
				"kind",
				"name"
			]
		}],
		manifest: ["protected"]
	},
	outputs: {
		layers: [
			"arii-protejate",
			"arii-protejate-n2k",
			"arii-protejate-contur",
			"arii-protejate-nume"
		],
		legend: 3
	}
}), eo = $({
	module: "arii-protejate-tur",
	level: "complete",
	inputs: {
		sources: [{
			id: "protected-areas",
			required: !0,
			fields: ["name"]
		}],
		manifest: ["protected-areas"]
	},
	outputs: {
		layers: ["arii-linie", "arii-nume"],
		legend: 1
	}
}), to = $({
	module: "bani-orase",
	level: "complete",
	inputs: {
		sources: [{
			id: "budget-cities",
			required: !0,
			fields: [
				"cls",
				"gray",
				"is_place",
				"label_en",
				"labeled",
				"mean_lei_m",
				"mean_per_resident",
				"name",
				"name_en",
				"reference",
				"value_line"
			]
		}],
		manifest: ["budget-cities"]
	},
	outputs: {
		layers: [
			"bani-orase-cerc",
			"bani-orase-reper",
			"bani-orase-reper-nume",
			"bani-orase-nume"
		],
		legend: 4
	}
}), no = $({
	module: "bani-vecini",
	level: "complete",
	inputs: {
		sources: [{
			id: "budget-neighbors",
			required: !0,
			fields: [
				"cls",
				"is_place",
				"no_data"
			]
		}, {
			id: "budget-neighbors-points",
			required: !0,
			fields: [
				"mean_lei_m",
				"name",
				"no_data",
				"value_line"
			]
		}],
		manifest: ["budget-neighbors"]
	},
	outputs: {
		layers: [
			"bani-vecini-fill",
			"bani-vecini-contur",
			"bani-vecini-contur-gol",
			"bani-vecini-cerc",
			"bani-vecini-nume"
		],
		legend: 5
	}
}), ro = $({
	module: "batimetrie",
	level: "complete",
	inputs: {
		sources: [{
			id: "terrain",
			required: !0
		}],
		manifest: ["terrain"]
	},
	outputs: {
		layers: ["batimetrie"],
		legend: 3
	}
}), io = $({
	module: "caldura",
	level: "complete",
	inputs: {
		sources: [{
			id: "lst",
			required: !0
		}],
		manifest: ["lst"]
	},
	outputs: {
		layers: ["caldura"],
		legend: 3
	}
}), ao = $({
	module: "cartiere-verzi",
	level: "complete",
	inputs: {
		sources: [{
			id: "green-districts",
			required: !0
		}],
		manifest: ["green-districts"]
	},
	outputs: {
		layers: ["cartiere-limite"],
		legend: 1
	}
}), oo = $({
	module: "catarare",
	level: "complete",
	inputs: {
		sources: [{
			id: "climbing",
			required: !0,
			fields: [
				"routes",
				"type",
				"zone"
			]
		}],
		manifest: ["climbing"]
	},
	outputs: {
		layers: [
			"catarare-halou",
			"catarare",
			"catarare-zone",
			"catarare-nume"
		],
		legend: 1
	}
}), so = $({
	module: "cetateni",
	level: "complete",
	inputs: {
		sources: [{
			id: "petitions",
			required: !0,
			fields: ["signatures", "theme"]
		}],
		manifest: ["petitions"]
	},
	outputs: {
		layers: ["cetateni"],
		legend: 2
	}
}), co = $({
	module: "cladiri-3d",
	level: "complete",
	inputs: {
		sources: [{
			id: "buildings",
			required: !0,
			fields: [
				"base",
				"colour",
				"h",
				"parts",
				"roof",
				"roof_h",
				"roof_src"
			]
		}, {
			id: "building-parts",
			required: !1,
			fields: [
				"base",
				"colour",
				"h",
				"roof",
				"roof_h",
				"roof_src"
			]
		}],
		manifest: ["buildings"],
		fx: [
			"extrusion",
			"ghost",
			"ink",
			"maquettes",
			"roofs",
			"seen"
		]
	},
	outputs: {
		layers: ["cladiri-3d"],
		legend: 2
	}
}), lo = $({
	module: "cladiri-an",
	level: "complete",
	inputs: {
		sources: [{
			id: "buildings",
			required: !0,
			fields: ["year"]
		}],
		manifest: ["buildings"]
	},
	outputs: {
		layers: ["cladiri-an"],
		legend: 6
	}
}), uo = $({
	module: "cladiri-timewalk",
	level: "complete",
	inputs: {
		sources: [{
			id: "buildings",
			required: !0
		}],
		manifest: ["buildings"]
	},
	outputs: {
		layers: ["cladiri-timewalk"],
		legend: 7
	}
}), fo = $({
	module: "contururi-cartiere",
	level: "complete",
	inputs: {
		sources: [{
			id: "districts",
			required: !0
		}],
		manifest: ["districts"]
	},
	outputs: {
		layers: ["contururi-cartiere"],
		legend: 1
	}
}), po = $({
	module: "copaci",
	level: "complete",
	inputs: {
		sources: [
			{
				id: "trees",
				required: !0,
				fields: ["dbh", "src"]
			},
			{
				id: "trees-groups",
				required: !1
			},
			{
				id: "trees-canopy",
				required: !1,
				fields: ["f", "h"]
			}
		],
		manifest: ["trees"]
	},
	outputs: {
		layers: [
			"copaci-padure",
			"copaci-coroane-glow",
			"copaci-coroane",
			"copaci-glow",
			"copaci-halo",
			"copaci",
			"copaci-group-glow",
			"copaci-group-ring",
			"copaci-group-count"
		],
		legend: 1
	}
}), mo = $({
	module: "copaci-lipsa",
	level: "complete",
	inputs: {
		sources: [{
			id: "missing-trees",
			required: !0,
			fields: ["cls"]
		}],
		manifest: ["missing-trees"]
	},
	outputs: {
		layers: ["copaci-lipsa-casing", "copaci-lipsa"],
		legend: 3
	}
}), ho = $({
	module: "copaci-lipsa-umbra",
	level: "complete",
	inputs: {
		sources: [{
			id: "missing-trees",
			required: !0,
			fields: ["low"]
		}],
		manifest: ["missing-trees"]
	},
	outputs: {
		layers: ["copaci-lipsa-umbra"],
		legend: 2
	}
}), go = $({
	module: "crestere",
	level: "complete",
	inputs: {
		sources: [{
			id: "growth",
			required: !0,
			fields: ["epoch"]
		}],
		manifest: ["growth"]
	},
	outputs: {
		layers: ["crestere", "crestere-nou"],
		legend: 11
	}
}), _o = $({
	module: "drumuri-moto",
	level: "complete",
	inputs: {
		sources: [{
			id: "moto-roads",
			required: !0,
			fields: [
				"curvy",
				"highway",
				"ref",
				"surface_class"
			]
		}],
		manifest: ["moto-roads"]
	},
	outputs: {
		layers: [
			"drumuri-moto-halo",
			"drumuri-moto-casing",
			"drumuri-moto",
			"drumuri-moto-neasfaltat",
			"drumuri-moto-necunoscut"
		],
		legend: 3
	}
}), vo = $({
	module: "energie",
	level: "complete",
	inputs: {
		sources: [{
			id: "power",
			required: !0,
			fields: ["kind", "source"]
		}, {
			id: "buildings",
			required: !0,
			fields: [
				"fp_ha",
				"h",
				"roof"
			]
		}],
		manifest: ["power"]
	},
	outputs: {
		layers: [
			"energie-acoperisuri",
			"energie-halo",
			"energie",
			"energie-noduri"
		],
		legend: 3
	}
}), yo = $({
	module: "etichete-tur",
	level: "complete",
	inputs: {
		sources: [{
			id: "tour-labels",
			required: !0,
			fields: [
				"ele",
				"kind",
				"name"
			]
		}],
		manifest: ["tour-labels"]
	},
	outputs: {
		layers: [
			"etichete-tur-rau",
			"etichete-tur-varf",
			"etichete-tur-sat"
		],
		legend: 0
	}
}), bo = $({
	module: "extindere",
	level: "complete",
	inputs: {
		sources: [{
			id: "expansion",
			required: !0,
			fields: ["epoch"]
		}],
		manifest: ["expansion"]
	},
	outputs: {
		layers: ["extindere"],
		legend: 4
	}
}), xo = $({
	module: "frecventa",
	level: "complete",
	inputs: {
		sources: [{
			id: "segments",
			required: !0,
			fields: ["tph"]
		}],
		manifest: ["segments"]
	},
	outputs: {
		layers: ["frecventa"],
		legend: 2
	}
}), So = $({
	module: "geologie",
	level: "complete",
	inputs: {
		sources: [{
			id: "geology",
			required: !0,
			fields: ["color", "label"]
		}],
		manifest: ["geology"]
	},
	outputs: {
		layers: [
			"geologie",
			"geologie-limite",
			"geologie-simbol"
		],
		legend: 14
	}
}), Co = $({
	module: "goluri",
	level: "complete",
	inputs: {
		sources: [{
			id: "reach",
			required: !0,
			fields: ["k", "pop"]
		}],
		manifest: ["reach"]
	},
	outputs: {
		layers: ["goluri"],
		legend: 3
	}
}), wo = $({
	module: "harta-2022",
	level: "complete",
	inputs: {
		sources: [{
			id: "historic-2022",
			required: !0
		}],
		manifest: ["historic-2022"]
	},
	outputs: {
		layers: ["harta-2022"],
		legend: 1
	}
}), To = $({
	module: "hazarde",
	level: "minimal",
	todo: "fields, manifest stats, fx, layers and legend not declared (not a launch module)",
	inputs: {
		sources: [{
			id: "quake",
			required: !0
		}, {
			id: "quake-points",
			required: !1
		}],
		manifest: []
	},
	outputs: {
		layers: [],
		legend: 0
	}
}), Eo = $({
	module: "hexagoane",
	level: "complete",
	inputs: {
		sources: [{
			id: "hex",
			required: !0,
			fields: [
				"buildings",
				"pois",
				"total",
				"trees"
			]
		}],
		manifest: ["hex"],
		fx: ["extrusion", "hex"]
	},
	outputs: {
		layers: ["hexagoane"],
		legend: 4
	}
}), Do = $({
	module: "incendii",
	level: "complete",
	inputs: {
		sources: [{
			id: "fires",
			required: !0,
			fields: [
				"conf",
				"frp",
				"n"
			]
		}],
		manifest: ["fires"]
	},
	outputs: {
		layers: ["incendii-hex", "incendii"],
		legend: 7
	}
}), Oo = $({
	module: "inundatie",
	level: "complete",
	inputs: {
		sources: [{
			id: "flood",
			required: !0,
			fields: ["level"]
		}],
		manifest: ["flood"]
	},
	outputs: {
		layers: ["inundatie", "inundatie-margine"],
		legend: 1
	}
}), ko = $({
	module: "inundatii-oficiale",
	level: "complete",
	inputs: {
		sources: [{
			id: "flood-anar",
			required: !0,
			fields: ["rp"]
		}],
		manifest: ["flood-anar"]
	},
	outputs: {
		layers: [
			"inundatii-oficiale-1000",
			"inundatii-oficiale-100",
			"inundatii-oficiale-10",
			"inundatii-oficiale-urcare-1000",
			"inundatii-oficiale-urcare-100",
			"inundatii-oficiale-urcare-10",
			"inundatii-oficiale-margine-1000",
			"inundatii-oficiale-margine-100",
			"inundatii-oficiale-margine-10"
		],
		legend: 3
	}
}), Ao = $({
	module: "istorie",
	level: "complete",
	inputs: {
		sources: [{
			id: "historic",
			required: !0
		}],
		manifest: ["historic"]
	},
	outputs: {
		layers: ["istorie"],
		legend: 1
	}
}), jo = $({
	module: "istorie-200k",
	level: "complete",
	inputs: {
		sources: [{
			id: "historic-s-200k",
			required: !0
		}],
		manifest: ["historic-s-200k"]
	},
	outputs: {
		layers: ["istorie-200k"],
		legend: 1
	}
}), Mo = $({
	module: "istorie-50k",
	level: "complete",
	inputs: {
		sources: [{
			id: "historic-s-50k",
			required: !0
		}],
		manifest: ["historic-s-50k"]
	},
	outputs: {
		layers: ["istorie-50k"],
		legend: 1
	}
}), No = $({
	module: "izocrone-mers",
	level: "complete",
	inputs: {
		sources: [{
			id: "walk-iso-areas",
			required: !0,
			fields: ["band"]
		}, {
			id: "walk-iso-places",
			required: !0,
			fields: ["access", "for"]
		}],
		manifest: ["walk-iso-areas"]
	},
	outputs: {
		layers: [
			"izocrone-arie-3",
			"izocrone-arie-2",
			"izocrone-arie-1",
			"izocrone-arie-0",
			"izocrone-drum"
		],
		legend: 4
	}
}), Po = $({
	module: "limite-2011",
	level: "complete",
	inputs: {
		sources: [{
			id: "limite-2011",
			required: !0
		}],
		manifest: ["limite-2011"]
	},
	outputs: {
		layers: ["limite-2011"],
		legend: 1
	}
}), Fo = $({
	module: "limite-admin",
	level: "complete",
	inputs: {
		sources: [{
			id: "tour-admin",
			required: !0,
			fields: ["kind"]
		}],
		manifest: ["tour-admin"]
	},
	outputs: {
		layers: ["limite-judet"],
		legend: 1
	}
}), Io = $({
	module: "limite-uat",
	level: "complete",
	inputs: {
		sources: [
			{
				id: "green",
				required: !0
			},
			{
				id: "green-boundaries",
				required: !0,
				fields: ["uat"]
			},
			{
				id: "budget-neighbors-points",
				required: !0,
				fields: ["name"]
			}
		],
		manifest: ["green"]
	},
	outputs: {
		layers: [
			"limite-uat-linie",
			"limite-uat-oras",
			"limite-uat-nume"
		],
		legend: 1
	}
}), Lo = $({
	module: "limite-uat-tema",
	level: "complete",
	inputs: {
		sources: [
			{
				id: "green",
				required: !0
			},
			{
				id: "green-boundaries",
				required: !0
			},
			{
				id: "uat-shared-border",
				required: !0
			}
		],
		manifest: ["green"]
	},
	outputs: {
		layers: [
			"limite-uat-granita-halo",
			"limite-uat-granita",
			"limite-uat-tema-linie"
		],
		legend: 0
	}
}), Ro = $({
	module: "locuri-tur",
	level: "complete",
	inputs: {
		sources: [{
			id: "tour-sights",
			required: !0,
			fields: [
				"kind",
				"name",
				"rank"
			]
		}],
		manifest: ["tour-sights"]
	},
	outputs: {
		layers: ["locuri-tur-nume"],
		legend: 1
	}
}), zo = $({
	module: "marea-sunet",
	level: "complete",
	inputs: {
		sources: [{
			id: "noise",
			required: !0
		}],
		manifest: ["noise"]
	},
	outputs: {
		layers: ["marea-sunet"],
		legend: 7
	}
}), Bo = $({
	module: "miros",
	level: "minimal",
	todo: "fields, manifest stats, fx, layers and legend not declared (not a launch module)",
	inputs: {
		sources: [{
			id: "smells",
			required: !0
		}],
		manifest: []
	},
	outputs: {
		layers: [],
		legend: 0
	}
}), Vo = $({
	module: "miros-depozit-expusi",
	level: "complete",
	inputs: {
		sources: [{
			id: "smell-green",
			required: !0,
			fields: [
				"k",
				"kind",
				"name",
				"of",
				"season",
				"waste_winter_pct",
				"waste_winter_ratio"
			]
		}],
		manifest: ["smell-green"]
	},
	outputs: {
		layers: [
			"miros-depozit-expusi-izo-arie",
			"miros-depozit-expusi-izo",
			"miros-depozit-expusi-cartier",
			"miros-depozit-expusi-cartier-nume",
			"miros-depozit-expusi",
			"miros-depozit-expusi-nume"
		],
		legend: 3
	}
}), Ho = $({
	module: "miros-depozit-iarna",
	level: "complete",
	inputs: {
		sources: [{
			id: "smell-green",
			required: !0,
			fields: [
				"k",
				"kind",
				"name",
				"of",
				"season",
				"waste_winter_pct",
				"waste_winter_ratio"
			]
		}],
		manifest: ["smell-green"]
	},
	outputs: {
		layers: [
			"miros-depozit-iarna-izo-arie",
			"miros-depozit-iarna-izo",
			"miros-depozit-iarna-roza-egal",
			"miros-depozit-iarna-roza",
			"miros-depozit-iarna-cartier",
			"miros-depozit-iarna-cartier-nume",
			"miros-depozit-iarna",
			"miros-depozit-iarna-nume"
		],
		legend: 3
	}
}), Uo = $({
	module: "miros-depozit-primavara",
	level: "complete",
	inputs: {
		sources: [{
			id: "smell-green",
			required: !0,
			fields: [
				"k",
				"kind",
				"name",
				"of",
				"season",
				"waste_spring_pct",
				"waste_spring_ratio"
			]
		}],
		manifest: ["smell-green"]
	},
	outputs: {
		layers: [
			"miros-depozit-primavara-izo-arie",
			"miros-depozit-primavara-izo",
			"miros-depozit-primavara-roza-egal",
			"miros-depozit-primavara-roza",
			"miros-depozit-primavara-cartier",
			"miros-depozit-primavara-cartier-nume",
			"miros-depozit-primavara",
			"miros-depozit-primavara-nume"
		],
		legend: 3
	}
}), Wo = $({
	module: "miros-depozit-toamna",
	level: "complete",
	inputs: {
		sources: [{
			id: "smell-green",
			required: !0,
			fields: [
				"k",
				"kind",
				"name",
				"of",
				"season",
				"waste_autumn_pct",
				"waste_autumn_ratio"
			]
		}],
		manifest: ["smell-green"]
	},
	outputs: {
		layers: [
			"miros-depozit-toamna-izo-arie",
			"miros-depozit-toamna-izo",
			"miros-depozit-toamna-roza-egal",
			"miros-depozit-toamna-roza",
			"miros-depozit-toamna-cartier",
			"miros-depozit-toamna-cartier-nume",
			"miros-depozit-toamna",
			"miros-depozit-toamna-nume"
		],
		legend: 3
	}
}), Go = $({
	module: "miros-depozit-vara",
	level: "complete",
	inputs: {
		sources: [{
			id: "smell-green",
			required: !0,
			fields: [
				"k",
				"kind",
				"name",
				"of",
				"season",
				"waste_summer_pct",
				"waste_summer_ratio"
			]
		}],
		manifest: ["smell-green"]
	},
	outputs: {
		layers: [
			"miros-depozit-vara-izo-arie",
			"miros-depozit-vara-izo",
			"miros-depozit-vara-roza-egal",
			"miros-depozit-vara-roza",
			"miros-depozit-vara-cartier",
			"miros-depozit-vara-cartier-nume",
			"miros-depozit-vara",
			"miros-depozit-vara-nume"
		],
		legend: 3
	}
}), Ko = $({
	module: "miros-flori",
	level: "complete",
	inputs: {
		sources: [{
			id: "smells",
			required: !0,
			fields: [
				"family",
				"how",
				"intensity",
				"profile"
			]
		}],
		manifest: ["smells"]
	},
	outputs: {
		layers: ["miros-flori"],
		legend: 2
	}
}), qo = $({
	module: "miros-goluri",
	level: "complete",
	inputs: {
		sources: [{
			id: "smell-green",
			required: !0,
			fields: ["kind", "name"]
		}],
		manifest: ["smell-green"]
	},
	outputs: {
		layers: [
			"miros-goluri-gol",
			"miros-goluri-padure",
			"miros-goluri-nume"
		],
		legend: 2
	}
}), Jo = $({
	module: "miros-verde",
	level: "complete",
	inputs: {
		sources: [{
			id: "smell-green",
			required: !0,
			fields: [
				"downwind_pct",
				"k",
				"kind",
				"name",
				"of",
				"ratio",
				"season"
			]
		}],
		manifest: ["smell-green"]
	},
	outputs: {
		layers: [
			"miros-verde-padure",
			"miros-verde-contur",
			"miros-verde-izo-arie",
			"miros-verde-izo",
			"miros-verde-roza-egal",
			"miros-verde-roza",
			"miros-verde-cartier",
			"miros-verde-cartier-nume",
			"miros-verde-nume"
		],
		legend: 2
	}
}), Yo = $({
	module: "nume",
	level: "complete",
	inputs: {
		sources: [{
			id: "names",
			required: !0,
			fields: [
				"de",
				"hu",
				"kind",
				"name",
				"old"
			]
		}],
		manifest: ["names"]
	},
	outputs: {
		layers: ["nume-strazi", "nume-locuri"],
		legend: 1
	}
}), Xo = $({
	module: "nume-inzel",
	level: "complete",
	inputs: {
		sources: [{
			id: "rivers",
			required: !0,
			fields: ["id"]
		}],
		manifest: ["rivers"]
	},
	outputs: {
		layers: ["nume-inzel"],
		legend: 0
	}
}), Zo = $({
	module: "ortofoto",
	level: "complete",
	inputs: {
		sources: [{
			id: "ortho",
			required: !0
		}, {
			id: "terrain",
			required: !0
		}],
		manifest: ["ortho"],
		fx: ["imagery"]
	},
	outputs: {
		layers: ["ortofoto"],
		legend: 1
	}
}), Qo = $({
	module: "ortofoto-lin",
	level: "complete",
	inputs: {
		sources: [{
			id: "ortho-mapn",
			required: !0
		}],
		manifest: ["ortho-mapn"]
	},
	outputs: {
		layers: ["ortofoto-lin"],
		legend: 1
	}
}), $o = $({
	module: "osm-verde",
	level: "complete",
	inputs: {
		sources: [{
			id: "green",
			required: !0,
			fields: ["uat"]
		}],
		manifest: ["green"]
	},
	outputs: {
		layers: ["osm-verde-fill", "osm-verde-contur"],
		legend: 1
	}
}), es = $({
	module: "osm-verde-ani",
	level: "complete",
	inputs: {
		sources: [{
			id: "green",
			required: !0
		}],
		manifest: ["green"]
	},
	outputs: {
		layers: [],
		legend: 1
	}
}), ts = $({
	module: "paine-ursus",
	level: "complete",
	inputs: {
		sources: [{
			id: "smells",
			required: !0,
			fields: ["family"]
		}],
		manifest: ["smells"]
	},
	outputs: {
		layers: ["paine-ursus-halo", "paine-ursus"],
		legend: 3
	}
}), ns = $({
	module: "partii",
	level: "complete",
	inputs: {
		sources: [{
			id: "ski",
			required: !0,
			fields: ["kind"]
		}],
		manifest: ["ski"]
	},
	outputs: {
		layers: [
			"partii-casing",
			"partii",
			"partii-instalatii"
		],
		legend: 2
	}
}), rs = $({
	module: "recensamant",
	level: "complete",
	inputs: {
		sources: [{
			id: "census-grid",
			required: !0,
			fields: ["census", "gap_pct"]
		}],
		manifest: ["census-grid"]
	},
	outputs: {
		layers: ["recensamant", "recensamant-contur"],
		legend: 3
	}
}), is = $({
	module: "relief",
	level: "complete",
	inputs: {
		sources: [{
			id: "terrain",
			required: !0
		}],
		manifest: ["terrain"],
		fx: ["hillshade", "relief"]
	},
	outputs: {
		layers: ["relief-umbra"],
		legend: 1
	}
}), as = $({
	module: "relief-real",
	level: "complete",
	inputs: {
		sources: [{
			id: "terrain",
			required: !0
		}],
		manifest: ["terrain"]
	},
	outputs: {
		layers: ["relief-umbra"],
		legend: 1
	}
}), os = $({
	module: "retea",
	level: "complete",
	inputs: {
		sources: [{
			id: "transit-schematic",
			required: !0,
			fields: [
				"color",
				"offset",
				"station"
			]
		}],
		manifest: ["transit-schematic"]
	},
	outputs: {
		layers: [
			"retea",
			"retea-statii",
			"retea-nume"
		],
		legend: 2
	}
}), ss = $({
	module: "sanatate",
	level: "complete",
	inputs: {
		sources: [{
			id: "services",
			required: !0,
			fields: [
				"cat",
				"kind",
				"name"
			]
		}],
		manifest: ["services"]
	},
	outputs: {
		layers: [
			"sanatate-zone",
			"sanatate",
			"sanatate-nume"
		],
		legend: 4
	}
}), cs = $({
	module: "satelit",
	level: "complete",
	inputs: {
		sources: [{
			id: "s2",
			required: !0
		}, {
			id: "terrain",
			required: !0
		}],
		manifest: ["s2"],
		fx: ["imagery"]
	},
	outputs: {
		layers: ["satelit"],
		legend: 1
	}
}), ls = $({
	module: "scoli",
	level: "complete",
	inputs: {
		sources: [{
			id: "services",
			required: !0,
			fields: [
				"cat",
				"kind",
				"name"
			]
		}],
		manifest: ["services"]
	},
	outputs: {
		layers: [
			"scoli-zone",
			"scoli",
			"scoli-nume"
		],
		legend: 3
	}
}), us = $({
	module: "sectiune-chei",
	level: "complete",
	inputs: {
		sources: [{
			id: "section-chei-line",
			required: !0,
			fields: ["kind", "label"]
		}],
		manifest: ["section-chei-line"]
	},
	outputs: {
		layers: [
			"sectiune-chei-halo",
			"sectiune-chei",
			"sectiune-chei-capete",
			"sectiune-chei-litere"
		],
		legend: 1
	}
}), ds = $({
	module: "semne-tur",
	level: "complete",
	inputs: {
		sources: [
			{
				id: "hiking",
				required: !0,
				fields: ["mark_color", "mark_shape"]
			},
			{
				id: "activities",
				required: !1,
				fields: ["kind"]
			},
			{
				id: "tour-sights",
				required: !1,
				fields: [
					"ele",
					"kind",
					"name"
				]
			},
			{
				id: "tour-zones-outline",
				required: !1
			}
		],
		manifest: ["hiking"]
	},
	outputs: {
		layers: [
			"semne-tur-start",
			"semne-tur-scut",
			"semne-tur-varf"
		],
		legend: 2
	}
}), fs = $({
	module: "servicii",
	level: "complete",
	inputs: {
		sources: [{
			id: "pois",
			required: !0,
			fields: [
				"culture",
				"education",
				"food",
				"group",
				"health",
				"market",
				"public",
				"shop",
				"sport"
			]
		}, {
			id: "knots",
			required: !1,
			fields: [
				"dominant",
				"lead",
				"n",
				"name",
				"stable"
			]
		}],
		manifest: ["pois"],
		fx: ["heat", "serviceRings"]
	},
	outputs: {
		layers: [
			"servicii-noduri",
			"servicii-noduri-linie",
			"servicii-noduri-nestabil",
			"servicii-cluster",
			"servicii-inel",
			"servicii",
			"servicii-noduri-nume"
		],
		legend: 10
	}
}), ps = $({
	module: "sesizari-zgomot",
	level: "complete",
	inputs: {
		sources: [{
			id: "noise-reports",
			required: !0,
			fields: ["n"]
		}],
		manifest: ["noise-reports"]
	},
	outputs: {
		layers: ["sesizari-zgomot"],
		legend: 1
	}
}), ms = $({
	module: "smod",
	level: "minimal",
	todo: "fields, manifest stats, fx, layers and legend not declared (not a launch module)",
	inputs: {
		sources: [{
			id: "smod",
			required: !0
		}],
		manifest: []
	},
	outputs: {
		layers: [],
		legend: 0
	}
}), hs = $({
	module: "spatii-verzi-uat",
	level: "complete",
	inputs: {
		sources: [{
			id: "green",
			required: !0
		}, {
			id: "green-boundaries",
			required: !0,
			fields: ["uat"]
		}],
		manifest: ["green"]
	},
	outputs: {
		layers: [
			"spatii-verzi-fill",
			"spatii-verzi-contur",
			"spatii-verzi-limita",
			"spatii-verzi-limita-margine",
			"spatii-verzi-limita-floresti"
		],
		legend: 3
	}
}), gs = $({
	module: "step-free-stations",
	level: "complete",
	inputs: {
		sources: [{
			id: "stations-ada",
			required: !0,
			fields: ["ada", "name"]
		}],
		manifest: ["stations-ada"]
	},
	outputs: {
		layers: ["step-free-stations", "step-free-stations-name"],
		legend: 3
	}
}), _s = $({
	module: "tabla-hex",
	level: "complete",
	inputs: {
		sources: [
			{
				id: "play",
				required: !0,
				fields: ["park_ok_pct", "pop"]
			},
			{
				id: "hex",
				required: !1
			},
			{
				id: "terrain",
				required: !1
			}
		],
		manifest: ["play"]
	},
	outputs: {
		layers: ["tabla-hex", "tabla-hex-fara-date"],
		legend: 7
	}
}), vs = $({
	module: "tabla-hex-stil",
	level: "complete",
	inputs: {
		sources: [
			{
				id: "play",
				required: !0
			},
			{
				id: "hex",
				required: !1
			},
			{
				id: "terrain",
				required: !1
			}
		],
		manifest: ["play"]
	},
	outputs: {
		layers: [],
		legend: 13
	}
}), ys = $({
	module: "transport",
	level: "complete",
	inputs: {
		sources: [{
			id: "transit",
			required: !0,
			fields: ["colour", "mode"]
		}],
		manifest: ["transit"]
	},
	outputs: {
		layers: [
			"transport-halo",
			"transport-casing",
			"transport",
			"transport-statii"
		],
		legend: 7
	}
}), bs = $({
	module: "trasee-tur",
	level: "complete",
	inputs: {
		sources: [{
			id: "hiking",
			required: !0,
			fields: [
				"main",
				"mark",
				"mark_shape"
			]
		}, {
			id: "tour-zones-outline",
			required: !1
		}],
		manifest: ["hiking"]
	},
	outputs: {
		layers: [
			"tur-halo",
			"tur-casing",
			"tur-galben-casing",
			"trasee-tur",
			"trasee-tur-secundar"
		],
		legend: 2
	}
}), xs = $({
	module: "vedere",
	level: "complete",
	inputs: {
		sources: [{
			id: "viewshed",
			required: !0
		}, {
			id: "terrain",
			required: !1
		}],
		manifest: ["viewshed"]
	},
	outputs: {
		layers: ["vedere", "vedere-contur"],
		legend: 3
	}
}), Ss = $({
	module: "viata-deschis",
	level: "complete",
	inputs: {
		sources: [{
			id: "species-hex-a",
			required: !0,
			fields: [
				"alien_n",
				"group",
				"n",
				"species"
			]
		}],
		manifest: ["species-hex-a"]
	},
	outputs: {
		layers: ["viata-deschis"],
		legend: 4
	}
}), Cs = $({
	module: "vreme",
	level: "complete",
	inputs: {
		sources: [{
			id: "weather",
			required: !0,
			fields: ["anomaly_c"]
		}, {
			id: "weather-warnings",
			required: !1,
			fields: ["level"]
		}],
		manifest: ["weather"]
	},
	outputs: {
		layers: [
			"vreme-warn",
			"vreme-warn-y",
			"vreme-warn-o",
			"vreme-warn-r",
			"vreme"
		],
		legend: 6
	}
}), ws = $({
	module: "zboruri",
	level: "complete",
	inputs: {
		sources: [{
			id: "flights",
			required: !0,
			fields: ["kind"]
		}],
		manifest: ["flights"]
	},
	outputs: {
		layers: ["zboruri"],
		legend: 3
	}
}), Ts = $({
	module: "zgomot",
	level: "complete",
	inputs: {
		sources: [{
			id: "noise",
			required: !0,
			fields: ["db"]
		}],
		manifest: ["noise"]
	},
	outputs: {
		layers: ["zgomot-halo", "zgomot"],
		legend: 7
	}
}), Es = $({
	module: "zgomot-acord",
	level: "complete",
	inputs: {
		sources: [{
			id: "noise-agree",
			required: !0,
			fields: ["cat"]
		}],
		manifest: ["noise-agree"]
	},
	outputs: {
		layers: [
			"zgomot-acord",
			"zgomot-acord-oficial",
			"zgomot-acord-noi"
		],
		legend: 4
	}
}), Ds = $({
	module: "zgomot-benzi",
	level: "complete",
	inputs: {
		sources: [{
			id: "noise-bands",
			required: !0,
			fields: ["db"]
		}],
		manifest: ["noise-bands"]
	},
	outputs: {
		layers: ["zgomot-benzi"],
		legend: 6
	}
}), Os = $({
	module: "zgomot-oficial",
	level: "complete",
	inputs: {
		sources: [{
			id: "noise-pa",
			required: !0,
			fields: ["db", "period"]
		}],
		manifest: ["noise-pa"]
	},
	outputs: {
		layers: ["zgomot-oficial"],
		legend: 7
	}
}), ks = $({
	module: "ziduri",
	level: "complete",
	inputs: {
		sources: [{
			id: "citywalls",
			required: !0,
			fields: ["kind", "name"]
		}],
		manifest: ["citywalls"]
	},
	outputs: {
		layers: [
			"ziduri",
			"ziduri-turnuri",
			"ziduri-nume"
		],
		legend: 2
	}
}), As = {
	id: "blueprint",
	extends: "noapte",
	mode: "dark",
	name: {
		ro: "Blueprint",
		en: "Blueprint"
	},
	group: "graphic",
	palette: {
		bg: "#123a6b",
		ink: "#eaf2ff",
		accent: "#ffffff",
		ramp: [
			"#1d4f8a",
			"#3b74b5",
			"#7aa6d8",
			"#eaf2ff"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#123a6b" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#0f3260" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#15406f" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#143d6e" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#8fb3e0" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#8fb3e0" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#e4ecf9" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#123a6b" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#f0f8ff",
					"text-halo-color": "#123a6b"
				}
			}
		]
	},
	street: {
		asphalt: "#123a6b",
		footway: "#123a6b",
		kerb: "#eaf2ff",
		marking: "#eaf2ff",
		grain: .2
	},
	lights: { floor: 0 },
	fx: {
		ink: {
			enabled: !0,
			paper: "#123a6b",
			lineColor: "#eaf2ff",
			tone: "hatch",
			toneScale: 5
		},
		edges: {
			color: "#eaf2ff",
			opacity: 1
		},
		extrusion: {
			mode: "mono",
			color: "#123a6b",
			unknownColor: "#102f58"
		}
	},
	effects: ["carriageways", "suburb-boxes"],
	sky: {
		night: {
			sky: "#0d2a4e",
			horizon: "#123a6b",
			fog: "#0f3260"
		},
		golden: {
			sky: "#0d2a4e",
			horizon: "#1d4f8a",
			fog: "#123a6b"
		},
		day: {
			sky: "#123a6b",
			horizon: "#1d4f8a",
			fog: "#143d6e"
		},
		"atmosphere-blend": .5
	}
}, js = {
	id: "cerneala",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Cerneala",
		en: "Ink"
	},
	group: "oras",
	palette: {
		bg: "#faf8f2",
		ink: "#111111",
		accent: "#111111",
		ramp: [
			"#faf8f2",
			"#d9d6cf",
			"#8c8a85",
			"#111111"
		]
	},
	ui: {
		"surface-map": "#faf8f2",
		"surface-base": "#faf8f2",
		"surface-panel": "rgba(250, 248, 242, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(17, 17, 17, 0.08)",
		"border-default": "#c9c6bf",
		"border-strong": "#111111",
		"text-primary": "#111111",
		"text-secondary": "#3a3a3a",
		"text-muted": "#555555",
		"accent-primary": "#111111",
		"accent-graphic": "#111111",
		"accent-secondary": "#3a3a3a",
		sun: "#111111",
		system: "#3a3a3a",
		life: "#3a3a3a",
		sea: "#3a3a3a",
		positive: "#2f5a3a",
		warning: "#5a4300",
		danger: "#8a1020",
		focus: "#111111",
		"glow-sun": "0 0 0 3px rgba(17, 17, 17, 0.14)",
		"glow-system": "0 0 0 3px rgba(17, 17, 17, 0.14)"
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#f4f2ec" }
			},
			{
				match: "^(landuse_residential|road_area_pier|landcover_ice_shelf|landcover_glacier)$",
				paint: { "fill-color": "#f4f2ec" }
			},
			{
				match: "^(landcover_wood|landcover_grass|park|landuse_park)$",
				paint: { "fill-color": "#f1efe6" }
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#ebe9e2",
					"fill-outline-color": "#0b0b0b"
				}
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#0b0b0b" }
			},
			{
				match: "^building",
				paint: {
					"fill-color": "#f4f2ec",
					"fill-outline-color": "#0b0b0b"
				}
			},
			{
				match: "^highway_(path|minor|major_subtle|motorway_subtle)$",
				paint: { "line-color": "#0b0b0b" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#0b0b0b" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#f4f2ec" }
			},
			{
				match: "^road_pier$",
				paint: { "line-color": "#0b0b0b" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi",
				paint: {
					"text-color": "#0b0b0b",
					"text-halo-color": "#f4f2ec"
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#d9d6cf",
			horizon: "#ebe9e2",
			fog: "#e4e1d9"
		},
		golden: {
			sky: "#efece4",
			horizon: "#faf8f2",
			fog: "#efece4"
		},
		day: {
			sky: "#f4f2eb",
			horizon: "#faf8f2",
			fog: "#f4f2eb"
		},
		"atmosphere-blend": .3
	},
	street: {
		asphalt: "#faf8f2",
		footway: "#faf8f2",
		kerb: "#111111",
		marking: "#111111",
		markingOpacity: .9,
		grain: 0,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	fx: {
		ink: { enabled: !0 },
		edges: {
			color: "#111111",
			opacity: 1
		},
		light: {
			dayIntensity: .05,
			dayGain: .05,
			nightIntensity: .05,
			nightColor: "#ffffff"
		},
		labels: {
			size: 10.5,
			letterSpacing: .14
		}
	},
	effects: ["carriageways", "suburb-boxes"]
}, Ms = {
	id: "civic",
	extends: null,
	mode: "light",
	name: {
		ro: "Civic",
		en: "Civic"
	},
	group: "oras",
	palette: {
		bg: "#f3f6f7",
		ink: "#06141b",
		accent: "#0b6f86",
		ramp: [
			"#e3eef2",
			"#8ec5d6",
			"#1f6fb3",
			"#0c2a3a"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .22 },
		overrides: [
			{
				match: "^(landcover_wood|landcover_grass|park|landuse_park)$",
				paint: { "fill-color": "#dde6d3" }
			},
			{
				match: "^(waterway_line_label|highway-name-path)$",
				paint: { "text-color": "#6b6b6b" }
			},
			{
				match: "^(waterway_line_label|water_name_point_label|water_name_line_label)$",
				paint: { "text-halo-color": "rgba(255,255,255,0.8)" }
			}
		]
	},
	sky: {
		night: {
			sky: "#12222c",
			horizon: "#2b4a5a",
			fog: "#223440"
		},
		golden: {
			sky: "#7fa3b8",
			horizon: "#f0c070",
			fog: "#cfc4b3"
		},
		day: {
			sky: "#dbe9f0",
			horizon: "#f6f8f9",
			fog: "#e4eaec"
		},
		"atmosphere-blend": .6
	},
	street: {
		asphalt: "#7a7d80",
		footway: "#d3cfc5",
		kerb: "#e9e5da",
		marking: "#f6f4ec",
		markingOpacity: .85,
		grain: .35,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {},
	effects: [
		"carriageways",
		"traffic",
		"suburb-boxes"
	],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(247, 250, 251, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(10, 138, 168, 0.10)",
		"border-default": "#cfdce1",
		"border-strong": "#8fa6ae",
		"text-primary": "#06141b",
		"text-secondary": "#3f5661",
		"text-muted": "#55707b",
		"accent-primary": "#0b6f86",
		"accent-graphic": "#0a8aa8",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#4e6412",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#0a8aa8",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)"
	}
}, Ns = {
	id: "civic-ani-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Civic (anii clădirilor) (original)",
		en: "Civic (building years) (original)"
	},
	group: "oras",
	palette: {
		bg: "#f3f6f7",
		ink: "#06141b",
		accent: "#0b6f86",
		ramp: [
			"#141b3c",
			"#2f3f86",
			"#1b6e74",
			"#c27a12"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .22 },
		overrides: [{
			match: "^(landcover_wood|landcover_grass|park|landuse_park)$",
			paint: { "fill-color": "#dde6d3" }
		}, {
			match: "^(waterway_line_label|highway-name-path)$",
			paint: { "text-color": "#6b6b6b" }
		}]
	},
	sky: {
		night: {
			sky: "#12222c",
			horizon: "#2b4a5a",
			fog: "#223440"
		},
		golden: {
			sky: "#7fa3b8",
			horizon: "#f0c070",
			fog: "#cfc4b3"
		},
		day: {
			sky: "#dbe9f0",
			horizon: "#f6f8f9",
			fog: "#e4eaec"
		},
		"atmosphere-blend": .6
	},
	street: {
		asphalt: "#7a7d80",
		footway: "#d3cfc5",
		kerb: "#e9e5da",
		marking: "#f6f4ec",
		markingOpacity: .85,
		grain: .35,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {},
	effects: [
		"carriageways",
		"traffic",
		"suburb-boxes"
	],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(247, 250, 251, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(10, 138, 168, 0.10)",
		"border-default": "#cfdce1",
		"border-strong": "#8fa6ae",
		"text-primary": "#06141b",
		"text-secondary": "#3f5661",
		"text-muted": "#55707b",
		"accent-primary": "#0b6f86",
		"accent-graphic": "#0a8aa8",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#4e6412",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#0a8aa8",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)"
	},
	hidden: !0
}, Ps = {
	id: "civic-gust",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Civic, hartie si condimente",
		en: "Civic, paper and spices"
	},
	description: {
		ro: "Ziua 23: hartia calda a presetului civic-warm, apa si parcurile neutre, cladirile o singura culoare neutra, lumina alba joasa fara glow; accentul unic al hartii si al graficelor = clasa cea mai inchisa a rampei (app/src/core/taste-palette.ts).",
		en: "The warm paper of the civic-warm preset, water and parks neutral, the buildings one neutral color, a low white light with no glow; the one accent of the map and the charts = the ramp's darkest class (app/src/core/taste-palette.ts)."
	},
	group: "oras",
	palette: {
		bg: "#F7F3EC",
		ink: "#2B3A42",
		accent: "#6E1E3F",
		ramp: [
			"#E9C784",
			"#D98A3D",
			"#B4432F",
			"#6E1E3F"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#F7F3EC" }
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#E2E7E8",
					"fill-outline-color": "#A9B8BC"
				}
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#ECE9DC" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#f2ece2" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#E4DED3",
					"fill-outline-color": "#D9CDB6"
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#FBF6EA" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#FBF6EA" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#FBF6EA" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#D9CDB6" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#6B635A",
					"text-halo-color": "#F7F3EC"
				}
			},
			{
				match: "^place_|^label_",
				paint: {},
				layout: {
					"text-font": ["Cormorant SC SemiBold"],
					"text-letter-spacing": .12
				}
			},
			{
				match: "water.*name|waterway",
				paint: { "text-color": "#5B7F8C" },
				layout: { "text-font": ["Cormorant SemiBold Italic"] }
			},
			{
				match: "^highway[-_]name",
				paint: {},
				layout: { "text-font": ["Inter Light"] }
			},
			{
				match: "shield",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			}
		]
	},
	sky: {
		day: {
			sky: "#F1ECE2",
			horizon: "#F7F3EC",
			fog: "#F7F3EC"
		},
		golden: {
			sky: "#F1ECE2",
			horizon: "#F7F3EC",
			fog: "#F7F3EC"
		}
	},
	ui: {
		"surface-map": "#F7F3EC",
		"surface-base": "#FBF6EA",
		"surface-panel": "rgba(251, 246, 234, 0.97)",
		"surface-raised": "#FBF6EA",
		"surface-selected": "rgba(110, 30, 63, 0.10)",
		"border-default": "#D9CDB6",
		"border-strong": "#2B3A42",
		"text-primary": "#2B3A42",
		"text-secondary": "#2B3A42",
		"text-muted": "#6B635A",
		"accent-primary": "#6E1E3F",
		"accent-graphic": "#6E1E3F",
		"accent-secondary": "#6E1E3F",
		sun: "#b7791f",
		system: "#6E1E3F",
		life: "#4e6412",
		sea: "#5B7F8C",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#6E1E3F",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(110, 30, 63, 0.18)"
	},
	fx: {
		labels: {
			boxes: !1,
			color: "#6B635A"
		},
		light: {
			neutral: !0,
			dayIntensity: .35,
			dayGain: 0,
			nightIntensity: .35,
			rakingBoost: 0,
			exposure: 1,
			minAltitude: 50
		},
		extrusion: {
			mode: "mono",
			opacity: 1,
			verticalGradient: !0,
			color: "#E4DED3",
			unknownColor: "#E4DED3"
		}
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "Inter, system-ui, sans-serif",
		labels: ["Cormorant SC SemiBold"]
	}
}, Fs = {
	id: "civic-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Civic (original)",
		en: "Civic (original)"
	},
	group: "oras",
	palette: {
		bg: "#f3f6f7",
		ink: "#06141b",
		accent: "#0b6f86",
		ramp: [
			"#e3eef2",
			"#8ec5d6",
			"#1f6fb3",
			"#0c2a3a"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .22 },
		overrides: [{
			match: "^(landcover_wood|landcover_grass|park|landuse_park)$",
			paint: { "fill-color": "#dde6d3" }
		}, {
			match: "^(waterway_line_label|highway-name-path)$",
			paint: { "text-color": "#6b6b6b" }
		}]
	},
	sky: {
		night: {
			sky: "#12222c",
			horizon: "#2b4a5a",
			fog: "#223440"
		},
		golden: {
			sky: "#7fa3b8",
			horizon: "#f0c070",
			fog: "#cfc4b3"
		},
		day: {
			sky: "#dbe9f0",
			horizon: "#f6f8f9",
			fog: "#e4eaec"
		},
		"atmosphere-blend": .6
	},
	street: {
		asphalt: "#7a7d80",
		footway: "#d3cfc5",
		kerb: "#e9e5da",
		marking: "#f6f4ec",
		markingOpacity: .85,
		grain: .35,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {},
	effects: [
		"carriageways",
		"traffic",
		"suburb-boxes"
	],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(247, 250, 251, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(10, 138, 168, 0.10)",
		"border-default": "#cfdce1",
		"border-strong": "#8fa6ae",
		"text-primary": "#06141b",
		"text-secondary": "#3f5661",
		"text-muted": "#55707b",
		"accent-primary": "#0b6f86",
		"accent-graphic": "#0a8aa8",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#4e6412",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#0a8aa8",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)"
	},
	hidden: !0
}, Is = {
	id: "civic-verde-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Civic, verde de parc (original)",
		en: "Civic, park green (original)"
	},
	group: "oras",
	palette: {
		bg: "#f3f6f7",
		ink: "#06141b",
		accent: "#3E9B3A",
		ramp: [
			"#EAF6DF",
			"#B8E0A0",
			"#7CC06A",
			"#3E9B3A"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .22 },
		overrides: [{
			match: "^(landcover_wood|landcover_grass|park|landuse_park)$",
			paint: { "fill-color": "#eef2ea" }
		}, {
			match: "^(waterway_line_label|highway-name-path)$",
			paint: { "text-color": "#6b6b6b" }
		}]
	},
	sky: {
		night: {
			sky: "#12222c",
			horizon: "#2b4a5a",
			fog: "#223440"
		},
		golden: {
			sky: "#7fa3b8",
			horizon: "#f0c070",
			fog: "#cfc4b3"
		},
		day: {
			sky: "#dbe9f0",
			horizon: "#f6f8f9",
			fog: "#e4eaec"
		},
		"atmosphere-blend": .6
	},
	street: {
		asphalt: "#7a7d80",
		footway: "#d3cfc5",
		kerb: "#e9e5da",
		marking: "#f6f4ec",
		markingOpacity: .85,
		grain: .35,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {},
	effects: [
		"carriageways",
		"traffic",
		"suburb-boxes"
	],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(247, 250, 251, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(10, 138, 168, 0.10)",
		"border-default": "#cfdce1",
		"border-strong": "#8fa6ae",
		"text-primary": "#06141b",
		"text-secondary": "#3f5661",
		"text-muted": "#55707b",
		"accent-primary": "#2c7a29",
		"accent-graphic": "#3E9B3A",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#4e6412",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#2c7a29",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)",
		"accent-warm": "#9a3412",
		"accent-warm-tint": "#e8dfdc"
	},
	hidden: !0
}, Ls = {
	id: "crosshatch",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Crosshatch",
		en: "Crosshatch"
	},
	group: "graphic",
	palette: {
		bg: "#fbf9f4",
		ink: "#2a2420",
		accent: "#2a2420",
		ramp: [
			"#efe9dc",
			"#c8bfae",
			"#7d7368",
			"#2a2420"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .18 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#fbf9f4" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#e9e3d6" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#f3efe4" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#f8f5ee" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#241e1a" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#241e1a" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#241e1a" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#fbf9f4" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#241e1a",
					"text-halo-color": "#fbf9f4"
				}
			}
		]
	},
	street: {
		asphalt: "#fbf9f4",
		footway: "#fbf9f4",
		kerb: "#2a2420",
		marking: "#2a2420",
		grain: .1
	},
	lights: { floor: 0 },
	fx: {
		ink: {
			enabled: !0,
			paper: "#fbf9f4",
			lineColor: "#2a2420",
			tone: "cross",
			toneScale: 5,
			lineWidth: 1.4
		},
		edges: {
			color: "#2a2420",
			opacity: 1
		},
		extrusion: {
			mode: "mono",
			color: "#fbf9f4",
			unknownColor: "#efe9dc"
		}
	},
	effects: ["carriageways", "suburb-boxes"]
}, Rs = {
	id: "cybercity-posted",
	extends: null,
	mode: "dark",
	name: {
		ro: "Cybercity (original)",
		en: "Cybercity (original)"
	},
	group: "graphic",
	palette: {
		bg: "#1a2230",
		ink: "#9ff7ff",
		accent: "#00e5ff",
		ramp: [
			"#003a44",
			"#00798a",
			"#00c6e0",
			"#9ff7ff"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#1a2230" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#001c26" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#001114" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#020a0c" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#061216" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#08171c" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#0a1d24" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#02090c" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#9ff7ff",
					"text-halo-color": "#1a2230"
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#02040a",
			horizon: "#07101a",
			fog: "#03060c"
		},
		golden: {
			sky: "#02040a",
			horizon: "#0a1420",
			fog: "#03060c"
		},
		day: {
			sky: "#03070e",
			horizon: "#0c1824",
			fog: "#050a12"
		},
		"atmosphere-blend": .9
	},
	street: {
		asphalt: "#1a2230",
		footway: "#1a2230",
		kerb: "#00e5ff",
		marking: "#00e5ff",
		markingOpacity: .8,
		grain: 0,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 1 },
	layers: {},
	effects: ["carriageways", "suburb-boxes"],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] },
		highContrastVariant: "civic"
	},
	ui: {
		"surface-map": "#040e14",
		"surface-base": "#040e14",
		"surface-panel": "rgba(4, 14, 20, 0.82)",
		"surface-raised": "#0a1c26",
		"surface-selected": "rgba(67, 217, 205, 0.10)",
		"border-default": "#15323d",
		"border-strong": "#1f5a66",
		"text-primary": "#d2ffff",
		"text-secondary": "#9fd3d6",
		"text-muted": "#6f9ea3",
		"accent-primary": "#43d9cd",
		"accent-graphic": "#43d9cd",
		"accent-secondary": "#8fb8e0",
		sun: "#ff952f",
		system: "#c8d4e6",
		life: "#d2fa23",
		sea: "#39a9ff",
		positive: "#8bd89b",
		warning: "#ffaa00",
		danger: "#ff6a00",
		focus: "#ff952f",
		"glow-sun": "0 0 15px rgba(255, 209, 102, 0.4)",
		"glow-system": "0 0 15px rgba(67, 217, 205, 0.4)",
		"clip-accent": "#00f6ff"
	},
	fx: {
		bloom: {
			enabled: !0,
			strength: .8,
			radius: .5,
			threshold: .35
		},
		edges: {
			enabled: !0,
			color: "#00e5ff",
			opacity: .85
		},
		extrusion: {
			opacity: 1,
			verticalGradient: !1,
			mode: "mono",
			color: "#050a0c",
			unknownColor: "#03070a"
		},
		windowLights: "off",
		traffic: "off",
		roadLamps: "off",
		streetLamps: { enabled: !1 },
		cars: { enabled: !1 },
		cyberCity: {
			enabled: !0,
			mode: "auto"
		}
	},
	about: "The windows stay off unless a step turns them on.",
	hidden: !0
}, zs = {
	id: "editorial",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Editorial",
		en: "Editorial"
	},
	group: "propuse",
	palette: {
		bg: "#f5f3ee",
		ink: "#0d1624",
		accent: "#b04a32",
		ramp: [
			"#fdf3e7",
			"#f6d36b",
			"#e8743b",
			"#7a1010"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .18 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#f5f3ee" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#cfe3f0" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#e6e9da" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#f1eee7" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#ffffff" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#ffffff" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#e8dfcf" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#e6dccb" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#4c535e",
					"text-halo-color": "#f5f3ee"
				}
			}
		]
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(248, 241, 233, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(10, 138, 168, 0.10)",
		"border-default": "#e6dccb",
		"border-strong": "#8fa6ae",
		"text-primary": "#3b2a1e",
		"text-secondary": "#5c4a3c",
		"text-muted": "#5f636a",
		"accent-primary": "#b04a32",
		"accent-graphic": "#b04a32",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#374900",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#0a8aa8",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)"
	},
	sky: {
		night: {
			sky: "#1b2430",
			horizon: "#3a4656",
			fog: "#2a3440"
		},
		golden: {
			sky: "#d8d0c4",
			horizon: "#f3e3c8",
			fog: "#efe7da"
		},
		day: {
			sky: "#efece6",
			horizon: "#fbfaf7",
			fog: "#f5f3ee"
		},
		"atmosphere-blend": .2
	},
	street: {
		asphalt: "#ffffff",
		footway: "#f1eee7",
		kerb: "#e6dccb",
		marking: "#c9b89f",
		grain: .15
	},
	fx: {
		hillshade: { exaggeration: .6 },
		terrain: { exaggeration: 1.6 },
		edges: { opacity: 0 },
		extrusion: {
			opacity: 1,
			mode: "mono",
			color: "#fdf0f2",
			unknownColor: "#f0e2d8"
		}
	},
	effects: ["carriageways", "suburb-boxes"]
}, Bs = {
	id: "foaie",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Foaia veche",
		en: "The old sheet"
	},
	group: "propuse",
	palette: {
		bg: "#cbc8bd",
		ink: "#4a4740",
		accent: "#a8471f",
		ramp: [
			"#cbc8bd",
			"#9b988f",
			"#78756c",
			"#a8471f"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#c2bfb5" }
			},
			{
				match: "^park$",
				paint: { "fill-color": "#b7b4aa" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#a4a197" }
			},
			{
				match: "^landcover_ice_shelf$",
				paint: { "fill-color": "#c7c4ba" }
			},
			{
				match: "^landcover_glacier$",
				paint: { "fill-color": "#c7c4ba" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#bcb9af" }
			},
			{
				match: "^landcover_wood$",
				paint: { "fill-color": "#b7b4aa" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#a5a298" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#bcb9ae",
					"fill-outline-color": "#b2afa4"
				}
			},
			{
				match: "^tunnel_motorway_casing$",
				paint: { "line-color": "#aeaba0" }
			},
			{
				match: "^tunnel_motorway_inner$",
				paint: { "line-color": "#bcb9af" }
			},
			{
				match: "^aeroway\\-taxiway$",
				paint: { "line-color": "#b6b3a8" }
			},
			{
				match: "^aeroway\\-runway\\-casing$",
				paint: { "line-color": "#b6b3a8" }
			},
			{
				match: "^aeroway\\-area$",
				paint: { "fill-color": "rgba(203,200,189,1.0)" }
			},
			{
				match: "^aeroway\\-runway$",
				paint: { "line-color": "rgba(203,200,189,1.0)" }
			},
			{
				match: "^road_area_pier$",
				paint: { "fill-color": "#c2bfb5" }
			},
			{
				match: "^road_pier$",
				paint: { "line-color": "#c2bfb5" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#bcb9af" }
			},
			{
				match: "^highway_minor$",
				paint: { "line-color": "#b6b3a8" }
			},
			{
				match: "^highway_major_casing$",
				paint: { "line-color": "#aeaba0" }
			},
			{
				match: "^highway_major_inner$",
				paint: { "line-color": "#c5c2b7" }
			},
			{
				match: "^highway_major_subtle$",
				paint: { "line-color": "rgba(176,173,163,0.69)" }
			},
			{
				match: "^highway_motorway_casing$",
				paint: { "line-color": "#aeaba0" }
			},
			{
				match: "^highway_motorway_inner$",
				paint: { "line-color": [
					"interpolate",
					["linear"],
					["zoom"],
					5.8,
					"rgba(176,173,163,0.53)",
					6,
					"#cbc8bd"
				] }
			},
			{
				match: "^highway_motorway_subtle$",
				paint: { "line-color": "rgba(176,173,163,0.53)" }
			},
			{
				match: "^railway_transit$",
				paint: { "line-color": "#b3b0a6" }
			},
			{
				match: "^railway_transit_dashline$",
				paint: { "line-color": "#c7c4ba" }
			},
			{
				match: "^railway_service$",
				paint: { "line-color": "#b3b0a6" }
			},
			{
				match: "^railway_service_dashline$",
				paint: { "line-color": "#c7c4ba" }
			},
			{
				match: "^railway$",
				paint: { "line-color": "#b3b0a6" }
			},
			{
				match: "^railway_dashline$",
				paint: { "line-color": "#c7c4ba" }
			},
			{
				match: "^highway_motorway_bridge_casing$",
				paint: { "line-color": "#aeaba0" }
			},
			{
				match: "^highway_motorway_bridge_inner$",
				paint: { "line-color": [
					"interpolate",
					["linear"],
					["zoom"],
					5.8,
					"rgba(176,173,163,0.53)",
					6,
					"#cbc8bd"
				] }
			},
			{
				match: "^boundary_3$",
				paint: { "line-color": "#959289" }
			},
			{
				match: "^boundary_2$",
				paint: { "line-color": "#959289" }
			},
			{
				match: "^boundary_disputed$",
				paint: { "line-color": "#959289" }
			},
			{
				match: "^waterway_line_label$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^water_name_point_label$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^water_name_line_label$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^highway\\-name\\-path$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^highway\\-name\\-minor$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^highway\\-name\\-major$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^highway\\-shield\\-non\\-us$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^highway\\-shield\\-us\\-interstate$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^road_shield_us$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^airport$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^label_other$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^label_village$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^label_town$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^label_state$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^label_city$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^label_city_capital$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^label_country_3$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^label_country_2$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			},
			{
				match: "^label_country_1$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7"
				}
			}
		]
	},
	fx: {
		extrusion: {
			mode: "mono",
			color: "#bbb8ad",
			unknownColor: "#b0ada2",
			verticalGradient: !0,
			opacity: .9
		},
		edges: {
			color: "#4a4740",
			opacity: .35
		},
		light: {
			dayIntensity: .15,
			dayGain: .1,
			minAltitude: 45,
			neutral: !0
		},
		hillshade: { opacity: .3 }
	},
	fonts: {
		ui: "'EB Garamond', Georgia, serif",
		display: "'EB Garamond', Georgia, serif"
	},
	sky: {
		night: {
			sky: "#12222c",
			horizon: "#2b4a5a",
			fog: "#223440"
		},
		golden: {
			sky: "#cbc8bd",
			horizon: "#d6d2c6",
			fog: "#cbc8bd"
		},
		day: {
			sky: "#cbc8bd",
			horizon: "#d6d2c6",
			fog: "#cbc8bd"
		},
		"atmosphere-blend": .6
	}
}, Vs = {
	id: "foaie-topo",
	extends: "teren-trasee",
	mode: "light",
	name: {
		ro: "Foaia topografică",
		en: "Topographic sheet"
	},
	group: "propuse",
	palette: {
		bg: "#f4efe4",
		ink: "#4a3f35",
		accent: "#8a5a3c",
		ramp: [
			"#f4efe4",
			"#e9e2d2",
			"#dfe6d2",
			"#8a5a3c"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .08 },
		overrides: [
			{
				match: "_label|^label_|^place_|^poi|_name|^highway|^road_shield|^airport|^water_name|^waterway",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway-shield|^road_shield|^highway-name",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_other$|^water_name|^waterway_line_label|^poi|^highway-name|^highway-shield|^road_shield|^airport$|^label_state$|^label_country",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^background$",
				paint: { "background-color": "#f4efe4" }
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#c9d6dc",
					"fill-outline-color": "#9fb3be"
				}
			},
			{
				match: "^waterway",
				paint: { "line-color": "#8fa8b6" }
			},
			{
				match: "^(landcover_wood)$",
				paint: {
					"fill-color": "#dfe6d2",
					"fill-opacity": .85
				}
			},
			{
				match: "^(landuse_park|landcover_grass|park)$",
				paint: { "fill-color": "#ece9da" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#ebe4d5" }
			},
			{
				match: "^building",
				paint: {
					"fill-color": "#4a3f35",
					"fill-opacity": .55
				}
			},
			{
				match: "^(highway|tunnel|bridge).*_casing$",
				paint: { "line-color": "#d6c9b3" }
			},
			{
				match: "^(highway|tunnel|bridge).*_(inner|subtle)$",
				paint: { "line-color": "#fbf7ee" }
			},
			{
				match: "^highway_(minor|path)$",
				paint: { "line-color": "#e3d9c6" }
			},
			{
				match: "^boundary",
				paint: { "line-color": "#b8a68f" }
			},
			{
				match: "_label|^label_|^place_|_name",
				paint: {
					"text-color": "#6b6258",
					"text-halo-color": "#f4efe4",
					"text-halo-width": 2,
					"text-halo-blur": .5
				}
			},
			{
				match: "^(highway_motorway_casing|highway_major_casing|tunnel_motorway_casing|highway_motorway_bridge_casing|highway_path|road_pier)$",
				paint: { "line-opacity": 0 }
			},
			{
				match: "^(highway_motorway_inner|highway_motorway_subtle|tunnel_motorway_inner|highway_motorway_bridge_inner)$",
				paint: {
					"line-color": "#8a8178",
					"line-opacity": .6,
					"line-width": 1.2
				}
			},
			{
				match: "^(highway_major_inner|highway_major_subtle)$",
				paint: {
					"line-color": "#8a8178",
					"line-opacity": .6,
					"line-width": 1
				}
			},
			{
				match: "^highway_minor$",
				paint: {
					"line-color": "#8a8178",
					"line-opacity": .45,
					"line-width": .8
				}
			},
			{
				match: "^railway",
				paint: { "line-opacity": 0 }
			}
		]
	},
	fx: {
		labels: {
			boxes: !1,
			names: !1,
			color: "#6b6258"
		},
		contourLines: {
			enabled: !1,
			labels: !1,
			opacity: .6,
			color: "#9a6b3e",
			interval: 10,
			fadeIn: [10.5, 12]
		},
		hillshade: {
			shadow: "#d9d0c2",
			highlight: "#fffdf8",
			accent: "#e6dccb",
			exaggeration: .06,
			module: .06
		},
		reliefLight: {
			texture: .35,
			sky: .25,
			hillshade: .1,
			shadow: .35,
			light: .15
		},
		fieldMosaic: { enabled: !1 },
		cones: { enabled: !1 },
		clouds: { mode: "off" },
		fog: {
			groundBlend: 1,
			horizonBlend: .35,
			skyHorizonBlend: .6
		},
		extrusion: {
			mode: "mono",
			color: "#bdb4a7",
			unknownColor: "#bdb4a7",
			verticalGradient: !0,
			opacity: .92,
			contactShadow: .18
		}
	}
}, Hs = {
	id: "glob-iarna",
	extends: "realism-today",
	mode: "light",
	name: {
		ro: "Globul de iarnă",
		en: "Winter globe"
	},
	group: "propuse",
	about: "No sun shadows. Only the place names stay, discreet.",
	fx: {
		realFacade: { enabled: !1 },
		fogHeight: {
			enabled: !1,
			base: -1,
			thickness: 220,
			density: 9e-4,
			falloff: 3.2,
			slices: 8,
			color: "#f4e4c4",
			aerial: !0,
			sunGlow: .35,
			sunGlowColor: "#fff1cc",
			sunGlowPower: 5,
			clearNear: 700
		},
		godRays: {
			enabled: !1,
			intensity: .35,
			threshold: .6,
			radius: .45,
			color: "#fff0cc",
			core: .02,
			halo: .2
		},
		lensFlare: { enabled: !1 },
		clouds: {
			mode: "sprite",
			style: "puffs",
			source: "auto",
			sky: "scattered",
			coverage: 0,
			altitude: 1600,
			rim: 1,
			shadows: .35
		},
		sunShadows: {
			enabled: !1,
			softness: 1.2,
			heightField: !0,
			opacity: .36,
			color: "#4a4a7c",
			maxLength: 600,
			trees: !0,
			dapple: .4,
			minAltitude: .5,
			treeColor: "#3f6a86",
			unknownHeights: !0
		},
		grade: {
			tone: "",
			toneExposure: 1,
			toneMix: 0,
			suppressGreen: 0,
			lut: "",
			vignette: .06
		},
		cityTrees: { enabled: !1 },
		light: {
			hemiSky: "#e6f4fa",
			hemiGround: "#d9e4e8",
			hemiIntensity: .62,
			rakingBoost: 0,
			sunColor: "#ffffff",
			dayIntensity: .12,
			dayGain: .05
		},
		detail: "schematic",
		extrusion: {
			mode: "mono",
			color: "#e3d9c9",
			unknownColor: "#e3d9c9",
			shader: !0,
			opacity: 1,
			verticalGradient: !1,
			contactShadow: .15,
			contactWidth: 4
		},
		realismLight: {
			enabled: !0,
			exposure: .62,
			anchors: [
				-30,
				-18,
				4,
				20
			]
		},
		groundTones: {
			about: "on only for the two fills the seasons paint (map/season-paint.ts), positron having no city grass; the tones here are the winter's, the step's season paints over them.",
			enabled: !0,
			ground: "#f4fbfc",
			grass: "#e6f3f6",
			wood: "#c4dbdf",
			farmland: "#e6f3f6",
			wetland: "#e6f3f6",
			sand: "#f4fbfc",
			rock: "#f4fbfc",
			built: "#f4fbfc",
			industrial: "#eef2f4",
			green: "#e6f3f6",
			park: "#e6f3f6",
			shadow: "",
			highlight: "",
			accent: "",
			opacity: 1
		},
		roofs: { enabled: !1 },
		waterMirror: { enabled: !1 },
		kerbs: { enabled: !1 },
		streetSurface: { enabled: !1 },
		transit: { enabled: !1 },
		cars: { enabled: !1 },
		bridges: { enabled: !1 },
		grass: { enabled: !1 },
		farFocus: { enabled: !1 },
		bounce: { enabled: !1 },
		rooms: { enabled: !1 },
		lightsOn: { enabled: !1 },
		lightMap: { enabled: !1 },
		maquettes: { enabled: !1 },
		contactShadow: { enabled: !1 },
		aerial: { enabled: !1 },
		edges: { enabled: !1 },
		generalize: {
			detailMinZoom: 0,
			buildingColor: {
				light: "#e3d9c9",
				dark: "#e3d9c9"
			}
		},
		stateKeys: [
			"glassDome",
			"clouds",
			"snow",
			"leaves",
			"frameNote",
			"weatherDance",
			"seasonTrees",
			"petals",
			"fogHeight",
			"discRain",
			"godRays",
			"seasonWind",
			"windFlow",
			"maquettes"
		]
	},
	palette: {
		bg: "#f4fbfc",
		ink: "#3b4751",
		accent: "#4d7aae",
		ramp: [
			"#e7f9f9",
			"#9fcfdc",
			"#5f8fb0",
			"#2f4f78"
		]
	},
	seasons: {
		about: "the base colors inside the disc per season, eased on the clip's clock by the step's fx.weatherDance.season (core/season-paint.ts, map/season-paint.ts). Illustrative seasons, not the weather of real days.",
		winter: {
			ground: "#f4fbfc",
			grass: "#e6f3f6",
			wood: "#c4dbdf",
			lake: "#eef6f8",
			river: "#b9dce8",
			path: "#ffffff",
			minor: "#eef2f4",
			major: "#dfe5e9",
			casing: "#c3cbd0",
			building: "#e3d9c9",
			extrusion: "#e3d9c9"
		},
		spring: {
			ground: "#eef1e4",
			grass: "#b6d985",
			wood: "#8cbd68",
			lake: "#86cbc4",
			river: "#79c0b9",
			path: "#f2ecdc",
			minor: "#9a9894",
			major: "#8e8c88",
			casing: "#76736f",
			building: "#e3d9c9",
			extrusion: "#e3d9c9"
		},
		summer: {
			ground: "#e7eadb",
			grass: "#6e9a48",
			wood: "#4a7737",
			lake: "#3d84c6",
			river: "#3a7cbd",
			path: "#ebe2ca",
			minor: "#97958f",
			major: "#8b8985",
			casing: "#74716c",
			building: "#e3d9c9",
			extrusion: "#e3d9c9"
		},
		autumn: {
			ground: "#ede7d7",
			grass: "#9d9a66",
			wood: "#a6763e",
			lake: "#8c9fa6",
			river: "#84979f",
			path: "#e5d8be",
			minor: "#96938e",
			major: "#8a8783",
			casing: "#73706b",
			building: "#e3d9c9",
			extrusion: "#e3d9c9"
		}
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#f4fbfc" }
			},
			{
				match: "^(landcover_grass|landcover_wood|landuse_park|park|landcover)",
				paint: {
					"fill-color": "#d9f0f2",
					"fill-opacity": 1
				}
			},
			{
				match: "^landcover_wood",
				paint: {
					"fill-color": "#a5c7c7",
					"fill-opacity": 1
				}
			},
			{
				match: "^background$",
				paint: { "background-color": "#f4fbfc" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#aedeee" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#97cfde" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#dddddd",
					"fill-outline-color": "#cfcfcf"
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#ffffff" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#f2f2f2" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#ffffff" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#c3c3c3" }
			},
			{
				match: "^railway",
				paint: { "line-color": "#bbbbbb" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#3b4751",
					"text-halo-color": "#f2ffff"
				}
			},
			{
				match: "_label|^label_|^highway-name|^highway_name|^airport|^poi|_name|shield|^housenumber|^water_name|^aeroway|^railway|^boundary|^landcover_(ice|glacier)|^tunnel_|^road_(area_)?pier",
				paint: {},
				layout: { visibility: "none" }
			}
		]
	},
	sky: {
		day: {
			sky: "#add8e6",
			horizon: "#d8f2ff",
			fog: "#ffffff"
		},
		golden: {
			sky: "#add8e6",
			horizon: "#d8f2ff",
			fog: "#ffffff"
		},
		night: {
			sky: "#0a1420",
			horizon: "#2a3a4c",
			fog: "#1a2430"
		},
		"atmosphere-blend": 0
	},
	effects: []
}, Us = {
	id: "gotham",
	extends: "noapte",
	mode: "dark",
	name: {
		ro: "Gotham",
		en: "Gotham"
	},
	group: "graphic",
	palette: {
		bg: "#0e1116",
		ink: "#d8dde6",
		accent: "#f2c14e",
		ramp: [
			"#1d232c",
			"#3a4452",
			"#6b7686",
			"#d8dde6"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#0e1116" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#090c10" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#121a18" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#13171d" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#262c35" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#262c35" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#3a424e" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#0e1116" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#9aa3b0",
					"text-halo-color": "#0e1116"
				}
			}
		]
	},
	street: {
		asphalt: "#1a1f26",
		footway: "#262c35",
		kerb: "#3a424e",
		marking: "#8d94a0",
		grain: .25
	},
	lights: { floor: 1 },
	fx: {
		light: {
			nightIntensity: .55,
			nightColor: "#6b7cff"
		},
		edges: {
			color: "#55606e",
			opacity: .6
		},
		windows: {
			coolShare: .1,
			glow: .7
		},
		extrusion: {
			mode: "mono",
			color: "#1d232c",
			unknownColor: "#171c23"
		}
	},
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes",
		"windows",
		"traffic",
		"lamps"
	],
	sky: {
		night: {
			sky: "#0a0d12",
			horizon: "#1a2230",
			fog: "#0e1116"
		},
		golden: {
			sky: "#141a24",
			horizon: "#3a3040",
			fog: "#1a1e26"
		},
		day: {
			sky: "#1c2430",
			horizon: "#2e3a4a",
			fog: "#202830"
		},
		"atmosphere-blend": .8
	}
}, Ws = {
	id: "gotham-cer",
	extends: "gotham",
	mode: "dark",
	name: {
		ro: "Windy sky: un ton plat (ziua 25)",
		en: "Windy sky: one flat tone"
	},
	group: "graphic",
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^(?!fx:)",
				paint: {},
				layout: { visibility: "none" }
			},
			{
				match: "^background$",
				paint: { "background-color": "#1b1b1f" },
				layout: { visibility: "visible" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge|trunk)_inner$",
				paint: {
					"line-color": "#ffffff",
					"line-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						8,
						0,
						10,
						.18
					],
					"line-width": .6
				},
				layout: { visibility: "visible" }
			}
		]
	},
	effects: [],
	fx: {
		light: { nightIntensity: 0 },
		extrusion: { enabled: !1 },
		windows: { glow: 0 },
		terrain: { enabled: !1 }
	},
	palette: {
		bg: "#1b1b1f",
		ink: "#d8dde6",
		accent: "#f0d759",
		ramp: [
			"#1b1b1f",
			"#1b1b1f",
			"#1b1b1f",
			"#ffffff"
		]
	},
	sky: {
		night: {
			sky: "#1b1b1f",
			horizon: "#1b1b1f",
			fog: "#1b1b1f"
		},
		golden: {
			sky: "#1b1b1f",
			horizon: "#1b1b1f",
			fog: "#1b1b1f"
		},
		day: {
			sky: "#1b1b1f",
			horizon: "#1b1b1f",
			fog: "#1b1b1f"
		},
		"atmosphere-blend": 0
	},
	fonts: {
		ui: "Gelasio, Georgia, serif",
		mono: "Gelasio, Georgia, serif",
		display: "Gelasio, Georgia, serif"
	}
}, Gs = {
	id: "gotham-cer-noapte",
	extends: "oras-noaptea",
	mode: "dark",
	name: {
		ro: "Noaptea zilei 25: marea vizibila",
		en: "The sea visible"
	},
	group: "graphic",
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^(?!fx:)",
				paint: {},
				layout: { visibility: "none" }
			},
			{
				match: "^background$",
				paint: { "background-color": "#0b1219" },
				layout: { visibility: "visible" }
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#16405a",
					"fill-opacity": 1
				},
				layout: { visibility: "visible" }
			}
		]
	},
	palette: {
		bg: "#0b1219",
		ink: "#d2ffff",
		accent: "#00f6ff",
		ramp: [
			"#0c2a3a",
			"#1f6f86",
			"#39a9ff",
			"#ffd166"
		]
	},
	sky: {
		night: {
			sky: "#0b1219",
			horizon: "#0b1219",
			fog: "#0b1219"
		},
		golden: {
			sky: "#0b1219",
			horizon: "#0b1219",
			fog: "#0b1219"
		},
		day: {
			sky: "#0b1219",
			horizon: "#0b1219",
			fog: "#0b1219"
		},
		"atmosphere-blend": 0
	}
}, Ks = {
	id: "ilustrata",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Harta ilustrata",
		en: "Illustrated map"
	},
	group: "propuse",
	palette: {
		bg: "#f8fbc0",
		ink: "#3a4350",
		accent: "#9d1a59",
		ramp: [
			"#f8fbc0",
			"#a6cf7e",
			"#59c49b",
			"#9d1a59"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: 0 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#fafcc6" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#53be95" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#8bc569" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#f7f4c7" }
			},
			{
				match: "^highway_path$",
				paint: {
					"line-color": "#fcfdfa",
					"line-width": 2
				}
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#fcfdfa" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#fcfdfa" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#becab8" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#5d737d",
					"text-halo-color": "#fafcc6",
					"text-halo-width": 2
				}
			}
		]
	},
	ui: {
		"surface-map": "#f8fbc0",
		"surface-base": "#fcfdfa",
		"surface-panel": "rgba(252, 253, 250, 0.96)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(157, 26, 89, 0.12)",
		"border-default": "#becab8",
		"border-strong": "#708b96",
		"text-primary": "#3a4350",
		"text-secondary": "#607881",
		"text-muted": "#69757c",
		"accent-primary": "#9d1a59",
		"accent-graphic": "#9d1a59",
		"accent-secondary": "#1f8fa0",
		sun: "#b7791f",
		system: "#1f8fa0",
		life: "#3f7a2a",
		sea: "#1f8fa0",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#9d1a59",
		focus: "#1f8fa0",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(31, 143, 160, 0.18)"
	},
	sky: {
		night: {
			sky: "#2a3440",
			horizon: "#56606c",
			fog: "#3a4450"
		},
		golden: {
			sky: "#dbe9f2",
			horizon: "#f8f0d0",
			fog: "#f8fbc0"
		},
		day: {
			sky: "#dbe9f2",
			horizon: "#fcfdfa",
			fog: "#f8fbc0"
		},
		"atmosphere-blend": .15
	},
	street: {
		asphalt: "#fcfdfa",
		footway: "#f7f4c7",
		kerb: "#becab8",
		marking: "#e4e7de",
		grain: 0
	},
	fx: {
		light: {
			dayIntensity: .2,
			dayGain: .2
		},
		edges: {
			color: "#becab8",
			opacity: .9
		},
		fog: {
			groundBlend: 0,
			horizonBlend: .5,
			skyHorizonBlend: .2
		},
		hillshade: { exaggeration: 0 },
		extrusion: {
			opacity: 1,
			verticalGradient: !1,
			mode: "mono",
			color: "#fcfdfa",
			unknownColor: "#e4e7de"
		}
	}
}, qs = {
	id: "jucarie",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Jucarie",
		en: "Toy town"
	},
	group: "propuse",
	palette: {
		bg: "#eef7ea",
		ink: "#3e4649",
		accent: "#f5bf2d",
		ramp: [
			"#d5d0c1",
			"#8cd483",
			"#2fc6dd",
			"#f5bf2d"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .1 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#86ce7d" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#29c0d7" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#66c558" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#a9d59a" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#e6ead9" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#c4d3be" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#c4d3be" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#9faa95" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#3e4649",
					"text-halo-color": "#eef7ea"
				}
			}
		]
	},
	ui: {
		"surface-map": "#8cd483",
		"surface-base": "#eef7ea",
		"surface-panel": "rgba(238, 247, 234, 0.96)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(245, 191, 45, 0.16)",
		"border-default": "#c4d3be",
		"border-strong": "#5f8254",
		"text-primary": "#3e4649",
		"text-secondary": "#4e6066",
		"text-muted": "#57784d",
		"accent-primary": "#8a6a00",
		"accent-graphic": "#ab861f",
		"accent-secondary": "#1f8fa0",
		sun: "#b7791f",
		system: "#1f8fa0",
		life: "#3f7a2a",
		sea: "#1f8fa0",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#9f363e",
		focus: "#1f8fa0",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(31, 143, 160, 0.18)"
	},
	sky: {
		night: {
			sky: "#1e2a44",
			horizon: "#3e4649",
			fog: "#2c3a52"
		},
		golden: {
			sky: "#9de1ff",
			horizon: "#ffe2b0",
			fog: "#f4e6cf"
		},
		day: {
			sky: "#9de1ff",
			horizon: "#c4e7ec",
			fog: "#eef7ea"
		},
		"atmosphere-blend": .2
	},
	street: {
		asphalt: "#c4d3be",
		footway: "#e6ead9",
		kerb: "#9faa95",
		marking: "#ffffff",
		grain: 0
	},
	effects: ["carriageways", "suburb-boxes"],
	fx: {
		light: {
			dayIntensity: .5,
			dayGain: .4
		},
		edges: { opacity: 0 },
		fog: {
			groundBlend: .1,
			horizonBlend: .7,
			skyHorizonBlend: .3
		},
		hillshade: { exaggeration: .15 },
		extrusion: {
			opacity: 1,
			verticalGradient: !0,
			mode: "mono",
			color: "#d5d0c1",
			unknownColor: "#c5bc9e"
		},
		clouds: {
			style: "slabs",
			mode: "sprite",
			coverage: .35,
			opacity: .5
		}
	}
}, Js = {
	id: "lake-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Lacuri (film) (original)",
		en: "Lake (original)"
	},
	group: "propuse",
	palette: {
		bg: "#f3f6f7",
		ink: "#06141b",
		accent: "#0b6f86",
		ramp: [
			"#e3eef2",
			"#8ec5d6",
			"#1f6fb3",
			"#0c2a3a"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: null,
		overrides: [{
			match: "^background$",
			paint: { "background-color": "#0d1419" }
		}, {
			match: "^(?!od:|fx:|background$).*",
			paint: {
				"fill-opacity": 0,
				"line-opacity": 0,
				"text-opacity": 0,
				"icon-opacity": 0,
				"fill-extrusion-opacity": 0,
				"circle-opacity": 0,
				"raster-opacity": 0
			}
		}]
	},
	sky: {
		night: {
			sky: "#4f7598",
			horizon: "#b4c6d3",
			fog: "#b4c6d3"
		},
		golden: {
			sky: "#4f7598",
			horizon: "#b4c6d3",
			fog: "#b4c6d3"
		},
		day: {
			sky: "#4f7598",
			horizon: "#b4c6d3",
			fog: "#b4c6d3"
		},
		"atmosphere-blend": .5
	},
	street: {
		asphalt: "#7a7d80",
		footway: "#d3cfc5",
		kerb: "#e9e5da",
		marking: "#f6f4ec",
		markingOpacity: .85,
		grain: .35,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {},
	effects: [],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(247, 250, 251, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(10, 138, 168, 0.10)",
		"border-default": "#cfdce1",
		"border-strong": "#8fa6ae",
		"text-primary": "#06141b",
		"text-secondary": "#3f5661",
		"text-muted": "#55707b",
		"accent-primary": "#0b6f86",
		"accent-graphic": "#0a8aa8",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#4e6412",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#0a8aa8",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)"
	},
	about: "Only the imagery on the relief, no basemap drawn (roads, labels, land use hidden), the sky from its shader (top #4f7598, horizon and fog #b4c6d3, below #1a2229), the page #0d1419, white Inter captions and labels with a soft shadow. The Sentinel-2 mosaic carries the film's grade (pipeline sentinel2).",
	imageryFog: "#b4c6d3",
	fx: { imagery: {
		brightnessMax: 1,
		saturation: 0,
		contrast: 0,
		farSaturation: 0,
		farZoom: 12,
		nearZoom: 16
	} },
	hidden: !0
}, Ys = {
	id: "lowpoly",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Lowpoly",
		en: "Lowpoly"
	},
	group: "propuse",
	palette: {
		bg: "#FFEECC",
		ink: "#4a3f33",
		accent: "#8a5a2b",
		ramp: [
			"#302319",
			"#f4ca83",
			"#76ad49",
			"#6e513c",
			"#909192"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: 0 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#FFEECC" }
			},
			{
				match: "^(water|landcover_.*|landuse_.*|park|aeroway_.*|building.*)$",
				paint: {
					"fill-color": "#FFEECC",
					"fill-opacity": 0
				}
			},
			{
				match: "^(waterway.*|highway_.*|road_.*|railway.*|tunnel_.*|bridge_.*|boundary.*|aerialway.*|ferry)$",
				paint: { "line-opacity": 0 }
			},
			{
				match: "^(?!fx:|od:|three:)",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			}
		]
	},
	ui: {
		"surface-map": "#FFEECC",
		"surface-base": "#FFEECC",
		"surface-panel": "rgba(255, 238, 204, 0.96)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(245, 191, 45, 0.16)",
		"border-default": "#e2cfa6",
		"border-strong": "#5f8254",
		"text-primary": "#4a3f33",
		"text-secondary": "#5c4f40",
		"text-muted": "#6b5a45",
		"accent-primary": "#8a5a2b",
		"accent-graphic": "#8a5a2b",
		"accent-secondary": "#8a5a2b",
		sun: "#b7791f",
		system: "#1f8fa0",
		life: "#8a5a2b",
		sea: "#1f8fa0",
		positive: "#8a5a2b",
		warning: "#8b5a00",
		danger: "#9f363e",
		focus: "#26322e",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(38, 50, 46, 0.18)",
		"accent-warm": "#8a5a2b",
		"accent-warm-tint": "#f1e2cc"
	},
	sky: {
		night: {
			sky: "#1e2a44",
			horizon: "#3e4649",
			fog: "#2c3a52"
		},
		golden: {
			sky: "#FFEECC",
			horizon: "#FFEECC",
			fog: "#FFEECC"
		},
		day: {
			sky: "#FFEECC",
			horizon: "#FFEECC",
			fog: "#FFEECC"
		},
		"atmosphere-blend": .2
	},
	street: {
		asphalt: "#FFEECC",
		footway: "#e6ead9",
		kerb: "#9faa95",
		marking: "#ffffff",
		grain: 0
	},
	effects: [],
	fx: {
		light: {
			dayIntensity: .5,
			dayGain: .4
		},
		edges: { opacity: 0 },
		fog: {
			groundBlend: .1,
			horizonBlend: .7,
			skyHorizonBlend: .3
		},
		hillshade: { exaggeration: 0 },
		extrusion: {
			opacity: 1,
			verticalGradient: !0,
			mode: "mono",
			color: "#d5d0c1",
			unknownColor: "#c5bc9e"
		},
		clouds: { opacity: 0 },
		labels: { boxes: !1 }
	}
}, Xs = {
	id: "macheta",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Macheta",
		en: "Maquette"
	},
	group: "propuse",
	palette: {
		bg: "#f6f6f4",
		ink: "#1d2329",
		accent: "#a84030",
		ramp: [
			"#f2ebe2",
			"#e6dccd",
			"#d4c5b0",
			"#a84030"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .18 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#eeece8" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#c9d6de" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#e3e6dc" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#ecebe7" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#ffffff" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#ffffff" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#ffffff" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#dcdad5" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#5a6068",
					"text-halo-color": "#eeece8"
				}
			}
		]
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(250, 250, 248, 0.96)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(10, 138, 168, 0.10)",
		"border-default": "#dcdad5",
		"border-strong": "#8fa6ae",
		"text-primary": "#1d2329",
		"text-secondary": "#4a525b",
		"text-muted": "#5a6068",
		"accent-primary": "#a84030",
		"accent-graphic": "#a84030",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#2e4000",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#0a8aa8",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)"
	},
	sky: {
		night: {
			sky: "#2a3440",
			horizon: "#56606c",
			fog: "#3a4450"
		},
		golden: {
			sky: "#cfd6dc",
			horizon: "#f6e2c4",
			fog: "#efe6da"
		},
		day: {
			sky: "#eef2f4",
			horizon: "#ffffff",
			fog: "#f6f6f4"
		},
		"atmosphere-blend": .3
	},
	street: {
		asphalt: "#ffffff",
		footway: "#eeece8",
		kerb: "#d4c5b0",
		marking: "#d4c5b0",
		grain: 0
	},
	fx: {
		light: {
			dayIntensity: .3,
			dayGain: .3
		},
		edges: { opacity: 0 },
		fog: {
			groundBlend: .2,
			horizonBlend: .9,
			skyHorizonBlend: .4
		},
		hillshade: { exaggeration: .25 },
		extrusion: {
			opacity: 1,
			verticalGradient: !0,
			mode: "mono",
			color: "#f2ebe2",
			unknownColor: "#e6dccd",
			contactShadow: .35,
			contactWidth: 7
		},
		clouds: { style: "slabs" }
	},
	effects: ["carriageways", "suburb-boxes"]
}, Zs = {
	id: "macheta-cerneala",
	extends: "macheta",
	mode: "light",
	name: {
		ro: "Macheta, ramă de cerneală",
		en: "Maquette, ink frame"
	},
	group: "propuse",
	palette: {
		bg: "#f6f6f4",
		ink: "#1d2329",
		accent: "#2b2f36",
		ramp: [
			"#f2ebe2",
			"#e6dccd",
			"#d4c5b0",
			"#a84030"
		]
	},
	ui: { "data-viewshed": "#1f6fb3" },
	effects: ["carriageways", "suburb-boxes"],
	about: "The generated Manhattan stories' palette (option A of G9): the frame and titles in ink, the visible area in the blue of the model theme, the growth reds stay the data. The model theme's effects, named."
}, Qs = {
	id: "manga-iarna-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Manga · iarna (original)",
		en: "Manga · winter (original)"
	},
	group: "campaign",
	palette: {
		bg: "#EDF0F0",
		ink: "#161616",
		accent: "#161616",
		ramp: [
			"#EDF0F0",
			"#E4E2DC",
			"#8C8A85",
			"#161616"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .1 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#EDF0F0" }
			},
			{
				match: "^(landuse_residential|road_area_pier|landcover_ice_shelf|landcover_glacier|aeroway-area)$",
				paint: { "fill-color": "#EDF0F0" }
			},
			{
				match: "^(landcover_grass|park|landuse_park)$",
				paint: {
					"fill-pattern": "tone:dots-1:161616",
					"fill-opacity": .05
				}
			},
			{
				match: "^landcover_wood$",
				paint: {
					"fill-pattern": "tone:dots-2:161616",
					"fill-opacity": .07
				}
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#E4E2DC",
					"fill-outline-color": "#161616"
				}
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#161616" }
			},
			{
				match: "^building",
				paint: {
					"fill-color": "#FBF8F1",
					"fill-outline-color": "#BDB6A9"
				}
			},
			{
				match: "^highway_path$",
				paint: {
					"line-color": "#A9A297",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						13,
						.4,
						16,
						.7,
						20,
						1.2
					]
				}
			},
			{
				match: "^highway_minor$",
				paint: {
					"line-color": "#A9A297",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						12,
						.5,
						14,
						.9,
						16,
						1.4,
						20,
						2.4
					]
				}
			},
			{
				match: "^highway_major_(casing|inner|subtle)$",
				paint: {
					"line-color": "#3A3A3A",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						8,
						.7,
						12,
						1.5,
						14,
						2.1,
						16,
						3,
						20,
						4.6
					]
				}
			},
			{
				match: "^(highway_motorway(_bridge)?_(casing|inner)|highway_motorway_subtle)$",
				paint: {
					"line-color": "#3A3A3A",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						6,
						.9,
						12,
						2.2,
						14,
						3,
						16,
						4.2,
						20,
						6.4
					]
				}
			},
			{
				match: "^(railway|railway_transit|railway_service|road_pier|aeroway-taxiway|aeroway-runway-casing)$",
				paint: { "line-color": "#161616" }
			},
			{
				match: "^(railway|railway_transit|railway_service)_dashline$",
				paint: { "line-color": "#EDF0F0" }
			},
			{
				match: "^boundary_",
				paint: { "line-color": "#3A3A3A" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#161616",
					"text-halo-color": "#EDF0F0",
					"text-halo-width": 1.6
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#D9D6CF",
			horizon: "#EBE9E2",
			fog: "#E4E1D9"
		},
		golden: {
			sky: "#EFECE4",
			horizon: "#EDF0F0",
			fog: "#EFECE4"
		},
		day: {
			sky: "#F1EEE6",
			horizon: "#EDF0F0",
			fog: "#F1EEE6"
		},
		"atmosphere-blend": .3
	},
	street: {
		asphalt: "#EDF0F0",
		footway: "#EDF0F0",
		kerb: "#161616",
		marking: "#161616",
		markingOpacity: .9,
		grain: 0,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {
		data: {
			flowers: {
				fill: "#CC79A7",
				line: "#A84A7F"
			},
			woods: {
				fill: "#009E73",
				line: "#007A59"
			},
			waste: {
				fill: "#D55E00",
				line: "#B84E00"
			},
			district: {
				fill: "#56B4E9",
				line: "#2A7FB8"
			}
		},
		patterns: {
			noData: "tone:hatch:6b6b6b",
			noDataColor: "#6B6B6B",
			toneLight: "tone:dots-1:161616",
			toneMid: "tone:dots-2:161616",
			toneDark: "tone:dots-3:161616"
		}
	},
	effects: ["carriageways", "suburb-boxes"],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#EDF0F0",
		"surface-base": "#EDF0F0",
		"surface-panel": "rgba(237, 240, 240, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(22, 22, 22, 0.08)",
		"border-default": "#C9C6BF",
		"border-strong": "#161616",
		"text-primary": "#161616",
		"text-secondary": "#3A3A3A",
		"text-muted": "#555555",
		"accent-primary": "#161616",
		"accent-graphic": "#161616",
		"accent-secondary": "#3A3A3A",
		sun: "#161616",
		system: "#3A3A3A",
		life: "#3A3A3A",
		sea: "#3A3A3A",
		positive: "#2F5A3A",
		warning: "#5A4300",
		danger: "#8A1020",
		focus: "#161616",
		"glow-sun": "0 0 0 3px rgba(22, 22, 22, 0.14)",
		"glow-system": "0 0 0 3px rgba(22, 22, 22, 0.14)"
	},
	description: {
		ro: "Hârtie și tuș: drumuri ca linii de tuș cu grosimi pe clase, clădiri cu contur subțire, raster de puncte în loc de tente. Culoarea rămâne doar pentru date; rasterul de pe parcuri și păduri e decorativ.",
		en: "Paper and ink: roads as ink lines weighted by class, buildings as thin outlines, dot screentone instead of tints. Color is kept for data only; the screentone on parks and woods is decorative."
	},
	fx: {
		ink: {
			enabled: !0,
			paper: "#FBF8F1",
			lineColor: "#BDB6A9",
			lineWidth: .6,
			tone: "dots",
			toneScale: 6,
			thresholds: [
				.45,
				.7,
				0
			]
		},
		edges: {
			enabled: !0,
			color: "#BDB6A9",
			opacity: .35
		},
		extrusion: {
			mode: "mono",
			color: "#FBF8F1",
			unknownColor: "#FBF8F1",
			verticalGradient: !1,
			opacity: 1
		},
		light: {
			dayIntensity: .05,
			dayGain: .05,
			nightIntensity: .05,
			nightColor: "#ffffff",
			neutral: !0
		},
		hillshade: {
			exaggeration: .15,
			shadow: "#5A5A5A",
			highlight: "#FFFFFF",
			accent: "#5A5A5A"
		},
		treeBalls: { color: "#E4E2DC" },
		labels: {
			size: 11,
			letterSpacing: .12,
			boxes: !1,
			color: "#8A8378"
		},
		labelHalo: {
			enabled: !0,
			minWidth: 1.6
		}
	},
	hidden: !0
}, $s = {
	id: "manga-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Manga (original)",
		en: "Manga (original)"
	},
	group: "campaign",
	palette: {
		bg: "#F6F1E7",
		ink: "#161616",
		accent: "#161616",
		ramp: [
			"#F6F1E7",
			"#E4E2DC",
			"#8C8A85",
			"#161616"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .1 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#F6F1E7" }
			},
			{
				match: "^(landuse_residential|road_area_pier|landcover_ice_shelf|landcover_glacier|aeroway-area)$",
				paint: { "fill-color": "#F6F1E7" }
			},
			{
				match: "^(landcover_grass|park|landuse_park)$",
				paint: {
					"fill-pattern": "tone:dots-1:161616",
					"fill-opacity": .2
				}
			},
			{
				match: "^landcover_wood$",
				paint: {
					"fill-pattern": "tone:dots-2:161616",
					"fill-opacity": .28
				}
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#E4E2DC",
					"fill-outline-color": "#161616"
				}
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#161616" }
			},
			{
				match: "^building",
				paint: {
					"fill-color": "#FBF8F1",
					"fill-outline-color": "#BDB6A9"
				}
			},
			{
				match: "^highway_path$",
				paint: {
					"line-color": "#A9A297",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						13,
						.4,
						16,
						.7,
						20,
						1.2
					]
				}
			},
			{
				match: "^highway_minor$",
				paint: {
					"line-color": "#A9A297",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						12,
						.5,
						14,
						.9,
						16,
						1.4,
						20,
						2.4
					]
				}
			},
			{
				match: "^highway_major_(casing|inner|subtle)$",
				paint: {
					"line-color": "#3A3A3A",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						8,
						.7,
						12,
						1.5,
						14,
						2.1,
						16,
						3,
						20,
						4.6
					]
				}
			},
			{
				match: "^(highway_motorway(_bridge)?_(casing|inner)|highway_motorway_subtle)$",
				paint: {
					"line-color": "#3A3A3A",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						6,
						.9,
						12,
						2.2,
						14,
						3,
						16,
						4.2,
						20,
						6.4
					]
				}
			},
			{
				match: "^(railway|railway_transit|railway_service|road_pier|aeroway-taxiway|aeroway-runway-casing)$",
				paint: { "line-color": "#161616" }
			},
			{
				match: "^(railway|railway_transit|railway_service)_dashline$",
				paint: { "line-color": "#F6F1E7" }
			},
			{
				match: "^boundary_",
				paint: { "line-color": "#3A3A3A" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#161616",
					"text-halo-color": "#F6F1E7",
					"text-halo-width": 1.6
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#D9D6CF",
			horizon: "#EBE9E2",
			fog: "#E4E1D9"
		},
		golden: {
			sky: "#EFECE4",
			horizon: "#F6F1E7",
			fog: "#EFECE4"
		},
		day: {
			sky: "#F1EEE6",
			horizon: "#F6F1E7",
			fog: "#F1EEE6"
		},
		"atmosphere-blend": .3
	},
	street: {
		asphalt: "#F6F1E7",
		footway: "#F6F1E7",
		kerb: "#161616",
		marking: "#161616",
		markingOpacity: .9,
		grain: 0,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {
		data: {
			flowers: {
				fill: "#CC79A7",
				line: "#A84A7F"
			},
			woods: {
				fill: "#009E73",
				line: "#007A59"
			},
			waste: {
				fill: "#D55E00",
				line: "#B84E00"
			},
			district: {
				fill: "#56B4E9",
				line: "#2A7FB8"
			}
		},
		patterns: {
			noData: "tone:hatch:6b6b6b",
			noDataColor: "#6B6B6B",
			toneLight: "tone:dots-1:161616",
			toneMid: "tone:dots-2:161616",
			toneDark: "tone:dots-3:161616"
		}
	},
	effects: ["carriageways", "suburb-boxes"],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#F6F1E7",
		"surface-base": "#F6F1E7",
		"surface-panel": "rgba(246, 241, 231, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(22, 22, 22, 0.08)",
		"border-default": "#C9C6BF",
		"border-strong": "#161616",
		"text-primary": "#161616",
		"text-secondary": "#3A3A3A",
		"text-muted": "#555555",
		"accent-primary": "#161616",
		"accent-graphic": "#161616",
		"accent-secondary": "#3A3A3A",
		sun: "#161616",
		system: "#3A3A3A",
		life: "#3A3A3A",
		sea: "#3A3A3A",
		positive: "#2F5A3A",
		warning: "#5A4300",
		danger: "#8A1020",
		focus: "#161616",
		"glow-sun": "0 0 0 3px rgba(22, 22, 22, 0.14)",
		"glow-system": "0 0 0 3px rgba(22, 22, 22, 0.14)"
	},
	description: {
		ro: "Hârtie și tuș: drumuri ca linii de tuș cu grosimi pe clase, clădiri cu contur subțire, raster de puncte în loc de tente. Culoarea rămâne doar pentru date; rasterul de pe parcuri și păduri e decorativ.",
		en: "Paper and ink: roads as ink lines weighted by class, buildings as thin outlines, dot screentone instead of tints. Color is kept for data only; the screentone on parks and woods is decorative."
	},
	fx: {
		ink: {
			enabled: !0,
			paper: "#FBF8F1",
			lineColor: "#BDB6A9",
			lineWidth: .6,
			tone: "dots",
			toneScale: 6,
			thresholds: [
				.45,
				.7,
				0
			]
		},
		edges: {
			enabled: !0,
			color: "#BDB6A9",
			opacity: .35
		},
		extrusion: {
			mode: "mono",
			color: "#FBF8F1",
			unknownColor: "#FBF8F1",
			verticalGradient: !1,
			opacity: 1
		},
		light: {
			dayIntensity: .05,
			dayGain: .05,
			nightIntensity: .05,
			nightColor: "#ffffff",
			neutral: !0
		},
		hillshade: {
			exaggeration: .15,
			shadow: "#5A5A5A",
			highlight: "#FFFFFF",
			accent: "#5A5A5A"
		},
		treeBalls: { color: "#E4E2DC" },
		labels: {
			size: 11,
			letterSpacing: .12,
			boxes: !1,
			color: "#8A8378"
		},
		labelHalo: {
			enabled: !0,
			minWidth: 1.6
		}
	},
	hidden: !0
}, ec = {
	id: "manga-toamna-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Manga · toamna (original)",
		en: "Manga · autumn (original)"
	},
	group: "campaign",
	palette: {
		bg: "#F2E8D5",
		ink: "#161616",
		accent: "#161616",
		ramp: [
			"#F2E8D5",
			"#E4E2DC",
			"#8C8A85",
			"#161616"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .1 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#F2E8D5" }
			},
			{
				match: "^(landuse_residential|road_area_pier|landcover_ice_shelf|landcover_glacier|aeroway-area)$",
				paint: { "fill-color": "#F2E8D5" }
			},
			{
				match: "^(landcover_grass|park|landuse_park)$",
				paint: {
					"fill-pattern": "tone:dots-1:161616",
					"fill-opacity": .14
				}
			},
			{
				match: "^landcover_wood$",
				paint: {
					"fill-pattern": "tone:dots-2:161616",
					"fill-opacity": .196
				}
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#E4E2DC",
					"fill-outline-color": "#161616"
				}
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#161616" }
			},
			{
				match: "^building",
				paint: {
					"fill-color": "#FBF8F1",
					"fill-outline-color": "#BDB6A9"
				}
			},
			{
				match: "^highway_path$",
				paint: {
					"line-color": "#A9A297",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						13,
						.4,
						16,
						.7,
						20,
						1.2
					]
				}
			},
			{
				match: "^highway_minor$",
				paint: {
					"line-color": "#A9A297",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						12,
						.5,
						14,
						.9,
						16,
						1.4,
						20,
						2.4
					]
				}
			},
			{
				match: "^highway_major_(casing|inner|subtle)$",
				paint: {
					"line-color": "#3A3A3A",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						8,
						.7,
						12,
						1.5,
						14,
						2.1,
						16,
						3,
						20,
						4.6
					]
				}
			},
			{
				match: "^(highway_motorway(_bridge)?_(casing|inner)|highway_motorway_subtle)$",
				paint: {
					"line-color": "#3A3A3A",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						6,
						.9,
						12,
						2.2,
						14,
						3,
						16,
						4.2,
						20,
						6.4
					]
				}
			},
			{
				match: "^(railway|railway_transit|railway_service|road_pier|aeroway-taxiway|aeroway-runway-casing)$",
				paint: { "line-color": "#161616" }
			},
			{
				match: "^(railway|railway_transit|railway_service)_dashline$",
				paint: { "line-color": "#F2E8D5" }
			},
			{
				match: "^boundary_",
				paint: { "line-color": "#3A3A3A" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#161616",
					"text-halo-color": "#F2E8D5",
					"text-halo-width": 1.6
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#D9D6CF",
			horizon: "#EBE9E2",
			fog: "#E4E1D9"
		},
		golden: {
			sky: "#EFECE4",
			horizon: "#F2E8D5",
			fog: "#EFECE4"
		},
		day: {
			sky: "#F1EEE6",
			horizon: "#F2E8D5",
			fog: "#F1EEE6"
		},
		"atmosphere-blend": .3
	},
	street: {
		asphalt: "#F2E8D5",
		footway: "#F2E8D5",
		kerb: "#161616",
		marking: "#161616",
		markingOpacity: .9,
		grain: 0,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {
		data: {
			flowers: {
				fill: "#CC79A7",
				line: "#A84A7F"
			},
			woods: {
				fill: "#009E73",
				line: "#007A59"
			},
			waste: {
				fill: "#D55E00",
				line: "#B84E00"
			},
			district: {
				fill: "#56B4E9",
				line: "#2A7FB8"
			}
		},
		patterns: {
			noData: "tone:hatch:6b6b6b",
			noDataColor: "#6B6B6B",
			toneLight: "tone:dots-1:161616",
			toneMid: "tone:dots-2:161616",
			toneDark: "tone:dots-3:161616"
		}
	},
	effects: ["carriageways", "suburb-boxes"],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#F2E8D5",
		"surface-base": "#F2E8D5",
		"surface-panel": "rgba(242, 232, 213, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(22, 22, 22, 0.08)",
		"border-default": "#C9C6BF",
		"border-strong": "#161616",
		"text-primary": "#161616",
		"text-secondary": "#3A3A3A",
		"text-muted": "#555555",
		"accent-primary": "#161616",
		"accent-graphic": "#161616",
		"accent-secondary": "#3A3A3A",
		sun: "#161616",
		system: "#3A3A3A",
		life: "#3A3A3A",
		sea: "#3A3A3A",
		positive: "#2F5A3A",
		warning: "#5A4300",
		danger: "#8A1020",
		focus: "#161616",
		"glow-sun": "0 0 0 3px rgba(22, 22, 22, 0.14)",
		"glow-system": "0 0 0 3px rgba(22, 22, 22, 0.14)"
	},
	description: {
		ro: "Hârtie și tuș: drumuri ca linii de tuș cu grosimi pe clase, clădiri cu contur subțire, raster de puncte în loc de tente. Culoarea rămâne doar pentru date; rasterul de pe parcuri și păduri e decorativ.",
		en: "Paper and ink: roads as ink lines weighted by class, buildings as thin outlines, dot screentone instead of tints. Color is kept for data only; the screentone on parks and woods is decorative."
	},
	fx: {
		ink: {
			enabled: !0,
			paper: "#FBF8F1",
			lineColor: "#BDB6A9",
			lineWidth: .6,
			tone: "dots",
			toneScale: 6,
			thresholds: [
				.45,
				.7,
				0
			]
		},
		edges: {
			enabled: !0,
			color: "#BDB6A9",
			opacity: .35
		},
		extrusion: {
			mode: "mono",
			color: "#FBF8F1",
			unknownColor: "#FBF8F1",
			verticalGradient: !1,
			opacity: 1
		},
		light: {
			dayIntensity: .05,
			dayGain: .05,
			nightIntensity: .05,
			nightColor: "#ffffff",
			neutral: !0
		},
		hillshade: {
			exaggeration: .15,
			shadow: "#5A5A5A",
			highlight: "#FFFFFF",
			accent: "#5A5A5A"
		},
		treeBalls: { color: "#E4E2DC" },
		labels: {
			size: 11,
			letterSpacing: .12,
			boxes: !1,
			color: "#8A8378"
		},
		labelHalo: {
			enabled: !0,
			minWidth: 1.6
		}
	},
	hidden: !0
}, tc = {
	id: "manga-vara-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Manga · vara (original)",
		en: "Manga · summer (original)"
	},
	group: "campaign",
	palette: {
		bg: "#F9F2DE",
		ink: "#161616",
		accent: "#161616",
		ramp: [
			"#F9F2DE",
			"#E4E2DC",
			"#8C8A85",
			"#161616"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .1 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#F9F2DE" }
			},
			{
				match: "^(landuse_residential|road_area_pier|landcover_ice_shelf|landcover_glacier|aeroway-area)$",
				paint: { "fill-color": "#F9F2DE" }
			},
			{
				match: "^(landcover_grass|park|landuse_park)$",
				paint: {
					"fill-pattern": "tone:dots-1:161616",
					"fill-opacity": .25
				}
			},
			{
				match: "^landcover_wood$",
				paint: {
					"fill-pattern": "tone:dots-2:161616",
					"fill-opacity": .35
				}
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#E4E2DC",
					"fill-outline-color": "#161616"
				}
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#161616" }
			},
			{
				match: "^building",
				paint: {
					"fill-color": "#FBF8F1",
					"fill-outline-color": "#BDB6A9"
				}
			},
			{
				match: "^highway_path$",
				paint: {
					"line-color": "#A9A297",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						13,
						.4,
						16,
						.7,
						20,
						1.2
					]
				}
			},
			{
				match: "^highway_minor$",
				paint: {
					"line-color": "#A9A297",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						12,
						.5,
						14,
						.9,
						16,
						1.4,
						20,
						2.4
					]
				}
			},
			{
				match: "^highway_major_(casing|inner|subtle)$",
				paint: {
					"line-color": "#3A3A3A",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						8,
						.7,
						12,
						1.5,
						14,
						2.1,
						16,
						3,
						20,
						4.6
					]
				}
			},
			{
				match: "^(highway_motorway(_bridge)?_(casing|inner)|highway_motorway_subtle)$",
				paint: {
					"line-color": "#3A3A3A",
					"line-width": [
						"interpolate",
						["exponential", 1.4],
						["zoom"],
						6,
						.9,
						12,
						2.2,
						14,
						3,
						16,
						4.2,
						20,
						6.4
					]
				}
			},
			{
				match: "^(railway|railway_transit|railway_service|road_pier|aeroway-taxiway|aeroway-runway-casing)$",
				paint: { "line-color": "#161616" }
			},
			{
				match: "^(railway|railway_transit|railway_service)_dashline$",
				paint: { "line-color": "#F9F2DE" }
			},
			{
				match: "^boundary_",
				paint: { "line-color": "#3A3A3A" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#161616",
					"text-halo-color": "#F9F2DE",
					"text-halo-width": 1.6
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#D9D6CF",
			horizon: "#EBE9E2",
			fog: "#E4E1D9"
		},
		golden: {
			sky: "#EFECE4",
			horizon: "#F9F2DE",
			fog: "#EFECE4"
		},
		day: {
			sky: "#F1EEE6",
			horizon: "#F9F2DE",
			fog: "#F1EEE6"
		},
		"atmosphere-blend": .3
	},
	street: {
		asphalt: "#F9F2DE",
		footway: "#F9F2DE",
		kerb: "#161616",
		marking: "#161616",
		markingOpacity: .9,
		grain: 0,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {
		data: {
			flowers: {
				fill: "#CC79A7",
				line: "#A84A7F"
			},
			woods: {
				fill: "#009E73",
				line: "#007A59"
			},
			waste: {
				fill: "#D55E00",
				line: "#B84E00"
			},
			district: {
				fill: "#56B4E9",
				line: "#2A7FB8"
			}
		},
		patterns: {
			noData: "tone:hatch:6b6b6b",
			noDataColor: "#6B6B6B",
			toneLight: "tone:dots-1:161616",
			toneMid: "tone:dots-2:161616",
			toneDark: "tone:dots-3:161616"
		}
	},
	effects: ["carriageways", "suburb-boxes"],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#F9F2DE",
		"surface-base": "#F9F2DE",
		"surface-panel": "rgba(249, 242, 222, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(22, 22, 22, 0.08)",
		"border-default": "#C9C6BF",
		"border-strong": "#161616",
		"text-primary": "#161616",
		"text-secondary": "#3A3A3A",
		"text-muted": "#555555",
		"accent-primary": "#161616",
		"accent-graphic": "#161616",
		"accent-secondary": "#3A3A3A",
		sun: "#161616",
		system: "#3A3A3A",
		life: "#3A3A3A",
		sea: "#3A3A3A",
		positive: "#2F5A3A",
		warning: "#5A4300",
		danger: "#8A1020",
		focus: "#161616",
		"glow-sun": "0 0 0 3px rgba(22, 22, 22, 0.14)",
		"glow-system": "0 0 0 3px rgba(22, 22, 22, 0.14)"
	},
	description: {
		ro: "Hârtie și tuș: drumuri ca linii de tuș cu grosimi pe clase, clădiri cu contur subțire, raster de puncte în loc de tente. Culoarea rămâne doar pentru date; rasterul de pe parcuri și păduri e decorativ.",
		en: "Paper and ink: roads as ink lines weighted by class, buildings as thin outlines, dot screentone instead of tints. Color is kept for data only; the screentone on parks and woods is decorative."
	},
	fx: {
		ink: {
			enabled: !0,
			paper: "#FBF8F1",
			lineColor: "#BDB6A9",
			lineWidth: .6,
			tone: "dots",
			toneScale: 6,
			thresholds: [
				.45,
				.7,
				0
			]
		},
		edges: {
			enabled: !0,
			color: "#BDB6A9",
			opacity: .35
		},
		extrusion: {
			mode: "mono",
			color: "#FBF8F1",
			unknownColor: "#FBF8F1",
			verticalGradient: !1,
			opacity: 1
		},
		light: {
			dayIntensity: .05,
			dayGain: .05,
			nightIntensity: .05,
			nightColor: "#ffffff",
			neutral: !0
		},
		hillshade: {
			exaggeration: .15,
			shadow: "#5A5A5A",
			highlight: "#FFFFFF",
			accent: "#5A5A5A"
		},
		treeBalls: { color: "#E4E2DC" },
		labels: {
			size: 11,
			letterSpacing: .12,
			boxes: !1,
			color: "#8A8378"
		},
		labelHalo: {
			enabled: !0,
			minWidth: 1.6
		}
	},
	hidden: !0
}, nc = {
	id: "noapte",
	extends: "civic",
	mode: "dark",
	name: {
		ro: "Noapte",
		en: "Night"
	},
	palette: {
		bg: "#040e14",
		ink: "#d2ffff",
		accent: "#00f6ff",
		ramp: [
			"#0c2a3a",
			"#1f6f86",
			"#39a9ff",
			"#ffd166"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#040e14" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#0a2430" }
			},
			{
				match: "^(landuse_park|landcover_wood)$",
				paint: { "fill-color": "#0b1a16" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#07141b" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": [
					"interpolate",
					["linear"],
					["zoom"],
					15,
					"#1b3038",
					17,
					"#3a5058"
				] }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle)$",
				paint: { "line-color": [
					"interpolate",
					["linear"],
					["zoom"],
					15,
					"#253a41",
					17,
					"#4a6169"
				] }
			},
			{
				match: "^highway_major_subtle$",
				paint: { "line-color": [
					"interpolate",
					["linear"],
					["zoom"],
					15,
					"#32484f",
					17,
					"#587077"
				] }
			},
			{
				match: "^highway_major_inner$",
				paint: { "line-color": [
					"interpolate",
					["linear"],
					["zoom"],
					15,
					"#40575e",
					17,
					"#698188"
				] }
			},
			{
				match: "^highway_motorway_inner$",
				paint: { "line-color": [
					"interpolate",
					["linear"],
					["zoom"],
					15,
					"#51686f",
					17,
					"#799299"
				] }
			},
			{
				match: "^(highway_major_casing|highway_motorway_casing)$",
				paint: { "line-color": "rgba(93,116,124,0.8)" }
			},
			{
				match: "^place_",
				paint: {
					"text-color": "#a9d9dc",
					"text-halo-color": "#040e14"
				}
			},
			{
				match: "^highway_name_",
				paint: {
					"text-color": "#7fa9ad",
					"text-halo-color": "#040e14"
				}
			},
			{
				match: "^water_name",
				paint: {
					"text-color": "#5f9fc0",
					"text-halo-color": "#040e14"
				}
			},
			{
				match: "^aeroway\\-(runway|taxiway)",
				paint: { "line-color": "#2a3448" }
			},
			{
				match: "^aeroway\\-area$",
				paint: { "fill-color": "#1f2838" }
			}
		]
	},
	sky: {
		night: {
			sky: "#02070c",
			horizon: "#0f2a3a",
			fog: "#040e14"
		},
		golden: {
			sky: "#1a3550",
			horizon: "#ffd166",
			fog: "#3a3a3a"
		},
		day: {
			sky: "#2f5b7d",
			horizon: "#8ec5d6",
			fog: "#4e6f86"
		},
		"atmosphere-blend": .9
	},
	street: {
		asphalt: "#1a2932",
		footway: "#263842",
		kerb: "#46626e",
		marking: "#8fb8c4",
		markingOpacity: .8,
		grain: .12
	},
	lights: { floor: 1 },
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes",
		"windows",
		"traffic",
		"lamps"
	],
	a11y: { highContrastVariant: "civic" },
	ui: {
		"clip-accent": "#00f6ff",
		"surface-map": "#040e14",
		"surface-base": "#040e14",
		"surface-panel": "rgba(4, 14, 20, 0.82)",
		"surface-raised": "#0a1c26",
		"surface-selected": "rgba(67, 217, 205, 0.10)",
		"border-default": "#15323d",
		"border-strong": "#1f5a66",
		"text-primary": "#d2ffff",
		"text-secondary": "#9fd3d6",
		"text-muted": "#6f9ea3",
		"accent-primary": "#43d9cd",
		"accent-graphic": "#43d9cd",
		"accent-secondary": "#8fb8e0",
		sun: "#ff952f",
		system: "#c8d4e6",
		life: "#d2fa23",
		sea: "#39a9ff",
		positive: "#8bd89b",
		warning: "#ffaa00",
		danger: "#ff6a00",
		focus: "#ff952f",
		"glow-sun": "0 0 15px rgba(255, 209, 102, 0.4)",
		"glow-system": "0 0 15px rgba(67, 217, 205, 0.4)"
	}
}, rc = {
	id: "null-zi",
	extends: "realism-max-cluj",
	mode: "light",
	name: {
		ro: "Null, TimeWalk",
		en: "Null, TimeWalk"
	},
	group: "propuse",
	about: "its style taken whole, the parchment ground #efe6d2 / #e7dbc2, streets #f4ecdb, water #7f9fa6, ink #2a211a, muted #6b5d50, the panels cream with a #e2d6c1 border, the accent #1d3c78, Cormorant Garamond for titles and the year, Inter (as 'Inter TimeWalk') for the text, its five eras and the gold of the last 15 years in the year step (three/reveal-layer.ts 'timewalk'). Ours on top: maximum realism only where the map knows the height (fx.realFacade.onlySources), matte for the Urban Atlas block value, white glass for no height (fx.ghost); no per-building pastel.",
	fx: {
		realFacade: {
			onlyDated: !0,
			onlySources: []
		},
		ghost: {
			enabled: !0,
			height: 9,
			color: "#ffffff",
			wallOpacity: .38,
			edgeOpacity: .55
		},
		light: {},
		streetTrees: {
			enabled: !0,
			radius: 700,
			nearDated: 10,
			max: 60
		},
		cityTrees: { enabled: !1 },
		cars: { enabled: !1 },
		transit: { enabled: !1 },
		traffic: { enabled: !1 },
		parkTrees: { enabled: !1 },
		treeLod: { enabled: !1 },
		treeBalls: { enabled: !1 },
		grass: { enabled: !1 },
		furniture: !1,
		streetLamps: { enabled: !1 },
		facadePlants: { enabled: !1 },
		roofGarden: { enabled: !1 },
		crows: { enabled: !1 },
		maquettes: { enabled: !1 },
		paving: { enabled: !1 },
		cycleLanes: { enabled: !1 },
		roofs: { enabled: !1 },
		facades: { enabled: !1 },
		snow: { cover: "off" },
		sunShadows: { enabled: !1 },
		shadows: { enabled: !1 },
		contactShadow: { enabled: !1 },
		navMarks: { enabled: !1 },
		fieldDetails: { enabled: !1 },
		squareObjects: { enabled: !1 },
		crossings: { enabled: !1 },
		bridges: {
			enabled: !1,
			never: !0
		},
		helipads: { enabled: !1 },
		pitches: { enabled: !1 },
		kerbs: { enabled: !1 },
		shopSigns: { enabled: !1 },
		shopFronts: { enabled: !1 },
		busStops: { enabled: !1 },
		benches: { enabled: !1 },
		bollards: { enabled: !1 },
		fences: { enabled: !1 },
		streetSurface: { enabled: !1 },
		carriageways: { enabled: !1 },
		floodlit: { enabled: !1 },
		stadiums: { enabled: !1 },
		windows: { enabled: !1 },
		windowLights: { enabled: !1 },
		roofSolar: { enabled: !1 },
		groundGlow: { enabled: !1 },
		sceneTitle: { enabled: !1 },
		labelHalo: { enabled: !1 },
		extrusion: { contactShadow: 0 },
		street: { enabled: !1 },
		lamps: { enabled: !1 },
		lights: { enabled: !1 },
		gi: { enabled: !1 },
		reflections: { enabled: !1 },
		wetStreets: { enabled: !1 },
		rainGardens: { enabled: !1 },
		riverBanks: { enabled: !1 },
		shoreHalo: { enabled: !1 },
		relief: { enabled: !1 },
		reliefLight: { enabled: !1 },
		chromaticHillshade: { enabled: !1 },
		hypso: { enabled: !1 },
		terrain: { exaggeration: 1 },
		roadLamps: { enabled: !1 },
		edges: { enabled: !1 },
		poiLabels: { enabled: !1 },
		pins: { enabled: !1 },
		flags: { enabled: !1 },
		chimneys: { enabled: !1 },
		cones: { enabled: !1 },
		lifts: { enabled: !1 },
		driveSigns: { enabled: !1 },
		vehicle: { enabled: !1 },
		trails: { enabled: !1 },
		arcs: { enabled: !1 },
		waterlines: { enabled: !1 },
		pulses: { enabled: !1 },
		detail: "schematic",
		groundTones: { enabled: !1 },
		waterMirror: { enabled: !1 }
	},
	palette: {
		bg: "#d8c8a6",
		ink: "#1d2329",
		accent: "#8a4a1f",
		ramp: [
			"#efe4c8",
			"#dcc39a",
			"#c79f6c",
			"#a97a45"
		]
	},
	fonts: {
		ui: "'Inter TimeWalk', Inter, system-ui, sans-serif",
		display: "'Cormorant Garamond', Georgia, serif",
		mono: "'Inter TimeWalk', Inter, system-ui, sans-serif",
		labels: ["Noto Sans Regular"]
	},
	ui: {
		"surface-map": "#d8c8a6",
		"surface-base": "#f6f0e3",
		"surface-panel": "rgba(251, 247, 238, 0.94)",
		"surface-raised": "#fffaf0",
		"surface-selected": "rgba(29, 60, 120, 0.10)",
		"border-default": "#e2d6c1",
		"border-strong": "#cdb994",
		"text-primary": "#2a211a",
		"text-secondary": "#6b5d50",
		"text-muted": "#6b5d50",
		"accent-primary": "#1d3c78",
		"accent-graphic": "#1d3c78",
		"accent-secondary": "#b5643c",
		focus: "#956700"
	},
	sky: {
		day: {
			sky: "#e9dfc8",
			horizon: "#efe6d2",
			fog: "#e2d5b8"
		},
		golden: {
			sky: "#efe6d2",
			horizon: "#f2d9a8",
			fog: "#efe6d2"
		},
		night: {
			sky: "#2a211a",
			horizon: "#4a3c2e",
			fog: "#2a211a"
		},
		"atmosphere-blend": .6
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .18 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#d8c8a6" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#7f9fa6" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#7f9fa6" }
			},
			{
				match: "^highway_",
				paint: { "line-color": "#f6eedc" }
			},
			{
				match: "^railway",
				paint: { "line-color": "#cdb994" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#5d5146",
					"text-halo-color": "#f6f0e3"
				}
			},
			{
				match: "^building",
				paint: { "fill-opacity": 0 }
			},
			{
				match: "^(highway-name-path|highway-name-minor)",
				paint: {},
				layout: { visibility: "none" }
			},
			{
				match: "^(highway-shield|road_shield|highway-shield-non-us|highway-shield-us-interstate)",
				paint: {},
				layout: { visibility: "none" }
			},
			{
				match: "^highway-name",
				paint: {},
				layout: {
					"text-pitch-alignment": "map",
					"text-rotation-alignment": "map",
					"symbol-spacing": 900,
					"text-padding": 40
				}
			},
			{
				match: "^(poi|airport|place_other|place_village|place_suburb|housenumber)",
				paint: {},
				layout: { visibility: "none" }
			},
			{
				match: "^(landcover|landuse|park|wood|grass|green|residential|aeroway|pitch|cemetery|hospital|school|industrial|commercial)",
				paint: {
					"fill-opacity": 0,
					"line-opacity": 0
				}
			},
			{
				match: "(landcover|landuse|park|wood|grass|residential)",
				paint: { "fill-opacity": 0 }
			},
			{
				match: "^(highway_minor|highway_path|highway_area|pedestrian|road_area)",
				paint: {
					"line-opacity": .75,
					"line-color": "#efe5cf",
					"fill-color": "#efe5cf"
				}
			}
		]
	},
	effects: [],
	street: {
		lanes: !1,
		crossings: !1,
		markingOpacity: 0
	}
}, ic = {
	id: "oras-noaptea",
	extends: "noapte",
	mode: "dark",
	name: {
		ro: "Orasul noaptea",
		en: "City at night"
	},
	group: "propuse",
	palette: {
		bg: "#040e14",
		ink: "#d2ffff",
		accent: "#00f6ff",
		ramp: [
			"#0c2a3a",
			"#1f6f86",
			"#39a9ff",
			"#ffd166"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#040e14" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#0a2430" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#0b1a16" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#07141b" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#1d3b45" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#1d3b45" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#2d5a66" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#040e14" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#a9d9dc",
					"text-halo-color": "#040e14"
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#02070c",
			horizon: "#0f2a3a",
			fog: "#040e14"
		},
		golden: {
			sky: "#1a3550",
			horizon: "#ffd166",
			fog: "#3a3a3a"
		},
		day: {
			sky: "#2f5b7d",
			horizon: "#8ec5d6",
			fog: "#4e6f86"
		},
		"atmosphere-blend": .9
	},
	lights: { floor: 1 },
	fx: {
		bloom: {
			enabled: !0,
			strength: .7,
			radius: .5,
			threshold: .25
		},
		windows: {
			glow: .55,
			coolShare: .18
		},
		lamps: {
			poolOpacity: .22,
			head: 1
		},
		edges: {
			color: "#4fa3b4",
			opacity: .55
		},
		lightMap: { color: "#ffd9a0" }
	},
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes",
		"windows",
		"traffic",
		"lamps"
	]
}, ac = {
	id: "particule-noapte",
	extends: "noapte",
	mode: "dark",
	name: {
		ro: "Particule (noapte)",
		en: "Particles (night)"
	},
	group: "propuse",
	about: "the minimal dark base for a point cloud made of the orthophoto's pixels. A new day starts from a minimal theme, every effect off, opt-in with a reason. From noapte only the dark ground and the faint water and roads stay (the context outside the cloud); every inherited effect is off (effects: [], no street halo, traffic, lamps or windows); all labels and the 2D buildings are hidden (the points ARE the city: nothing drawn over them); no relief (the cloud carries its own GLO-30 heights; MapLibre's terrain under it would lift the sheet twice). The one effect on is fx.pixelCloud, set by the story's steps (reason: the day's subject).",
	palette: {
		bg: "#05080b",
		ink: "#e6eef2",
		accent: "#f0e442",
		ramp: [
			"#6b6f76",
			"#56b4e9",
			"#009e73",
			"#f0e442"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#05080b" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#0a1820" }
			},
			{
				match: "^(landuse_park|landcover_wood|landuse_residential)$",
				paint: { "fill-color": "#070c10" }
			},
			{
				match: "^building",
				layout: { visibility: "none" },
				paint: {}
			},
			{
				match: "_label|^label_|^highway-name|^highway_name|^airport|^place_|^poi|_name|shield|^housenumber|^water_name|^aeroway|^boundary",
				paint: {},
				layout: { visibility: "none" }
			}
		]
	},
	effects: [],
	fx: {}
}, oc = {
	id: "pastel",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Pastel",
		en: "Pastel"
	},
	group: "propuse",
	palette: {
		bg: "#efe7d8",
		ink: "#33363b",
		accent: "#c4663a",
		ramp: [
			"#cbd9e4",
			"#98afb9",
			"#6f8b97",
			"#4f6f7d"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .08 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#efe7d8" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#e8dfcd" }
			},
			{
				match: "^(park|landcover_wood)$",
				paint: { "fill-color": "#a1c97f" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#92a9b3" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#92a9b3" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#f7f2e8" }
			},
			{
				match: "^(highway_minor|highway_major_subtle|highway_motorway_subtle)$",
				paint: { "line-color": "#61626a" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#61626a" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#f7f2e8" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#33363b",
					"text-halo-color": "#efe7d8"
				}
			}
		]
	},
	ui: {
		"surface-map": "#efe7d8",
		"surface-base": "#f6f1e8",
		"surface-panel": "rgba(246, 241, 232, 0.96)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(196, 102, 58, 0.14)",
		"border-default": "#d6ccb9",
		"border-strong": "#7d7262",
		"text-primary": "#33363b",
		"text-secondary": "#4a4d52",
		"text-muted": "#5f5a50",
		"accent-primary": "#8f4523",
		"accent-graphic": "#b45a30",
		"accent-secondary": "#4f6f7d",
		sun: "#a8662a",
		system: "#4f6f7d",
		life: "#4c7a2c",
		sea: "#4f6f7d",
		positive: "#3f6f3a",
		warning: "#8b5a00",
		danger: "#9f363e",
		focus: "#4f6f7d",
		"glow-sun": "0 0 0 3px rgba(168, 102, 42, 0.18)",
		"glow-system": "0 0 0 3px rgba(79, 111, 125, 0.18)"
	},
	sky: {
		night: {
			sky: "#2a3242",
			horizon: "#4a4f5a",
			fog: "#3a404c"
		},
		golden: {
			sky: "#cbd9e4",
			horizon: "#f2dcc0",
			fog: "#efe3d0"
		},
		day: {
			sky: "#cbd9e4",
			horizon: "#e3e8e6",
			fog: "#efe7d8"
		},
		"atmosphere-blend": .2
	},
	street: {
		asphalt: "#61626a",
		footway: "#f2ece0",
		kerb: "#cfc5b2",
		marking: "#f7f2e8",
		grain: 0
	},
	effects: ["carriageways", "suburb-boxes"],
	fx: {
		light: {
			dayIntensity: .55,
			dayGain: .4
		},
		edges: {
			enabled: !0,
			color: "#7d7262",
			opacity: .35
		},
		fog: {
			groundBlend: .1,
			horizonBlend: .7,
			skyHorizonBlend: .3
		},
		hillshade: { exaggeration: .12 },
		extrusion: {
			opacity: 1,
			verticalGradient: !1,
			mode: "mono",
			color: "#a49987",
			unknownColor: "#b3a998"
		},
		clouds: {
			style: "slabs",
			mode: "sprite",
			coverage: .35,
			opacity: .5
		}
	}
}, sc = {
	id: "pen-paper",
	extends: "foaie",
	mode: "light",
	name: {
		ro: "Peniță și hârtie",
		en: "Pen and paper"
	},
	group: "propuse",
	palette: {
		bg: "#cbc8bd",
		ink: "#4a4740",
		accent: "#a8471f",
		ramp: [
			"#cbc8bd",
			"#9b988f",
			"#78756c",
			"#a8471f"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#c5c2b7" }
			},
			{
				match: "^park$",
				paint: {
					"fill-color": "#b5bc98",
					"fill-outline-color": "#b5bc98"
				}
			},
			{
				match: "^landcover_wood$",
				paint: {
					"fill-color": "#b5bc98",
					"fill-outline-color": "#b5bc98"
				}
			},
			{
				match: "^landcover_grass$",
				paint: {
					"fill-color": "#b5bc98",
					"fill-outline-color": "#b5bc98"
				}
			},
			{
				match: "^landuse_residential$",
				paint: {
					"fill-color": "#c4c0b4",
					"fill-outline-color": "#c4c0b4"
				}
			},
			{
				match: "^landcover_ice_shelf$",
				paint: { "fill-color": "#c5c2b7" }
			},
			{
				match: "^landcover_glacier$",
				paint: { "fill-color": "#c5c2b7" }
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#aabbc2",
					"fill-outline-color": "#aabbc2"
				}
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#8fa9b8" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#8f8878",
					"fill-outline-color": "#8f8878",
					"fill-opacity": .95
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#9a968d" }
			},
			{
				match: "^highway_minor$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^highway_major_casing$",
				paint: { "line-color": "#c5c2b7" }
			},
			{
				match: "^highway_major_inner$",
				paint: { "line-color": "#4a4740" }
			},
			{
				match: "^highway_major_subtle$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^highway_motorway_casing$",
				paint: { "line-color": "#c5c2b7" }
			},
			{
				match: "^highway_motorway_inner$",
				paint: { "line-color": "#4a4740" }
			},
			{
				match: "^highway_motorway_subtle$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^highway_motorway_bridge_casing$",
				paint: { "line-color": "#c5c2b7" }
			},
			{
				match: "^highway_motorway_bridge_inner$",
				paint: { "line-color": "#4a4740" }
			},
			{
				match: "^tunnel_motorway_casing$",
				paint: { "line-color": "#c5c2b7" }
			},
			{
				match: "^tunnel_motorway_inner$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^railway$",
				paint: { "line-color": "#5a5650" }
			},
			{
				match: "^railway_dashline$",
				paint: { "line-color": "#c5c2b7" }
			},
			{
				match: "^railway_transit$",
				paint: { "line-color": "#5a5650" }
			},
			{
				match: "^railway_transit_dashline$",
				paint: { "line-color": "#c5c2b7" }
			},
			{
				match: "^railway_service$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^railway_service_dashline$",
				paint: { "line-color": "#c5c2b7" }
			},
			{
				match: "^boundary_3$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^boundary_2$",
				paint: { "line-color": "#4a4740" }
			},
			{
				match: "^boundary_disputed$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^aeroway\\-taxiway$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^aeroway\\-runway\\-casing$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^aeroway\\-area$",
				paint: {
					"fill-color": "#c5c2b7",
					"fill-outline-color": "#c5c2b7"
				}
			},
			{
				match: "^aeroway\\-runway$",
				paint: { "line-color": "#c5c2b7" }
			},
			{
				match: "^road_area_pier$",
				paint: {
					"fill-color": "#c5c2b7",
					"fill-outline-color": "#c5c2b7"
				}
			},
			{
				match: "^road_pier$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^waterway_line_label$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^water_name_point_label$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^water_name_line_label$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-name\\-path$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-name\\-minor$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-name\\-major$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-shield\\-non\\-us$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-shield\\-us\\-interstate$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^road_shield_us$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^airport$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_other$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_village$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_town$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_state$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_city$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_city_capital$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_country_3$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7",
					"text-halo-width": 1.2
				}
			},
			{
				match: "^label_country_2$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7",
					"text-halo-width": 1.2
				}
			},
			{
				match: "^label_country_1$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#c5c2b7",
					"text-halo-width": 1.2
				}
			},
			{
				match: "^(waterway_line_label|water_name_point_label|water_name_line_label)$",
				paint: { "text-halo-color": "rgba(255,255,255,0.8)" }
			}
		]
	},
	fonts: {
		ui: "'EB Garamond', Georgia, serif",
		display: "'EB Garamond', Georgia, serif",
		labels: ["EB Garamond Medium"]
	},
	sky: {
		night: {
			sky: "#3a362f",
			horizon: "#6d6962",
			fog: "#4a4740"
		},
		golden: {
			sky: "#e0ddd3",
			horizon: "#e8e5db",
			fog: "#dad7cc"
		},
		day: {
			sky: "#e0ddd3",
			horizon: "#e8e5db",
			fog: "#dad7cc"
		},
		"atmosphere-blend": .6
	},
	fx: {
		atmosphere: {
			rimA: "#a8a398",
			rimB: "#a8a398",
			power: 4,
			intensity: .25,
			width: 1.03,
			clouds: 0,
			cloudTurn: 0,
			nightRim: .15,
			mie: 0,
			lightsGlow: 0,
			skyMap: !1
		},
		hillshade: {
			shadow: "#4a4740",
			highlight: "#e4e1d7",
			accent: "#6d6962",
			module: .3
		},
		drawn: {
			enabled: !0,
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
			greenColor: "#a9ad74",
			treesAsSigns: !0,
			treeOutline: !1,
			roadsEven: !0
		}
	}
}, cc = {
	id: "pen-paper-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Peniță și hârtie (original)",
		en: "Pen and paper (original)"
	},
	group: "propuse",
	palette: {
		bg: "#cbc8bd",
		ink: "#4a4740",
		accent: "#a8471f",
		ramp: [
			"#cbc8bd",
			"#9b988f",
			"#78756c",
			"#a8471f"
		]
	},
	fonts: {
		ui: "'EB Garamond', Georgia, serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["EB Garamond Medium"],
		display: "'EB Garamond', Georgia, serif"
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .22 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#cbc8bd" }
			},
			{
				match: "^park$",
				paint: {
					"fill-color": "#b5bc98",
					"fill-outline-color": "#b5bc98"
				}
			},
			{
				match: "^landcover_wood$",
				paint: {
					"fill-color": "#b5bc98",
					"fill-outline-color": "#b5bc98"
				}
			},
			{
				match: "^landcover_grass$",
				paint: {
					"fill-color": "#b5bc98",
					"fill-outline-color": "#b5bc98"
				}
			},
			{
				match: "^landuse_residential$",
				paint: {
					"fill-color": "#c4c0b4",
					"fill-outline-color": "#c4c0b4"
				}
			},
			{
				match: "^landcover_ice_shelf$",
				paint: { "fill-color": "#cbc8bd" }
			},
			{
				match: "^landcover_glacier$",
				paint: { "fill-color": "#cbc8bd" }
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#aabbc2",
					"fill-outline-color": "#aabbc2"
				}
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#8fa9b8" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#8f8878",
					"fill-outline-color": "#8f8878",
					"fill-opacity": .95
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#9a968d" }
			},
			{
				match: "^highway_minor$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^highway_major_casing$",
				paint: { "line-color": "#cbc8bd" }
			},
			{
				match: "^highway_major_inner$",
				paint: { "line-color": "#4a4740" }
			},
			{
				match: "^highway_major_subtle$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^highway_motorway_casing$",
				paint: { "line-color": "#cbc8bd" }
			},
			{
				match: "^highway_motorway_inner$",
				paint: { "line-color": "#4a4740" }
			},
			{
				match: "^highway_motorway_subtle$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^highway_motorway_bridge_casing$",
				paint: { "line-color": "#cbc8bd" }
			},
			{
				match: "^highway_motorway_bridge_inner$",
				paint: { "line-color": "#4a4740" }
			},
			{
				match: "^tunnel_motorway_casing$",
				paint: { "line-color": "#cbc8bd" }
			},
			{
				match: "^tunnel_motorway_inner$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^railway$",
				paint: { "line-color": "#5a5650" }
			},
			{
				match: "^railway_dashline$",
				paint: { "line-color": "#cbc8bd" }
			},
			{
				match: "^railway_transit$",
				paint: { "line-color": "#5a5650" }
			},
			{
				match: "^railway_transit_dashline$",
				paint: { "line-color": "#cbc8bd" }
			},
			{
				match: "^railway_service$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^railway_service_dashline$",
				paint: { "line-color": "#cbc8bd" }
			},
			{
				match: "^boundary_3$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^boundary_2$",
				paint: { "line-color": "#4a4740" }
			},
			{
				match: "^boundary_disputed$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^aeroway\\-taxiway$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^aeroway\\-runway\\-casing$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^aeroway\\-area$",
				paint: {
					"fill-color": "#cbc8bd",
					"fill-outline-color": "#cbc8bd"
				}
			},
			{
				match: "^aeroway\\-runway$",
				paint: { "line-color": "#cbc8bd" }
			},
			{
				match: "^road_area_pier$",
				paint: {
					"fill-color": "#cbc8bd",
					"fill-outline-color": "#cbc8bd"
				}
			},
			{
				match: "^road_pier$",
				paint: { "line-color": "#6d6962" }
			},
			{
				match: "^waterway_line_label$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^water_name_point_label$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^water_name_line_label$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-name\\-path$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-name\\-minor$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-name\\-major$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-shield\\-non\\-us$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway\\-shield\\-us\\-interstate$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^road_shield_us$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^airport$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_other$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_village$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_town$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_state$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_city$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_city_capital$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_country_3$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#cbc8bd",
					"text-halo-width": 1.2
				}
			},
			{
				match: "^label_country_2$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#cbc8bd",
					"text-halo-width": 1.2
				}
			},
			{
				match: "^label_country_1$",
				paint: {
					"text-color": "#4a4740",
					"text-halo-color": "#cbc8bd",
					"text-halo-width": 1.2
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#3a362f",
			horizon: "#6d6962",
			fog: "#4a4740"
		},
		golden: {
			sky: "#e0ddd3",
			horizon: "#e8e5db",
			fog: "#dad7cc"
		},
		day: {
			sky: "#e0ddd3",
			horizon: "#e8e5db",
			fog: "#dad7cc"
		},
		"atmosphere-blend": .6
	},
	street: {
		asphalt: "#7a7d80",
		footway: "#d3cfc5",
		kerb: "#e9e5da",
		marking: "#f6f4ec",
		markingOpacity: .85,
		grain: .35,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {},
	effects: [
		"carriageways",
		"traffic",
		"suburb-boxes"
	],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(247, 250, 251, 0.97)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(10, 138, 168, 0.10)",
		"border-default": "#cfdce1",
		"border-strong": "#8fa6ae",
		"text-primary": "#06141b",
		"text-secondary": "#3f5661",
		"text-muted": "#55707b",
		"accent-primary": "#0b6f86",
		"accent-graphic": "#0a8aa8",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#4e6412",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#0a8aa8",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)"
	},
	fx: {
		extrusion: {
			mode: "mono",
			color: "#bbb8ad",
			unknownColor: "#b0ada2",
			verticalGradient: !0,
			opacity: .9
		},
		edges: {
			color: "#4a4740",
			opacity: .35
		},
		light: {
			dayIntensity: .15,
			dayGain: .1,
			minAltitude: 45,
			neutral: !0
		},
		hillshade: {
			opacity: .3,
			shadow: "#4a4740",
			highlight: "#e4e1d7",
			accent: "#6d6962",
			module: .3
		},
		atmosphere: {
			rimA: "#a8a398",
			rimB: "#a8a398",
			power: 4,
			intensity: .25,
			width: 1.03,
			clouds: 0,
			cloudTurn: 0,
			nightRim: .15,
			mie: 0,
			lightsGlow: 0,
			skyMap: !1
		},
		drawn: {
			enabled: !0,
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
			greenColor: "#a9ad74",
			treesAsSigns: !0,
			treeOutline: !1,
			roadsEven: !0
		}
	},
	hidden: !0
}, lc = {
	id: "realism-detail",
	extends: "realism-today",
	mode: "light",
	name: {
		ro: "Realism, detaliu",
		en: "Realism, detail"
	},
	palette: {
		bg: "#e8e2d4",
		ink: "#1d2329",
		accent: "#8a4a1f",
		ramp: [
			"#e6dfd0",
			"#cdb892",
			"#9a8a66",
			"#6e5a3e"
		]
	},
	fx: {
		buildingDetail: {
			enabled: !0,
			parapet: "flat",
			parapetHeight: .9,
			parapetWidth: .3,
			cornice: .25,
			corniceHeight: .35,
			palette: "decorative",
			clutter: .5,
			near: 1500,
			minZoom: 15.5
		},
		roofs: {
			enabled: !0,
			parts: !0,
			tagColours: !0,
			color: "#b4633f",
			textures: !0,
			textureScale: 2,
			textureStrength: .8
		},
		realFacade: {
			recess: .26,
			ao: .36,
			aoHeight: 18,
			contact: .3,
			roofTone: .18,
			cornice: .6
		},
		extrusion: {
			contactShadow: .4,
			contactWidth: 7
		},
		sunShadows: {
			opacity: .46,
			softness: 1.2
		},
		light: {
			hemiIntensity: .46,
			rakingBoost: .3
		},
		farFocus: { enabled: !1 }
	}
}, uc = {
	id: "realism-detail-noapte",
	extends: "realism-today-noapte",
	mode: "dark",
	name: {
		ro: "Realism, detaliu, noaptea",
		en: "Realism, detail, at night"
	},
	group: "propuse",
	palette: {
		bg: "#0b1118",
		ink: "#e9e4d8",
		accent: "#e0b25a",
		ramp: [
			"#2a2f36",
			"#3d4048",
			"#55545a",
			"#e0b25a"
		]
	},
	fx: {
		buildingDetail: {
			enabled: !0,
			parapet: "flat",
			parapetHeight: .9,
			parapetWidth: .3,
			cornice: .25,
			corniceHeight: .35,
			palette: "decorative",
			clutter: .5,
			near: 1500,
			minZoom: 15.5
		},
		roofs: {
			enabled: !0,
			parts: !0,
			tagColours: !0,
			color: "#4a3328",
			textures: !0,
			textureScale: 2,
			textureStrength: .8
		},
		realFacade: {
			recess: .26,
			contact: .3,
			cornice: .6
		}
	}
}, dc = {
	id: "realism-facades",
	extends: "realism-detail",
	mode: "light",
	name: {
		ro: "Realism, fațade New York",
		en: "Realism, New York facades"
	},
	palette: {
		bg: "#e8e2d4",
		ink: "#1d2329",
		accent: "#8a4a1f",
		ramp: [
			"#e6dfd0",
			"#cdb892",
			"#9a8a66",
			"#6e5a3e"
		]
	},
	sky: {
		night: {
			sky: "#060c1a",
			horizon: "#182640",
			fog: "#0c1424"
		},
		golden: {
			sky: "#2c568c",
			horizon: "#ebd1b5",
			fog: "#dcc5ae"
		},
		day: {
			sky: "#225ea8",
			horizon: "#c8dff5",
			fog: "#c6dcf2"
		}
	},
	fx: {
		facadeShader: {
			enabled: !0,
			colour: 1,
			brick: 1,
			soot: 1,
			beltEvery: 6,
			sash: 1,
			ac: .12,
			grime: 1,
			party: 1,
			roof: 1,
			mechEvery: 16,
			towers: 0
		},
		windows: {
			spacing: 2.6,
			storey: 3.7,
			width: 1.3,
			height: 2.146,
			sill: .777
		},
		realFacade: {
			groundFloor: 0,
			plinth: 0,
			cornice: 0,
			ao: .56,
			aoHeight: 68,
			contact: .22,
			bounce: .25
		},
		buildingDetail: {
			parapet: "tagged",
			corniceHeight: .55,
			palette: "real",
			clutter: .35
		},
		light: {
			hemiSky: "#aad2ff",
			hemiGround: "#b89678"
		},
		grade: {
			lut: "film-day",
			exposure: 1,
			warmth: .19,
			vignette: .12
		}
	}
}, fc = {
	id: "realism-facades-noapte",
	extends: "realism-detail-noapte",
	mode: "dark",
	name: {
		ro: "Realism, fațade New York, noaptea",
		en: "Realism, New York facades, at night"
	},
	group: "propuse",
	palette: {
		bg: "#0b1118",
		ink: "#e9e4d8",
		accent: "#d9d4c7",
		ramp: [
			"#2a2f36",
			"#3d4048",
			"#55545a",
			"#e0b25a"
		]
	},
	sky: { night: {
		sky: "#060c1a",
		horizon: "#182640",
		fog: "#0c1424"
	} },
	fx: {
		facadeShader: {
			enabled: !0,
			colour: 1,
			brick: 1,
			soot: 1,
			beltEvery: 6,
			sash: 1,
			ac: .12,
			grime: 1,
			party: 1,
			roof: 1,
			mechEvery: 16,
			towers: 0
		},
		windows: {
			spacing: 2.6,
			storey: 3.7,
			width: 1.3,
			height: 2.146,
			sill: .777
		},
		realFacade: {
			groundFloor: 0,
			plinth: 0,
			cornice: 0,
			ao: .56,
			aoHeight: 68,
			contact: .22
		},
		buildingDetail: {
			parapet: "tagged",
			cornice: .25,
			corniceHeight: .55,
			palette: "real",
			clutter: .35
		},
		light: {
			hemiSky: "#263a62",
			hemiGround: "#382e36"
		},
		grade: {
			lut: "film-night",
			exposure: 1.04,
			warmth: -.19,
			vignette: .12
		}
	}
}, pc = {
	id: "realism-future",
	extends: "realism-today",
	mode: "light",
	name: {
		ro: "Realism, viitorul",
		en: "Realism, the future"
	},
	group: "propuse",
	palette: {
		bg: "#e8e2d4",
		ink: "#1d2329",
		accent: "#3f6a2a",
		ramp: [
			"#e6dfd0",
			"#cdb892",
			"#9a8a66",
			"#6e5a3e"
		]
	},
	ui: {
		"surface-map": "#e3ddd0",
		"surface-base": "#f1ece2",
		"surface-panel": "rgba(246, 242, 234, 0.96)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(63, 106, 42, 0.10)",
		"border-default": "#d3cbbb",
		"border-strong": "#8f8778",
		"text-primary": "#1d2329",
		"text-secondary": "#4a4f55",
		"text-muted": "#5e6268",
		"accent-primary": "#3f6a2a",
		"accent-graphic": "#3f6a2a",
		"accent-secondary": "#2f5f8a",
		sun: "#9a6a12",
		system: "#2f5f8a",
		life: "#3f5a1c",
		sea: "#2f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#b51a2b",
		focus: "#3f6a2a",
		"glow-sun": "0 0 0 3px rgba(154, 106, 18, 0.18)",
		"glow-system": "0 0 0 3px rgba(63, 106, 42, 0.18)"
	},
	fx: {
		facadePlants: {
			enabled: !0,
			real3d: !0,
			share: .8,
			density: 1,
			trail: 1.6
		},
		roofGarden: {
			enabled: !0,
			cover: .95,
			trees: 1.4
		},
		roofSolar: { enabled: !0 },
		clouds: {
			mode: "sprite",
			style: "puffs",
			source: "auto",
			sky: "fair",
			altitude: 1800,
			size: 1800,
			opacity: .7,
			rim: 1.3,
			shadows: .35,
			color: "#fff6ea"
		},
		grade: {
			tone: "agx",
			toneExposure: 1.3,
			toneMix: .7,
			suppressGreen: .1,
			lut: "day-photo",
			live: !0,
			vignette: .1
		},
		fogHeight: {
			density: .0012,
			sunGlow: .6
		},
		light: { hemiIntensity: .45 }
	}
}, mc = {
	id: "realism-max",
	extends: "realism-facades",
	mode: "light",
	name: {
		ro: "Realism maxim",
		en: "Maximum realism"
	},
	palette: {
		bg: "#e8e2d4",
		ink: "#1d2329",
		accent: "#8a4a1f",
		ramp: [
			"#e6dfd0",
			"#cdb892",
			"#9a8a66",
			"#6e5a3e"
		]
	},
	fx: {
		detail: "max",
		realismMax: {
			relief: 1,
			plaster: .6,
			splash: .6,
			streaks: .7,
			wetness: .75,
			tar: 1,
			oil: 1,
			gum: .35,
			wetSource: "real"
		}
	}
}, hc = {
	id: "realism-max-cluj",
	extends: "realism-max",
	mode: "light",
	name: {
		ro: "Realism maxim, Cluj",
		en: "Maximum realism, Cluj"
	},
	about: "the colours measured as medians on the photos (roofs, facades, paving, stone, under an overcast sky) and lifted to a plausible albedo for the clip's real Sun, the hue kept: red clay tile roofs, pastel plastered facades (cream, straw yellow, salmon, ochre, beige), grey metal domes, St Michael's beige-grey sandstone and dark red tile; the facade shader technique (windows, surrounds, stucco) with this palette, no exposed brick. The ground under the square in the grey of its granite setts (OSM surface=sett; the street layer has no sett texture yet). The mapped trees round the square as 3D trees (EZ-Tree, fx.streetTrees, OSM points only, no illustrative rows; heights 14-20 m illustrative). No path outlines drawn over the paving from zoom 17. Their walls and roofs from the same measured palette (plaster, stone, grey metal domes, tile), illustrative. The trees cast no round blots; the buildings' shadows stay. No shrubs round the statue, the green strip as it is. The discreet neighborhood names in #5d6167, 4.7:1 on the paper, the same gray family.",
	palette: {
		bg: "#e6dfd2",
		ink: "#1d2329",
		accent: "#8a4a1f",
		ramp: [
			"#efe4c8",
			"#dcc39a",
			"#c79f6c",
			"#a97a45"
		]
	},
	fx: {
		labels: { color: "#5d6167" },
		facadeShader: {
			colour: 0,
			brick: 0,
			soot: .15,
			grime: .2,
			party: 0,
			roof: 0,
			ac: 0,
			mechEvery: 0
		},
		roofs: {
			color: "#a0614f",
			vary: 1
		},
		maquettes: {
			walls: {
				"sf-mihail": "#b3a58c",
				"matei-corvin-placeholder": "#c4bba9",
				"catedrala-ortodoxa": "#ddd0b6",
				"teatrul-national": "#e3cfb0",
				"bastionul-croitorilor": "#b3a58c",
				"biserica-reformata": "#c4bba9"
			},
			roofs: {
				"sf-mihail": "#7a4a3e",
				"catedrala-ortodoxa": "#8a8d8f",
				"teatrul-national": "#8a8d8f",
				"bastionul-croitorilor": "#a0614f",
				"biserica-reformata": "#7a4a3e"
			},
			show: [
				"matei-corvin-placeholder",
				"teren-bollard_row-1",
				"teren-planter-*",
				"teren-street_lamp-*",
				"teren-step_edge-1",
				"osm-*"
			]
		},
		paving: { enabled: !0 },
		streetTrees: {
			enabled: !0,
			real: ["osm"],
			classes: [],
			centre: [23.5898, 46.7697],
			radius: 220,
			height: [14, 20],
			max: 120,
			autumn: .85
		},
		palettePerBuilding: {
			enabled: !0,
			colors: [
				"#e8dcae",
				"#e3cfb0",
				"#e2b49a",
				"#d6ad6b",
				"#ddd0b6",
				"#e9dfc4",
				"#e6c8a6",
				"#efe9dc"
			]
		},
		cityTrees: { color: "#b39a52" },
		cycleLanes: { enabled: !0 },
		sunShadows: {
			trees: !1,
			dapple: 0
		},
		waterMirror: { flow: .33 }
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#a39f98" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#5f7d8c" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#5f7d8c" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#d9d2c4",
					"fill-outline-color": "#c4bcac"
				}
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#8a8c8e" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#7f8284" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#6a6c6e" }
			},
			{
				match: "^railway",
				paint: { "line-color": "#7a7570" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#32363b",
					"text-halo-color": "#efeae0"
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-opacity": [
					"interpolate",
					["linear"],
					["zoom"],
					16,
					.9,
					17,
					0
				] }
			},
			{
				match: "^label_city$",
				paint: {},
				minzoom: 5,
				maxzoom: 12
			},
			{
				match: "^label_town$",
				paint: {},
				minzoom: 8,
				maxzoom: 13
			},
			{
				match: "^label_village$",
				paint: {},
				minzoom: 10,
				maxzoom: 15
			},
			{
				match: "^(water_name_line_label|waterway_line_label)$",
				paint: {},
				minzoom: 12
			},
			{
				match: "^water_name_point_label$",
				paint: {},
				minzoom: 15
			},
			{
				match: "^highway-name-major$",
				paint: {},
				minzoom: 15
			},
			{
				match: "^(label_other|airport|highway-shield-non-us|highway-shield-us-interstate|road_shield_us|poi.*)$",
				paint: {},
				layout: { visibility: "none" }
			}
		]
	}
}, gc = {
	id: "realism-max-cluj-alb",
	extends: "realism-max-cluj",
	mode: "light",
	name: {
		ro: "Realism maxim Cluj, alb",
		en: "Maximum realism Cluj, white"
	},
	group: "propuse",
	palette: {
		bg: "#e6dfd2",
		ink: "#1d2329",
		accent: "#8a4a1f",
		ramp: [
			"#efe4c8",
			"#dcc39a",
			"#c79f6c",
			"#a97a45"
		]
	},
	about: "the same theme on a near-white ground, so the official flood's blues read: ground #f7f5f1, land cover a touch darker, roads and rail light gray, water pale gray-blue (the flood's blues stay the only strong color), hillshade 0.1, labels gray on white halos. Only the wide flood steps; the close-up keeps the realistic theme.",
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .1 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#f7f5f1" }
			},
			{
				match: "^(landcover|landuse|park)",
				paint: {
					"fill-color": "#f1efea",
					"fill-opacity": .6
				}
			},
			{
				match: "^water$",
				paint: { "fill-color": "#c3ced4" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#c3ced4" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#ebe7e0",
					"fill-outline-color": "#ddd8cf"
				}
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#dedcd8" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#d6d4d0" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#cac8c4" }
			},
			{
				match: "^railway",
				paint: { "line-color": "#d2ccc5" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#5a5e63",
					"text-halo-color": "#ffffff"
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-opacity": [
					"interpolate",
					["linear"],
					["zoom"],
					16,
					.9,
					17,
					0
				] }
			},
			{
				match: "^label_city$",
				paint: {},
				minzoom: 5,
				maxzoom: 12
			},
			{
				match: "^label_town$",
				paint: {},
				minzoom: 8,
				maxzoom: 13
			},
			{
				match: "^label_village$",
				paint: {},
				minzoom: 10,
				maxzoom: 15
			},
			{
				match: "^(water_name_line_label|waterway_line_label)$",
				paint: {},
				minzoom: 12
			},
			{
				match: "^water_name_point_label$",
				paint: {},
				minzoom: 15
			},
			{
				match: "^highway-name-major$",
				paint: {},
				minzoom: 15
			},
			{
				match: "^(label_other|airport|highway-shield-non-us|highway-shield-us-interstate|road_shield_us|poi.*)$",
				paint: {},
				layout: { visibility: "none" }
			}
		]
	}
}, _c = {
	id: "realism-max-noapte",
	extends: "realism-facades-noapte",
	mode: "dark",
	name: {
		ro: "Realism maxim, noaptea",
		en: "Maximum realism, at night"
	},
	group: "propuse",
	palette: {
		bg: "#0b1118",
		ink: "#e9e4d8",
		accent: "#e0b25a",
		ramp: [
			"#2a2f36",
			"#3d4048",
			"#55545a",
			"#e0b25a"
		]
	},
	fx: {
		detail: "max",
		realismMax: {
			relief: 1,
			plaster: .6,
			splash: .6,
			streaks: .7,
			wetness: .75,
			tar: 1,
			oil: 1,
			gum: .35,
			wetSource: "real"
		}
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: { opacity: .12 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#0e1216" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#0a141c" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#0a141c" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#101814" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#121519" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#1b1f25",
					"fill-outline-color": "#171a1f"
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#1f232a" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#262a30" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#2c3037" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#0e1216" }
			},
			{
				match: "^railway",
				paint: { "line-color": "#2a2c30" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#cfc8ba",
					"text-halo-color": "#0e1216"
				}
			},
			{
				match: "^aeroway\\-(runway|taxiway)",
				paint: { "line-color": "#2a3448" }
			},
			{
				match: "^aeroway\\-area$",
				paint: { "fill-color": "#1f2838" }
			},
			{
				match: "^(landuse_pitch|pitch)$",
				paint: { "fill-color": "#3a403c" }
			}
		]
	},
	sky: { night: {
		sky: "#101a2c",
		horizon: "#2a3a56",
		fog: "#1a2438"
	} }
}, vc = {
	id: "realism-simplified",
	extends: "realism-max-cluj",
	mode: "light",
	name: {
		ro: "Realism simplificat",
		en: "Realism simplified"
	},
	group: "propuse",
	palette: {
		bg: "#e6dfd2",
		ink: "#1d2329",
		accent: "#8a4a1f",
		ramp: [
			"#efe4c8",
			"#dcc39a",
			"#c79f6c",
			"#a97a45"
		]
	},
	fx: {
		detail: "schematic",
		realismMax: { enabled: !1 },
		buildingDetail: { enabled: !1 },
		facadePlants: { enabled: !1 },
		cityTrees: { color: "#b39a52" }
	},
	about: "realism-max-cluj with its colours, light, facades (the facade shader, the pastel per building, the tile roofs) and maquettes kept; only the detail is off: the weathering and wet ground (realismMax), the building details and the facade plants."
}, yc = {
	id: "realism-street-bright",
	extends: "realism-max-noapte",
	mode: "dark",
	name: {
		ro: "Strada luminată, de aproape, noaptea",
		en: "The bright street, up close, at night"
	},
	group: "propuse",
	about: "The class colours are the preset's own (cyberCity.colors); a story's legend takes the same values. The street light reaches the walls (cyberCity.facadeSpill, facadeFall) and their corners and top edges (cyberCity.rim, rimWidth): the cheap version, a tint by the height over the street, not by the distance to a ribbon. A step tunes the curve with its own fx (cyberCity.density, timeScale, gain, spill, floor, bloom.strength, grade.exposure). Traffic, windows, facades and spill are a model, not data.",
	palette: {
		bg: "#121a24",
		ink: "#ece6da",
		accent: "#e8b46a",
		ramp: [
			"#2c323b",
			"#40434b",
			"#58575d",
			"#e8b46a"
		]
	},
	sky: { night: {
		sky: "#121b2c",
		horizon: "#2a3550",
		fog: "#1d2638"
	} },
	fx: {
		cyberCity: {
			enabled: !0,
			mode: "night",
			gain: .9,
			core: .34,
			halo: .42,
			width: 1.6,
			timeScale: 2.2,
			lengthScale: .32,
			tail: 55,
			density: 1.5,
			minPx: 1.5,
			metres: 1,
			lanes: 2,
			laneTint: .35,
			headK: 8,
			pulseTail: 6,
			spill: .5,
			spillReach: 16,
			spillFall: 4.5,
			mist: .05,
			mistColor: "#8a8f9c",
			mistDrift: .35,
			mistScale: 40,
			floor: .035,
			floorColor: "#1a2232",
			colors: {
				main: "#ff7a5c",
				connecting: "#ffc857",
				local: "#5ccfc0"
			},
			facadeSpill: .32,
			facadeFall: 7,
			rim: .22,
			rimWidth: .6,
			lightColor: ""
		},
		windowLights: "on",
		windows: {
			glow: .5,
			coolShare: .12,
			kelvinWarm: 2700,
			shareScale: 1,
			farGain: 1.1
		},
		bloom: {
			enabled: !0,
			strength: .5,
			radius: .7,
			threshold: .7
		},
		bounce: {
			enabled: !0,
			strength: .32,
			band: 9,
			color: "#ffb488"
		},
		lightMap: {
			enabled: !0,
			gain: .6
		},
		contactShadow: {
			enabled: !0,
			strength: .35
		},
		fogHeight: {
			enabled: !0,
			thickness: 60,
			density: .003,
			falloff: 2.2,
			aerial: !0,
			color: "#2a3448",
			glow: "#e0a060",
			glowGain: .32,
			glowFalloff: 3,
			clearNear: 40
		},
		streetSurface: {
			enabled: !0,
			fromZoom: 18.2,
			gloss: 1.1
		},
		light: {
			hemiSky: "#2e4068",
			hemiGround: "#3e3236"
		},
		grade: {
			lut: "film-night",
			exposure: 1,
			warmth: .12,
			vignette: .12,
			grain: .03
		},
		edges: { enabled: !1 },
		cars: { enabled: !1 },
		transit: { enabled: !1 },
		traffic: "off",
		timecode: { enabled: !1 }
	}
}, bc = {
	id: "realism-street-quiet",
	extends: "realism-max-noapte",
	mode: "dark",
	name: {
		ro: "Strada liniștită, de aproape, noaptea",
		en: "The quiet street, up close, at night"
	},
	group: "propuse",
	about: "Dim warm light, a few golden windows (windows.shareScale), a light drawn mist low along the street drifting slowly (cyberCity.mist), one rare slow cycle (cyberCity.density, timeScale), a little warm light on the walls' feet (bounce) and a dark blue-grey least luminance (cyberCity.floor): the street and the buildings stay readable, nothing pure black. The class colours are the preset's own (cyberCity.colors); a story's legend takes the same values. The street light reaches the walls (cyberCity.facadeSpill, facadeFall) and their corners and top edges (cyberCity.rim, rimWidth): the cheap version, a tint by the height over the street, not by the distance to a ribbon. A step tunes the curve with its own fx. The mist and the light level are drawn, a model, not data.",
	palette: {
		bg: "#141b24",
		ink: "#e8e2d6",
		accent: "#d9a860",
		ramp: [
			"#2c3138",
			"#3b3e45",
			"#4e4e54",
			"#d9a860"
		]
	},
	sky: { night: {
		sky: "#141c2b",
		horizon: "#28324a",
		fog: "#1f2737"
	} },
	fx: {
		cyberCity: {
			enabled: !0,
			mode: "night",
			gain: .4,
			core: .12,
			halo: .28,
			width: 1,
			timeScale: .7,
			lengthScale: .4,
			tail: 28,
			density: .1,
			minPx: 1.2,
			metres: .8,
			lanes: 2,
			laneTint: .15,
			headK: 8,
			pulseTail: 4,
			spill: .12,
			spillReach: 9,
			spillFall: 3,
			mist: .2,
			mistColor: "#8c8e96",
			mistDrift: .12,
			mistScale: 30,
			floor: .045,
			floorColor: "#1c2330",
			colors: {
				main: "#ff7a5c",
				connecting: "#ffc857",
				local: "#e8b46a"
			},
			facadeSpill: .1,
			facadeFall: 4,
			rim: .08,
			rimWidth: .45,
			lightColor: "#ffc890"
		},
		windowLights: "on",
		windows: {
			glow: .32,
			coolShare: 0,
			kelvinWarm: 2500,
			shareScale: .3,
			farGain: .8,
			flicker: 0
		},
		bloom: {
			enabled: !0,
			strength: .25,
			radius: .6,
			threshold: .78
		},
		bounce: {
			enabled: !0,
			strength: .14,
			band: 5,
			color: "#ffc890"
		},
		lightMap: {
			enabled: !0,
			gain: .4
		},
		contactShadow: {
			enabled: !0,
			strength: .3
		},
		fogHeight: {
			enabled: !0,
			thickness: 24,
			density: .008,
			falloff: 2.6,
			aerial: !0,
			color: "#2c3342",
			glow: "#c89060",
			glowGain: .2,
			glowFalloff: 3.5,
			clearNear: 0
		},
		streetSurface: {
			enabled: !0,
			fromZoom: 18.2,
			gloss: .7
		},
		realismMax: { wetness: .4 },
		light: {
			hemiSky: "#2a3858",
			hemiGround: "#3a3034"
		},
		grade: {
			lut: "film-night",
			exposure: .86,
			warmth: .16,
			vignette: .2,
			grain: .04
		},
		edges: { enabled: !1 },
		cars: { enabled: !1 },
		transit: { enabled: !1 },
		traffic: "off",
		timecode: { enabled: !1 }
	}
}, xc = {
	id: "realism-today",
	extends: "civic",
	mode: "light",
	name: {
		ro: "Realism, azi",
		en: "Realism, today"
	},
	group: "propuse",
	palette: {
		bg: "#e8e2d4",
		ink: "#1d2329",
		accent: "#8a4a1f",
		ramp: [
			"#e6dfd0",
			"#cdb892",
			"#9a8a66",
			"#6e5a3e"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .3 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#c9c3a6" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#5f7d8c" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#5f7d8c" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#d9d2c4",
					"fill-outline-color": "#c4bcac"
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#d8d1c2" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#8a8c8e" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#7f8284" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#6a6c6e" }
			},
			{
				match: "^railway",
				paint: { "line-color": "#7a7570" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#3a3f45",
					"text-halo-color": "#efeae0"
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#0a1420",
			horizon: "#2a3a4c",
			fog: "#1a2430"
		},
		golden: {
			sky: "#86a3c0",
			horizon: "#f2b56a",
			fog: "#d9c7ae"
		},
		day: {
			sky: "#9fc3df",
			horizon: "#eef1ee",
			fog: "#dfe3e0"
		},
		"atmosphere-blend": .7
	},
	street: {
		asphalt: "#6f7275",
		footway: "#cfc9bd",
		kerb: "#d8d3c8",
		marking: "#f1eee4",
		markingOpacity: .8,
		grain: .45
	},
	effects: [
		"carriageways",
		"traffic",
		"suburb-boxes",
		"windows"
	],
	ui: {
		"surface-map": "#e3ddd0",
		"surface-base": "#f1ece2",
		"surface-panel": "rgba(246, 242, 234, 0.96)",
		"surface-selected": "rgba(138, 74, 31, 0.10)",
		"border-default": "#d3cbbb",
		"border-strong": "#8f8778",
		"text-primary": "#1d2329",
		"text-secondary": "#4a4f55",
		"text-muted": "#5e6268",
		"accent-primary": "#8a4a1f",
		"accent-graphic": "#8a4a1f",
		"accent-secondary": "#2f5f8a",
		sun: "#9a6a12",
		system: "#2f5f8a",
		life: "#3f5a1c",
		sea: "#2f6f82",
		danger: "#b51a2b",
		focus: "#2f5f8a",
		"glow-sun": "0 0 0 3px rgba(154, 106, 18, 0.18)",
		"glow-system": "0 0 0 3px rgba(47, 95, 138, 0.18)"
	},
	fx: {
		detail: "street",
		twilightSky: "full",
		quality: { auto: !0 },
		light: {
			hemiSky: "#9ec5e8",
			hemiGround: "#6b5a44",
			hemiIntensity: .4,
			rakingBoost: .25
		},
		edges: { enabled: !1 },
		extrusion: {
			shader: !0,
			opacity: 1,
			verticalGradient: !0,
			contactShadow: .25,
			contactWidth: 6
		},
		realFacade: {
			enabled: !0,
			typeMix: !0,
			glassFromH: 0,
			groundFloor: 4.2,
			plinth: .6,
			plinthHeight: .9,
			plinthColor: "#6e665c",
			cornice: .5
		},
		aerial: { enabled: !1 },
		contactShadow: { enabled: !0 },
		realismLight: { enabled: !0 },
		sunShadows: {
			enabled: !0,
			softness: 1.5,
			heightField: !0,
			opacity: .38,
			color: "#2c3a5a",
			maxLength: 600,
			trees: !0,
			dapple: .4,
			minAltitude: .5
		},
		groundTones: { enabled: !0 },
		godRays: {
			enabled: !0,
			intensity: .7,
			threshold: .55,
			radius: .5,
			color: "#ffe2b8",
			core: .03,
			halo: .25
		},
		lensFlare: {
			enabled: !0,
			strength: .45
		},
		grade: {
			tone: "agx",
			toneExposure: 1.25,
			toneMix: .7,
			suppressGreen: .2,
			lut: "day-photo",
			live: !0,
			vignette: .14
		},
		fogHeight: {
			enabled: !0,
			base: -1,
			thickness: 280,
			density: .0014,
			falloff: 3.2,
			slices: 10,
			color: "",
			aerial: !0,
			sunGlow: .7,
			sunGlowColor: "#ffd2a0",
			sunGlowPower: 6,
			clearNear: 500
		},
		clouds: {
			mode: "sprite",
			style: "puffs",
			source: "auto",
			sky: "scattered",
			altitude: 1600,
			rim: 1,
			shadows: .3
		},
		cityTrees: { enabled: !0 },
		treeLod: {
			enabled: !0,
			fullPx: 90
		},
		kerbs: { enabled: !0 },
		streetSurface: {
			enabled: !0,
			gloss: 1
		},
		transit: {
			enabled: !0,
			carShare: .35
		},
		cars: {
			enabled: !0,
			realistic: !0,
			share: .35,
			engine: !0,
			exhaust: !0
		},
		waterMirror: {
			enabled: !0,
			sky: "moment",
			mirrorSky: !0,
			reflect: .6,
			blur: .4,
			ripple: .8,
			rippleSize: 1.2,
			shoreFade: 2,
			facadeShade: .7,
			facadeGradient: .5,
			roofLine: .6,
			levelRadius: 1200,
			facadeStretch: 1,
			reachCull: !0,
			facadeLight: "moment"
		},
		bridges: {
			enabled: !0,
			parapets: !0
		},
		grass: {
			ao: .6,
			backscatter: .5
		},
		farFocus: { enabled: !0 },
		bounce: { enabled: !0 },
		rooms: { enabled: !0 },
		lightsOn: { enabled: !0 },
		lightMap: { enabled: !0 },
		maquettes: {
			enabled: !0,
			plaster: !0
		}
	}
}, Sc = {
	id: "realism-today-noapte",
	extends: "realism-today",
	mode: "dark",
	name: {
		ro: "Realism, azi, noaptea",
		en: "Realism, today, at night"
	},
	group: "propuse",
	palette: {
		bg: "#0b1118",
		ink: "#e9e4d8",
		accent: "#e0b25a",
		ramp: [
			"#2a2f36",
			"#3d4048",
			"#55545a",
			"#e0b25a"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: { opacity: .12 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#0e1216" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#0a141c" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#0a141c" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#101814" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#121519" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#1b1f25",
					"fill-outline-color": "#171a1f"
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#1f232a" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#262a30" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#2c3037" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#0e1216" }
			},
			{
				match: "^railway",
				paint: { "line-color": "#2a2c30" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#cfc8ba",
					"text-halo-color": "#0e1216"
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#05090f",
			horizon: "#1c2733",
			fog: "#0e1419"
		},
		golden: {
			sky: "#2a3a52",
			horizon: "#d08a4a",
			fog: "#3a3630"
		},
		day: {
			sky: "#4a6a88",
			horizon: "#9fb6c6",
			fog: "#5a6b78"
		},
		"atmosphere-blend": .85
	},
	street: {
		asphalt: "#1e2226",
		footway: "#2a2d31",
		kerb: "#3a3d42",
		marking: "#8d8a80",
		markingOpacity: .7,
		grain: .3,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 1 },
	effects: [
		"carriageways",
		"traffic",
		"suburb-boxes",
		"windows"
	],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] },
		highContrastVariant: "realism-today"
	},
	ui: {
		"surface-map": "#0b1118",
		"surface-base": "#10161d",
		"surface-panel": "rgba(14, 19, 25, 0.9)",
		"surface-raised": "#1a222b",
		"surface-selected": "rgba(224, 178, 90, 0.12)",
		"border-default": "#2a333d",
		"border-strong": "#56606c",
		"text-primary": "#eee8dc",
		"text-secondary": "#c9c2b4",
		"text-muted": "#a39c8e",
		"accent-primary": "#e0b25a",
		"accent-graphic": "#e0b25a",
		"accent-secondary": "#8fb8e0",
		sun: "#f2b84b",
		focus: "#e0b25a",
		system: "#8fb8e0",
		life: "#b7d98a",
		sea: "#7fb4cf",
		positive: "#8fd3a0",
		warning: "#f2b84b",
		danger: "#ff8a80",
		"glow-sun": "0 0 12px rgba(242, 184, 75, 0.35)",
		"glow-system": "0 0 12px rgba(143, 184, 224, 0.3)"
	},
	fx: {
		windowLights: "on",
		windows: {
			glow: .6,
			coolShare: .25,
			kelvinWarm: 2700,
			kelvinCool: 4100,
			farGain: 1.4
		},
		light: {
			nightIntensity: .38,
			nightColor: "#6f7fb0"
		},
		groundTones: { enabled: !1 },
		godRays: { enabled: !1 },
		lensFlare: { enabled: !1 },
		grade: {
			tone: "agx",
			toneExposure: 1.1,
			toneMix: .6,
			suppressGreen: .1,
			lut: "",
			live: !0,
			vignette: .28,
			grain: .04
		},
		bloom: {
			enabled: !0,
			strength: .55,
			radius: .6,
			threshold: .58
		},
		fogHeight: {
			enabled: !0,
			base: -1,
			thickness: 90,
			density: .005,
			falloff: 2.2,
			slices: 10,
			color: "",
			aerial: !0,
			glow: "#e0a060",
			glowGain: .3,
			glowFalloff: 3,
			sunGlow: 0,
			clearNear: 200
		},
		clouds: {
			mode: "sprite",
			style: "puffs",
			source: "auto",
			sky: "scattered",
			altitude: 1600,
			opacity: .4,
			underlit: !0,
			rim: 0,
			shadows: 0,
			color: "#2a3240"
		},
		lamps: {
			poolOpacity: .2,
			head: 1
		},
		lightMap: {
			enabled: !0,
			color: "#ffd9a0"
		},
		waterMirror: {
			sky: "moment",
			reflect: .7,
			lamps: !0,
			lampsNear: 60,
			reachCull: !0,
			facadeLight: "moment"
		},
		crows: { enabled: !1 },
		farFocus: { enabled: !0 },
		stars: {
			enabled: !0,
			from: -4,
			full: -12,
			glow: .35
		},
		maquettes: {
			enabled: !0,
			plaster: !0
		}
	}
}, Cc = {
	id: "realism-walk-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Realism walk (original)",
		en: "Realism walk (original)"
	},
	group: "propuse",
	palette: {
		bg: "#f1e7d4",
		ink: "#0f2a3a",
		accent: "#e2603c",
		ramp: [
			"#f4ead8",
			"#d8c7a6",
			"#e2603c",
			"#0e7c86"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: 0 },
		overrides: [
			{
				match: "^water$",
				paint: { "fill-color": "#c9dbe8" }
			},
			{
				match: "^park$",
				paint: { "fill-color": "#dcebd6" }
			},
			{
				match: "^railway_transit$",
				paint: {
					"line-color": "#1f6fd1",
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						10,
						1.5,
						16,
						5
					]
				}
			},
			{
				match: "^(waterway_line_label|highway-name-path)$",
				paint: { "text-color": "#6b6b6b" }
			}
		]
	},
	sky: {
		night: {
			sky: "#0a1420",
			horizon: "#2a3a4c",
			fog: "#1a2430"
		},
		golden: {
			sky: "#86a3c0",
			horizon: "#f2b56a",
			fog: "#d9c7ae"
		},
		day: {
			sky: "#a9c8e2",
			horizon: "#eef1ee",
			fog: "#e3e6e3"
		},
		"atmosphere-blend": .7
	},
	street: {
		asphalt: "#6f7275",
		footway: "#cfc9bd",
		kerb: "#d8d3c8",
		marking: "#f1eee4",
		markingOpacity: .8,
		grain: .45,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {},
	effects: [
		"carriageways",
		"traffic",
		"suburb-boxes",
		"windows"
	],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#f1e7d4",
		"surface-base": "#fffdf8",
		"surface-panel": "rgba(255, 253, 248, 0.96)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(14, 124, 134, 0.10)",
		"border-default": "#d9d2c3",
		"border-strong": "#8f8574",
		"text-primary": "#0f2a3a",
		"text-secondary": "#3d5566",
		"text-muted": "#5b6a70",
		"accent-primary": "#0b6b74",
		"accent-graphic": "#e2603c",
		"accent-secondary": "#1f6fd1",
		sun: "#9a6a12",
		system: "#0e7c86",
		life: "#5f7a2e",
		sea: "#1e5a61",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#1f6fd1",
		"glow-sun": "0 0 0 3px rgba(217, 164, 65, 0.22)",
		"glow-system": "0 0 0 3px rgba(14, 124, 134, 0.18)"
	},
	fx: {
		detail: "street",
		twilightSky: "full",
		quality: { auto: !0 },
		light: {
			hemiSky: "#9ec5e8",
			hemiGround: "#6b5a44",
			hemiIntensity: .46,
			rakingBoost: .3,
			dayIntensity: .5,
			dayGain: 0
		},
		edges: {
			enabled: !1,
			opacity: 0
		},
		extrusion: {
			shader: !0,
			opacity: 1,
			verticalGradient: !0,
			contactShadow: .18,
			contactWidth: 5,
			mode: "mono",
			color: "#ffffff",
			unknownColor: "#ffffff"
		},
		realFacade: {
			enabled: !0,
			typeMix: !1,
			glassFromH: 999,
			groundFloor: 4.2,
			plinth: 0,
			plinthHeight: .9,
			plinthColor: "#ffffff",
			cornice: .6,
			recess: .26,
			ao: .2,
			aoHeight: 18,
			contact: .15,
			roofTone: .38,
			materialMix: 0
		},
		aerial: { enabled: !1 },
		contactShadow: { enabled: !0 },
		realismLight: { enabled: !0 },
		sunShadows: {
			enabled: !0,
			softness: 1.6,
			heightField: !0,
			opacity: .22,
			color: "#2c3a5a",
			maxLength: 600,
			trees: !0,
			dapple: .4,
			minAltitude: .5
		},
		groundTones: { enabled: !0 },
		godRays: {
			enabled: !0,
			intensity: .45,
			threshold: .55,
			radius: .5,
			color: "#ffe2b8",
			core: .03,
			halo: .25
		},
		lensFlare: {
			enabled: !0,
			strength: .35,
			disc: 1
		},
		grade: {
			tone: "none",
			toneExposure: 1.25,
			toneMix: 0,
			suppressGreen: .2,
			lut: "",
			live: !1,
			vignette: 0
		},
		fogHeight: {
			enabled: !0,
			base: -1,
			thickness: 280,
			density: .0014,
			falloff: 3.2,
			slices: 10,
			color: "",
			aerial: !0,
			sunGlow: .7,
			sunGlowColor: "#ffd2a0",
			sunGlowPower: 6,
			clearNear: 500
		},
		clouds: {
			mode: "sprite",
			style: "puffs",
			source: "auto",
			sky: "scattered",
			altitude: 180,
			rim: 1,
			shadows: .15,
			opacity: .8,
			underlit: !0,
			drift: 8,
			size: 400,
			thickness: 60
		},
		cityTrees: { enabled: !0 },
		treeLod: {
			enabled: !0,
			fullPx: 90
		},
		kerbs: { enabled: !0 },
		streetSurface: {
			enabled: !0,
			gloss: 1
		},
		transit: {
			enabled: !0,
			carShare: .35
		},
		cars: {
			enabled: !0,
			realistic: !0,
			share: .35,
			engine: !0,
			exhaust: !0
		},
		waterMirror: {
			enabled: !0,
			sky: "moment",
			mirrorSky: !0,
			reflect: .6,
			blur: .4,
			ripple: .8,
			rippleSize: 1.2,
			shoreFade: 2,
			facadeShade: .7,
			facadeGradient: .5,
			roofLine: .6,
			levelRadius: 1200,
			facadeStretch: 1,
			reachCull: !0,
			facadeLight: "moment"
		},
		bridges: {
			enabled: !0,
			parapets: !0
		},
		grass: {
			ao: .6,
			backscatter: .5
		},
		farFocus: { enabled: !1 },
		bounce: { enabled: !0 },
		rooms: { enabled: !0 },
		lightsOn: { enabled: !0 },
		lightMap: { enabled: !0 },
		maquettes: {
			enabled: !0,
			plaster: !0,
			facade: !1
		},
		buildingDetail: {
			enabled: !0,
			parapet: "flat",
			parapetHeight: .9,
			parapetWidth: .3,
			cornice: .25,
			corniceHeight: .35,
			palette: "off",
			clutter: .5,
			near: 1500,
			minZoom: 15.5
		},
		roofs: {
			enabled: !0,
			parts: !0,
			tagColours: !1,
			color: "#b3afa7",
			textures: !1,
			textureScale: 2,
			textureStrength: .8
		},
		roofSolar: { enabled: !1 },
		roofGarden: { enabled: !1 }
	},
	hidden: !0
}, wc = {
	id: "teren-cald",
	extends: "macheta",
	mode: "light",
	name: {
		ro: "Teren cald",
		en: "Warm terrain"
	},
	group: "propuse",
	palette: {
		bg: "#f3ead6",
		ink: "#2f2a22",
		accent: "#a8471f",
		ramp: [
			"#efe3c8",
			"#dcc48a",
			"#b9a46a",
			"#a8471f"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#e9ddc2" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#b8d4e6" }
			},
			{
				match: "^(landcover_wood)$",
				paint: { "fill-color": "#c5d3a8" }
			},
			{
				match: "^(landuse_park|landcover_grass|park)$",
				paint: { "fill-color": "#d5e2c0" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#eadcbf" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#4a4438",
					"text-halo-color": "#f3eee6"
				}
			}
		]
	},
	fx: {
		fieldMosaic: { enabled: !0 },
		cones: {
			enabled: !0,
			color: "#6f7d3e"
		},
		extrusion: {
			mode: "mono",
			color: "#fcfcfc",
			unknownColor: "#f7f3ec",
			verticalGradient: !0,
			opacity: .85,
			contactShadow: .18
		},
		light: {
			dayIntensity: .15,
			dayGain: .1,
			minAltitude: 45
		},
		edges: {
			color: "#b4ab97",
			opacity: .55
		}
	}
}, Tc = {
	id: "teren-cald-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Teren cald (original)",
		en: "Warm terrain (original)"
	},
	group: "propuse",
	palette: {
		bg: "#f3ead6",
		ink: "#2f2a22",
		accent: "#a8471f",
		ramp: [
			"#efe3c8",
			"#dcc48a",
			"#b9a46a",
			"#a8471f"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .18 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#efe3c8" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#b8d4e6" }
			},
			{
				match: "^(landcover_wood)$",
				paint: { "fill-color": "#c5d3a8" }
			},
			{
				match: "^(landuse_park|landcover_grass|park)$",
				paint: { "fill-color": "#d5e2c0" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#eadcbf" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#4a4438",
					"text-halo-color": "#f3eee6"
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#2a3440",
			horizon: "#56606c",
			fog: "#3a4450"
		},
		golden: {
			sky: "#cfd6dc",
			horizon: "#f6e2c4",
			fog: "#efe6da"
		},
		day: {
			sky: "#eef2f4",
			horizon: "#ffffff",
			fog: "#f6f6f4"
		},
		"atmosphere-blend": .3
	},
	street: {
		asphalt: "#ffffff",
		footway: "#eeece8",
		kerb: "#d4c5b0",
		marking: "#d4c5b0",
		markingOpacity: .85,
		grain: 0,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {},
	effects: ["carriageways", "suburb-boxes"],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(250, 250, 248, 0.96)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(10, 138, 168, 0.10)",
		"border-default": "#dcdad5",
		"border-strong": "#8fa6ae",
		"text-primary": "#1d2329",
		"text-secondary": "#4a525b",
		"text-muted": "#5a6068",
		"accent-primary": "#a84030",
		"accent-graphic": "#a84030",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#2e4000",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#0a8aa8",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)"
	},
	fx: {
		light: {
			dayIntensity: .15,
			dayGain: .1,
			minAltitude: 45
		},
		edges: {
			opacity: .55,
			color: "#b4ab97"
		},
		fog: {
			groundBlend: .2,
			horizonBlend: .9,
			skyHorizonBlend: .4
		},
		hillshade: { exaggeration: .25 },
		extrusion: {
			opacity: .85,
			verticalGradient: !0,
			mode: "mono",
			color: "#fcfcfc",
			unknownColor: "#f7f3ec",
			contactShadow: .18,
			contactWidth: 7
		},
		clouds: { style: "slabs" },
		fieldMosaic: { enabled: !0 },
		cones: {
			enabled: !0,
			color: "#6f7d3e"
		}
	},
	hidden: !0
}, Ec = {
	id: "teren-cald-vedere-posted",
	extends: null,
	mode: "light",
	name: {
		ro: "Teren cald, vederea (original)",
		en: "Warm terrain, sight (original)"
	},
	group: "propuse",
	palette: {
		bg: "#f3ead6",
		ink: "#2f2a22",
		accent: "#24699a",
		ramp: [
			"#efe3c8",
			"#dcc48a",
			"#b9a46a",
			"#24699a"
		]
	},
	fonts: {
		ui: "Inter, system-ui, sans-serif",
		mono: "'IBM Plex Mono', ui-monospace, monospace",
		labels: ["Noto Sans Regular"]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .18 },
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#efe3c8" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#c9d3d8" }
			},
			{
				match: "^(landcover_wood)$",
				paint: { "fill-color": "#c5d3a8" }
			},
			{
				match: "^(landuse_park|landcover_grass|park)$",
				paint: { "fill-color": "#d5e2c0" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#eadcbf" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#4a4438",
					"text-halo-color": "#f3eee6"
				}
			}
		]
	},
	sky: {
		night: {
			sky: "#2a3440",
			horizon: "#56606c",
			fog: "#3a4450"
		},
		golden: {
			sky: "#cfd6dc",
			horizon: "#f6e2c4",
			fog: "#efe6da"
		},
		day: {
			sky: "#eef2f4",
			horizon: "#ffffff",
			fog: "#f6f6f4"
		},
		"atmosphere-blend": .3
	},
	street: {
		asphalt: "#ffffff",
		footway: "#eeece8",
		kerb: "#d4c5b0",
		marking: "#d4c5b0",
		markingOpacity: .85,
		grain: 0,
		lanes: !0,
		crossings: !0
	},
	lights: { floor: 0 },
	layers: {},
	effects: ["carriageways", "suburb-boxes"],
	a11y: {
		minContrast: 4.5,
		reducedMotion: { disable: [] }
	},
	ui: {
		"surface-map": "#e6edf0",
		"surface-base": "#f3f6f7",
		"surface-panel": "rgba(250, 250, 248, 0.96)",
		"surface-raised": "#ffffff",
		"surface-selected": "rgba(36, 105, 154, 0.10)",
		"border-default": "#dcdad5",
		"border-strong": "#b4ab97",
		"text-primary": "#1d2329",
		"text-secondary": "#4a525b",
		"text-muted": "#5a6068",
		"accent-primary": "#24699a",
		"accent-graphic": "#24699a",
		"accent-secondary": "#1f6fb3",
		sun: "#b7791f",
		system: "#1f6fb3",
		life: "#2e4000",
		sea: "#1f6f82",
		positive: "#2f7545",
		warning: "#8b5a00",
		danger: "#c20026",
		focus: "#0a8aa8",
		"glow-sun": "0 0 0 3px rgba(183, 121, 31, 0.18)",
		"glow-system": "0 0 0 3px rgba(10, 138, 168, 0.18)"
	},
	fx: {
		light: {
			dayIntensity: .15,
			dayGain: .1,
			minAltitude: 45,
			neutral: !0
		},
		edges: {
			opacity: .55,
			color: "#b4ab97"
		},
		fog: {
			groundBlend: .2,
			horizonBlend: .9,
			skyHorizonBlend: .4
		},
		hillshade: { exaggeration: .25 },
		extrusion: {
			opacity: .85,
			verticalGradient: !0,
			mode: "mono",
			color: "#fcfcfc",
			unknownColor: "#f7f3ec",
			contactShadow: .18,
			contactWidth: 7
		},
		clouds: { style: "slabs" },
		fieldMosaic: { enabled: !0 },
		cones: {
			enabled: !1,
			color: "#6f7d3e"
		},
		roofs: { enabled: !0 },
		seen: { glass: !0 },
		nightVeil: { enabled: !0 },
		hud: {
			miniGlobeSource: "map",
			miniGlobePosition: "top-left"
		}
	},
	hidden: !0
}, Dc = {
	id: "teren-trasee",
	extends: "teren-cald",
	mode: "light",
	name: {
		ro: "Teren cu trasee",
		en: "Terrain with trails"
	},
	group: "propuse",
	palette: {
		bg: "#f4efe4",
		ink: "#2f2a22",
		accent: "#a8471f",
		ramp: [
			"#f6f6f2",
			"#e2e6dc",
			"#c9d2c2",
			"#a8471f"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .12 },
		overrides: [
			{
				match: "^label_other$|^label_village$|^water_name|^waterway_line_label|^poi",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^background$",
				paint: { "background-color": "#f4efe4" }
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#cfdde6",
					"fill-outline-color": "#a9bfcc"
				}
			},
			{
				match: "^waterway",
				paint: { "line-color": "#a9cbe0" }
			},
			{
				match: "^(landcover_wood)$",
				paint: { "fill-color": "#dfe6d2" }
			},
			{
				match: "^(landuse_park|landcover_grass|park)$",
				paint: { "fill-color": "#efece0" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#ebe5d8" }
			},
			{
				match: "^highway-name|^highway-shield|^road_shield|^airport$",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "_label|^label_|^place_|^poi|_name",
				paint: {
					"text-color": "#4a4f55",
					"text-halo-color": "#ffffff",
					"text-halo-width": 1.6
				}
			}
		]
	},
	fx: {
		labels: { boxes: !1 },
		contourLines: {
			enabled: !0,
			labels: !1,
			opacity: .3,
			color: "#c9a98a"
		},
		hillshade: {
			shadow: "#c3ceda",
			highlight: "#ffffff",
			accent: "#d9e0e7",
			exaggeration: .1
		},
		fieldMosaic: { enabled: !1 },
		cones: { enabled: !1 },
		clouds: { mode: "off" }
	}
}, Oc = {
	id: "teren-turistic",
	extends: "teren-trasee",
	mode: "light",
	name: {
		ro: "Hartă turistică",
		en: "Tourist map"
	},
	group: "propuse",
	palette: {
		bg: "#f4efe4",
		ink: "#4a3f35",
		accent: "#8a5a3c",
		ramp: [
			"#f4efe4",
			"#e9e2d2",
			"#dfe6d2",
			"#8a5a3c"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: { opacity: .08 },
		overrides: [
			{
				match: "_label|^label_|^place_|^poi|_name|^highway|^road_shield|^airport|^water_name|^waterway",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^highway-shield|^road_shield|^highway-name",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^label_other$|^water_name|^waterway_line_label|^poi|^highway-name|^highway-shield|^road_shield|^airport$|^label_state$|^label_country",
				paint: {
					"text-opacity": 0,
					"icon-opacity": 0
				}
			},
			{
				match: "^background$",
				paint: { "background-color": "#f4efe4" }
			},
			{
				match: "^water$",
				paint: {
					"fill-color": "#cfdde6",
					"fill-outline-color": "#9fb6c4"
				}
			},
			{
				match: "^waterway",
				paint: { "line-color": "#a9c3d2" }
			},
			{
				match: "^(landcover_wood)$",
				paint: {
					"fill-color": "#dfe6d2",
					"fill-opacity": .85
				}
			},
			{
				match: "^(landuse_park|landcover_grass|park)$",
				paint: { "fill-color": "#ece9da" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#ebe4d5" }
			},
			{
				match: "^building",
				paint: { "fill-color": "#e2d8c6" }
			},
			{
				match: "^(highway|tunnel|bridge).*_casing$",
				paint: { "line-color": "#d6c9b3" }
			},
			{
				match: "^(highway|tunnel|bridge).*_(inner|subtle)$",
				paint: { "line-color": "#fbf7ee" }
			},
			{
				match: "^highway_(minor|path)$",
				paint: { "line-color": "#e3d9c6" }
			},
			{
				match: "^boundary",
				paint: { "line-color": "#b8a68f" }
			},
			{
				match: "_label|^label_|^place_|_name",
				paint: {
					"text-color": "#6b6258",
					"text-halo-color": "#f4efe4",
					"text-halo-width": 1.4
				}
			},
			{
				match: "^(highway_motorway_casing|highway_major_casing|tunnel_motorway_casing|highway_motorway_bridge_casing|highway_path|road_pier)$",
				paint: { "line-opacity": 0 }
			},
			{
				match: "^(highway_motorway_inner|highway_motorway_subtle|tunnel_motorway_inner|highway_motorway_bridge_inner)$",
				paint: {
					"line-color": "#8a8178",
					"line-opacity": .6,
					"line-width": 1.2
				}
			},
			{
				match: "^(highway_major_inner|highway_major_subtle)$",
				paint: {
					"line-color": "#8a8178",
					"line-opacity": .6,
					"line-width": 1
				}
			},
			{
				match: "^highway_minor$",
				paint: {
					"line-color": "#8a8178",
					"line-opacity": .45,
					"line-width": .8
				}
			},
			{
				match: "^railway",
				paint: { "line-opacity": 0 }
			}
		]
	},
	fx: {
		labels: {
			boxes: !1,
			names: !1,
			color: "#6b6258"
		},
		contourLines: {
			enabled: !0,
			labels: !1,
			opacity: .3,
			color: "#c9a98a"
		},
		hillshade: {
			shadow: "#d9d0c2",
			highlight: "#fffdf8",
			accent: "#e6dccb",
			exaggeration: .06,
			module: .06
		},
		reliefLight: {
			texture: .35,
			sky: .25,
			hillshade: .1,
			shadow: .35,
			light: .15
		},
		fieldMosaic: { enabled: !1 },
		cones: { enabled: !1 },
		clouds: { mode: "off" },
		fog: {
			groundBlend: 1,
			horizonBlend: .35,
			skyHorizonBlend: .6
		}
	}
}, kc = {
	id: "tron",
	extends: "noapte",
	mode: "dark",
	name: {
		ro: "Tron",
		en: "Tron"
	},
	group: "graphic",
	palette: {
		bg: "#000000",
		ink: "#9ff7ff",
		accent: "#00e5ff",
		ramp: [
			"#003a44",
			"#00798a",
			"#00c6e0",
			"#9ff7ff"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#000000" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#00161a" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#001114" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#020a0c" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#00b8cc" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#00b8cc" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#00e5ff" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#0a444e" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#a5fdff",
					"text-halo-color": "#000000"
				}
			}
		]
	},
	street: {
		asphalt: "#000000",
		footway: "#000000",
		kerb: "#00e5ff",
		marking: "#00e5ff",
		grain: 0
	},
	lights: { floor: 1 },
	fx: {
		bloom: {
			enabled: !0,
			strength: .9,
			radius: .5,
			threshold: .3
		},
		edges: {
			color: "#00e5ff",
			opacity: 1
		},
		extrusion: {
			opacity: 1,
			verticalGradient: !1,
			mode: "mono",
			color: "#050a0c",
			unknownColor: "#03070a"
		}
	},
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes",
		"windows",
		"traffic",
		"lamps"
	],
	sky: {
		night: {
			sky: "#02040a",
			horizon: "#07101a",
			fog: "#03060c"
		},
		golden: {
			sky: "#02040a",
			horizon: "#0a1420",
			fog: "#03060c"
		},
		day: {
			sky: "#03070e",
			horizon: "#0c1824",
			fog: "#050a12"
		},
		"atmosphere-blend": .9
	}
}, Ac = {
	id: "wireframe",
	extends: "noapte",
	mode: "dark",
	name: {
		ro: "Schita",
		en: "Wireframe"
	},
	group: "oras",
	palette: {
		bg: "#060b16",
		ink: "#d8e0ee",
		accent: "#ffc53d",
		ramp: [
			"#1a2436",
			"#3a4a66",
			"#7f8fae",
			"#d8e0ee"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#060b16" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#060b16" }
			},
			{
				match: "^(landuse_park|landcover_wood|landuse_residential)$",
				paint: { "fill-color": "#060b16" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#141e30" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle)$",
				paint: { "line-color": "#223050" }
			},
			{
				match: "^highway_major_subtle$",
				paint: { "line-color": "#2c3c5e" }
			},
			{
				match: "^(highway_major_inner|highway_motorway_inner)$",
				paint: { "line-color": "#3a4a6e" }
			},
			{
				match: "^(highway_major_casing|highway_motorway_casing)$",
				paint: { "line-color": "#060b16" }
			},
			{
				match: "^(place_|highway_name_|water_name$)",
				paint: {
					"text-color": "#8a8a8a",
					"text-halo-color": "#060b16"
				}
			}
		]
	},
	fx: {
		edges: {
			enabled: !0,
			color: "#aab4c6",
			opacity: .75
		},
		extrusion: {
			opacity: 1,
			verticalGradient: !1,
			mode: "mono",
			color: "#060b16",
			unknownColor: "#060b16"
		},
		bloom: { enabled: !1 },
		gridFloor: {
			enabled: !0,
			spacing: 50,
			color: "#1a2436",
			opacity: .35,
			width: .75
		},
		chosen: {
			style: "accent",
			fill: .22,
			edge: 3
		}
	},
	effects: ["carriageways", "suburb-boxes"],
	ui: {
		"surface-map": "#040e14",
		"surface-base": "#040e14",
		"surface-panel": "rgba(4, 14, 20, 0.82)",
		"surface-raised": "#0a1c26",
		"surface-selected": "rgba(67, 217, 205, 0.10)",
		"border-default": "#15323d",
		"border-strong": "#1f5a66",
		"text-primary": "#d2ffff",
		"text-secondary": "#9fd3d6",
		"text-muted": "#6f9ea3",
		"accent-primary": "#d8e0ee",
		"accent-graphic": "#ffc53d",
		"accent-secondary": "#aab4c6",
		sun: "#c9d3e3",
		system: "#aab4c6",
		life: "#7fd99a",
		sea: "#39a9ff",
		positive: "#8bd89b",
		warning: "#ff9a5c",
		danger: "#ff6a00",
		focus: "#d8e0ee",
		"glow-sun": "0 0 0 3px rgba(201, 211, 227, 0.2)",
		"glow-system": "0 0 0 3px rgba(170, 180, 198, 0.2)"
	}
}, jc = {
	id: "zi-copaci",
	extends: "realism-today",
	mode: "light",
	name: {
		ro: "Zi de vară, copaci",
		en: "Summer day, trees"
	},
	group: "propuse",
	about: "A clear summer day between realism and abstraction. The sky, the sun and a few real clouds with their shadows; neutral buildings, no facades and no haze, so the trees and the shade read. A heatwave day, strong high sun, a warm haze low on the horizon, the shade a little cooler and deeper; the data colors are not touched. The buildings in one neutral color with light shading, no roofs, textures or facades: the colors are only the data. The light at sunset golden, not reddish: the sun light-gold (fx.light.sunColor #ffe2a8; the parent's ui.sun, a dark amber kept for the interface's contrast, tinted the light), the haze and the glow near neutral, the ground bounce grey, exposure 1.12; the street red stays the only red. The river in the theme's water color, no mirror of the sky (the parent's waterMirror tinted the Somes red-brown). From our theme teren-cald: the ground its bg (#f3ead6), the buildings between its ramp's #efe3c8 and #dcc48a (#e6d3a8), paler parks, cool blue-violet shade (buildings #3b3a78, trees #2f6b88); the ambient light up (hemi 0.62) so the buildings stay sand in the low sun, never navy. The buildings as flat light adobe (no extrusion shader, which kept them dark), a pale warm sky, discreet sun rays, a single stray cloud (7 %). The walls light at noon (MapLibre light intensity 0.12: its intensity is the walls' contrast, the high sun had left them navy), the parks a pale sage close to the sand (#e2e5cb). Golden, not khaki: ground #f2e2c0, buildings #ebd3a0, sun #ffe6b0 (hues 40-41 degrees), no day-photo LUT (it pulled toward green), green suppressed 0.35; the shade cooler but softer (#4a4a7c / #3f6a86, opacity 0.36). The base map's labels, POIs, shields, airports, railways, borders, ice, tunnels and piers are not drawn at all (visibility none, not text-opacity 0: hidden text is still laid out). The buildings a golden sand (#e8c98a). The buildings more toward yellow (#efd47a, hue 46). The buildings yellow toward sand (#ead39a, hue 43, less saturated). No AgX tone curve (it turned the yellow sand olive under the warm light) and no green suppression; the colors are the theme's own. None of the parent's map effects (carriageways, traffic, suburb boxes, lit windows): ~55 layers and the windows' three.js layer gone. No second hillshade from the base map (the relief module draws its own), no 2D tree dots under the 3D trees.",
	fx: {
		realFacade: { enabled: !1 },
		fogHeight: {
			enabled: !1,
			base: -1,
			thickness: 220,
			density: 9e-4,
			falloff: 3.2,
			slices: 8,
			color: "#f4e4c4",
			aerial: !0,
			sunGlow: .35,
			sunGlowColor: "#fff1cc",
			sunGlowPower: 5,
			clearNear: 700
		},
		godRays: {
			enabled: !1,
			intensity: .35,
			threshold: .6,
			radius: .45,
			color: "#fff0cc",
			core: .02,
			halo: .2
		},
		lensFlare: { enabled: !1 },
		clouds: {
			mode: "sprite",
			style: "puffs",
			source: "auto",
			sky: "scattered",
			coverage: .07,
			altitude: 1600,
			rim: 1,
			shadows: .35
		},
		sunShadows: {
			enabled: !0,
			softness: 1.2,
			heightField: !0,
			opacity: .36,
			color: "#4a4a7c",
			maxLength: 600,
			trees: !0,
			dapple: .4,
			minAltitude: .5,
			treeColor: "#3f6a86",
			unknownHeights: !0
		},
		grade: {
			tone: "",
			toneExposure: 1,
			toneMix: 0,
			suppressGreen: 0,
			lut: "",
			vignette: .06
		},
		cityTrees: { enabled: !1 },
		light: {
			hemiSky: "#cfe0ee",
			hemiGround: "#d9c7a4",
			hemiIntensity: .62,
			rakingBoost: 0,
			sunColor: "#ffe6b0",
			dayIntensity: .12,
			dayGain: .05
		},
		detail: "schematic",
		extrusion: {
			mode: "mono",
			color: "#ead39a",
			unknownColor: "#ead39a",
			shader: !1,
			opacity: 1,
			verticalGradient: !1,
			contactShadow: .15,
			contactWidth: 4
		},
		realismLight: { enabled: !1 },
		groundTones: { enabled: !1 },
		roofs: { enabled: !1 },
		waterMirror: { enabled: !1 },
		kerbs: { enabled: !1 },
		streetSurface: { enabled: !1 },
		transit: { enabled: !1 },
		cars: { enabled: !1 },
		bridges: { enabled: !1 },
		grass: { enabled: !1 },
		farFocus: { enabled: !1 },
		bounce: { enabled: !1 },
		rooms: { enabled: !1 },
		lightsOn: { enabled: !1 },
		lightMap: { enabled: !1 },
		maquettes: { enabled: !1 },
		contactShadow: { enabled: !1 },
		aerial: { enabled: !1 },
		edges: { enabled: !1 },
		generalize: {
			detailMinZoom: 0,
			buildingColor: {
				light: "#ead39a",
				dark: "#ead39a"
			}
		}
	},
	palette: {
		bg: "#f2e2c0",
		ink: "#1d2329",
		accent: "#8a4a1f",
		ramp: [
			"#e6dfd0",
			"#cdb892",
			"#9a8a66",
			"#6e5a3e"
		]
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/positron",
		hillshade: null,
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#f2e2c0" }
			},
			{
				match: "^(landcover_grass|landcover_wood|landuse_park|park|landcover)",
				paint: {
					"fill-color": "#e2e5cb",
					"fill-opacity": 1
				}
			},
			{
				match: "^background$",
				paint: { "background-color": "#f2e2c0" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#5f7d8c" }
			},
			{
				match: "^waterway$",
				paint: { "line-color": "#5f7d8c" }
			},
			{
				match: "^building$",
				paint: {
					"fill-color": "#d9d2c4",
					"fill-outline-color": "#c4bcac"
				}
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "#d8d1c2" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#8a8c8e" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#7f8284" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#6a6c6e" }
			},
			{
				match: "^railway",
				paint: { "line-color": "#7a7570" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#3a3f45",
					"text-halo-color": "#efeae0"
				}
			},
			{
				match: "_label|^label_|^highway-name|^highway_name|^airport|^place_|^poi|_name|shield|^housenumber|^water_name|^aeroway|^railway|^boundary|^landcover_(ice|glacier)|^tunnel_|^road_(area_)?pier",
				paint: {},
				layout: { visibility: "none" }
			}
		]
	},
	sky: {
		day: {
			sky: "#cfe4f2",
			horizon: "#f6ead2",
			fog: "#f4e8d4"
		},
		golden: {
			sky: "#bcd6ea",
			horizon: "#ffe2a8",
			fog: "#f6e4c4"
		},
		night: {
			sky: "#0a1420",
			horizon: "#2a3a4c",
			fog: "#1a2430"
		},
		"atmosphere-blend": .7
	},
	effects: []
}, Mc = { fx: { water: { lines: { enabled: !0 } } } }, Nc = {
	sky: {
		day: {
			sky: "#c9d6dd",
			horizon: "#e0e6eb",
			fog: "#e0e6eb"
		},
		golden: {
			sky: "#c3cfcc",
			horizon: "#e0e6eb",
			fog: "#b5c5c1"
		}
	},
	fx: {
		fog: {
			groundBlend: .8,
			horizonBlend: .95,
			skyHorizonBlend: .85
		},
		fogHeight: {
			enabled: !0,
			color: "#e0e6eb",
			thickness: 90,
			density: .004,
			falloff: 1.5
		},
		detail: "street"
	}
}, Pc = {
	sky: {
		day: {
			sky: "#8fb4d6",
			horizon: "#dbe6ef",
			fog: "#cfdce8"
		},
		golden: {
			sky: "#9fb2c8",
			horizon: "#e8dccb",
			fog: "#d9d3c9"
		}
	},
	fx: {
		fog: {
			groundBlend: .92,
			horizonBlend: .98,
			skyHorizonBlend: .9
		},
		clouds: {
			mode: "sprite",
			source: "real",
			shadows: .5,
			underlit: !0
		}
	}
}, Fc = {
	palette: {
		bg: "#7a5ad6",
		ink: "#ffffff",
		accent: "#ff5fa8"
	},
	ui: {
		"surface-map": "#7a5ad6",
		"accent-graphic": "#c2186b",
		"accent-primary": "#a3125a"
	},
	basemap: { overrides: [
		{
			match: "^(background|water|park|landuse_residential|landcover_wood|landcover_grass|landuse_park)$",
			paint: {
				"background-color": "#7a5ad6",
				"fill-color": "#7a5ad6"
			}
		},
		{
			match: "^(highway_|railway)",
			paint: { "line-color": "#8a6ce0" }
		},
		{
			match: "^(place_|highway_name_|water_name)",
			paint: { "text-opacity": 0 }
		}
	] },
	fx: {
		extrusion: {
			mode: "mono",
			color: "#8f74e3",
			unknownColor: "#8f74e3",
			opacity: 1
		},
		edges: { opacity: 0 },
		sceneTitle: {
			enabled: !0,
			color: "#ffffff",
			opacity: 1,
			distance: 500,
			height: 220,
			condense: .6
		},
		gloss: {
			enabled: !0,
			color: "#ff5fa8",
			radius: 14,
			max: 400,
			pill: !0
		}
	}
}, Ic = {
	palette: { bg: "#ffffff" },
	basemap: { overrides: [
		{
			match: "^(background|landuse_residential|park|landuse_park|landcover_wood|landcover_grass)$",
			paint: {
				"background-color": "#ffffff",
				"fill-color": "#ffffff"
			}
		},
		{
			match: "^water$",
			paint: { "fill-color": "#e8f1f7" }
		},
		{
			match: "^(place_|highway_name_|water_name)",
			paint: { "text-opacity": 0 }
		}
	] },
	fx: {
		extrusion: {
			mode: "use",
			opacity: 1,
			verticalGradient: !1
		},
		edges: { opacity: 0 }
	}
}, Lc = {
	palette: {
		bg: "#16333c",
		ink: "#edf3f2",
		accent: "#e08a4f"
	},
	ui: { "surface-map": "#16333c" },
	lights: { floor: .35 },
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#16333c" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#0d252d" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#1d413f" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#1a3942" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#2c525c" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#30565f" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#c98a55" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#5e4532" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#dbe8e8",
				"text-halo-color": "#16333c"
			}
		}
	] }
}, Rc = {
	palette: {
		bg: "#f3f0e2",
		accent: "#c62f36"
	},
	ui: {
		"surface-map": "#b9b78a",
		"surface-base": "#f7f4e8",
		"accent-primary": "#b0262d",
		"accent-graphic": "#c62f36",
		focus: "#b0262d"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#b9b78a" }
		},
		{
			match: "^(landcover_grass|landuse_park|park)$",
			paint: { "fill-color": "#c3c195" }
		},
		{
			match: "^landcover_wood$",
			paint: { "fill-color": "#8e9566" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#9db4ad" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#cdc7a8" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle|highway_path)$",
			paint: { "line-color": "#eee7d2" }
		}
	] },
	fx: {
		cones: {
			enabled: !0,
			color: "#3f6a3a"
		},
		relief: {
			mode: "rock",
			opacity: .85
		},
		hillshade: {
			exaggeration: .22,
			lowSunBoost: 0
		},
		terrain: { exaggeration: 1.3 },
		fog: {
			groundBlend: .18,
			horizonBlend: .55
		},
		grade: {
			grain: .12,
			vignette: .12
		},
		chapter: { enabled: !0 },
		hud: { status: !1 },
		lifts: { enabled: !0 }
	}
}, zc = {
	palette: { accent: "#3d7bc4" },
	sky: { day: {
		sky: "#3d7bc4",
		horizon: "#a9c6e4",
		fog: "#c6d6e3"
	} },
	fx: {
		extrusion: {
			mode: "mono",
			color: "#d7b98a",
			unknownColor: "#cbb491",
			opacity: 1,
			verticalGradient: !0
		},
		light: {
			hemiSky: "#8a9fb4",
			hemiGround: "#8a8d86",
			hemiIntensity: .35,
			exposure: 1
		}
	}
}, Bc = {
	fx: { water: { ramp: "#8e9785,#6a9e9a,#367d89,#23697a,#146584" } },
	basemap: { overrides: [{
		match: "^water$",
		paint: { "fill-color": "#367d89" }
	}] }
}, Vc = { fx: { treeHero: {
	enabled: !0,
	areas: [[
		23.519864,
		46.772907,
		1260
	], [
		23.549152,
		46.714752,
		3050
	]],
	strength: .5
} } }, Hc = { fx: {
	hypso: {
		enabled: !0,
		ramp: "#7bb964,#d6e298,#f9f6c1,#eed4b1,#fabc95,#f28d6f",
		stretch: !0,
		clip: 2,
		opacity: .8,
		gamma: 1,
		steps: 12,
		multidirectional: !0,
		colouredLight: !1
	},
	hillshade: { exaggeration: .3 }
} }, Uc = {
	palette: { bg: "#f7f3ec" },
	ui: {
		"surface-map": "#f7f3ec",
		"surface-base": "#fbf8f3"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#f7f3ec" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#8fc8ea" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#d7e8c4" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#f2ece2" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#e3d9cb" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#2a3238",
				"text-halo-color": "#f7f3ec"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		verticalGradient: !0,
		color: "#efe6dc",
		unknownColor: "#e4dacb",
		contactShadow: .3
	} }
}, Wc = {
	palette: {
		bg: "#f1efd9",
		ink: "#1f2a14",
		accent: "#2f6b2a"
	},
	ui: {
		"surface-map": "#f1efd9",
		"accent-primary": "#2f6b2a",
		"accent-graphic": "#2f6b2a",
		focus: "#2f6b2a"
	},
	basemap: {
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#f1efd9" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#8dbfd1" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#9cc46a" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#e6e8c8" }
			},
			{
				match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#ffffff" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#c9c6a6" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#a8a487" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#3b4a2a",
					"text-halo-color": "#f1efd9"
				}
			}
		],
		hillshade: { opacity: .35 }
	},
	fx: {
		hillshade: { exaggeration: .7 },
		terrain: { exaggeration: 1.6 },
		extrusion: {
			mode: "mono",
			color: "#f5efe2",
			unknownColor: "#ebe3d2",
			verticalGradient: !0,
			opacity: 1,
			contactShadow: .25
		}
	}
}, Gc = { fx: { cards: { split: {
	enabled: !0,
	mode: "data-vs-map",
	orientation: "auto",
	rawFirst: !1,
	ratio: .5,
	labels: !0
} } } }, Kc = { fx: {
	hypso: {
		enabled: !0,
		ramp: "higher-lighter",
		stretch: !0,
		clip: 2,
		opacity: .85,
		gamma: 1,
		steps: 14,
		multidirectional: !0,
		colouredLight: !1
	},
	hillshade: { exaggeration: .45 }
} }, qc = {
	fx: {
		hypso: {
			enabled: !0,
			ramp: "#8fa5a8,#a9bba3,#c9cfa5,#e3dcae,#f1e6c4,#faf3e2",
			stretch: !0,
			clip: 2,
			opacity: .85,
			gamma: 1.1,
			steps: 12,
			multidirectional: !0,
			colouredLight: !0
		},
		hillshade: { exaggeration: .45 }
	},
	basemap: { overrides: [{
		match: "^water$",
		paint: { "fill-color": "#b7ccd3" }
	}, {
		match: "_label|^label_|^highway-name|^place_|^poi|_name",
		paint: {
			"text-color": "#5b4636",
			"text-halo-color": "#f6efe2"
		}
	}] }
}, Jc = {
	palette: {
		bg: "#eef1f4",
		accent: "#c62f36"
	},
	ui: {
		"surface-map": "#eef1f4",
		"surface-base": "#f6f8fa",
		"accent-primary": "#b0262d",
		"accent-graphic": "#c62f36",
		focus: "#b0262d"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#eef1f4" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#b9d7ea" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#dfe8d6" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#e9edf1" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#f2c14e" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#e0c27a" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#2c3440",
				"text-halo-color": "#eef1f4"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		verticalGradient: !0,
		color: "#c9d3de",
		unknownColor: "#d8dee6",
		contactShadow: .35
	} }
}, Yc = { fx: { maquettes: {
	enabled: !0,
	fit: !0,
	fitMargin: 1.06
} } }, Xc = { fx: { pins: {
	paper: !0,
	stalk: 28
} } }, Zc = {
	palette: {
		bg: "#e6ebef",
		ink: "#0f1a22",
		accent: "#2f4a63"
	},
	ui: {
		"surface-map": "#e6ebef",
		"accent-primary": "#2f4a63",
		"accent-graphic": "#2f4a63",
		focus: "#2f4a63"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#e6ebef" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#b3c0ca" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#cdd6d2" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#dde3e7" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#8d9ba6" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#6f7e8a" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#33424d",
				"text-halo-color": "#e6ebef"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		color: "#aab5be",
		unknownColor: "#98a4ae",
		verticalGradient: !0,
		opacity: 1,
		contactShadow: .3
	} }
}, Qc = {
	palette: {
		bg: "#f4f1ea",
		accent: "#7a5c99"
	},
	ui: {
		"surface-map": "#e9f0dc",
		"surface-base": "#fbf9f5",
		"accent-primary": "#6a4f87",
		"accent-graphic": "#7a5c99",
		focus: "#6a4f87"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#e9f0dc" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#bfe0ea" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#cfe6b8" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#efe7dd" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#f6e7c8" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#e2d5c0" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#3d4a52",
				"text-halo-color": "#f4f1ea"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		verticalGradient: !0,
		color: "#f3dfe6",
		unknownColor: "#e7e3f0",
		contactShadow: .3
	} }
}, $c = { fx: { bridges: {
	enabled: !0,
	color: "",
	pierSpacing: 30,
	levelHeight: 6
} } }, el = { fx: { focusRadius: {
	enabled: !0,
	radius: 150,
	feather: 80,
	accent: "#e08a4f",
	dim: "#8aa0ac"
} } }, tl = { fx: { reflections: {
	enabled: !0,
	opacity: .5,
	tint: "#1d2a33"
} } }, nl = { fx: { planOblique: {
	enabled: !0,
	lines: 70,
	samples: 140,
	lift: .7,
	exaggeration: 1,
	fill: "#f3f6f7",
	line: "#06141b"
} } }, rl = { fx: { flags: { enabled: !0 } } }, il = { fx: { detail: "street" } }, al = { fx: { exploded: { enabled: !0 } } }, ol = {
	basemap: { overrides: [{
		match: "^(background|landuse_residential|park|landuse_park|landcover_wood|landcover_grass)$",
		paint: {
			"background-color": "#f0e030",
			"fill-color": "#f0e030"
		}
	}] },
	sky: {
		day: {
			sky: "#62e0e0",
			horizon: "#d940d9",
			fog: "#d940d9"
		},
		golden: {
			sky: "#62e0e0",
			horizon: "#d940d9",
			fog: "#d940d9"
		},
		night: {
			sky: "#62e0e0",
			horizon: "#d940d9",
			fog: "#d940d9"
		}
	},
	fx: { gloss: {
		enabled: !0,
		color: "#ffffff",
		radius: 20,
		max: 2,
		pill: !1
	} }
}, sl = { fx: { sceneTitle: {
	enabled: !0,
	text: "",
	distance: 700,
	height: 240,
	opacity: .92,
	condense: .6
} } }, cl = { fx: { cards: { stack: { enabled: !0 } } } }, ll = { fx: { grade: {
	vignette: .28,
	vignetteRadius: .55,
	vignetteLive: !0
} } }, ul = {
	palette: {
		bg: "#efe3c6",
		ink: "#3b2a1e",
		accent: "#8a3b1d"
	},
	ui: {
		"surface-map": "#efe3c6",
		"accent-primary": "#8a3b1d",
		"accent-graphic": "#8a3b1d",
		focus: "#8a3b1d"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#efe3c6" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#9db4b4" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#c9cf9b" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#e8d8b4" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#fbf4df" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#8a6a45" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#6b5033" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#4a3524",
				"text-halo-color": "#efe3c6"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		color: "#c98b78",
		unknownColor: "#d9a592",
		verticalGradient: !1,
		opacity: 1,
		contactShadow: .2
	} }
}, dl = { fx: { overcast: !0 } }, fl = {
	sky: {
		day: {
			sky: "#c9d6dd",
			horizon: "#e0e6eb",
			fog: "#e0e6eb"
		},
		golden: {
			sky: "#c3cfcc",
			horizon: "#e0e6eb",
			fog: "#b5c5c1"
		}
	},
	fx: {
		fog: {
			groundBlend: .8,
			horizonBlend: .95,
			skyHorizonBlend: .85
		},
		fogHeight: {
			enabled: !0,
			color: "#e0e6eb",
			thickness: 90,
			density: .004,
			falloff: 1.5
		},
		detail: "street"
	}
}, pl = {
	sky: {
		day: {
			sky: "#8fb4d6",
			horizon: "#dbe6ef",
			fog: "#cfdce8"
		},
		golden: {
			sky: "#9fb2c8",
			horizon: "#e8dccb",
			fog: "#d9d3c9"
		}
	},
	fx: {
		fog: {
			groundBlend: .92,
			horizonBlend: .98,
			skyHorizonBlend: .9
		},
		clouds: {
			mode: "sprite",
			source: "real",
			shadows: .5,
			underlit: !0
		}
	}
}, ml = {
	palette: {
		bg: "#7a5ad6",
		ink: "#ffffff",
		accent: "#ff5fa8"
	},
	ui: {
		"surface-map": "#7a5ad6",
		"accent-graphic": "#c2186b",
		"accent-primary": "#a3125a"
	},
	basemap: { overrides: [
		{
			match: "^(background|water|park|landuse_residential|landcover_wood|landcover_grass|landuse_park)$",
			paint: {
				"background-color": "#7a5ad6",
				"fill-color": "#7a5ad6"
			}
		},
		{
			match: "^(highway_|railway)",
			paint: { "line-color": "#8a6ce0" }
		},
		{
			match: "^(place_|highway_name_|water_name)",
			paint: { "text-opacity": 0 }
		}
	] },
	fx: {
		extrusion: {
			mode: "mono",
			color: "#8f74e3",
			unknownColor: "#8f74e3",
			opacity: 1
		},
		edges: { opacity: 0 },
		sceneTitle: {
			enabled: !0,
			color: "#ffffff",
			opacity: 1,
			distance: 500,
			height: 220,
			condense: .6
		},
		gloss: {
			enabled: !0,
			color: "#ff5fa8",
			radius: 14,
			max: 400,
			pill: !0
		}
	}
}, hl = {
	palette: { bg: "#ffffff" },
	basemap: { overrides: [
		{
			match: "^(background|landuse_residential|park|landuse_park|landcover_wood|landcover_grass)$",
			paint: {
				"background-color": "#ffffff",
				"fill-color": "#ffffff"
			}
		},
		{
			match: "^water$",
			paint: { "fill-color": "#e8f1f7" }
		},
		{
			match: "^(place_|highway_name_|water_name)",
			paint: { "text-opacity": 0 }
		}
	] },
	fx: {
		extrusion: {
			mode: "use",
			opacity: 1,
			verticalGradient: !1
		},
		edges: { opacity: 0 }
	}
}, gl = {
	palette: {
		bg: "#16333c",
		ink: "#edf3f2",
		accent: "#e08a4f"
	},
	ui: { "surface-map": "#16333c" },
	lights: { floor: .35 },
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#16333c" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#0d252d" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#1d413f" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#1a3942" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#2c525c" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#30565f" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#c98a55" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#5e4532" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#dbe8e8",
				"text-halo-color": "#16333c"
			}
		}
	] }
}, _l = {
	palette: {
		bg: "#f3f0e2",
		accent: "#c62f36"
	},
	ui: {
		"surface-map": "#b9b78a",
		"surface-base": "#f7f4e8",
		"accent-primary": "#b0262d",
		"accent-graphic": "#c62f36",
		focus: "#b0262d"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#b9b78a" }
		},
		{
			match: "^(landcover_grass|landuse_park|park)$",
			paint: { "fill-color": "#c3c195" }
		},
		{
			match: "^landcover_wood$",
			paint: { "fill-color": "#8e9566" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#9db4ad" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#cdc7a8" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle|highway_path)$",
			paint: { "line-color": "#eee7d2" }
		}
	] },
	fx: {
		cones: {
			enabled: !0,
			color: "#3f6a3a"
		},
		relief: {
			mode: "rock",
			opacity: .85
		},
		hillshade: {
			exaggeration: .22,
			lowSunBoost: 0
		},
		terrain: { exaggeration: 1.3 },
		fog: {
			groundBlend: .18,
			horizonBlend: .55
		},
		grade: {
			grain: .12,
			vignette: .12
		},
		chapter: { enabled: !0 },
		hud: { status: !1 },
		lifts: { enabled: !0 }
	}
}, vl = {
	palette: { accent: "#3d7bc4" },
	sky: { day: {
		sky: "#3d7bc4",
		horizon: "#a9c6e4",
		fog: "#c6d6e3"
	} },
	fx: {
		extrusion: {
			mode: "mono",
			color: "#d7b98a",
			unknownColor: "#cbb491",
			opacity: 1,
			verticalGradient: !0
		},
		light: {
			hemiSky: "#8a9fb4",
			hemiGround: "#8a8d86",
			hemiIntensity: .35,
			exposure: 1
		}
	}
}, yl = {
	fx: { water: { ramp: "#8e9785,#6a9e9a,#367d89,#23697a,#146584" } },
	basemap: { overrides: [{
		match: "^water$",
		paint: { "fill-color": "#367d89" }
	}] }
}, bl = { fx: { treeHero: {
	enabled: !0,
	areas: [[
		23.519864,
		46.772907,
		1260
	], [
		23.549152,
		46.714752,
		3050
	]],
	strength: .5
} } }, xl = { fx: {
	hypso: {
		enabled: !0,
		ramp: "#7bb964,#d6e298,#f9f6c1,#eed4b1,#fabc95,#f28d6f",
		stretch: !0,
		clip: 2,
		opacity: .8,
		gamma: 1,
		steps: 12,
		multidirectional: !0,
		colouredLight: !1
	},
	hillshade: { exaggeration: .3 }
} }, Sl = {
	palette: { bg: "#f7f3ec" },
	ui: {
		"surface-map": "#f7f3ec",
		"surface-base": "#fbf8f3"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#f7f3ec" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#8fc8ea" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#d7e8c4" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#f2ece2" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#e3d9cb" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#2a3238",
				"text-halo-color": "#f7f3ec"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		verticalGradient: !0,
		color: "#efe6dc",
		unknownColor: "#e4dacb",
		contactShadow: .3
	} }
}, Cl = {
	palette: {
		bg: "#f1efd9",
		ink: "#1f2a14",
		accent: "#2f6b2a"
	},
	ui: {
		"surface-map": "#f1efd9",
		"accent-primary": "#2f6b2a",
		"accent-graphic": "#2f6b2a",
		focus: "#2f6b2a"
	},
	basemap: {
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#f1efd9" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#8dbfd1" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#9cc46a" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#e6e8c8" }
			},
			{
				match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#ffffff" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#c9c6a6" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#a8a487" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#3b4a2a",
					"text-halo-color": "#f1efd9"
				}
			}
		],
		hillshade: { opacity: .35 }
	},
	fx: {
		hillshade: { exaggeration: .7 },
		terrain: { exaggeration: 1.6 },
		extrusion: {
			mode: "mono",
			color: "#f5efe2",
			unknownColor: "#ebe3d2",
			verticalGradient: !0,
			opacity: 1,
			contactShadow: .25
		}
	}
}, wl = { fx: { cards: { split: {
	enabled: !0,
	mode: "data-vs-map",
	orientation: "auto",
	rawFirst: !1,
	ratio: .5,
	labels: !0
} } } }, Tl = { fx: {
	hypso: {
		enabled: !0,
		ramp: "higher-lighter",
		stretch: !0,
		clip: 2,
		opacity: .85,
		gamma: 1,
		steps: 14,
		multidirectional: !0,
		colouredLight: !1
	},
	hillshade: { exaggeration: .45 }
} }, El = {
	fx: {
		hypso: {
			enabled: !0,
			ramp: "#8fa5a8,#a9bba3,#c9cfa5,#e3dcae,#f1e6c4,#faf3e2",
			stretch: !0,
			clip: 2,
			opacity: .85,
			gamma: 1.1,
			steps: 12,
			multidirectional: !0,
			colouredLight: !0
		},
		hillshade: { exaggeration: .45 }
	},
	basemap: { overrides: [{
		match: "^water$",
		paint: { "fill-color": "#b7ccd3" }
	}, {
		match: "_label|^label_|^highway-name|^place_|^poi|_name",
		paint: {
			"text-color": "#5b4636",
			"text-halo-color": "#f6efe2"
		}
	}] }
}, Dl = {
	palette: {
		bg: "#eef1f4",
		accent: "#c62f36"
	},
	ui: {
		"surface-map": "#eef1f4",
		"surface-base": "#f6f8fa",
		"accent-primary": "#b0262d",
		"accent-graphic": "#c62f36",
		focus: "#b0262d"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#eef1f4" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#b9d7ea" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#dfe8d6" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#e9edf1" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#f2c14e" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#e0c27a" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#2c3440",
				"text-halo-color": "#eef1f4"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		verticalGradient: !0,
		color: "#c9d3de",
		unknownColor: "#d8dee6",
		contactShadow: .35
	} }
}, Ol = { fx: { maquettes: {
	enabled: !0,
	fit: !0,
	fitMargin: 1.06
} } }, kl = { fx: { pins: {
	paper: !0,
	stalk: 28
} } }, Al = {
	palette: {
		bg: "#e6ebef",
		ink: "#0f1a22",
		accent: "#2f4a63"
	},
	ui: {
		"surface-map": "#e6ebef",
		"accent-primary": "#2f4a63",
		"accent-graphic": "#2f4a63",
		focus: "#2f4a63"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#e6ebef" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#b3c0ca" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#cdd6d2" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#dde3e7" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#8d9ba6" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#6f7e8a" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#33424d",
				"text-halo-color": "#e6ebef"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		color: "#aab5be",
		unknownColor: "#98a4ae",
		verticalGradient: !0,
		opacity: 1,
		contactShadow: .3
	} }
}, jl = {
	palette: {
		bg: "#f4f1ea",
		accent: "#7a5c99"
	},
	ui: {
		"surface-map": "#e9f0dc",
		"surface-base": "#fbf9f5",
		"accent-primary": "#6a4f87",
		"accent-graphic": "#7a5c99",
		focus: "#6a4f87"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#e9f0dc" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#bfe0ea" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#cfe6b8" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#efe7dd" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#f6e7c8" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#e2d5c0" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#3d4a52",
				"text-halo-color": "#f4f1ea"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		verticalGradient: !0,
		color: "#f3dfe6",
		unknownColor: "#e7e3f0",
		contactShadow: .3
	} }
}, Ml = { fx: { bridges: {
	enabled: !0,
	color: "",
	pierSpacing: 30,
	levelHeight: 6
} } }, Nl = { fx: { focusRadius: {
	enabled: !0,
	radius: 150,
	feather: 80,
	accent: "#e08a4f",
	dim: "#8aa0ac"
} } }, Pl = { fx: { reflections: {
	enabled: !0,
	opacity: .5,
	tint: "#1d2a33"
} } }, Fl = { fx: { planOblique: {
	enabled: !0,
	lines: 70,
	samples: 140,
	lift: .7,
	exaggeration: 1,
	fill: "#f3f6f7",
	line: "#06141b"
} } }, Il = { fx: { flags: { enabled: !0 } } }, Ll = { fx: { detail: "street" } }, Rl = { fx: { exploded: { enabled: !0 } } }, zl = {
	basemap: { overrides: [{
		match: "^(background|landuse_residential|park|landuse_park|landcover_wood|landcover_grass)$",
		paint: {
			"background-color": "#f0e030",
			"fill-color": "#f0e030"
		}
	}] },
	sky: {
		day: {
			sky: "#62e0e0",
			horizon: "#d940d9",
			fog: "#d940d9"
		},
		golden: {
			sky: "#62e0e0",
			horizon: "#d940d9",
			fog: "#d940d9"
		},
		night: {
			sky: "#62e0e0",
			horizon: "#d940d9",
			fog: "#d940d9"
		}
	},
	fx: { gloss: {
		enabled: !0,
		color: "#ffffff",
		radius: 20,
		max: 2,
		pill: !1
	} }
}, Bl = { fx: { sceneTitle: {
	enabled: !0,
	text: "",
	distance: 700,
	height: 240,
	opacity: .92,
	condense: .6
} } }, Vl = { fx: { cards: { stack: { enabled: !0 } } } }, Hl = { fx: { grade: {
	vignette: .28,
	vignetteRadius: .55,
	vignetteLive: !0
} } }, Ul = {
	palette: {
		bg: "#efe3c6",
		ink: "#3b2a1e",
		accent: "#8a3b1d"
	},
	ui: {
		"surface-map": "#efe3c6",
		"accent-primary": "#8a3b1d",
		"accent-graphic": "#8a3b1d",
		focus: "#8a3b1d"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#efe3c6" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#9db4b4" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#c9cf9b" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#e8d8b4" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#fbf4df" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#8a6a45" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#6b5033" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#4a3524",
				"text-halo-color": "#efe3c6"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		color: "#c98b78",
		unknownColor: "#d9a592",
		verticalGradient: !1,
		opacity: 1,
		contactShadow: .2
	} }
}, Wl = { fx: { overcast: !0 } }, Gl = { fx: { sunArc: { enabled: !0 } } }, Kl = { fx: { drawn: { enabled: !0 } } }, ql = { fx: { tear: { enabled: !0 } } }, Jl = {
	palette: {
		bg: "#a9a6c8",
		accent: "#4a4680"
	},
	ui: {
		"surface-map": "#a9a6c8",
		"surface-base": "#a9a6c8",
		"accent-primary": "#3f3b73",
		"accent-graphic": "#4a4680",
		"text-secondary": "#4a3b30",
		"text-muted": "#3b3d42",
		"accent-secondary": "#19598f",
		sun: "#754d14",
		system: "#19598f",
		positive: "#27623a",
		warning: "#784d00",
		danger: "#b20023",
		focus: "#075e72"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#a9a6c8" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#8e99c4" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#9fa8bf" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#b2afd0" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#e8dfcf" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#c4c1dc" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#2b2850",
				"text-halo-color": "#a9a6c8"
			}
		}
	] },
	fonts: { display: "Fraunces, Georgia, 'Times New Roman', serif" },
	panel: {
		radius: 10,
		shadow: "0 1px 2px rgba(60,40,20,.06)"
	}
}, Yl = { fx: { water: { lines: { enabled: !0 } } } }, Xl = {
	mode: "dark",
	palette: {
		bg: "#101a26",
		ink: "#f3ece2",
		accent: "#e8743b"
	},
	basemap: {
		style: "https://tiles.openfreemap.org/styles/dark",
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#101a26" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#0a1320" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#142130" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#131f2d" }
			},
			{
				match: "^highway_path$",
				paint: { "line-color": "rgba(240, 160, 64, 0.25)" }
			},
			{
				match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "rgba(240, 160, 64, 0.45)" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#f0a040" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "rgba(240, 160, 64, 0.35)" }
			},
			{
				match: "_label|^label_|^highway-name|^highway_name_|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#e9dfd2",
					"text-halo-color": "#101a26"
				}
			}
		]
	},
	ui: {
		"surface-map": "#101a26",
		"surface-base": "#101a26",
		"surface-panel": "rgba(16, 26, 38, 0.92)",
		"surface-raised": "#182536",
		"surface-selected": "rgba(232, 116, 59, 0.14)",
		"border-default": "#26364a",
		"border-strong": "#4a6078",
		"text-primary": "#f3ece2",
		"text-secondary": "#c9bfb2",
		"text-muted": "#9a9186",
		"accent-primary": "#f08a52",
		"accent-graphic": "#e8743b",
		"accent-secondary": "#f0a040",
		sun: "#ffc06a",
		focus: "#ffc06a",
		"glow-sun": "0 0 15px rgba(255, 192, 106, 0.35)",
		"glow-system": "0 0 15px rgba(240, 160, 64, 0.35)",
		warning: "#8d5d05",
		danger: "#c81a3c"
	},
	fonts: { display: "Fraunces, Georgia, 'Times New Roman', serif" },
	panel: {
		radius: 10,
		shadow: "0 18px 60px rgba(0, 0, 0, .28)"
	}
}, Zl = {
	fonts: { display: "Fraunces, Georgia, 'Times New Roman', serif" },
	panel: {
		radius: 10,
		shadow: "0 1px 2px rgba(60,40,20,.06)"
	}
}, Ql = {
	palette: {
		bg: "#efc6bb",
		accent: "#c9605a"
	},
	ui: {
		"surface-map": "#efc6bb",
		"surface-base": "#efc6bb",
		"accent-primary": "#9c3f3a",
		"accent-graphic": "#b55651",
		"text-muted": "#54575d",
		sun: "#9a661a",
		focus: "#097c97"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#efc6bb" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#c3d3da" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#e2c8b0" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#f2cfc5" }
		},
		{
			match: "^highway_path$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#ffffff" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#e8dfcf" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#f8dcd4" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#4a2a26",
				"text-halo-color": "#efc6bb"
			}
		}
	] },
	fonts: { display: "Fraunces, Georgia, 'Times New Roman', serif" },
	panel: {
		radius: 10,
		shadow: "0 1px 2px rgba(60,40,20,.06)"
	}
}, $l = {
	fx: { water: { ramp: "#99d5ba,#43e0e6,#2fd7dd,#26bde3,#44abdb" } },
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#ccd5ac" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#2fd7dd" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#8bb276" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#b1bf98" }
		}
	] }
}, eu = { fx: {
	buildingStyle: { style: "brick" },
	balloons: { enabled: !0 }
} }, tu = { fx: { buildingStyle: { style: "brick" } } }, nu = { fx: { gridCage: {
	enabled: !0,
	half: 1e3,
	spacing: 250,
	height: 300,
	color: "#1d2329",
	opacity: .6
} } }, ru = { fx: {
	fogHeight: {
		enabled: !0,
		whenReal: !0,
		base: -1,
		thickness: 160,
		density: .012,
		falloff: 3,
		color: "#d9dee2"
	},
	terrain: { exaggeration: 1.3 }
} }, iu = {
	palette: {
		bg: "#b9a98f",
		ink: "#2f3a2a",
		accent: "#2f3a2a",
		ramp: [
			"#9aa3a8",
			"#8f989d",
			"#848d92",
			"#7a8388"
		]
	},
	ui: {
		"surface-map": "#b9a98f",
		"surface-base": "#e9e3d8",
		"accent-primary": "#2f3a2a",
		"accent-graphic": "#2f3a2a",
		focus: "#2f3a2a",
		sun: "#6b4f1d"
	},
	basemap: { overrides: [
		{
			match: "^(background|landuse_residential|park|landuse_park|landcover_wood|landcover_grass)$",
			paint: {
				"background-color": "#b9a98f",
				"fill-color": "#b9a98f"
			}
		},
		{
			match: "^water$",
			paint: { "fill-color": "#9aa3a8" }
		},
		{
			match: "^(highway_|railway)",
			paint: { "line-color": "#a8987e" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#2f3a2a",
				"text-halo-color": "#b9a98f"
			}
		}
	] },
	sky: {
		day: {
			sky: "#c9c3b6",
			horizon: "#d8d2c6",
			fog: "#cfc9bc"
		},
		golden: {
			sky: "#c9c3b6",
			horizon: "#d8d2c6",
			fog: "#cfc9bc"
		}
	},
	fx: {
		relief: {
			mode: "hachures",
			opacity: .85
		},
		hillshade: { exaggeration: .35 },
		terrain: { exaggeration: 1.4 },
		fog: {
			groundBlend: .9,
			horizonBlend: .98,
			skyHorizonBlend: .9
		},
		fogHeight: {
			enabled: !0,
			whenReal: !0,
			color: "#d8d2c6",
			thickness: 160,
			density: .012,
			falloff: 3
		},
		extrusion: {
			mode: "mono",
			color: "#9aa3a8",
			unknownColor: "#9aa3a8"
		}
	}
}, au = { fx: {
	diorama: {
		shape: "circle",
		plinth: !1,
		label: !1
	},
	vitrine: { enabled: !1 },
	island: {
		enabled: !0,
		golden: !1,
		haze: 0,
		aerial: .6,
		aerialColor: "#ced3dd"
	}
} }, ou = { fx: {
	diorama: {
		shape: "circle",
		plinth: !1,
		label: !1
	},
	vitrine: { enabled: !1 },
	island: { enabled: !0 }
} }, su = {
	palette: {
		bg: "#eeece8",
		ink: "#1d2329",
		accent: "#a84030"
	},
	fx: {
		extrusion: {
			mode: "mono",
			color: "#2b3036",
			unknownColor: "#3a4047",
			verticalGradient: !0,
			opacity: 1,
			contactShadow: .3
		},
		edges: {
			color: "#8a9096",
			opacity: .5
		}
	}
}, cu = { fx: { kumiko: {
	enabled: !0,
	size: 28,
	color: "#1d2329",
	opacity: .12
} } }, lu = { fx: { diorama: {
	texture: "hypso",
	textureRamp: "humid"
} } }, uu = { fx: { diorama: {
	blockColor: "#a48d64",
	blockUnknown: "#8f7658",
	clay: "#e6dbc4",
	plinth: !0,
	plinthColor: "#6e5a3e",
	studio: !0,
	studioColor: "#efe6d2",
	reflect: .08,
	figures: !0
} } }, du = { fx: {
	cones: {
		enabled: !0,
		shape: "round",
		color: "#3e4a2a",
		spacing: 16,
		height: 11,
		radius: 4.2,
		max: 2e4,
		maxAltitude: 1750,
		maxSlope: 38,
		shadow: .28
	},
	terrain: { exaggeration: 1.2 }
} }, fu = {
	palette: {
		bg: "#ffffff",
		ink: "#323c4e",
		accent: "#414c5f",
		ramp: [
			"#323c4e",
			"#414c5f",
			"#717b8f",
			"#a6b1c2"
		]
	},
	ui: {
		"surface-map": "#ffffff",
		"surface-base": "#fbfbfc",
		"accent-primary": "#323c4e",
		"accent-graphic": "#414c5f",
		focus: "#323c4e"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#ffffff" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#e6e9ee" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#f6f7f8" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#ffffff" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#e8eaee" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#717b8f",
				"text-halo-color": "#ffffff"
			}
		}
	] },
	fx: {
		extrusion: {
			mode: "ramp",
			opacity: 1,
			verticalGradient: !1,
			color: "",
			unknownColor: "#717b8f",
			contactShadow: .28,
			contactWidth: 9
		},
		edges: { opacity: 0 },
		gridFloor: {
			enabled: !0,
			spacing: 25,
			color: "#eff0f2",
			opacity: 1,
			width: 1
		},
		hillshade: { exaggeration: .1 },
		treeBalls: {
			enabled: !0,
			color: "#6aa84f",
			size: 1,
			max: 1500
		}
	}
}, pu = {
	palette: {
		bg: "#e9e5dd",
		ink: "#1f2512",
		accent: "#2f9aa6"
	},
	fx: { diorama: {
		clay: "#828277",
		plinthColor: "#d3cfc6"
	} }
}, mu = { fx: { diorama: {
	clay: "#b2b695",
	plinthColor: "#2b382e"
} } }, hu = {
	palette: {
		bg: "#f0e4cf",
		ink: "#2b2118",
		accent: "#9a4a22"
	},
	fx: {
		hillshade: { exaggeration: .9 },
		terrain: { exaggeration: 1.8 },
		edges: { opacity: .2 },
		extrusion: {
			mode: "mono",
			color: "#f6efe2",
			unknownColor: "#ece2cf",
			verticalGradient: !0,
			opacity: 1,
			contactShadow: .45,
			contactWidth: 9
		},
		diorama: { studio: !0 }
	}
}, gu = {
	palette: {
		bg: "#f6d7b5",
		ink: "#6b3f3f",
		accent: "#a86a6a",
		ramp: [
			"#a86a6a",
			"#a86a6a",
			"#b57878",
			"#c28787"
		]
	},
	ui: {
		"surface-map": "#f6d7b5",
		"surface-base": "#fbe9d6",
		"accent-primary": "#7a4444",
		"accent-graphic": "#a86a6a",
		focus: "#7a4444"
	},
	basemap: { overrides: [
		{
			match: "^(background|landuse_residential|park|landuse_park|landcover_wood|landcover_grass)$",
			paint: {
				"background-color": "#f6d7b5",
				"fill-color": "#f6d7b5"
			}
		},
		{
			match: "^water$",
			paint: { "fill-color": "#eccaa6" }
		},
		{
			match: "^(highway_|railway)",
			paint: { "line-color": "#efcda8" }
		},
		{
			match: "^(place_|highway_name_|water_name)",
			paint: { "text-opacity": 0 }
		}
	] },
	fx: {
		extrusion: {
			mode: "mono",
			color: "#a86a6a",
			unknownColor: "#a86a6a",
			opacity: 1,
			verticalGradient: !0,
			contactShadow: 0
		},
		edges: { opacity: 0 },
		fogHeight: {
			enabled: !0,
			color: "#8da0aa",
			thickness: 40,
			density: .02,
			falloff: 3
		}
	}
}, _u = { fx: { diorama: {
	studio: !0,
	groundSpecular: !0,
	groundF0: .025,
	groundF90: .3
} } }, vu = { fx: { diorama: {
	studio: !0,
	studioEnv: "softbox",
	studioMood: .45,
	studioShadow: .01,
	reflect: .45,
	reflectFalloff: 2.5
} } }, yu = { fx: { diorama: { studio: !0 } } }, bu = { fx: { diorama: { pixelShadow: 160 } } }, xu = { fx: {
	diorama: {
		showcase: !0,
		showcaseOrbit: 20,
		plinth: !0,
		plinthColor: "#3a2a1c",
		showcaseLight: "#f2dcb0",
		showcaseBackground: "#2a1f18"
	},
	vitrine: {
		enabled: !0,
		roughness: .03,
		ior: 1.5,
		frameColor: "#b58a3a",
		frameWidth: .006
	}
} }, Su = { fx: {
	diorama: {
		showcase: !0,
		showcaseOrbit: 20,
		plinth: !0,
		showcaseLight: "#f5a81c"
	},
	vitrine: {
		enabled: !0,
		roughness: .03,
		ior: 1.5,
		frameColor: "#050505",
		frameWidth: .003
	}
} }, Cu = { fx: {
	diorama: {
		showcase: !0,
		showcaseOrbit: 20,
		plinth: !0,
		clearWater: !0,
		figures: !0
	},
	vitrine: {
		enabled: !0,
		roughness: .03,
		ior: 1.5,
		frameColor: "#0e0e0e",
		frameWidth: .003
	}
} }, wu = { fx: { skyLabels: { enabled: !0 } } }, Tu = {
	palette: {
		bg: "#e0643a",
		ink: "#0a101c",
		accent: "#0e1626",
		ramp: [
			"#0e1626",
			"#141e33",
			"#1b2740",
			"#22304d"
		]
	},
	ui: {
		"surface-map": "#e0643a",
		"surface-base": "#0a101c",
		"accent-primary": "#f08a4b",
		"accent-graphic": "#f08a4b",
		focus: "#f08a4b"
	},
	basemap: { overrides: [
		{
			match: "^(background|landuse_residential|park|landuse_park|landcover_wood|landcover_grass|water)$",
			paint: {
				"background-color": "#d4532c",
				"fill-color": "#d4532c"
			}
		},
		{
			match: "^(highway_|railway)",
			paint: { "line-color": "#c4492a" }
		},
		{
			match: "^(place_|highway_name_|water_name)",
			paint: { "text-opacity": 0 }
		}
	] },
	sky: {
		day: {
			sky: "#e2683a",
			horizon: "#f08a4b",
			fog: "#e2683a"
		},
		golden: {
			sky: "#e2683a",
			horizon: "#f08a4b",
			fog: "#e2683a"
		},
		night: {
			sky: "#c14a26",
			horizon: "#e2683a",
			fog: "#c14a26"
		}
	},
	effects: [],
	fx: {
		extrusion: {
			mode: "ramp",
			opacity: 1,
			verticalGradient: !1,
			contactShadow: 0
		},
		edges: { opacity: 0 },
		light: { exposure: 1 }
	}
}, Eu = {
	palette: {
		bg: "#100e0d",
		ink: "#d7d7d4",
		accent: "#aa8861",
		ramp: [
			"#2d2018",
			"#55402e",
			"#aa8861",
			"#cdb59c"
		]
	},
	ui: {
		"surface-map": "#100e0d",
		"surface-base": "#141110",
		"accent-primary": "#d7d7d4",
		"accent-graphic": "#cdb59c",
		focus: "#d7d7d4"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#100e0d" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#1a1714" }
		},
		{
			match: "^(landuse_park|landcover_wood|park)$",
			paint: { "fill-color": "#181512" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#13110f" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#2d2018" }
		},
		{
			match: "^(highway_major_inner|highway_motorway_inner)$",
			paint: { "line-color": "#55402e" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#d7d7d4",
				"text-halo-color": "#100e0d"
			}
		}
	] },
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes"
	],
	fx: {
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		},
		extrusion: {
			mode: "ramp",
			opacity: 1,
			verticalGradient: !0
		},
		fog: {
			groundBlend: .6,
			horizonBlend: .85,
			skyHorizonBlend: .7
		},
		twilightSky: !0
	}
}, Du = {
	palette: {
		bg: "#07090c",
		ink: "#e8d8bc",
		accent: "#ffb454"
	},
	ui: {
		"surface-map": "#07090c",
		"surface-base": "#0b0e12",
		"accent-primary": "#ffb454",
		"accent-graphic": "#ffb454",
		focus: "#ffb454"
	},
	basemap: {
		overrides: [
			{
				match: "^background$",
				paint: { "background-color": "#07090c" }
			},
			{
				match: "^water$",
				paint: { "fill-color": "#05070a" }
			},
			{
				match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
				paint: { "fill-color": "#0b0f0c" }
			},
			{
				match: "^landuse_residential$",
				paint: { "fill-color": "#0a0c10" }
			},
			{
				match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
				paint: { "line-color": "#161a20" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_inner$",
				paint: { "line-color": "#2a2f38" }
			},
			{
				match: "^highway_(major|motorway|motorway_bridge)_casing$",
				paint: { "line-color": "#07090c" }
			},
			{
				match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
				paint: {
					"text-color": "#e8d8bc",
					"text-halo-color": "#07090c"
				}
			}
		],
		hillshade: { opacity: .5 }
	},
	fx: {
		hillshade: { exaggeration: .9 },
		terrain: { exaggeration: 1.4 },
		extrusion: {
			mode: "mono",
			color: "#0d1117",
			unknownColor: "#0d1117",
			verticalGradient: !1,
			opacity: 1,
			contactShadow: .2
		},
		streetLamps: {
			enabled: !0,
			scale: 1.6,
			glow: 1.6
		},
		bloom: {
			enabled: !0,
			strength: .9,
			radius: .5,
			threshold: .2,
			resolution: .5
		},
		edges: { enabled: !1 }
	}
}, Ou = {
	palette: {
		bg: "#040404",
		ink: "#cac592",
		accent: "#d28b51"
	},
	sky: { night: {
		sky: "#040404",
		horizon: "#0d0d10",
		fog: "#121316"
	} },
	fx: {
		spikes: {
			ramp: "#866946,#be6f47,#d28b51,#ffd040",
			log: !0,
			tipFade: !0,
			scale: 1
		},
		atmosphere: {
			rimA: "#272522",
			rimB: "#121316",
			power: 4,
			intensity: .25
		}
	}
}, ku = {
	palette: {
		bg: "#000000",
		ink: "#e8f4f8",
		accent: "#429daf"
	},
	sky: { night: {
		sky: "#000000",
		horizon: "#0b2831",
		fog: "#05181f"
	} },
	fx: {
		atmosphere: {
			rimA: "#2a616d",
			rimB: "#53939c",
			power: 3,
			intensity: .6,
			width: 1.08
		},
		arcs: {
			color: "#e8f4f8",
			headColor: "#ffffff",
			width: 1,
			tail: .35
		}
	}
}, Au = {
	palette: {
		bg: "#0b2a5a",
		ink: "#f3ecd0",
		accent: "#ffe38a"
	},
	ui: {
		"surface-map": "#0b2a5a",
		"surface-base": "#0a2350",
		"accent-primary": "#ffe38a",
		"accent-graphic": "#ffe38a",
		focus: "#ffe38a"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#0b2a5a" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#0a2350" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#0d3068" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#0c2c60" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#6f89b8" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#f3ecd0" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#0b2a5a" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#f3ecd0",
				"text-halo-color": "#0b2a5a"
			}
		}
	] },
	fx: {
		extrusion: {
			mode: "mono",
			color: "#12377a",
			unknownColor: "#12377a",
			verticalGradient: !1,
			opacity: 1,
			contactShadow: 0
		},
		edges: { enabled: !1 },
		windowLights: "on",
		stars: { enabled: !0 },
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		}
	}
}, ju = {
	palette: { accent: "#1aa6c9" },
	ui: {
		"accent-secondary": "#1aa6c9",
		"accent-graphic": "#1aa6c9",
		warning: "#ff7a1a",
		positive: "#29d17d"
	},
	fx: { hud: {
		tactical: !0,
		tacticalMode: "normal"
	} }
}, Mu = { fx: {
	routeRibbon: {
		enabled: !0,
		ref: "35",
		from: "#ff2d8a",
		to: "#ff9b2f"
	},
	bloom: {
		enabled: !0,
		threshold: .7,
		strength: .7
	}
} }, Nu = { fx: { pins: {
	paper: !0,
	stalk: 28
} } }, Pu = {
	palette: {
		bg: "#050c1a",
		ink: "#c9d8f2",
		accent: "#ff9a3c",
		ramp: [
			"#0b1a33",
			"#13284a",
			"#1c3762",
			"#27497d"
		]
	},
	fx: {
		extrusion: {
			mode: "mono",
			color: "#1a3058",
			unknownColor: "#13213d",
			opacity: .95
		},
		fogHeight: {
			enabled: !0,
			color: "#0b1a33",
			thickness: 180,
			density: .005
		},
		navMarks: {
			enabled: !0,
			color: "#9fb6dc",
			opacity: .7
		},
		driveSigns: { enabled: !0 },
		vehicle: {
			halo: .8,
			haloColor: "#ff9a3c"
		}
	}
}, Fu = { fx: {
	extrusion: {
		mode: "mono",
		color: "#161a2b",
		opacity: 1
	},
	buildingStyle: { style: "neon" }
} }, Iu = { fx: { heat: {
	ramp: "#ff2bd6, #8a5cff, #00e5ff, #eafffd",
	radius: 1.25,
	intensity: 1.3,
	opacity: 1.05
} } }, Lu = {
	palette: { bg: "#0a1122" },
	ui: { "surface-map": "#0a1122" },
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#0a1122" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#050913" }
		},
		{
			match: "^waterway",
			paint: { "line-color": "#07101f" }
		},
		{
			match: "^landuse_residential$",
			paint: {
				"fill-color": "#111a31",
				"fill-opacity": .7
			}
		},
		{
			match: "^landcover_wood$",
			paint: {
				"fill-color": "#0c1a24",
				"fill-opacity": .6
			}
		},
		{
			match: "^(landuse_park|park)$",
			paint: { "fill-color": "#0d1d22" }
		},
		{
			match: "^building$",
			paint: {
				"fill-color": "#141e36",
				"fill-outline-color": "#1f2c4c"
			}
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#1b2746" }
		},
		{
			match: "^highway_(major|motorway)_inner$",
			paint: { "line-color": "#2a3a66" }
		},
		{
			match: "^(highway_major_casing|highway_motorway_casing)$",
			paint: { "line-color": "#141e36" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#6f80ad",
				"text-halo-color": "#050913"
			}
		},
		{
			match: "^highway_name",
			paint: {
				"text-color": "#56658f",
				"text-halo-color": "#050913"
			}
		},
		{
			match: "^(landuse_pitch|pitch)$",
			paint: { "fill-color": "#3a403c" }
		}
	] },
	fx: {
		extrusion: {
			mode: "hue",
			opacity: .82,
			verticalGradient: !0,
			unknownColor: "#5f646d",
			contactShadow: 0,
			hue: {
				turn: .003,
				offset: .62,
				saturation: .72,
				value: .92,
				step: 15,
				maxH: 330,
				glow: 0,
				glowWidth: 10,
				emissive: .06,
				bloom: .8
			},
			shader: !0
		},
		bloom: {
			enabled: !0,
			strength: .35,
			radius: .5,
			threshold: .2,
			resolution: .5
		},
		stadiums: {
			enabled: !0,
			color: "#eef3ff",
			seat: "#bcd0ff",
			roof: !0,
			roofOpacity: .6,
			rim: !0,
			glow: .55,
			masts: !1,
			hideBuildings: !0
		},
		roofs: { enabled: !1 },
		windowLights: "off",
		traffic: "off",
		roadLamps: "off",
		streetLamps: { enabled: !1 },
		cars: { enabled: !1 }
	},
	sky: { night: {
		sky: "#101a2c",
		horizon: "#2a3a56",
		fog: "#1a2438"
	} }
}, Ru = {
	palette: {
		bg: "#0d0e10",
		ink: "#dcdbd1",
		accent: "#e8a040",
		ramp: [
			"#0d0e10",
			"#272725",
			"#554e45",
			"#8c8279"
		]
	},
	ui: {
		"surface-map": "#0d0e10",
		"surface-base": "#111214",
		"accent-primary": "#dcdbd1",
		"accent-graphic": "#e8a040",
		focus: "#dcdbd1",
		sun: "#e8a040"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#0d0e10" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#121315" }
		},
		{
			match: "^(landuse_park|landcover_wood|park)$",
			paint: { "fill-color": "#111210" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#0f1012" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#b8b3a3",
				"text-halo-color": "#0d0e10"
			}
		}
	] },
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes"
	],
	fx: {
		shopFronts: {
			enabled: !0,
			color: "#f2c27a"
		},
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		},
		extrusion: {
			mode: "mono",
			color: "#1a1a19",
			unknownColor: "#151514",
			opacity: 1
		},
		glow: {
			spill: .22,
			coreWhite: .15
		},
		helipads: {
			enabled: !0,
			color: "#ffffff",
			radius: 9
		}
	}
}, zu = {
	palette: {
		bg: "#121110",
		ink: "#eee2b3",
		accent: "#a38559",
		ramp: [
			"#2b2a27",
			"#534530",
			"#604e2e",
			"#a38559"
		]
	},
	ui: {
		"surface-map": "#121110",
		"surface-base": "#151412",
		"accent-primary": "#eee2b3",
		"accent-graphic": "#a38559",
		focus: "#eee2b3"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#121110" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#1b1a17" }
		},
		{
			match: "^(landuse_park|landcover_wood|park)$",
			paint: { "fill-color": "#1a1914" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#161512" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#2b2a27" }
		},
		{
			match: "^(highway_major_inner|highway_motorway_inner)$",
			paint: { "line-color": "#534530" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#eee2b3",
				"text-halo-color": "#121110"
			}
		}
	] },
	sky: { golden: {
		sky: "#604e2e",
		horizon: "#eee2b3",
		fog: "#a38559"
	} },
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes"
	],
	fx: {
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		},
		extrusion: {
			mode: "ramp",
			opacity: 1,
			verticalGradient: !0
		},
		fog: {
			groundBlend: .75,
			horizonBlend: .95,
			skyHorizonBlend: .8
		},
		fogHeight: {
			enabled: !0,
			color: "#a38559",
			thickness: 260,
			density: .0035,
			falloff: 1
		},
		bloom: {
			enabled: !0,
			threshold: .85,
			strength: .6
		},
		floodlit: {
			enabled: !0,
			color: "#d6e6ff",
			intensity: 1
		},
		reflections: {
			enabled: !0,
			opacity: .55,
			tint: "#3a2c1c"
		}
	}
}, Bu = { fx: {
	twilightSky: !0,
	waterMirror: {
		enabled: !0,
		sky: "moment",
		mirrorSky: !0,
		reachCull: !0,
		facadeLight: "moment",
		cityFromZoom: 15.5,
		near: 150,
		max: 600,
		facadeStretch: 1,
		color: "#0e1a24",
		sun: "#ffd6a0",
		reflect: .9,
		distortion: .014,
		blur: .35,
		facadeShade: .7,
		facadeGradient: .5,
		roofLine: .6,
		windows: .3,
		windowColor: "#ffd28a",
		ripple: .5,
		rippleSize: 1.4,
		shoreFade: 2,
		levelRadius: 600
	}
} }, Vu = {
	palette: {
		bg: "#090505",
		ink: "#b69d84",
		accent: "#4a301c",
		ramp: [
			"#2a1f16",
			"#45423f",
			"#4a301c",
			"#45423f"
		]
	},
	ui: {
		"surface-map": "#090505",
		"surface-base": "#0e0a09",
		"accent-primary": "#b69d84",
		"accent-graphic": "#b69d84",
		focus: "#b69d84"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#090505" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#0e1a26" }
		},
		{
			match: "^(landuse_park|landcover_wood|park)$",
			paint: { "fill-color": "#0f0c0a" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#0c0908" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#2a1f16" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#b69d84",
				"text-halo-color": "#090505"
			}
		}
	] },
	sky: {
		golden: {
			sky: "#0e243a",
			horizon: "#45423f",
			fog: "#0e243a"
		},
		night: {
			sky: "#0e243a",
			horizon: "#2a1f16",
			fog: "#0e1a26"
		}
	},
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes"
	],
	fx: {
		shopFronts: {
			enabled: !0,
			color: "#f2c27a"
		},
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		},
		extrusion: {
			mode: "ramp",
			opacity: 1,
			verticalGradient: !0
		},
		blueHour: {
			enabled: !0,
			color: "#e8a865",
			maxDepth: 4
		},
		twilightSky: !0,
		floodlit: {
			enabled: !0,
			color: "#d6e6ff",
			intensity: 1
		}
	}
}, Hu = {
	palette: {
		bg: "#121110",
		ink: "#eee2b3",
		accent: "#a38559",
		ramp: [
			"#2b2a27",
			"#534530",
			"#604e2e",
			"#a38559"
		]
	},
	ui: {
		"surface-map": "#121110",
		"surface-base": "#151412",
		"accent-primary": "#eee2b3",
		"accent-graphic": "#a38559",
		focus: "#eee2b3"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#121110" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#1b1a17" }
		},
		{
			match: "^(landuse_park|landcover_wood|park)$",
			paint: { "fill-color": "#1a1914" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#161512" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#2b2a27" }
		},
		{
			match: "^(highway_major_inner|highway_motorway_inner)$",
			paint: { "line-color": "#534530" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#eee2b3",
				"text-halo-color": "#121110"
			}
		}
	] },
	sky: { golden: {
		sky: "#604e2e",
		horizon: "#eee2b3",
		fog: "#a38559"
	} },
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes"
	],
	fx: {
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		},
		extrusion: {
			mode: "ramp",
			opacity: 1,
			verticalGradient: !0
		},
		fog: {
			groundBlend: .75,
			horizonBlend: .95,
			skyHorizonBlend: .8
		},
		fogHeight: {
			enabled: !0,
			color: "#a38559",
			thickness: 260,
			density: .0035,
			falloff: 1
		},
		bloom: {
			enabled: !0,
			threshold: .85,
			strength: .6
		},
		floodlit: {
			enabled: !0,
			color: "#d6e6ff",
			intensity: 1
		}
	}
}, Uu = {
	palette: {
		bg: "#010203",
		ink: "#ffe9c4",
		accent: "#ffb454"
	},
	ui: {
		"surface-map": "#010203",
		"surface-base": "#05080b",
		"accent-primary": "#ffb454",
		"accent-graphic": "#ffb454",
		focus: "#ffb454"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#010203" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#010203" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#010203" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#010203" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#1b1812" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#3a2f1c" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#010203" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#ffe9c4",
				"text-halo-color": "#010203"
			}
		}
	] },
	fx: {
		extrusion: {
			mode: "mono",
			color: "#030507",
			unknownColor: "#030507",
			verticalGradient: !1,
			opacity: 1,
			contactShadow: 0
		},
		edges: { enabled: !1 },
		windowLights: "on",
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1.4
		},
		shopFronts: {
			enabled: !0,
			color: "#f2c27a"
		},
		bloom: {
			enabled: !0,
			strength: .9,
			radius: .5,
			threshold: .2,
			resolution: .5
		}
	}
}, Wu = { fx: { imagery: {
	brightnessMax: .45,
	saturation: -.7,
	contrast: .12
} } }, Gu = {
	palette: {
		bg: "#110e0d",
		ink: "#fffffe",
		accent: "#e87a2a"
	},
	ui: {
		"surface-map": "#110e0d",
		"surface-base": "#110e0d",
		"surface-raised": "#1c1715",
		"text-primary": "#fffffe",
		"text-secondary": "#c0a494",
		"text-muted": "#a08c80",
		"accent-primary": "#e87a2a",
		"accent-graphic": "#e87a2a",
		"accent-secondary": "#b48a73",
		"clip-accent": "#e87a2a",
		focus: "#e87a2a"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#110e0d" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#0e0d0d" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#171412" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#14110f" }
		},
		{
			match: "^(highway_minor|highway_path|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#2e2928" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_(inner|casing)$",
			paint: { "line-color": "#463f40" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#c0a494",
				"text-halo-color": "#110e0d"
			}
		}
	] }
}, Ku = { fx: { pulses: { enabled: !0 } } }, qu = { fx: { chromaticHillshade: {
	enabled: !0,
	azimuth: -1,
	spread: 120,
	altitude: 35,
	colors: "#ff7a59,#ffc857,#b07cff",
	base: "",
	blend: "screen",
	strength: .6
} } }, Ju = { fx: { joy: {
	rows: 80,
	scale: 5,
	ramp: "#1f3b4d,#2e6f73,#5fa37a,#c9c27a,#f1e3c2,#ffffff",
	colorBy: "height",
	dark: !0,
	text: !1,
	lineWidth: 1.4
} } }, Yu = {
	palette: {
		bg: "#170d08",
		ink: "#f0d3bf",
		accent: "#d2682a"
	},
	ui: {
		"surface-map": "#170d08",
		"surface-base": "#1c110b",
		"accent-primary": "#e0824a",
		"accent-graphic": "#e0824a",
		focus: "#e0824a"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#170d08" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#1a1210" }
		},
		{
			match: "^(landuse_park|landcover_wood|landcover_grass|park)$",
			paint: { "fill-color": "#241710" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#1f130d" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#4a2c1c" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_inner$",
			paint: { "line-color": "#a4562a" }
		},
		{
			match: "^highway_(major|motorway|motorway_bridge)_casing$",
			paint: { "line-color": "#2e1a10" }
		},
		{
			match: "_label|^label_|^highway-name|^airport$|^place_|^poi|_name",
			paint: {
				"text-color": "#e8c9b3",
				"text-halo-color": "#170d08"
			}
		}
	] },
	fx: { extrusion: {
		mode: "mono",
		color: "#7a3b1e",
		unknownColor: "#5e2d17",
		verticalGradient: !0,
		opacity: 1,
		contactShadow: .4
	} }
}, Xu = {
	palette: {
		bg: "#212c2c",
		ink: "#a3a28e",
		accent: "#979271",
		ramp: [
			"#212c2c",
			"#45473a",
			"#867961",
			"#979271"
		]
	},
	ui: {
		"surface-map": "#212c2c",
		"surface-base": "#1b2424",
		"accent-primary": "#a3a28e",
		"accent-graphic": "#979271",
		focus: "#a3a28e"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#212c2c" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#2b3433" }
		},
		{
			match: "^(landuse_park|landcover_wood)$",
			paint: { "fill-color": "#2a332c" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#262f2d" }
		},
		{
			match: "^(highway_minor|highway_motorway_subtle|highway_path)$",
			paint: { "line-color": "#45473a" }
		},
		{
			match: "^(highway_major_subtle|highway_major_inner|highway_motorway_inner)$",
			paint: { "line-color": "#867961" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#a3a28e",
				"text-halo-color": "#212c2c"
			}
		},
		{
			match: "^(highway_name_|water_name)",
			paint: {
				"text-color": "#867961",
				"text-halo-color": "#212c2c"
			}
		}
	] },
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes"
	],
	fx: {
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		},
		extrusion: {
			mode: "mono",
			color: "#45473a",
			unknownColor: "#3a3d33",
			opacity: .95
		},
		fogHeight: {
			enabled: !0,
			color: "#6d6b5b",
			thickness: 140,
			density: .012,
			falloff: 3
		},
		fog: {
			groundBlend: .85,
			horizonBlend: .95,
			skyHorizonBlend: .85,
			silhouette: .8
		},
		beacon: {
			enabled: !0,
			size: 9,
			reflect: !0,
			length: 360,
			opacity: .95
		}
	}
}, Zu = {
	palette: {
		bg: "#0e0e0e",
		ink: "#bca98f",
		accent: "#5f4f3e",
		ramp: [
			"#281f19",
			"#2d2f32",
			"#4c3526",
			"#5f4f3e"
		]
	},
	ui: {
		"surface-map": "#0e0e0e",
		"surface-base": "#121212",
		"accent-primary": "#bca98f",
		"accent-graphic": "#bca98f",
		focus: "#bca98f"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#0e0e0e" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#16181a" }
		},
		{
			match: "^(landuse_park|landcover_wood|park)$",
			paint: { "fill-color": "#141412" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#111111" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#281f19" }
		},
		{
			match: "^(highway_major_inner|highway_motorway_inner)$",
			paint: { "line-color": "#4c3526" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#bca98f",
				"text-halo-color": "#0e0e0e"
			}
		}
	] },
	sky: {
		night: {
			sky: "#1c2430",
			horizon: "#2d2f32",
			fog: "#16191d"
		},
		golden: {
			sky: "#2a3240",
			horizon: "#5f4f3e",
			fog: "#2d2f32"
		}
	},
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes"
	],
	fx: {
		shopFronts: {
			enabled: !0,
			color: "#f2c27a"
		},
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		},
		extrusion: {
			mode: "ramp",
			opacity: 1,
			verticalGradient: !0
		},
		fogHeight: {
			enabled: !0,
			color: "#2d2f32",
			thickness: 220,
			density: .003,
			falloff: 1
		},
		floodlit: {
			enabled: !0,
			color: "#d6e6ff",
			intensity: 1.1
		}
	}
}, Qu = {
	palette: {
		bg: "#1e1c17",
		ink: "#c9cab9",
		accent: "#a69768",
		ramp: [
			"#554e45",
			"#5e5034",
			"#7f7862",
			"#a69768"
		]
	},
	ui: {
		"surface-map": "#1e1c17",
		"surface-base": "#191712",
		"accent-primary": "#c9cab9",
		"accent-graphic": "#a69768",
		focus: "#c9cab9"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#1e1c17" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#28251f" }
		},
		{
			match: "^(landuse_park|landcover_wood|park)$",
			paint: { "fill-color": "#242219" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#211f19" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#554e45" }
		},
		{
			match: "^(highway_major_inner|highway_motorway_inner)$",
			paint: { "line-color": "#7f7862" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#c9cab9",
				"text-halo-color": "#1e1c17"
			}
		}
	] },
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes"
	],
	fx: {
		shopFronts: {
			enabled: !0,
			color: "#f2c27a"
		},
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		},
		extrusion: {
			mode: "ramp",
			opacity: 1,
			verticalGradient: !0
		},
		fogHeight: {
			enabled: !0,
			color: "#7f7862",
			thickness: 120,
			density: .007,
			falloff: 2
		},
		fog: { silhouette: .9 },
		chosen: { style: "cold-white" },
		floodlit: {
			enabled: !0,
			color: "#d6e6ff",
			intensity: 1
		},
		pitches: {
			enabled: !0,
			color: "#1e1c17",
			opacity: .92
		}
	}
}, $u = {
	palette: {
		bg: "#0e0b08",
		ink: "#d2c8a1",
		accent: "#9a8d5f",
		ramp: [
			"#2e2415",
			"#4d351c",
			"#62543a",
			"#9a8d5f"
		]
	},
	ui: {
		"surface-map": "#0e0b08",
		"surface-base": "#14100b",
		"accent-primary": "#d2c8a1",
		"accent-graphic": "#9a8d5f",
		focus: "#d2c8a1"
	},
	basemap: { overrides: [
		{
			match: "^background$",
			paint: { "background-color": "#0e0b08" }
		},
		{
			match: "^water$",
			paint: { "fill-color": "#1b150d" }
		},
		{
			match: "^(landuse_park|landcover_wood|park)$",
			paint: { "fill-color": "#161208" }
		},
		{
			match: "^landuse_residential$",
			paint: { "fill-color": "#120e09" }
		},
		{
			match: "^(highway_path|highway_minor|highway_motorway_subtle|highway_major_subtle)$",
			paint: { "line-color": "#2e2415" }
		},
		{
			match: "^(highway_major_inner|highway_motorway_inner)$",
			paint: { "line-color": "#4d351c" }
		},
		{
			match: "^place_",
			paint: {
				"text-color": "#d2c8a1",
				"text-halo-color": "#0e0b08"
			}
		}
	] },
	effects: [
		"carriageways",
		"street-halo",
		"suburb-boxes"
	],
	fx: {
		shopFronts: {
			enabled: !0,
			color: "#f2c27a"
		},
		streetLamps: {
			enabled: !0,
			scale: 1,
			glow: 1
		},
		extrusion: {
			mode: "ramp",
			opacity: 1,
			verticalGradient: !0
		},
		fogHeight: {
			enabled: !0,
			color: "#62543a",
			thickness: 120,
			density: .008,
			falloff: 2
		},
		fog: { silhouette: .9 },
		chosen: { style: "cold-white" },
		floodlit: {
			enabled: !0,
			color: "#d6e6ff",
			intensity: 1
		}
	}
}, ed = { fx: {
	precip: { source: "real" },
	snow: { cover: "real" }
} }, td = { fx: { paperEdge: {
	enabled: !0,
	shape: "circle",
	radius: .8,
	seed: "pen-and-paper"
} } }, nd = { fx: { paperEdge: {
	enabled: !0,
	shape: "circle",
	radius: .8,
	seed: "pen-and-paper"
} } }, rd = {
	sky: {
		golden: {
			sky: "#2c568c",
			horizon: "#ebd1b5",
			fog: "#dcc5ae"
		},
		day: {
			sky: "#2c568c",
			horizon: "#ebd1b5",
			fog: "#dcc5ae"
		}
	},
	fx: {
		windowLights: "on",
		light: {
			hemiSky: "#9abbe6",
			hemiGround: "#c88a62"
		},
		grade: {
			lut: "film-golden",
			exposure: 1.04,
			warmth: .56,
			vignette: .12
		}
	}
}, id = {
	sky: {
		golden: {
			sky: "#8a9bb4",
			horizon: "#f0a85a",
			fog: "#dcb07a"
		},
		day: {
			sky: "#9db4cc",
			horizon: "#efd8b8",
			fog: "#dcc3a0"
		}
	},
	fx: {
		windowLights: "on",
		grade: {
			tone: "agx",
			toneExposure: 1.15,
			toneMix: .75,
			suppressGreen: .2,
			lut: "golden-photo",
			live: !0,
			vignette: .28
		},
		godRays: {
			enabled: !0,
			intensity: 1,
			threshold: .5,
			radius: .6,
			color: "#ffd9a8",
			core: .04,
			halo: .45
		},
		lensFlare: {
			enabled: !0,
			strength: .55
		},
		fogHeight: {
			density: .002,
			thickness: 320,
			sunGlow: 1,
			sunGlowColor: "#ffc98a",
			sunGlowPower: 5,
			clearNear: 350
		},
		clouds: {
			sky: "scattered",
			underlit: !0,
			rim: 1.4,
			opacity: .65,
			color: "#f4cfae"
		},
		sunShadows: {
			softness: 2,
			opacity: .5,
			color: "#3a3f6e",
			maxLength: 900
		},
		waterMirror: {
			sun: "#ffd08a",
			reflect: .55,
			ripple: .9,
			lamps: !0,
			lampsNear: 60
		},
		crows: {
			enabled: !0,
			anchors: "gbif-a",
			count: 240
		},
		stars: { enabled: !0 }
	}
}, ad = { fx: {
	realismMax: {
		wetness: .75,
		wetSource: "manual"
	},
	streetSurface: { gloss: 1.2 }
} }, od = {
	sky: {
		golden: {
			sky: "#2c568c",
			horizon: "#ebd1b5",
			fog: "#dcc5ae"
		},
		day: {
			sky: "#2c568c",
			horizon: "#ebd1b5",
			fog: "#dcc5ae"
		}
	},
	fx: {
		windowLights: "on",
		light: {
			hemiSky: "#9abbe6",
			hemiGround: "#c88a62"
		},
		grade: {
			lut: "film-golden",
			exposure: 1.04,
			warmth: .56,
			vignette: .12
		}
	}
}, sd = {
	sky: {
		golden: {
			sky: "#8a9bb4",
			horizon: "#f0a85a",
			fog: "#dcb07a"
		},
		day: {
			sky: "#9db4cc",
			horizon: "#efd8b8",
			fog: "#dcc3a0"
		}
	},
	fx: {
		windowLights: "on",
		grade: {
			tone: "agx",
			toneExposure: 1.15,
			toneMix: .75,
			suppressGreen: .2,
			lut: "golden-photo",
			live: !0,
			vignette: .28
		},
		godRays: {
			enabled: !0,
			intensity: 1,
			threshold: .5,
			radius: .6,
			color: "#ffd9a8",
			core: .04,
			halo: .45
		},
		lensFlare: {
			enabled: !0,
			strength: .55
		},
		fogHeight: {
			density: .002,
			thickness: 320,
			sunGlow: 1,
			sunGlowColor: "#ffc98a",
			sunGlowPower: 5,
			clearNear: 350
		},
		clouds: {
			sky: "scattered",
			underlit: !0,
			rim: 1.4,
			opacity: .65,
			color: "#f4cfae"
		},
		sunShadows: {
			softness: 2,
			opacity: .5,
			color: "#3a3f6e",
			maxLength: 900
		},
		waterMirror: {
			sun: "#ffd08a",
			reflect: .55,
			ripple: .9,
			lamps: !0,
			lampsNear: 60
		},
		crows: {
			enabled: !0,
			anchors: "gbif-a",
			count: 240
		},
		stars: { enabled: !0 }
	}
}, cd = {
	id: "11-sunet-cluj",
	day: 11,
	place: "cluj-napoca",
	title: {
		ro: "Orașul, cu ochii închiși",
		en: "The city, eyes closed"
	},
	objective: {
		ro: "Două ferestre, o întrebare: ce auzi de la geam?",
		en: "Two windows, one question: what do you hear from yours?"
	},
	theme: "noapte",
	modules: ["cladiri-3d", "marea-sunet"],
	t: "2026-11-11T03:00",
	howToRead: [{
		en: "The color of a street is its estimated level, from its road class in OpenStreetMap and its 30 km/h zones: red is higher in the model, green is lower in the model. Road-class estimate, not a measurement",
		ro: "Culoarea unei străzi e nivelul ei estimat, după clasa drumului din OpenStreetMap și zonele de 30 km/h: roșu e mai sus în model, verde mai jos în model. Estimare după clasa drumului, nu o măsurătoare"
	}, {
		en: "The haze follows the estimate from 03:00 to 06:30, by an illustrative hourly profile, and the sea of sound stands as a relief of it (24 m for each dB above 50, a visual convention); its shapes are decorative.",
		ro: "Ceața urmează estimarea de la 03:00 la 06:30, după un profil orar ilustrativ, iar marea de sunet stă ca un relief al ei (24 m pentru fiecare dB peste 50, convenție vizuală); formele ei sunt decorative."
	}],
	steps: [
		{
			cam: [
				23.58916,
				46.77081,
				18.07,
				-117,
				75
			],
			duration: 3,
			title: {
				en: "The window",
				ro: "Fereastra"
			},
			text: {
				en: "What do you hear from your window? A window on Strada Regele Ferdinand, the street running down to Piața Unirii and St Michael's, with the estimated noise of its roads.",
				ro: "Ce auzi tu de la geam? O fereastră pe Strada Regele Ferdinand, strada care coboară spre Piața Unirii și Sfântul Mihail, cu zgomotul estimat al drumurilor."
			},
			sub: {
				en: "What do you hear from your window?",
				ro: "Ce auzi tu de la geam?"
			},
			modules: [
				"zgomot",
				"marea-sunet",
				"cladiri-3d"
			],
			credits: ["noise-estimate"],
			fx: {
				windows: {
					glow: .15,
					shareScale: .35,
					farGain: 1.6
				},
				soundSweep: {
					from: 80,
					to: 45,
					at: 0,
					seconds: 1.5
				},
				soundLegend: { kind: "estimate" },
				streetLamps: { enabled: !1 },
				extrusion: {
					shader: !0,
					mode: "mono",
					color: "#6f7c8a",
					unknownColor: "#6f7c8a",
					fallback: "mesh"
				},
				cars: {
					enabled: !1,
					realistic: !0,
					share: .5
				},
				clipMap: { labels: "nothing" },
				noiseVolume: {
					form: "blanket",
					opacity: .3,
					sparkleGlow: !0,
					sparkleGlowSize: 3.5
				},
				maquettes: { enabled: !0 },
				windowLights: "on",
				lightColor: "#d8d6d0",
				traffic: "on",
				roadLamps: "off",
				trafficGain: .45,
				timecode: { enabled: !1 }
			}
		},
		{
			cam: [
				23.5897,
				46.7697,
				17,
				230,
				62
			],
			duration: 5.2,
			title: {
				en: "Piața Unirii",
				ro: "Piața Unirii"
			},
			text: {
				en: "Piața Unirii, where the roads from Mărăști, the station and Mănăștur meet: primary roads, at about 72 dB in the estimate (road class, not a measurement).",
				ro: "Piața Unirii, unde se întâlnesc drumurile dinspre Mărăști, gară și Mănăștur: drumuri principale, la circa 72 dB în estimare (clasa drumului, nu o măsurătoare)."
			},
			sub: {
				en: "Piața Unirii, where three roads meet. Higher modeled noise.",
				ro: "Piața Unirii, unde se întâlnesc trei drumuri. Mai mult zgomot în model."
			},
			credits: ["noise-estimate"],
			fx: {
				windows: {
					glow: .15,
					shareScale: .35,
					farGain: 1.6
				},
				soundEmph: {
					min: 70,
					dim: .35
				},
				soundLegend: {
					kind: "estimate",
					mark: 70
				},
				noiseVolume: {
					form: "blanket",
					opacity: .3,
					sparkleGlow: !0,
					sparkleGlowSize: 3.5
				},
				maquettes: { enabled: !0 },
				extrusion: {
					shader: !0,
					mode: "mono",
					color: "#6f7c8a",
					unknownColor: "#6f7c8a",
					fallback: "mesh"
				},
				streetLamps: { enabled: !1 },
				cars: {
					enabled: !1,
					realistic: !0,
					share: .5
				},
				clipMap: { labels: "nothing" },
				windowLights: "on",
				lightColor: "#d8d6d0",
				traffic: "on",
				roadLamps: "off",
				trafficGain: .45,
				timecode: { enabled: !1 }
			},
			modules: [
				"zgomot",
				"marea-sunet",
				"cladiri-3d"
			]
		},
		{
			cam: [
				23.5899,
				46.7697,
				14.4,
				295,
				58
			],
			duration: 6.2,
			title: {
				en: "The rule",
				ro: "Regula"
			},
			text: {
				en: "The camera rises over the city. The rule of the whole map: every street gets a level from its road class in OpenStreetMap. An estimate, not a measurement.",
				ro: "Camera se ridică deasupra orașului. Regula întregii hărți: fiecare stradă primește un nivel după clasa ei din OpenStreetMap. O estimare, nu o măsurătoare."
			},
			sub: {
				en: "Road-class estimate. Not a measurement.",
				ro: "Estimare după clasa drumului. Nu măsurătoare."
			},
			credits: ["noise-estimate"],
			fx: {
				windows: {
					glow: .15,
					shareScale: .35,
					farGain: 1.6
				},
				soundSweep: {
					from: 75,
					to: 45,
					at: .4,
					seconds: 3.2
				},
				soundLegend: { kind: "estimate" },
				noiseVolume: {
					form: "blanket",
					opacity: .3,
					metresPerDb: .5,
					sparkleGlow: !0,
					sparkleGlowSize: 3.5
				},
				cars: {
					enabled: !1,
					realistic: !0,
					share: .5
				},
				clipMap: { labels: "nothing" },
				extrusion: {
					shader: !0,
					mode: "mono",
					color: "#6f7c8a",
					unknownColor: "#6f7c8a",
					fallback: "mesh"
				},
				maquettes: { enabled: !0 },
				streetLamps: { enabled: !1 },
				windowLights: "on",
				lightColor: "#d8d6d0",
				traffic: "on",
				roadLamps: "off",
				trafficGain: .45,
				timecode: { enabled: !1 }
			},
			modules: [
				"zgomot",
				"marea-sunet",
				"cladiri-3d"
			]
		},
		{
			cam: [
				23.621987,
				46.769443,
				18,
				330,
				66
			],
			duration: 8.5,
			title: {
				en: "Gheorgheni, Micro 1-2",
				ro: "Gheorgheni, Micro 1-2"
			},
			text: {
				en: "The camera comes down to Gheorgheni, Micro 1-2, Aleea Băișoara. The streets between the blocks are lower in the model (road class and 30 km/h zones). A model, not a measurement.",
				ro: "Camera coboară în Gheorgheni, Micro 1-2, Aleea Băișoara. Străzile dintre blocuri sunt mai jos în model (clasa drumului și zonele de 30 km/h). Un model, nu o măsurătoare."
			},
			sub: {
				en: "Gheorgheni, Micro 1-2. Lower in the model.",
				ro: "Gheorgheni, Micro 1-2. Mai jos în model."
			},
			credits: ["noise-estimate"],
			fx: {
				windows: {
					glow: .15,
					shareScale: .35,
					farGain: 1.6
				},
				soundEmph: {
					below: 53,
					dim: .3
				},
				soundLegend: {
					kind: "estimate",
					mark: 53
				},
				streetLamps: { enabled: !1 },
				extrusion: {
					shader: !0,
					mode: "mono",
					color: "#6f7c8a",
					unknownColor: "#6f7c8a",
					fallback: "mesh"
				},
				cars: {
					enabled: !1,
					realistic: !0,
					share: .5
				},
				clipMap: { labels: "nothing" },
				noiseVolume: {
					form: "blanket",
					opacity: .3,
					sparkleGlow: !0,
					sparkleGlowSize: 3.5
				},
				maquettes: { enabled: !0 },
				windowLights: "on",
				lightColor: "#d8d6d0",
				traffic: "on",
				roadLamps: "off",
				trafficGain: .45,
				timecode: { enabled: !1 }
			},
			modules: [
				"zgomot",
				"marea-sunet",
				"cladiri-3d"
			]
		},
		{
			cam: [
				23.5899,
				46.7697,
				13.3,
				-25,
				62
			],
			duration: 17.5,
			title: {
				en: "A sea of sound",
				ro: "Marea de sunet"
			},
			text: {
				en: "The sea of sound: the estimate on {noise-grid.cells} cells of 25 m, raised as a relief over the city from 03:00 to 06:30 by an illustrative hourly profile, not traffic counts. Road-class estimate, not a measurement: the height is the estimated level, 24 m for each dB above 50 (a visual convention); the cells are lightly smoothed, the swell is decorative.",
				ro: "Marea de sunet: estimarea pe {noise-grid.cells} de celule de 25 m, ridicată ca un relief peste oraș, de la 03:00 la 06:30, după un profil orar ilustrativ, nu numărători de trafic. Estimare după clasa drumului, nu măsurătoare: înălțimea = nivelul estimat, 24 m pentru fiecare dB peste 50 (convenție vizuală); celulele sunt netezite ușor, valul e decorativ."
			},
			sub: {
				en: "A sea of sound: {noise-grid.cells} cells of 25 m.",
				ro: "Marea de sunet: {noise-grid.cells} de celule de 25 m."
			},
			theme: "noapte",
			modules: ["marea-sunet", "cladiri-3d"],
			t: "2026-11-11T03:00",
			t2: "2026-11-11T06:30",
			credits: ["noise-estimate"],
			fx: {
				windows: {
					glow: .15,
					shareScale: .35,
					farGain: 1.6
				},
				soundCity: {
					from: 3,
					to: 6.5,
					seconds: 10
				},
				soundLegend: { kind: "estimate" },
				soundRelief: {
					enabled: !0,
					height: 600,
					delay: .6,
					seconds: 3,
					linesAt: 0,
					opacity: .6,
					form: "surface",
					softBands: 5,
					softLight: .7,
					blur: 2
				},
				extrusion: {
					shader: !0,
					mode: "mono",
					color: "#6f7c8a",
					unknownColor: "#6f7c8a",
					fallback: "mesh"
				},
				windowLights: "on",
				lightColor: "#d8d6d0",
				traffic: "on",
				streetLamps: { enabled: !1 },
				roadLamps: "off",
				trafficGain: .45,
				maquettes: { enabled: !0 },
				cars: {
					enabled: !1,
					realistic: !0,
					share: .5
				},
				timecode: { enabled: !0 }
			},
			fly: .5
		},
		{
			cam: [
				23.5899,
				46.7697,
				13.8,
				-25,
				0
			],
			duration: 7.5,
			title: {
				en: "Roads and rail",
				ro: "Drumuri și calea ferată"
			},
			text: {
				en: "Kilometers by road class, estimated: roads at 70 dB or more, the railway on its own bar.",
				ro: "Kilometri pe clase de drum, estimat: drumurile de 70 dB sau mai mult, calea ferată în bara ei."
			},
			sub: {
				en: "Roads at 70 dB or more: {noise.loud_streets_km} km · railway apart: {noise.rail_km} km",
				ro: "Drumuri de 70 dB sau mai mult: {noise.loud_streets_km} km · calea ferată separat: {noise.rail_km} km"
			},
			modules: ["zgomot", "cladiri-3d"],
			chart: "noise.km_by_class",
			credits: ["noise-estimate"],
			fx: {
				windows: {
					glow: .15,
					shareScale: .35,
					farGain: 1.6
				},
				soundEmph: {
					min: 70,
					rail: !0,
					dim: .15
				},
				soundLegend: {
					kind: "estimate",
					mark: 70
				},
				extrusion: {
					shader: !0,
					mode: "mono",
					color: "#6f7c8a",
					unknownColor: "#6f7c8a",
					fallback: "mesh"
				},
				windowLights: "on",
				lightColor: "#d8d6d0",
				traffic: "on",
				streetLamps: { enabled: !1 },
				roadLamps: "off",
				trafficGain: .45,
				maquettes: { enabled: !0 },
				cars: {
					enabled: !1,
					realistic: !0,
					share: .5
				},
				timecode: { enabled: !1 }
			},
			fly: .5,
			chartScale: {
				"16x9": 1.55,
				"4x5": 1
			},
			chartShare: .75,
			t: "2026-11-11T06:30"
		},
		{
			cam: [
				23.5535,
				46.768,
				16.6,
				-25,
				70
			],
			duration: 3.5,
			title: {
				en: "What do you hear?",
				ro: "Ce auzi?"
			},
			text: {
				en: "What do you hear from your window? Day 11 of 30.",
				ro: "Ce auzi tu de la geam? Ziua 11 din 30."
			},
			sub: {
				en: "What do you hear from your window?",
				ro: "Ce auzi tu de la geam?"
			},
			theme: "noapte",
			modules: [
				"zgomot",
				"marea-sunet",
				"cladiri-3d"
			],
			fx: {
				legendNone: "The closing question: the rule keeps the last step free of the legend; the layers were read on the steps before.",
				windows: {
					glow: .15,
					shareScale: .35,
					farGain: 1.6
				},
				extrusion: {
					shader: !0,
					mode: "mono",
					color: "#6f7c8a",
					unknownColor: "#6f7c8a",
					fallback: "mesh"
				},
				windowLights: "on",
				noiseVolume: {
					form: "blanket",
					opacity: .3,
					metresPerDb: .5,
					sparkleGlow: !0,
					sparkleGlowSize: 3.5
				},
				lightColor: "#d8d6d0",
				traffic: "on",
				streetLamps: { enabled: !1 },
				roadLamps: "off",
				trafficGain: .45,
				maquettes: { enabled: !0 },
				cars: {
					enabled: !1,
					realistic: !0,
					share: .5
				},
				timecode: { enabled: !1 }
			},
			credits: ["noise-estimate"],
			t: "2026-11-11T06:30"
		}
	]
}, ld = {
	id: "14-borges-cluj",
	day: 14,
	place: "cluj-napoca",
	title: {
		en: "From the Earth to where the data stops",
		ro: "De la Pământ până unde se opresc datele"
	},
	objective: {
		en: "Go down from the whole county to one monument in Unirii Square without a cut, the scale on screen all the way and the detail growing in five levels, until the map has nothing more than an outline; then what is left of the walls",
		ro: "Coboară de la tot județul la un singur monument din Piața Unirii fără tăietură, cu scara pe ecran tot drumul și detaliul crescând în cinci trepte, până când harta nu mai are decât un contur; apoi ce a rămas din ziduri"
	},
	theme: "realism-simplified",
	modules: ["cladiri-3d"],
	t: "2026-11-14T12:30",
	steps: [
		{
			cam: [
				23.58981,
				46.76954,
				2.4,
				0,
				0
			],
			projection: "globe",
			duration: 8.5,
			title: {
				en: "The Earth",
				ro: "Pământul"
			},
			text: {
				en: "How close can a map get?",
				ro: "Cât de aproape poate ajunge o hartă?"
			},
			board: {
				shot: 1,
				move: "M2",
				lens: "normal",
				onscreen: {
					ro: "Pământul",
					en: "The Earth"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "measured"
			},
			path: [
				[
					23.58981,
					46.76954,
					5.6,
					0,
					0
				],
				[
					23.58981,
					46.76954,
					8.6,
					-20,
					0
				],
				[
					23.58981,
					46.76954,
					10.98,
					-20,
					20
				]
			],
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !0,
					object: !1,
					rail: !0,
					dataEnds: "auto"
				},
				detail: "schematic",
				roofs: { enabled: !1 },
				cars: { enabled: !1 },
				transit: { enabled: !1 },
				streetLamps: { enabled: !1 },
				roadLamps: "off"
			},
			capsScale: 2.5,
			use: {
				en: "Used for: seeing where a place sits on the planet, its climate and its neighbors.",
				ro: "Folosită la: unde se află un loc pe planetă, clima și vecinii lui."
			},
			modules: [],
			hold: { dwell: 1.3 }
		},
		{
			cam: [
				23.58981,
				46.76954,
				5.6,
				0,
				0
			],
			projection: "globe",
			duration: 3,
			title: {
				en: "Romania",
				ro: "România"
			},
			text: {
				en: "",
				ro: ""
			},
			board: {
				shot: 2,
				move: "M2",
				lens: "normal",
				onscreen: {
					ro: "România",
					en: "Romania"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "measured"
			},
			fly: 0,
			path: [[
				23.58981,
				46.76954,
				8.6,
				-20,
				0
			]],
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !0,
					object: !1,
					rail: !0,
					dataEnds: "auto"
				},
				detail: "schematic",
				roofs: { enabled: !1 },
				cars: { enabled: !1 },
				transit: { enabled: !1 },
				streetLamps: { enabled: !1 },
				roadLamps: "off"
			},
			capsScale: 2.5,
			use: {
				en: "Used for: national networks and borders.",
				ro: "Folosită la: rețele naționale și granițe."
			},
			modules: [],
			clip: !1
		},
		{
			cam: [
				23.58981,
				46.76954,
				10.98,
				-20,
				20
			],
			duration: 4,
			title: {
				en: "Cluj County",
				ro: "Județul Cluj"
			},
			text: {
				en: "Cluj County, as mapped: its boundary and roads.",
				ro: "Județul Cluj, cartat: limita și drumurile."
			},
			board: {
				shot: 3,
				move: "M2",
				lens: "normal",
				onscreen: {
					ro: "Județul Cluj",
					en: "Cluj County"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "measured"
			},
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !0,
					object: !1,
					rail: !0,
					dataEnds: "auto"
				},
				roofs: { enabled: !1 },
				frameNote: {
					en: "01/05 · boundaries and roads · mapped",
					ro: "01/05 · limite și drumuri · cartate"
				},
				cars: { enabled: !1 },
				transit: { enabled: !1 },
				streetLamps: { enabled: !1 },
				roadLamps: "off",
				detail: "schematic"
			},
			projection: "globe",
			fly: 0,
			capsScale: 2.5,
			use: {
				en: "Used for: county planning, emergency response, commuting.",
				ro: "Folosită la: planificarea județului, intervenții de urgență, navetă."
			},
			modules: [],
			hold: { dwell: 1.5 }
		},
		{
			cam: [
				23.58981,
				46.76954,
				10.98,
				-20,
				20
			],
			duration: 5,
			title: {
				en: "The city",
				ro: "Orașul"
			},
			text: {
				en: "The city: streets and districts, no buildings yet.",
				ro: "Orașul: străzi și cartiere, încă fără clădiri."
			},
			board: {
				shot: 4,
				move: "M2",
				lens: "normal",
				onscreen: {
					ro: "Orașul",
					en: "The city"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "measured"
			},
			fly: 0,
			path: [[
				23.58981,
				46.76954,
				14.3,
				-15,
				40
			]],
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !0,
					object: !1,
					rail: !0,
					dataEnds: "auto"
				},
				roofs: { enabled: !1 },
				frameNote: {
					en: "02/05 · streets and districts · mapped",
					ro: "02/05 · străzi și cartiere · cartate"
				},
				cars: { enabled: !1 },
				transit: { enabled: !1 },
				streetLamps: { enabled: !1 },
				roadLamps: "off",
				detail: "schematic"
			},
			capsScale: 2.5,
			use: {
				en: "Used for: how the city grows, the street network, where to put transit.",
				ro: "Folosită la: cum crește orașul, rețeaua de străzi, unde trece transportul public."
			},
			modules: ["contururi-cartiere"],
			projection: "globe"
		},
		{
			cam: [
				23.58981,
				46.76954,
				14.3,
				-15,
				40
			],
			duration: 7.2,
			title: {
				en: "The old center",
				ro: "Centrul vechi"
			},
			text: {
				en: "The old center: heights and roofs, where mapped.",
				ro: "Centrul vechi: înălțimi și acoperișuri, unde sunt cartate."
			},
			board: {
				shot: 5,
				move: "M2",
				lens: "normal",
				onscreen: {
					ro: "Centrul vechi",
					en: "The old center"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "measured"
			},
			fly: 0,
			path: [[
				23.58981,
				46.76954,
				16.63,
				-10,
				50
			]],
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !0,
					object: !1,
					rail: !0,
					dataEnds: "auto"
				},
				detail: "schematic",
				roofs: { enabled: !0 },
				frameNote: {
					en: "03/05 · heights and roofs · where mapped",
					ro: "03/05 · înălțimi și acoperișuri · unde sunt cartate"
				},
				cars: { enabled: !1 },
				transit: { enabled: !1 },
				streetLamps: { enabled: !1 },
				roadLamps: "off"
			},
			capsScale: 2.5,
			use: {
				en: "Used for: solar potential, shade, heat, what the zoning allows.",
				ro: "Folosită la: potențial solar, umbră, căldură, ce permite PUG-ul."
			},
			entry: "dissolve",
			hold: { dwell: 1.5 },
			projection: "globe"
		},
		{
			cam: [
				23.58981,
				46.76954,
				16.63,
				-10,
				50
			],
			duration: 5.6,
			title: {
				en: "Unirii Square",
				ro: "Piața Unirii"
			},
			text: {
				en: "Unirii Square: the facades, illustrative.",
				ro: "Piața Unirii: fațadele, ilustrativ."
			},
			board: {
				shot: 6,
				move: "M2",
				lens: "normal",
				onscreen: {
					ro: "Piața Unirii",
					en: "Unirii Square"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "mixed"
			},
			fly: 0,
			path: [[
				23.58981,
				46.76954,
				18.63,
				-5,
				58
			]],
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !0,
					object: !1,
					rail: !0,
					dataEnds: "auto"
				},
				detail: "schematic",
				roofs: { enabled: !0 },
				frameNote: {
					en: "04/05 · facades · illustrative",
					ro: "04/05 · fațade · ilustrativ"
				},
				roadLamps: "off",
				paving: { enabled: !0 }
			},
			capsScale: 2.5,
			use: {
				en: "Used for: streetscape and heritage visualization, public consultations.",
				ro: "Folosită la: vizualizarea străzilor și a patrimoniului, consultări publice."
			},
			hold: { dwell: 1.5 },
			projection: "globe"
		},
		{
			cam: [
				23.58981,
				46.76954,
				18.63,
				-5,
				58
			],
			duration: 7,
			title: {
				en: "Matthias Corvinus",
				ro: "Matei Corvin"
			},
			text: {
				en: "By János Fadrusz, 1902.",
				ro: "De János Fadrusz, 1902."
			},
			board: {
				shot: 7,
				move: "M2",
				lens: "normal",
				onscreen: {
					ro: "Un singur monument",
					en: "One monument"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "mixed"
			},
			fly: 0,
			path: [[
				23.58981,
				46.76954,
				20.6,
				0,
				60
			]],
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !0,
					object: !0,
					rail: !0,
					dataEnds: "auto"
				},
				detail: "max",
				roofs: { enabled: !0 },
				frameNote: {
					en: "05/05 · street details · mapped + approximate",
					ro: "05/05 · detalii de stradă · cartate + aproximative"
				},
				roadLamps: "off",
				streetSurface: { enabled: !1 },
				maquettes: {
					enabled: !0,
					plaster: !0,
					walls: {
						"sf-mihail": "#b3a58c",
						"matei-corvin-placeholder": "#c4bba9"
					},
					roofs: { "sf-mihail": "#7a4a3e" },
					show: [
						"matei-corvin-placeholder",
						"teren-bollard_row-1",
						"teren-planter-*",
						"teren-street_lamp-*",
						"teren-step_edge-1",
						"osm-*"
					]
				},
				paving: { enabled: !0 }
			},
			theme: "realism-max-cluj",
			capsScale: 2.5,
			use: {
				en: "Used for: planning public space, bench placement in the shade, events and maintenance.",
				ro: "Folosită la: amenajarea spațiului public, bănci la umbră, evenimente, întreținere."
			},
			entry: "dissolve",
			projection: "globe"
		},
		{
			cam: [
				23.58981,
				46.76954,
				20.6,
				0,
				60
			],
			duration: 3.5,
			theme: "realism-max-cluj",
			title: {
				en: "The map stops here",
				ro: "Harta se oprește aici"
			},
			text: {
				en: "The statue is a placeholder, until its scan.",
				ro: "Statuia e provizorie, până la scanare."
			},
			board: {
				shot: 8,
				move: "fix",
				lens: "normal",
				onscreen: {
					en: "The map stops here",
					ro: "Harta se oprește aici"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "measured"
			},
			fly: 0,
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !0,
					object: !0,
					rail: !0,
					dataEnds: "auto"
				},
				detail: "max",
				roofs: { enabled: !0 },
				roadLamps: "off",
				streetSurface: { enabled: !1 },
				maquettes: {
					enabled: !0,
					plaster: !0,
					walls: {
						"sf-mihail": "#b3a58c",
						"matei-corvin-placeholder": "#c4bba9"
					},
					roofs: { "sf-mihail": "#7a4a3e" },
					show: [
						"matei-corvin-placeholder",
						"teren-bollard_row-1",
						"teren-planter-*",
						"teren-street_lamp-*",
						"teren-step_edge-1",
						"osm-*"
					]
				},
				frameNote: {
					en: "Statue: illustrative stand-in after my photos; the monument's outline: mapped (OSM way 1145050479)",
					ro: "Statuia: înlocuitor ilustrativ după pozele mele; conturul monumentului: cartat (OSM, way 1145050479)"
				},
				paving: { enabled: !0 }
			},
			projection: "globe"
		},
		{
			cam: [
				23.58981,
				46.76954,
				20.6,
				0,
				60
			],
			duration: 7,
			theme: "realism-max-cluj",
			title: {
				en: "Below the data",
				ro: "Sub date"
			},
			text: {
				en: "Below the data: the paving, modeled.",
				ro: "Sub date: pavajul, modelat."
			},
			board: {
				shot: 9,
				move: "M2",
				lens: "normal",
				onscreen: {
					en: "Below the data",
					ro: "Sub date"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "modelled"
			},
			fly: 0,
			path: [
				[
					23.589862,
					46.769377,
					22,
					8,
					48
				],
				[
					23.589862,
					46.769377,
					23.86,
					15,
					45
				],
				[
					23.589862,
					46.769377,
					25.73,
					21,
					42
				],
				[
					23.589862,
					46.769377,
					27.5942,
					25,
					40
				]
			],
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !1,
					object: !1,
					rail: !0,
					dataEnds: "auto"
				},
				detail: "max",
				roofs: { enabled: !0 },
				roadLamps: "off",
				streetSurface: { enabled: !1 },
				maquettes: {
					enabled: !0,
					plaster: !0,
					walls: {
						"sf-mihail": "#b3a58c",
						"matei-corvin-placeholder": "#c4bba9"
					},
					roofs: { "sf-mihail": "#7a4a3e" },
					show: [
						"matei-corvin-placeholder",
						"teren-bollard_row-1",
						"teren-planter-*",
						"teren-street_lamp-*",
						"teren-step_edge-1",
						"osm-*"
					]
				},
				frameNote: {
					en: "Below {dataEnds} the map has no more data",
					ro: "Sub {dataEnds} harta nu mai are date"
				},
				paving: { enabled: !0 },
				closeup: { enabled: !0 }
			},
			capsScale: 2.5,
			projection: "globe"
		},
		{
			cam: [
				23.589862,
				46.769377,
				27.5942,
				25,
				40
			],
			duration: 5.7,
			theme: "realism-max-cluj",
			title: {
				en: "A handful of stones",
				ro: "O mână de pietre"
			},
			text: {
				en: "At 1:1, the map would be as large as the Earth. Here it is a handful of stones.",
				ro: "La 1:1, harta ar fi cât Pământul. Aici e o mână de pietre."
			},
			board: {
				shot: 10,
				move: "fix",
				lens: "normal",
				onscreen: {
					en: "A handful of stones",
					ro: "O mână de pietre"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "modelled"
			},
			fly: 0,
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !1,
					object: !1,
					rail: !0,
					dataEnds: "auto"
				},
				detail: "max",
				roofs: { enabled: !0 },
				roadLamps: "off",
				streetSurface: { enabled: !1 },
				maquettes: {
					enabled: !0,
					plaster: !0,
					walls: {
						"sf-mihail": "#b3a58c",
						"matei-corvin-placeholder": "#c4bba9"
					},
					roofs: { "sf-mihail": "#7a4a3e" },
					show: [
						"matei-corvin-placeholder",
						"teren-bollard_row-1",
						"teren-planter-*",
						"teren-street_lamp-*",
						"teren-step_edge-1",
						"osm-*"
					]
				},
				frameNote: {
					en: "1:1 · paving stones of Unirii Square, modeled after my photos (illustrative), not mapped",
					ro: "1:1 · pietrele de pavaj din Piața Unirii, modelate după pozele mele (ilustrativ), necartate"
				},
				paving: { enabled: !0 },
				closeup: { enabled: !0 }
			},
			projection: "globe",
			creditsOnly: ["paving-model"]
		},
		{
			cam: [
				23.589862,
				46.769377,
				27.5942,
				25,
				40
			],
			duration: 3,
			theme: "realism-max-cluj",
			title: {
				en: "Back to the map",
				ro: "Înapoi la hartă"
			},
			text: {
				en: "Back to the map.",
				ro: "Înapoi la hartă."
			},
			board: {
				shot: 11,
				move: "M2",
				lens: "normal",
				onscreen: {
					en: "Back to the map",
					ro: "Înapoi la hartă"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "modelled"
			},
			fly: 0,
			path: [
				[
					23.589862,
					46.769377,
					24.8,
					17,
					44
				],
				[
					23.589862,
					46.769377,
					22,
					8,
					48
				],
				[
					23.58981,
					46.76954,
					20.6,
					0,
					60
				]
			],
			fx: {
				scaleCounter: {
					enabled: !0,
					tiles: !1,
					object: !1,
					rail: !0,
					dataEnds: "auto"
				},
				detail: "max",
				roofs: { enabled: !0 },
				roadLamps: "off",
				streetSurface: { enabled: !1 },
				maquettes: {
					enabled: !0,
					plaster: !0,
					walls: {
						"sf-mihail": "#b3a58c",
						"matei-corvin-placeholder": "#c4bba9"
					},
					roofs: { "sf-mihail": "#7a4a3e" },
					show: [
						"matei-corvin-placeholder",
						"teren-bollard_row-1",
						"teren-planter-*",
						"teren-street_lamp-*",
						"teren-step_edge-1",
						"osm-*"
					]
				},
				paving: { enabled: !0 }
			},
			capsScale: 4,
			projection: "globe"
		},
		{
			cam: [
				23.5925,
				46.7678,
				16.2,
				-15,
				55
			],
			duration: 5,
			modules: ["cladiri-3d", "ziduri"],
			title: {
				en: "The walls, in pieces",
				ro: "Zidurile, în bucăți"
			},
			text: {
				en: "{citywalls.wall_m} m of wall left in OpenStreetMap, in {citywalls.wall_pieces} pieces. Where would your city's map stop?",
				ro: "{citywalls.wall_m} m de zid rămas în OpenStreetMap, în {citywalls.wall_pieces} bucăți. Unde s-ar opri harta orașului tău?"
			},
			board: {
				shot: 12,
				move: "M2",
				lens: "normal",
				onscreen: {
					ro: "Zidurile, în bucăți",
					en: "The walls, in pieces"
				},
				sound: "muzica de ales de ea",
				transition: "match",
				honesty: "measured"
			},
			fx: {
				detail: "street",
				roofs: { enabled: !0 },
				roadLamps: "off"
			},
			use: {
				en: "Used for: knowing what is left and what is lost.",
				ro: "Folosită la: ce s-a păstrat și ce s-a pierdut."
			},
			projection: "globe"
		}
	],
	effects: ["boundary-mask"]
}, ud = {
	id: "15-sectiune-cluj",
	day: 15,
	place: "cluj-napoca",
	title: {
		ro: "Apa pe care nu o vezi",
		en: "The water you cannot see"
	},
	objective: {
		en: "Follow Canalul Morii across Cluj-Napoca, see the stretches mapped as running underground, then cut the terrain along a line across one of them and see what the map can honestly say",
		ro: "Urmărește Canalul Morii prin Cluj-Napoca, vezi bucățile cartate ca trecând pe sub pământ, apoi taie terenul pe o linie peste una dintre ele și vezi ce poate spune cinstit harta"
	},
	theme: "lake-posted",
	modules: [
		"relief",
		"satelit",
		"ortofoto",
		"ape",
		"cladiri-3d",
		"geologie"
	],
	t: "2026-11-15T12:00",
	howToRead: [
		{
			en: "The blue line is Canalul Morii, the old mill race, as mapped in OpenStreetMap. The dashed stretches are tagged as tunnel or culvert: mapped as running underground, not observed. Stretches in order from the west: {canal.pieces_en}",
			ro: "Linia albastră e Canalul Morii, așa cum e cartat în OpenStreetMap. Bucățile punctate sunt etichetate tunel sau podeț: cartate ca trecând pe sub pământ, nu observate. Bucățile, de la vest: {canal.pieces_ro}"
		},
		{
			en: "The pulses of light along the canal are illustrative: they show the direction of flow, west to east, from the terrain model, not a measured flow",
			ro: "Pulsurile de lumină de pe canal sunt ilustrative: arată sensul curgerii, de la vest la est, din modelul terenului, nu un debit măsurat"
		},
		{
			en: "The block is the ground cut along the line, from the Copernicus GLO-30 surface model (about 30 m, buildings and trees included), the height exaggerated and said on the map. The cut face is one neutral fill, a frame: it shows no rock and no depth. The canal's tube is drawn at the surface height, its depth is not known",
			ro: "Blocul e terenul tăiat de-a lungul liniei, din modelul de suprafață Copernicus GLO-30 (circa 30 m, clădiri și copaci incluși), cu înălțimea exagerată și spusă pe hartă. Fața tăiată e o umplere neutră, un cadru: nu arată roca și nu arată adâncimea. Tubul canalului e desenat la înălțimea suprafeței, adâncimea lui nu se cunoaște"
		},
		{
			en: "The only open geological map of the country is at 1:1,000,000 (IGR, CC BY 4.0), shown at the surface only. Along the line it gives one unit, river deposits. It is generalised: on Cetățuia hill, off the line, it shows river deposits too, while studies of the hill describe Oligocene clays, marls and sandstones (Roșian et al. 2016)",
			ro: "Singura hartă geologică deschisă a țării e la 1:1.000.000 (IGR, CC BY 4.0), arătată doar la suprafață. Pe linie dă o singură unitate, depuneri de râu. E generalizată: pe dealul Cetățuia, în afara liniei, arată tot depuneri de râu, iar studiile despre deal descriu argile, marne și gresii oligocene (Roșian și colab. 2016)"
		},
		{
			en: "The orthophoto is the MApN (AIGA) 1:5000 one, flown 2017 to 2020, 1.5 m; the sheets differ in color and the seams show, as they are",
			ro: "Ortofotografia e cea MApN (AIGA) 1:5000, zburată în 2017-2020, 1,5 m; foile diferă la culoare și cusăturile se văd, așa cum sunt"
		},
		{
			en: "The rivers are from OpenStreetMap, drawn in the direction of flow. The pulses of light are decorative: they show the direction, not a measured flow. The dashed line is the basin outline, about {rivers.basin_km2} km²: modeled from the Copernicus DEM GLO-30, approximate",
			ro: "Râurile sunt din OpenStreetMap, desenate în sensul curgerii. Pulsurile de lumină sunt decorative: arată sensul, nu un debit măsurat. Linia punctată e conturul bazinului, circa {rivers.basin_km2} km²: modelat din Copernicus DEM GLO-30, aproximativ"
		},
		{
			en: "Between the covered stretches of the center, two stretches are mapped as open ({canal.between_a_m} m and {canal.between_b_m} m). The map does not say whether they are covered in part: that is the question the day ends on",
			ro: "Între bucățile acoperite din centru, două bucăți sunt cartate ca deschise ({canal.between_a_m} m și {canal.between_b_m} m). Harta nu spune dacă sunt acoperite pe alocuri: asta e întrebarea cu care se încheie ziua"
		}
	],
	steps: [
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "OpenStreetMap waterways",
					ro: "cursuri de apă OpenStreetMap"
				}
			},
			cam: [
				23.12,
				46.56,
				8.3,
				10,
				30
			],
			duration: 7,
			fly: 0,
			title: {
				en: "Canalul Morii, Cluj-Napoca",
				ro: "Canalul Morii, Cluj-Napoca"
			},
			text: {
				en: "The Someșul Mic, from the {mountains.range_name} to Cluj-Napoca. Sentinel-2 imagery on the real relief.",
				ro: "Someșul Mic, din Munții Apuseni până la Cluj-Napoca. Imagini Sentinel-2 pe relieful real."
			},
			path: [[
				23.12,
				46.56,
				8.3,
				10,
				30
			], [
				23.3,
				46.64,
				9,
				20,
				42
			]],
			modules: [
				"relief",
				"satelit",
				"ape"
			],
			fx: { leaderLabels: {
				enabled: !0,
				labels: [
					{
						at: [22.793906, 46.75919],
						text: {
							en: "{mountains.p2_name} {mountains.p2_ele_m} m",
							ro: "{mountains.p2_name} {mountains.p2_ele_m} m"
						},
						dx: 6,
						dy: -12
					},
					{
						at: [23.237408, 46.490269],
						text: {
							en: "{mountains.p3_name} {mountains.p3_ele_m} m",
							ro: "{mountains.p3_name} {mountains.p3_ele_m} m"
						},
						dx: 6,
						dy: -12
					},
					{
						at: [23.5899, 46.7697],
						text: {
							en: "Cluj-Napoca",
							ro: "Cluj-Napoca"
						},
						dx: -6,
						dy: -12
					}
				]
			} },
			credits: ["copernicus-s2"]
		},
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "OpenStreetMap waterways. The basin: a terrain model, approximate.",
					ro: "Cursuri de apă OpenStreetMap. Bazinul: model de teren, aproximativ."
				}
			},
			cam: [
				23.3,
				46.64,
				9,
				20,
				42
			],
			duration: 13,
			fly: 0,
			title: {
				en: "Where the water comes from",
				ro: "De unde vine apa"
			},
			text: {
				en: "The canal is fed from the Someșul Mic at the Mănăștur dam; about {rivers.intake_basin_km2} km², mostly in the Apuseni Mountains, drain to that intake (modeled from the Copernicus GLO-30 terrain). Topographic basin, approximate. Reservoirs and hydropower plants regulate the flow. The pulses show the direction, not a measured flow.",
				ro: "Canalul e alimentat din Someșul Mic la barajul Mănăștur; circa {rivers.intake_basin_km2} km², mai ales în Munții Apuseni, se scurg spre această priză (modelat din terenul Copernicus GLO-30). Bazin topografic, aproximativ. Lacurile de acumulare și hidrocentralele reglează debitul. Pulsurile arată sensul, nu un debit măsurat."
			},
			path: [[
				23.3,
				46.64,
				9,
				20,
				42
			], [
				23.36,
				46.66,
				9.25,
				24,
				45
			]],
			modules: [
				"relief",
				"satelit",
				"ape"
			],
			fx: {
				riverPulses: {
					enabled: !0,
					basinOutAt: 0
				},
				frameNote: {
					en: "Topographic basin, approximate. Reservoirs and hydropower plants regulate the flow.",
					ro: "Bazin topografic, aproximativ. Lacurile de acumulare și hidrocentralele reglează debitul."
				}
			},
			credits: ["basin-dem"]
		},
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "OpenStreetMap waterways",
					ro: "cursuri de apă OpenStreetMap"
				}
			},
			cam: [
				23.5824,
				46.7779,
				12.9,
				20,
				58
			],
			duration: 8,
			title: {
				en: "One canal, two ends",
				ro: "Un canal, două capete"
			},
			text: {
				en: "Canalul Morii, the old mill race: {canal.total_km} km mapped across Cluj-Napoca, a drop of {canal.drop_m} m from the intake to the outfall (heights from the Copernicus GLO-30 surface model).",
				ro: "Canalul Morii, vechiul canal al morilor: {canal.total_km} km cartați prin Cluj-Napoca, o cădere de {canal.drop_m} m de la priză la vărsare (înălțimi din modelul de suprafață Copernicus GLO-30)."
			},
			path: [[
				23.5824,
				46.7779,
				12.9,
				20,
				58
			], [
				23.5824,
				46.7779,
				13.05,
				26,
				58
			]],
			modules: [
				"relief",
				"satelit",
				"ortofoto",
				"ape"
			],
			fx: { leaderLabels: {
				enabled: !0,
				labels: [
					{
						at: [23.550849, 46.764289],
						text: {
							en: "Intake {canal.z_in_m} m",
							ro: "Priză {canal.z_in_m} m"
						},
						dx: 6,
						dy: -10
					},
					{
						at: [23.613939, 46.791532],
						text: {
							en: "Outfall {canal.z_out_m} m",
							ro: "Vărsare {canal.z_out_m} m"
						},
						dx: -6,
						dy: -10
					},
					{
						at: [23.59407, 46.773935],
						text: {
							en: "{canal.drop_m} m height difference",
							ro: "{canal.drop_m} m diferență de nivel"
						},
						dx: 0,
						dy: -14
					}
				]
			} },
			credits: ["mapn-ortho"],
			cut: !0
		},
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "OpenStreetMap waterways",
					ro: "cursuri de apă OpenStreetMap"
				}
			},
			cam: [
				23.5824,
				46.7779,
				13.2,
				0,
				0
			],
			duration: 6,
			title: {
				en: "The whole canal",
				ro: "Tot canalul"
			},
			text: {
				en: "The whole canal, {canal.total_km} km in OpenStreetMap; {canal.hidden_m} m of it mapped in culverts, in {canal.pieces} stretches.",
				ro: "Tot canalul, {canal.total_km} km în OpenStreetMap; {canal.hidden_m} m cartați în podețe, în {canal.pieces} bucăți."
			},
			modules: [
				"relief",
				"satelit",
				"ortofoto",
				"ape"
			],
			fx: { sectionBlock: {
				enabled: !0,
				whole: !0,
				block: !1,
				labels: !1,
				dissolve: { seconds: 0 }
			} },
			cut: !0
		},
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "Section: terrain model, height ×4. The depth of the canal is not known.",
					ro: "Secțiune: model de teren, înălțime ×4. Adâncimea canalului nu e cunoscută."
				}
			},
			cam: [
				23.5975,
				46.7735,
				15.2,
				90,
				62
			],
			duration: 11,
			modules: [
				"relief",
				"satelit",
				"ortofoto",
				"ape"
			],
			profile: [[23.594, 46.781], [23.594, 46.766]],
			title: {
				en: "Inside the city",
				ro: "În interiorul orașului"
			},
			text: {
				en: "Cut in two across the covered stretch, line and block from the terrain model, the height exaggerated four times. The canal's tube is drawn at the surface height, its depth is not known. The rock is only a note: the 1:1,000,000 map is generalised and gives one unit along the line.",
				ro: "Tăiat în două peste bucata acoperită, linia și blocul din modelul terenului, cu înălțimea exagerată de patru ori. Tubul canalului e desenat la înălțimea suprafeței, adâncimea lui nu se cunoaște. Roca e doar o notă: harta 1:1.000.000 e generalizată și dă o singură unitate pe linie."
			},
			fx: { sectionBlock: {
				enabled: !0,
				tube: [[23.59231, 46.77386], [23.59583, 46.77401]],
				exag: 4,
				labels: !0,
				dissolve: { seconds: 0 }
			} },
			cut: !0
		},
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "Diagram: schematic, not to scale.",
					ro: "Schemă: schematic, nu la scară."
				}
			},
			cam: [
				23.5824,
				46.7779,
				13.6,
				20,
				55
			],
			duration: 7,
			title: {
				en: "As a diagram",
				ro: "Ca schemă"
			},
			text: {
				en: "The tube turns into a diagram in place, then into the profile: {canal.z_in_m} m at the intake, {canal.z_out_m} m at the outfall. Schematic, not to scale.",
				ro: "Tubul devine schemă pe loc, apoi profil: {canal.z_in_m} m la priză, {canal.z_out_m} m la vărsare. Schematic, nu la scară."
			},
			fly: 0,
			modules: [
				"relief",
				"satelit",
				"ortofoto",
				"ape"
			],
			fx: { sectionBlock: {
				enabled: !0,
				whole: !0,
				block: !1,
				labels: !0,
				schematic: {
					at: .3,
					seconds: 1.8
				},
				dissolve: {
					at: 3.2,
					seconds: 1.8
				}
			} }
		},
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "OpenStreetMap waterways",
					ro: "cursuri de apă OpenStreetMap"
				}
			},
			cam: [
				23.6105,
				46.7895,
				15.4,
				60,
				64
			],
			duration: 4,
			title: {
				en: "The Someșul Mic",
				ro: "Someșul Mic"
			},
			text: {
				en: "The Someșul Mic, where the canal ends.",
				ro: "Someșul Mic, unde se termină canalul."
			},
			path: [[
				23.6105,
				46.7895,
				15.4,
				60,
				64
			], [
				23.6115,
				46.7899,
				15.5,
				66,
				64
			]],
			modules: [
				"relief",
				"satelit",
				"ortofoto",
				"ape"
			],
			fx: {},
			cut: !0
		},
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "Pulses: direction only, illustrative.",
					ro: "Pulsuri: doar sensul, ilustrativ."
				}
			},
			cam: [
				23.5824,
				46.7779,
				13.6,
				20,
				55
			],
			duration: 11,
			title: {
				en: "Flowing",
				ro: "Curge"
			},
			text: {
				en: "The canal as one line, west to east: {canal.total_km} km, {canal.hidden_m} m of it mapped in culverts, in {canal.pieces} stretches ({canal.pieces_en}). The pulses are illustrative.",
				ro: "Canalul ca o singură linie, de la vest la est: {canal.total_km} km, din care {canal.hidden_m} m cartați în podețe, în {canal.pieces} bucăți ({canal.pieces_ro}). Pulsurile sunt ilustrative."
			},
			modules: [
				"relief",
				"satelit",
				"ortofoto",
				"ape"
			],
			fx: {
				sectionBlock: {
					enabled: !0,
					whole: !0,
					block: !1,
					labels: !0,
					dissolve: { seconds: 0 },
					pulses: {
						spacing: 240,
						speed: 60
					}
				},
				leaderLabels: {
					enabled: !0,
					labels: [{
						at: [23.587056, 46.772895],
						text: {
							en: "Mapped as open, {canal.between_a_m} m",
							ro: "Cartat deschis, {canal.between_a_m} m"
						},
						dx: -8,
						dy: -12
					}, {
						at: [23.590143, 46.773649],
						text: {
							en: "Mapped as open, {canal.between_b_m} m",
							ro: "Cartat deschis, {canal.between_b_m} m"
						},
						dx: 8,
						dy: -16
					}]
				}
			},
			cut: !0
		},
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "OpenStreetMap waterways",
					ro: "cursuri de apă OpenStreetMap"
				}
			},
			cam: [
				23.5899,
				46.7697,
				13.4,
				-20,
				60
			],
			duration: 7,
			title: {
				en: "The water is still there",
				ro: "Apa e tot acolo"
			},
			text: {
				en: "The water is still there. In parts out of sight, in parts not yet mapped. Which stretches are covered but not yet mapped? Day 15 of 30.",
				ro: "Apa e tot acolo. Pe alocuri nu se vede, pe alocuri încă nu e cartată. Ce bucăți sunt acoperite, dar încă necartate? Ziua 15 din 30."
			},
			modules: [
				"relief",
				"satelit",
				"ortofoto",
				"ape"
			],
			sub: {
				en: "Which stretches are covered but not yet mapped?",
				ro: "Ce bucăți sunt acoperite, dar încă necartate?"
			},
			fx: { leaderLabels: {
				enabled: !0,
				labels: [{
					at: [23.587056, 46.772895],
					text: {
						en: "Mapped as open, {canal.between_a_m} m",
						ro: "Cartat deschis, {canal.between_a_m} m"
					},
					dx: -8,
					dy: -12
				}, {
					at: [23.590143, 46.773649],
					text: {
						en: "Mapped as open, {canal.between_b_m} m",
						ro: "Cartat deschis, {canal.between_b_m} m"
					},
					dx: 8,
					dy: -16
				}]
			} }
		},
		{
			key: {
				title: {
					en: "Water",
					ro: "Apă"
				},
				items: [{
					color: "#1f7fb0",
					label: {
						en: "River, stream, canal",
						ro: "Râu, pârâu, canal"
					}
				}, {
					color: "#c2185b",
					label: {
						en: "Runs hidden (mapped in a culvert)",
						ro: "Curge ascuns (cartat în conductă)"
					}
				}],
				note: {
					en: "OpenStreetMap waterways",
					ro: "cursuri de apă OpenStreetMap"
				}
			},
			cam: [
				23.5899,
				46.7697,
				13.4,
				-20,
				60
			],
			duration: 5.5,
			fly: 0,
			title: {
				en: "The water you cannot see",
				ro: "Apa pe care nu o vezi"
			},
			text: {
				en: "Canalul Morii, {canal.total_km} km mapped across Cluj-Napoca.",
				ro: "Canalul Morii, {canal.total_km} km cartați prin Cluj-Napoca."
			},
			modules: [
				"relief",
				"satelit",
				"ortofoto",
				"ape"
			],
			fx: {},
			sub: {
				en: "Which stretches are covered but not yet mapped?",
				ro: "Ce bucăți sunt acoperite, dar încă necartate?"
			}
		},
		{
			cam: [
				23.5439,
				46.757,
				15.6,
				60,
				68
			],
			duration: 8,
			modules: ["cladiri-3d"],
			text: {
				ro: "Cât de înalt e înalt: cea mai înaltă clădire cartată a orașului, {tallest.tallest}, are {tallest.tallest_m} m; Burj Khalifa e de {tallest.burj_times} ori mai înalt. Doar clădirile cu înălțimea în OpenStreetMap; giganții după CTBUH.",
				en: "How tall is tall: the city's tallest mapped building, {tallest.tallest}, is {tallest.tallest_m} m; the Burj Khalifa is {tallest.burj_times} times taller. Only the buildings with a height in OpenStreetMap; the giants as CTBUH lists them."
			},
			chart: "tallest.tallest_vs_giants",
			clip: !1,
			fx: {}
		}
	],
	film: { dir: "ziua15" }
}, dd = {
	id: "26-ape-cluj",
	day: 26,
	place: "cluj-napoca",
	title: {
		ro: "Unde ajunge apa, pe harta oficială?",
		en: "Where does the water reach, on the official map?"
	},
	objective: {
		ro: "Vezi unde ajunge apa Someșului în Cluj-Napoca pe hărțile oficiale de hazard la inundații: trei scenarii, de 1 la 10, 1 la 100 și 1 la 1\xA0000 de ani. Sunt scenarii, nu prognoze, iar unde nu avem date oficiale nu desenăm nimic",
		en: "See where the Someș reaches in Cluj-Napoca on the official flood hazard maps: three scenarios, of 1 in 10, 1 in 100 and 1 in 1,000 years. They are scenarios, not forecasts, and where there is no official data we draw nothing"
	},
	theme: "realism-max-cluj",
	modules: ["relief", "cladiri-3d"],
	flags: ["apa-z26"],
	t: "2026-11-26T13:30",
	howToRead: [
		{
			ro: "Albastrul e harta oficială de hazard la inundații a Administrației Naționale Apele Române (Directiva Inundații, ciclul II): un scenariu cu o probabilitate pe an, nu o prognoză și nu o inundație cu dată",
			en: "The blue is the official flood hazard map of the Romanian Waters Administration (Floods Directive, cycle II): a scenario with a probability per year, not a forecast and not a flood with a date"
		},
		{
			en: "Up close, the realistic water is our estimate: one water level fitted to the official depths, kept inside the official extent (its edge smoothed), with small waves and the sky of the hour. Where the official map does not model a tributary we draw nothing",
			ro: "De aproape, apa realistă e estimarea noastră: un singur nivel al apei potrivit pe adâncimile oficiale, ținut în extinderea oficială (cu marginea netezită), cu valuri mici și cerul orei. Acolo unde harta oficială nu modelează un afluent nu desenăm nimic"
		},
		{
			en: "On the wide views the three scenarios are shown in turn as three separate maps; up close, our estimate rises from one to the next. The buildings counted are those whose footprint touches the official extent",
			ro: "Pe vederile largi, cele trei scenarii apar pe rând ca trei hărți diferite; de aproape, estimarea noastră urcă de la unul la altul. Clădirile numărate sunt cele al căror contur atinge extinderea oficială"
		}
	],
	steps: [
		{
			cam: [
				23.5825,
				46.7722,
				15.6,
				62,
				62
			],
			duration: 7.5,
			fx: {
				camFor: {
					"4x5": [
						23.5825,
						46.7722,
						15.3,
						62,
						60
					],
					"9x16": [
						23.5825,
						46.7722,
						15.1,
						62,
						60
					]
				},
				extrusion: { mode: "mono" },
				palettePerBuilding: { enabled: !1 },
				cars: { enabled: !1 },
				trafficScenario: { enabled: !1 },
				transit: { enabled: !1 },
				traffic: "off"
			},
			title: {
				ro: "Someșul prin oraș",
				en: "The Someș through the city"
			},
			chapter: {
				ro: "Pe unde curge Someșul?",
				en: "Where does the Someș run?"
			},
			text: {
				ro: "Someșul Mic curge prin mijlocul orașului Cluj-Napoca. Unde ar ajunge apa lui la o inundație? Răspunsul îl dau hărțile oficiale de hazard, nu noi.",
				en: "The Someșul Mic runs through the middle of Cluj-Napoca. Where would its water reach in a flood? The official hazard maps answer that, not us."
			},
			sub: {
				ro: "Someșul Mic curge prin mijlocul orașului Cluj-Napoca.",
				en: "The Someșul Mic runs through the middle of Cluj-Napoca."
			},
			credits: ["osm"],
			modules: ["relief"]
		},
		{
			cam: [
				23.588,
				46.7745,
				13.8,
				20,
				48
			],
			duration: 11,
			modules: ["relief", "inundatii-oficiale"],
			needs: ["data:flood-anar"],
			fx: {
				camFor: {
					"4x5": [
						23.588,
						46.7745,
						13.5,
						20,
						46
					],
					"9x16": [
						23.588,
						46.7745,
						13.3,
						20,
						46
					]
				},
				waterMirror: {
					enabled: !0,
					extent: {
						rp: 100,
						depthTint: .4
					},
					opacity: .72
				},
				officialFlood: {
					enabled: !0,
					show: 100,
					fill: 1,
					edge: 1.6
				},
				floodWater: {
					enabled: !0,
					waves: .15,
					bank: 0
				},
				cars: { enabled: !1 },
				trafficScenario: { enabled: !1 },
				transit: { enabled: !1 },
				traffic: "off"
			},
			title: {
				ro: "Harta oficială, 1 la 100 de ani",
				en: "The official map, 1 in 100 years"
			},
			chapter: {
				ro: "Unde ajunge apa pe harta oficială?",
				en: "Where does the official map put the water?"
			},
			text: {
				ro: "Harta oficială de hazard (ANAR, Directiva Inundații, ciclul II) arată unde ajunge apa la o inundație de 1 la 100 de ani: {flood-anar.f100_area_km2} km² din oraș, până la {flood-anar.f100_buildings} clădiri atinse. E un scenariu cu o probabilitate pe an, nu o prognoză și nu o inundație cu dată.",
				en: "The official hazard map (ANAR, Floods Directive, cycle II) shows where the water reaches in a 1 in 100 year flood: {flood-anar.f100_area_km2} km² of the city, up to {flood-anar.f100_buildings} buildings reached. It is a scenario with a probability per year, not a forecast and not a flood with a date."
			},
			sub: {
				ro: "Harta oficială de hazard: o inundație de 1 la 100 de ani. Un scenariu, nu o prognoză.",
				en: "The official hazard map: a 1 in 100 year flood. A scenario, not a forecast."
			},
			key: {
				title: {
					ro: "Inundație pe harta oficială (ANAR)",
					en: "Flood on the official map (ANAR)"
				},
				items: [{
					color: "#2171b5",
					label: {
						ro: "șansă de 1 la 100 pe an",
						en: "a 1 in 100 chance each year"
					},
					of: "legend:inundatii-oficiale:1"
				}],
				note: {
					en: "A scenario, not a forecast. Relief ×1.3.",
					ro: "Scenariu, nu prognoză. Relief ×1,3."
				},
				corner: "top-right"
			},
			credits: [
				"anar-hazard",
				"osm",
				"anar-depth"
			],
			fallback: {
				duration: 12,
				modules: ["relief", "cladiri-3d"],
				fx: {
					camFor: {
						"4x5": [
							23.588,
							46.7745,
							13.5,
							20,
							46
						],
						"9x16": [
							23.588,
							46.7745,
							13.3,
							20,
							46
						]
					},
					cars: { enabled: !1 },
					trafficScenario: { enabled: !1 },
					transit: { enabled: !1 },
					traffic: "off"
				},
				key: null,
				credits: ["osm"],
				text: {
					ro: "Harta oficială de hazard la inundații (ANAR) nu e încărcată pentru acest loc, așa că nu desenăm nicio inundație. Fără date oficiale, harta rămâne fără apă revărsată.",
					en: "The official flood hazard map (ANAR) is not loaded for this place, so we draw no flood. Without official data, the map shows no flood water."
				},
				sub: {
					ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
					en: "The official hazard map is not loaded here, so we draw no flood."
				},
				short: [{
					text: {
						ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
						en: "The official hazard map is not loaded here, so we draw no flood."
					},
					at: .8
				}, {
					text: {
						ro: "Fără date oficiale, harta rămâne fără apă revărsată.",
						en: "Without official data, the map shows no flood water."
					},
					at: 7
				}]
			},
			theme: "realism-max-cluj-alb"
		},
		{
			cam: [
				23.59043,
				46.77652,
				17.65,
				-128,
				76
			],
			duration: 19.5,
			modules: [
				"relief",
				"cladiri-3d",
				"inundatii-oficiale"
			],
			needs: ["data:flood-anar", "data:flood-scene"],
			fx: {
				camFor: {
					"4x5": [
						23.59043,
						46.77652,
						17.45,
						-128,
						74
					],
					"9x16": [
						23.59043,
						46.77652,
						17.25,
						-128,
						74
					]
				},
				waterMirror: {
					enabled: !0,
					extent: {
						rp: 10,
						depthTint: .4,
						cycle: {
							at: 3,
							lead: 8,
							run: 5,
							riseSeconds: 4,
							depthM: {
								10: 2.43,
								100: 3.56,
								1e3: 3.56
							},
							fromPrev: !0
						},
						sceneUrl: "data/cluj-napoca/flood-scene.geojson",
						flatAt: 334.02
					},
					opacity: .72,
					layers: [],
					clouds: .6,
					near: 150,
					max: 300,
					targetScale: .25,
					liveMirror: !1,
					shoreFade: .3,
					shallow: "#8fd0cf",
					depthRange: 2.2,
					foam: .7,
					foamWidth: .35,
					sky: "moment",
					wetAdd: .08,
					absorb: .35
				},
				officialFlood: {
					enabled: !0,
					show: "cycle",
					lead: 8,
					run: 5,
					fade: .4,
					fill: 0,
					edge: 0
				},
				floodWater: {
					enabled: !0,
					waves: .15,
					bank: 0
				},
				scaleFigure: {
					enabled: !1,
					shape: "fish",
					height: 4.5,
					at: [23.59356, 46.77997],
					color: "#e07a2f",
					heading: 52
				},
				osmTrees: {
					enabled: !1,
					max: 10,
					radius: 90,
					at: [23.58729, 46.77573]
				},
				cars: {
					enabled: !0,
					speed: 0,
					max: 300,
					realistic: !0,
					lights: !1,
					parked: [
						{
							line: [
								[23.593909, 46.777572],
								[23.593857, 46.777675],
								[23.593774, 46.77752],
								[23.59414, 46.777611],
								[23.595091, 46.777866]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.597686, 46.777533],
								[23.597627, 46.777597],
								[23.597317, 46.777951],
								[23.597206, 46.777939]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.596062, 46.779794],
								[23.596134, 46.779567],
								[23.596114, 46.779518],
								[23.596066, 46.779495],
								[23.595393, 46.779422]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594455, 46.77956],
								[23.594587, 46.779128],
								[23.594682, 46.778784]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.596802, 46.778428], [23.596563, 46.779202]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.596416, 46.779764],
								[23.597297, 46.779843],
								[23.597309, 46.779661]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.593392, 46.77751],
								[23.593429, 46.777658],
								[23.593482, 46.777755],
								[23.593553, 46.777834],
								[23.593656, 46.777902],
								[23.593817, 46.777994],
								[23.59401, 46.778055],
								[23.594091, 46.778071]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594613, 46.77913],
								[23.594973, 46.779171],
								[23.59549, 46.779233]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.596006, 46.780053],
								[23.596058, 46.780059],
								[23.596212, 46.780072],
								[23.59715, 46.780148]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.595665, 46.780011], [23.595954, 46.780046]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.595534, 46.780938],
								[23.595664, 46.780535],
								[23.595715, 46.780445],
								[23.595929, 46.780204]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.593335, 46.77724],
								[23.593344, 46.777311],
								[23.593383, 46.777475]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594476, 46.779581],
								[23.595331, 46.779692],
								[23.595363, 46.779705],
								[23.595377, 46.779718],
								[23.595382, 46.779737],
								[23.595335, 46.779866]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.595327, 46.77996], [23.595614, 46.780004]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.593269, 46.779738], [23.593721, 46.779776]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.593773, 46.779781], [23.594321, 46.77983]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594427, 46.779569],
								[23.594253, 46.779505],
								[23.593879, 46.779458],
								[23.593841, 46.779439]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.593814, 46.779411],
								[23.593806, 46.779389],
								[23.593879, 46.779127]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591673, 46.779605],
								[23.591717, 46.779604],
								[23.592817, 46.779699]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.592813, 46.779681], [23.592852, 46.779488]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594355, 46.779815],
								[23.594406, 46.779705],
								[23.594444, 46.779595]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.593081, 46.780315], [23.591969, 46.780107]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591302, 46.777475],
								[23.591214, 46.777151],
								[23.591155, 46.777053],
								[23.59107, 46.776933],
								[23.59092, 46.776802],
								[23.590678, 46.776635]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.590365, 46.775805], [23.590083, 46.776021]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.590766, 46.775903],
								[23.590812, 46.775942],
								[23.590958, 46.776065],
								[23.591011, 46.776101],
								[23.591772, 46.776583]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591956, 46.776698],
								[23.592202, 46.776823],
								[23.593045, 46.777121]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.590969, 46.77821], [23.590639, 46.778238]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.591581, 46.779146], [23.591429, 46.77818]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591506, 46.778834],
								[23.591175, 46.778854],
								[23.591144, 46.778853],
								[23.591121, 46.778833],
								[23.591069, 46.778441],
								[23.591077, 46.778426],
								[23.591101, 46.778415],
								[23.591147, 46.778403],
								[23.591435, 46.778379]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.58829, 46.775098],
								[23.588237, 46.775078],
								[23.5881, 46.775036],
								[23.587671, 46.77492]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.591934, 46.77848], [23.592321, 46.778432]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.592659, 46.778405], [23.592748, 46.778649]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.587622, 46.774907],
								[23.587602, 46.774901],
								[23.587431, 46.774826],
								[23.587327, 46.774761]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.590701, 46.779208],
								[23.590714, 46.779208],
								[23.591558, 46.779166]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591586, 46.779182],
								[23.591622, 46.779452],
								[23.591635, 46.779543],
								[23.591644, 46.779587]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.587635, 46.77428], [23.58748, 46.774489]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.587899, 46.773952], [23.587756, 46.774117]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.591648, 46.779623], [23.591682, 46.780035]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.587666, 46.773363],
								[23.58779, 46.77344],
								[23.587978, 46.773564],
								[23.58811, 46.77366]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.587918, 46.773718], [23.587665, 46.773539]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						}
					]
				},
				clouds: {
					mode: "sprite",
					style: "puffs",
					coverage: .35,
					opacity: .5,
					shadows: .3
				},
				floodSceneHit: {
					enabled: !0,
					fill: !1,
					foam: !0,
					wet: !1,
					wetColor: "#2f5f6b",
					edge: !1,
					fillOpacity: .55,
					byScenario: {
						10: "#08306b",
						100: "#2171b5",
						1e3: "#9ecae1"
					},
					wire: !0,
					wireCentre: [23.59043, 46.77652],
					bands: {
						10: "#08306b",
						100: "#2171b5",
						1e3: "#9ecae1"
					},
					bandOpacity: .6,
					wetOpacity: .25,
					bank: !0
				},
				trafficScenario: { enabled: !1 },
				transit: { enabled: !1 },
				traffic: "off",
				grade: {
					suppressGreen: .15,
					live: !0,
					lut: "film-golden"
				},
				realismLight: {
					enabled: !0,
					exposure: .62
				},
				wetStreets: { enabled: !0 },
				extrusion: {
					mode: "mono",
					color: "#d9d2c4"
				},
				streetTrees: { enabled: !1 },
				parkTrees: { enabled: !1 },
				cityTrees: { enabled: !1 },
				treeBalls: { enabled: !1 },
				streetLamps: { enabled: !1 },
				facadePlants: { enabled: !1 },
				furniture: !1,
				crossings: !1
			},
			credits: [
				"anar-depth",
				"anar-hazard",
				"osm",
				"terrain"
			],
			title: {
				en: "Up close, on the Someș in the center",
				ro: "De aproape, pe Someș, în centru"
			},
			chapter: {
				en: "How high on the Someș bank?",
				ro: "Cât de sus, pe malul Someșului?"
			},
			sub: {
				en: "The official extents, up close: our estimate of the water inside them.",
				ro: "Extinderile oficiale, de aproape: estimarea noastră a apei în interiorul lor."
			},
			key: {
				title: {
					ro: "Inundație pe harta oficială (ANAR)",
					en: "Flood on the official map (ANAR)"
				},
				items: [
					{
						color: "#08306b",
						label: {
							en: "a 1 in 10 chance each year",
							ro: "șansă de 1 la 10 pe an"
						},
						of: "legend:inundatii-oficiale:0"
					},
					{
						color: "#2171b5",
						label: {
							en: "a 1 in 100 chance each year",
							ro: "șansă de 1 la 100 pe an"
						},
						of: "legend:inundatii-oficiale:1"
					},
					{
						color: "#9ecae1",
						label: {
							en: "a 1 in 1,000 chance each year",
							ro: "șansă de 1 la 1\xA0000 pe an"
						},
						of: "legend:inundatii-oficiale:2"
					}
				],
				note: {
					en: "Our estimate: one level fitted to the official depths, inside the official extent; edge smoothed ({flood-scene.smooth_m} m), dry islands under {flood-scene.fill_holes_m2} m² filled.",
					ro: "Estimarea noastră: un nivel potrivit pe adâncimile oficiale, în extinderea oficială; margine netezită ({flood-scene.smooth_m} m), insule uscate sub {flood-scene.fill_holes_m2} m² umplute."
				},
				corner: "top-left",
				noteFor: {
					"4x5": {
						en: "Our estimate, inside the official extent.",
						ro: "Estimarea noastră, în extinderea oficială."
					},
					"9x16": {
						en: "Our estimate, inside the official extent.",
						ro: "Estimarea noastră, în extinderea oficială."
					}
				}
			},
			fallback: {
				duration: 12,
				modules: ["relief", "cladiri-3d"],
				fx: {
					camFor: {
						"4x5": [
							23.59043,
							46.77652,
							17.45,
							-128,
							0
						],
						"9x16": [
							23.59043,
							46.77652,
							17.25,
							-128,
							0
						]
					},
					cars: { enabled: !1 },
					trafficScenario: { enabled: !1 },
					transit: { enabled: !1 },
					traffic: "off"
				},
				key: null,
				credits: ["osm"],
				text: {
					ro: "Harta oficială de hazard la inundații (ANAR) nu e încărcată pentru acest loc, așa că nu desenăm nicio inundație. Fără date oficiale, harta rămâne fără apă revărsată.",
					en: "The official flood hazard map (ANAR) is not loaded for this place, so we draw no flood. Without official data, the map shows no flood water."
				},
				sub: {
					ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
					en: "The official hazard map is not loaded here, so we draw no flood."
				},
				short: [{
					text: {
						ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
						en: "The official hazard map is not loaded here, so we draw no flood."
					},
					at: .8
				}, {
					text: {
						ro: "Fără date oficiale, harta rămâne fără apă revărsată.",
						en: "Without official data, the map shows no flood water."
					},
					at: 7
				}]
			},
			text: {
				en: "Up close, by the Someș in the center: our estimate. One water level, fitted to the official depths here, rises scenario by scenario (1 in 10, then 1 in 100, then 1 in 1,000 years), kept inside the official extent, its edge smoothed ({flood-scene.smooth_m} m). The parked cars give the scale. Here, the rarer flood spreads wider, not higher. The rise is an animation, not how the water moves.",
				ro: "De aproape, lângă Someș, în centru: estimarea noastră. Un singur nivel al apei, potrivit pe adâncimile oficiale de aici, urcă scenariu cu scenariu (1 la 10, apoi 1 la 100, apoi 1 la 1\xA0000 de ani), ținut în extinderea oficială, cu marginea netezită ({flood-scene.smooth_m} m). Mașinile parcate dau scara. Aici, viitura mai rară se întinde mai larg, nu mai sus. Urcarea e o animație, nu felul în care se mișcă apa."
			},
			flyMax: 3.5,
			reversal: "",
			t: "2026-11-26T16:20"
		},
		{
			cam: [
				23.59195,
				46.77847,
				17.79,
				-13,
				70
			],
			duration: 10,
			modules: [
				"relief",
				"cladiri-3d",
				"inundatii-oficiale"
			],
			needs: ["data:flood-anar", "data:flood-scene"],
			fx: {
				waterMirror: {
					enabled: !0,
					extent: {
						rp: 1e3,
						depthTint: .4,
						cycle: {
							at: 0,
							lead: 0,
							run: 0,
							riseSeconds: 0,
							depthM: {
								10: 2.43,
								100: 3.56,
								1e3: 3.56
							},
							fromPrev: !0
						},
						sceneUrl: "data/cluj-napoca/flood-scene.geojson",
						flatAt: 334.02
					},
					opacity: .72,
					layers: [],
					clouds: .6,
					near: 150,
					max: 300,
					targetScale: .25,
					liveMirror: !1,
					shoreFade: .3,
					shallow: "#8fd0cf",
					depthRange: 2.2,
					foam: .7,
					foamWidth: .35,
					sky: "moment",
					wetAdd: .08,
					absorb: .35
				},
				officialFlood: {
					enabled: !0,
					show: 1e3,
					lead: 0,
					run: 0,
					fade: .4,
					fill: 0,
					edge: 0
				},
				floodWater: {
					enabled: !0,
					waves: .15,
					bank: 0
				},
				scaleFigure: {
					enabled: !1,
					shape: "fish",
					height: 4.5,
					at: [23.59356, 46.77997],
					color: "#e07a2f",
					heading: 52
				},
				osmTrees: {
					enabled: !1,
					max: 10,
					radius: 90,
					at: [23.58729, 46.77573]
				},
				cars: {
					enabled: !0,
					speed: 0,
					max: 300,
					realistic: !0,
					lights: !1,
					parked: [
						{
							line: [
								[23.593909, 46.777572],
								[23.593857, 46.777675],
								[23.593774, 46.77752],
								[23.59414, 46.777611],
								[23.595091, 46.777866]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.597686, 46.777533],
								[23.597627, 46.777597],
								[23.597317, 46.777951],
								[23.597206, 46.777939]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.596062, 46.779794],
								[23.596134, 46.779567],
								[23.596114, 46.779518],
								[23.596066, 46.779495],
								[23.595393, 46.779422]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594455, 46.77956],
								[23.594587, 46.779128],
								[23.594682, 46.778784]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.596802, 46.778428], [23.596563, 46.779202]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.596416, 46.779764],
								[23.597297, 46.779843],
								[23.597309, 46.779661]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.593392, 46.77751],
								[23.593429, 46.777658],
								[23.593482, 46.777755],
								[23.593553, 46.777834],
								[23.593656, 46.777902],
								[23.593817, 46.777994],
								[23.59401, 46.778055],
								[23.594091, 46.778071]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594613, 46.77913],
								[23.594973, 46.779171],
								[23.59549, 46.779233]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.596006, 46.780053],
								[23.596058, 46.780059],
								[23.596212, 46.780072],
								[23.59715, 46.780148]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.595665, 46.780011], [23.595954, 46.780046]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.595534, 46.780938],
								[23.595664, 46.780535],
								[23.595715, 46.780445],
								[23.595929, 46.780204]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.593335, 46.77724],
								[23.593344, 46.777311],
								[23.593383, 46.777475]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594476, 46.779581],
								[23.595331, 46.779692],
								[23.595363, 46.779705],
								[23.595377, 46.779718],
								[23.595382, 46.779737],
								[23.595335, 46.779866]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.595327, 46.77996], [23.595614, 46.780004]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.593269, 46.779738], [23.593721, 46.779776]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.593773, 46.779781], [23.594321, 46.77983]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594427, 46.779569],
								[23.594253, 46.779505],
								[23.593879, 46.779458],
								[23.593841, 46.779439]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.593814, 46.779411],
								[23.593806, 46.779389],
								[23.593879, 46.779127]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591673, 46.779605],
								[23.591717, 46.779604],
								[23.592817, 46.779699]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.592813, 46.779681], [23.592852, 46.779488]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.594355, 46.779815],
								[23.594406, 46.779705],
								[23.594444, 46.779595]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.593081, 46.780315], [23.591969, 46.780107]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591302, 46.777475],
								[23.591214, 46.777151],
								[23.591155, 46.777053],
								[23.59107, 46.776933],
								[23.59092, 46.776802],
								[23.590678, 46.776635]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.590365, 46.775805], [23.590083, 46.776021]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.590766, 46.775903],
								[23.590812, 46.775942],
								[23.590958, 46.776065],
								[23.591011, 46.776101],
								[23.591772, 46.776583]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591956, 46.776698],
								[23.592202, 46.776823],
								[23.593045, 46.777121]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.590969, 46.77821], [23.590639, 46.778238]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.591581, 46.779146], [23.591429, 46.77818]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591506, 46.778834],
								[23.591175, 46.778854],
								[23.591144, 46.778853],
								[23.591121, 46.778833],
								[23.591069, 46.778441],
								[23.591077, 46.778426],
								[23.591101, 46.778415],
								[23.591147, 46.778403],
								[23.591435, 46.778379]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.58829, 46.775098],
								[23.588237, 46.775078],
								[23.5881, 46.775036],
								[23.587671, 46.77492]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.591934, 46.77848], [23.592321, 46.778432]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.592659, 46.778405], [23.592748, 46.778649]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.587622, 46.774907],
								[23.587602, 46.774901],
								[23.587431, 46.774826],
								[23.587327, 46.774761]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.590701, 46.779208],
								[23.590714, 46.779208],
								[23.591558, 46.779166]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.591586, 46.779182],
								[23.591622, 46.779452],
								[23.591635, 46.779543],
								[23.591644, 46.779587]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.587635, 46.77428], [23.58748, 46.774489]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.587899, 46.773952], [23.587756, 46.774117]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.591648, 46.779623], [23.591682, 46.780035]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [
								[23.587666, 46.773363],
								[23.58779, 46.77344],
								[23.587978, 46.773564],
								[23.58811, 46.77366]
							],
							offset: 4,
							gap: 6.5,
							crawl: 0
						},
						{
							line: [[23.587918, 46.773718], [23.587665, 46.773539]],
							offset: 4,
							gap: 6.5,
							crawl: 0
						}
					]
				},
				clouds: {
					mode: "sprite",
					style: "puffs",
					coverage: .35,
					opacity: .5,
					shadows: .3
				},
				floodSceneHit: {
					enabled: !0,
					fill: !1,
					foam: !0,
					wet: !1,
					wetColor: "#2f5f6b",
					edge: !1,
					fillOpacity: .55,
					byScenario: {
						10: "#08306b",
						100: "#2171b5",
						1e3: "#9ecae1"
					},
					wire: !0,
					wireCentre: [23.59043, 46.77652],
					bands: {
						10: "#08306b",
						100: "#2171b5",
						1e3: "#9ecae1"
					},
					bandOpacity: .6,
					wetOpacity: .25,
					bank: !0
				},
				trafficScenario: { enabled: !1 },
				transit: { enabled: !1 },
				traffic: "off",
				grade: {
					suppressGreen: .15,
					live: !0,
					lut: "film-golden"
				},
				realismLight: {
					enabled: !0,
					exposure: .62
				},
				wetStreets: { enabled: !0 },
				camFor: {
					"4x5": [
						23.59195,
						46.77847,
						17.59,
						-13,
						68
					],
					"9x16": [
						23.59195,
						46.77847,
						17.39,
						-13,
						68
					]
				},
				extrusion: {
					mode: "mono",
					color: "#d9d2c4"
				},
				streetTrees: { enabled: !1 },
				parkTrees: { enabled: !1 },
				cityTrees: { enabled: !1 },
				treeBalls: { enabled: !1 },
				streetLamps: { enabled: !1 },
				facadePlants: { enabled: !1 },
				furniture: !1,
				crossings: !1
			},
			credits: [
				"anar-depth",
				"anar-hazard",
				"osm",
				"terrain"
			],
			title: {
				en: "The 1 in 1,000 year water, seen along the Someș",
				ro: "Apa de 1 la 1\xA0000 de ani, văzută în lungul Someșului"
			},
			chapter: {
				en: "How high on the Someș bank?",
				ro: "Cât de sus, pe malul Someșului?"
			},
			sub: {
				en: "The official 1 in 1,000 year extent, up close.",
				ro: "Extinderea oficială de 1 la 1\xA0000 de ani, de aproape."
			},
			key: {
				title: {
					ro: "Inundație pe harta oficială (ANAR)",
					en: "Flood on the official map (ANAR)"
				},
				items: [
					{
						color: "#08306b",
						label: {
							en: "a 1 in 10 chance each year",
							ro: "șansă de 1 la 10 pe an"
						},
						of: "legend:inundatii-oficiale:0"
					},
					{
						color: "#2171b5",
						label: {
							en: "a 1 in 100 chance each year",
							ro: "șansă de 1 la 100 pe an"
						},
						of: "legend:inundatii-oficiale:1"
					},
					{
						color: "#9ecae1",
						label: {
							en: "a 1 in 1,000 chance each year",
							ro: "șansă de 1 la 1\xA0000 pe an"
						},
						of: "legend:inundatii-oficiale:2"
					}
				],
				note: {
					en: "Our estimate: one level fitted to the official depths, inside the official extent; edge smoothed ({flood-scene.smooth_m} m), dry islands under {flood-scene.fill_holes_m2} m² filled.",
					ro: "Estimarea noastră: un nivel potrivit pe adâncimile oficiale, în extinderea oficială; margine netezită ({flood-scene.smooth_m} m), insule uscate sub {flood-scene.fill_holes_m2} m² umplute."
				},
				corner: "top-left",
				noteFor: {
					"4x5": {
						en: "Our estimate, inside the official extent.",
						ro: "Estimarea noastră, în extinderea oficială."
					},
					"9x16": {
						en: "Our estimate, inside the official extent.",
						ro: "Estimarea noastră, în extinderea oficială."
					}
				}
			},
			fallback: {
				duration: 12,
				modules: ["relief", "cladiri-3d"],
				fx: {
					camFor: {
						"4x5": [
							23.59043,
							46.77652,
							17.45,
							-128,
							0
						],
						"9x16": [
							23.59043,
							46.77652,
							17.25,
							-128,
							0
						]
					},
					cars: { enabled: !1 },
					trafficScenario: { enabled: !1 },
					transit: { enabled: !1 },
					traffic: "off"
				},
				key: null,
				credits: ["osm"],
				text: {
					ro: "Harta oficială de hazard la inundații (ANAR) nu e încărcată pentru acest loc, așa că nu desenăm nicio inundație. Fără date oficiale, harta rămâne fără apă revărsată.",
					en: "The official flood hazard map (ANAR) is not loaded for this place, so we draw no flood. Without official data, the map shows no flood water."
				},
				sub: {
					ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
					en: "The official hazard map is not loaded here, so we draw no flood."
				},
				short: [{
					text: {
						ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
						en: "The official hazard map is not loaded here, so we draw no flood."
					},
					at: .8
				}, {
					text: {
						ro: "Fără date oficiale, harta rămâne fără apă revărsată.",
						en: "Without official data, the map shows no flood water."
					},
					at: 7
				}]
			},
			text: {
				en: "Rare, not impossible: on the official map, a 1 in 1,000 year flood would reach {flood-scene.buildings_f1000} buildings within {flood-scene.window_half_km} km of this bend of the Someș. A scenario, not a forecast.",
				ro: "Rar, dar nu imposibil: pe harta oficială, o inundație de 1 la 1\xA0000 de ani ar atinge {flood-scene.buildings_f1000} de clădiri la cel mult {flood-scene.window_half_km} km de acest cot al Someșului. Un scenariu, nu o prognoză."
			},
			flyMax: 3.5,
			t: "2026-11-26T16:20",
			reversal: ""
		},
		{
			cam: [
				23.6,
				46.772,
				13.4,
				-10,
				55
			],
			duration: 6.5,
			clip: !1,
			theme: "teren-cald",
			modules: [
				"relief",
				"ape",
				"inundatie"
			],
			title: {
				ro: "Scenariu de cotă, nu hartă oficială",
				en: "Height scenario, not an official map"
			},
			chapter: {
				ro: "Și un scenariu făcut doar din relief?",
				en: "And a scenario made from the relief alone?"
			},
			text: {
				ro: "Scenariu, nu hartă oficială. Dacă apa ar urca cu câțiva metri peste râu, ce ar acoperi, socotit doar pe relief (modelul de teren Copernicus, la 30 m): apa urcă la fel peste tot, fără debit, diguri sau canalizare. Nu e zona inundabilă oficială și nu spune cât de probabil e. Referința rămâne harta oficială de hazard.",
				en: "A scenario, not an official map. If the water rose a few meters above the river, what it would cover, worked out on the relief alone (the Copernicus terrain model, at 30 m): the water rises evenly, with no flow, levees or sewers. It is not the official flood zone and says nothing of how likely it is. The official hazard map stays the reference."
			},
			sub: {
				ro: "Scenariu de cotă, nu hartă oficială: apa urcă la fel peste tot, doar pe relief.",
				en: "A height scenario, not an official map: the water rises evenly, on the relief alone."
			},
			credits: ["copernicus-dem", "osm"],
			fx: {
				cars: { enabled: !1 },
				trafficScenario: { enabled: !1 },
				transit: { enabled: !1 },
				traffic: "off"
			}
		},
		{
			cam: [
				23.6,
				46.776,
				12.6,
				5,
				35
			],
			duration: 11.5,
			modules: ["relief", "inundatii-oficiale"],
			needs: ["data:flood-anar"],
			fx: {
				camFor: {
					"4x5": [
						23.6,
						46.776,
						12.2,
						5,
						35
					],
					"9x16": [
						23.6,
						46.776,
						12,
						5,
						35
					]
				},
				officialFlood: {
					enabled: !0,
					show: "cycle",
					lead: 4.6,
					run: 2.7,
					fade: .4,
					fill: 1,
					edge: 1
				},
				cars: { enabled: !1 },
				trafficScenario: { enabled: !1 },
				transit: { enabled: !1 },
				traffic: "off"
			},
			title: {
				ro: "Cele trei scenarii oficiale",
				en: "The three official scenarios"
			},
			chapter: {
				ro: "Cât de des și cât de departe?",
				en: "How often, and how far?"
			},
			text: {
				ro: "Din nou deasupra orașului, comparăm cele trei extinderi oficiale: hărți separate, nu desfășurarea unei singure viituri. Cele trei scenarii ale hărții oficiale, pe rând: o inundație de 1 la 10 ani acoperă {flood-anar.f10_area_km2} km² din oraș, una de 1 la 100 de ani {flood-anar.f100_area_km2} km², una de 1 la 1\xA0000 de ani {flood-anar.f1000_area_km2} km² și până la {flood-anar.f1000_buildings} clădiri. Sunt trei hărți diferite, nu o apă care urcă: fiecare e apa cea mai întinsă a scenariului ei.",
				en: "Back above the city, we compare the three official extents: separate maps, not the timeline of one flood. The official map's three scenarios, one after the other: a 1 in 10 year flood covers {flood-anar.f10_area_km2} km² of the city, a 1 in 100 year flood {flood-anar.f100_area_km2} km², a 1 in 1,000 year flood {flood-anar.f1000_area_km2} km² and up to {flood-anar.f1000_buildings} buildings. They are three separate maps, not one water that rises: each is the widest water of its own scenario."
			},
			sub: {
				ro: "Cele trei scenarii oficiale: 1 la 10, 1 la 100 și 1 la 1\xA0000 de ani.",
				en: "The three official scenarios: 1 in 10, 1 in 100 and 1 in 1,000 years."
			},
			key: {
				title: {
					ro: "Inundație pe harta oficială (ANAR)",
					en: "Flood on the official map (ANAR)"
				},
				items: [
					{
						color: "#08306b",
						label: {
							ro: "șansă de 1 la 10 pe an",
							en: "a 1 in 10 chance each year"
						},
						of: "legend:inundatii-oficiale:0",
						value: "{flood-anar.f10_buildings}",
						growAt: .5
					},
					{
						color: "#2171b5",
						label: {
							ro: "șansă de 1 la 100 pe an",
							en: "a 1 in 100 chance each year"
						},
						of: "legend:inundatii-oficiale:1",
						value: "{flood-anar.f100_buildings}",
						growAt: 4.7
					},
					{
						color: "#9ecae1",
						label: {
							ro: "șansă de 1 la 1\xA0000 pe an",
							en: "a 1 in 1,000 chance each year"
						},
						of: "legend:inundatii-oficiale:2",
						value: "{flood-anar.f1000_buildings}",
						growAt: 7.4
					}
				],
				note: {
					en: "Buildings reached, up to, per scenario. Scenarios, not forecasts. Relief ×1.3.",
					ro: "Clădiri atinse, până la, pe scenariu. Scenarii, nu prognoze. Relief ×1,3."
				},
				corner: "top-right",
				barSeconds: 1.2,
				scale: .85
			},
			credits: [
				"anar-hazard",
				"osm",
				"anar-depth"
			],
			fallback: {
				clip: !1,
				modules: ["relief", "cladiri-3d"],
				fx: {
					cars: { enabled: !1 },
					trafficScenario: { enabled: !1 },
					transit: { enabled: !1 },
					traffic: "off"
				},
				key: null,
				credits: ["osm"],
				text: {
					ro: "Harta oficială de hazard la inundații (ANAR) nu e încărcată pentru acest loc, așa că nu desenăm nicio inundație. Fără date oficiale, harta rămâne fără apă revărsată.",
					en: "The official flood hazard map (ANAR) is not loaded for this place, so we draw no flood. Without official data, the map shows no flood water."
				},
				sub: {
					ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
					en: "The official hazard map is not loaded here, so we draw no flood."
				},
				short: [{
					text: {
						ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
						en: "The official hazard map is not loaded here, so we draw no flood."
					},
					at: .8
				}]
			},
			flyMax: 4,
			reversal: "",
			theme: "realism-max-cluj-alb"
		},
		{
			cam: [
				23.6,
				46.776,
				12.9,
				5,
				35
			],
			duration: 7,
			modules: ["relief", "inundatii-oficiale"],
			needs: ["data:flood-anar"],
			fx: {
				camFor: {
					"4x5": [
						23.6,
						46.776,
						12.5,
						5,
						35
					],
					"9x16": [
						23.6,
						46.776,
						12.3,
						5,
						35
					]
				},
				officialFlood: {
					enabled: !0,
					show: 1e3,
					lead: 0,
					run: 0,
					fade: .4,
					fill: .35,
					edge: 1
				},
				cars: { enabled: !1 },
				trafficScenario: { enabled: !1 },
				transit: { enabled: !1 },
				traffic: "off"
			},
			title: {
				en: "The three scenarios, side by side",
				ro: "Cele trei scenarii, alături"
			},
			text: {
				en: "The three official scenarios side by side: up to {flood-anar.f10_buildings}, {flood-anar.f100_buildings} and {flood-anar.f1000_buildings} buildings reached. Scenarios with a probability per year, not forecasts.",
				ro: "Cele trei scenarii oficiale alături: până la {flood-anar.f10_buildings}, {flood-anar.f100_buildings} și {flood-anar.f1000_buildings} de clădiri atinse. Scenarii cu o probabilitate pe an, nu prognoze."
			},
			credits: [
				"anar-hazard",
				"osm",
				"anar-depth"
			],
			fallback: {
				clip: !1,
				modules: ["relief", "cladiri-3d"],
				fx: {
					cars: { enabled: !1 },
					trafficScenario: { enabled: !1 },
					transit: { enabled: !1 },
					traffic: "off"
				},
				key: null,
				credits: ["osm"],
				text: {
					ro: "Harta oficială de hazard la inundații (ANAR) nu e încărcată pentru acest loc, așa că nu desenăm nicio inundație. Fără date oficiale, harta rămâne fără apă revărsată.",
					en: "The official flood hazard map (ANAR) is not loaded for this place, so we draw no flood. Without official data, the map shows no flood water."
				},
				sub: {
					ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
					en: "The official hazard map is not loaded here, so we draw no flood."
				},
				short: [{
					text: {
						ro: "Harta oficială de hazard nu e încărcată aici, așa că nu desenăm nicio inundație.",
						en: "The official hazard map is not loaded here, so we draw no flood."
					},
					at: .8
				}]
			},
			chart: "flood-anar.buildings_by_scenario",
			chartHeadline: {
				en: "Up to {flood-anar.f1000_buildings} buildings in the widest scenario",
				ro: "Până la {flood-anar.f1000_buildings} clădiri în scenariul cel mai larg"
			},
			chartDek: {
				en: "Buildings the official line reaches, in each scenario: 1 in 10, 100 and 1,000 years. ANAR hazard maps; scenarios, not forecasts.",
				ro: "Clădirile atinse de linia oficială, pe scenarii: 1 la 10, 100 și 1\xA0000 de ani. Hărțile de hazard ANAR; scenarii, nu prognoze."
			},
			info: {
				en: "ANAR · buildings reached, up to",
				ro: "ANAR · clădiri atinse, până la"
			},
			chartIn: 2.6,
			sub: {
				en: "Buildings reached, up to, in each official scenario. Scenarios, not forecasts.",
				ro: "Clădiri atinse, până la, în fiecare scenariu oficial. Scenarii, nu prognoze."
			},
			clip: !1,
			theme: "realism-max-cluj-alb"
		},
		{
			cam: [
				23.59,
				46.77,
				10.2,
				0,
				0
			],
			duration: 8.5,
			modules: [],
			fx: {
				scaleBar: !1,
				cars: { enabled: !1 },
				trafficScenario: { enabled: !1 },
				transit: { enabled: !1 },
				traffic: "off"
			},
			title: {
				ro: "Strada ta",
				en: "Your street"
			},
			chapter: {
				ro: "Ce spune harta despre strada ta?",
				en: "What does the map say about your street?"
			},
			text: {
				ro: "Tu știi ce arată harta oficială pentru strada ta? O găsești pe inundatii.ro, la hărțile de hazard.",
				en: "Do you know what the official map shows for your street? You can find it on inundatii.ro, under the hazard maps."
			},
			sub: {
				ro: "Tu știi ce arată harta oficială pentru strada ta?",
				en: "Do you know what the official map shows for your street?"
			},
			credits: ["osm"],
			reversal: ""
		}
	]
}, fd = {
	id: "27-copaci-lipsa-cluj",
	day: 27,
	place: "cluj-napoca",
	title: {
		ro: "Unde lipsește umbra copacilor?",
		en: "Where is the tree shade missing?"
	},
	objective: {
		ro: "Vezi străzile din Cluj-Napoca unde o amiază de vară găsește puțin coronament și puțini copaci cartați. E un model exploratoriu, estimat, un loc de la care să începi să verifici, nu o listă oficială",
		en: "See the streets of Cluj-Napoca where a summer noon finds little canopy and few mapped trees. It is an exploratory, estimated model, a place to start checking, not an official list"
	},
	theme: "zi-copaci",
	modules: [
		"relief-real",
		"cladiri-3d",
		"copaci-lipsa",
		"copaci-lipsa-umbra"
	],
	t: "2026-07-15T13:00",
	steps: [
		{
			cam: [
				23.57192,
				46.76542,
				14.84,
				-14,
				76
			],
			duration: 10,
			modules: [
				"relief-real",
				"cladiri-3d",
				"copaci-lipsa",
				"copaci-lipsa-umbra"
			],
			t: "2026-07-15T13:00",
			fx: {
				sunShadows: {
					enabled: !0,
					softness: 1.8,
					heightField: !0,
					opacity: .36,
					color: "#4a4a7c",
					maxLength: 600,
					trees: !0,
					dapple: .4,
					minAltitude: .5,
					treeColor: "#3f6a86",
					radius: 500,
					metresPerPx: 1.3,
					hourly: {
						stepMin: 60,
						feather: .25
					},
					unknownHeights: !0,
					centre: [23.568, 46.768]
				},
				streetTrees: {
					enabled: !0,
					variants: [
						"tei",
						"artar",
						"castan",
						"mesteacan",
						"plop"
					],
					height: [9, 17],
					spacing: 12,
					classes: [
						"primary",
						"secondary",
						"tertiary",
						"residential",
						"pedestrian"
					],
					sideBy: {
						primary: 11,
						secondary: 9.5,
						tertiary: 8,
						residential: 6.5,
						unclassified: 6,
						living_street: 5,
						service: 4.5
					},
					real: ["osm", "canopy"],
					gap: 5,
					avoidBuildings: !0,
					clear: 1.2,
					max: 400,
					fill: {
						spacing: 16,
						max: 0
					},
					detail: "full",
					autumn: 0,
					light: "scene",
					wind: 0,
					centre: [23.568, 46.768],
					radius: 450,
					lighten: .6,
					estimated: .4,
					rowsFrom: {
						source: "missing-trees",
						layer: "segments",
						prop: "cls",
						values: [4],
						classProp: "hw"
					},
					rowLeaf: "#17707c",
					rowsHidden: !0,
					keepLeaves: !0
				},
				treeLod: { enabled: !1 }
			},
			chapter: {
				ro: "Unde lipsește umbra copacilor?",
				en: "Where is the tree shade missing?"
			},
			title: {
				ro: "O zi fierbinte de iulie",
				en: "A hot July day"
			},
			text: {
				ro: "O zi fierbinte de iulie în Cluj-Napoca. Pe unde poți merge la umbră?",
				en: "A hot July day in Cluj-Napoca. Where can you walk in the shade?"
			},
			opacity: {
				"copaci-lipsa": 0,
				"copaci-lipsa-umbra": 0
			},
			path: [[
				23.568,
				46.768,
				17.4,
				260,
				68
			]]
		},
		{
			cam: [
				23.568,
				46.768,
				17.4,
				260,
				68
			],
			duration: 17.5,
			modules: [
				"relief-real",
				"cladiri-3d",
				"copaci-lipsa",
				"copaci-lipsa-umbra"
			],
			t: "2026-07-15T06:15",
			t2: "2026-07-15T20:45",
			tCurve: [
				[0, 0],
				[.166, 0],
				[.886, 1],
				[1, 1]
			],
			fx: {
				sunShadows: {
					enabled: !0,
					softness: 1.8,
					heightField: !0,
					opacity: .36,
					color: "#4a4a7c",
					maxLength: 600,
					trees: !0,
					dapple: .4,
					minAltitude: .5,
					treeColor: "#3f6a86",
					radius: 500,
					metresPerPx: 1.3,
					hourly: {
						stepMin: 60,
						feather: .25
					},
					unknownHeights: !0,
					centre: [23.568, 46.768]
				},
				streetTrees: {
					enabled: !0,
					variants: [
						"tei",
						"artar",
						"castan",
						"mesteacan",
						"plop"
					],
					height: [9, 17],
					spacing: 12,
					classes: [
						"primary",
						"secondary",
						"tertiary",
						"residential",
						"pedestrian"
					],
					sideBy: {
						primary: 11,
						secondary: 9.5,
						tertiary: 8,
						residential: 6.5,
						unclassified: 6,
						living_street: 5,
						service: 4.5
					},
					real: ["osm", "canopy"],
					gap: 5,
					avoidBuildings: !0,
					clear: 1.2,
					max: 400,
					fill: {
						spacing: 16,
						max: 0
					},
					detail: "full",
					autumn: 0,
					light: "scene",
					wind: 0,
					centre: [23.568, 46.768],
					radius: 450,
					lighten: .6,
					estimated: .4,
					rowsFrom: {
						source: "missing-trees",
						layer: "segments",
						prop: "cls",
						values: [4],
						classProp: "hw"
					},
					rowLeaf: "#17707c",
					rowsHidden: !0,
					keepLeaves: !0
				},
				timecode: { enabled: !1 },
				chartBox: {
					"16x9": {
						w: .3,
						h: .54,
						text: 1.16
					},
					"4x5": {
						w: .68,
						h: .32,
						at: "tc",
						text: 1.07,
						top: .035
					},
					"9x16": {
						w: .68,
						h: .3,
						at: "tc",
						text: 1
					}
				},
				treeLod: { enabled: !1 },
				camFor: {
					"4x5": [
						23.568,
						46.768,
						17.4,
						260,
						68
					],
					"9x16": [
						23.568,
						46.768,
						17.4,
						260,
						68
					]
				}
			},
			chapter: {
				ro: "Unde se mută umbra peste zi?",
				en: "Where does the shade go all day?"
			},
			title: {
				ro: "Umbra se mută",
				en: "The shade moves"
			},
			text: {
				ro: "De dimineața până seara, umbra se mută. Pe malul Someșului, copacii țin strada la umbră. La câteva cvartale, nimic nu stă între tine și soare.",
				en: "From morning to evening, the shade moves. Along the Someș, trees keep the street in shade. A few blocks away, nothing stands between you and the sun."
			},
			opacity: {
				"copaci-lipsa": 0,
				"copaci-lipsa-umbra": 0
			},
			fly: .5,
			chart: "missing-trees.missing_trees_shade_by_hour",
			chartHeadline: {
				ro: "Dimineața, clădirile umbresc străzile. La amiază, aproape nimic.",
				en: "In the morning, buildings shade the streets. At noon, almost nothing does."
			},
			chartDek: {
				ro: "Ponderea din lungimea străzilor în umbră, oră cu oră, 15 iulie 2026. Estimat.",
				en: "Share of street length in shade, hour by hour, 15 July 2026. Estimated."
			},
			chartIn: .6
		},
		{
			cam: [
				23.5895,
				46.7712,
				13.2,
				0,
				40
			],
			duration: 12.5,
			modules: [
				"relief-real",
				"cladiri-3d",
				"copaci-lipsa",
				"copaci-lipsa-umbra"
			],
			chapter: {
				ro: "Cât din oraș stă în soare?",
				en: "How much of the city is in the sun?"
			},
			title: {
				ro: "Clasele străzilor",
				en: "The street classes"
			},
			text: {
				ro: "{missing-trees.km_low_tree_worldcover_full_sun} km de străzi nu au aproape nicio umbră de copac la amiază: {missing-trees.share_km_low_tree_worldcover_full_sun_pct}% din străzile cu nume. Estimat.",
				en: "{missing-trees.km_low_tree_worldcover_full_sun} km of streets have almost no tree shade at noon: {missing-trees.share_km_low_tree_worldcover_full_sun_pct}% of the named streets. Estimated."
			},
			fx: {
				sunShadows: {
					enabled: !0,
					softness: 1.8,
					heightField: !0,
					opacity: .36,
					color: "#4a4a7c",
					maxLength: 600,
					trees: !0,
					dapple: .4,
					minAltitude: .5,
					treeColor: "#3f6a86",
					radius: 500,
					metresPerPx: 1.3,
					hourly: {
						stepMin: 60,
						feather: .25
					},
					unknownHeights: !0,
					centre: [23.568, 46.768]
				},
				chartBox: {
					"16x9": {
						w: .3,
						h: .54,
						text: 1.16
					},
					"4x5": {
						w: .68,
						h: .32,
						at: "tc",
						text: 1.07
					},
					"9x16": {
						w: .68,
						h: .3,
						at: "tc",
						text: 1
					}
				},
				camFor: {
					"4x5": [
						23.5895,
						46.7772,
						12.899999999999999,
						0,
						40
					],
					"9x16": [
						23.5895,
						46.7792,
						12.7,
						0,
						40
					]
				},
				timecode: { enabled: !1 },
				streetTrees: {
					enabled: !0,
					variants: [
						"tei",
						"artar",
						"castan",
						"mesteacan",
						"plop"
					],
					height: [9, 17],
					spacing: 12,
					classes: [
						"primary",
						"secondary",
						"tertiary",
						"residential",
						"pedestrian"
					],
					sideBy: {
						primary: 11,
						secondary: 9.5,
						tertiary: 8,
						residential: 6.5,
						unclassified: 6,
						living_street: 5,
						service: 4.5
					},
					real: ["osm", "canopy"],
					gap: 5,
					avoidBuildings: !0,
					clear: 1.2,
					max: 400,
					fill: {
						spacing: 16,
						max: 0
					},
					detail: "full",
					autumn: 0,
					light: "scene",
					wind: 0,
					centre: [23.568, 46.768],
					radius: 450,
					lighten: .6,
					estimated: .4,
					rowsFrom: {
						source: "missing-trees",
						layer: "segments",
						prop: "cls",
						values: [4],
						classProp: "hw"
					},
					rowLeaf: "#17707c",
					rowsHidden: !0,
					keepLeaves: !0
				},
				treeLod: { enabled: !1 }
			},
			chart: "missing-trees.missing_trees_shade_whole",
			chartHeadline: {
				ro: "Mai mult de jumătate din străzi nu au umbră de copac la amiază",
				en: "More than half of the streets have no tree shade at noon"
			},
			chartDek: {
				ro: "Străzile cu nume din Cluj-Napoca, km. Estimat din coronament, acoperirea terenului și soarele din 15 iulie 2026.",
				en: "Named streets in Cluj-Napoca, km. Estimated from canopy, land cover and the sun on 15 July 2026."
			},
			opacity: {
				"copaci-lipsa": 0,
				"copaci-lipsa-umbra": 1
			},
			info: {
				en: "OpenStreetMap, Meta / WRI canopy, ESA WorldCover · streets without tree shade at noon, estimated",
				ro: "OpenStreetMap, coronament Meta / WRI, ESA WorldCover · străzi fără umbră de copac la amiază, estimat"
			}
		},
		{
			cam: [
				23.62,
				46.765,
				14.6,
				-20,
				50
			],
			duration: 6.5,
			modules: [
				"relief-real",
				"cladiri-3d",
				"copaci-lipsa",
				"copaci-lipsa-umbra"
			],
			chapter: {
				ro: "De unde știm?",
				en: "How do we know?"
			},
			title: {
				ro: "Față de oraș, din surse deschise",
				en: "Against the city, from open sources"
			},
			text: {
				ro: "Fiecare stradă e comparată cu restul orașului: copaci cartați, coroane văzute din satelit iarna, clădiri, soarele. O estimare.",
				en: "Each street is compared with the rest of the city: mapped trees, winter tree crowns from space, buildings, the sun. An estimate."
			},
			key: {
				title: {
					ro: "Clasele străzilor, estimat",
					en: "Street classes, estimated"
				},
				items: [
					{
						color: "#d9c9a8",
						label: {
							ro: "prioritate mai mică",
							en: "lower priority"
						}
					},
					{
						color: "#e8743b",
						label: {
							ro: "prioritate medie",
							en: "middle priority"
						}
					},
					{
						color: "#7f0000",
						label: {
							ro: "clasa de sus",
							en: "the top class"
						}
					}
				],
				cornerFor: { "4x5": "top-left" }
			},
			fx: {
				sunShadows: {
					enabled: !0,
					softness: 1.8,
					heightField: !0,
					opacity: .36,
					color: "#4a4a7c",
					maxLength: 600,
					trees: !0,
					dapple: .4,
					minAltitude: .5,
					treeColor: "#3f6a86",
					radius: 500,
					metresPerPx: 1.3,
					hourly: {
						stepMin: 60,
						feather: .25
					},
					unknownHeights: !0,
					centre: [23.568, 46.768]
				},
				timecode: { enabled: !1 },
				streetTrees: {
					enabled: !0,
					variants: [
						"tei",
						"artar",
						"castan",
						"mesteacan",
						"plop"
					],
					height: [9, 17],
					spacing: 12,
					classes: [
						"primary",
						"secondary",
						"tertiary",
						"residential",
						"pedestrian"
					],
					sideBy: {
						primary: 11,
						secondary: 9.5,
						tertiary: 8,
						residential: 6.5,
						unclassified: 6,
						living_street: 5,
						service: 4.5
					},
					real: ["osm", "canopy"],
					gap: 5,
					avoidBuildings: !0,
					clear: 1.2,
					max: 400,
					fill: {
						spacing: 16,
						max: 0
					},
					detail: "full",
					autumn: 0,
					light: "scene",
					wind: 0,
					centre: [23.568, 46.768],
					radius: 450,
					lighten: .6,
					estimated: .4,
					rowsFrom: {
						source: "missing-trees",
						layer: "segments",
						prop: "cls",
						values: [4],
						classProp: "hw"
					},
					rowLeaf: "#17707c",
					rowsHidden: !0,
					keepLeaves: !0
				},
				treeLod: { enabled: !1 }
			},
			opacity: {
				"copaci-lipsa": 1,
				"copaci-lipsa-umbra": 0
			},
			path: [[
				23.568,
				46.768,
				17.4,
				260,
				68
			]],
			capsScale: 2.5
		},
		{
			cam: [
				23.568,
				46.768,
				17.4,
				260,
				68
			],
			duration: 9,
			modules: [
				"relief-real",
				"cladiri-3d",
				"copaci-lipsa",
				"copaci-lipsa-umbra"
			],
			t: "2026-07-15T19:30",
			fx: {
				sunShadows: {
					enabled: !0,
					softness: 1.8,
					heightField: !0,
					opacity: .36,
					color: "#4a4a7c",
					maxLength: 600,
					trees: !0,
					dapple: .4,
					minAltitude: .5,
					treeColor: "#3f6a86",
					radius: 500,
					metresPerPx: 1.3,
					hourly: {
						stepMin: 60,
						feather: .25
					},
					unknownHeights: !0,
					centre: [23.568, 46.768]
				},
				streetTrees: {
					enabled: !0,
					variants: [
						"tei",
						"artar",
						"castan",
						"mesteacan",
						"plop"
					],
					height: [9, 17],
					spacing: 12,
					classes: [
						"primary",
						"secondary",
						"tertiary",
						"residential",
						"pedestrian"
					],
					sideBy: {
						primary: 11,
						secondary: 9.5,
						tertiary: 8,
						residential: 6.5,
						unclassified: 6,
						living_street: 5,
						service: 4.5
					},
					real: ["osm", "canopy"],
					gap: 5,
					avoidBuildings: !0,
					clear: 1.2,
					max: 400,
					fill: {
						spacing: 16,
						max: 0
					},
					detail: "full",
					autumn: 0,
					light: "scene",
					wind: 0,
					centre: [23.568, 46.768],
					radius: 450,
					lighten: .6,
					estimated: .4,
					rowsFrom: {
						source: "missing-trees",
						layer: "segments",
						prop: "cls",
						values: [4],
						classProp: "hw"
					},
					rowLeaf: "#17707c",
					rowsHidden: !1,
					keepLeaves: !0
				},
				timecode: { enabled: !1 },
				treeLod: { enabled: !1 }
			},
			chapter: {
				ro: "Și dacă ar fi copaci acolo?",
				en: "What if the trees were there?"
			},
			title: {
				ro: "Copacii care lipsesc, ilustrativ",
				en: "The missing trees, illustrative"
			},
			text: {
				ro: "Copaci desenați pe străzile cele mai însorite, cu umbra lor. Nu un plan: o imagine a ce lipsește.",
				en: "Trees drawn on the sunniest streets, with their shade. Not a plan: a picture of what is missing."
			},
			key: {
				title: {
					ro: "Copacii: cartați, estimați, ilustrativi",
					en: "Trees: mapped, estimated, illustrative"
				},
				items: [
					{
						color: "#3f7d2a",
						label: {
							ro: "cartați de oameni (OSM)",
							en: "mapped by people (OSM)"
						}
					},
					{
						color: "#9ccf5a",
						label: {
							ro: "estimați din satelit, imagini de iarnă (model)",
							en: "estimated from space, winter imagery (a model)"
						}
					},
					{
						color: "#17707c",
						label: {
							ro: "ilustrativi, unde lipsește umbra",
							en: "illustrative, where the shade is missing"
						}
					}
				],
				corner: "top-right",
				cornerFor: { "4x5": "top-left" }
			},
			opacity: {
				"copaci-lipsa": 0,
				"copaci-lipsa-umbra": 0
			},
			fly: .5
		},
		{
			cam: [
				23.5895,
				46.7712,
				12.2,
				0,
				20
			],
			duration: 6,
			modules: [
				"relief-real",
				"cladiri-3d",
				"copaci-lipsa",
				"copaci-lipsa-umbra"
			],
			chapter: {
				ro: "Rândul tău: ce stradă întâi?",
				en: "Your turn: which street first?"
			},
			title: {
				ro: "Întrebarea",
				en: "The question"
			},
			text: {
				ro: "Ce stradă ai umbri prima?",
				en: "Which street would you shade first?"
			},
			fx: {
				sunShadows: {
					enabled: !0,
					softness: 1.8,
					heightField: !0,
					opacity: .36,
					color: "#4a4a7c",
					maxLength: 600,
					trees: !0,
					dapple: .4,
					minAltitude: .5,
					treeColor: "#3f6a86",
					radius: 500,
					metresPerPx: 1.3,
					hourly: {
						stepMin: 60,
						feather: .25
					},
					unknownHeights: !0,
					centre: [23.568, 46.768]
				},
				timecode: { enabled: !1 },
				streetTrees: {
					enabled: !0,
					variants: [
						"tei",
						"artar",
						"castan",
						"mesteacan",
						"plop"
					],
					height: [9, 17],
					spacing: 12,
					classes: [
						"primary",
						"secondary",
						"tertiary",
						"residential",
						"pedestrian"
					],
					sideBy: {
						primary: 11,
						secondary: 9.5,
						tertiary: 8,
						residential: 6.5,
						unclassified: 6,
						living_street: 5,
						service: 4.5
					},
					real: ["osm", "canopy"],
					gap: 5,
					avoidBuildings: !0,
					clear: 1.2,
					max: 400,
					fill: {
						spacing: 16,
						max: 0
					},
					detail: "full",
					autumn: 0,
					light: "scene",
					wind: 0,
					centre: [23.568, 46.768],
					radius: 450,
					lighten: .6,
					estimated: .4,
					rowsFrom: {
						source: "missing-trees",
						layer: "segments",
						prop: "cls",
						values: [4],
						classProp: "hw"
					},
					rowLeaf: "#17707c",
					rowsHidden: !1,
					keepLeaves: !0
				},
				treeLod: { enabled: !1 }
			},
			opacity: {
				"copaci-lipsa": 1,
				"copaci-lipsa-umbra": 0
			},
			t: "2026-07-15T19:30",
			modelNote: !1
		}
	]
};
function pd(e, t = !1) {
	let n = e.tracks;
	return !n && !t ? e : {
		...e,
		steps: e.steps.map((e, r) => {
			let i = n?.steps[String(r)]?.camera;
			return i || t ? {
				...e,
				camTrack: {
					keys: i ? { ...i.keys } : {},
					fly: De(r, e.duration, e.fly),
					duration: e.duration
				}
			} : e;
		})
	};
}
var md = "{dataEnds}";
function hd(e) {
	let t = e.find((e) => e.fx?.closeup?.enabled);
	return t && t.cam.length >= 3 ? Ce(we(t.cam[1], t.cam[2])) : 0;
}
var gd = (e, t) => typeof e == "string" ? e.includes("{dataEnds}") ? e.split(md).join(`1:${t}`) : e : Array.isArray(e) ? e.map((e) => gd(e, t)) : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).map(([e, n]) => [e, e === "dataEnds" && n === "auto" ? t : gd(n, t)])) : e, _d = (e) => JSON.stringify(e.steps).includes("\"dataEnds\":\"auto\"") || JSON.stringify(e.steps).includes("{dataEnds}");
function vd(e) {
	if (!_d(e)) return e;
	let t = hd(e.steps);
	return {
		...e,
		steps: gd(e.steps, t)
	};
}
var yd = "acces", bd = "cluj-napoca";
function xd(e) {
	return new URLSearchParams(e).getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim()).includes(yd);
}
function Sd(e, t) {
	if (!t || e.id !== "cluj-napoca" || e.sources["access-osm"]) return e;
	let n = (e) => ({
		kind: "geojson",
		url: `data/${bd}/${e}`,
		credit: "osm"
	});
	return {
		...e,
		sources: {
			...e.sources,
			"access-osm": n("access-osm.geojson"),
			"access-osm-areas": n("access-osm-areas.geojson")
		}
	};
}
var Cd = "pavaj", wd = "cluj-napoca";
function Td(e) {
	return new URLSearchParams(e).getAll("m").flatMap((e) => e.split(",")).map((e) => e.trim()).includes(Cd);
}
function Ed(e, t) {
	return !t || e.id !== "cluj-napoca" || e.sources.pavaj ? e : {
		...e,
		sources: {
			...e.sources,
			[Cd]: {
				kind: "geojson",
				url: `data/${wd}/pavaj.geojson`,
				credit: "osm"
			}
		}
	};
}
var Dd = /* @__PURE__ */ e({
	contractFiles: () => Md,
	moduleFiles: () => jd,
	placeFiles: () => Ad,
	prepareStory: () => Ld,
	presetFiles: () => Pd,
	storyFiles: () => zd,
	storySourceFiles: () => Rd,
	themeFiles: () => Nd
}), Od = typeof location < "u" && xd(location.search), kd = typeof location < "u" && Td(location.search), Ad = Object.fromEntries(Object.entries(/* #__PURE__ */ Object.assign({ "../../../../places/cluj-napoca/place.json": Ri })).map(([e, t]) => [e, Ed(Sd(t, Od), kd)])), jd = /* #__PURE__ */ Object.assign({
	"../../../../modules/acces-parc-7/index.ts": Vi,
	"../../../../modules/acces-parc-8/index.ts": Hi,
	"../../../../modules/acces-parc-9/index.ts": Ui,
	"../../../../modules/acoperire/index.ts": Gi,
	"../../../../modules/activitati/index.ts": qe,
	"../../../../modules/ape/index.ts": Ze,
	"../../../../modules/arii-in-oras/index.ts": et,
	"../../../../modules/arii-protejate/index.ts": nt,
	"../../../../modules/arii-protejate-tur/index.ts": rt,
	"../../../../modules/bani-orase/index.ts": lt,
	"../../../../modules/bani-vecini/index.ts": dt,
	"../../../../modules/batimetrie/index.ts": qi,
	"../../../../modules/caldura/index.ts": Ji,
	"../../../../modules/cartiere-verzi/index.ts": ft,
	"../../../../modules/catarare/index.ts": Yi,
	"../../../../modules/cetateni/index.ts": St,
	"../../../../modules/cladiri-3d/index.ts": Ft,
	"../../../../modules/cladiri-an/index.ts": Zi,
	"../../../../modules/cladiri-timewalk/index.ts": Lt,
	"../../../../modules/contururi-cartiere/index.ts": Rt,
	"../../../../modules/copaci/index.ts": Kt,
	"../../../../modules/copaci-lipsa/index.ts": Qt,
	"../../../../modules/copaci-lipsa-umbra/index.ts": tn,
	"../../../../modules/crestere/index.ts": Ve,
	"../../../../modules/drumuri-moto/index.ts": rn,
	"../../../../modules/energie/index.ts": He,
	"../../../../modules/etichete-tur/index.ts": on,
	"../../../../modules/extindere/index.ts": ta,
	"../../../../modules/frecventa/index.ts": na,
	"../../../../modules/geologie/index.ts": ln,
	"../../../../modules/goluri/index.ts": fn,
	"../../../../modules/harta-2022/index.ts": ra,
	"../../../../modules/hazarde/index.ts": _a,
	"../../../../modules/hexagoane/index.ts": ba,
	"../../../../modules/incendii/index.ts": Sa,
	"../../../../modules/inundatie/index.ts": mn,
	"../../../../modules/inundatii-oficiale/index.ts": wn,
	"../../../../modules/istorie/index.ts": En,
	"../../../../modules/istorie-200k/index.ts": Dn,
	"../../../../modules/istorie-50k/index.ts": On,
	"../../../../modules/izocrone-mers/index.ts": jn,
	"../../../../modules/limite-2011/index.ts": Mn,
	"../../../../modules/limite-admin/index.ts": Nn,
	"../../../../modules/limite-uat/index.ts": Pn,
	"../../../../modules/limite-uat-tema/index.ts": Fn,
	"../../../../modules/locuri-tur/index.ts": In,
	"../../../../modules/marea-sunet/index.ts": Vn,
	"../../../../modules/miros/index.ts": Qn,
	"../../../../modules/miros-depozit-expusi/index.ts": Gn,
	"../../../../modules/miros-depozit-iarna/index.ts": Kn,
	"../../../../modules/miros-depozit-primavara/index.ts": qn,
	"../../../../modules/miros-depozit-toamna/index.ts": Jn,
	"../../../../modules/miros-depozit-vara/index.ts": Yn,
	"../../../../modules/miros-flori/index.ts": tr,
	"../../../../modules/miros-goluri/index.ts": sr,
	"../../../../modules/miros-verde/index.ts": ir,
	"../../../../modules/nume/index.ts": lr,
	"../../../../modules/nume-inzel/index.ts": dr,
	"../../../../modules/ortofoto/index.ts": pr,
	"../../../../modules/ortofoto-lin/index.ts": hr,
	"../../../../modules/osm-verde/index.ts": gr,
	"../../../../modules/osm-verde-ani/index.ts": _r,
	"../../../../modules/paine-ursus/index.ts": xr,
	"../../../../modules/partii/index.ts": Sr,
	"../../../../modules/recensamant/index.ts": Cr,
	"../../../../modules/relief/index.ts": Tr,
	"../../../../modules/relief-real/index.ts": Er,
	"../../../../modules/retea/index.ts": Ca,
	"../../../../modules/sanatate/index.ts": kr,
	"../../../../modules/satelit/index.ts": Ar,
	"../../../../modules/scoli/index.ts": wa,
	"../../../../modules/sectiune-chei/index.ts": Mr,
	"../../../../modules/semne-tur/index.ts": Lr,
	"../../../../modules/servicii/index.ts": Xr,
	"../../../../modules/sesizari-zgomot/index.ts": Ta,
	"../../../../modules/smod/index.ts": ri,
	"../../../../modules/spatii-verzi-uat/index.ts": oi,
	"../../../../modules/step-free-stations/index.ts": Oa,
	"../../../../modules/tabla-hex/index.ts": ja,
	"../../../../modules/tabla-hex-stil/index.ts": ui,
	"../../../../modules/transport/index.ts": pi,
	"../../../../modules/trasee-tur/index.ts": vi,
	"../../../../modules/vedere/index.ts": bi,
	"../../../../modules/viata-deschis/index.ts": xi,
	"../../../../modules/vreme/index.ts": Ga,
	"../../../../modules/zboruri/index.ts": wi,
	"../../../../modules/zgomot/index.ts": Bn,
	"../../../../modules/zgomot-acord/index.ts": Oi,
	"../../../../modules/zgomot-benzi/index.ts": Ai,
	"../../../../modules/zgomot-oficial/index.ts": Fi,
	"../../../../modules/ziduri/index.ts": Li
}), Md = /* #__PURE__ */ Object.assign({
	"../../../../modules/acces-parc-7/checks.ts": Ka,
	"../../../../modules/acces-parc-8/checks.ts": qa,
	"../../../../modules/acces-parc-9/checks.ts": Ja,
	"../../../../modules/acoperire/checks.ts": Ya,
	"../../../../modules/activitati/checks.ts": Xa,
	"../../../../modules/ape/checks.ts": Za,
	"../../../../modules/arii-in-oras/checks.ts": Qa,
	"../../../../modules/arii-protejate/checks.ts": $a,
	"../../../../modules/arii-protejate-tur/checks.ts": eo,
	"../../../../modules/bani-orase/checks.ts": to,
	"../../../../modules/bani-vecini/checks.ts": no,
	"../../../../modules/batimetrie/checks.ts": ro,
	"../../../../modules/caldura/checks.ts": io,
	"../../../../modules/cartiere-verzi/checks.ts": ao,
	"../../../../modules/catarare/checks.ts": oo,
	"../../../../modules/cetateni/checks.ts": so,
	"../../../../modules/cladiri-3d/checks.ts": co,
	"../../../../modules/cladiri-an/checks.ts": lo,
	"../../../../modules/cladiri-timewalk/checks.ts": uo,
	"../../../../modules/contururi-cartiere/checks.ts": fo,
	"../../../../modules/copaci/checks.ts": po,
	"../../../../modules/copaci-lipsa/checks.ts": mo,
	"../../../../modules/copaci-lipsa-umbra/checks.ts": ho,
	"../../../../modules/crestere/checks.ts": go,
	"../../../../modules/drumuri-moto/checks.ts": _o,
	"../../../../modules/energie/checks.ts": vo,
	"../../../../modules/etichete-tur/checks.ts": yo,
	"../../../../modules/extindere/checks.ts": bo,
	"../../../../modules/frecventa/checks.ts": xo,
	"../../../../modules/geologie/checks.ts": So,
	"../../../../modules/goluri/checks.ts": Co,
	"../../../../modules/harta-2022/checks.ts": wo,
	"../../../../modules/hazarde/checks.ts": To,
	"../../../../modules/hexagoane/checks.ts": Eo,
	"../../../../modules/incendii/checks.ts": Do,
	"../../../../modules/inundatie/checks.ts": Oo,
	"../../../../modules/inundatii-oficiale/checks.ts": ko,
	"../../../../modules/istorie/checks.ts": Ao,
	"../../../../modules/istorie-200k/checks.ts": jo,
	"../../../../modules/istorie-50k/checks.ts": Mo,
	"../../../../modules/izocrone-mers/checks.ts": No,
	"../../../../modules/limite-2011/checks.ts": Po,
	"../../../../modules/limite-admin/checks.ts": Fo,
	"../../../../modules/limite-uat/checks.ts": Io,
	"../../../../modules/limite-uat-tema/checks.ts": Lo,
	"../../../../modules/locuri-tur/checks.ts": Ro,
	"../../../../modules/marea-sunet/checks.ts": zo,
	"../../../../modules/miros/checks.ts": Bo,
	"../../../../modules/miros-depozit-expusi/checks.ts": Vo,
	"../../../../modules/miros-depozit-iarna/checks.ts": Ho,
	"../../../../modules/miros-depozit-primavara/checks.ts": Uo,
	"../../../../modules/miros-depozit-toamna/checks.ts": Wo,
	"../../../../modules/miros-depozit-vara/checks.ts": Go,
	"../../../../modules/miros-flori/checks.ts": Ko,
	"../../../../modules/miros-goluri/checks.ts": qo,
	"../../../../modules/miros-verde/checks.ts": Jo,
	"../../../../modules/nume/checks.ts": Yo,
	"../../../../modules/nume-inzel/checks.ts": Xo,
	"../../../../modules/ortofoto/checks.ts": Zo,
	"../../../../modules/ortofoto-lin/checks.ts": Qo,
	"../../../../modules/osm-verde/checks.ts": $o,
	"../../../../modules/osm-verde-ani/checks.ts": es,
	"../../../../modules/paine-ursus/checks.ts": ts,
	"../../../../modules/partii/checks.ts": ns,
	"../../../../modules/recensamant/checks.ts": rs,
	"../../../../modules/relief/checks.ts": is,
	"../../../../modules/relief-real/checks.ts": as,
	"../../../../modules/retea/checks.ts": os,
	"../../../../modules/sanatate/checks.ts": ss,
	"../../../../modules/satelit/checks.ts": cs,
	"../../../../modules/scoli/checks.ts": ls,
	"../../../../modules/sectiune-chei/checks.ts": us,
	"../../../../modules/semne-tur/checks.ts": ds,
	"../../../../modules/servicii/checks.ts": fs,
	"../../../../modules/sesizari-zgomot/checks.ts": ps,
	"../../../../modules/smod/checks.ts": ms,
	"../../../../modules/spatii-verzi-uat/checks.ts": hs,
	"../../../../modules/step-free-stations/checks.ts": gs,
	"../../../../modules/tabla-hex/checks.ts": _s,
	"../../../../modules/tabla-hex-stil/checks.ts": vs,
	"../../../../modules/transport/checks.ts": ys,
	"../../../../modules/trasee-tur/checks.ts": bs,
	"../../../../modules/vedere/checks.ts": xs,
	"../../../../modules/viata-deschis/checks.ts": Ss,
	"../../../../modules/vreme/checks.ts": Cs,
	"../../../../modules/zboruri/checks.ts": ws,
	"../../../../modules/zgomot/checks.ts": Ts,
	"../../../../modules/zgomot-acord/checks.ts": Es,
	"../../../../modules/zgomot-benzi/checks.ts": Ds,
	"../../../../modules/zgomot-oficial/checks.ts": Os,
	"../../../../modules/ziduri/checks.ts": ks
}), Nd = /* #__PURE__ */ Object.assign({
	"../../../../themes/blueprint/theme.json": As,
	"../../../../themes/cerneala/theme.json": js,
	"../../../../themes/civic/theme.json": Ms,
	"../../../../themes/civic-ani-posted/theme.json": Ns,
	"../../../../themes/civic-gust/theme.json": Ps,
	"../../../../themes/civic-posted/theme.json": Fs,
	"../../../../themes/civic-verde-posted/theme.json": Is,
	"../../../../themes/crosshatch/theme.json": Ls,
	"../../../../themes/cybercity-posted/theme.json": Rs,
	"../../../../themes/editorial/theme.json": zs,
	"../../../../themes/foaie/theme.json": Bs,
	"../../../../themes/foaie-topo/theme.json": Vs,
	"../../../../themes/glob-iarna/theme.json": Hs,
	"../../../../themes/gotham/theme.json": Us,
	"../../../../themes/gotham-cer/theme.json": Ws,
	"../../../../themes/gotham-cer-noapte/theme.json": Gs,
	"../../../../themes/ilustrata/theme.json": Ks,
	"../../../../themes/jucarie/theme.json": qs,
	"../../../../themes/lake-posted/theme.json": Js,
	"../../../../themes/lowpoly/theme.json": Ys,
	"../../../../themes/macheta/theme.json": Xs,
	"../../../../themes/macheta-cerneala/theme.json": Zs,
	"../../../../themes/manga-iarna-posted/theme.json": Qs,
	"../../../../themes/manga-posted/theme.json": $s,
	"../../../../themes/manga-toamna-posted/theme.json": ec,
	"../../../../themes/manga-vara-posted/theme.json": tc,
	"../../../../themes/noapte/theme.json": nc,
	"../../../../themes/null-zi/theme.json": rc,
	"../../../../themes/oras-noaptea/theme.json": ic,
	"../../../../themes/particule-noapte/theme.json": ac,
	"../../../../themes/pastel/theme.json": oc,
	"../../../../themes/pen-paper/theme.json": sc,
	"../../../../themes/pen-paper-posted/theme.json": cc,
	"../../../../themes/realism-detail/theme.json": lc,
	"../../../../themes/realism-detail-noapte/theme.json": uc,
	"../../../../themes/realism-facades/theme.json": dc,
	"../../../../themes/realism-facades-noapte/theme.json": fc,
	"../../../../themes/realism-future/theme.json": pc,
	"../../../../themes/realism-max/theme.json": mc,
	"../../../../themes/realism-max-cluj/theme.json": hc,
	"../../../../themes/realism-max-cluj-alb/theme.json": gc,
	"../../../../themes/realism-max-noapte/theme.json": _c,
	"../../../../themes/realism-simplified/theme.json": vc,
	"../../../../themes/realism-street-bright/theme.json": yc,
	"../../../../themes/realism-street-quiet/theme.json": bc,
	"../../../../themes/realism-today/theme.json": xc,
	"../../../../themes/realism-today-noapte/theme.json": Sc,
	"../../../../themes/realism-walk-posted/theme.json": Cc,
	"../../../../themes/teren-cald/theme.json": wc,
	"../../../../themes/teren-cald-posted/theme.json": Tc,
	"../../../../themes/teren-cald-vedere-posted/theme.json": Ec,
	"../../../../themes/teren-trasee/theme.json": Dc,
	"../../../../themes/teren-turistic/theme.json": Oc,
	"../../../../themes/tron/theme.json": kc,
	"../../../../themes/wireframe/theme.json": Ac,
	"../../../../themes/zi-copaci/theme.json": jc
}), Pd = /* #__PURE__ */ Object.assign({
	"../../../../themes/cerneala/presets/linii-de-apa.json": Mc,
	"../../../../themes/civic/presets/aer-de-oras.json": Nc,
	"../../../../themes/civic/presets/aerian.json": Pc,
	"../../../../themes/civic/presets/afis-anunt.json": Fc,
	"../../../../themes/civic/presets/afis-pop.json": Ic,
	"../../../../themes/civic/presets/albastru-petrol.json": Lc,
	"../../../../themes/civic/presets/alpin-miniatura.json": Rc,
	"../../../../themes/civic/presets/amiaza-senina.json": zc,
	"../../../../themes/civic/presets/apa-mica.json": Bc,
	"../../../../themes/civic/presets/arborii-in-fata.json": Vc,
	"../../../../themes/civic/presets/atlas-scolar.json": Hc,
	"../../../../themes/civic/presets/civic-warm.json": Uc,
	"../../../../themes/civic/presets/dealuri-de-vara.json": Wc,
	"../../../../themes/civic/presets/harta-peste-date.json": Gc,
	"../../../../themes/civic/presets/hipsometric.json": Kc,
	"../../../../themes/civic/presets/imhof.json": qc,
	"../../../../themes/civic/presets/light-3d.json": Jc,
	"../../../../themes/civic/presets/machete-contur.json": Yc,
	"../../../../themes/civic/presets/monumente.json": Xc,
	"../../../../themes/civic/presets/otel.json": Zc,
	"../../../../themes/civic/presets/pastel.json": Qc,
	"../../../../themes/civic/presets/poduri.json": $c,
	"../../../../themes/civic/presets/raza-de-atentie.json": el,
	"../../../../themes/civic/presets/reflexie-apa.json": tl,
	"../../../../themes/civic/presets/relief-oblic.json": nl,
	"../../../../themes/civic/presets/steaguri.json": rl,
	"../../../../themes/civic/presets/strada.json": il,
	"../../../../themes/civic/presets/straturi.json": al,
	"../../../../themes/civic/presets/test-mediu.json": ol,
	"../../../../themes/civic/presets/titlu-in-scena.json": sl,
	"../../../../themes/civic/presets/vertical-split.json": cl,
	"../../../../themes/civic/presets/vigneta-live.json": ll,
	"../../../../themes/civic/presets/vintage.json": ul,
	"../../../../themes/civic/presets/zi-innorata.json": dl,
	"../../../../themes/civic-posted/presets/aer-de-oras.json": fl,
	"../../../../themes/civic-posted/presets/aerian.json": pl,
	"../../../../themes/civic-posted/presets/afis-anunt.json": ml,
	"../../../../themes/civic-posted/presets/afis-pop.json": hl,
	"../../../../themes/civic-posted/presets/albastru-petrol.json": gl,
	"../../../../themes/civic-posted/presets/alpin-miniatura.json": _l,
	"../../../../themes/civic-posted/presets/amiaza-senina.json": vl,
	"../../../../themes/civic-posted/presets/apa-mica.json": yl,
	"../../../../themes/civic-posted/presets/arborii-in-fata.json": bl,
	"../../../../themes/civic-posted/presets/atlas-scolar.json": xl,
	"../../../../themes/civic-posted/presets/civic-warm.json": Sl,
	"../../../../themes/civic-posted/presets/dealuri-de-vara.json": Cl,
	"../../../../themes/civic-posted/presets/harta-peste-date.json": wl,
	"../../../../themes/civic-posted/presets/hipsometric.json": Tl,
	"../../../../themes/civic-posted/presets/imhof.json": El,
	"../../../../themes/civic-posted/presets/light-3d.json": Dl,
	"../../../../themes/civic-posted/presets/machete-contur.json": Ol,
	"../../../../themes/civic-posted/presets/monumente.json": kl,
	"../../../../themes/civic-posted/presets/otel.json": Al,
	"../../../../themes/civic-posted/presets/pastel.json": jl,
	"../../../../themes/civic-posted/presets/poduri.json": Ml,
	"../../../../themes/civic-posted/presets/raza-de-atentie.json": Nl,
	"../../../../themes/civic-posted/presets/reflexie-apa.json": Pl,
	"../../../../themes/civic-posted/presets/relief-oblic.json": Fl,
	"../../../../themes/civic-posted/presets/steaguri.json": Il,
	"../../../../themes/civic-posted/presets/strada.json": Ll,
	"../../../../themes/civic-posted/presets/straturi.json": Rl,
	"../../../../themes/civic-posted/presets/test-mediu.json": zl,
	"../../../../themes/civic-posted/presets/titlu-in-scena.json": Bl,
	"../../../../themes/civic-posted/presets/vertical-split.json": Vl,
	"../../../../themes/civic-posted/presets/vigneta-live.json": Hl,
	"../../../../themes/civic-posted/presets/vintage.json": Ul,
	"../../../../themes/civic-posted/presets/zi-innorata.json": Wl,
	"../../../../themes/editorial/presets/drumul-soarelui.json": Gl,
	"../../../../themes/editorial/presets/hartie-desenata.json": Kl,
	"../../../../themes/editorial/presets/hartie-rupta.json": ql,
	"../../../../themes/editorial/presets/lavanda.json": Jl,
	"../../../../themes/editorial/presets/linii-de-apa.json": Yl,
	"../../../../themes/editorial/presets/poster-noapte.json": Xl,
	"../../../../themes/editorial/presets/serif.json": Zl,
	"../../../../themes/editorial/presets/somon.json": Ql,
	"../../../../themes/jucarie/presets/apa-pixel.json": $l,
	"../../../../themes/jucarie/presets/toy-brick-balloons.json": eu,
	"../../../../themes/jucarie/presets/toy-brick.json": tu,
	"../../../../themes/macheta/presets/cadru-de-grila.json": nu,
	"../../../../themes/macheta/presets/ceata-de-vale.json": ru,
	"../../../../themes/macheta/presets/gravura.json": iu,
	"../../../../themes/macheta/presets/insula-aer.json": au,
	"../../../../themes/macheta/presets/insula-plutitoare.json": ou,
	"../../../../themes/macheta/presets/inversata.json": su,
	"../../../../themes/macheta/presets/kumiko.json": cu,
	"../../../../themes/macheta/presets/macheta-hipsometrica.json": lu,
	"../../../../themes/macheta/presets/macheta-lemn.json": uu,
	"../../../../themes/macheta/presets/padure.json": du,
	"../../../../themes/macheta/presets/previs.json": fu,
	"../../../../themes/macheta/presets/rau-crem.json": pu,
	"../../../../themes/macheta/presets/rau-verde.json": mu,
	"../../../../themes/macheta/presets/rayshader.json": hu,
	"../../../../themes/macheta/presets/stalpi-pastel.json": gu,
	"../../../../themes/macheta/presets/studio-iarba-mata.json": _u,
	"../../../../themes/macheta/presets/studio-lansare.json": vu,
	"../../../../themes/macheta/presets/studio.json": yu,
	"../../../../themes/macheta/presets/umbre-pixel.json": bu,
	"../../../../themes/macheta/presets/vitrina-calda.json": xu,
	"../../../../themes/macheta/presets/vitrina-culoare.json": Su,
	"../../../../themes/macheta/presets/vitrina.json": Cu,
	"../../../../themes/noapte/presets/cer-cu-nume.json": wu,
	"../../../../themes/noapte/presets/dark-deco.json": Tu,
	"../../../../themes/noapte/presets/dimineata.json": Eu,
	"../../../../themes/noapte/presets/felinarele.json": Du,
	"../../../../themes/noapte/presets/glob-spike.json": Ou,
	"../../../../themes/noapte/presets/glob-teal.json": ku,
	"../../../../themes/noapte/presets/harta-cereasca.json": Au,
	"../../../../themes/noapte/presets/hud-tactic.json": ju,
	"../../../../themes/noapte/presets/linie-luminoasa.json": Mu,
	"../../../../themes/noapte/presets/monumente.json": Nu,
	"../../../../themes/noapte/presets/navigatie.json": Pu,
	"../../../../themes/noapte/presets/neon-night.json": Fu,
	"../../../../themes/noapte/presets/neon.json": Iu,
	"../../../../themes/noapte/presets/night-stadium.json": Lu,
	"../../../../themes/noapte/presets/noapte-sodiu.json": Ru,
	"../../../../themes/noapte/presets/nyc-apus.json": zu,
	"../../../../themes/noapte/presets/oglinda-mal.json": Bu,
	"../../../../themes/noapte/presets/ora-albastra.json": Vu,
	"../../../../themes/noapte/presets/ora-de-aur-manhattan.json": Hu,
	"../../../../themes/noapte/presets/oras-doar-din-lumini.json": Uu,
	"../../../../themes/noapte/presets/ortofoto-estompat.json": Wu,
	"../../../../themes/noapte/presets/plansa-de-noapte.json": Gu,
	"../../../../themes/noapte/presets/pulsuri.json": Ku,
	"../../../../themes/noapte/presets/relief-cromatic.json": qu,
	"../../../../themes/noapte/presets/relief-linii.json": Ju,
	"../../../../themes/noapte/presets/rugina.json": Yu,
	"../../../../themes/noapte/presets/seara-cu-ceata.json": Xu,
	"../../../../themes/noapte/presets/seara-manhattan.json": Zu,
	"../../../../themes/noapte/presets/seara-sepia-ocru.json": Qu,
	"../../../../themes/noapte/presets/seara-sepia.json": $u,
	"../../../../themes/noapte/presets/vremea-reala.json": ed,
	"../../../../themes/pen-paper/presets/margine-hartie.json": td,
	"../../../../themes/pen-paper-posted/presets/margine-hartie.json": nd,
	"../../../../themes/realism-facades/presets/golden.json": rd,
	"../../../../themes/realism-future/presets/golden.json": id,
	"../../../../themes/realism-max/presets/after-rain.json": ad,
	"../../../../themes/realism-max/presets/golden.json": od,
	"../../../../themes/realism-today/presets/golden.json": sd
}), Fd = !1, Id = {}, Ld = (e) => pd(Oe(i(Be(vd(e)))), Fd), Rd = Object.fromEntries(Object.values([
	cd,
	ld,
	ud,
	dd,
	fd
]).map((e) => [e.id, e])), zd = Object.fromEntries(Object.entries({
	.../* #__PURE__ */ Object.assign({
		"../../../../stories/11-sunet-cluj.json": cd,
		"../../../../stories/14-borges-cluj.json": ld,
		"../../../../stories/15-sectiune-cluj.json": ud,
		"../../../../stories/26-ape-cluj.json": dd,
		"../../../../stories/27-copaci-lipsa-cluj.json": fd
	}),
	...Id
}).map(([e, t]) => [e, Ld(t)]));
export { wn as $, hr as A, Kn as B, Er as C, xr as D, Sr as E, ir as F, Fn as G, Vn as H, tr as I, Mn as J, Pn as K, Yn as L, dr as M, lr as N, _r as O, sr as P, En as Q, Jn as R, kr as S, Cr as T, Bn as U, Gn as V, In as W, On as X, jn as Y, Dn as Z, Wr as _, nt as _t, Fi as a, tn as at, Mr as b, qe as bt, wi as c, Rt as ct, vi as d, St as dt, mn as et, pi as f, ft, Xr as g, rt as gt, ri as h, st as ht, Li as i, rn as it, pr as j, gr as k, xi as l, Lt as lt, oi as m, lt as mt, Ld as n, ln as nt, Ai as o, Qt as ot, ui as p, dt as pt, Nn as q, zd as r, on as rt, Oi as s, Kt as st, Dd as t, fn as tt, bi as u, Ft as ut, Ur as v, et as vt, Tr as w, Ar as x, Lr as y, Ze as yt, qn as z };
