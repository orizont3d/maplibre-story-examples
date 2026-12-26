import { n as e } from "./sky-moment-DEs64KCe.js";
var t = Math.PI / 180, n = 29.530589;
function r(r) {
	let i = e(r), a = e(new Date(r.getTime() + 36e5)) >= i, o = Math.acos(1 - 2 * i) / t, s = (a ? o : 360 - o) / 360 * n;
	return {
		lit: i,
		waxing: a,
		age: s,
		index: Math.round(s / n * 8) % 8
	};
}
export { r as t };
