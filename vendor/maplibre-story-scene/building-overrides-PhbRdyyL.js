var e = /* @__PURE__ */ new Map(), t = 0;
function n(n) {
	let r = new Map(Object.entries(n ?? {}));
	return JSON.stringify([...r]) !== JSON.stringify([...e]) && (e = r, t++, !0);
}
var r = (t) => e.size ? e.get(String(t)) : void 0, i = () => t;
function a(e) {
	let t = e ? r(e.id) : void 0;
	if (!t) return e;
	let n = { ...e };
	return t.h !== void 0 && (n.h = t.h, n.h_src = "checked"), t.roof !== void 0 && (n.roof = t.roof, n.roof_src = "checked", delete n.roof_h), n;
}
export { n as i, i as n, a as r, r as t };
