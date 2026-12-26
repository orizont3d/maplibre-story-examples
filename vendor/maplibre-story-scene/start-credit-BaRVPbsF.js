import { t as e } from "./star-credit-C3xHhNWr.js";
import { t } from "./earth-textures-CAxLgfa5.js";
var n = {
	text: "NASA Blue Marble clouds (Reto Stockli, NASA Goddard Space Flight Center)",
	license: "NASA imagery, public",
	url: "https://visibleearth.nasa.gov/images/57747"
}, r = (e = t(), n = !0) => o(n, e) && e === "nasa", i = (t, n = r()) => t === "ro" ? `Pământul, ziua și noaptea: Solar System Scope (solarsystemscope.com), CC BY 4.0, pe baza imaginilor NASA Blue Marble. Cerul: ${e.text}.${n ? " Norii: NASA Blue Marble." : ""}` : `Earth day and night: Solar System Scope (solarsystemscope.com), CC BY 4.0, based on NASA Blue Marble imagery. The sky: ${e.text}.${n ? " The clouds: NASA Blue Marble." : ""}`, a = (t) => t === "ro" ? `Pamantul, ziua si noaptea: Solar System Scope (solarsystemscope.com), CC BY 4.0, pe baza imaginilor NASA Blue Marble. Cerul: ${e.text}.` : i("en", !1);
e.text, e.license, e.url, n.text, n.license, n.url;
function o(e = !0, n = t()) {
	return !e || n === "nasa";
}
export { a as n, o as t };
