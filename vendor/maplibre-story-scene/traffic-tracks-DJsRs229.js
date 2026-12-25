var e = 111320;
function t(e) {
	let t = new DataView(e);
	if (String.fromCharCode(t.getUint8(0), t.getUint8(1), t.getUint8(2), t.getUint8(3)) !== "SMT1") throw Error("not an SMT1 file");
	let n = t.getUint32(4, !0), r = t.getFloat64(8, !0), i = t.getFloat64(16, !0), a = t.getFloat32(24, !0), o = 28, s = [];
	for (let e = 0; e < n; e++) {
		let e = t.getUint32(o, !0), n = t.getInt32(o + 4, !0), r = t.getInt32(o + 8, !0), i = t.getInt32(o + 12, !0);
		o += 16;
		let c = new Float64Array(e), l = new Float64Array(e), u = new Float64Array(e);
		c[0] = n / 10, l[0] = r * a, u[0] = i * a;
		for (let s = 1; s < e; s++) n += t.getUint16(o, !0), r += t.getInt16(o + 2, !0), i += t.getInt16(o + 4, !0), o += 6, c[s] = n / 10, l[s] = r * a, u[s] = i * a;
		s.push({
			t: c,
			x: l,
			y: u
		});
	}
	return {
		lon0: r,
		lat0: i,
		q: a,
		tracks: s
	};
}
function n(t, n, r) {
	return [t.lon0 + n / (e * Math.cos(t.lat0 * Math.PI / 180)), t.lat0 + r / e];
}
export { n, t };
