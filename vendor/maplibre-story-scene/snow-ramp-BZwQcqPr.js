var e = null;
function t(t) {
	e = t;
}
var n = () => e, r = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function i(e, t) {
	let n = 0;
	for (let i of e.steps) {
		let e = i.fx?.snow;
		if (i.clip !== !1 && e?.cover === "on" && typeof e.ramp == "number" && e.ramp > 0) return r((t - n) / e.ramp);
		i.clip !== !1 && (n += i.duration);
	}
	return null;
}
var a = (e) => r(e / .7), o = (e) => r((e - .3) / .7);
export { n as a, i, a as n, t as r, o as t };
