var e = (e) => new Set((new URLSearchParams(e).get("fxoff") ?? "").split(",").map((e) => e.trim()).filter(Boolean)), t = typeof location < "u" ? e(location.search) : /* @__PURE__ */ new Set(), n = (e) => t.has(e), r = typeof location < "u" && Number(new URLSearchParams(location.search).get("terrainz")) || 0, i = () => r, a = typeof location < "u" && new URLSearchParams(location.search).get("terrainflat") === "1", o = () => a, s = (e) => {
	let t = new URLSearchParams(e).get("hide");
	if (!t) return null;
	try {
		return new RegExp(t);
	} catch {
		return null;
	}
};
function c(e, t) {
	if (t && e.getStyle()) {
		for (let n of e.getStyle().layers) if (t.test(n.id)) try {
			e.setLayoutProperty(n.id, "visibility", "none");
		} catch {}
	}
}
export { o as a, s as i, n, i as o, e as r, c as t };
