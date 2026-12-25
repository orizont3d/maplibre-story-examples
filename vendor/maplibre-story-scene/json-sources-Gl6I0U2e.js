import { t as e } from "./data-B5gVUXGp.js";
import { t } from "./get-data-Dt-MggOr.js";
import { n, t as r } from "./json-stores-mIdibZ2m.js";
function i(e, t) {
	if (!e.length) return;
	if (t && e.includes(t)) return t;
	if (!t) return e[0];
	let n = Date.parse(`${t}T00:00:00Z`);
	return [...e].sort((e, t) => Math.abs(Date.parse(`${e}T00:00:00Z`) - n) - Math.abs(Date.parse(`${t}T00:00:00Z`) - n))[0];
}
var a = 8e3, o = 3e3, s = 6371008.8;
function c(e, t, n, r) {
	let i = Math.PI / 180, a = t * i, o = r * i, c = Math.sin((o - a) / 2) ** 2 + Math.cos(a) * Math.cos(o) * Math.sin((n - e) * i / 2) ** 2;
	return 2 * s * Math.asin(Math.sqrt(c));
}
function l(e) {
	return e && e.length >= 2 ? [(e[0][0] + e[1][0]) / 2, (e[0][1] + e[1][1]) / 2] : void 0;
}
function u(e, t, n = a, r = o) {
	return e.some((e) => e[2] !== null && e[2] < r && c(t[0], t[1], e[0], e[1]) < n);
}
function d(e, t = !0, n) {
	let r = [];
	for (let i of e.tracks) (t || i.kind === "airline") && (i.pts.length < 2 || r.push({
		type: "Feature",
		properties: {
			id: i.id,
			day: i.day,
			kind: i.kind,
			flight: i.flight,
			category: i.category,
			alt_max: i.alt_max,
			ground: +!!i.ground,
			start: i.pts[0][4],
			end: i.pts[i.pts.length - 1][4],
			...n ? { low: +!!u(i.pts, n) } : {}
		},
		geometry: {
			type: "LineString",
			coordinates: i.pts.map((e) => [e[0], e[1]])
		}
	}));
	return {
		type: "FeatureCollection",
		features: r
	};
}
async function f(a, o, s, c, u, f = !0) {
	let p = o.sources[s];
	if (!p || p.kind !== "json" || !c.loader) return;
	let m = `${o.id}/${s}`;
	r.has(a) || r.set(a, /* @__PURE__ */ new Map());
	let h = r.get(a), g = h.get(m);
	if (g || (g = {
		index: null,
		days: /* @__PURE__ */ new Map()
	}, h.set(m, g)), !g.index && (g.index = await t(e(p.url), { background: !0 }), !g.index)) return;
	let _ = u?.slice(0, 10), v = i(g.index.days, _);
	if (!v || g.shown === v || g.loading === v) return;
	let y = g.days.get(v);
	if (!y) {
		g.loading = v;
		let n = p.url.replace(/\/[^/]*$/, "");
		if (y = await t(e(`${n}/${c.loader.kind}/${v}.json`), { background: !0 }) ?? void 0, g.loading = void 0, !y) return;
		g.days.set(v, y);
	}
	if (!a.getStyle()) return;
	g.shown = v;
	let b = d(y, f, l(o.airfield?.runway ?? g.index.airport?.runway)), x = a.getSource(m);
	x?.setData && x.setData(b), n.get(a)?.setTracks(y.tracks);
}
export { f as loadJsonSource };
