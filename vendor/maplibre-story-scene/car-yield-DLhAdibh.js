import { t as e } from "./follow-DlhcwZEv.js";
import { n as t } from "./car-lanes-DS7Wc0-h.js";
var n = {
	len: 1.2,
	wid: .5
}, r = {
	corridor: 2.2,
	margin: .6,
	reaction: 1,
	align: .7
}, i = (e) => n.len + t.len + r.margin + r.reaction * Math.max(0, e), a = null, o = (e) => {
	a = e;
}, s = () => a;
function c(t, n) {
	let r = t.line.map(([e, t]) => n(e, t)), i = [0];
	for (let e = 1; e < r.length; e++) i.push(i[e - 1] + Math.hypot(r[e][0] - r[e - 1][0], r[e][1] - r[e - 1][1]));
	let [a, o] = n(t.lng, t.lat), s = t.bearing * Math.PI / 180, c = {
		pts: r,
		at: i,
		L: i[i.length - 1],
		bx: a,
		by: o,
		hx: Math.sin(s),
		hy: Math.cos(s),
		sb: 0,
		start: 0,
		elapsed: Math.max(0, t.elapsed),
		lane: e
	};
	return c.sb = l(c, a, o).s, c.start = c.sb - Math.max(0, t.distance), c;
}
function l(e, t, n) {
	let r = {
		s: 0,
		r: 0,
		tx: 0,
		ty: 1,
		inside: !1,
		d: Infinity
	}, i = e.pts.length - 2;
	for (let a = 0; a <= i; a++) {
		let [o, s] = e.pts[a], [c, l] = e.pts[a + 1], u = Math.hypot(c - o, l - s);
		if (u < 1e-6) continue;
		let d = (c - o) / u, f = (l - s) / u, p = (t - o) * d + (n - s) * f, m = Math.max(0, Math.min(u, p)), h = o + d * m, g = s + f * m, _ = Math.hypot(t - h, n - g);
		_ < r.d && (r = {
			s: e.at[a] + m,
			r: (t - h) * f - (n - g) * d,
			tx: d,
			ty: f,
			inside: !(a === 0 && p < 0 || a === i && p > u),
			d: _
		});
	}
	return r;
}
function u(e, i, a, o, s, c) {
	let u = l(e, i, a);
	return !(o * u.tx + s * u.ty > r.align) || !u.inside || Math.abs(u.r - e.lane) > r.corridor ? { act: "keep" } : u.s - c * e.elapsed > e.start - n.len - t.len - r.margin ? { act: "drop" } : {
		act: "queue",
		s: u.s
	};
}
function d(e, n, i, a = 2 * t.len + r.margin + 1) {
	let o = e.map((e, t) => [e, t]).sort((e, t) => t[0] - e[0]), s = Array(e.length).fill(0), c = n - i;
	for (let [e, t] of o) {
		let n = Math.min(e, c);
		s[t] = e - n, c = n - a;
	}
	return s;
}
function f(e, i, a, o, s, c, l, u, d = r.margin, f = t) {
	let p = d / 2, m = {
		x: e,
		y: i,
		u: [a, o],
		e: [f.len + p, f.wid + p]
	}, h = {
		x: s,
		y: c,
		u: [l, u],
		e: [n.len + p, n.wid + p]
	}, g = h.x - m.x, _ = h.y - m.y;
	for (let [e, t] of [
		[m.u[0], m.u[1]],
		[-m.u[1], m.u[0]],
		[h.u[0], h.u[1]],
		[-h.u[1], h.u[0]]
	]) {
		let n = m.e[0] * Math.abs(m.u[0] * e + m.u[1] * t) + m.e[1] * Math.abs(-m.u[1] * e + m.u[0] * t), r = h.e[0] * Math.abs(h.u[0] * e + h.u[1] * t) + h.e[1] * Math.abs(-h.u[1] * e + h.u[0] * t);
		if (Math.abs(g * e + _ * t) > n + r) return !1;
	}
	return !0;
}
export { i as a, s as i, d as n, o, c as r, u as s, f as t };
