var e = /* @__PURE__ */ new WeakMap();
function t(t, n) {
	let r = e.get(t);
	r || (r = /* @__PURE__ */ new Map(), e.set(t, r));
	let i = (r.get(n) ?? 0) + 1;
	return r.set(n, i), () => e.get(t)?.get(n) === i;
}
export { t };
