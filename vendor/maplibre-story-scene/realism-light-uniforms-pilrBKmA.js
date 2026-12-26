var e = null, t = /* @__PURE__ */ new Map();
function n(n) {
	e = n;
	for (let [e, r] of t) r(n(e)), e.triggerRepaint?.();
	t.clear();
}
function r(n, r) {
	e ? r(e(n)) : (t.set(n, r), import("./realism-light-glsl-CEbqNL0e.js").then((e) => e.s).catch(() => {}));
}
export { r as n, n as t };
