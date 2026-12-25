import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = /* @__PURE__ */ e({
	COMMUNITIES: () => n,
	END_LONGER_FROM: () => 3,
	END_LONGEST_FROM: () => 4,
	communitiesOf: () => r,
	endHoldOf: () => o,
	endSeconds: () => a,
	lines: () => i
}), n = [
	{
		id: "osm",
		ro: "OpenStreetMap",
		en: "OpenStreetMap",
		match: /openstreetmap|\bosm\b|openfreemap/i
	},
	{
		id: "overture",
		ro: "Overture",
		en: "Overture",
		match: /overture/i
	},
	{
		id: "copernicus",
		ro: "Copernicus",
		en: "Copernicus",
		match: /copernicus|glo-30|\bcams\b|era5|worldcover/i
	},
	{
		id: "jrc",
		ro: "JRC / GHSL",
		en: "JRC / GHSL",
		match: /\bjrc\b|ghsl|ghs-/i
	},
	{
		id: "gbif",
		ro: "GBIF",
		en: "GBIF",
		match: /gbif/i
	},
	{
		id: "nasa",
		ro: "NASA",
		en: "NASA",
		match: /nasa|black marble|landsat|firms/i
	},
	{
		id: "nyc",
		ro: "NYC Open Data",
		en: "NYC Open Data",
		match: /nyc open data|nyc parks|nyc 311|city of new york|nyc building/i
	},
	{
		id: "mta",
		ro: "MTA",
		en: "MTA",
		match: /\bmta\b/i
	},
	{
		id: "primaria",
		ro: "Primăria Cluj-Napoca",
		en: "Cluj-Napoca City Hall",
		match: /primari|city hall|cluj-napoca noise action plan/i
	},
	{
		id: "geospatial",
		ro: "geo-spatial.org",
		en: "geo-spatial.org",
		match: /geo-spatial\.org/i
	},
	{
		id: "celestrak",
		ro: "CelesTrak",
		en: "CelesTrak",
		match: /celestrak/i
	},
	{
		id: "naturalearth",
		ro: "Natural Earth",
		en: "Natural Earth",
		match: /natural earth/i
	}
];
function r(e) {
	return n.filter((t) => e.some((e) => t.match.test(e))).map((e) => e.id);
}
function i(e) {
	return n.map((t) => ({
		id: t.id,
		days: [...e.entries()].filter(([, e]) => e.includes(t.id)).map(([e]) => e).sort((e, t) => e - t)
	})).filter((e) => e.days.length > 1);
}
var a = (e, t) => e === 30 ? 9 : e >= 4 ? t + 2 : e >= 3 ? t + 1 : t, o = (e, t) => e.clip?.endHold ?? a(e.day, t);
export { i as a, o as i, r as n, t as r, n as t };
