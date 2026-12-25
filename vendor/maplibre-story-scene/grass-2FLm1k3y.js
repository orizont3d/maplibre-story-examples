var e = {
	enabled: !1,
	src: "",
	spacing: 1.6,
	height: 2.4,
	width: .5,
	base: "#2f6b2a",
	tip: "#a8d77a",
	wind: 1,
	max: 4e4,
	ao: 0,
	backscatter: 0
}, t = (e) => e <= 0 ? 0 : Math.max(0, 1 - e / 15);
function n(e, t) {
	let n = Math.imul(e | 0, 374761393) ^ Math.imul(t | 0, 668265263);
	return n = Math.imul(n ^ n >>> 13, 1274126177), ((n ^ n >>> 16) >>> 0) / 4294967296;
}
function r(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
var i = (e, t, n) => r(e, t, n[0]) && !n.slice(1).some((n) => r(e, t, n));
function a(e, t, n) {
	let r = Infinity;
	for (let i of n) for (let n = 1; n < i.length; n++) {
		let [a, o] = i[n - 1], [s, c] = i[n], l = s - a, u = c - o, d = l * l + u * u, f = d > 0 ? Math.max(0, Math.min(1, ((e - a) * l + (t - o) * u) / d)) : 0;
		r = Math.min(r, Math.hypot(e - a - f * l, t - o - f * u));
	}
	return r;
}
var o = .45, s = {
	width: .4,
	color: "#c9c9c4"
};
function c(e, t, r, o = 0) {
	let s = [];
	for (let r of e) {
		let e = r[0].map((e) => e[0]), c = r[0].map((e) => e[1]), l = Math.min(...e), u = Math.max(...e), d = Math.min(...c), f = Math.max(...c);
		for (let e = Math.floor(l / t); e * t <= u; e++) for (let c = Math.floor(d / t); c * t <= f; c++) {
			let l = (e + n(e, c)) * t, u = (c + n(c + 7919, e)) * t;
			if (!i(l, u, r)) continue;
			let d = a(l, u, r);
			d >= o && s.push([
				l,
				u,
				d
			]);
		}
	}
	if (s.length <= r) return s;
	let c = s.length / r;
	return Array.from({ length: r }, (e, t) => s[Math.floor(t * c)]);
}
var l = (e) => e.reduce((t, n, r) => {
	let i = e[(r + 1) % e.length];
	return t + n[0] * i[1] - i[0] * n[1];
}, 0);
function u(e, t = s.width) {
	let n = [];
	return e.forEach((e, r) => {
		let i = l(e) > 0, a = r === 0 ? i : !i;
		for (let r = 1; r < e.length; r++) {
			let [i, o] = e[r - 1], [s, c] = e[r], l = Math.hypot(s - i, c - o);
			if (l < .05) continue;
			let u = a ? 1 : -1, d = -(c - o) / l * u * t, f = (s - i) / l * u * t, p = (s - i) / l * t * .5, m = (c - o) / l * t * .5;
			n.push([
				[i - p, o - m],
				[s + p, c + m],
				[s + p + d, c + m + f],
				[i - p + d, o - m + f]
			]);
		}
	}), n;
}
function d(e, t, n, r, i) {
	let a = e.slice(0, -1), o = [
		[(e) => e[0] >= t, (e, n) => [t, e[1] + (n[1] - e[1]) * (t - e[0]) / (n[0] - e[0])]],
		[(e) => e[0] <= r, (e, t) => [r, e[1] + (t[1] - e[1]) * (r - e[0]) / (t[0] - e[0])]],
		[(e) => e[1] >= n, (e, t) => [e[0] + (t[0] - e[0]) * (n - e[1]) / (t[1] - e[1]), n]],
		[(e) => e[1] <= i, (e, t) => [e[0] + (t[0] - e[0]) * (i - e[1]) / (t[1] - e[1]), i]]
	];
	for (let [e, t] of o) {
		let n = [];
		for (let r = 0; r < a.length; r++) {
			let i = a[(r + a.length - 1) % a.length], o = a[r];
			e(o) ? (e(i) || n.push(t(i, o)), n.push(o)) : e(i) && n.push(t(i, o));
		}
		if (a = n, a.length < 3) return [];
	}
	return a;
}
function f(e, t) {
	let n = [], o = [], s = e[0].map((e) => e[0]), c = e[0].map((e) => e[1]);
	for (let l = Math.floor(Math.min(...s) / t) * t; l < Math.max(...s); l += t) for (let s = Math.floor(Math.min(...c) / t) * t; s < Math.max(...c); s += t) {
		if ([
			[l, s],
			[l + t, s],
			[l + t, s + t],
			[l, s + t]
		].every(([t, n]) => i(t, n, e)) && a(l + t / 2, s + t / 2, e) > t * Math.SQRT1_2) {
			n.push([l, s]);
			continue;
		}
		if (e.slice(1).some((e) => r(l + t / 2, s + t / 2, e))) continue;
		let c = d(e[0], l, s, l + t, s + t);
		c.length >= 3 && o.push(c);
	}
	return {
		quads: n,
		edges: o
	};
}
export { n as a, t as c, c as i, e as n, u as o, s as r, f as s, o as t };
