import { r as e, s as t } from "./flying-cars--uq6U9g2.js";
import { d as n } from "./volumes-DH5cxlYH.js";
import "./style-layers-BHgiFSu0.js";
import { d as r, l as i, s as a, u as o } from "./atmosphere-DsO45wM7.js";
import { t as s } from "./road-effects-rvFU1T7k.js";
function c(t) {
	let c = s(t);
	if (!c.place) return null;
	let l = r(c.place, c.time), u = c.theme ? i(c.theme, l) : {
		sky: "#3d5878",
		horizon: "#8ea3c6",
		fog: "#5f7391"
	};
	return {
		key: `${c.place.id}|${c.time ?? ""}|${c.theme?.id ?? ""}|${l.altitude.toFixed(2)}`,
		sun: n(l.azimuth, l.altitude),
		sunColor: a(["#fff6e8", "#ffb46b"], [l.day + .2, l.golden]),
		sunK: .9 * o(-1, 6, l.altitude),
		horizon: u.horizon,
		zenith: u.sky,
		ground: a(["#2b3038", "#07090d"], [1 - l.night, l.night]),
		lit: e(l.night, l.golden)
	};
}
function l(e) {
	let n = null, r = !1;
	t((t) => {
		e.getStyle() && (t ? n && e.getLayer(n.id) ? n.set(t) : r || (r = !0, import("./flying-cars-layer-Cfvvkn05.js").then(({ FlyingCarsLayer: i }) => {
			r = !1, e.getStyle() && (n = new i(() => c(e)), e.getLayer(n.id) || e.addLayer(n), n.set(t));
		})) : n?.set([]));
	});
}
export { l as n, c as t };
