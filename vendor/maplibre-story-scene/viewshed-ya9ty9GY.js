import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = /* @__PURE__ */ e({
	EARTH_RADIUS_M: () => EARTH_RADIUS_M,
	HIDDEN: () => 1,
	OUTSIDE: () => 0,
	SEEN: () => 2,
	TILE_PX: () => 256,
	lngLatToTile: () => i,
	metresPerPixel: () => a,
	terrarium: () => r
}), n = 156543.03392804097;
function r(e, t, n) {
	return e * 256 + t + n / 256 - 32768;
}
function i(e, t, n) {
	let r = 2 ** n, i = t * Math.PI / 180;
	return {
		x: (e + 180) / 360 * r,
		y: (1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * r
	};
}
function a(e, t) {
	return n * Math.cos(e * Math.PI / 180) / 2 ** t;
}
export { r as n, t as r, i as t };
