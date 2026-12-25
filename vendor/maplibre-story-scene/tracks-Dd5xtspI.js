import { n as e } from "./clock-curve-Dtn3G53C.js";
import { a as t, c as n, n as r, r as i, u as a } from "./follow-DlhcwZEv.js";
import { a as o, n as s, o as c, t as l } from "./ease-jpKcqCFy.js";
import { a as u, i as d, n as f, o as p, t as m } from "./ease-DKFAM0fu.js";
import { c as h, s as g, t as _ } from "./view-mode-mP97HPfC.js";
import { t as v } from "./along-DvDqtdI5.js";
var y = .3, b = (e) => Array.isArray(e) && e.length === 4 && e.every((e) => typeof e == "number" && Number.isFinite(e));
function x(e) {
	let t = e;
	return t.figure || t.kitCard || t.chart || t.unitDots || t.chartGrow || t.featureCard || Array.isArray(t.annotations) && t.annotations.some((e) => e.value !== void 0) ? !0 : [
		t.text,
		t.big,
		t.sub,
		t.use,
		t.eyebrow,
		...Array.isArray(t.short) ? t.short.map((e) => e.text) : []
	].some((e) => e && typeof e == "object" && Object.values(e).some((e) => typeof e == "string" && /[0-9{]/.test(e)));
}
function S(e) {
	return e.ease !== "spring" || typeof e.overshoot != "number" || x(e) ? 0 : Math.max(0, Math.min(y, e.overshoot));
}
function C(e, t = !1) {
	let n = e.ease;
	if (t) return (e) => +(e >= 1);
	if (b(n)) {
		let t = u(n[0], n[1], n[2], n[3]);
		return x(e) ? (e) => l(t(e)) : t;
	}
	return n === "spring" ? (t) => o(t, { overshoot: S(e) }) : n === "settle" ? (e) => s("settle", e) : m[n ?? "camera"] ?? m.camera;
}
var w = {
	zoom: 1,
	bearing: 20,
	pitch: 12,
	pan: 600
};
function ee(e, t, n) {
	let r = 512 * 2 ** n, i = Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, t)) * Math.PI / 360));
	return [(e + 180) / 360 * r, (1 - i / Math.PI) / 2 * r];
}
function T(e, t) {
	let n = Math.max(e[2], t[2]), r = ee(e[0], e[1], n), i = ee(t[0], t[1], n);
	return {
		zoom: Math.abs(t[2] - e[2]),
		bearing: Math.abs((t[3] - e[3] + 540) % 360 - 180),
		pitch: Math.abs(t[4] - e[4]),
		pan: Math.hypot(i[0] - r[0], i[1] - r[1])
	};
}
function E(e, t = 480) {
	let n = 0, r = e(0);
	for (let i = 1; i <= t; i++) {
		let a = e(i / t), o = T(r, a);
		n = Math.max(n, o.zoom * t / w.zoom, o.bearing * t / w.bearing, o.pitch * t / w.pitch, o.pan * t / w.pan), r = a;
	}
	return n * 1.04;
}
var D = 1.2, te = 1.3, ne = 1.5, O = {
	seconds: .35,
	share: .04,
	after: 2
}, k = 1.5, A = {
	zoom: .1,
	bearing: 2,
	pitch: 2,
	pan: 40
}, j = {
	zoom: 2,
	pan: 1920
}, re = (e, t) => {
	let n = T(e, t);
	return n.zoom >= A.zoom || n.bearing >= A.bearing || n.pitch >= A.pitch || n.pan >= A.pan;
}, ie = Math.log2(1 + O.share), ae = O.share * 1920, oe = .08, M = (e) => ((e + 540) % 360 + 360) % 360 - 180, se = (e) => Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, e)) * Math.PI / 360)), ce = (e) => (2 * Math.atan(Math.exp(e)) - Math.PI / 2) * 180 / Math.PI;
function N(e, t, n, r = n) {
	if (n >= 1 && r >= 1) return [...t];
	if (n === 0 && r <= 0) return [...e];
	let i = Math.min(1, Math.max(0, r)), a = t[2] - e[2], o = e[2] + a * n, s = Math.abs(a) < .001 ? n : (2 ** -o - 2 ** -e[2]) / (2 ** -t[2] - 2 ** -e[2]), c = se(e[1]), l = se(t[1]);
	return [
		e[0] + (t[0] - e[0]) * s,
		ce(c + (l - c) * s),
		o,
		(e[3] + M(t[3] - e[3]) * i + 360) % 360,
		e[4] + (t[4] - e[4]) * i
	];
}
var P = (e) => String(e).padStart(2, "0");
function F(t, n) {
	let { i: r, start: i, d: a } = c(t, n), o = t.steps[r], s = o.t ?? t.t;
	if (!s) return;
	if (!o.t2) return s;
	let l = Date.parse(`${s}:00Z`), u = Date.parse(`${o.t2}:00Z`), d = e((n - i) / a, o.tSlow, o.tCurve), f = new Date(l + (u - l) * d);
	return `${f.getUTCFullYear()}-${P(f.getUTCMonth() + 1)}-${P(f.getUTCDate())}T${P(f.getUTCHours())}:${P(f.getUTCMinutes())}`;
}
function le(e, t, n = {}) {
	if (e.length === 1) return [...e[0]];
	let r = e.map((e) => [...e]);
	for (let e = 1; e < r.length; e++) r[e][3] = r[e - 1][3] + ((r[e][3] - r[e - 1][3]) % 360 + 540) % 360 - 180;
	let i = r.length - 1, a = Math.min(i - 1e-9, Math.max(0, t * i)), o = Math.floor(a), s = a - o, c = r[o], l = r[o + 1], u = (e, t) => e.map((e, n) => 2 * e - t[n]), d = o - 1 >= 0 ? r[o - 1] : n.start ? u(c, l) : r[0], f = o + 2 <= i ? r[o + 2] : n.end ? u(l, c) : r[i], p = (e, t) => Math.max(1e-6, Math.sqrt(Math.hypot((t[0] - e[0]) * 100, (t[1] - e[1]) * 100, t[2] - e[2]))), m = 0 + p(d, c), h = m + p(c, l), g = h + p(l, f), _ = m + (h - m) * s, v = [
		0,
		0,
		0,
		0,
		0
	];
	for (let e = 0; e < 5; e++) {
		let t = (m - _) / (m - 0) * d[e] + (_ - 0) / (m - 0) * c[e], n = (h - _) / (h - m) * c[e] + (_ - m) / (h - m) * l[e], r = (g - _) / (g - h) * l[e] + (_ - h) / (g - h) * f[e], i = (h - _) / (h - 0) * t + (_ - 0) / (h - 0) * n, a = (g - _) / (g - m) * n + (_ - m) / (g - m) * r;
		v[e] = (h - _) / (h - m) * i + (_ - m) / (h - m) * a;
	}
	return v[3] = (v[3] % 360 + 360) % 360, v[4] = Math.min(85, Math.max(0, v[4])), v;
}
function I(e, t, n) {
	let r = Me(e, t);
	return r.to - r.from <= .001 ? +(n >= r.to) : r.ease(Math.min(1, Math.max(0, (n - r.from) / (r.to - r.from))));
}
var L = (e, t) => t === 0 ? 0 : Math.max(0, Math.min(e.steps[t].duration, e.steps[t].fly ?? Math.min(3, e.steps[t].duration * .6))), ue = Math.log2(1.05);
function de(e, t, n) {
	if (!(n > 0)) return 0;
	let r = Math.min(1, Math.max(0, (e - (t - n)) / n));
	return r * r * (3 - 2 * r);
}
var fe = {
	window: 60,
	lead: .65,
	samples: 25
}, R = 110540, pe = (e) => 111320 * Math.cos(e * Math.PI / 180), z = Math.PI / 180;
function B(e) {
	let t = pe(e[0][1]), n = 0;
	for (let r = 1; r < e.length; r++) n += Math.hypot((e[r][0] - e[r - 1][0]) * t, (e[r][1] - e[r - 1][1]) * R);
	return n;
}
function me(e, t, n, r) {
	let i = Math.max(0, Math.min(n, r));
	if (e <= 0) return 0;
	if (e * r <= t) return e * i;
	let a = Math.max(0, 2 * (r - t / e)), o = r - a;
	if (a <= 1e-9) return Math.min(t, e * i);
	if (i <= o) return e * i;
	let s = i - o;
	return Math.min(t, e * o + e * s - e / (2 * a) * s * s);
}
function he(e, t, n, r) {
	let i = Math.max(0, Math.min(n, r));
	if (e * r <= t) return e;
	let a = Math.max(0, 2 * (r - t / e)), o = r - a;
	return a <= 1e-9 ? i * e >= t ? 0 : e : i <= o ? e : Math.max(0, e * (1 - (i - o) / a));
}
function ge(e, t, n, i = fe) {
	let a = 0, o = 0, s = i.window * (1 - i.lead), c = Math.max(2, i.samples);
	for (let l = 0; l < c; l++) {
		let u = l / (c - 1), d = .5 - .5 * Math.cos(2 * Math.PI * (.02 + .96 * u)), f = Math.max(0, Math.min(n - 1e-6, t - s + u * i.window)), p = r(e, f).bearing * z;
		a += d * Math.sin(p), o += d * Math.cos(p);
	}
	return (Math.atan2(a, o) / z + 360) % 360;
}
var _e = (e, n) => e.speed ?? t(n), ve = .25, V = .85, H = (e) => {
	let t = Math.max(0, Math.min(1, e));
	return t * t * (3 - 2 * t);
};
function ye(e, t, n) {
	let r = e.park;
	if (!r || t <= 0) return null;
	let i = n - Math.max(0, Math.min(r.hold, n * ve)), a = Math.max(.001, Math.min(t / Math.max(.1, r.brake), i)), o = i - a;
	return {
		stop: i,
		tc: o,
		tb: a,
		at: t * o + t * a / 2
	};
}
function U(e, t, n, r) {
	let i = B(e.line), a = _e(e, r), o = e.lane ?? 1.75, s = ye(e, a, n);
	if (!s) return {
		s: me(a, i, t, n),
		speed: he(a, i, t, n),
		side: o,
		yaw: 0,
		stop: null
	};
	if (s.at > i) {
		let n = Math.min(s.stop, 2 * Math.max(0, s.stop - i / a)), r = (t - (s.stop - n)) / Math.max(.001, V * n);
		return {
			s: me(a, i, t, s.stop),
			speed: he(a, i, t, s.stop),
			side: o + e.park.kerb * H(r),
			yaw: 0,
			stop: s.stop
		};
	}
	let c = Math.max(0, Math.min(t, n)), l = Math.max(0, Math.min(c - s.tc, s.tb)), u = a / s.tb, d = c <= s.tc ? a * c : a * s.tc + a * l - u * l * l / 2, f = c <= s.tc ? a : Math.max(0, a - u * l), p = l / (V * s.tb), m = o + e.park.kerb * H(p), h = p > 0 && p < 1 ? e.park.kerb * 6 * p * (1 - p) / (V * s.tb) : 0;
	return {
		s: d,
		speed: f,
		side: m,
		yaw: f > .1 ? Math.atan2(h, f) * 180 / Math.PI : 0,
		stop: s.stop
	};
}
function be(e, t, n, i) {
	let a = U(e, t, n, i), o = r(e.line, a.s, a.side);
	return {
		...o,
		bearing: (o.bearing + a.yaw + 360) % 360,
		speed: a.speed
	};
}
function xe(e, t, n, i, o = fe) {
	let s = B(e.line), c = U(e, t, n, i), l = r(e.line, c.s, c.side), u = ge(e.line, c.s, s, o), d = (e.orbit ?? 0) * Math.min(1, Math.max(0, t / Math.max(.001, n))) + a(e, t), f = c.stop !== null && e.park ? H((t - c.stop) / Math.max(.001, n - c.stop)) : 0, p = (e.ahead ?? 0) * (1 - f), m = u * z, h = l.bearing * z, g = pe(l.lat), _ = l.lng - Math.cos(h) * c.side / g + Math.cos(m) * c.side / g, v = l.lat + Math.sin(h) * c.side / R - Math.sin(m) * c.side / R, y = _ + Math.sin(m) * p / g, b = v + Math.cos(m) * p / R, x = e.zoom ?? 18, S = e.pitch ?? 62;
	if (e.north) {
		let t = 0, n = 0, i = 0;
		for (let a = -2; a <= 2; a++) {
			let o = r(e.line, Math.min(s, Math.max(0, c.s + a * 125)), 0);
			t += o.lng, n += o.lat, i++;
		}
		return [
			t / i,
			n / i,
			x,
			(d + 360) % 360,
			S
		];
	}
	return [
		y,
		b,
		f ? x + (e.park.pullOutZoom - x) * f : x,
		(u + d + 360) % 360,
		f ? S + (e.park.pullOutPitch - S) * f : S
	];
}
function W(e, t, r, a, o = !1) {
	let s = e.steps[t];
	if (s.follow) return s.follow.smooth ? xe(s.follow, r, s.duration, n(F(e, a + r))) : i(s.follow, r, s.duration, n(F(e, a + r)));
	if (s.path?.length) return le([s.cam, ...s.path], o ? 1 : I(e, t, r), {
		start: Ae(e, t),
		end: Ae(e, t + 1)
	});
	let c = Y(s);
	if (!s.hold && !s.along) return c;
	let l = s.hold ?? {}, u = o ? 1 : I(e, t, r), d = u;
	if (!o && l.anticipate && l.zoom) {
		let n = Me(e, t), i = Math.min(oe, ie / Math.abs(l.zoom)), a = r - (n.from - n.ant);
		u = a < n.ant ? a <= 0 ? 0 : -i * (1 - Math.cos(Math.PI * a / n.ant)) / 2 : -i + (1 + i) * u;
	}
	let f = o || !l.windup ? 0 : ue * de(r, s.duration, l.windup);
	if (s.along) {
		let e = v(s, u, d);
		return e[2] += f, e;
	}
	let [p, m, h, g, _] = c;
	return [
		p,
		m,
		h + (l.zoom ?? 0) * u + f,
		(g + (l.bearing ?? 0) * d + 360) % 360,
		Math.min(85, Math.max(0, _ + (l.pitch ?? 0) * d))
	];
}
function Se(e, t = "full") {
	let n = Re(e), r = t === "full" ? "cut" : "full", i = n.steps.filter((e) => e.clip !== !1).map((e) => e.short?.some((e) => e.only === r) ? {
		...e,
		short: e.short.filter((e) => e.only !== r)
	} : e);
	return i.length === n.steps.length && i.every((e, t) => e === n.steps[t]) ? n : {
		...n,
		steps: i
	};
}
var Ce = (e) => !e.ease || e.ease === "camera" || e.ease === "cruise" ? f : C(e);
function G(e, t, n, r, i = !1, a = 0) {
	let o = Ce(n), s = r ? [(t, n) => N(e, r, t, n), (e, n) => N(r, t, e, n)] : [(n, r) => N(e, t, n, r)], c = Math.max(1, n.flyCaps ?? 1), l = s.map((e) => E((t) => e(o(t))) / c), u = n.apexHold ?? 1.3, d = l.reduce((e, t) => e + t, 0) + (r ? u : 0), p = T(s[0](0), s[0](.01)), m = p.zoom / .01, h = p.pan / .01, g = Math.min(m > .001 ? ie / m : Infinity, h > 1 ? ae / h : Infinity), v = n.anticipate, y = t[2] - e[2], b = !!r || Math.abs(y) >= j.zoom || T(e, t).pan >= j.pan, x = a !== 0 && Math.abs(y) >= A.zoom && Math.sign(y) === a, S = o === f && b && !x && Math.max(d, _(n)) > O.after ? O.seconds : 0, C = i || v === !1 || !Number.isFinite(g) ? 0 : typeof v == "number" ? v : S;
	return {
		legs: s,
		needs: l,
		ant: C,
		eps: C > 0 ? Math.min(oe, g) : 0,
		apex: !!r,
		ease: o,
		hold: u
	};
}
var K = (e) => e.ant + e.needs[0] * (1 + e.eps) + (e.apex ? e.hold + e.needs[1] : 0);
function we(e, t, n) {
	if (t < e.ant) return e.legs[0](-e.eps * (1 - Math.cos(Math.PI * t / e.ant)) / 2, 0);
	t -= e.ant;
	let r = e.needs[0] * (1 + e.eps), i = r + (e.apex ? e.needs[1] : 0), a = e.apex ? Math.min(e.hold, Math.max(0, n - e.ant - i)) : 0, o = Math.max(.001, n - e.ant - a), s = i > 1e-6 ? o * r / i : e.apex ? o / 2 : o;
	if (t < s) {
		let n = e.ease(t / s);
		return e.legs[0](-e.eps + (1 + e.eps) * n, n);
	}
	return !e.apex || (t -= s, t < a) ? e.legs[0](1) : e.legs[1](e.ease(Math.min(1, (t - a) / Math.max(.001, o - s))));
}
var q = /* @__PURE__ */ new WeakMap();
function J(e) {
	if (q.has(e)) return q.get(e);
	let t = null;
	for (let n of e.steps) {
		if (n.clip === !1 || n.follow || n.place && n.place !== e.place) continue;
		let r = Y(n);
		(!t || r[2] < t[2]) && (t = r);
	}
	return q.set(e, t), t;
}
function Te(e, t, n, r) {
	if (!e || e[2] > Math.min(t[2], n[2]) - 1.5) return null;
	let i = [
		e[0],
		e[1],
		e[2],
		(t[3] + M(n[3] - t[3]) / 2 + 360) % 360,
		e[4]
	];
	return r.arc || K(G(t, n, r, i)) < K(G(t, n, r, null)) ? i : null;
}
var Ee = (e, t) => W(e, t, 0, 0), De = (e, t) => W(e, t, e.steps[t].duration, 0), Oe = (e, t, n, r = J(e)) => {
	let i = De(e, t), a = Ee(e, n), o = {
		...e.steps[n],
		arc: void 0
	};
	return K(G(i, a, o, Te(r, i, a, o)));
};
function ke(e, t, n) {
	let r = e[t];
	if (!r) return 0;
	let i = Z(r)[2] - Y(r)[2];
	if (X(r) && Math.abs(i) >= .001) return Math.sign(i);
	if (t === 0 || r.duration - n >= 2) return 0;
	let a = e.slice(0, t).map((e, t) => e.clip === !1 ? -1 : t).filter((e) => e >= 0).pop();
	if (a === void 0) return 0;
	let o = Y(r)[2] - Z(e[a])[2];
	return Math.abs(o) >= A.zoom ? Math.sign(o) : 0;
}
var Y = (e) => e.view ? [
	e.cam[0],
	e.cam[1],
	e.cam[2],
	e.cam[3],
	h(g(e), e.cam[4])
] : e.cam, X = (e) => !e.follow && (!!e.path?.length || !!e.along || !!(e.hold && (e.hold.zoom || e.hold.bearing || e.hold.pitch)));
function Z(e) {
	if (e.path?.length) return e.path[e.path.length - 1];
	if (e.along) return v(e, 1);
	let t = Y(e), n = e.hold;
	return n ? [
		t[0],
		t[1],
		t[2] + (n.zoom ?? 0),
		(t[3] + (n.bearing ?? 0) + 360) % 360,
		Math.min(85, Math.max(0, t[4] + (n.pitch ?? 0)))
	] : t;
}
var Ae = (e, t) => Q(e, t);
function Q(e, t) {
	let n = e.steps[t], r = e.steps[t - 1];
	if (t === 0) return !!n && e.clip?.opening === "globe" && X(n);
	if (!n || !r || n.fly !== 0 || n.hold?.dwell !== void 0 || !X(n) || !X(r)) return !1;
	let i = Y(n), a = Z(r);
	return Math.abs(i[0] - a[0]) < 1e-6 && Math.abs(i[1] - a[1]) < 1e-6 && Math.abs(i[2] - a[2]) < .001 && Math.abs(M(i[3] - a[3])) < .01 && Math.abs(i[4] - a[4]) < .01;
}
function je(e, t, n, r) {
	let i = e.hold, a = X(e), o = a ? n ? i?.dwell ?? 0 : Math.max(D, i?.dwell ?? 0) : 0, s = a && !e.path?.length ? i?.anticipate ?? 0 : 0, c = t + o + s, l = e.duration - (i?.windup ?? 0) - (a && !r ? Math.max(D, i?.rest ?? 0) : 0);
	return {
		dwell: o,
		ant: s,
		from: c,
		to: Math.max(c, l),
		ease: p(n ? 0 : i?.easeIn ?? .25, r ? 0 : d)
	};
}
var Me = (e, t) => je(e.steps[t], L(e, t), Q(e, t), Q(e, t + 1));
function $(e, t = !0) {
	let n = e.hold;
	return X(e) ? Math.max(D, n?.dwell ?? 0) + (n?.anticipate ?? 0) + (t || e.along ? Ne(e) : 0) + Math.max(D, n?.rest ?? 0) + (n?.windup ?? 0) : D + (n?.windup ? n.windup : .05);
}
function Ne(e) {
	if (!X(e)) return 0;
	let t = Math.max(1, e.capsScale ?? 1);
	return Pe(e) / t;
}
function Pe(e) {
	if (e.path?.length) return E((t) => le([e.cam, ...e.path], f(t)));
	if (e.along) return E((t) => v(e, f(t)));
	let t = e.hold, [n, r, i, a, o] = e.cam;
	return E((e) => {
		let s = f(e);
		return [
			n,
			r,
			i + (t.zoom ?? 0) * s,
			a + (t.bearing ?? 0) * s,
			o + (t.pitch ?? 0) * s
		];
	});
}
function Fe(e, t) {
	let n = e.steps[t];
	if (!n.hold && !n.along || n.follow) return 0;
	let r = L(e, t), i = Math.max(2, Math.ceil((n.duration - r) * 120)), a = 0, o = W(e, t, r, 0);
	for (let s = 1; s <= i; s++) {
		let c = W(e, t, r + (n.duration - r) * s / i, 0), l = T(o, c), u = (n.duration - r) / i;
		a = Math.max(a, l.zoom / u / w.zoom, l.bearing / u / w.bearing, l.pitch / u / w.pitch, l.pan / u / w.pan) / Math.max(1, n.capsScale ?? 1), o = c;
	}
	return a;
}
var Ie = (e, t) => ({
	...e,
	zoom: e.zoom === void 0 ? void 0 : e.zoom * t,
	bearing: e.bearing === void 0 ? void 0 : e.bearing * t,
	pitch: e.pitch === void 0 ? void 0 : e.pitch * t
}), Le = (e, t) => !e && !t || !!e && !!t && e.every((e, n) => Math.abs(e - t[n]) < 1e-9);
function Re(e, t = !1) {
	let n = !1, r = [...e.steps], i = J(e), a = -1;
	for (let o = 0; o < r.length; o++) {
		let s = r[o];
		if (s.clip === !1) continue;
		let c = s;
		if (a >= 0 && !s.follow && !r[a].follow) {
			let t = {
				...e,
				steps: r
			}, n = De(t, a), l = Ee(t, o);
			if (!(s.fly === 0 && Q({
				...e,
				steps: r
			}, o))) {
				if (s.cut) c = {
					...c,
					fly: 0,
					arc: void 0,
					apex: void 0
				};
				else if (!re(n, l) && !Le(n, l) && !s.path?.length && !s.along && !s.view && s.fly !== 0) c = {
					...c,
					cam: [...n],
					fly: 0,
					arc: void 0,
					apex: void 0
				};
				else {
					let e = Te(i, n, l, s), o = ke(r, a, L(t, a)), u = Math.max(_(s), re(n, l) ? k : 0, Math.ceil(K(G(n, l, s, e, !1, o)) * 10) / 10), d = s.flyMax === void 0 ? u : Math.max(k, Math.min(u, s.flyMax));
					(!!e != !!s.arc || !Le(e ?? void 0, s.apex) || d !== _(s)) && (c = {
						...c,
						arc: e ? !0 : void 0,
						apex: e ?? void 0,
						fly: d
					});
				}
			}
		}
		let l = a >= 0 ? c.fly ?? _(c) : 0;
		if (t && c.hold && !c.path?.length && !c.along && X(c) && l + $(c) > c.duration) {
			let e = c.duration - l - $(c, !1), t = e > 0 ? .98 * e / Ne(c) : 0;
			c = {
				...c,
				hold: Ie(c.hold, t >= .5 ? Math.min(1, t) : 0)
			};
		}
		if (c.hold && !c.path?.length && !c.along && X(c)) {
			let e = je(c, l, !1, !1);
			e.to - e.from < 1.499999 && (c = t && l + $(c, !1) + 1.5 > c.duration ? {
				...c,
				hold: Ie(c.hold, 0)
			} : {
				...c,
				duration: Math.ceil((c.duration + k - (e.to - e.from)) * 10) / 10,
				...a >= 0 ? { fly: l } : {}
			});
		}
		let u = Math.ceil((l + $(c)) * 10) / 10;
		u > c.duration && (c = {
			...c,
			duration: u,
			...a >= 0 ? { fly: l } : {}
		});
		let d = Fe({
			...e,
			steps: r.map((e, t) => t === o ? c : e)
		}, o);
		d > 1 && (c = {
			...c,
			...a >= 0 ? { fly: l } : {},
			duration: Math.ceil((l + (c.duration - l) * d * 1.02) * 10) / 10
		}), c !== s && (r[o] = c, n = !0), a = o;
	}
	return n ? {
		...e,
		steps: r
	} : e;
}
var ze = [
	1 / 3,
	1 / 3,
	2 / 3,
	2 / 3
];
function Be(e, t, n, r, i) {
	let a = 1e-6, o = 3 * e, s = 3 * (n - e) - o, c = 1 - o - s, l = 3 * t, u = 3 * (r - t) - l, d = 1 - l - u, f = (e) => ((c * e + s) * e + o) * e, p = (e) => ((d * e + u) * e + l) * e, m = (e) => (3 * c * e + 2 * s) * e + o, h = i;
	for (let e = 0; e < 8; e++) {
		let e = f(h) - i;
		if (Math.abs(e) < a) return p(h);
		let t = m(h);
		if (Math.abs(t) < a) break;
		h -= e / t;
	}
	let g = 0, _ = 1;
	if (h = i, h < g) return p(g);
	if (h > _) return p(_);
	for (; g < _;) {
		let e = f(h);
		if (Math.abs(e - i) < a) return p(h);
		i > e ? g = h : _ = h, h = (_ - g) * .5 + g;
	}
	return p(h);
}
function Ve(e, t) {
	let n = e.length;
	if (n === 0) return 0;
	if (t <= e[0][0]) return e[0][1];
	if (t >= e[n - 1][0]) return e[n - 1][1];
	let r = 0;
	for (; e[r + 1][0] <= t;) r++;
	let [i, a, o = ze] = e[r], [s, c] = e[r + 1];
	return o === "hold" ? a : a + (c - a) * Be(o[0], o[1], o[2], o[3], (t - i) / (s - i));
}
var He = [
	"lng",
	"lat",
	"zoom",
	"bearing",
	"pitch"
], Ue = (e, t, n) => e === 0 ? 0 : Math.max(.001, Math.min(t, n ?? Math.min(3, t * .6)));
function We(e, t, n, r, i) {
	let a = n - t, o = i - r;
	return t !== r || n !== i ? e < t ? t > 0 ? e * r / t : 0 : r + (a > 0 ? (e - t) * o / a : 0) : e;
}
function Ge(e, t, n, r) {
	let i = We(t, n, r, e.fly, e.duration), a = {
		lng: 0,
		lat: 0,
		zoom: 0,
		bearing: 0,
		pitch: 0
	};
	for (let t of He) {
		let n = e.keys[t];
		n?.length && (a[t] = Ve(n, i));
	}
	return a;
}
export { F as A, A as B, be as C, L as D, ue as E, te as F, w as G, E as H, j as I, T as K, D as L, oe as M, ae as N, de as O, ie as P, k as R, W as S, B as T, M as U, N as V, re as W, je as _, De as a, ke as b, Oe as c, J as d, X as f, Me as g, $ as h, Te as i, O as j, I as k, K as l, G as m, Ue as n, Z as o, Re as p, C as q, Ae as r, we as s, Ge as t, Fe as u, Ee as v, U as w, Se as x, Y as y, ne as z };
