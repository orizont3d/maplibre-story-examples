import { t as e } from "./car-lift-ea_0ExPc.js";
var t = 110540, n = (e) => 111320 * Math.cos(e * Math.PI / 180);
function r(e) {
	let t = e.slice().sort((e, t) => e[0] - t[0] || e[1] - t[1]), n = (e, t, n) => (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]), r = [], i = [];
	for (let e of t) {
		for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], e) <= 0;) r.pop();
		r.push(e);
	}
	for (let e = t.length - 1; e >= 0; e--) {
		let r = t[e];
		for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], r) <= 0;) i.pop();
		i.push(r);
	}
	let a = r.slice(0, -1).concat(i.slice(0, -1)), o = (e) => {
		let t = Math.cos(e), n = Math.sin(e), r = Infinity, i = -Infinity, o = Infinity, s = -Infinity;
		for (let [e, c] of a) {
			let a = e * t + c * n, l = -e * n + c * t;
			r = Math.min(r, a), i = Math.max(i, a), o = Math.min(o, l), s = Math.max(s, l);
		}
		return {
			u0: r,
			u1: i,
			v0: o,
			v1: s
		};
	}, s = 0, c = Infinity;
	for (let e = 0; e < a.length; e++) {
		let [t, n] = a[e], [r, i] = a[(e + 1) % a.length];
		if (Math.hypot(r - t, i - n) < 1e-9) continue;
		let l = Math.atan2(i - n, r - t), u = o(l), d = (u.u1 - u.u0) * (u.v1 - u.v0);
		d < c - 1e-9 && (c = d, s = l);
	}
	let l = o(s);
	for (l.v1 - l.v0 > l.u1 - l.u0 && (s += Math.PI / 2, l = o(s)); s > Math.PI / 2;) s -= Math.PI;
	for (; s <= -Math.PI / 2;) s += Math.PI;
	l = o(s);
	let u = Math.cos(s), d = Math.sin(s), f = (l.u0 + l.u1) / 2, p = (l.v0 + l.v1) / 2;
	return {
		angle: s,
		centre: [f * u - p * d, f * d + p * u],
		size: [l.u1 - l.u0, l.v1 - l.v0]
	};
}
function i(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
var a = (e, t, n) => i(e, t, n[0]) && !n.slice(1).some((n) => i(e, t, n));
function o(e, t, n, r, i, a) {
	let o = i - n, s = a - r, c = o * o + s * s, l = c > 0 ? Math.max(0, Math.min(1, ((e - n) * o + (t - r) * s) / c)) : 0;
	return Math.hypot(e - n - l * o, t - r - l * s);
}
function s(e, t, n) {
	let r = Infinity;
	for (let i of n) for (let n of i) for (let i = 1; i < n.length; i++) r = Math.min(r, o(e, t, n[i - 1][0], n[i - 1][1], n[i][0], n[i][1]));
	return r;
}
function c(e, t, n) {
	let r = Infinity;
	for (let i of n) {
		if (a(e, t, i)) return 0;
		r = Math.min(r, s(e, t, [i]));
	}
	return r;
}
function l(e) {
	let r = n(e[1]);
	return {
		to: (n) => [(n[0] - e[0]) * r, (n[1] - e[1]) * t],
		from: (n) => [e[0] + n[0] / r, e[1] + n[1] / t]
	};
}
var u = {
	rim: 0,
	solitary: 0,
	step: 9,
	side: 3.5,
	cross: 3,
	groups: 4,
	perGroup: 4,
	padClear: 14,
	buildingClear: 3,
	edgeClear: 2.5,
	seed: 8
};
function d(e, t, n = 3) {
	let i = e.flatMap((e) => e[0]);
	if (i.length < 3) return [];
	let o = r(i), c = Math.cos(o.angle), l = Math.sin(o.angle), [u, d] = o.size, f = (e, t) => [o.centre[0] + e * c - t * l, o.centre[1] + e * l + t * c], p = [], m = d * (.08 + .06 * S(1, 2, t.seed)), h = S(3, 4, t.seed) * Math.PI;
	p.push(Array.from({ length: Math.ceil(u) + 1 }, (e, t) => {
		let n = -u / 2 + t;
		return f(n, m * Math.sin(n / u * 2 * Math.PI + h));
	}));
	for (let e = 0; e < t.cross; e++) {
		let n = -u / 2 + u * (e + 1) / (t.cross + 1) + (S(e, 5, t.seed) - .5) * u * .08, r = (S(e, 6, t.seed) - .5) * .5, i = (S(e, 7, t.seed) - .5) * d * .25;
		p.push(Array.from({ length: Math.ceil(d) + 1 }, (e, t) => {
			let a = -d / 2 + t, o = a / (d / 2);
			return f(n + a * r + i * (1 - o * o), a);
		}));
	}
	let g = [];
	for (let t of p) {
		let r = [], i = () => {
			r.length > 12 && g.push(r), r = [];
		};
		for (let o of t) e.some((e) => a(o[0], o[1], e)) && s(o[0], o[1], e) >= n ? r.push(o) : i();
		i();
	}
	return g;
}
function f(e, t, n, r, i = []) {
	let o = [], l = n.step * .6;
	if (n.rim && n.rim > 0) return p(e, t, n, r, i);
	let u = (u, d) => e.some((e) => a(u, d, e)) && s(u, d, e) >= n.edgeClear && (!r || Math.hypot(u - r[0], d - r[1]) >= n.padClear) && c(u, d, i) >= n.buildingClear && !o.some((e) => Math.hypot(e.x - u, e.y - d) < l) && !t.some((e) => e.some((e) => Math.hypot(e[0] - u, e[1] - d) < n.side * .6));
	t.forEach((e, t) => {
		for (let r = n.step / 2, i = 0; r < e.length - 1; r += n.step, i++) {
			let a = Math.floor(r), s = e[a], c = e[Math.min(a + 1, e.length - 1)], l = c[0] - s[0], d = c[1] - s[1], f = Math.hypot(l, d) || 1, p = -d / f, m = l / f;
			for (let e of [1, -1]) {
				let r = (S(t, i * 2 + +(e > 0), n.seed) - .5) * 1.2, a = s[0] + p * e * (n.side + r * .4) + l / f * r, c = s[1] + m * e * (n.side + r * .4) + d / f * r;
				u(a, c) && o.push({
					x: a,
					y: c,
					i: t * 1e3 + i,
					j: +(e > 0)
				});
			}
		}
	});
	let d = e.flatMap((e) => e[0]), f = d.map((e) => e[0]), m = d.map((e) => e[1]), h = Math.min(...f), g = Math.max(...f), _ = Math.min(...m), v = Math.max(...m), y = 0;
	for (let i = 0; i < 200 && y < n.groups; i++) {
		let c = h + (g - h) * S(i, 11, n.seed), l = _ + (v - _) * S(i, 13, n.seed);
		if (!e.some((e) => a(c, l, e)) || s(c, l, e) < 8 || t.some((e) => e.some((e) => Math.hypot(e[0] - c, e[1] - l) < 10)) || r && Math.hypot(c - r[0], l - r[1]) < n.padClear + 8) continue;
		let d = 0;
		for (let e = 0; e < n.perGroup * 3 && d < n.perGroup; e++) {
			let t = S(i, 20 + e, n.seed) * Math.PI * 2, r = 2.5 + 4 * S(i, 40 + e, n.seed), a = c + Math.cos(t) * r, s = l + Math.sin(t) * r;
			u(a, s) && (o.push({
				x: a,
				y: s,
				i: 9e4 + i,
				j: e
			}), d++);
		}
		d && y++;
	}
	return o;
}
function p(e, t, n, r, i = []) {
	let o = [], l = n.rim ?? 4, u = (u, d, f) => e.some((e) => a(u, d, e)) && s(u, d, e) >= Math.min(n.edgeClear, l * .8) && (!r || Math.hypot(u - r[0], d - r[1]) >= n.padClear) && c(u, d, i) >= n.buildingClear && !o.some((e) => Math.hypot(e.x - u, e.y - d) < f) && !t.some((e) => e.some((e) => Math.hypot(e[0] - u, e[1] - d) < 2.5));
	e.forEach((e, t) => {
		let r = e[0], i = r.length, a = r.reduce((e, t) => e + t[0], 0) / i, s = r.reduce((e, t) => e + t[1], 0) / i, c = n.step / 2, d = 0;
		for (let e = 0; e < i - 1; e++) {
			let i = r[e], f = r[e + 1], p = f[0] - i[0], m = f[1] - i[1], h = Math.hypot(p, m);
			if (h < .01) continue;
			let g = -m / h, _ = p / h;
			(i[0] + g - a) ** 2 + (i[1] + _ - s) ** 2 > (i[0] - g - a) ** 2 + (i[1] - _ - s) ** 2 && (g = -g, _ = -_);
			for (let e = c; e < h; e += n.step, d++) {
				let r = i[0] + p / h * e + g * l, a = i[1] + m / h * e + _ * l;
				u(r, a, n.step * .6) && o.push({
					x: r,
					y: a,
					i: 7e4 + t * 1e3 + d,
					j: 0
				});
			}
			c = (c - h) % n.step, c < 0 && (c += n.step);
		}
	});
	let d = e.flatMap((e) => e[0]), f = d.map((e) => e[0]), p = d.map((e) => e[1]), m = Math.min(...f), h = Math.max(...f), g = Math.min(...p), _ = Math.max(...p), v = 0;
	for (let r = 0; r < 400 && v < (n.solitary ?? 0); r++) {
		let i = m + (h - m) * S(r, 17, n.seed), a = g + (_ - g) * S(r, 19, n.seed);
		s(i, a, e) < 8 || t.some((e) => e.some((e) => Math.hypot(e[0] - i, e[1] - a) < 5)) || u(i, a, 15) && (o.push({
			x: i,
			y: a,
			i: 8e4 + r,
			j: 1
		}), v++);
	}
	return o;
}
var m = (e, t) => e.seeds?.[t] ?? e.seed + t;
function h(e) {
	let t = e.ambient !== void 0;
	return {
		dir: [
			-.4,
			-.5,
			1
		],
		sunColor: "#ffffff",
		sun: e.sun ?? 1,
		ambientColor: t ? "#ffffff" : "#dfe6ff",
		ambient: t ? e.ambient : .85
	};
}
var g = (e) => Math.max(0, Math.min(1, e.lift ?? e.lighten ?? 0)), _ = {
	height: [9, 15],
	variants: [
		"oak_small",
		"ash_small",
		"aspen_medium"
	],
	seed: 8,
	leaf: "#6fa04a",
	bark: "#6b5844",
	wind: .6
}, v = {
	enabled: !1,
	..._,
	src: "data/cluj-napoca/utopia-hero.geojson",
	spacing: 13,
	max: 140
}, y = {
	enabled: !1,
	..._,
	height: [8, 12],
	centre: e,
	radius: 320,
	spacing: 12,
	side: 8,
	max: 180,
	classes: [
		"primary",
		"secondary",
		"tertiary",
		"residential",
		"unclassified",
		"living_street"
	]
}, b = (e) => ({
	...v,
	...e?.parkTrees ?? {}
}), x = (e) => ({
	...y,
	...e?.streetTrees ?? {}
});
function S(e, t, n) {
	let r = (Math.imul(e | 0, 668265261) ^ Math.imul(t | 0, 374761393) ^ Math.imul(n | 0, 2654435769)) >>> 0;
	return r = Math.imul(r ^ r >>> 15, 2246822507) >>> 0, r = Math.imul(r ^ r >>> 13, 3266489909) >>> 0, ((r ^ r >>> 16) >>> 0) / 4294967296;
}
var C = 110540, w = (e) => 111320 * Math.cos(e * Math.PI / 180);
function T(e, t) {
	let n = !1;
	for (let r = 0, i = t.length - 1; r < t.length; i = r++) {
		let [a, o] = t[r], [s, c] = t[i];
		o > e[1] != c > e[1] && e[0] < (s - a) * (e[1] - o) / (c - o) + a && (n = !n);
	}
	return n;
}
var E = (e, t) => T(e, t[0]) && !t.slice(1).some((t) => T(e, t));
function D(e, t, n, r, i) {
	let [a, o] = i.height;
	return {
		lng: e,
		lat: t,
		variant: Math.floor(S(n, r, i.seed + 1) * i.variants.length),
		h: a + (o - a) * S(n, r, i.seed + 2),
		rot: S(n, r, i.seed + 3) * Math.PI * 2
	};
}
var O = (e, t) => e.length <= t ? e : Array.from({ length: t }, (n, r) => e[Math.floor(r * e.length / t)]);
function k(e, t) {
	let n = [];
	for (let r of e) {
		let e = r[0];
		if (!e?.length) continue;
		let i = e.map((e) => e[0]), a = e.map((e) => e[1]), o = w((Math.min(...a) + Math.max(...a)) / 2), s = t.spacing, c = Math.min(...i) * o, l = Math.max(...i) * o, u = Math.min(...a) * C, d = Math.max(...a) * C;
		for (let e = Math.floor(u / s); e * s <= d; e++) for (let i = Math.floor(c / s); i * s <= l; i++) {
			let a = (i + .5 + (S(i, e, t.seed) - .5) * .66) * s, c = (e + .5 + (S(e, i, t.seed) - .5) * .66) * s, l = [a / o, c / C];
			E(l, r) && n.push(D(l[0], l[1], i, e, t));
		}
	}
	return O(n, t.max);
}
function A(e, t, n, r, i, a) {
	let o = i - n, s = a - r, c = o * o + s * s, l = c > 0 ? Math.max(0, Math.min(1, ((e - n) * o + (t - r) * s) / c)) : 0;
	return Math.hypot(e - n - l * o, t - r - l * s);
}
var j = {
	motorway: 14,
	trunk: 12,
	primary: 12,
	secondary: 8,
	tertiary: 7,
	unclassified: 5.5,
	residential: 5.5,
	living_street: 5.5,
	motorway_link: 7,
	trunk_link: 7,
	primary_link: 7,
	secondary_link: 5.5,
	tertiary_link: 5.5,
	service: 3.5
};
function M(e, t, n, r = 1, i = 3) {
	let a = (e, t) => {
		let i = null;
		for (let [a, o, s, c, l] of n) {
			let n = s - a, u = c - o, d = n * n + u * u, f = d > 0 ? Math.max(0, Math.min(1, ((e - a) * n + (t - o) * u) / d)) : 0, p = a + f * n, m = o + f * u, h = Math.hypot(e - p, t - m), g = l + r - h;
			g > 1e-9 && (!i || g > i.over) && (i = {
				over: g,
				nx: h > 1e-9 ? (e - p) / h : 0,
				ny: h > 1e-9 ? (t - m) / h : 0
			});
		}
		return i;
	}, o = e, s = t;
	for (let n = 0; n < 4; n++) {
		let n = a(o, s);
		if (!n) return Math.hypot(o - e, s - t) <= i + 1e-9 ? [o, s] : null;
		if (n.nx === 0 && n.ny === 0 || (o += n.nx * (n.over + .01), s += n.ny * (n.over + .01), Math.hypot(o - e, s - t) > i + 1e-9)) return null;
	}
	return a(o, s) ? null : [o, s];
}
function N(e, t, n = [], r = {}) {
	let [i, a] = t.centre, o = w(a), s = (e) => [(e[0] - i) * o, (e[1] - a) * C], c = /* @__PURE__ */ new Set(), l = [], u = t.spacing * .6, d = [], f = t.gap ?? 4, p = /* @__PURE__ */ new Set(), m = (e, t) => `${Math.floor(e / f)}:${Math.floor(t / f)}`, h = [];
	r.roads?.lines.forEach((e, n) => {
		let i = (j[r.roads.classOf[n]] ?? 0) / 2;
		if (i) for (let n = 1; n < e.length; n++) {
			let r = s(e[n - 1]), a = s(e[n]);
			Math.min(Math.hypot(r[0], r[1]), Math.hypot(a[0], a[1])) < t.radius + 500 && h.push([
				r[0],
				r[1],
				a[0],
				a[1],
				i
			]);
		}
	});
	for (let e of r.real ?? []) {
		let [n, r] = s([e.lng, e.lat]);
		if (Math.hypot(n, r) > t.radius) continue;
		let c = e.lng, l = e.lat;
		if (e.kind === "canopy" && h.length) {
			let e = (t.roadMargin ?? 1) + (t.roadShift ?? 3) + .1, s = h.filter((t) => n > Math.min(t[0], t[2]) - t[4] - e && n < Math.max(t[0], t[2]) + t[4] + e && r > Math.min(t[1], t[3]) - t[4] - e && r < Math.max(t[1], t[3]) + t[4] + e), u = M(n, r, s, t.roadMargin ?? 1, t.roadShift ?? 3);
			if (!u) continue;
			(u[0] !== n || u[1] !== r) && ([n, r] = u, c = i + n / o, l = a + r / C);
		}
		let u = Math.round(n * 10), f = Math.round(r * 10), g = D(c, l, u, f, t);
		d.push({
			...g,
			h: e.h && e.h > 2 ? e.h : g.h,
			real: e.kind
		}), p.add(m(n, r));
	}
	let g = (e, t) => {
		if (!p.size) return !1;
		let n = Math.floor(e / f), r = Math.floor(t / f);
		for (let e = -1; e <= 1; e++) for (let t = -1; t <= 1; t++) if (p.has(`${n + e}:${r + t}`)) return !0;
		return !1;
	}, _ = t.clear ?? 1.5, v = (r.buildings ?? []).map((e) => e.map((e) => e.map(s))).map((e) => {
		let t = e[0].map((e) => e[0]), n = e[0].map((e) => e[1]);
		return {
			poly: e,
			box: [
				Math.min(...t) - _,
				Math.min(...n) - _,
				Math.max(...t) + _,
				Math.max(...n) + _
			]
		};
	}).filter((e) => e.poly[0].length > 2 && Math.hypot(Math.max(Math.abs(e.box[0]), Math.abs(e.box[2])), Math.max(Math.abs(e.box[1]), Math.abs(e.box[3]))) < t.radius * 2 + 200), y = (e, t) => v.some((n) => e >= n.box[0] && e <= n.box[2] && t >= n.box[1] && t <= n.box[3] && (E([e, t], n.poly) || n.poly.some((n) => n.some((r, i) => i > 0 && A(e, t, n[i - 1][0], n[i - 1][1], r[0], r[1]) < _)))), b = Math.max(0, t.parkMargin ?? 8), x = n.map((e) => e.map((e) => e.map(s))).filter((e) => (e[0]?.length ?? 0) > 2).map((e) => {
		let t = e[0].map((e) => e[0]), n = e[0].map((e) => e[1]);
		return {
			poly: e,
			box: [
				Math.min(...t) - b,
				Math.min(...n) - b,
				Math.max(...t) + b,
				Math.max(...n) + b
			]
		};
	}), T = (e, t) => x.some((n) => e >= n.box[0] && e <= n.box[2] && t >= n.box[1] && t <= n.box[3] && (E([e, t], n.poly) || b > 0 && n.poly.some((n) => n.some((r, i) => i > 0 && A(e, t, n[i - 1][0], n[i - 1][1], r[0], r[1]) < b))));
	e.forEach((e, n) => {
		let d = r.classOf?.[n], f = (d ? t.sideBy?.[d] : void 0) ?? t.side;
		if (d !== void 0 && !t.classes.includes(d)) return;
		let p = t.spacing / 2;
		for (let r = 1; r < e.length; r++) {
			let d = s(e[r - 1]), m = s(e[r]), h = m[0] - d[0], _ = m[1] - d[1], v = Math.hypot(h, _);
			if (v < 1e-6) continue;
			let b = -_ / v, x = h / v, S = p;
			for (; S <= v; S += t.spacing) {
				let e = d[0] + h * S / v, s = d[1] + _ * S / v;
				for (let d of [1, -1]) for (let p of [
					f,
					f * .8,
					f * .65
				]) {
					let f = e + b * d * p, m = s + x * d * p;
					if (Math.hypot(f, m) > t.radius) break;
					let h = `${Math.round(f / u)}:${Math.round(m / u)}`;
					if (c.has(h)) break;
					let _ = [i + f / o, a + m / C];
					if (T(f, m) || g(f, m)) break;
					if (!y(f, m)) {
						c.add(h), l.push(D(_[0], _[1], n * 4096 + r, Math.round(S) * 2 + +(d > 0), t));
						break;
					}
				}
			}
			p = S - v;
		}
	});
	let k = [], N = t.fill;
	if (N && N.spacing > 0 && N.max > 0 && r.green?.length) {
		let n = N.street ?? 6, l = /* @__PURE__ */ new Map(), d = [];
		for (let t of e) for (let e = 1; e < t.length; e++) {
			let r = s(t[e - 1]), i = s(t[e]), a = d.length / 4;
			d.push(r[0], r[1], i[0], i[1]);
			let o = Math.floor((Math.min(r[0], i[0]) - n) / 20), c = Math.floor((Math.max(r[0], i[0]) + n) / 20), u = Math.floor((Math.min(r[1], i[1]) - n) / 20), f = Math.floor((Math.max(r[1], i[1]) + n) / 20);
			if (!((c - o) * (f - u) > 400)) for (let e = o; e <= c; e++) for (let t = u; t <= f; t++) {
				let n = `${e}:${t}`, r = l.get(n);
				r ? r.push(a) : l.set(n, [a]);
			}
		}
		let f = (e, t) => (l.get(`${Math.floor(e / 20)}:${Math.floor(t / 20)}`) ?? []).some((r) => A(e, t, d[r * 4], d[r * 4 + 1], d[r * 4 + 2], d[r * 4 + 3]) < n), p = N.spacing, m = /* @__PURE__ */ new Set(), h = (e, t) => {
			let n = Math.round(e / u), r = Math.round(t / u);
			for (let e = -1; e <= 1; e++) for (let t = -1; t <= 1; t++) if (c.has(`${n + e}:${r + t}`)) return !0;
			return !1;
		};
		for (let e of r.green) {
			let n = e.map((e) => e.map(s)), r = n[0];
			if (!r || r.length < 3) continue;
			let c = r.map((e) => e[0]), l = r.map((e) => e[1]), u = Math.max(Math.min(...c), -t.radius), d = Math.min(Math.max(...c), t.radius), _ = Math.max(Math.min(...l), -t.radius), v = Math.min(Math.max(...l), t.radius);
			for (let e = Math.floor(_ / p); e * p <= v; e++) for (let r = Math.floor(u / p); r * p <= d; r++) {
				let s = (r + .5 + (S(r, e, t.seed + 21) - .5) * .7) * p, c = (e + .5 + (S(e, r, t.seed + 22) - .5) * .7) * p;
				if (m.has(`${r}:${e}`) || Math.hypot(s, c) > t.radius || !E([s, c], n) || h(s, c) || g(s, c) || f(s, c) || y(s, c)) continue;
				let l = [i + s / o, a + c / C];
				T(s, c) || (m.add(`${r}:${e}`), k.push(D(l[0], l[1], r * 7919 + 1, e * 7919 + 3, t)));
			}
		}
	}
	let P = [
		...d,
		...O(l, t.max),
		...O(k, N?.max ?? 0)
	];
	return r.water?.length ? I(P, r.water) : P;
}
function P(e) {
	let t = [];
	for (let n of e?.features ?? []) {
		let e = n.geometry;
		e && (e.type === "Polygon" ? t.push(e.coordinates) : e.type === "MultiPolygon" && t.push(...e.coordinates));
	}
	return t;
}
function F(e, t, n, r = []) {
	let i = e.flatMap((e) => e[0] ?? []);
	if (i.length < 3) return {
		trees: [],
		alleys: []
	};
	let a = l([i.reduce((e, t) => e + t[0], 0) / i.length, i.reduce((e, t) => e + t[1], 0) / i.length]), o = e.map((e) => e.map((e) => e.map(a.to))), s = r.map((e) => e.map((e) => e.map(a.to))).filter((e) => e[0]?.some(([e, t]) => Math.hypot(e, t) < 600)), c = {
		...u,
		seed: t.seed,
		...t.alleys ?? {}
	}, p = d(o, c);
	return {
		trees: O(f(o, p, c, n ? a.to(n) : null, s).map((e) => {
			let n = a.from([e.x, e.y]);
			return D(n[0], n[1], e.i, e.j, t);
		}), t.max),
		alleys: p.map((e) => e.map(a.from))
	};
}
function I(e, t) {
	let n = t.map((e) => {
		let t = Infinity, n = Infinity, r = -Infinity, i = -Infinity;
		for (let [a, o] of e[0] ?? []) t = Math.min(t, a), n = Math.min(n, o), r = Math.max(r, a), i = Math.max(i, o);
		return [
			t,
			n,
			r,
			i
		];
	});
	return e.filter((e) => !t.some((t, r) => {
		let i = n[r];
		return e.lng >= i[0] && e.lng <= i[2] && e.lat >= i[1] && e.lat <= i[3] && E([e.lng, e.lat], t);
	}));
}
export { r as _, E as a, k as c, N as d, x as f, l as g, s as h, S as i, b as l, c as m, v as n, g as o, m as p, h as r, F as s, j as t, P as u };
