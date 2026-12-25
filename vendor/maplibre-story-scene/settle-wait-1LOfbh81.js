var e = /* @__PURE__ */ new WeakMap();
function t(t, n, r) {
	let i = e.get(t);
	return i || (i = /* @__PURE__ */ new Map(), e.set(t, i)), i.set(n, r), () => {
		i.get(n) === r && i.delete(n);
	};
}
function n(t) {
	let n = e.get(t);
	return n ? [...n].filter(([, e]) => {
		try {
			return e();
		} catch {
			return !1;
		}
	}).map(([e]) => e) : [];
}
export { t as n, n as t };
