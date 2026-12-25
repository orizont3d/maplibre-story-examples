var e = {
	span: .06,
	bud: .25,
	open: .55,
	ringEnd: .7,
	foldFrom: .85,
	peak: 3
}, t = .5, n = .6;
function r(e, t, n, r) {
	return e !== void 0 && e * (1 - r) <= n ? e : t;
}
var i = (e) => !!e.keep && !(e.seconds > 0), a = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
};
function o(t, n = 1, r = !1) {
	t = r ? Math.min(1, t) : t;
	let i = a(0, e.bud, t), o = a(e.bud, e.open, t), s = a(e.foldFrom, 1, t), c = r ? 0 : s, l = a(e.bud, e.ringEnd, t);
	return {
		bud: i,
		radius: .5 + .5 * i + (e.peak * n - 1) * o * (1 - c),
		leaves: o * (1 - c),
		spread: o * (1 - c),
		turn: .35 * a(e.bud, 1, t),
		ringRadius: 1 + (e.peak * n + .9) * l,
		ring: t > e.bud && t < e.ringEnd ? a(e.bud, e.bud + .05, t) * (1 - l) : 0,
		glow: i * (1 - (r ? .4 * s : c))
	};
}
function s(e) {
	let t = e.map((e) => Number(e ?? 0)), n = t[t.length - 1];
	if (!(n > 0) || t.length < 2) return null;
	let r = -1, i = 0;
	for (let e = 1; e < t.length; e++) t[e] - t[e - 1] > i && (i = t[e] - t[e - 1], r = e);
	if (r < 0) return null;
	let a = (e) => Math.min(1, Math.max(0, e / n));
	return [a(t[r - 1]), a(t[r])];
}
function c(e, t = 2, n = .025) {
	if (!e || !(t > 1) || e[1] <= e[0]) return (e) => Math.min(1, Math.max(0, e));
	let [r, i] = e, o = (e) => 1 + (t - 1) * a(r - n, r + n, e) * (1 - a(i - n, i + n, e)), s = /* @__PURE__ */ new Float64Array(513);
	for (let e = 1; e <= 512; e++) s[e] = s[e - 1] + (o((e - 1) / 512) + o(e / 512)) / 2;
	for (let e = 1; e <= 512; e++) s[e] /= s[512];
	return (e) => {
		if (!(e > 0)) return 0;
		if (e >= 1) return 1;
		let t = 0, n = 512;
		for (; n - t > 1;) {
			let r = t + n >> 1;
			s[r] <= e ? t = r : n = r;
		}
		return (t + (e - s[t]) / (s[n] - s[t])) / 512;
	};
}
function l(e) {
	if (!e || e.x.length < 2 || e.x.length !== e.values.length) return null;
	let t = [], n = 0;
	e.x.forEach((r, i) => {
		n = Math.max(n, Number(e.values[i] ?? 0)), t.push([Number(r), n]);
	});
	let r = t[t.length - 1][0];
	e.now && e.now.year > r && t.push([e.now.year, Math.max(n, e.now.count)]);
	let i = t[t.length - 1][1], a = t[0][0], o = t[t.length - 1][0];
	if (!(i > 0) || !(o > a)) return null;
	let s = (e) => a + (o - a) * Math.min(1, Math.max(0, e));
	return {
		rank: (e) => {
			let n = s(e);
			for (let e = 1; e < t.length; e++) {
				let [r, a] = t[e - 1], [o, s] = t[e];
				if (n <= o) return (a + (s - a) * (o > r ? (n - r) / (o - r) : 1)) / i;
			}
			return 1;
		},
		at: (e) => {
			let n = Math.min(1, Math.max(0, e)) * i;
			if (n <= t[0][1]) return 0;
			for (let e = 1; e < t.length; e++) {
				let [r, i] = t[e - 1], [s, c] = t[e];
				if (c >= n && c > i) return (r + (n - i) / (c - i) * (s - r) - a) / (o - a);
			}
			return 1;
		},
		year: s,
		total: i
	};
}
function u(t, n, r) {
	let i = n.pace === "series" ? l(r) : null;
	if (!i || !r) {
		let i = h(t, n, r?.values);
		return {
			clock: i,
			birth: (e) => e,
			reach: (i - e.open * e.span) / (1 - e.span),
			share: i,
			span: e.span,
			maxBirth: 2
		};
	}
	let [a, o] = d(n), s = f(n);
	if (n.order === "radial") {
		let c = a + (o + s - a) * Math.min(1, Math.max(0, (t - (n.start ?? 0)) / Math.max(.001, n.seconds))), l = Math.min(1, c), u = Number(r.values[r.values.length - 1] ?? 0), d = l >= 1 || !(u > 0) ? 1 : Math.min(1, i.rank(l) * i.total / u);
		return {
			clock: c,
			birth: (e) => i.at(e) / (1 - s),
			reach: i.rank(Math.max(0, Math.min(1, c - e.open * s))),
			share: d,
			span: s,
			maxBirth: 2 / (1 - s),
			count: Math.round(i.rank(l) * i.total)
		};
	}
	let c = a + ((o < 1 ? o + s * (1 - o) : 1) - a) * Math.min(1, Math.max(0, (t + (n.lead ?? 0)) / Math.max(.001, n.seconds))), u = Number(r.values[r.values.length - 1] ?? 0), p = Math.min(c, o), m = p >= 1 || !(u > 0) ? 1 : Math.min(1, i.rank(p) * i.total / u), g = c >= 1 ? 1 : Math.min(o < 1 ? i.rank(o) : 1, i.rank((c - e.open * s) / (1 - s)));
	return {
		clock: c,
		birth: i.at,
		reach: g,
		share: m,
		span: s,
		maxBirth: o < 1 ? o : 2
	};
}
var d = (e) => {
	let t = e.part;
	return t ? [Math.min(1, Math.max(0, t[0])), Math.min(1, Math.max(0, t[1]))] : [0, 1];
}, f = (n) => {
	let [r, i] = d(n);
	return n.life && n.seconds > 0 && i > r ? Math.min(t, n.life * (i - r) / n.seconds) : e.span;
};
function p(e, t) {
	let n = e.length, r = new Float64Array(n), i = t.length - 1;
	if (i < 1) {
		for (let e = 0; e < n; e++) r[e] = n > 1 ? e / (n - 1) : 0;
		return r;
	}
	let a = Array.from({ length: n }, (e, t) => t).sort((t, n) => e[t] - e[n] || t - n), o = (e) => {
		if (e <= t[0]) return 0;
		if (e >= t[i]) return i - 1;
		let n = 0, r = i;
		for (; r - n > 1;) {
			let i = n + r >> 1;
			t[i] <= e ? n = i : r = i;
		}
		return n;
	}, s = 0;
	for (; s < n;) {
		let t = o(e[a[s]]), c = s;
		for (; c < n && o(e[a[c]]) === t;) c++;
		let l = c - s;
		for (let e = 0; e < l; e++) r[a[s + e]] = (t + (e + .5) / l) / i;
		s = c;
	}
	return r;
}
var m = /* @__PURE__ */ new WeakMap();
function h(e, t, n) {
	let r = (e + (t.lead ?? 0)) / Math.max(.001, t.seconds), i = t.climax ?? 1;
	if (!n || !(i > 1)) return Math.min(1, Math.max(0, r));
	let a = m.get(n);
	a || (a = /* @__PURE__ */ new Map(), m.set(n, a));
	let o = a.get(i);
	return o || (o = c(s(n), i), a.set(i, o)), o(r);
}
function g(t, n, r, i, a = e.span) {
	let o = r.length, s = new Float32Array(o), c = Math.max(.001, i), l = /* @__PURE__ */ new Map(), u = (e, t) => (e + 1048576) * 2097152 + (t + 1048576);
	for (let e = 0; e < o; e++) {
		let r = u(Math.floor(t[e] / c), Math.floor(n[e] / c)), i = l.get(r);
		i ? i.push(e) : l.set(r, [e]);
	}
	let d = i * i;
	for (let e = 0; e < o; e++) {
		let i = Math.floor(t[e] / c), o = Math.floor(n[e] / c), f = 0;
		for (let s = -1; s <= 1; s++) for (let c = -1; c <= 1; c++) for (let p of l.get(u(i + s, o + c)) ?? []) {
			if (p === e || Math.abs(r[p] - r[e]) > a) continue;
			let i = t[p] - t[e], o = n[p] - n[e];
			i * i + o * o <= d && f++;
		}
		s[e] = 1 / Math.sqrt(1 + .5 * f);
	}
	return s;
}
function _(e) {
	let t = (Math.imul(e % 4294967296 >>> 0, 2654435761) ^ Math.floor(e / 4294967296)) >>> 0, n = () => {
		t = Math.imul(t ^ t >>> 16, 2246822507) >>> 0, t = Math.imul(t ^ t >>> 13, 3266489909) >>> 0, t = (t ^ t >>> 16) >>> 0;
		let e = t / 4294967296;
		return t = t + 1831565813 >>> 0, e;
	}, r = n(), i = n(), a = n(), o = n();
	return {
		size: .8 + .4 * r,
		turn: i * 2 * Math.PI,
		leaves: 3 + Math.min(2, Math.floor(a * 3)),
		jitter: (o * 2 - 1) * .01
	};
}
var v = (e) => `#${e.map((e) => Math.round(Math.min(1, Math.max(0, e)) * 255).toString(16).padStart(2, "0")).join("")}`;
function y(e) {
	if (typeof e != "string") return null;
	let t = e.trim().toLowerCase(), n = /^#([0-9a-f]{3})$/.exec(t);
	return n ? [...n[1]].map((e) => parseInt(e + e, 16) / 255) : (n = /^#([0-9a-f]{6})(?:[0-9a-f]{2})?$/.exec(t), n ? [
		0,
		2,
		4
	].map((e) => parseInt(n[1].slice(e, e + 2), 16) / 255) : (n = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(t), n ? [
		Number(n[1]) / 255,
		Number(n[2]) / 255,
		Number(n[3]) / 255
	] : null));
}
function b([e, t, n]) {
	let r = Math.max(e, t, n), i = Math.min(e, t, n), a = (r + i) / 2, o = r - i;
	if (!o) return [
		0,
		0,
		a
	];
	let s = o / (1 - Math.abs(2 * a - 1));
	return [
		(r === e ? ((t - n) / o + 6) % 6 : r === t ? (n - e) / o + 2 : (e - t) / o + 4) / 6,
		s,
		a
	];
}
function x([e, t, n]) {
	let r = (r) => {
		let i = (r + e * 12) % 12;
		return n - t * Math.min(n, 1 - n) * Math.max(-1, Math.min(i - 3, 9 - i, 1));
	};
	return [
		r(0),
		r(8),
		r(4)
	];
}
function S(e) {
	let t = y(e);
	if (!t) return null;
	let [n, r] = b(t), i = x([
		n,
		Math.max(r, .65) * +(r > 0),
		.5
	]);
	return {
		bud: v(t.map((e) => e * .75)),
		leaf: v(i.map((e) => e + (1 - e) * .4)),
		ring: v(i),
		core: v(t)
	};
}
function C(e) {
	let t = (t, n) => (2 ** (Math.min(n, Math.max(t, e)) - t) - 1) / (2 ** (n - t) - 1);
	if (e <= 11) return [.9, 0];
	if (e <= 14) return [.9 + (1.6 - .9) * t(11, 14), 0];
	if (e >= 17) return [0, 2.2];
	let n = t(14, 17);
	return [1.6 * (1 - n), 2.2 * n];
}
var w = (t, n) => e.open * Math.min(1, Math.max(0, (n - t.at) / Math.max(.001, t.life))), T = .6;
function E(e, t, n, r, i, a) {
	let o = e.length, s = new Float64Array(o), c = new Float64Array(o);
	if (!o) return {
		ranks: s,
		order: [],
		dist: c
	};
	let l = 0;
	for (let n = 1; n < o; n++) Math.hypot(e[n] - r, t[n] - i) < Math.hypot(e[l] - r, t[l] - i) && (l = n);
	for (let n = 0; n < o; n++) c[n] = Math.hypot(e[n] - e[l], t[n] - t[l]);
	let u = Array.from({ length: o }, (e, t) => t).sort((e, t) => c[e] - c[t] || n[e] - n[t]), d = Math.max(o, a);
	return u.forEach((e, t) => {
		s[e] = (t + .5) / d;
	}), {
		ranks: s,
		order: u,
		dist: c
	};
}
export { S as a, C as c, E as d, p as f, g as i, w as l, _ as m, n, o, r as p, T as r, u as s, e as t, i as u };
