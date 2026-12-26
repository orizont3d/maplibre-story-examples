import { r as e } from "./manifest-CPwz3G1i.js";
import { r as t, t as n } from "./data-12-ixFeH.js";
function r(e, t) {
	let n = t[0] - e[0], r = t[1] - e[1], i = Math.hypot(n, r);
	if (i === 0) return null;
	let a = [n / i, r / i];
	return {
		a: e,
		b: t,
		dir: a,
		normal: [-a[1], a[0]],
		length: i
	};
}
var i = (e, t) => (t[0] - e.a[0]) * e.normal[0] + (t[1] - e.a[1]) * e.normal[1], a = 111320, o = (e, t) => [(t[0] - e[0]) * a * Math.cos(e[1] * Math.PI / 180), (t[1] - e[1]) * a];
function s(e) {
	let t = e.filter((e) => e.geometry?.type === "LineString" && (e.properties?.kind ?? "canal") === "canal" && Array.isArray(e.geometry.coordinates) && e.geometry.coordinates.length > 1).sort((e, t) => (e.properties?.order ?? 0) - (t.properties?.order ?? 0));
	if (!t.length) return null;
	let n = [], r = [], i = [];
	for (let e of t) {
		let t = r.length ? r[r.length - 1] : 0;
		for (let t of e.geometry.coordinates) {
			let e = [t[0], t[1]], i = n[n.length - 1];
			if (!i) {
				n.push(e), r.push(0);
				continue;
			}
			let a = Math.hypot(...o(i, e));
			a < 1e-6 || (n.push(e), r.push(r[r.length - 1] + a));
		}
		e.properties?.hidden && i.push([t, r[r.length - 1]]);
	}
	let a = (t) => {
		let n = e.find((e) => e.geometry?.type === "Point" && e.properties?.kind === t)?.geometry.coordinates;
		return n && n.length > 1 ? [n[0], n[1]] : null;
	};
	return {
		points: n,
		along: r,
		length: r[r.length - 1],
		hidden: i,
		intake: a("intake"),
		outfall: a("outfall")
	};
}
function c(e, t) {
	let { points: n, along: r } = e;
	if (t <= 0) return n[0];
	for (let e = 1; e < n.length; e++) if (r[e] >= t) {
		let i = (t - r[e - 1]) / (r[e] - r[e - 1] || 1);
		return [n[e - 1][0] + (n[e][0] - n[e - 1][0]) * i, n[e - 1][1] + (n[e][1] - n[e - 1][1]) * i];
	}
	return n[n.length - 1];
}
function l(e, t, n) {
	let r = [c(e, t)];
	return e.points.forEach((i, a) => {
		e.along[a] > t && e.along[a] < n && r.push(i);
	}), r.push(c(e, n)), r;
}
function u(e, t) {
	let n = t[0], a = r([0, 0], o(n, t[1]));
	if (!a) return -1;
	let s = e.points.map((e) => o(n, e));
	for (let t = 0; t + 1 < s.length; t++) {
		let n = i(a, s[t]), r = i(a, s[t + 1]);
		if (n > 0 == r > 0 || n === r) continue;
		let o = n / (n - r), c = s[t][0] + (s[t + 1][0] - s[t][0]) * o, l = s[t][1] + (s[t + 1][1] - s[t][1]) * o, u = c * a.dir[0] + l * a.dir[1];
		if (u < 0 || u > a.length) continue;
		let d = e.along[t] + (e.along[t + 1] - e.along[t]) * o, f = e.hidden.findIndex(([e, t]) => d >= e && d <= t);
		if (f >= 0) return f;
	}
	return -1;
}
var d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
function p(e) {
	let r = f.get(e);
	if (!r) {
		if (t(e, "canal.geojson") === !1) return d.set(e, null), Promise.resolve(null);
		r = fetch(n(`data/${e}/canal.geojson`)).then((e) => e.ok ? e.json() : null).then((e) => e?.features ? s(e.features) : null).catch(() => null).then((t) => (d.set(e, t), t)), f.set(e, r);
	}
	return r;
}
function m(e) {
	return !f.has(e) && typeof fetch == "function" && p(e), d.get(e) ?? null;
}
var h = 111320, g = Math.PI / 180, _ = (e) => h * Math.cos(e * g), v = (e, t) => [(t[0] - e[0]) * _(e[1]), (t[1] - e[1]) * h], y = (e, t) => [e[0] + t[0] / _(e[1]), e[1] + t[1] / h], b = {
	enabled: !1,
	line: [[23.594, 46.781], [23.594, 46.766]],
	width: 500,
	cols: 120,
	rows: 36,
	floor: 40,
	exag: 4,
	tube: [],
	tubeRadius: 5,
	pulses: {
		count: 5,
		seconds: 14,
		width: .03,
		color: "#5cc8ff",
		spacing: 0,
		speed: 0
	},
	dissolve: {
		at: 6,
		seconds: 2.5
	},
	face: "#8a7767",
	ground: "#cdd3d6",
	whole: !1,
	block: !0,
	open: {
		radius: .55,
		lighten: .4
	},
	labels: !1,
	schematic: {
		at: 3,
		seconds: 0
	}
};
function x(e) {
	let [t, n] = e.line;
	return r([0, 0], v(t, n));
}
var S = (e) => ({
	normal: [
		e.normal[0],
		e.normal[1],
		0
	],
	constant: -(e.normal[0] * e.a[0] + e.normal[1] * e.a[1])
});
function C(e) {
	let t = x(e);
	if (!t) return [];
	let n = e.line[0], r = [];
	for (let i = 0; i <= e.rows; i++) for (let a = 0; a <= e.cols; a++) {
		let o = t.length * a / e.cols, s = e.width * i / e.rows;
		r.push(y(n, [t.dir[0] * o + t.normal[0] * s, t.dir[1] * o + t.normal[1] * s]));
	}
	return r;
}
function w(e) {
	let t = [0];
	for (let n = 1; n < e.length; n++) {
		let [r, i] = v(e[n - 1], e[n]);
		t.push(t[n - 1] + Math.hypot(r, i));
	}
	return t;
}
function T(e, t, n) {
	let r = C(e), i = t.filter((e) => e !== null), a = i.length ? Math.min(...i) : 0, o = [];
	r.forEach((r, i) => {
		let [s, c] = n(r);
		o.push(s, c, (t[i] ?? a) * e.exag);
	});
	let s = [], c = e.cols + 1;
	for (let t = 0; t < e.rows; t++) for (let n = 0; n < e.cols; n++) {
		let e = t * c + n;
		s.push(e, e + 1, e + c, e + 1, e + c + 1, e + c);
	}
	return {
		positions: o,
		indices: s
	};
}
function E(e, t, n) {
	let r = C(e).slice(0, e.cols + 1), i = t.slice(0, e.cols + 1).filter((e) => e !== null), a = i.length ? Math.min(...i) : 0, o = (a - e.floor) * e.exag, s = [], c = [];
	r.forEach((r, i) => {
		let [c, l] = n(r);
		s.push(c, l, (t[i] ?? a) * e.exag, c, l, o);
	});
	for (let e = 0; e < r.length - 1; e++) {
		let t = e * 2;
		c.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
	}
	return {
		positions: s,
		indices: c,
		floorZ: o
	};
}
function D(e, t) {
	let n = x(e);
	if (!n) return null;
	let r = e.line[0], a = t.map((e) => v(r, e));
	for (let e = 0; e + 1 < a.length; e++) {
		let t = i(n, a[e]), o = i(n, a[e + 1]);
		if (t > 0 == o > 0 || t === o) continue;
		let s = t / (t - o), c = [a[e][0] + (a[e + 1][0] - a[e][0]) * s, a[e][1] + (a[e + 1][1] - a[e][1]) * s], l = c[0] * n.dir[0] + c[1] * n.dir[1];
		return l < 0 || l > n.length ? null : {
			point: y(r, c),
			along: l
		};
	}
	return null;
}
function O(e, t, n) {
	if (t || n.dissolve.seconds <= 0) return 1;
	let r = Math.min(1, Math.max(0, (e - n.dissolve.at) / n.dissolve.seconds));
	return 1 - r * r * (3 - 2 * r);
}
var k = (e, t) => t === "ro" ? `exagerare verticală x${e.exag}` : `vertical exaggeration x${e.exag}`;
function A(e, t) {
	return e.filter((e) => e.height !== null && Number.isFinite(e.height)).map((e) => ({
		id: e.id,
		at: e.at,
		text: `${e.name[t]} ${Math.round(e.height)} m`
	}));
}
function j(e, t) {
	if (e.whole) return t && t.points.length > 1 ? {
		points: t.points,
		hidden: t.hidden
	} : null;
	if (e.tube.length > 1) return {
		points: e.tube,
		hidden: [[0, Infinity]]
	};
	let n = t ? u(t, e.line) : -1;
	return n >= 0 ? {
		points: l(t, t.hidden[n][0], t.hidden[n][1]),
		hidden: [[0, Infinity]]
	} : null;
}
function M(e, t) {
	let { count: n, seconds: r, width: i, spacing: a, speed: o } = t.pulses;
	return !(a > 0) || !(o > 0) || !(e > 0) ? {
		count: n,
		seconds: r,
		width: i
	} : {
		count: Math.max(1, Math.round(e / a)),
		seconds: e / o,
		width: i * n * a / e
	};
}
function N(e) {
	let t = e.map((e, t) => e !== null && Number.isFinite(e) ? t : -1).filter((e) => e >= 0);
	if (!t.length) return null;
	let n = 0;
	return e.map((r, i) => {
		if (r !== null && Number.isFinite(r)) return r;
		for (; n + 1 < t.length && Math.abs(t[n + 1] - i) <= Math.abs(t[n] - i);) n++;
		return e[t[n]];
	});
}
function P(e, t, n) {
	if (!(n > 0)) return e.slice();
	let r = 0, i = 0, a = 0;
	return e.map((o, s) => {
		for (; i < e.length && t[i] <= t[s] + n;) a += e[i++];
		for (; t[r] < t[s] - n;) a -= e[r++];
		return a / (i - r);
	});
}
function F(e, t, n) {
	let r = x(e);
	if (!r) return 0;
	let [i, a] = v(e.line[0], t), o = i * r.dir[0] + a * r.dir[1], s = i * r.normal[0] + a * r.normal[1], c = Math.max(0, -o, o - r.length, -s, s - e.width), l = n > 0 ? Math.min(1, c / n) : +(c > 0);
	return 1 - l * l * (3 - 2 * l);
}
var I = (e, t, n) => e * (1 + (n.exag - 1) * t);
function L(e, t, n, r = {
	morph: 0,
	solids: 1,
	opacity: 1,
	profile: 0
}) {
	let i = O(e, t, n);
	if (!(n.schematic.seconds > 0)) return r.morph = 0, r.solids = i, r.opacity = i, r.profile = 0, r;
	if (t) return r.morph = 1, r.solids = 0, r.opacity = 1, r.profile = 1, r;
	let a = Math.min(1, Math.max(0, (e - n.schematic.at) / n.schematic.seconds)), o = a * a * (3 - 2 * a);
	return r.morph = o, r.solids = i * (1 - o), r.opacity = i, r.profile = n.dissolve.seconds > 0 ? 1 - i : o, r;
}
var R = (e, t) => {
	let n = e?.[t];
	return typeof n == "number" && Number.isFinite(n) ? n : null;
}, z = (e) => e === "ro" ? "schematic, nu la scară" : "schematic, not to scale", B = {
	covered: {
		en: "Covered stretch",
		ro: "Bucată acoperită"
	},
	intake: {
		en: "Intake",
		ro: "Priză"
	},
	outfall: {
		en: "Outfall",
		ro: "Vărsare"
	},
	drop: {
		en: "drop",
		ro: "cădere"
	}
};
function V(t, n, r, i) {
	if (!n) return [];
	let a = [], o = u(n, t.line), s = r?.piece_m, l = o >= 0 && Array.isArray(s) && s.length === n.hidden.length ? s[o] : null;
	typeof l == "number" && Number.isFinite(l) && a.push({
		id: "covered",
		at: c(n, (n.hidden[o][0] + n.hidden[o][1]) / 2),
		text: `${B.covered[i]} ${e(l, i, { maximumFractionDigits: 1 })} m`,
		dx: 0,
		dy: -12
	});
	let d = A([...n.intake ? [{
		id: "intake",
		name: B.intake,
		at: n.intake,
		height: R(r, "z_in_m")
	}] : [], ...n.outfall ? [{
		id: "outfall",
		name: B.outfall,
		at: n.outfall,
		height: R(r, "z_out_m")
	}] : []], i);
	for (let e of d) a.push({
		...e,
		dx: e.id === "intake" ? 5 : -5,
		dy: -9
	});
	return a;
}
function H(t, n) {
	let r = R(t, "z_in_m"), i = R(t, "z_out_m"), a = R(t, "drop_m"), o = R(t, "total_km");
	return r === null || i === null ? null : {
		left: `${B.intake[n]} ${e(r, n)} m`,
		right: `${B.outfall[n]} ${e(i, n)} m`,
		drop: a === null ? null : `${B.drop[n]} ${e(a, n)} m`,
		length: o === null ? null : `${e(o, n)} km`,
		note: z(n)
	};
}
function U(e, t, n, r, i, a) {
	let o = e?.sectionBlock;
	if (!o?.enabled || !o.labels) return null;
	let s = {
		...b,
		...o,
		dissolve: {
			...b.dissolve,
			...o.dissolve
		},
		schematic: {
			...b.schematic,
			...o.schematic
		}
	}, c = L(i, a, s), l = [...s.block && s.exag !== 1 && c.solids > .5 ? [k(s, r)] : [], ...c.opacity > .5 ? [z(r)] : []];
	return {
		labels: V(s, t, n, r),
		labelAlpha: c.opacity,
		notes: l,
		profile: c.profile > 0 ? H(n, r) : null,
		profileAlpha: c.profile
	};
}
export { y as _, x as a, N as c, F as d, M as f, I as g, j as h, D as i, C as l, P as m, w as n, L as o, U as p, S as r, E as s, b as t, T as u, m as v, p as y };
