var e = /* @__PURE__ */ new WeakMap();
async function t(t, n) {
	let r = e.get(t);
	if (n.kind === "none") {
		t.getLayer("three:precip") && t.removeLayer("three:precip"), e.delete(t);
		return;
	}
	if (r) {
		r.setLook(n), !t.getLayer("three:precip") && t.getStyle() && t.addLayer(r);
		return;
	}
	let { PrecipLayer: i } = await import("./precip-layer-k5bewQY_.js");
	if (e.get(t) || !t.getStyle()) return;
	let a = new i(n);
	t.addLayer(a), e.set(t, a);
}
export { t as setPrecip };
