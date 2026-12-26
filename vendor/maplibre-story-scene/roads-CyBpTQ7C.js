function e(e) {
	let t = [], n = [], r = [], i = [];
	for (let a of e) {
		let e = a.coords, o = 0;
		for (let s = 0; s < e.length - 1; s++) {
			let [c, l] = e[s], [u, d] = e[s + 1], f = u - c, p = d - l, m = Math.hypot(f, p);
			if (m < .5) continue;
			let h = -p / m * a.width / 2, g = f / m * a.width / 2, _ = [
				c + h,
				l + g,
				o,
				1
			], v = [
				c - h,
				l - g,
				o,
				-1
			], y = [
				u + h,
				d + g,
				o + m,
				1
			], b = [
				u - h,
				d - g,
				o + m,
				-1
			], x = (a.z?.[s] ?? 0) + .4, S = (a.z?.[s + 1] ?? 0) + .4;
			for (let [e, s, c, l] of [
				_,
				v,
				y,
				y,
				v,
				b
			]) t.push(e, s, c > o ? S : x), n.push(c, l), r.push(a.seed), i.push(a.width);
			o += m;
		}
	}
	return {
		positions: new Float32Array(t),
		uvs: new Float32Array(n),
		seeds: new Float32Array(r),
		widths: new Float32Array(i),
		count: t.length / 3
	};
}
var t = {
	motorway: 14,
	trunk: 12,
	primary: 12,
	secondary: 8,
	tertiary: 7,
	minor: 5.5,
	service: 3.5
}, n = 2.75;
function r(e) {
	let t = Math.max(0, e - 1 / 2), r = Math.max(1, Math.floor(t / n)), i = t / r;
	return {
		count: r,
		width: i,
		first: 1 / 2 + i / 2
	};
}
function i(e) {
	return e === "service" ? 0 : t[e] ?? 0;
}
function a(e) {
	let t = (e % 24 + 24) % 24, n = (e, n) => Math.exp(-((t - e) ** 2) / (2 * n * n));
	return Math.min(.9, .06 + .55 * n(8, 1.3) + .6 * n(17.5, 1.6) + .25 * n(13, 2.5));
}
function o(e) {
	let t = Math.min(1, Math.max(0, (e - .2) / .6)), n = t * t * (3 - 2 * t);
	return {
		pace: 1 - .8 * n,
		slot: 18 - 10 * n
	};
}
function s(e, t = 30, n = 12e3) {
	let r = [];
	for (let i of e) {
		let e = i.coords, a = i.width >= 10, o = i.width / 2 + 1.5, s = i.seed * t, c = 0, l = 0;
		for (let u = 0; u < e.length - 1 && r.length < n; u++) {
			let [d, f] = e[u], [p, m] = e[u + 1], h = Math.hypot(p - d, m - f);
			if (h < .5) continue;
			let g = (p - d) / h, _ = (m - f) / h;
			for (; s <= c + h && r.length < n;) {
				let e = s - c, n = d + g * e, p = f + _ * e, m = i.z ? (i.z[u] ?? 0) + ((i.z[u + 1] ?? 0) - (i.z[u] ?? 0)) * (e / h) : 0, v = a ? [1, -1] : [l % 2 ? -1 : 1];
				for (let e of v) r.push({
					x: n - _ * o * e,
					y: p + g * o * e,
					seed: ((i.seed * 997 + l * .618 + e) % 1 + 1) % 1,
					z: m
				});
				l++, s += t;
			}
			c += h;
		}
	}
	return r;
}
function c(e, t = 14, n = 1.4, r = 8) {
	let i = e.length * 12, a = new Float32Array(i * 3), o = new Float32Array(i * 2), s = new Float32Array(i), c = new Float32Array(i), l = [
		[-1, -1],
		[1, -1],
		[1, 1],
		[-1, -1],
		[1, 1],
		[-1, 1]
	], u = 0;
	for (let i of e) for (let [e, d, f] of [[
		0,
		t,
		.3
	], [
		1,
		n,
		r
	]]) for (let [t, n] of l) a.set([
		i.x + t * d,
		i.y + n * d,
		f + (i.z ?? 0)
	], u * 3), o.set([t, n], u * 2), s[u] = e, c[u] = i.seed, u++;
	return {
		positions: a,
		corners: o,
		kinds: s,
		seeds: c,
		lamps: e.length
	};
}
export { r as a, a as c, s as i, c as n, i as o, e as r, o as s, t };
