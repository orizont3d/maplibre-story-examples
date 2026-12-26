import "./fx-C6A3OkC5.js";
import "./taste-palette-BlDz3Ebv.js";
Math.PI * (3 - Math.sqrt(5));
function e(e) {
	let t = e?.features;
	if (!Array.isArray(t)) return [];
	let n = [];
	for (let e of t) {
		let t = e?.geometry?.type === "Point" ? e.geometry.coordinates : null, r = e?.properties ?? {};
		if (!t || typeof t[0] != "number" || typeof t[1] != "number" || !Number.isFinite(t[0]) || !Number.isFinite(t[1]) || typeof r.id != "string" || !r.id) continue;
		let i = (e) => typeof e == "string" && e !== "" ? e : null;
		n.push({
			id: r.id,
			lng: t[0],
			lat: t[1],
			kind: i(r.kind),
			cuisine: i(r.cuisine)
		});
	}
	return n;
}
var t = null, n = null;
function r(e) {
	e !== t && (t = e, e !== null && n?.(e));
}
export { r as n, e as t };
