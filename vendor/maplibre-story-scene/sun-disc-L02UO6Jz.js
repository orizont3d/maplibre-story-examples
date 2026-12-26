import { r as e } from "./suncalc-dIwAZAEE.js";
import { i as t } from "./time-DD9ivmcf.js";
var n = .57, r = .53, i = {
	enabled: !1,
	color: "#ffefc2"
};
function a(t, i, a) {
	let o = e(t, i, a), s = o.altitude + n, c = r / 2;
	return {
		azimuth: (o.azimuth % 360 + 360) % 360,
		altitude: s,
		top: s + c,
		bottom: s - c,
		visible: s + c > 0
	};
}
var o = (e, n, r, i) => a(t(e, i), n, r), s = Math.PI / 180;
function c(e, t) {
	let n = Math.cos(t * s);
	return [
		Math.sin(e * s) * n,
		Math.cos(e * s) * n,
		Math.sin(t * s)
	];
}
function l(e, t, n = r) {
	let i = c(e, t), a = Math.tan(n / 2 * s), o = [
		Math.cos(e * s),
		-Math.sin(e * s),
		0
	], l = [
		-Math.sin(e * s) * Math.sin(t * s),
		-Math.cos(e * s) * Math.sin(t * s),
		Math.cos(t * s)
	], u = (e, t) => [
		i[0] + a * (e * o[0] + t * l[0]),
		i[1] + a * (e * o[1] + t * l[1]),
		i[2] + a * (e * o[2] + t * l[2])
	];
	return [
		u(-1, -1),
		u(1, -1),
		u(1, 1),
		u(-1, 1)
	];
}
export { l as n, o as r, i as t };
