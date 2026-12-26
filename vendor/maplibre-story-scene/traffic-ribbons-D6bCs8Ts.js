function e(e, t, n) {
	let r = Math.max(e, 0), i = r > 0 ? Math.min(18, Math.max(8, 1e3 / r)) : 18, a = Math.min(1, r * i / 1e3), o = n > 0 ? Math.min(1, Math.max(.2, t / n)) : 1;
	return {
		share: Math.round(a * 1e3) / 1e3,
		pace: Math.round(o * 1e3) / 1e3,
		slot: Math.round(i * 10) / 10
	};
}
function t(t, n, r, i) {
	let a = n.get(r);
	if (!a) return null;
	let o = Math.floor((i - t.t0) / t.step);
	return o < 0 || o >= t.n ? null : e(a.dens[o], a.speed[o] > 0 ? a.speed[o] : a.free_kmh, a.free_kmh);
}
function n(e) {
	return new Map(e.edges.map((e) => [e.id, e]));
}
var r = 8, i = (e) => {
	let t = Math.sin((e + 1) * 127.1) * 43758.5453;
	return t - Math.floor(t);
};
function a(e) {
	let t = [], n = [], r = [], a = [], o = [], s = [], c = [], l = [];
	return e.forEach((e, u) => {
		let d = e.coords, f = 0;
		for (let p = 0; p < d.length - 1; p++) {
			let [m, h] = d[p], [g, _] = d[p + 1], v = g - m, y = _ - h, b = Math.hypot(v, y);
			if (b < .5) continue;
			let x = y / b, S = -v / b, C = (e.z?.[p] ?? 0) + .4, w = (e.z?.[p + 1] ?? 0) + .4, T = t.length / 3;
			for (let [l, d, p, v, y] of [
				[
					m,
					h,
					C,
					f,
					0
				],
				[
					m,
					h,
					C,
					f,
					1
				],
				[
					g,
					_,
					w,
					f + b,
					0
				],
				[
					g,
					_,
					w,
					f + b,
					1
				]
			]) t.push(l, d, p), n.push(x, S), r.push(y), a.push(v), o.push(e.lanes), s.push(i(u)), c.push(u);
			l.push(T, T + 1, T + 2, T + 2, T + 1, T + 3), f += b;
		}
	}), {
		positions: new Float32Array(t),
		normals: new Float32Array(n),
		across: new Float32Array(r),
		along: new Float32Array(a),
		lanes: new Float32Array(o),
		seeds: new Float32Array(s),
		edge: new Uint32Array(c),
		index: new Uint32Array(l),
		vertices: t.length / 3,
		triangles: l.length / 3
	};
}
function o(e, i, a = .5) {
	let { t0: o, step: s, n: c } = e, l = e.edges.length, u = n(e), d = new Float32Array(l * c), f = new Float32Array(l * c), p = new Float32Array(l * c), m = new Float32Array(l * c), h = new Float32Array(l * (c + 1));
	return e.edges.forEach((n, l) => {
		for (let g = 0; g < c; g++) {
			let _ = 0, v = 0;
			for (let e = Math.max(0, g - 2); e <= Math.min(c - 1, g + 2); e++) _ += n.flow[e] ?? 0, v++;
			let y = v ? _ / v : 0, b = 0, x = 0;
			for (let e = Math.max(0, g - 2); e <= Math.min(c - 1, g + 2); e++) {
				let t = n.speed[e] ?? 0, r = Math.max(n.flow[e] ?? 0, .001);
				t > 0 && n.free_kmh > 0 && (b += r * (n.free_kmh / t), x += r);
			}
			d[l * c + g] = x > 0 ? Math.max(1, b / x) : 0, f[l * c + g] = i > 0 ? Math.min(1, Math.max(0, y / i)) ** a : 0;
			let S = t(e, u, n.id, o + (g + .5) * s);
			p[l * c + g] = S ? Math.min(1, S.share * r / S.slot) : 0;
			let C = (S ? S.pace : 1) * n.free_kmh / 3.6;
			m[l * c + g] = C, h[l * (c + 1) + g + 1] = h[l * (c + 1) + g] + C * s;
		}
	}), {
		t0: o,
		step: s,
		n: c,
		edges: l,
		fullFlow: i,
		gain: f,
		fill: p,
		speed: m,
		dist: h,
		load: d
	};
}
function s(e, t, n, r) {
	let i = e.t0 + e.n * e.step;
	if (!(t >= e.t0 && t <= i) || e.n < 1) return !1;
	let a = Math.min(e.n - 1, Math.floor((t - e.t0) / e.step)), o = (t - e.t0) / e.step - .5, s = Math.min(e.n - 1, Math.max(0, Math.floor(o))), c = Math.min(e.n - 1, s + 1), l = Math.min(1, Math.max(0, o - s)), u = t - (e.t0 + a * e.step);
	for (let t = 0; t < e.edges; t++) {
		let i = t * e.n, o = t * 4;
		n[o] = e.gain[i + s] + (e.gain[i + c] - e.gain[i + s]) * l, n[o + 1] = e.fill[i + s] + (e.fill[i + c] - e.fill[i + s]) * l, n[o + 2] = e.dist[t * (e.n + 1) + a] + e.speed[i + a] * u, n[o + 3] = e.load[i + a], r && (n[o] *= r[t], n[o + 1] *= r[t]);
	}
	return !0;
}
function c(e, t, n) {
	for (let r = 0; r < t.length; r++) {
		let i = t[r] * 4, a = r * 4;
		n[a] = e[i], n[a + 1] = e[i + 1], n[a + 2] = e[i + 2], n[a + 3] = e[i + 3];
	}
}
function l(e, t, n = 12, r = 25) {
	let i = Math.cos(r * Math.PI / 180), a = /* @__PURE__ */ new Map(), o = [], s = (e, t) => `${e},${t}`;
	for (let e of t) for (let t = 0; t < e.length - 1; t++) {
		let [r, i] = e[t], [c, l] = e[t + 1];
		if (Math.hypot(c - r, l - i) < .5) continue;
		let u = o.length / 4;
		o.push(r, i, c, l);
		let d = Math.floor((Math.min(r, c) - n) / 60), f = Math.floor((Math.max(r, c) + n) / 60), p = Math.floor((Math.min(i, l) - n) / 60), m = Math.floor((Math.max(i, l) + n) / 60);
		for (let e = d; e <= f; e++) for (let t = p; t <= m; t++) {
			let n = s(e, t), r = a.get(n);
			r ? r.push(u) : a.set(n, [u]);
		}
	}
	let c = (e, t, r, c) => {
		let l = (e + r) / 2, u = (t + c) / 2, d = Math.hypot(r - e, c - t), f = a.get(s(Math.floor(l / 60), Math.floor(u / 60)));
		if (!f || d < 1e-6) return !1;
		let p = (r - e) / d, m = (c - t) / d;
		for (let e of f) {
			let t = o[e * 4], r = o[e * 4 + 1], a = o[e * 4 + 2] - t, s = o[e * 4 + 3] - r, c = Math.hypot(a, s);
			if (Math.abs((p * a + m * s) / c) < i) continue;
			let d = Math.min(1, Math.max(0, ((l - t) * a + (u - r) * s) / (c * c)));
			if (Math.hypot(l - (t + a * d), u - (r + s * d)) <= n) return !0;
		}
		return !1;
	}, l = [];
	for (let t of e) {
		let e = t.coords, n = 0, r = (r) => {
			r > n && l.push({
				...t,
				coords: e.slice(n, r + 1),
				z: t.z?.slice(n, r + 1)
			});
		};
		for (let t = 0; t < e.length - 1; t++) c(e[t][0], e[t][1], e[t + 1][0], e[t + 1][1]) && (r(t), n = t + 1);
		r(e.length - 1);
	}
	return l;
}
var u = /* @__PURE__ */ new WeakMap();
function d(e, t, n) {
	if (!t) return;
	let r = u.get(e);
	r || (r = /* @__PURE__ */ new Map(), u.set(e, r));
	let i = `${t.id}:${n}`, a = r.get(i);
	if (a) return a;
	let o = Math.max(1, ...Object.values(t.edges)), s = new Float32Array(e.edges.length);
	return e.edges.forEach((e, r) => {
		let i = t.edges[e.id];
		s[r] = i ? Math.max(.3, Math.sqrt(i / o)) : n;
	}), r.set(i, s), s;
}
export { d as a, s as i, a as n, o, l as r, c as s, r as t };
