var e = null, t = null;
function n(n) {
	n !== e && (e = n, n !== null && t?.(n));
}
var r = () => e;
function i(e) {
	t = e;
}
function a(e) {
	if (!e || !e.x.length || e.x.length !== e.values.length) return null;
	let t = /* @__PURE__ */ new Map(), n = 0;
	return e.x.forEach((r, i) => {
		let a = Math.max(n, Number(e.values[i] ?? 0));
		t.set(Number(r), a - n), n = a;
	}), t;
}
function o(e, t, n) {
	let r = [...t].sort((e, t) => e - t).filter((t) => !(e.upTo > 0) || t <= e.upTo), i = e.seconds > 0, a = (t) => !i || e.from > 0 && t <= e.from, o = r.filter((e) => !a(e)), s = o.map((e) => n?.get(e)), c = s.every((e) => typeof e == "number") && s.length ? s.reduce((e, t) => e + t, 0) / s.length : 0, l = Math.min(1, Math.max(0, e.pace)), u = o.map((e, t) => c > 0 ? 1 - l + l * s[t] / c : 1), d = u.reduce((e, t) => e + t, 0) || 1, f = e.at, p = new Map(o.map((t, n) => {
		let r = e.seconds * u[n] / d, i = {
			epoch: t,
			start: f,
			length: r
		};
		return f += r, [t, i];
	}));
	return r.map((e) => p.get(e) ?? {
		epoch: e,
		start: -Infinity,
		length: 0
	});
}
function s(e, t, n) {
	let r = [...n ?? []].sort((e, t) => e - t), i = (e) => r.find((t) => t >= e) ?? e;
	if (!r.length) return {
		epochs: e,
		ha: t,
		of: i
	};
	let a = [...new Set(e.map(i))].sort((e, t) => e - t), o = null;
	if (t) {
		o = /* @__PURE__ */ new Map();
		for (let n of e) o.set(i(n), (o.get(i(n)) ?? 0) + (t.get(n) ?? 0));
	}
	return {
		epochs: a,
		ha: o,
		of: i
	};
}
function c(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619) >>> 0;
	return t / 4294967296;
}
function l(e, t, n, r, i) {
	let a = n.find((e) => e.epoch === t);
	if (!a) return Infinity;
	if (a.start === -Infinity) return -Infinity;
	let o = Math.max(0, a.length - r.rise);
	return (r.grow === "front" || r.grow === "water") && i !== void 0 ? a.start + Math.min(1, Math.max(0, i)) * a.length : a.start + c(e) * Math.min(Math.max(0, r.jitter), o);
}
function u(e, t = 100) {
	let n = /* @__PURE__ */ new Map(), r = [...new Set(e.map((e) => e.epoch))].sort((e, t) => e - t), i = /* @__PURE__ */ new Map(), a = (e, t) => `${e},${t}`, o = (e) => {
		let n = a(Math.floor(e.x / t), Math.floor(e.y / t)), r = i.get(n);
		r || i.set(n, r = []), r.push(e);
	}, s = (e) => {
		if (!i.size) return Infinity;
		let n = Math.floor(e.x / t), r = Math.floor(e.y / t), o = Infinity;
		for (let s = 0; s < 200; s++) {
			for (let t = n - s; t <= n + s; t++) for (let c = r - s; c <= r + s; c++) if (Math.max(Math.abs(t - n), Math.abs(c - r)) === s) for (let n of i.get(a(t, c)) ?? []) o = Math.min(o, Math.hypot(n.x - e.x, n.y - e.y));
			if (o < (s - 1) * t) break;
		}
		return o;
	};
	for (let t of r) {
		let r = e.filter((e) => e.epoch === t), i = r.map((e) => ({
			c: e,
			d: s(e),
			h: c(e.id)
		})).sort((e, t) => e.d === t.d ? e.h - t.h : e.d - t.d);
		i.forEach((e, t) => n.set(e.c.id, i.length > 1 ? t / (i.length - 1) : 0));
		for (let e of r) o(e);
	}
	return n;
}
function d(e, t = 20) {
	let n = (e) => `${Math.round(e[0] / t)},${Math.round(e[1] / t)}`, r = /* @__PURE__ */ new Map();
	for (let t of e) for (let e of t.corners) {
		let i = n(e), a = r.get(i);
		(a === void 0 || t.start < a) && r.set(i, t.start);
	}
	let i = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = t.corners.slice(0, 4).map((e) => {
			let i = r.get(n(e)) ?? t.start;
			return Number.isFinite(t.start) ? Math.min(t.start, Math.max(t.floor, i)) : t.start;
		});
		for (; e.length < 4;) e.push(t.start);
		i.set(t.id, e);
	}
	return i;
}
function f(e, t = 20) {
	let n = (e) => `${Math.round(e[0] / t)},${Math.round(e[1] / t)}`, r = (e, t) => {
		let r = n(e), i = n(t);
		return r < i ? `${r}|${i}` : `${i}|${r}`;
	}, i = /* @__PURE__ */ new Map();
	for (let t of e) for (let e = 0; e < 4; e++) {
		let n = `${t.group}#${r(t.corners[e], t.corners[(e + 1) % 4])}`;
		i.set(n, (i.get(n) ?? 0) + 1);
	}
	let a = /* @__PURE__ */ new Map();
	for (let t of e) a.set(t.id, [
		0,
		1,
		2,
		3
	].map((e) => (i.get(`${t.group}#${r(t.corners[e], t.corners[(e + 1) % 4])}`) ?? 0) > 1 ? 0 : 1));
	return a;
}
var p = (e) => 1 - (1 - Math.min(1, Math.max(0, e))) ** 3;
function m(e, t, n) {
	return t === -Infinity ? 1 : Number.isFinite(t) ? n > 0 ? p((e - t) / n) : +(e >= t) : 0;
}
function h(e, t) {
	let n = 0;
	for (let r of e) r.start > -Infinity && (n = Math.max(n, r.start + (t.grow === "front" || t.grow === "water" ? r.length : Math.min(Math.max(0, t.jitter), Math.max(0, r.length - t.rise))) + Math.max(0, t.rise)));
	return n;
}
function g(e, t) {
	let n;
	for (let r of t) r.start <= e && (n = r.epoch);
	return n;
}
function _(e, t, n, r) {
	let i = g(e, t);
	if (i === void 0) return -1;
	let a = n.map(Number).indexOf(i);
	if (a < 0) return -1;
	let o = t.find((e) => e.epoch === i);
	return o.start === -Infinity || a === 0 ? a : a - 1 + m(e, o.start, r);
}
function v(e, t, n) {
	let r = [...t].sort((e, t) => e - t), i = Math.max(0, r.indexOf(e)), a = r.length, o = a > 1 ? i / (a - 1) : 0;
	return n.height * (1 - Math.min(1, Math.max(0, n.byAge)) * o);
}
function y(e, t) {
	if (!Array.isArray(e) || e[0] !== "step" || typeof e[2] != "string") return null;
	let n = e[2];
	for (let r = 3; r + 1 < e.length; r += 2) typeof e[r] == "number" && t >= e[r] && typeof e[r + 1] == "string" && (n = e[r + 1]);
	return n;
}
function b(e) {
	if (e.length < 3) return null;
	let t = e[0], n = e[0], r = e[0], i = e[0];
	for (let a of e) a[0] + a[1] < t[0] + t[1] && (t = a), a[0] + a[1] > n[0] + n[1] && (n = a), a[0] - a[1] > r[0] - r[1] && (r = a), a[0] - a[1] < i[0] - i[1] && (i = a);
	return [
		t,
		r,
		n,
		i
	];
}
function x(e, t, n) {
	let r = t.filter((t) => t < e).sort((e, t) => t - e)[0];
	return r === void 0 ? n === "ro" ? `înainte de ${e}` : `before ${e}` : `${r}-${e}`;
}
var S = (e, t) => t?.length === 2 && e >= t[0] && e < t[1] ? -1e3 : e;
function C(e, t) {
	let n = t.lift ?? 1, r = t.sink ?? 0;
	if (!(r > 0)) return n;
	let i = Math.min(1, Math.max(0, (e - ((t.sinkEnd ?? 0) - r)) / r));
	return n * (1 - i * i * (3 - 2 * i));
}
export { n as _, S as a, x as c, r as d, C as f, o as g, h, v as i, u as l, f as m, l as n, a as o, i as p, _ as r, g as s, b as t, s as u, y as v, d as y };
