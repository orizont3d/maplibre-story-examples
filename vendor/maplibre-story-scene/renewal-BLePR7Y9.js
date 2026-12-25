var e = {
	enabled: !1,
	range: 380,
	classes: ["river"],
	steps: 3,
	tread: 2.4,
	rise: .3,
	slope: 3,
	reeds: 1.3,
	reedShare: .6,
	grass: "#6b7f3e",
	stone: "#a8a296",
	reed: "#a39a62"
}, t = {
	enabled: !1,
	range: 320,
	fromZoom: 17.5,
	classes: [
		"primary",
		"secondary",
		"tertiary"
	],
	width: 1.6,
	height: .1,
	plants: .55,
	period: 16,
	length: 8,
	share: .7,
	bed: "#7c7a5a",
	plant: "#6f7d3c",
	gravel: "#9b9386"
};
function n(t) {
	return {
		...e,
		...t?.riverBanks ?? {}
	};
}
function r(e) {
	return {
		...t,
		...e?.rainGardens ?? {}
	};
}
var i = {
	grass: 0,
	stone: 1,
	blades: 2,
	bed: 3
}, a = () => ({
	pos: [],
	nrm: [],
	mat: []
}), o = (e) => ({
	positions: new Float32Array(e.pos),
	normals: new Float32Array(e.nrm),
	mat: new Float32Array(e.mat),
	count: e.pos.length / 3
});
function s(e, t, n, r, i) {
	for (let a of [
		0,
		1,
		2,
		2,
		1,
		3
	]) {
		let o = t[a];
		e.pos.push(o[0], o[1], o[2]), e.nrm.push(...n), e.mat.push(r, o[3], o[4], i);
	}
}
function c(e, t) {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
}
function l(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = e[(n + 1) % e.length];
		t += r[0] * i[1] - i[0] * r[1];
	}
	return t / 2;
}
function u(e) {
	let t = [[0, 0]];
	for (let n = 0; n < e.steps; n++) {
		let r = e.rise * (n + .5);
		t.push([n * e.tread, r], [(n + 1) * e.tread, r]);
	}
	return t.push([e.steps * e.tread + e.slope, 0]), t;
}
function d(e, t) {
	let n = e.length, r = [];
	for (let i = 0; i < n; i++) {
		let a = e[i], o = e[(i + 1) % n], s = Math.hypot(o[0] - a[0], o[1] - a[1]) || 1;
		r.push([(o[1] - a[1]) / s * t, -(o[0] - a[0]) / s * t]);
	}
	return e.map((e, t) => {
		let i = r[(t - 1 + n) % n], a = r[t], o = i[0] + a[0], s = i[1] + a[1], c = Math.hypot(o, s);
		if (c < 1e-6) return a;
		o /= c, s /= c;
		let l = Math.max(.5, o * a[0] + s * a[1]);
		return [o / l, s / l];
	});
}
function f(e, t) {
	let n = a(), r = u(t), f = .05;
	for (let a of e) {
		let e = a.coords;
		if (e.length < 3) continue;
		let o = (l(e) > 0 ? 1 : -1) * (a.hole ? -1 : 1), u = d(e, o), p = 0;
		for (let l = 0; l < e.length; l++) {
			let d = (l + 1) % e.length, m = e[l], h = e[d], g = Math.hypot(h[0] - m[0], h[1] - m[1]);
			if (g < .05 || a.keep?.[l] === !1) {
				p += g;
				continue;
			}
			let _ = (a.z?.[l] ?? 0) + f, v = (a.z?.[d] ?? 0) + f, y = (e, t, n) => {
				let r = e === 0 ? m : h, i = u[e === 0 ? l : d];
				return [
					r[0] + i[0] * t,
					r[1] + i[1] * t,
					(e === 0 ? _ : v) + n,
					e === 0 ? p : p + g,
					t + n
				];
			}, b = [(h[1] - m[1]) / g * o, -(h[0] - m[0]) / g * o];
			for (let e = 0; e < r.length - 1; e++) {
				let [t, o] = r[e], [c, l] = r[e + 1];
				if (t === c) s(n, [
					y(0, t, o),
					y(0, t, l),
					y(1, t, o),
					y(1, t, l)
				], [
					-b[0],
					-b[1],
					0
				], i.stone, a.seed);
				else {
					let e = l - o, r = c - t, u = Math.hypot(e, r), d = r / u, f = -e / u;
					s(n, [
						y(0, t, o),
						y(0, c, l),
						y(1, t, o),
						y(1, c, l)
					], [
						b[0] * f,
						b[1] * f,
						d
					], i.grass, a.seed);
				}
			}
			if (t.reeds > 0) {
				let e = .6, o = r[1][1], l = Math.floor(p / 6), u = Math.floor((p + g) / 6);
				for (let r = l; r <= u; r++) {
					if (c(r, a.seed * 97) >= t.reedShare) continue;
					let l = Math.max(p, r * 6), u = Math.min(p + g, (r + 1) * 6);
					if (u - l < .2) continue;
					let d = (l - p) / g, f = (u - p) / g, m = (t, n) => {
						let r = y(0, e, o), i = y(1, e, o);
						return [
							r[0] + (i[0] - r[0]) * t,
							r[1] + (i[1] - r[1]) * t,
							r[2] + (i[2] - r[2]) * t + n,
							l + (u - l) * ((t - d) / Math.max(f - d, 1e-6)),
							n
						];
					};
					s(n, [
						m(d, 0),
						m(d, t.reeds),
						m(f, 0),
						m(f, t.reeds)
					], [
						-b[0],
						-b[1],
						0
					], i.blades, a.seed);
				}
			}
			p += g;
		}
	}
	return o(n);
}
function p(e, t, n) {
	let r = [];
	for (let i = 0; i * n.period < e; i++) {
		if (c(i, t * 131) >= n.share) continue;
		let a = i * n.period + 1.5 + 2 * c(i, t * 7), o = Math.min(a + n.length * (1 + .4 * c(i, t * 13)), (i + 1) * n.period - .5, e - 1);
		o - a > 2 && r.push([a, o]);
	}
	return r;
}
function m(e, t, n = .12) {
	let r = a();
	for (let a of e) {
		let e = a.coords, o = a.width / 2;
		if (o < 3 || e.length < 2) continue;
		let c = [], l = 0;
		for (let t = 0; t < e.length - 1; t++) {
			let n = Math.hypot(e[t + 1][0] - e[t][0], e[t + 1][1] - e[t][1]);
			c.push(n), l += n;
		}
		for (let u of [-1, 1]) {
			let d = p(l, a.seed + (u > 0 ? .5 : 0), t);
			if (!d.length) continue;
			let f = u * (o - t.width), m = u * (o - .04), h = u * (o - t.width / 2), g = 0;
			for (let l = 0; l < e.length - 1; l++) {
				let p = c[l];
				if (p < .05) continue;
				let [_, v] = e[l], [y, b] = e[l + 1], x = (y - _) / p, S = (b - v) / p, C = -S, w = x, T = (a.z?.[l] ?? 0) + n, E = (a.z?.[l + 1] ?? 0) + n;
				for (let [e, n] of d) {
					let c = Math.max(e, g), l = Math.min(n, g + p);
					if (l - c < .05) continue;
					let d = (e, n, r) => {
						let i = (e - g) / p;
						return [
							_ + x * (e - g) + C * n,
							v + S * (e - g) + w * n,
							T + (E - T) * i + r,
							e,
							Math.abs(n) - (o - t.width)
						];
					}, y = t.height;
					if (s(r, [
						d(c, f, y),
						d(c, m, y),
						d(l, f, y),
						d(l, m, y)
					], [
						0,
						0,
						1
					], i.bed, a.seed), s(r, [
						d(c, f, 0),
						d(c, f, y),
						d(l, f, 0),
						d(l, f, y)
					], [
						-u * C,
						-u * w,
						0
					], i.stone, a.seed), t.plants > 0) {
						let e = (e, t) => {
							let n = d(e, h, y + t);
							return n[4] = t, n;
						};
						s(r, [
							e(c + .3, 0),
							e(c + .3, t.plants),
							e(Math.max(c + .3, l - .3), 0),
							e(Math.max(c + .3, l - .3), t.plants)
						], [
							-u * C,
							-u * w,
							0
						], i.blades, a.seed);
					}
				}
				g += p;
			}
		}
	}
	return o(r);
}
export { r as a, m as i, e as n, n as o, f as r, t };
