import { o as e } from "./sound-particles-Dc7zUq7h.js";
var t = [
	"trunk",
	"primary",
	"secondary",
	"tertiary",
	"residential",
	"motorway"
], n = [
	"both_quiet",
	"neither",
	"official_only",
	"ours_only"
], r = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function i(e, t, n = !1) {
	let r = e.from ?? 75, i = e.to ?? 45, a = e.at ?? .4, o = e.seconds ?? 3, s = o > 0 ? Math.min(1, Math.max(0, (t - a) / o)) : 1;
	if (n) {
		let e = Math.max(1, Math.round(Math.abs(r - i) / 10));
		return r + (i - r) * (Math.min(e, Math.floor(s * (e + 1))) / e);
	}
	return Math.round(r + (i - r) * s);
}
function a(e, t, n = !1) {
	if (n) return .5;
	let i = e.from ?? 1, a = e.to ?? .5, o = e.at ?? .5, s = e.seconds ?? 2.5, c = s > 0 ? (t - o) / s : 1;
	return i + (a - i) * r(c);
}
function o(t, r, o = !1) {
	let s = 0;
	for (let c of t.steps) {
		let l = c === t.steps[t.steps.length - 1];
		if (r < s + c.duration || l) {
			let t = c.fx ?? {}, l = Math.max(0, r - s), u = Math.max(0, l - (c.fly ?? 0)), d = t.officialNoise?.enabled ? [...t.officialNoise.states ?? []].sort((e, t) => e.at - t.at) : [], f = d.filter((e) => e.at <= l).at(-1) ?? d[0], p = f ? f.indicator : null, m = t.quietStreets?.enabled ? t.quietStreets.below ?? 53 : null, h = {
				official: p,
				quietBelow: m
			};
			if (t.soundSweep && (h.sweepMin = i(t.soundSweep, l, o)), t.soundEmph && (h.emph = {
				min: t.soundEmph.min,
				below: t.soundEmph.below,
				rail: t.soundEmph.rail,
				dim: t.soundEmph.dim ?? .15
			}), t.officialNoise?.enabled && typeof t.officialNoise.min == "number" && (h.officialMin = t.officialNoise.min), t.agreeReveal) {
				let e = t.agreeReveal.order ?? n, r = t.agreeReveal.at ?? .3, i = t.agreeReveal.every ?? 1;
				h.agree = o ? e : e.slice(0, Math.max(1, Math.min(e.length, 1 + Math.floor((u - r) / i))));
			}
			return t.soundSplit && (h.split = a(t.soundSplit, u, o)), t.soundCity && typeof t.soundCity.from == "number" && (h.cloudK = e(u, t.soundCity.seconds ?? 10, o)), p || m !== null || h.sweepMin != null || h.emph || h.agree || h.split != null || h.cloudK != null ? h : null;
		}
		s += c.duration;
	}
	return null;
}
var s = null, c = null;
function l(e) {
	if (JSON.stringify(e) === JSON.stringify(s)) return;
	let t = s?.split != null;
	if (s = e, c?.(e), e?.split != null !== t) for (let t of u) t(e?.split != null);
}
var u = /* @__PURE__ */ new Set();
function d(e) {
	return u.add(e), () => {
		u.delete(e);
	};
}
function f(e) {
	c = e, e && e(s);
}
var p = () => s, m = null, h = null;
function g(e) {
	m = e === null ? null : Math.min(1, Math.max(0, e)), h?.();
}
function _(e) {
	h = e;
}
var v = (e) => e?.split == null ? null : m ?? e.split;
export { g as a, v as c, l as i, d as l, f as n, o, _ as r, p as s, t };
