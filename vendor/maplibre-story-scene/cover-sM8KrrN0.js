import { n as e } from "./manifest-CPwz3G1i.js";
import { n as t } from "./fx-C6A3OkC5.js";
import { t as n } from "./tree-order-Dt9HjDuR.js";
import { s as r, t as i } from "./tree-bloom-BYPyGgWG.js";
var a = {
	ro: "MapTheClouds Map Stories",
	en: "MapTheClouds Map Stories"
}, o = {
	ro: "Demo",
	en: "Demo"
}, s = (e, t = !1) => (t ? o : a)[e], c = 30, l = {
	ro: "Ziua",
	en: "Day"
};
function u(e, t) {
	if (!(e.seconds > 0)) return null;
	let n = -1, a = null;
	for (let o = 0; o <= e.seconds; o += .05) {
		let s = r(o, e, t), c = 0;
		for (let e = 0; e < 1e3; e++) {
			let t = (s.clock - s.birth(e / 999) * (1 - i.span)) / i.span;
			t > 0 && t < 1 && c++;
		}
		c > n && (n = c, a = o);
	}
	return a;
}
function d(e, t) {
	let n = e.cover, r = n?.byLang?.[t];
	if (!n || !r) return e;
	let { byLang: i, ...a } = n;
	return {
		...e,
		cover: {
			...a,
			...r
		}
	};
}
function f(e) {
	let t = e.cover;
	return !t || !e.steps[t.step] || e.steps[t.step].clip === !1 ? null : e.steps.slice(0, t.step).filter((e) => e.clip !== !1).length;
}
function p(e, r, i) {
	let a = i.cover, o = f(i);
	if (!a || o === null || !e.steps[o]) return null;
	let s = e.steps.slice(0, o).reduce((e, t) => e + t.duration, 0), c = e.steps[o], l = Math.max(0, c.duration - .5);
	return typeof a.at == "number" ? l = Math.min(c.duration - .001, Math.max(0, a.at)) : a.at === "climax" && (l = u({
		...t().treeOrder,
		...c.fx?.treeOrder ?? {}
	}, n(r?.trees)) ?? l), s + l;
}
function m(t, n, r) {
	let i = t.cover?.eyebrow?.[n] ?? (t.day > 0 ? `${s(n)} · ${l[n]} ${t.day}/30 · ${t.challenge}` : "MapTheClouds"), a = (e) => !!(e?.fx)?.treeOrder?.opening, o = t.steps.find((e) => !a(e)) ?? t.steps[0], c = t.cover?.text?.[n] ?? (t.cover?.line === "title" ? t.title[n] : o?.short?.[0]?.text[n] ?? o?.sub?.[n] ?? t.title[n]), u = e(c, r, n, null), d = t.cover?.dek?.[n], f = d ? e(d, r, n, null) : null;
	return {
		eyebrow: i,
		line: /\{[\w-]+\.[\w-]+\}/.test(u) ? null : u,
		...f && !/\{[\w-]+\.[\w-]+\}/.test(f) ? { dek: f } : {}
	};
}
export { c as CAMPAIGN_DAYS, u as climaxAt, f as coverClipStep, d as coverIn, p as coverMoment, m as coverText };
