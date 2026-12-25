function e(e) {
	let t = 0;
	for (let n = 0; n < e.length - 1; n++) t += e[n][0] * e[n + 1][1] - e[n + 1][0] * e[n][1];
	return t / 2;
}
function t(t, n = .25) {
	let r = [], i = [], a = [], o = [], s = [], c = [];
	for (let l of t) {
		let t = l.ring;
		if (t.length < 4) continue;
		let u = e(t) > 0 ? 1 : -1, d = 0;
		for (let e = 0; e < t.length - 1; e++) {
			let [f, p] = t[e], [m, h] = t[e + 1], g = m - f, _ = h - p, v = Math.hypot(g, _);
			if (v < (l.minEdge ?? .5)) continue;
			if (l.cut?.[e]) {
				d += v;
				continue;
			}
			let y = _ / v * u * n, b = -g / v * u * n, x = [f + y, p + b], S = [m + y, h + b], C = l.height, w = l.base ?? 0, T = l.ground ?? 0, E = [
				[
					x[0],
					x[1],
					w + T,
					d,
					w
				],
				[
					S[0],
					S[1],
					w + T,
					d + v,
					w
				],
				[
					S[0],
					S[1],
					C + T,
					d + v,
					C
				],
				[
					x[0],
					x[1],
					w + T,
					d,
					w
				],
				[
					S[0],
					S[1],
					C + T,
					d + v,
					C
				],
				[
					x[0],
					x[1],
					C + T,
					d,
					C
				]
			];
			for (let [t, n, f, p, m] of E) r.push(t, n, f), i.push(p, m), a.push(l.seed), o.push(l.lit), s.push(_ / v * u, -g / v * u), c.push(p - d, v, e, l.party?.has(e) ? -1 : l.pier ?? 0);
			d += v;
		}
	}
	return {
		positions: new Float32Array(r),
		uvs: new Float32Array(i),
		seeds: new Float32Array(a),
		floors: new Float32Array(o),
		normals: new Float32Array(s),
		edges: new Float32Array(c),
		count: r.length / 3
	};
}
function n(e, t = .3) {
	let n = /* @__PURE__ */ new Map(), r = (e, t) => `${Math.floor(e / 20)},${Math.floor(t / 20)}`;
	e.forEach((e, r) => {
		for (let i = 0; i < e.length - 1; i++) {
			let a = Math.min(e[i][0], e[i + 1][0]) - t, o = Math.max(e[i][0], e[i + 1][0]) + t, s = Math.min(e[i][1], e[i + 1][1]) - t, c = Math.max(e[i][1], e[i + 1][1]) + t;
			for (let e = Math.floor(a / 20); e <= Math.floor(o / 20); e++) for (let t = Math.floor(s / 20); t <= Math.floor(c / 20); t++) {
				let a = `${e},${t}`, o = n.get(a);
				o || n.set(a, o = []), o.push([r, i]);
			}
		}
	});
	let i = (e, t, n, r) => {
		let i = r[0] - n[0], a = r[1] - n[1], o = i * i + a * a, s = o ? Math.max(0, Math.min(1, ((e - n[0]) * i + (t - n[1]) * a) / o)) : 0;
		return Math.hypot(e - n[0] - s * i, t - n[1] - s * a);
	};
	return e.map((a, o) => {
		let s = /* @__PURE__ */ new Set();
		for (let c = 0; c < a.length - 1; c++) {
			let l = a[c], u = a[c + 1], d = Math.hypot(u[0] - l[0], u[1] - l[1]);
			if (d < .5) continue;
			let f = [
				.25,
				.5,
				.75
			].map((e) => [l[0] + (u[0] - l[0]) * e, l[1] + (u[1] - l[1]) * e]), p = n.get(r(f[1][0], f[1][1])) ?? [];
			for (let [n, r] of p) {
				if (n === o) continue;
				let a = e[n][r], p = e[n][r + 1], m = Math.hypot(p[0] - a[0], p[1] - a[1]);
				if (!(m < .5) && !(Math.abs(((u[0] - l[0]) * (p[0] - a[0]) + (u[1] - l[1]) * (p[1] - a[1])) / (d * m)) < .98) && f.every(([e, n]) => i(e, n, a, p) <= t)) {
					s.add(c);
					break;
				}
			}
		}
		return s;
	});
}
function r(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0) % 1e5 / 1e5;
}
function i(e) {
	let t = (e % 24 + 24) % 24;
	return t >= 7 && t < 16 ? .06 : t >= 16 && t < 19 ? .06 + (t - 16) / 3 * .5 : t >= 19 && t < 23 ? .56 - (t - 19) / 4 * .16 : t >= 23 || t < 2 ? .4 - (t >= 23 ? t - 23 : t + 1) / 3 * .25 : t < 5 ? .15 - (t - 2) / 3 * .07 : .08 + (t - 5) / 2 * .17;
}
function a(e) {
	let t = [];
	for (let n of e) {
		let e = n.ring, r = n.ground ?? 0;
		if (!(e.length < 4)) for (let i = 0; i < e.length - 1; i++) {
			let [a, o] = e[i], [s, c] = e[i + 1], l = n.cut?.[i], u = n.cut?.[i === 0 ? e.length - 2 : i - 1];
			!l && !u && t.push(a, o, r, a, o, n.height + r), l || t.push(a, o, n.height + r, s, c, n.height + r);
		}
	}
	return new Float32Array(t);
}
export { r as a, n as i, t as n, i as r, a as t };
