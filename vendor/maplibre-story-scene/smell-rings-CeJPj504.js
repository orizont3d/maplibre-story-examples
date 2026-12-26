import { t as e } from "./data-12-ixFeH.js";
import { o as t } from "./hud-C7ftgwuz.js";
import { w as n } from "./style-layers-DNDs6EFU.js";
import { t as r } from "./geojson-source-BVG4tb2V.js";
import { t as i } from "./latest-request-B3WM7w0R.js";
var a = {
	flowers: "#CC79A7",
	bread: "#E69F00",
	malt: "#0072B2",
	waste: "#D55E00"
}, o = {
	flowers: 25,
	bread: 45,
	malt: 220,
	waste: 450
}, s = 110540, c = (e) => 111320 * Math.cos(e * Math.PI / 180);
function l(e, t) {
	let n = Math.max(0, Math.min(5, Math.round(e.intensity))), r = o[e.family], i = t ? Math.min(40, Math.max(0, t.kmh)) : 0, a = t ? (t.from + 180) % 360 * Math.PI / 180 : 0, l = Math.sin(a), u = Math.cos(a), d = [];
	for (let t = 1; t <= n; t++) {
		let a = r * t, o = 1 + i / 12, f = a * (o - 1) * .8, p = [];
		for (let t = 0; t <= 40; t++) {
			let n = t / 40 * 2 * Math.PI, r = Math.cos(n) * a * o, i = Math.sin(n) * a, d = l * (r + f) + u * i, m = u * (r + f) - l * i;
			p.push([e.lng + d / c(e.lat), e.lat + m / s]);
		}
		d.push({
			type: "Feature",
			properties: {
				family: e.family,
				k: t,
				n,
				how: e.how
			},
			geometry: {
				type: "Polygon",
				coordinates: [p]
			}
		});
	}
	return d;
}
function u(e, t, n, r) {
	let i = [];
	for (let o of e) o.intensity <= 0 || !(o.family in a) || (!o.months || o.months.includes(n)) && (r !== "commercial" || o.tier !== "B") && (r !== "public" || o.profile !== "commercial") && i.push(...l(o, t));
	return {
		type: "FeatureCollection",
		features: i
	};
}
var d = "fx:smell-rings", f = /* @__PURE__ */ new Map();
function p(t) {
	let n = t.sources.smells?.url;
	return n ? (f.has(n) || f.set(n, fetch(e(n)).then((e) => e.ok ? e.json() : null).then((e) => (e?.features ?? []).filter((e) => e.geometry.type === "Point").map((e) => {
		let t = e.properties, [n, r] = e.geometry.coordinates;
		return {
			lng: n,
			lat: r,
			family: t.family,
			intensity: Number(t.intensity),
			how: String(t.how),
			months: t.months,
			tier: t.tier,
			profile: t.profile
		};
	})).catch(() => [])), f.get(n)) : Promise.resolve([]);
}
var m = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new WeakMap(), g = (e) => e.family === "flowers" && e.how === "observed";
async function _(e, o, s, c, l, f) {
	let _ = i(e, "smell-rings");
	if (f !== void 0 && m.set(e, f), !c) {
		h.delete(e);
		for (let t of [`${d}-line`, `${d}-fill`]) e.getLayer(t) && e.removeLayer(t);
		e.getSource(d) && e.removeSource(d);
		return;
	}
	let v = await p(o);
	if (!_() || !e.getStyle()) return;
	let y = m.get(e) ? v.filter(g) : v, b = l ? Number(l.slice(5, 7)) : (/* @__PURE__ */ new Date()).getMonth() + 1, x = `${o.id}|${b}`;
	if (m.get(e) && h.get(e) === x && e.getSource(d) && e.getLayer(`${d}-fill`)) return;
	h.set(e, m.get(e) ? x : ""), r(e, d, u(y, n(o, l), b, t));
	let S = [
		"match",
		["get", "family"],
		...Object.entries(a).flat(),
		"#8a8f98"
	], C = s.mode === "dark", w = e.getLayer("od:miros") ? "od:miros" : e.getLayer("od:miros-flori") ? "od:miros-flori" : void 0;
	e.getLayer(`${d}-fill`) || (e.addLayer({
		id: `${d}-fill`,
		type: "fill",
		source: d,
		paint: {
			"fill-color": S,
			"fill-opacity": [
				"*",
				C ? .07 : .05,
				[
					"-",
					[
						"+",
						["get", "n"],
						1
					],
					["get", "k"]
				]
			]
		}
	}, w), e.addLayer({
		id: `${d}-line`,
		type: "line",
		source: d,
		paint: {
			"line-color": S,
			"line-width": C ? 1.6 : 1.2,
			"line-opacity": C ? .9 : .75,
			"line-blur": C ? 1.2 : 0,
			"line-dasharray": [
				"case",
				[
					"==",
					["get", "how"],
					"scenario"
				],
				["literal", [3, 2]],
				[
					"==",
					["get", "how"],
					"historic"
				],
				["literal", [1, 2]],
				[
					"==",
					["get", "how"],
					"illustrative"
				],
				["literal", [2, 2]],
				["literal", [1, 0]]
			]
		}
	}, w));
}
export { _ as setSmellRings };
