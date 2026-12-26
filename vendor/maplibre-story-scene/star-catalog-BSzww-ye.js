import { o as e } from "./globe-math-DRWM7NY1.js";
async function t(e = "/") {
	try {
		let t = await fetch(`${e}space/stars.bin`);
		if (!t.ok) return null;
		let n = new DataView(await t.arrayBuffer()), r = n.byteLength / 8, i = {
			ra: new Float32Array(r),
			dec: new Float32Array(r),
			mag: new Float32Array(r),
			ci: new Float32Array(r),
			count: r
		};
		for (let e = 0; e < r; e++) i.ra[e] = n.getUint16(e * 8, !0) / 65535 * 24, i.dec[e] = n.getInt16(e * 8 + 2, !0) / 32767 * 90, i.mag[e] = n.getInt16(e * 8 + 4, !0) / 1e3, i.ci[e] = n.getInt16(e * 8 + 6, !0) / 1e3;
		return i;
	} catch {
		return null;
	}
}
function n(t, n) {
	let r = new Float32Array(n.count * 3);
	for (let t = 0; t < n.count; t++) r.set(e(n.ra[t] * 15, n.dec[t]), t * 3);
	let i = new t.BufferGeometry();
	return i.setAttribute("position", new t.BufferAttribute(r, 3)), i.setAttribute("aMag", new t.BufferAttribute(n.mag, 1)), i.setAttribute("aCi", new t.BufferAttribute(n.ci, 1)), i;
}
export { n, t };
