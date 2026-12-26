import { K as e, _ as t, t as n } from "./hex-board-BzZj2_j1.js";
function r(r, i = n) {
	if (!r) return null;
	let a = e(r.sensitivity ?? null);
	return {
		en: t(a, i, "en"),
		ro: t(a, i, "ro")
	};
}
var i = (e, t) => e ? [e[t].maup, e[t].note].filter(Boolean).join(" ") : null, a = null, o = (e) => {
	a = e;
}, s = () => a;
export { o as i, r as n, s as r, i as t };
