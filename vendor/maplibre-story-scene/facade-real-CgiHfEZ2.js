var e = {
	w: 1.722,
	l: 1.134,
	thickness: .035,
	frame: .02,
	cellsAcross: 18,
	cellsUp: 6
}, t = {
	tilt: 12,
	gap: .02,
	setback: 1,
	clearance: .12,
	aisle: .7,
	aisleEvery: 10,
	ewTilt: 10,
	ewRidge: .02,
	ewValley: .3
}, n = {
	window: [10, 14],
	noon: [12, 12]
}, r = .3, i = (e) => e * Math.PI / 180;
function a(e, t) {
	let n = i(e), r = i(-23.44), a = i(15 * (t - 12)), o = Math.sin(n) * Math.sin(r) + Math.cos(n) * Math.cos(r) * Math.cos(a), s = Math.asin(o), c = Math.atan2(Math.cos(r) * Math.sin(a), Math.cos(n) * Math.sin(r) * -1 + Math.sin(n) * Math.cos(r) * Math.cos(a));
	return {
		altitude: s * 180 / Math.PI,
		offSouth: c * 180 / Math.PI
	};
}
function o(e, t = n.window, r = 0) {
	let o = 0;
	for (let n of [
		t[0],
		t[1],
		Math.min(Math.max(12, t[0]), t[1])
	]) {
		let t = a(e, n);
		o = Math.max(o, Math.cos(i(t.offSouth - r)) / Math.tan(i(Math.max(1, t.altitude))));
	}
	return o;
}
function s(r, a = t.tilt, s = e.l, c = n.window, l = 0) {
	let u = i(a);
	return s * Math.cos(u) + s * Math.sin(u) * o(r, c, l);
}
var c = 2 * Math.PI * 6371008.8, l = (e) => (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e * Math.PI / 360))) / 360;
function u(e, t, n) {
	let r = c * Math.cos(i(n[1]));
	return [(e - n[0]) / 360 * r, (l(n[1]) - l(t)) * r];
}
function d(e, t, n) {
	let r = c * Math.cos(i(n[1])), a = l(n[1]) - t / r;
	return [n[0] + e / r * 360, 360 / Math.PI * Math.atan(Math.exp((180 - a * 360) * Math.PI / 180)) - 90];
}
function f(e, t, n) {
	let r = !1;
	for (let i of n) for (let n = 0, a = i.length - 1; n < i.length; a = n++) {
		let [o, s] = i[n], [c, l] = i[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
function p(e, t, n, r, i, a) {
	let o = i - n, s = a - r, c = o * o + s * s, l = c === 0 ? 0 : Math.max(0, Math.min(1, ((e - n) * o + (t - r) * s) / c)), u = n + l * o - e, d = r + l * s - t;
	return u * u + d * d;
}
function m(e, t, n, r, i, a) {
	if (!f((e + n) / 2, (t + r) / 2, i)) return !1;
	let o = a * a, s = [
		[e, t],
		[n, t],
		[n, r],
		[e, r]
	];
	for (let c of i) for (let i = 0, l = c.length - 1; i < c.length; l = i++) {
		let [u, d] = c[l], [f, m] = c[i];
		if (!(Math.max(u, f) < e - a || Math.min(u, f) > n + a || Math.max(d, m) < t - a || Math.min(d, m) > r + a)) {
			for (let [i, a] of [[u, d], [f, m]]) {
				let s = Math.max(e - i, 0, i - n), c = Math.max(t - a, 0, a - r);
				if (s * s + c * c < o) return !1;
			}
			for (let [e, t] of s) if (p(e, t, u, d, f, m) < o) return !1;
			for (let e = 0; e < 4; e++) {
				let t = s[e], n = s[(e + 1) % 4], r = (f - u) * (t[1] - d) - (m - d) * (t[0] - u), i = (f - u) * (n[1] - d) - (m - d) * (n[0] - u), a = (n[0] - t[0]) * (d - t[1]) - (n[1] - t[1]) * (u - t[0]), o = (n[0] - t[0]) * (m - t[1]) - (n[1] - t[1]) * (f - t[0]);
				if (r > 0 != i > 0 && a > 0 != o > 0) return !1;
			}
		}
	}
	return !0;
}
function h(r, a, o = {}) {
	let c = o.orientation ?? "south", l = c === "east-west", u = l ? t.ewTilt : o.tilt ?? t.tilt, d = o.setback ?? t.setback, f = o.gap ?? t.gap, p = o.aisle ?? t.aisle, h = o.aisleEvery ?? t.aisleEvery, g = o.moduleW ?? e.w, _ = o.moduleL ?? e.l, v = _ * Math.cos(i(u)), y = l ? 2 * v + t.ewRidge + t.ewValley : s(a, u, _, o.shadeFree ?? n.window, o.facing ?? 0), b = [];
	if (!r.length || r[0].length < 3) return {
		modules: b,
		rows: 0,
		pitch: y,
		depth: v,
		tilt: u,
		orientation: c
	};
	let x = l ? r.map((e) => e.map(([e, t]) => [t, e])) : r, S = Infinity, C = -Infinity, w = Infinity, T = -Infinity;
	for (let [e, t] of x[0]) S = Math.min(S, e), C = Math.max(C, e), w = Math.min(w, t), T = Math.max(T, t);
	let E = g + f, D = (e) => (l ? Math.floor(e / 2) * y + e % 2 * (v + t.ewRidge) : e * y) + (h > 0 ? Math.floor(e / h) * p : 0), O = 0;
	for (let e = 0;; e++) {
		let t = w + d + D(e);
		if (t + v > T - d) break;
		let n = 0;
		for (let r = 0;; r++) {
			let i = S + d + r * E;
			if (i + g > C - d) break;
			m(i, t, i + g, t + v, x, d) && (b.push(l ? {
				x: t,
				y: i,
				w: v,
				d: g,
				face: e % 2 ? "E" : "W",
				row: O,
				col: n
			} : {
				x: i,
				y: t,
				w: g,
				d: v,
				face: "S",
				row: O,
				col: n
			}), n++);
		}
		n && O++;
	}
	return {
		modules: b,
		rows: O,
		pitch: y,
		depth: v,
		tilt: u,
		orientation: c
	};
}
var g = ([e, t], n) => {
	let r = Math.cos(i(n)), a = Math.sin(i(n));
	return [e * r - t * a, e * a + t * r];
};
function _(e, t = {}) {
	if (!e.fields?.length) return h(e.rings, e.center[1], t);
	let n = e.rotation ?? 0, r = (e) => {
		let t = Infinity, n = Infinity;
		for (let [r, i] of e[0]) t = Math.min(t, r), n = Math.min(n, i);
		return [t, n];
	}, i = [...n ? e.fields.map((e) => e.map((e) => e.map((e) => g(e, n)))) : e.fields].sort((e, t) => {
		let [n, i] = r(e), [a, o] = r(t);
		return Math.round(i * 1e3) - Math.round(o * 1e3) || Math.round(n * 1e3) - Math.round(a * 1e3);
	}), a = 0, o = [], s = null;
	for (let r of i) {
		let i = h(r, e.center[1], {
			...t,
			setback: 0,
			facing: n
		});
		for (let e of i.modules) o.push({
			...e,
			row: e.row + a
		});
		a += i.rows, s = i;
	}
	let c = s ?? h(e.rings, e.center[1], t);
	return {
		modules: o,
		rows: a,
		pitch: c.pitch,
		depth: c.depth,
		tilt: c.tilt,
		orientation: c.orientation,
		...n ? { rotation: n } : {}
	};
}
var v = [15.2, 16.4], y = (e) => Math.min(1, Math.max(0, (e - v[0]) / (v[1] - v[0])));
function b(e) {
	let t = e?.features?.[0], n = t?.geometry?.type === "Polygon" ? t.geometry.coordinates : null, r = t?.properties ?? {}, i = r.center;
	if (!n?.length || !Array.isArray(i) || i.length !== 2) return null;
	let a = n.map((e) => (e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.slice(0, -1) : e).map(([e, t]) => u(e, t, i))), o = (e) => typeof e == "number" && Number.isFinite(e) ? e : null, s = (e) => e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.slice(0, -1) : e, c = Array.isArray(r.fields) ? r.fields.map((e) => e.map((e) => s(e).map(([e, t]) => u(e, t, i)))) : void 0, l = Array.isArray(r.terrace) ? r.terrace : null, d = Array.isArray(r.trees) ? r.trees : [], f = o(r.rotation_deg), p = Array.isArray(r.parapet) ? r.parapet : void 0, m = o(r.parapet_h) ?? void 0;
	return {
		id: String(r.id ?? ""),
		name: typeof r.name == "string" ? r.name : null,
		center: [i[0], i[1]],
		h: o(r.h),
		rings: a,
		modules: o(r.modules),
		coverPct: o(r.cover_pct),
		...c ? { fields: c } : {},
		...f ? { rotation: f } : {},
		...p?.length ? {
			parapet: p,
			parapetH: m
		} : {},
		terrace: l,
		trees: d
	};
}
var x = {
	enabled: !1,
	delay: .6,
	seconds: 2.6,
	tilt: t.tilt,
	reflection: .6,
	glint: 1,
	spacing: "window",
	orientation: "south"
}, S = (e) => ({
	tilt: e.tilt,
	shadeFree: n[e.spacing],
	orientation: e.orientation
});
function C(e) {
	let t = e?.fx?.solarPanels, n = {
		...x,
		...t ?? {}
	};
	return {
		enabled: !!n.enabled,
		delay: Math.max(0, Number(n.delay) || 0),
		seconds: Math.max(0, Number(n.seconds) || 0),
		tilt: Math.min(35, Math.max(0, Number(n.tilt) || 0)),
		reflection: Math.min(1, Math.max(0, Number(n.reflection) || 0)),
		glint: Math.min(2, Math.max(0, Number(n.glint ?? x.glint) || 0)),
		spacing: n.spacing === "noon" ? "noon" : "window",
		orientation: n.orientation === "east-west" ? "east-west" : "south"
	};
}
var w = .25;
function T(e, t, n = !1) {
	return n || !(t.seconds > 0) ? 1 : Math.min(1, Math.max(0, (e - t.delay) / t.seconds));
}
function E(e, t) {
	let n = 0;
	for (let r = 0; r < e.steps.length; r++) {
		let i = e.steps[r];
		if (t < n + i.duration || r === e.steps.length - 1) return i.fx?.solarPanels?.enabled ? Math.max(0, t - n) : null;
		n += i.duration;
	}
	return null;
}
var D = null, O = null;
function k(e) {
	e !== D && (D = e, e !== null && O?.(e));
}
var A = () => D;
function j(e) {
	O = e;
}
var M = {
	enabled: !1,
	strength: 1,
	bounce: .2,
	ao: .3,
	aoHeight: 25,
	recess: .18,
	materialMix: .6,
	roofTone: .3,
	dayWindows: !0,
	nightFloor: .55,
	contact: .2,
	glassFromH: 0,
	glassNight: .8,
	neonA: "#ff4fb0",
	neonB: "#3fd8ff",
	unknownFull: !0,
	onlySources: [],
	onlyDated: !1,
	typeMix: !1,
	glassShare: .45,
	panelShare: .35,
	groundFloor: 0,
	plinth: 0,
	plinthHeight: .9,
	plinthColor: "#6e665c",
	cornice: 0
}, N = {
	enabled: !1,
	share: .55,
	trail: 1.2,
	density: .85,
	real3d: !1
}, P = {
	enabled: !1,
	cover: .85,
	trees: 1,
	treesFromZoom: 16
}, F = {
	enabled: !1,
	share: .45,
	pitch: 2.4
};
function I(e) {
	let t = e.slice().sort((e, t) => e[0] - t[0] || e[1] - t[1]), n = (e, t, n) => (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]), r = [], i = [];
	for (let e of t) {
		for (; r.length >= 2 && n(r[r.length - 2], r[r.length - 1], e) <= 0;) r.pop();
		r.push(e);
	}
	for (let e = t.length - 1; e >= 0; e--) {
		let r = t[e];
		for (; i.length >= 2 && n(i[i.length - 2], i[i.length - 1], r) <= 0;) i.pop();
		i.push(r);
	}
	let a = r.slice(0, -1).concat(i.slice(0, -1)), o = (e) => {
		let t = Math.cos(e), n = Math.sin(e), r = Infinity, i = -Infinity, o = Infinity, s = -Infinity;
		for (let [e, c] of a) {
			let a = e * t + c * n, l = -e * n + c * t;
			r = Math.min(r, a), i = Math.max(i, a), o = Math.min(o, l), s = Math.max(s, l);
		}
		return {
			u0: r,
			u1: i,
			v0: o,
			v1: s,
			area: (i - r) * (s - o)
		};
	}, s = 0, c = Infinity;
	for (let e = 0; e < a.length; e++) {
		let [t, n] = a[e], [r, i] = a[(e + 1) % a.length];
		if (Math.hypot(r - t, i - n) < 1e-6) continue;
		let l = Math.atan2(i - n, r - t), u = o(l).area;
		u < c - 1e-9 && (c = u, s = l);
	}
	let l = Math.PI / 2, u = s - l * Math.round(s / l);
	u <= -Math.PI / 4 + 1e-9 && (u += l);
	let d = o(u);
	if (!isFinite(d.u0)) return {
		angle: 0,
		origin: [0, 0],
		size: [0, 0]
	};
	let f = Math.cos(u), p = Math.sin(u);
	return {
		angle: u,
		origin: [d.u0 * f - d.v0 * p, d.u0 * p + d.v0 * f],
		size: [d.u1 - d.u0, d.v1 - d.v0]
	};
}
function L(e, t) {
	let n = e.flat();
	if (n.length < 3) return {
		angle: 0,
		origin: [0, 0],
		size: [0, 0]
	};
	let r = Math.PI / 2, i = (e) => (e % r + r) % r, a = [], o = 0;
	for (let n of e) for (let r = 0; r < n.length - 1; r++) {
		let s = n[r + 1][0] - n[r][0], c = n[r + 1][1] - n[r][1], l = Math.hypot(s, c);
		l < .05 || t?.[e.indexOf(n)]?.[r] || (a.push({
			a: i(Math.atan2(c, s)),
			len: l
		}), o += l);
	}
	let s = 3 * Math.PI / 180, c = (e, t) => {
		let n = Math.abs(e - t);
		return Math.min(n, r - n) <= s;
	}, l = 0, u = 0;
	for (let e of a) {
		let t = 0, n = 0, i = e.a;
		for (let e of a) if (c(e.a, i)) {
			let a = e.a - i;
			a > r / 2 && (a -= r), a < -r / 2 && (a += r), t += e.len, n += e.len * a;
		}
		t > u + 1e-9 && (u = t, l = i + n / t);
	}
	if (!(o > 0) || u < .4 * o) return I(n);
	let d = l - r * Math.round(l / r);
	d <= -Math.PI / 4 + 1e-9 && (d += r);
	let f = Math.cos(d), p = Math.sin(d), m = Infinity, h = -Infinity, g = Infinity, _ = -Infinity;
	for (let [e, t] of n) {
		let n = e * f + t * p, r = -e * p + t * f;
		m = Math.min(m, n), h = Math.max(h, n), g = Math.min(g, r), _ = Math.max(_, r);
	}
	return {
		angle: d,
		origin: [m * f - g * p, m * p + g * f],
		size: [h - m, _ - g]
	};
}
function R(e, t, n) {
	let r = Math.cos(e.angle), i = Math.sin(e.angle), a = t - e.origin[0], o = n - e.origin[1];
	return [a * r + o * i, -a * i + o * r];
}
function z(e, t = 12) {
	return [e[0] / Math.max(1, Math.round(e[0] / t)), e[1] / Math.max(1, Math.round(e[1] / t))];
}
var B = (e) => Math.min(1, Math.max(0, e)), V = (e, t, n) => {
	let r = B((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function H(e) {
	let t = V(0, 25, e), n = [
		1,
		.62,
		.36
	], r = [
		1,
		.97,
		.92
	];
	return {
		color: n.map((e, n) => e + (r[n] - e) * t),
		strength: V(-1, 8, e)
	};
}
export { C, E as S, _, L as a, y as b, H as c, r as d, e as f, b as g, d as h, F as i, w as l, T as m, M as n, z as o, x as p, P as r, R as s, N as t, t as u, S as v, A as w, k as x, j as y };
