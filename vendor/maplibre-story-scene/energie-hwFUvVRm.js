var e = {
	light: "#b07a00",
	dark: "#ffd166"
}, t = {
	light: "#d9480f",
	dark: "#dcb562"
}, n = .25, r = [
	"plant",
	"substation",
	"line",
	"cable",
	"minor_line",
	"transformer",
	"generator"
], i = (e) => {
	let t = r.indexOf(String(e.lineKind ?? e.kind));
	return t < 0 ? r.length : t;
};
function a(n, r) {
	return r ? [
		{
			label: {
				ro: "linii electrice",
				en: "power lines"
			},
			color: e[n.mode]
		},
		{
			label: {
				ro: "statii, centrale, generatoare",
				en: "substations, plants, generators"
			},
			color: e[n.mode]
		},
		{
			label: {
				ro: "acoperis cu potential solar; generatoare solare",
				en: "roof with solar potential; solar generators"
			},
			color: t[n.mode]
		}
	] : [
		{
			label: {
				ro: "linii electrice (grosimea = tipul: linie, cablu, linie minora)",
				en: "power lines (width = kind: line, cable, minor line)"
			},
			color: e[n.mode]
		},
		{
			label: {
				ro: "statii, centrale, transformatoare",
				en: "substations, plants, transformers"
			},
			color: e[n.mode]
		},
		{
			label: {
				ro: "acoperis cu potential solar; generatoare solare",
				en: "roof with solar potential; solar generators"
			},
			color: t[n.mode]
		}
	];
}
var o = {
	id: "energie",
	engine: "p3-scenario",
	title: {
		ro: "Energia",
		en: "Energy"
	},
	question: {
		ro: "Pe unde vine curentul, și cât ar putea face orașul singur?",
		en: "Where does the power come from, and how much could the city make itself?"
	},
	appliesTo: [
		"oras",
		"comuna",
		"zona"
	],
	requires: ["power", "buildings"],
	subunit: {
		metric: "power_nodes",
		label: {
			ro: "noduri de retea pe km² (numarul)",
			en: "grid nodes per km² (the count)"
		},
		perKm2: !0,
		noun: {
			ro: "noduri",
			en: "nodes"
		}
	},
	credits: (e) => e.credits["power-sources"] ? ["power-sources"] : [e.sources.power?.credit ?? "osm", "pvgis"],
	layers: (r) => [
		{
			id: "energie-acoperisuri",
			type: "fill-extrusion",
			source: "buildings",
			"source-layer": "buildings",
			minzoom: 12,
			filter: [
				"any",
				[
					"==",
					["get", "roof"],
					"flat"
				],
				[
					">=",
					[
						"coalesce",
						["get", "fp_ha"],
						0
					],
					.05
				]
			],
			paint: {
				"fill-extrusion-base": [
					"coalesce",
					["get", "h"],
					9
				],
				"fill-extrusion-height": [
					"+",
					[
						"coalesce",
						["get", "h"],
						9
					],
					n
				],
				"fill-extrusion-color": t[r.mode],
				"fill-extrusion-opacity": 1,
				"fill-extrusion-vertical-gradient": !1
			}
		},
		{
			id: "energie-halo",
			type: "line",
			source: "power",
			"source-layer": "lines",
			paint: {
				"line-color": e[r.mode],
				"line-width": [
					"match",
					["get", "kind"],
					"line",
					10,
					"cable",
					7,
					4
				],
				"line-blur": 6,
				"line-opacity": r.mode === "dark" ? .6 : .3
			}
		},
		{
			id: "energie",
			type: "line",
			source: "power",
			"source-layer": "lines",
			paint: {
				"line-color": e[r.mode],
				"line-width": [
					"match",
					["get", "kind"],
					"line",
					2,
					"cable",
					1.4,
					.8
				],
				"line-opacity": .95
			}
		},
		{
			id: "energie-noduri",
			type: "circle",
			source: "power",
			"source-layer": "nodes",
			paint: {
				"circle-color": [
					"case",
					[
						"==",
						["get", "source"],
						"solar"
					],
					t[r.mode],
					e[r.mode]
				],
				"circle-radius": [
					"match",
					["get", "kind"],
					"plant",
					7,
					"substation",
					5,
					3
				],
				"circle-stroke-color": r.palette.bg,
				"circle-stroke-width": 1
			}
		}
	],
	legend: (e) => a(e, !0),
	rows: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = n.properties, r = n.layer.id === "od:energie" ? "line" : n.layer.id === "od:energie-noduri" ? String(e.kind) : n.layer.id === "od:energie-acoperisuri" ? "roof" : null;
			if (!r) continue;
			let i = n.geometry?.type === "Point" ? n.geometry.coordinates : null, a = e.id == null ? r === "line" ? "line:unnumbered" : i ? `${r}@${i[0].toFixed(5)},${i[1].toFixed(5)}` : null : String(e.id);
			a === null || t.has(a) || t.set(a, {
				id: a,
				kind: r,
				name: e.name ?? null,
				lineKind: r === "line" ? String(e.kind ?? "line") : null,
				source: e.source ?? null,
				ha: Number(e.fp_ha ?? 0),
				...a === "line:unnumbered" ? { unnumbered: 1 } : {}
			});
		}
		return [...t.values()];
	},
	listView: (e, t) => ({
		caption: {
			ro: "Reteaua electrica din zona vizibila",
			en: "The power network in view"
		},
		columns: [{
			key: "label",
			label: {
				ro: "Element",
				en: "Element"
			}
		}, {
			key: "kindLabel",
			label: {
				ro: "Tip",
				en: "Kind"
			}
		}],
		rows: e.filter((e) => e.kind !== "roof" && !e.unnumbered).sort((e, t) => i(e) - i(t)).slice(0, 40).map((e) => ({
			...e,
			label: e.name ?? (t === "ro" ? "fara nume" : "unnamed"),
			kindLabel: {
				line: {
					ro: "linie",
					en: "line"
				},
				cable: {
					ro: "cablu",
					en: "cable"
				},
				minor_line: {
					ro: "linie minora",
					en: "minor line"
				},
				substation: {
					ro: "statie",
					en: "substation"
				},
				plant: {
					ro: "centrala",
					en: "plant"
				},
				generator: {
					ro: "generator",
					en: "generator"
				},
				transformer: {
					ro: "transformator",
					en: "transformer"
				}
			}[String(e.lineKind ?? e.kind)]?.[t] ?? String(e.lineKind ?? e.kind)
		}))
	}),
	stats: (e) => [
		{
			label: {
				ro: "Linii electrice in zona",
				en: "Power lines in view"
			},
			value: e.some((e) => e.unnumbered) && !e.some((e) => e.kind === "line" && !e.unnumbered) ? null : e.filter((e) => e.kind === "line" && !e.unnumbered).length
		},
		{
			label: {
				ro: "Statii si centrale",
				en: "Substations and plants"
			},
			value: e.filter((e) => e.kind === "substation" || e.kind === "plant").length
		},
		{
			label: {
				ro: "Acoperisuri cu potential solar",
				en: "Roofs with solar potential"
			},
			value: Math.round(e.filter((e) => e.kind === "roof").reduce((e, t) => e + Number(t.ha), 0)),
			unit: "ha"
		}
	],
	story: (e, t, n) => n === "ro" ? `${t.name.ro}: ${e[0].value === null ? "" : `${e[0].value} linii si `}${e[1].value} statii in zona vizibila; ${e[2].value} ha de acoperisuri cu potential solar.` : `${t.name.en}: ${e[0].value === null ? "" : `${e[0].value} lines and `}${e[1].value} substations in view; ${e[2].value} ha of roofs with solar potential.`
};
export { o as n, t };
