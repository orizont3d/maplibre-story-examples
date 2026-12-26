var e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set(), n = (n, r) => {
	e.set(n, r);
	for (let e of t) e();
}, r = (t) => t ? e.get(t) : void 0, i = (e) => (t.add(e), () => t.delete(e)), a = (e) => e.w / e.h / Math.max(1e-6, e.footY - e.topY);
function o(e, t, n, r) {
	let i = r / Math.max(1e-6, e.footY - e.topY), a = i * e.w / e.h;
	return {
		x: t - e.axisX * a,
		y: n - e.footY * i,
		w: a,
		h: i
	};
}
export { r as a, o as i, n, a as r, i as t };
