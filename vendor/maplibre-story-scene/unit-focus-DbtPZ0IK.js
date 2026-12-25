var e = new EventTarget(), t = null, n = () => t;
function r(n) {
	n !== t && (t = n, e.dispatchEvent(new Event("focus")));
}
function i(n) {
	let r = () => n(t);
	return e.addEventListener("focus", r), () => e.removeEventListener("focus", r);
}
var a = 0;
function o() {
	a++, e.dispatchEvent(new Event("chart"));
	let t = !1;
	return () => {
		t || (t = !0, a--, a || r(null), e.dispatchEvent(new Event("chart")));
	};
}
function s(t) {
	let n = () => t(a > 0);
	return e.addEventListener("chart", n), () => e.removeEventListener("chart", n);
}
export { o as a, i, n, s as r, r as t };
