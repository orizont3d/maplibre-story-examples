function e(e) {
	return e ? `${e.source ?? ""}:${e.exaggeration ?? 1}` : "flat";
}
function t(e) {
	return e ? "fill" : "fill-extrusion";
}
function n(e) {
	let t = [0];
	for (let n = 1; n < e.length; n++) t.push(t[n - 1] + Math.hypot(e[n][0] - e[n - 1][0], e[n][1] - e[n - 1][1]));
	return t;
}
function r(e, t, r, i = 0) {
	if (t === null || r === null || !Number.isFinite(t) || !Number.isFinite(r) || e.length === 0) return null;
	let a = n(e), o = a[a.length - 1];
	return a.map((e) => (o > 0 ? t + (r - t) * e / o : (t + r) / 2) + i);
}
function i(e, t, n, i, a = 0) {
	if (n === "tunnel") return null;
	if (n === "bridge" && t.length >= 2) {
		let n = t[0], a = t[t.length - 1], o = r(e, i(n[0], n[1]), i(a[0], a[1]));
		if (o) return o;
	}
	return t.map(([e, t]) => i(e, t) ?? a);
}
function a(e, t, n = 2e5) {
	let r = [], i = [];
	for (let t = 0; t + 5 < e.length; t += 6) i.push(e.slice(t, t + 6));
	let a = t * t;
	for (; i.length;) {
		let e = i.pop(), [t, o, s, c, l, u] = e, d = (s - t) ** 2 + (c - o) ** 2, f = (l - s) ** 2 + (u - c) ** 2, p = (t - l) ** 2 + (o - u) ** 2, m = Math.max(d, f, p);
		if (m <= a || r.length / 6 + i.length >= n) r.push(...e);
		else if (m === d) {
			let e = (t + s) / 2, n = (o + c) / 2;
			i.push([
				t,
				o,
				e,
				n,
				l,
				u
			], [
				e,
				n,
				s,
				c,
				l,
				u
			]);
		} else if (m === f) {
			let e = (s + l) / 2, n = (c + u) / 2;
			i.push([
				t,
				o,
				s,
				c,
				e,
				n
			], [
				t,
				o,
				e,
				n,
				l,
				u
			]);
		} else {
			let e = (l + t) / 2, n = (u + o) / 2;
			i.push([
				t,
				o,
				s,
				c,
				e,
				n
			], [
				e,
				n,
				s,
				c,
				l,
				u
			]);
		}
	}
	return r;
}
function o(e, t, n) {
	let r = [];
	for (let i = 0; i + 1 < e.length; i += 2) {
		let a = t(e[i], e[i + 1]);
		if (a === null || !Number.isFinite(a)) return null;
		r.push(a + n);
	}
	return r;
}
function s(e, t) {
	let [n, r] = e[0], [i, a] = e[e.length - 1], o = t(n, r), s = t(i, a), c = Math.cos(r * Math.PI / 180), l = (i - n) * c, u = a - r, d = l * l + u * u;
	return (e, t) => {
		let i = d > 0 ? Math.min(1, Math.max(0, ((e - n) * c * l + (t - r) * u) / d)) : .5;
		return o + (s - o) * i;
	};
}
var c = .5;
function l(e, t = 15, n = 32) {
	let r = e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.length - 1 : e.length;
	if (r === 0) return [];
	let i = Math.cos(e[0][1] * Math.PI / 180), a = 111320, o = [];
	for (let n = 0; n < r; n++) {
		let [s, c] = e[n], [l, u] = e[(n + 1) % r];
		if (o.push([s, c]), r < 2) break;
		let d = Math.hypot((l - s) * i * a, (u - c) * a), f = Math.ceil(d / t - 1e-6);
		for (let e = 1; e < f; e++) o.push([s + (l - s) * e / f, c + (u - c) * e / f]);
	}
	if (o.length <= n) return o;
	let s = o.length / n;
	return Array.from({ length: n }, (e, t) => o[Math.floor(t * s)]);
}
function u(e) {
	let t = Infinity, n = -Infinity;
	for (let r of e) r != null && Number.isFinite(r) && (r < t && (t = r), r > n && (n = r));
	return t <= n ? {
		lo: t,
		hi: n
	} : null;
}
function d(e, t, n = 0) {
	let r = Math.max(0, t), i = Math.max(0, n);
	if (!e) return {
		foot: i,
		roof: r,
		ground: 0
	};
	let { lo: a, hi: o } = e, s = Math.max(a + r, o + Math.min(r - i, 3));
	return {
		foot: i > 0 ? Math.min(a + i, s) : Math.min(a - c, o - 10),
		roof: s,
		ground: a
	};
}
function f(e) {
	let t = e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.length - 1 : e.length;
	if (t === 0) return null;
	let n = 0, r = 0;
	for (let i = 0; i < t; i++) n += e[i][0], r += e[i][1];
	return [n / t, r / t];
}
export { o as a, l as c, a as d, e as f, s as i, i as l, n, f as o, t as p, r, u as s, c as t, d as u };
