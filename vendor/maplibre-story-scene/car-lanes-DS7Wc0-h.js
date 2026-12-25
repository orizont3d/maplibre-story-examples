import { a as e, t } from "./roads-DcyxyM3N.js";
import { a as n, u as r } from "./street-surface-BTg51u7z.js";
import { i } from "./drape-CJEuNbSK.js";
import { t as a } from "./drape-flag-DurN5uaZ.js";
import { n as o } from "./inside-park-Bh1XNlCo.js";
var s = [
	"motorway",
	"trunk",
	"primary",
	"secondary",
	"tertiary",
	"minor"
], c = {
	len: 2.22,
	wid: .9
};
function l(n, r = 0, i) {
	if (!s.includes(n)) return [];
	let a = i?.width ?? t[n];
	if (i?.lanes?.length) return (r === 1 || r === -1 ? [r] : [1, -1]).flatMap((e) => i.lanes.map((t) => ({
		offset: t,
		dir: e
	})));
	if (r === 1 || r === -1) {
		let e = Math.max(1, Math.floor(a / 2.75)), t = a / e;
		return Array.from({ length: e }, (e, n) => ({
			offset: -a / 2 + t / 2 + n * t,
			dir: r
		}));
	}
	let o = e(a / 2), c = [];
	for (let e of [1, -1]) for (let t = 0; t < o.count; t++) c.push({
		offset: o.first + t * o.width,
		dir: e
	});
	return c;
}
function u(e, t, n, r, i) {
	return i <= 0 ? e : e + ((r >= 0 ? t : n) - e) * Math.min(1, Math.abs(r) / i);
}
var d = (e, t) => {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
};
function f(e, i, a, o = 0, s = 3e3) {
	let c = [];
	for (let f of e) {
		if (f.brunnel === "tunnel" || f.coords.length < 2) continue;
		let e = l(f.cls, f.oneway, f);
		if (!e.length) continue;
		let p = r(f.coords, 6 / 111320), m = p.map(([e, t]) => i(e, t)), h = [0];
		for (let e = 1; e < m.length; e++) h.push(h[e - 1] + Math.hypot(m[e][0] - m[e - 1][0], m[e][1] - m[e - 1][1]));
		let g = h[h.length - 1];
		if (g < 1) continue;
		let _ = (f.width ?? t[f.cls]) / 2 + n.walkWidth, v = [], y = [], b = [], x = 1 / (111320 * Math.cos(p[0][1] * Math.PI / 180)), S = 1 / 111320;
		for (let e = 0; e < p.length; e++) {
			let t = m[Math.max(0, e - 1)], n = m[Math.min(m.length - 1, e + 1)], r = Math.hypot(n[0] - t[0], n[1] - t[1]) || 1, i = -(n[1] - t[1]) / r, o = (n[0] - t[0]) / r, [s, c] = p[e];
			v.push(a(s, c)), y.push(a(s + i * _ * x, c + o * _ * S)), b.push(a(s - i * _ * x, c - o * _ * S));
		}
		if (e.forEach(({ offset: e, dir: t }, n) => {
			let r = -e * t, i = v.map((e, t) => u(e, y[t], b[t], r, _) + o);
			c.push({
				pts: m,
				at: h,
				z: i,
				length: g,
				offset: e,
				dir: t,
				seed: d(g, n * t + f.coords[0][0] * 1e4 + f.coords[0][1] * 1e3)
			});
		}), c.length > s) break;
	}
	return c;
}
function p(e, t) {
	let n = Math.max(0, Math.min(e.length, e.dir === 1 ? t : e.length - t)), r = 1;
	for (; r < e.at.length - 1 && e.at[r] < n;) r++;
	let [i, a] = e.pts[r - 1], [o, s] = e.pts[r], c = Math.max(1e-6, e.at[r] - e.at[r - 1]), l = Math.min(1, Math.max(0, (n - e.at[r - 1]) / c)), u = (o - i) / c, d = (s - a) / c, f = d * e.dir, p = -u * e.dir;
	return {
		x: i + (o - i) * l + f * e.offset,
		y: a + (s - a) * l + p * e.offset,
		z: e.z[r - 1] + (e.z[r] - e.z[r - 1]) * l,
		hx: u * e.dir,
		hy: d * e.dir
	};
}
var m = (e, t) => `${Math.round(e * 2e5)},${Math.round(t * 2e5)}`;
function h(e) {
	let t = /* @__PURE__ */ new Map(), n = e.filter((e) => e.brunnel !== "tunnel" && e.coords.length >= 2 && l(e.cls, e.oneway).length);
	for (let e of n) {
		let n = /* @__PURE__ */ new Set();
		e.coords.forEach(([r, i], a) => {
			let o = m(r, i);
			n.has(o) || (n.add(o), t.set(o, (t.get(o) ?? 0) + (a === 0 || a === e.coords.length - 1 ? 2 : 1)));
		});
	}
	let r = [], i = /* @__PURE__ */ new Set();
	for (let e of n) {
		let n = [e.coords[0]];
		for (let a = 1; a < e.coords.length; a++) {
			let o = e.coords[a];
			if (m(o[0], o[1]) === m(n[n.length - 1][0], n[n.length - 1][1])) continue;
			n.push(o);
			let s = m(o[0], o[1]);
			if (a === e.coords.length - 1 || (t.get(s) ?? 0) > 1) {
				let t = m(n[0][0], n[0][1]), a = n[Math.floor(n.length / 2)], c = [t, s].sort().join("|") + "|" + (n.length > 2 ? m(a[0], a[1]) : ""), l = [t, s].sort().join("|") + "|" + (n.length > 2 ? m(n[Math.ceil(n.length / 2) - 1][0], n[Math.ceil(n.length / 2) - 1][1]) : "");
				!i.has(c) && !i.has(l) && t !== s && (i.add(c), i.add(l), r.push({
					...e,
					coords: n,
					a: t,
					b: s
				})), n = [o];
			}
		}
	}
	let a = /* @__PURE__ */ new Map();
	for (let e of r) a.set(e.a, (a.get(e.a) ?? 0) + 1), a.set(e.b, (a.get(e.b) ?? 0) + 1);
	let o = (e, t) => {
		let n = t === e.a ? e.coords : e.coords.slice().reverse();
		return Math.atan2(n[1][1] - n[0][1], (n[1][0] - n[0][0]) * Math.cos(n[0][1] * Math.PI / 180));
	};
	return r.filter((e) => {
		let t = a.get(e.a) === 1 ? e.b : a.get(e.b) === 1 ? e.a : null;
		if (!t) return !0;
		let n = o(e, t);
		return !r.some((r) => r !== e && (r.a === t || r.b === t) && Math.abs(Math.atan2(Math.sin(o(r, t) - n), Math.cos(o(r, t) - n))) < .05);
	});
}
function g(e, t, n, s = 0, c = 6e3, l = [], u = !0) {
	let p = h(l.length ? o(e, l) : e), m = [], g = [], v = [], y = [];
	p.forEach((e, o) => {
		if (m.length > c) return;
		let l = f([e], t, a.enabled && e.brunnel === "bridge" && e.coords.length >= 2 ? i(e.coords, n) : n, s, Infinity), u = r(e.coords, 6 / 111320);
		for (let t of l) {
			let n = t.dir === 1 ? e.a : e.b, r = t.dir === 1 ? e.b : e.a;
			t.key = `${n}>${r}@${t.offset.toFixed(2)}`, t.seed = d(_(t.key), 1.7), t.ll = u, m.push(t), g.push(n), v.push(r), y.push(o);
		}
	});
	let b = /* @__PURE__ */ new Map();
	return g.forEach((e, t) => {
		let n = b.get(e);
		n ? n.push(t) : b.set(e, [t]);
	}), m.forEach((e, t) => {
		let n = b.get(v[t]) ?? [], r = n.filter((e) => y[e] !== y[t]);
		e.next = r.length ? r : u ? n.filter((e) => e !== t) : [];
	}), m;
}
function _(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0) / 4294967296;
}
export { m as a, p as i, c as n, _ as o, g as r, s as t };
