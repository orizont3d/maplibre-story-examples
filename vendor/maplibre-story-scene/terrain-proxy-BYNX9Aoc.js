import { t as e } from "./camera-ground-look-Dla2R4iH.js";
function t(e, t, n, r) {
	return i(i(e, t, n, r, Math.max, !0), t, n, r, Math.max, !1);
}
function n(e, t, n, r) {
	return i(i(e, t, n, r, Math.min, !0), t, n, r, Math.min, !1);
}
function r(e, r, i, a) {
	return n(t(e, r, i, a), r, i, a);
}
function i(e, t, n, r, i, a) {
	let o = new Float32Array(e.length);
	for (let s = 0; s < n; s++) for (let c = 0; c < t; c++) {
		let l = e[s * t + c];
		for (let o = -r; o <= r; o++) {
			let r = a ? c + o : c, u = a ? s : s + o;
			r < 0 || u < 0 || r >= t || u >= n || (l = i(l, e[u * t + r]));
		}
		o[s * t + c] = l;
	}
	return o;
}
var a = class {
	grid = null;
	eased = null;
	sample;
	p;
	constructor(t, n = e) {
		this.sample = t, this.p = n;
	}
	at(e, t) {
		if (!this.p.enabled) return this.sample(e, t) ?? 0;
		let n = this.ensure(e, t), r = Math.min(n.n - 1, Math.max(0, (e - n.lng0) / n.dLng)), i = Math.min(n.n - 1, Math.max(0, (t - n.lat0) / n.dLat)), a = Math.min(n.n - 2, Math.floor(r)), o = Math.min(n.n - 2, Math.floor(i)), s = r - a, c = i - o, l = n.heights;
		return (l[o * n.n + a] * (1 - s) + l[o * n.n + a + 1] * s) * (1 - c) + (l[(o + 1) * n.n + a] * (1 - s) + l[(o + 1) * n.n + a + 1] * s) * c;
	}
	track(e, t, n) {
		let r = this.at(e, t);
		if (this.eased === null || !this.p.ease) return this.eased = r, r;
		let i = 1 - Math.exp(-this.p.ease * Math.max(0, n));
		return this.eased += (r - this.eased) * i, this.eased;
	}
	reset(e) {
		e && (this.p = e), this.grid = null, this.eased = null;
	}
	ensure(e, t) {
		let n = this.grid;
		if (n) {
			let r = (e - n.lng0) / n.dLng, i = (t - n.lat0) / n.dLat, a = n.n / 3;
			if (r >= a && r <= n.n - 1 - a && i >= a && i <= n.n - 1 - a) return n;
		}
		return this.grid = this.build(e, t);
	}
	build(e, t) {
		let n = Math.max(5, this.p.cells | 1), i = this.p.cell / 111320, a = this.p.cell / (111320 * Math.cos(t * Math.PI / 180)), o = e - a * ((n - 1) / 2), s = t - i * ((n - 1) / 2), c = new Float32Array(n * n), l = 0, u = 0;
		for (let e = 0; e < n; e++) for (let t = 0; t < n; t++) {
			let r = this.sample(o + t * a, s + e * i);
			c[e * n + t] = r === null ? NaN : r, r !== null && (l++, u += r);
		}
		let d = l ? u / l : 0;
		for (let e = 0; e < c.length; e++) Number.isNaN(c[e]) && (c[e] = d);
		return {
			lng0: o,
			lat0: s,
			dLng: a,
			dLat: i,
			n,
			heights: r(c, n, n, this.p.window)
		};
	}
};
export { a as TerrainProxy };
