import { s as e } from "./perf-nhry_G8k.js";
import { a as t } from "./three.module-DNVJTf8V.js";
var n = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakSet();
function i(n, r, i) {
	let a = new t({
		canvas: n.getCanvas(),
		context: r,
		antialias: i
	});
	return a.autoClear = !1, e(a), a;
}
function a(e, t, a = !0) {
	let o = n.get(t);
	return o || (o = i(e, t, a), n.set(t, o), r.add(o)), o;
}
function o(e, t, n) {
	let r = e, i = Object.keys(t), a = i.map((e) => r[e]);
	for (let e of i) r[e] = t[e];
	try {
		return n();
	} finally {
		i.forEach((e, t) => {
			r[e] = a[t];
		});
	}
}
function s(t) {
	t && !r.has(t) && (e(t, !1), t.dispose());
}
function c(e, t = !1) {
	e.traverse((e) => {
		let n = e;
		n.geometry?.dispose();
		let r = n.material;
		for (let e of Array.isArray(r) ? r : r ? [r] : []) t && e.map?.dispose(), e.dispose();
	});
}
export { o as i, a as n, s as r, c as t };
