var e = {
	enabled: !1,
	src: "mobility-day.json",
	walk: !0,
	transit: !0,
	share: 1,
	trailNight: 480,
	trailDay: 1500,
	fade: 1.4,
	widthNight: 7,
	widthDay: 2.2,
	headNight: 15,
	headDay: 5,
	walkNight: "#ffc247",
	transitNight: "#5cc8ff",
	walkDay: "#b34a00",
	transitDay: "#00518f",
	intensity: 1,
	sunNight: -6,
	sunDay: 3,
	twinkle: .45,
	shadowHeight: 30,
	shadowMax: 420,
	shadowOpacity: .34,
	lift: 2
};
function t(e) {
	let t = [];
	for (let n = 0; n + 3 < e.trips.length; n += 4) t.push({
		path: e.trips[n],
		t0: e.trips[n + 1],
		t1: e.trips[n + 2],
		kind: e.trips[n + 3]
	});
	return t;
}
function n(e, t) {
	let n = [];
	for (let r = 0; r + 1 < t.length; r += 2) n.push([e.origin[0] + t[r] * e.q, e.origin[1] + t[r + 1] * e.q]);
	return n;
}
var r = (e) => e - Math.floor(e), i = (e, t) => r(Math.sin((e + 1) * 127.1 + t * 311.7) * 43758.5453), a = (e, t) => t >= 1 || i(e, 0) < t, o = (e, t, n) => (e.kind === 0 ? n.walk : n.transit) && a(t, n.share), s = (e, t) => e.t0 <= t && t < e.t1 || e.t1 > 86400 && t < e.t1 - 86400;
function c(e, t) {
	if (!s(e, t)) return null;
	let n = t < e.t0 ? t + 86400 : t;
	return Math.min(1, Math.max(0, (n - e.t0) / Math.max(1, e.t1 - e.t0)));
}
function l(e) {
	let t = e.length >> 1, n = new Float32Array(t);
	for (let r = 1; r < t; r++) n[r] = n[r - 1] + Math.hypot(e[r * 2] - e[r * 2 - 2], e[r * 2 + 1] - e[r * 2 - 1]);
	return n;
}
function u(e, t, n) {
	let r = t.length;
	if (r === 0) return [0, 0];
	let i = Math.min(1, Math.max(0, n)) * t[r - 1], a = 0, o = r - 1;
	for (; o - a > 1;) {
		let e = a + o >> 1;
		t[e] <= i ? a = e : o = e;
	}
	let s = t[o] - t[a], c = s > 1e-6 ? (i - t[a]) / s : 0;
	return [e[a * 2] + (e[o * 2] - e[a * 2]) * c, e[a * 2 + 1] + (e[o * 2 + 1] - e[a * 2 + 1]) * c];
}
var d = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, f = (e, t) => d(t.sunNight, Math.max(t.sunNight + .1, t.sunDay), e), p = (e) => Math.floor(e / 3600) * 3600;
function m(e, t, n, r = !1) {
	if (r || n <= 0) return 1;
	let a = 540 + i(e, 3) * 660;
	return 1 - n * (.5 + .5 * Math.sin(t / a * 6.283 + i(e, 4) * 6.283));
}
function h(e, t, n) {
	if (t <= 0 || n.shadowHeight <= 0) return [0, 0];
	let r = Math.min(n.shadowMax, n.shadowHeight / Math.tan(Math.max(.5, t) * Math.PI / 180)), i = e * Math.PI / 180;
	return [-Math.sin(i) * r, -Math.cos(i) * r];
}
function g(e, t, n, r = !1) {
	let i = f(t.altitude, n), a = (e, t) => e + (t - e) * i;
	return {
		sec: r ? p(e) : e,
		day: i,
		trail: a(n.trailNight, n.trailDay),
		width: a(n.widthNight, n.widthDay),
		head: a(n.headNight, n.headDay),
		shadow: h(t.azimuth, t.altitude, n),
		still: r
	};
}
var _ = null;
function v(e) {
	_ = e;
}
function y(e) {
	if (_ === null) return e;
	let t = Math.abs(_ - e);
	return Math.min(t, 86400 - t) <= 90 ? _ : e;
}
var b = (e) => (e / 1e3 % 86400 + 86400) % 86400;
export { y as a, c, o as d, t as f, g as i, b as l, l as n, n as o, m as r, u as s, e as t, v as u };
