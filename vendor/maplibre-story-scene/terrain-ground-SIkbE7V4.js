import { a as e } from "./maplibre-gl-DSJk2B9l.js";
function t(t, n, r) {
	let i = t.queryTerrainElevation?.([n, r]);
	if (i == null || !Number.isFinite(i)) return 0;
	let a = t.terrain, o = t._camera?.transform ?? t.transform;
	return a && typeof a.hasElevationForLngLat == "function" && o && !a.hasElevationForLngLat(new e(n, r), o) ? null : i;
}
var n = class {
	value = 0;
	map;
	onData = (e) => {
		let t = e, n = this.map?.getTerrain?.()?.source;
		n && t?.sourceId === n && (t.tile || t.isSourceLoaded) && this.value++;
	};
	onTerrain = () => {
		this.value++;
	};
	watch(e) {
		this.map = e, e.on("sourcedata", this.onData), e.on("terrain", this.onTerrain);
	}
	unwatch() {
		this.map?.off("sourcedata", this.onData), this.map?.off("terrain", this.onTerrain), this.map = void 0;
	}
};
function r(e, n, r, i = .05) {
	let a = !1;
	for (let o of n) {
		if (!r && o.ground !== null) continue;
		let n = t(e, o.lng, o.lat);
		(n === null ? o.ground !== null : o.ground === null || Math.abs(n - o.ground) > i) && (o.ground = n, a = !0);
	}
	return a;
}
function i(e, t) {
	return e.every((e) => e.ground !== null || !t(e.lng, e.lat));
}
var a = /* @__PURE__ */ new WeakMap();
function o(e, t) {
	let n = a.get(e);
	n || (n = /* @__PURE__ */ new Set(), a.set(e, n)), n.add(t);
}
function s(e, t) {
	a.get(e)?.delete(t);
}
var c = (e) => {
	for (let t of a.get(e) ?? []) t.refresh?.();
}, l = (e) => [...a.get(e) ?? []].every((e) => e.ready());
async function u(e, t, n = 3, r = 50) {
	c(e);
	let i = Date.now();
	for (; !l(e);) {
		if (Date.now() - i >= n * 1e3) return !1;
		t(), await new Promise((e) => setTimeout(e, r));
	}
	return !0;
}
export { o as a, r as c, i, u as l, t as n, l as o, s as r, c as s, n as t };
