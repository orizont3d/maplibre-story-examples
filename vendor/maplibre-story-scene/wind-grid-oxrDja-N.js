var e = (e) => typeof e == "number" && Number.isFinite(e);
async function t(e) {
	let t = new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"));
	return new Uint8Array(await new Response(t).arrayBuffer());
}
var n = [
	137,
	80,
	78,
	71,
	13,
	10,
	26,
	10
];
async function r(e, r = t) {
	if (e.length < 8 || n.some((t, n) => e[n] !== t)) throw Error("not a PNG");
	let i = new DataView(e.buffer, e.byteOffset, e.byteLength), a = 0, o = 0, s = 0, c = 8, l = [];
	for (; c + 8 <= e.length;) {
		let t = i.getUint32(c), n = String.fromCharCode(e[c + 4], e[c + 5], e[c + 6], e[c + 7]), r = e.subarray(c + 8, c + 8 + t);
		if (n === "IHDR") {
			a = i.getUint32(c + 8), o = i.getUint32(c + 12);
			let e = r[8], t = r[9], n = r[12];
			if (e !== 8 || t !== 2 && t !== 6 || n !== 0) throw Error("PNG: 8 bit RGB or RGBA without interlace expected");
			s = t === 2 ? 3 : 4;
		} else if (n === "IDAT") l.push(r);
		else if (n === "IEND") break;
		c += 12 + t;
	}
	if (!a || !o || !s || !l.length) throw Error("PNG: no image");
	let u = new Uint8Array(l.reduce((e, t) => e + t.length, 0)), d = 0;
	for (let e of l) u.set(e, d), d += e.length;
	let f = await r(u), p = a * s;
	if (f.length !== (p + 1) * o) throw Error("PNG: the data does not match the size");
	let m = new Uint8Array(p * o);
	for (let e = 0; e < o; e++) {
		let t = f[e * (p + 1)], n = e * (p + 1) + 1, r = e * p;
		for (let i = 0; i < p; i++) {
			let a = f[n + i], o = i >= s ? m[r + i - s] : 0, c = e > 0 ? m[r + i - p] : 0, l = e > 0 && i >= s ? m[r + i - p - s] : 0, u;
			if (t === 0) u = a;
			else if (t === 1) u = a + o;
			else if (t === 2) u = a + c;
			else if (t === 3) u = a + (o + c >> 1);
			else if (t === 4) {
				let e = o + c - l, t = Math.abs(e - o), n = Math.abs(e - c), r = Math.abs(e - l);
				u = a + (t <= n && t <= r ? o : n <= r ? c : l);
			} else throw Error("PNG: unknown filter");
			m[r + i] = u & 255;
		}
	}
	return {
		width: a,
		height: o,
		channels: s,
		data: m
	};
}
var i = (e, t, n) => t + e / 255 * (n - t);
function a(t, n) {
	if (![
		t.uMin,
		t.uMax,
		t.vMin,
		t.vMax,
		t.hourLocal
	].every(e)) return null;
	let r = n.width * n.height, a = new Float32Array(r), o = new Float32Array(r), s = new Uint8Array(r), c = 0;
	for (let e = 0; e < r; e++) {
		let r = e * n.channels;
		if (n.data[r + 2] >= 128) continue;
		a[e] = i(n.data[r], t.uMin, t.uMax), o[e] = i(n.data[r + 1], t.vMin, t.vMax), s[e] = 1;
		let l = Math.hypot(a[e], o[e]);
		l > c && (c = l);
	}
	return {
		meta: t,
		u: a,
		v: o,
		ok: s,
		maxKmh: c
	};
}
function o(t, n) {
	let r = t?.grid;
	if (!t || !r || t.unit !== "km/h" || !Array.isArray(r.lon) || !Array.isArray(r.lat) || !Array.isArray(t.frames)) return null;
	let i = r.lon.length, a = r.lat.length;
	if (i < 2 || a < 2 || i !== r.width || a !== r.height || !r.lon.every(e) || !r.lat.every(e)) return null;
	for (let e = 1; e < i; e++) if (!(r.lon[e] > r.lon[e - 1])) return null;
	for (let e = 1; e < a; e++) if (!(r.lat[e] < r.lat[e - 1])) return null;
	if (!n.length || n.length !== t.frames.length) return null;
	let o = [];
	for (let e of n) {
		if (!e || e.u.length !== i * a) return null;
		o.push(e);
	}
	return {
		cols: i,
		rows: a,
		lon: r.lon,
		lat: r.lat,
		frames: o,
		index: t
	};
}
function s(e, t) {
	let n = Float64Array.from(e.lon, (n) => t(n, e.lat[0])[0]), r = Float64Array.from(e.lat, (n) => t(e.lon[0], n)[1]), i = new Float64Array(e.frames.length * 4);
	return e.frames.forEach((e, t) => {
		let n = Infinity, r = -Infinity, a = Infinity, o = -Infinity;
		for (let t = 0; t < e.u.length; t++) e.ok[t] && (n = Math.min(n, e.u[t]), r = Math.max(r, e.u[t]), a = Math.min(a, e.v[t]), o = Math.max(o, e.v[t]));
		i.set(r >= n ? [
			n,
			r,
			a,
			o
		] : [
			0,
			0,
			0,
			0
		], t * 4);
	}), {
		cols: e.cols,
		rows: e.rows,
		xs: n,
		ys: r,
		frames: e.frames,
		maxKmh: e.frames.reduce((e, t) => Math.max(e, t.maxKmh), 0),
		ranges: i,
		index: e.index
	};
}
var c = (e, t, n) => Math.min(t - e.xs[0], e.xs[e.cols - 1] - t, e.ys[0] - n, n - e.ys[e.rows - 1]);
function l(e, t, n, r, i) {
	let a = e.frames[t], o = e.cols, s = e.rows, c = e.xs, l = e.ys;
	if (!a || !(n >= c[0]) || !(n <= c[o - 1]) || !(r <= l[0]) || !(r >= l[s - 1])) return !1;
	let u = Math.min(o - 2, Math.max(0, Math.floor((n - c[0]) / (c[o - 1] - c[0]) * (o - 1))));
	for (; u > 0 && n < c[u];) u--;
	for (; u < o - 2 && n > c[u + 1];) u++;
	let d = Math.min(s - 2, Math.max(0, Math.floor((l[0] - r) / (l[0] - l[s - 1]) * (s - 1))));
	for (; d > 0 && r > l[d];) d--;
	for (; d < s - 2 && r < l[d + 1];) d++;
	let f = d * o + u, p = f + 1, m = f + o, h = m + 1;
	if (!a.ok[f] || !a.ok[p] || !a.ok[m] || !a.ok[h]) return !1;
	let g = (n - c[u]) / (c[u + 1] - c[u]), _ = (l[d] - r) / (l[d] - l[d + 1]), v = 1 - _, y = 1 - g;
	return i[0] = (a.u[f] * y + a.u[p] * g) * v + (a.u[m] * y + a.u[h] * g) * _, i[1] = (a.v[f] * y + a.v[p] * g) * v + (a.v[m] * y + a.v[h] * g) * _, !0;
}
var u = /* @__PURE__ */ new Float64Array(2), d = /* @__PURE__ */ new Float64Array(2);
function f(e, t, n, r, i) {
	let a = e.frames.length;
	if (!a || !Number.isFinite(t)) return !1;
	let o = Math.min(a - 1, Math.max(0, t)), s = Math.min(a - 1, Math.floor(o)), c = o - s;
	return c < 1e-9 || s + 1 >= a ? l(e, s, n, r, i) : !l(e, s, n, r, u) || !l(e, s + 1, n, r, d) ? !1 : (i[0] = u[0] + (d[0] - u[0]) * c, i[1] = u[1] + (d[1] - u[1]) * c, !0);
}
var p = (e, t) => e.findIndex((e) => e.meta.hourLocal === Math.round(t)), m = (e) => e.replace(/[^a-z0-9-]/gi, ""), h = (e, t) => `data/wind-grid/${m(e)}/${m(t)}`, g = (e, t) => `${h(e, t)}/index.json`, _ = (e, t, n) => `${h(e, t)}/${m(n)}.png`;
export { p as a, _ as c, a as i, g as l, r as n, c as o, s as r, f as s, o as t };
