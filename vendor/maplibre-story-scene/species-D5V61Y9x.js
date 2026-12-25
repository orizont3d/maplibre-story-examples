import { C as e, T as t, a as n, f as r, i, p as a } from "./hex-trees-DxAgN3_N.js";
var o = {
	birds: {
		ro: "Pasari",
		en: "Birds",
		color: "#0072b2"
	},
	insects: {
		ro: "Insecte",
		en: "Insects",
		color: "#e69f00"
	},
	plants: {
		ro: "Plante",
		en: "Plants",
		color: "#009e73"
	},
	fungi: {
		ro: "Ciuperci",
		en: "Fungi",
		color: "#cc79a7"
	},
	vertebrates: {
		ro: "Mamifere, amfibieni, reptile",
		en: "Mammals, amphibians, reptiles",
		color: "#d55e00"
	},
	other: {
		ro: "Alte vietuitoare (paianjeni, melci...)",
		en: "Other life (spiders, snails...)",
		color: "#56b4e9"
	},
	mixed: {
		ro: "Amestec, niciun grup peste media orasului",
		en: "Mixed, no group above the city mean",
		color: "#b9b9b9"
	},
	few: {
		ro: "Prea putine observatii (sub 10)",
		en: "Too few observations (under 10)",
		color: "#5b5f63"
	}
}, s = (e, t) => o[String(e)]?.[t] ?? String(e ?? ""), c = [
	[t[0], e[0]],
	[t[1], e[1]],
	[t[2], e[2]],
	[t[3], e[3]]
];
function l(e) {
	let t = e.source === "species-hex", l = [
		"match",
		["get", "group"],
		...Object.entries(o).flatMap(([e, t]) => [e, t.color]),
		"#b9b9b9"
	], u = [
		"interpolate",
		["linear"],
		[
			"coalesce",
			["get", "species"],
			0
		],
		...c.flat()
	], d = e.ramp ? u : l, f = [
		"case",
		[
			"==",
			["get", "group"],
			"few"
		],
		o.few.color,
		[
			"interpolate",
			["linear"],
			[
				"/",
				[
					"coalesce",
					["get", "alien_n"],
					0
				],
				[
					"max",
					1,
					[
						"coalesce",
						["get", "n"],
						1
					]
				]
			],
			0,
			"#e4e1da",
			.1,
			"#f0b07a",
			.33,
			"#d55e00"
		]
	];
	return {
		id: e.id,
		engine: e.engine,
		group: "viata",
		profiles: e.profiles,
		title: e.title ?? {
			ro: "Cine mai traieste in oras",
			en: "Who else lives in the city"
		},
		question: {
			ro: "Ce vietuitoare au observat oamenii, si unde?",
			en: "What living things have people observed, and where?"
		},
		appliesTo: ["oras"],
		requires: [e.source],
		optional: t ? ["species-ebird"] : [],
		credits: () => e.credits,
		certainty: "likely",
		variants: [{
			id: "grupuri",
			label: {
				ro: "Grupurile",
				en: "The groups"
			}
		}, {
			id: "aduse",
			label: {
				ro: "Specii aduse de om",
				en: "Species brought by people"
			}
		}],
		notice: {
			ro: `Observatiile arata unde s-a uitat cineva, nu unde traiesc speciile: parcurile si traseele populare au multe, cartierele fara observatori putine. Hexagoanele cu sub 10 observatii sunt gri ("prea putine"), nu zero. ${t ? "eBird numara pasarile in cateva puncte fixe (inelele albe). " : ""}${e.note.ro}`,
			en: `Observations show where someone looked, not where the species live: popular parks and trails have many, neighborhoods without observers few. Hexagons with under 10 observations are gray ("too few"), not zero. ${t ? "eBird counts birds at a few fixed points (the white rings). " : ""}${e.note.en}`
		},
		limits: {
			ro: "Observatii umane 2015-2026 din GBIF (iNaturalist research grade, eBird, Observation.org si altele), incertitudine sub 1 km; fara identificarile automate Pl@ntNet. Coordonatele speciilor sensibile, ascunse de observatori, nu intra. \"Adusa de om\" = specia apare in seturile romanesti de specii alogene publicate in GBIF.",
			en: "Human observations 2015-2026 in GBIF (iNaturalist research grade, eBird, Observation.org and others), uncertainty under 1 km; no Pl@ntNet automatic identifications. Sensitive species whose coordinates observers hid are left out. \"Brought by people\" = the species appears in the Romanian alien-species datasets published in GBIF."
		},
		layers: (o, s) => [{
			id: e.id,
			type: "fill-extrusion",
			source: e.source,
			paint: n(o.fx).enabled ? i(n(o.fx).hexColor) : {
				"fill-extrusion-color": s === "aduse" ? f : d,
				"fill-extrusion-base": r,
				"fill-extrusion-height": [
					"case",
					[
						"==",
						["get", "group"],
						"few"
					],
					r + a,
					[
						"+",
						r,
						[
							"max",
							a,
							[
								"*",
								6,
								[
									"coalesce",
									["get", "species"],
									0
								]
							]
						]
					]
				],
				"fill-extrusion-opacity": 1,
				"fill-extrusion-vertical-gradient": !1
			}
		}, ...t ? [{
			id: `${e.id}-ebird`,
			type: "circle",
			source: "species-ebird",
			paint: {
				"circle-radius": [
					"interpolate",
					["linear"],
					["zoom"],
					11,
					3,
					15,
					7
				],
				"circle-color": "rgba(0,0,0,0)",
				"circle-stroke-color": o.mode === "dark" ? "#ffffff" : o.ui?.["text-primary"] ?? o.palette.ink,
				"circle-stroke-width": 1.5
			}
		}] : []],
		legend: (n, r) => e.ramp ? [...c.map(([e, t], n) => ({
			label: {
				ro: n === 0 ? `pana la ${e} specii` : n === c.length - 1 ? `${e} sau mai multe specii` : `in jur de ${e} specii`,
				en: n === 0 ? `up to ${e} species` : n === c.length - 1 ? `${e} species or more` : `around ${e} species`
			},
			color: t,
			kind: "fill"
		}))] : r === "aduse" ? [
			{
				label: {
					ro: "nicio observatie din specii aduse de om",
					en: "no observation of species brought by people"
				},
				color: "#e4e1da",
				kind: "fill"
			},
			{
				label: {
					ro: "10% din observatii",
					en: "10% of the observations"
				},
				color: "#f0b07a",
				kind: "fill"
			},
			{
				label: {
					ro: "o treime sau mai mult",
					en: "a third or more"
				},
				color: "#d55e00",
				kind: "fill"
			},
			{
				label: {
					ro: o.few.ro,
					en: o.few.en
				},
				color: o.few.color,
				kind: "fill"
			}
		] : [
			...Object.values(o).map((e) => ({
				label: {
					ro: e.ro,
					en: e.en
				},
				color: e.color,
				kind: "fill"
			})),
			{
				label: {
					ro: "culoarea: grupul de cel putin 1,2 ori mai prezent decat in tot orasul (coeficient de localizare)",
					en: "color: the group at least 1.2 times as present as in the whole city (location quotient)"
				},
				color: "#b9b9b9",
				kind: "fill"
			},
			{
				label: {
					ro: "inaltimea: speciile distincte, 1 = 6 m",
					en: "height: distinct species, 1 = 6 m"
				},
				color: "#b9b9b9",
				kind: "fill"
			},
			...t ? [{
				label: {
					ro: "inel alb: loc unde eBird numara pasari",
					en: "white ring: a place where eBird counts birds"
				},
				color: "#ffffff",
				kind: "point"
			}] : []
		],
		rows: (t) => {
			let n = /* @__PURE__ */ new Map();
			for (let r of t) {
				if (r.layer.id !== `od:${e.id}`) continue;
				let t = r.properties;
				n.has(String(t.id)) || n.set(String(t.id), {
					id: String(t.id),
					n: t.n ?? null,
					species: t.species ?? null,
					observers: t.observers ?? null,
					group: t.group ?? null,
					top: t.top ?? null,
					alien_n: t.alien_n ?? null,
					years: t.years ?? null
				});
			}
			return [...n.values()];
		},
		listView: (e, t) => ({
			caption: {
				ro: "Hexagoanele din zona vizibila (~0,74 km2)",
				en: "The hexagons in view (~0.74 km2)"
			},
			columns: [
				{
					key: "groupLabel",
					label: {
						ro: "Grupul peste media orasului",
						en: "Group above the city mean"
					}
				},
				{
					key: "species",
					label: {
						ro: "Specii distincte",
						en: "Distinct species"
					},
					format: "number"
				},
				{
					key: "n",
					label: {
						ro: "Observatii",
						en: "Observations"
					},
					format: "number"
				},
				{
					key: "observers",
					label: {
						ro: "Observatori",
						en: "Observers"
					},
					format: "number"
				},
				{
					key: "alien_n",
					label: {
						ro: "Din specii aduse de om",
						en: "Of species brought by people"
					},
					format: "number"
				},
				{
					key: "top",
					label: {
						ro: "Cele mai observate 5",
						en: "Five most observed"
					}
				},
				{
					key: "years",
					label: {
						ro: "Ani",
						en: "Years"
					}
				}
			],
			rows: e.map((e) => ({
				...e,
				groupLabel: s(e.group, t)
			})).sort((e, t) => Number(t.species ?? -1) - Number(e.species ?? -1))
		}),
		stats: (e) => {
			let t = e.filter((e) => e.species !== null), n = e.reduce((e, t) => e + Number(t.n ?? 0), 0), r = t.reduce((e, t) => e + Number(t.alien_n ?? 0), 0);
			return [
				{
					label: {
						ro: "Hexagoane cu destule observatii",
						en: "Hexagons with enough observations"
					},
					value: t.length
				},
				{
					label: {
						ro: "Observatii in zona vizibila",
						en: "Observations in view"
					},
					value: n
				},
				{
					label: {
						ro: "Cele mai multe specii intr-un hexagon",
						en: "Most species in one hexagon"
					},
					value: t.length ? Math.max(...t.map((e) => Number(e.species))) : null
				},
				{
					label: {
						ro: "Observatii de specii aduse de om",
						en: "Observations of species brought by people"
					},
					value: n ? Math.round(100 * r / n) : null,
					unit: "%"
				}
			];
		},
		distribution: (e, t, n) => Object.keys(o).map((t) => ({
			label: o[t][n],
			value: e.filter((e) => e.group === t).length,
			color: o[t].color
		})).filter((e) => e.value > 0),
		story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[1].value} de observatii in zona vizibila, pana la ${e[2].value ?? "-"} de specii intr-un hexagon; ${e[3].value ?? "-"}% sunt specii aduse de om. Unde s-a uitat cineva, nu tot ce traieste aici.` : `${t.name.en}: ${e[1].value} observations in view, up to ${e[2].value ?? "-"} species in one hexagon; ${e[3].value ?? "-"}% are species brought by people. Where someone looked, not all that lives here.`
	};
}
export { l as n, c as t };
