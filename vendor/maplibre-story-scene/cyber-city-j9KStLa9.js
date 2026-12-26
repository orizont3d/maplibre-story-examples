import { r as e } from "./fx-C6A3OkC5.js";
import { d as t } from "./atmosphere-D9yDpNKd.js";
import { m as n } from "./streets-8PL3bRzj.js";
var r = "three:cyber-city", i = "three:traffic-sumo", a = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakSet();
async function s(s, c, l, u, d) {
	let f = e(l).cyberCity, p = a.get(s), m = f.enabled && s.getStyle() ? n(s) : void 0;
	if (!f.enabled || !m) p && s.getLayer(r) && s.removeLayer(r), a.delete(s);
	else if (f.colorBy === "load" && s.getLayer(i) && (d = i), p) p.setLook(f), s.getLayer(r) ? d === i && s.moveLayer(r, d) : s.addLayer(p, d), p.setSource(m);
	else if (!o.has(s)) {
		o.add(s);
		try {
			let { CyberCityLayer: n } = await import("./cyber-city-layer-DX-YUiWG.js");
			if (a.get(s) || !s.getStyle() || !e(l).cyberCity.enabled) return;
			let r = "", i = {
				altitude: -90,
				azimuth: 0
			}, o = new n(m, c.center, f, () => {
				let e = u() ?? "";
				return (e !== r || !e) && (r = e, i = t(c, e || void 0)), i;
			});
			s.addLayer(o, d), a.set(s, o);
		} finally {
			o.delete(s);
		}
	}
}
var c = "three:cyber-city-line", l = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new WeakSet();
async function d(r, i, a, o, s) {
	let d = e(a).cyberCityLine, f = d?.feed ? r.getLayer(d.feed)?.source : void 0, p = l.get(r), m = d?.enabled && r.getStyle() ? d.feed ? f : n(r) : void 0;
	if (!d?.enabled || !m) p && r.getLayer(c) && r.removeLayer(c), l.delete(r);
	else if (p) p.setLook(d), r.getLayer(c) || r.addLayer(p, s), p.setSource(m);
	else if (!u.has(r)) {
		u.add(r);
		try {
			let { CyberCityLayer: e } = await import("./cyber-city-layer-DX-YUiWG.js");
			if (l.get(r) || !r.getStyle()) return;
			let n = "", a = {
				altitude: -90,
				azimuth: 0
			}, u = new e(m, i.center, d, () => {
				let e = o() ?? "";
				return (e !== n || !e) && (n = e, a = t(i, e || void 0)), a;
			}, c);
			r.addLayer(u, s), l.set(r, u);
		} finally {
			u.delete(r);
		}
	}
}
export { s as setCyberCity, d as setCyberCityLine };
