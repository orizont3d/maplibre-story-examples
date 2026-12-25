import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { a as t, g as n } from "./ez-trees-B1N_HW6N.js";
import { a as r, t as i } from "./car-lanes-DS7Wc0-h.js";
var a = /* @__PURE__ */ e({
	PARK_RAMP: () => o,
	PARK_RAMP_LABEL: () => c,
	findEntrances: () => p,
	onParkRamp: () => E,
	onRamp: () => v,
	parkRampLook: () => s,
	parkRampNow: () => w,
	pastPortal: () => y,
	planRamp: () => g,
	portalHider: () => D,
	rampCut: () => O,
	rampDepth: () => _,
	rampFrame: () => m,
	rampPlan: () => h,
	setParkRamp: () => T,
	sinkRampLanes: () => x,
	withRamp: () => b
}), o = {
	enabled: !1,
	src: "data/cluj-napoca/utopia-hero.geojson",
	width: 6.5,
	length: 22,
	slope: .13,
	tunnel: 8,
	wall: .3,
	parapet: 1,
	liftClear: 30
}, s = (e) => ({
	...o,
	...e?.parkRamp ?? {}
}), c = {
	en: "The ramp to the underground car park is illustrative",
	ro: "Rampa spre parcarea subterană este ilustrativă"
}, l = {
	motorway: 6,
	trunk: 6,
	primary: 5,
	secondary: 4,
	tertiary: 3,
	minor: 2,
	service: 1
}, u = (e, t, n, r) => {
	let i = [t[0] - e[0], t[1] - e[1]], a = [r[0] - n[0], r[1] - n[1]], o = i[0] * a[1] - i[1] * a[0];
	if (Math.abs(o) < 1e-12) return null;
	let s = ((n[0] - e[0]) * a[1] - (n[1] - e[1]) * a[0]) / o, c = ((n[0] - e[0]) * i[1] - (n[1] - e[1]) * i[0]) / o;
	return s >= 0 && s <= 1 && c >= 0 && c <= 1 ? s : null;
}, d = (e, t, n) => {
	let r = n[0] - t[0], i = n[1] - t[1], a = r * r + i * i, o = a ? Math.max(0, Math.min(1, ((e[0] - t[0]) * r + (e[1] - t[1]) * i) / a)) : 0, s = [t[0] + r * o, t[1] + i * o];
	return {
		q: s,
		d: Math.hypot(e[0] - s[0], e[1] - s[1])
	};
}, f = (e, t) => {
	let n = Infinity;
	for (let r = 1; r < t.length; r++) n = Math.min(n, d(e, t[r - 1], t[r]).d);
	return n;
};
function p(e, r, a) {
	let o = e[0]?.[0];
	if (!o || o.length < 3) return [];
	let s = n(o[0]), c = e.map((e) => e.map((e) => e.map(s.to))), p = r.filter((e) => i.includes(e.cls)), m = p.map((e) => e.coords.map(s.to)), h = p.map((e) => e.cls), g = a.lift ? s.to(a.lift) : null, _ = a.near ? s.to(a.near) : null, v = [];
	for (let e of r) {
		if (!(e.cls === "service" || i.includes(e.cls)) || e.coords.length < 2) continue;
		let n = e.coords.map(s.to);
		for (let r of c) {
			let o = r[0];
			for (let c = 1; c < n.length; c++) for (let p = 1; p < o.length; p++) {
				let y = u(n[c - 1], n[c], o[p - 1], o[p]);
				if (y === null) continue;
				let b = [n[c - 1][0] + (n[c][0] - n[c - 1][0]) * y, n[c - 1][1] + (n[c][1] - n[c - 1][1]) * y], x = n[c][0] - n[c - 1][0], S = n[c][1] - n[c - 1][1], C = Math.hypot(x, S);
				x /= C, S /= C;
				let w = t([b[0] + x * 2, b[1] + S * 2], r), T = w ? 1 : -1, E = [b, ...w ? n.slice(0, c).reverse() : n.slice(c)], D = b, O = [b], k = e.cls;
				if (!i.includes(e.cls)) {
					let e = E[E.length - 1], t = null;
					for (let n = 0; n < m.length; n++) for (let r = 1; r < m[n].length; r++) {
						let i = d(e, m[n][r - 1], m[n][r]);
						(!t || i.d < t.d) && (t = {
							...i,
							k: n
						});
					}
					if (!t || t.d > 2) continue;
					k = h[t.k], D = t.q, O = [t.q, ...E.slice(0, -1).reverse()], Math.hypot(O[0][0] - O[1][0], O[0][1] - O[1][1]) < .3 && O.splice(1, 1);
				}
				if (g && Math.hypot(b[0] - g[0], b[1] - g[1]) < a.liftClear) continue;
				let A = _ ? -f(_, n) : (l[k] ?? 0) * 1e3 + (g ? Math.hypot(b[0] - g[0], b[1] - g[1]) : 0);
				v.push({
					at: s.from(b),
					p: b,
					angle: Math.atan2(S * T, x * T),
					join: s.from(D),
					approach: O.map(s.from),
					cls: e.cls,
					score: A
				});
			}
		}
	}
	v.sort((e, t) => t.score - e.score);
	let y = [], b = [];
	for (let e of v) b.some((t) => Math.hypot(t[0] - e.p[0], t[1] - e.p[1]) < 10) || (b.push(e.p), y.push({
		at: e.at,
		angle: e.angle,
		join: e.join,
		approach: e.approach,
		cls: e.cls
	}));
	return y;
}
function m(e) {
	let t = n(e.at), r = Math.cos(e.angle), i = Math.sin(e.angle);
	return {
		to: (e) => {
			let [n, a] = t.to(e);
			return [n * r + a * i, -n * i + a * r];
		},
		from: ([e, n]) => t.from([e * r - n * i, e * i + n * r])
	};
}
function h(e, i, a) {
	let o = i[0]?.[0];
	if (!o) return null;
	let s = n(o[0]), c = i.map((e) => e.map((e) => e.map(s.to))), l = (e) => c.some((n) => t(s.to(e), n)), u = m(e), d = a.width / 2 + a.wall, f = a.length + a.tunnel, p = -1;
	for (let e = .5; e <= 8; e += .5) if (l(u.from([e, -d])) && l(u.from([e, d]))) {
		p = e;
		break;
	}
	if (p < 0) return null;
	let h = u.from([p, 0]), g = m({
		at: h,
		angle: e.angle
	});
	for (let e = 0; e <= 12; e++) for (let t of [
		-d,
		0,
		d
	]) if (!l(g.from([f * e / 12, t]))) return null;
	if (a.lift) {
		let e = g.to(a.lift), t = Math.max(0, -e[0], e[0] - f), n = Math.max(0, Math.abs(e[1]) - d);
		if (Math.hypot(t, n) < a.liftClear) return null;
	}
	let _ = [
		[0, -d],
		[f, -d],
		[f, d],
		[0, d],
		[0, -d]
	].map(g.from), v = [
		...e.approach.slice(0, -1),
		e.at,
		...p > .6 ? [h] : [],
		g.from([a.length, 0]),
		g.from([f - 1, 0])
	], y = a.length * a.slope, b = `${r(h[0], h[1])}|${e.angle.toFixed(3)}|${a.width}|${a.length}|${a.slope}|${a.tunnel}`;
	return {
		at: h,
		angle: e.angle,
		join: e.join,
		width: a.width,
		length: a.length,
		slope: a.slope,
		drop: y,
		tunnel: a.tunnel,
		wall: a.wall,
		parapet: a.parapet,
		street: v,
		footprint: _,
		key: b
	};
}
function g(e, t, n) {
	for (let r of p(e, t, n)) {
		let t = h(r, e, n);
		if (t) return t;
	}
	return null;
}
function _(e, t) {
	let [n, r] = m(e).to(t);
	return Math.abs(r) > e.width / 2 + e.wall + .5 ? 0 : Math.max(0, Math.min(e.length, n)) * e.slope;
}
function v(e, t, n = 0) {
	let [r, i] = m(e).to(t);
	return r >= -n && r <= e.length + e.tunnel + n && Math.abs(i) <= e.width / 2 + e.wall + n;
}
function y(e, t, n = 1) {
	let [r, i] = m(e).to(t);
	return r > e.length + n && Math.abs(i) <= e.width / 2 + .5;
}
function b(e, t) {
	let a = n(t.join), o = a.to(t.join), s = r(t.join[0], t.join[1]), c = e.map((e) => {
		if (!i.includes(e.cls) || e.coords.some(([e, t]) => r(e, t) === s)) return e;
		let n = e.coords.map(a.to);
		for (let r = 1; r < n.length; r++) if (d(o, n[r - 1], n[r]).d < .6) return {
			...e,
			coords: [
				...e.coords.slice(0, r),
				t.join,
				...e.coords.slice(r)
			]
		};
		return e;
	});
	return c.push({
		cls: "minor",
		oneway: 0,
		coords: t.street
	}), c;
}
function x(e, t) {
	for (let n of e) if (n.ll) for (let e = 0; e < n.ll.length && e < n.z.length; e++) {
		let r = _(t, n.ll[e]);
		r > 0 && (n.z[e] -= r);
	}
}
var S = null, C = /* @__PURE__ */ new Set(), w = () => S;
function T(e) {
	if ((e?.key ?? "") !== (S?.key ?? "")) {
		S = e;
		for (let t of C) t(e);
	}
}
function E(e) {
	return C.add(e), () => C.delete(e);
}
function D(e, t, n = 1) {
	let r = m(e), i = t(...e.at), a = t(...r.from([e.length, 0])), o = Math.hypot(a[0] - i[0], a[1] - i[1]) || 1, s = (a[0] - i[0]) / o, c = (a[1] - i[1]) / o, l = e.length + e.tunnel + 2, u = e.width / 2 + .5;
	return (e, t) => {
		let r = (e - i[0]) * s + (t - i[1]) * c, a = -(e - i[0]) * c + (t - i[1]) * s;
		return r > o + n && r < o + l && Math.abs(a) <= u;
	};
}
function O(e, t, r) {
	if (!e) return {
		trees: t,
		alleys: r
	};
	let i = t.filter((t) => !v(e, [t.lng, t.lat], 2));
	if (!r) return {
		trees: i,
		alleys: r
	};
	let a = [];
	for (let t of r) {
		let n = [];
		for (let r of t) v(e, r, 1.5) ? (n.length > 1 && a.push(n), n = []) : n.push(r);
		n.length > 1 && a.push(n);
	}
	let o = n(e.at);
	return {
		trees: i,
		alleys: a.filter((e) => {
			let t = 0;
			for (let n = 1; n < e.length; n++) {
				let r = o.to(e[n - 1]), i = o.to(e[n]);
				t += Math.hypot(i[0] - r[0], i[1] - r[1]);
			}
			return t >= 4;
		})
	};
}
export { g as a, T as c, a as i, x as l, s as n, D as o, w as r, O as s, E as t, b as u };
