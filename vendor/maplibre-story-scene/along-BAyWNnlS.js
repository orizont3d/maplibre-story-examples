var e = 111320, t = /* @__PURE__ */ new WeakMap();
function n(n, r = 10, i = 240) {
	let a = t.get(n);
	if (a) return a;
	let o = Math.cos(n[0][1] * Math.PI / 180), s = (t, n) => Math.hypot((n[0] - t[0]) * o * e, (n[1] - t[1]) * e), c = [n[0]];
	for (let e = 1; e < n.length; e++) {
		let t = n[e - 1], i = n[e], a = Math.max(1, Math.ceil(s(t, i) / r));
		for (let e = 1; e <= a; e++) c.push([t[0] + (i[0] - t[0]) * e / a, t[1] + (i[1] - t[1]) * e / a]);
	}
	let l = Math.max(1, Math.round(i / 2 / r));
	for (let e = 0; e < 2; e++) c = c.map((e, t) => {
		let n = Math.min(l, t, c.length - 1 - t), r = 0, i = 0;
		for (let e = t - n; e <= t + n; e++) r += c[e][0], i += c[e][1];
		return [r / (2 * n + 1), i / (2 * n + 1)];
	});
	let u = [0];
	for (let e = 1; e < c.length; e++) u.push(u[e - 1] + s(c[e - 1], c[e]));
	let d = {
		pts: c,
		cum: u,
		length: u[u.length - 1]
	};
	return t.set(n, d), d;
}
function r(e, t) {
	let { pts: n, cum: r } = e;
	if (t <= 0) return n[0];
	if (t >= e.length) return n[n.length - 1];
	let i = 0, a = r.length - 1;
	for (; a - i > 1;) {
		let e = i + a >> 1;
		r[e] <= t ? i = e : a = e;
	}
	let o = (t - r[i]) / (r[a] - r[i] || 1);
	return [n[i][0] + (n[a][0] - n[i][0]) * o, n[i][1] + (n[a][1] - n[i][1]) * o];
}
function i(e, t, i = t) {
	let a = e.along, o = n(a.line), s = Math.min(a.lead ?? 0, o.length), c = r(o, s + (o.length - s) * t), l = r(o, s), u = 1 - t, [d, f, p, m, h] = e.cam, g = e.hold ?? {};
	return [
		c[0] + (d - l[0]) * u,
		c[1] + (f - l[1]) * u,
		p + (g.zoom ?? 0) * t,
		(m + (g.bearing ?? 0) * i + 360) % 360,
		Math.min(85, Math.max(0, h + (g.pitch ?? 0) * i))
	];
}
export { r as n, n as r, i as t };
