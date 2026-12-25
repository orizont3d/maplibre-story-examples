import { t as e } from "./data-B5gVUXGp.js";
import { t } from "./geojson-source-D2DSXDE1.js";
import { n, r, t as i } from "./schematic-morph-_cnDvvW6.js";
var a = /* @__PURE__ */ new Map();
async function o(o, s, c) {
	if (!c) {
		r(null);
		return;
	}
	let l = s.sources["transit-schematic"]?.url;
	if (!l) return;
	a.has(l) || a.set(l, fetch(e(l)).then((e) => e.ok ? e.json() : null).catch(() => null));
	let u = await a.get(l);
	if (!u) return;
	let d = (e) => {
		o.getSource("transit-schematic") && t(o, "transit-schematic", i(u, e));
	};
	r(d), d(n());
}
export { o as setSchematic };
