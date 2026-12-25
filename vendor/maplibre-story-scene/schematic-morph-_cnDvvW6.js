function e(e, t) {
	let n = Math.min(1, Math.max(0, t)), r = n < .5 ? 4 * n * n * n : 1 - (-2 * n + 2) ** 3 / 2, i = (e, t) => [e[0] + (t[0] - e[0]) * r, e[1] + (t[1] - e[1]) * r];
	return {
		type: "FeatureCollection",
		features: e.features.map((e) => {
			let t = e.properties?.geo;
			return t ? e.geometry.type === "LineString" ? {
				...e,
				geometry: {
					type: "LineString",
					coordinates: e.geometry.coordinates.map((e, n) => i(t[n] ?? e, e))
				}
			} : e.geometry.type === "Point" ? {
				...e,
				geometry: {
					type: "Point",
					coordinates: i(t, e.geometry.coordinates)
				}
			} : e : e;
		})
	};
}
var t = null, n = null;
function r(e) {
	e !== t && (t = e, n?.(e ?? 1));
}
var i = () => t ?? 1;
function a(e) {
	n = e;
}
export { r as i, i as n, a as r, e as t };
