var e = (e, t) => {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
}, t = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function n(n, r, i, a, o, s = !1) {
	let c = Math.max(.2, o.life), l = c + Math.max(0, o.rest), u = e(r, n * 7.3 + 1) * l, d = s ? 0 : Math.floor((i - u) / l), f = u + d * l;
	if (!s && f < o.after) return null;
	let p = (t) => e(r + d * 13.7, n * 7.3 + t), m = s ? c : i - f, h = m < c, g = Math.min(1, m / c), _ = p(2) * 6.2832, v = o.spread * Math.sqrt(p(3)), y = o.drift * c * g * (.6 + .8 * p(4)), b = Math.hypot(a[0], a[1]), x = b > 1e-6 ? -a[1] / b : 1, S = b > 1e-6 ? a[0] / b : 0, C = o.sway * (.5 + p(5)) * Math.sin(g * c * (1.2 + p(6)) + p(7) * 6.2832) * (h ? 1 : .5), w = h || o.rest <= 0 ? 1 : 1 - t((m - c - o.rest * .7) / (o.rest * .3));
	return {
		x: v * Math.cos(_) + a[0] * y + x * C,
		y: v * Math.sin(_) + a[1] * y + S * C,
		z: h ? Math.max(.05, o.height * (1 - g)) : .05,
		spin: p(8) * 6.2832 + (h ? m * (1.5 + 2 * p(9)) : c * (1.5 + 2 * p(9))),
		flutter: h ? .7 * Math.sin(m * (2.4 + p(10)) + p(11) * 6.2832) : 0,
		scale: s ? 1 : t(g / .1) * w,
		onGround: !h
	};
}
var r = (e, t, n) => Math.max(e, t > 0 ? t * n : 0);
function i(e, t) {
	let n = (e, t, n) => {
		let r = (e + 180) * Math.PI / 180, i = t / 3.6;
		return {
			wind: [Math.sin(r) * i, Math.cos(r) * i],
			basis: n,
			fromDeg: e,
			kmh: t
		};
	};
	return e && Number.isFinite(e.from) && Number.isFinite(e.kmh) ? n(e.from, e.kmh, "hour") : t && Number.isFinite(t.fromDeg) && Number.isFinite(t.meanKmh) ? n(t.fromDeg, t.meanKmh, "season") : {
		wind: [0, 0],
		basis: "none",
		fromDeg: null,
		kmh: null
	};
}
function a(e) {
	let t = /^#?([0-9a-f]{6})$/i.exec(e.trim());
	if (!t) return 0;
	let n = parseInt(t[1], 16), r = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	};
	return .2126 * r(n >> 16 & 255) + .7152 * r(n >> 8 & 255) + .0722 * r(n & 255);
}
var o = (e, t) => {
	let n = a(e), r = a(t);
	return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
}, s = (e, t, n, r = "") => r || (o(e, t) < 3 ? n : "");
function c(e, t, n, r, i = .09) {
	let a = t, o = r ? Math.max(1, a * i) : 0, s = o / 2;
	e.clearRect(0, 0, a, a), e.beginPath(), e.moveTo(a / 2, a * .1 + s), e.bezierCurveTo(a * .94 - s, a * .24, a * .84 - s, a * .86, a / 2, a * .92 - s), e.bezierCurveTo(a * .16 + s, a * .86, a * .06 + s, a * .24, a / 2, a * .1 + s), e.closePath(), e.fillStyle = n, e.fill(), r && (e.lineJoin = "round", e.lineWidth = o, e.strokeStyle = r, e.stroke());
}
export { r as a, s as i, i as n, n as r, c as t };
