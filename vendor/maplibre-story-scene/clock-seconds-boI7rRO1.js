import { o as e } from "./time-DD9ivmcf.js";
function t(t, n) {
	if (n && n.length >= 16) return Number(n.slice(11, 13)) * 3600 + Number(n.slice(14, 16)) * 60;
	let r = e(/* @__PURE__ */ new Date(), t.timezone);
	return r.hours * 3600 + r.minutes * 60;
}
export { t };
