import { r as e } from "./fx-C6A3OkC5.js";
import { r as t } from "./config-e5L0LIOz.js";
import "./module-CIXTzNct.js";
import { m as n } from "./streets-8PL3bRzj.js";
var r = /* @__PURE__ */ new WeakMap(), i = (e) => r.get(e) ?? {
	place: t[Object.keys(t)[0]],
	time: void 0,
	theme: void 0,
	modules: [],
	variant: void 0
};
function a(t, r) {
	let i = t.effects ?? [], a = e(t).traffic, o = e(t).roadLamps, s = a === "on" || a !== "off" && i.includes("traffic"), c = o === "on" || o !== "off" && i.includes("lamps"), l = s || c ? n(r) : void 0;
	return l ? {
		source: l,
		traffic: s,
		lamps: c
	} : void 0;
}
export { r as n, a as r, i as t };
