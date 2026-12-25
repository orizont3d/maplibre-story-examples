var e = {
	width: 5,
	color: "",
	remainingOpacity: .45,
	doneColor: "",
	chevronSpacing: 70,
	chevronSize: .6,
	glow: 14,
	glowOpacity: .35,
	dotted: !1,
	dotGap: 2.2,
	march: !1,
	marchSpeed: 4
}, t = 6371008.8;
function n(e, n) {
	let r = Math.PI / 180, i = (n[1] - e[1]) * r, a = (n[0] - e[0]) * r, o = Math.sin(i / 2) ** 2 + Math.cos(e[1] * r) * Math.cos(n[1] * r) * Math.sin(a / 2) ** 2;
	return 2 * t * Math.asin(Math.min(1, Math.sqrt(o)));
}
function r(e) {
	let t = [0];
	for (let r = 1; r < e.length; r++) t.push(t[r - 1] + n(e[r - 1], e[r]));
	return t;
}
function i(e, t, n) {
	let r = t[t.length - 1] ?? 0;
	if (e.length < 2 || r <= 0) return 0;
	let i = Math.cos(n[1] * Math.PI / 180), a = (e) => [(e[0] - n[0]) * i * 111320, (e[1] - n[1]) * 111320], o = Infinity, s = 0;
	for (let n = 0; n < e.length - 1; n++) {
		let [r, i] = a(e[n]), [c, l] = a(e[n + 1]), u = c - r, d = l - i, f = u * u + d * d || 1, p = Math.max(0, Math.min(1, -(r * u + i * d) / f)), m = Math.hypot(r + u * p, i + d * p);
		m < o && (o = m, s = t[n] + (t[n + 1] - t[n]) * p);
	}
	return Math.min(1, Math.max(0, s / r));
}
function a(e, t) {
	let n = e[e.length - 1] ?? 0;
	if (n <= 0) return 0;
	let r = Math.max(0, Math.min(e.length - 1, Math.floor(t))), i = Math.min(1, Math.max(0, t - r)), a = r < e.length - 1 ? e[r] + (e[r + 1] - e[r]) * i : e[r];
	return Math.min(1, a / n);
}
function o(e, t, n) {
	let r = t[t.length - 1] ?? 0;
	if (e.length < 2 || r <= 0 || n <= 0) return e.length ? [e[0], e[0]] : [];
	let i = Math.min(1, n) * r, a = [e[0]];
	for (let n = 1; n < e.length; n++) {
		if (t[n] < i) {
			a.push(e[n]);
			continue;
		}
		let r = (i - t[n - 1]) / (t[n] - t[n - 1] || 1), o = e[n - 1], s = e[n];
		a.push([o[0] + (s[0] - o[0]) * r, o[1] + (s[1] - o[1]) * r]);
		break;
	}
	return a;
}
function s(e, t = 1.2, n = 2.4) {
	let r = t + n, i = (e % r + r) % r;
	return i <= n ? [
		0,
		i,
		t,
		n - i
	] : [
		i - n,
		n,
		t - (i - n)
	];
}
export { a, i, r as n, o, s as r, e as t };
