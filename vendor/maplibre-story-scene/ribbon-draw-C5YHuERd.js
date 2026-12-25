var e = null, t = null;
function n(n) {
	if (!(n === e || n && e && n.k === e.k && n.line === e.line)) {
		e = n, t?.(n);
		for (let e of r) e(n);
	}
}
var r = /* @__PURE__ */ new Set();
function i(e) {
	return r.add(e), () => {
		r.delete(e);
	};
}
var a = () => e;
function o(e) {
	t = e;
}
export { i, a as n, n as r, o as t };
