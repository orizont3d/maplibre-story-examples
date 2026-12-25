import { t as e } from "./fx-BVC9kUCe.js";
import { r as t } from "./globfp-flag-Dtk2yEl-.js";
var n = /^https:\/\/tiles\.openfreemap\.org\/styles\/([a-z0-9-]+)\/?$/i;
function r(e = {
	BASE_URL: "/",
	DEV: !1,
	MODE: "production",
	PROD: !0,
	SSR: !1,
	VITE_PUBLIC: "1"
}) {
	let t = e.VITE_BASEMAP_BASE;
	if (typeof t != "string" || !t.trim()) return;
	let n = t.trim();
	return n.endsWith("/") ? n : `${n}/`;
}
function i(e, t = r()) {
	if (!t) return e;
	let i = n.exec(e);
	return i ? `${t}styles/${i[1].toLowerCase()}.json` : e;
}
var a = {}, o = [];
function s(e) {
	for (let n of Object.values(e)) a[n.id] = t(n);
	o.splice(0, o.length, ...Object.keys(a));
}
var c = {}, l = "civic", u = /* @__PURE__ */ new Set();
function d(t, n = []) {
	let r = c[t];
	if (!r) {
		if (t === "civic" || !c.civic) throw Error(`Unknown theme: ${t}`);
		return u.has(t) || (u.add(t), console.warn(`theme "${t}" is not in this build: shown as "${l}"`)), d(l, n);
	}
	if (n.includes(t)) throw Error(`Theme cycle: ${[...n, t].join(" -> ")}`);
	if (!r.extends) return r;
	let i = d(r.extends, [...n, t]);
	return e(i, r);
}
var f = {};
function p(e) {
	let t = e.basemap?.style;
	return t && i(t) !== t ? {
		...e,
		basemap: {
			...e.basemap,
			style: i(t)
		}
	} : e;
}
function m(e, t) {
	for (let t of Object.values(e)) c[t.id] = p(t);
	for (let [e, n] of Object.entries(t)) {
		let t = /themes(?:-private)?\/([^/]+)\/presets\/([^/]+)\.json$/.exec(e);
		t && (f[`${t[1]}/${t[2]}`] = p(n));
	}
	g.splice(0, g.length, ...Object.keys(c));
}
function h(t, n, r) {
	let i = d(t), a = n && f[`${t}/${n}`] ? e(i, f[`${t}/${n}`]) : i;
	return r ? e(a, r) : a;
}
var g = [];
export { h as a, d as i, m as n, g as o, a as r, s as t };
