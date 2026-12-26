import { l as e, n as t, r as n, u as r } from "./globe-math-DRWM7NY1.js";
var i = Math.PI / 180;
function a(e, n, r, a, o) {
	let s = (t(o) + r - e * 15) * i, c = a * i, l = n * i;
	return Math.asin(Math.sin(c) * Math.sin(l) + Math.cos(c) * Math.cos(l) * Math.cos(s)) / i;
}
function o(t) {
	let a = n(t), o = r(a, e("sun", t)) * i;
	return (1 - Math.cos(o)) / 2;
}
export { o as n, a as t };
