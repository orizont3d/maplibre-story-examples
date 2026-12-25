var e = {
	enabled: !1,
	color: "#eef3ff",
	seat: "#bcd0ff",
	roof: !0,
	roofOpacity: .6,
	rim: !0,
	glow: .55,
	heightScale: 1,
	maxHeight: 0,
	masts: !1,
	hideBuildings: !0,
	grass: ""
}, t = [
	[78, 0],
	[80, 4],
	[104, 18],
	[106, 21],
	[126, 38],
	[130, 40],
	[130, 0]
], n = [
	[84, 6],
	[102, 17],
	[108, 23],
	[124, 36]
], r = {
	inner: 92,
	outer: 136,
	y: 46,
	rim: 1.6
}, i = {
	length: 112,
	width: 72,
	y: 1.2
}, a = .98, o = .35, s = (e) => typeof e == "number" && Number.isFinite(e);
function c(t, n = e) {
	if (!t || !Array.isArray(t.center) || !s(t.center[0]) || !s(t.center[1]) || !s(t.length_m) || !s(t.width_m) || t.length_m <= 0 || t.width_m <= 0 || !s(t.bearing)) return null;
	let c = t.length_m / (2 * r.outer), u = t.width_m / (2 * r.outer), d = Math.min(c, u) * Math.max(0, n.heightScale);
	n.maxHeight > 0 && r.y * d > n.maxHeight && (d = n.maxHeight / r.y);
	let f = s(t.pitch_length_m) && s(t.pitch_width_m) && t.pitch_length_m > 0 && t.pitch_width_m > 0, p = f ? [t.pitch_length_m, t.pitch_width_m] : [i.length * c, i.width * u], m = Math.hypot(p[0] / 2 / c, p[1] / 2 / u) / a, h = m <= 78 ? 1 : Math.max(o, (130 - m) / 52), g = l(78, h), _ = m > g ? g / m : 1;
	return {
		center: [t.center[0], t.center[1]],
		rotation: (90 - t.bearing) * Math.PI / 180,
		sx: c,
		sz: u,
		sy: d,
		depth: h,
		pitch: [p[0] * _, p[1] * _],
		pitchMapped: f && _ === 1,
		top: r.y * d
	};
}
var l = (e, t) => 130 - (130 - e) * t;
function u(e) {
	return (e?.features ?? []).map((e) => e.properties).filter((e) => !!e && !!c(e));
}
function d(e, t) {
	let n = !1;
	for (let r = 0, i = e.length - 1; r < e.length; i = r++) {
		let [a, o] = e[r], [s, c] = e[i];
		o > t[1] != c > t[1] && t[0] < (s - a) * (t[1] - o) / (c - o) + a && (n = !n);
	}
	return n;
}
function f(e, t) {
	return [...new Set(e.filter((e) => t.some((t) => d(t, e.at))).map((e) => e.id))];
}
export { e as a, u as c, n as i, l, i as n, f as o, r, c as s, t };
