var e = [
	5,
	10,
	20
], t = [
	5,
	10,
	20,
	40,
	80
], n = .25, r = [
	"terrain",
	"m",
	"l",
	"ua",
	"globfp",
	"unknown"
], i = {
	light: {
		terrain: "#d8d3c7",
		m: "#0072b2",
		l: "#56b4e9",
		ua: "#e69f00",
		globfp: "#cc79a7",
		unknown: "#9aa0a8"
	},
	dark: {
		terrain: "#3b4150",
		m: "#3d9bd6",
		l: "#8fd0f5",
		ua: "#f0b53a",
		globfp: "#dd97bd",
		unknown: "#6c7385"
	}
}, a = (t) => {
	let n = Number(t);
	return e.includes(n) ? n : 10;
};
function o(e, t) {
	return Math.max(t, e >= 15.5 ? 5 : e >= 14.5 ? 10 : e >= 13.5 ? 20 : e >= 12.5 ? 40 : 80);
}
var s = (e, t) => typeof e == "number" && Number.isFinite(e) && e > 0 && (t === "m" || t === "l" || t === "ua" || t === "globfp") ? t : "unknown", c = (e, t) => t === "unknown" || e === null ? 9 : e, l = (e, t) => Math.max(1, Math.round(e / t)), u = 32768, d = (e, t) => (t + u) * 65536 + (e + u), f = (e) => [e % 65536 - u, Math.floor(e / 65536) - u];
function p(e, t) {
	let n = e.cls !== "unknown";
	if (n !== (t.cls !== "unknown")) return n;
	let r = e.h ?? 0, i = t.h ?? 0;
	return r === i ? e.id < t.id : r > i;
}
function m(e, t = 5) {
	let n = [], r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = [];
	for (let o of e) {
		let e = r.get(o.id);
		e === void 0 && (e = n.length, r.set(o.id, e), n.push({
			id: o.id,
			h: typeof o.h == "number" && Number.isFinite(o.h) ? o.h : null,
			cls: s(o.h, o.src)
		}));
		let c = Infinity, l = -Infinity;
		for (let e of o.rings) for (let t of e) t[1] < c && (c = t[1]), t[1] > l && (l = t[1]);
		if (l > c) for (let r = Math.ceil(c / t - .5); (r + .5) * t < l; r += 1) {
			let s = (r + .5) * t;
			a.length = 0;
			for (let e of o.rings) for (let t = 0, n = e.length - 1; t < e.length; n = t++) {
				let [r, i] = e[t], [o, c] = e[n];
				i > s != c > s && a.push(r + (s - i) * (o - r) / (c - i));
			}
			a.sort((e, t) => e - t);
			for (let o = 0; o + 1 < a.length; o += 2) for (let s = Math.ceil(a[o] / t - .5); (s + .5) * t < a[o + 1]; s += 1) {
				let t = d(s, r), a = i.get(t);
				(a === void 0 || a !== e && p(n[e], n[a])) && i.set(t, e);
			}
		}
	}
	return {
		size: t,
		cells: i,
		buildings: n
	};
}
function h(e, t, r = n) {
	let i = Math.round(t / e.size);
	if (i <= 1) return e;
	let a = /* @__PURE__ */ new Map();
	for (let [t, n] of e.cells) {
		let [e, r] = f(t), o = d(Math.floor(e / i), Math.floor(r / i)), s = a.get(o);
		s ? s.push(n) : a.set(o, [n]);
	}
	let o = r * i * i, s = /* @__PURE__ */ new Map();
	for (let [t, n] of a) {
		if (n.length < o) continue;
		let r = /* @__PURE__ */ new Map();
		for (let e of n) r.set(e, (r.get(e) ?? 0) + 1);
		let i = -1, a = 0;
		for (let [t, n] of r) (n > a || n === a && p(e.buildings[t], e.buildings[i])) && (i = t, a = n);
		s.set(t, i);
	}
	return {
		size: t,
		cells: s,
		buildings: e.buildings
	};
}
var g = (e, t) => `${e},${t}`;
function _(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of [...e.cells.keys()].sort((e, t) => e - t)) {
		let [r, i] = f(n), a = g(Math.floor(r / 64), Math.floor(i / 64)), o = t.get(a);
		o || t.set(a, o = []), o.push(r, i, e.cells.get(n));
	}
	return new Map([...t].map(([e, t]) => [e, Int32Array.from(t)]));
}
function v(e, t, n, r, i = 4) {
	let a = n * 64, o = Math.floor(e / a), s = Math.floor(t / a), c = [];
	for (let e = s - i; e <= s + i; e += 1) for (let t = o - i; t <= o + i; t += 1) t * a < r.x1 && (t + 1) * a > r.x0 && e * a < r.y1 && (e + 1) * a > r.y0 && c.push([t, e]);
	return c;
}
function y(e) {
	let t = Infinity;
	for (let n = 0; n < e.h.length; n += 1) e.h[n] < t && (t = e.h[n]);
	return {
		ground: (t, n) => {
			let r = (t - e.x0) / e.step, i = (n - e.y0) / e.step;
			if (!(r >= 0 && i >= 0 && r <= e.nx - 1 && i <= e.ny - 1)) return null;
			let a = Math.min(e.nx - 2, Math.floor(r)), o = Math.min(e.ny - 2, Math.floor(i)), s = r - a, c = i - o, l = o * e.nx + a, u = (e.h[l] * (1 - s) + e.h[l + 1] * s) * (1 - c) + (e.h[l + e.nx] * (1 - s) + e.h[l + e.nx + 1] * s) * c;
			return Number.isNaN(u) ? null : u;
		},
		floor: Number.isFinite(t) ? t : 0
	};
}
function b(e, t, n, r) {
	let i = Math.ceil((e.x1 - e.x0) / t) + 1, a = Math.ceil((e.y1 - e.y0) / t) + 1, o = new Float32Array(i * a);
	for (let s = 0; s < a; s += 1) for (let a = 0; a < i; a += 1) {
		let [c, l] = n.toLngLat(e.x0 + a * t, e.y0 + s * t), u = r(c, l);
		o[s * i + a] = u === null || !Number.isFinite(u) ? NaN : u;
	}
	return {
		x0: e.x0,
		y0: e.y0,
		step: t,
		nx: i,
		ny: a,
		h: o
	};
}
function x(e) {
	let t = (e) => (180 + e) / 360, n = (e) => (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e * Math.PI / 360))) / 360, r = t(e[0]), i = n(e[1]), a = 1 / (2 * Math.PI * 6371008.8 * Math.cos(e[1] * Math.PI / 180));
	return {
		toLocal: (e, o) => [(t(e) - r) / a, -(n(o) - i) / a],
		toLngLat: (e, t) => [(r + e * a) * 360 - 180, 360 / Math.PI * Math.atan(Math.exp((180 - (i - t * a) * 360) * Math.PI / 180)) - 90]
	};
}
function S(e, n) {
	let [r, i] = n.toLocal(e[0], e[1]), [a, o] = n.toLocal(e[2], e[3]), s = t[t.length - 1];
	return {
		x0: Math.floor(r / s) * s,
		y0: Math.floor(i / s) * s,
		x1: Math.ceil(a / s) * s,
		y1: Math.ceil(o / s) * s
	};
}
var C = () => ({
	terrain: 0,
	m: 0,
	l: 0,
	ua: 0,
	globfp: 0,
	unknown: 0
});
function w(e, t, n, r, i, a) {
	let { bounds: o } = r, s = (/* @__PURE__ */ new Int16Array(4096)).fill(-1), u = [], d = C(), f = C(), p = 0;
	for (let i = 0; i < 64; i += 1) for (let a = 0; a < 64; a += 1) {
		let c = t * 64 + a, l = n * 64 + i, d = (c + .5) * e, m = (l + .5) * e;
		if (d < o.x0 || d >= o.x1 || m < o.y0 || m >= o.y1) continue;
		let h = r.ground(d, m);
		h === null && (p += 1);
		let g = h === null ? 0 : Math.max(0, Math.min(32e3, Math.floor((h - r.floor) * r.exaggeration / e)));
		s[i * 64 + a] = g, u.push(c * e, l * e, 0, (g + 1) * e), f.terrain += g + 1;
	}
	d.terrain = u.length / 4;
	let m = {
		m: [],
		l: [],
		ua: [],
		globfp: [],
		unknown: []
	};
	for (let r = 0; i && r < i.length; r += 3) {
		let o = i[r], u = i[r + 1], p = a[i[r + 2]], h = s[(u - n * 64) * 64 + (o - t * 64)];
		if (h < 0 || !p) continue;
		let g = l(c(p.h, p.cls), e);
		m[p.cls].push(o * e, u * e, (h + 1) * e, g * e), d[p.cls] += 1, f[p.cls] += g;
	}
	return {
		key: `${e}:${g(t, n)}`,
		size: e,
		flat: p,
		instances: d,
		cubes: f,
		data: {
			terrain: Float32Array.from(u),
			m: Float32Array.from(m.m),
			l: Float32Array.from(m.l),
			ua: Float32Array.from(m.ua),
			globfp: Float32Array.from(m.globfp),
			unknown: Float32Array.from(m.unknown)
		}
	};
}
function T(e) {
	let t = C(), n = C(), i = 0, a = 0;
	for (let o of e) {
		i += o.flat;
		for (let e of r) t[e] += o.instances[e], n[e] += o.cubes[e], a += o.instances[e];
	}
	return {
		instances: t,
		cubes: n,
		total: a,
		flat: i
	};
}
function E(e, t, n) {
	let r = 0;
	for (let n of e) r += n.data[t].length;
	let i = n && n.length >= r ? n : new Float32Array(Math.max(Math.ceil(r * 1.25), 1024)), a = 0;
	for (let n of e) i.set(n.data[t], a), a += n.data[t].length;
	return {
		array: i,
		count: r / 4
	};
}
var D = (e) => e * 4 * 4;
function O(e) {
	let t = {
		m: 0,
		l: 0,
		ua: 0,
		globfp: 0,
		unknown: 0
	};
	for (let n of e) t[n.cls] += 1;
	return t;
}
var k = /* @__PURE__ */ new Set();
function A(e) {
	for (let e of k) e();
}
export { v as _, _ as a, h as c, x as d, o as f, A as g, b as h, w as i, y as l, m, r as n, g as o, E as p, S as r, O as s, i as t, D as u, T as v, a as y };
