import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = /* @__PURE__ */ e({
	clipMapOf: () => n,
	legendAt: () => a,
	scaleOpacity: () => r
}), n = (e) => e?.fx?.clipMap ?? null;
function r(e, t) {
	return e == null ? t : typeof e == "number" ? e * t : Array.isArray(e) && (e[0] === "interpolate" || e[0] === "interpolate-hcl" || e[0] === "interpolate-lab") && JSON.stringify(e[2]) === "[\"zoom\"]" ? e.map((e, n) => n > 3 && n % 2 == 0 ? r(e, t) : e) : Array.isArray(e) && e[0] === "step" && JSON.stringify(e[1]) === "[\"zoom\"]" ? e.map((e, n) => n === 2 || n > 2 && n % 2 == 0 ? r(e, t) : e) : [
		"*",
		e,
		t
	];
}
var i = .4;
function a(e, t) {
	let r = 0, a = e.steps.map((e) => n(e)?.legend !== !1);
	for (let n = 0; n < e.steps.length; n++) {
		let o = e.steps[n].duration;
		if (t < r + o || n === e.steps.length - 1) return a[n] ? n > 0 && !a[n - 1] ? Math.min(1, (t - r) / i) : 1 : n > 0 && a[n - 1] ? Math.max(0, 1 - (t - r) / i) : 0;
		r += o;
	}
	return 1;
}
export { a as n, t };
