var e = {
	enabled: !1,
	count: 320,
	seed: 16,
	speed: 11,
	maxSpeed: 17,
	minHeight: 45,
	maxHeight: 150,
	radius: 700,
	perception: 28,
	spacing: 9,
	separation: 1.6,
	alignment: 1,
	cohesion: .8,
	pull: .5,
	leg: 25,
	reach: 1500,
	predator: !0,
	predatorRadius: 110,
	size: 4,
	color: "#14161b",
	flapHz: 3.2,
	anchors: "gbif-a",
	minZoom: 12.5
};
function t(t) {
	let n = t?.fx?.crows;
	return n && typeof n == "object" && !Array.isArray(n) ? {
		...e,
		...n
	} : { ...e };
}
function n(e) {
	let t = e >>> 0;
	return () => {
		t = t + 1831565813 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
var r = /(Corvus frugilegus|Coloeus monedula|Corvus monedula) \((\d+)\)/g;
function i(e) {
	if (typeof e != "string") return 0;
	let t = 0;
	for (let n of e.matchAll(r)) t += Number(n[2]);
	return t;
}
function a(e, t) {
	let n = [];
	for (let r of e) {
		let e = i(r.properties?.top);
		if (!e || r.geometry?.type !== "Polygon") continue;
		let a = r.geometry.coordinates[0];
		if (!a?.length) continue;
		let o = a.length > 1 && a[0][0] === a[a.length - 1][0] && a[0][1] === a[a.length - 1][1] ? a.slice(0, -1) : a, [s, c] = t(o.reduce((e, t) => e + t[0], 0) / o.length, o.reduce((e, t) => e + t[1], 0) / o.length);
		n.push({
			x: s,
			y: c,
			w: e
		});
	}
	return n.sort((e, t) => t.w - e.w || e.x - t.x);
}
var o = (e, t) => e.filter((e) => Math.hypot(e.x, e.y) <= t);
function s(e, t, n) {
	if (!e.length) return [0, 0];
	let r = e[Math.floor(Math.max(0, t) / Math.max(1, n)) % e.length];
	return [r.x, r.y];
}
var c = 1 / 30;
function l(e, t) {
	let r = n(e.seed), i = Math.max(0, Math.floor(e.count)), a = new Float32Array(i * 3), o = new Float32Array(i * 3), [c, l] = s(t, 0, 1);
	for (let t = 0; t < i; t++) {
		let n = r() * Math.PI * 2, i = Math.sqrt(r()) * 120, s = r() * Math.PI * 2;
		a[t * 3] = c + Math.cos(n) * i, a[t * 3 + 1] = l + Math.sin(n) * i, a[t * 3 + 2] = e.minHeight + r() * (e.maxHeight - e.minHeight), o[t * 3] = Math.cos(s) * e.speed, o[t * 3 + 1] = Math.sin(s) * e.speed, o[t * 3 + 2] = (r() - .5) * 2;
	}
	return {
		n: i,
		pos: a,
		vel: o,
		t: 0,
		steps: 0
	};
}
function u(e, t, n, r = null) {
	let { n: i, pos: a, vel: o } = e, l = c, u = t.perception, d = u * u, f = t.spacing * t.spacing, p = /* @__PURE__ */ new Map(), m = (e, t) => (e + 32768) * 65536 + (t + 32768);
	for (let e = 0; e < i; e++) {
		let t = m(Math.floor(a[e * 3] / u), Math.floor(a[e * 3 + 1] / u)), n = p.get(t);
		n ? n.push(e) : p.set(t, [e]);
	}
	let [h, g] = s(n, e.t, t.leg), _ = (t.minHeight + t.maxHeight) / 2, v = new Float32Array(o);
	for (let e = 0; e < i; e++) {
		let n = a[e * 3], i = a[e * 3 + 1], s = a[e * 3 + 2], c = 0, y = 0, b = 0, x = 0, S = 0, C = 0, w = 0, T = 0, E = 0, D = 0, O = Math.floor(n / u), k = Math.floor(i / u);
		for (let t = -1; t <= 1; t++) for (let r = -1; r <= 1; r++) {
			let l = p.get(m(O + t, k + r));
			if (l) for (let t of l) {
				if (t === e) continue;
				let r = a[t * 3] - n, l = a[t * 3 + 1] - i, u = a[t * 3 + 2] - s, p = r * r + l * l + u * u;
				if (!(p > d) && (D++, x += o[t * 3], S += o[t * 3 + 1], C += o[t * 3 + 2], w += r, T += l, E += u, p < f && p > 1e-6)) {
					let e = 1 / p;
					c -= r * e, y -= l * e, b -= u * e;
				}
			}
		}
		let A = 0, j = 0, M = 0;
		D && (A += t.separation * c * 40 + t.alignment * (x / D - o[e * 3]) * .6 + t.cohesion * (w / D) * .08, j += t.separation * y * 40 + t.alignment * (S / D - o[e * 3 + 1]) * .6 + t.cohesion * (T / D) * .08, M += t.separation * b * 40 + t.alignment * (C / D - o[e * 3 + 2]) * .6 + t.cohesion * (E / D) * .08);
		let N = h - n, P = g - i, F = Math.hypot(N, P);
		if (F > .001) {
			let e = t.pull * (F > t.radius ? 3 : F / t.radius);
			A += N / F * e * 2, j += P / F * e * 2;
		}
		if (s < t.minHeight ? M += (t.minHeight - s) * .5 : s > t.maxHeight && (M -= (s - t.maxHeight) * .5), M += (_ - s) * .004, r) {
			let e = n - r[0], a = i - r[1], o = Math.hypot(e, a);
			if (o < t.predatorRadius && o > .001) {
				let n = (1 - o / t.predatorRadius) * 30;
				A += e / o * n, j += a / o * n, M += n * .3;
			}
		}
		let I = o[e * 3] + A * l, L = o[e * 3 + 1] + j * l, R = (o[e * 3 + 2] + M * l) * .98, z = Math.hypot(I, L, R), B = t.speed * .6;
		if (z > t.maxSpeed) {
			let e = t.maxSpeed / z;
			I *= e, L *= e, R *= e;
		} else if (z < B && z > 1e-6) {
			let e = B / z;
			I *= e, L *= e, R *= e;
		}
		v[e * 3] = I, v[e * 3 + 1] = L, v[e * 3 + 2] = R;
	}
	let y = new Float32Array(a);
	for (let e = 0; e < i * 3; e++) y[e] += v[e] * l;
	return {
		n: i,
		pos: y,
		vel: v,
		t: e.t + l,
		steps: e.steps + 1
	};
}
function d(e, t, n, r, i = null) {
	let a = Math.max(0, Math.floor(n / c + 1e-6)), o = r && r.steps <= a && r.n === Math.floor(e.count) ? r : l(e, t), s = Math.min(a, o.steps + 18e3);
	for (; o.steps < s;) o = u(o, e, t, i);
	return o;
}
export { d as a, t as i, l as n, n as o, a as r, o as s, e as t };
