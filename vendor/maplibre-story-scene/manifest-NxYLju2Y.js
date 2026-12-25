import { t as e } from "./react-B4u1yd7E.js";
import { i as t, t as n } from "./data-B5gVUXGp.js";
import { t as r } from "./get-data-Dt-MggOr.js";
var i = /\[\[([^\]]+?)\]\]/g, a = (e) => /\[\[[^\]]+?\]\]/.test(e), o = (e) => e.replace(i, (e, t) => t.replace(/^[!=]/, "")), s = (e) => e[0] === "!" || e[0] === "=" ? e[0] : "";
function c(e) {
	let t = [], n = 0;
	for (let r of e.matchAll(i)) {
		r.index > n && t.push({
			t: e.slice(n, r.index),
			mark: !1
		});
		{
			let e = s(r[1]);
			t.push(e ? {
				t: r[1].slice(1),
				mark: !0,
				kind: e
			} : {
				t: r[1],
				mark: !0
			});
		}
		n = r.index + r[0].length;
	}
	return n < e.length && t.push({
		t: e.slice(n),
		mark: !1
	}), t;
}
var l = "#3E9B3A", u = "#2c7a29";
function d(e) {
	let t = /^#([0-9a-f]{3,8})$/i.exec(e.trim());
	if (t) {
		let e = t[1];
		return e.length <= 4 && (e = [...e].map((e) => e + e).join("")), [
			parseInt(e.slice(0, 2), 16),
			parseInt(e.slice(2, 4), 16),
			parseInt(e.slice(4, 6), 16)
		];
	}
	let n = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(e.trim());
	return n ? [
		Number(n[1]),
		Number(n[2]),
		Number(n[3])
	] : null;
}
var f = ([e, t, n]) => {
	let r = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	};
	return .2126 * r(e) + .7152 * r(t) + .0722 * r(n);
};
function p(e, t) {
	let n = f(e), r = f(t);
	return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
}
function m(e) {
	let t = d(e), n = d(l);
	return t && p(n, t) >= 3 ? l : u;
}
var h = {
	ink: "#9a3412",
	tint: "#e8dfdc"
}, g = {
	ink: "#f59e0b",
	tint: "#4a3a14"
};
function _(e) {
	let t = d(e);
	return t && f(t) < .18 ? g : h;
}
var v = e(), y = /^[0-9a-f]+$/;
async function b(e, t = 16) {
	let n = globalThis.crypto?.subtle;
	if (!n) return null;
	let r = e instanceof Uint8Array ? e : new Uint8Array(e), i = new Uint8Array(await n.digest("SHA-256", r));
	return Array.from(i, (e) => e.toString(16).padStart(2, "0")).join("").slice(0, t);
}
async function x(e, t) {
	if (!t || !y.test(t.toLowerCase())) return {
		ok: !1,
		reason: "bad-digest"
	};
	let n = await b(e, t.length);
	return n === null ? {
		ok: !1,
		reason: "no-crypto"
	} : n === t.toLowerCase() ? { ok: !0 } : {
		ok: !1,
		reason: "changed"
	};
}
var S = "verify-data", C = /\.(geojson|json|csv|txt)$/i, w = /* @__PURE__ */ new Map();
function T(e = typeof location < "u" ? location.search : "", t = {
	BASE_URL: "/",
	DEV: !1,
	MODE: "production",
	PROD: !0,
	SSR: !1,
	VITE_PUBLIC: "1"
}) {
	return t.VITE_VERIFY_DATA === "1" || new URLSearchParams(e).getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim().toLowerCase()).includes(S);
}
function E(e) {
	return Object.entries(e).flatMap(([e, t]) => Object.entries(t.files ?? {}).filter(([e]) => C.test(e)).map(([t, n]) => [
		e,
		t,
		n
	]));
}
async function D(e, t, n, r = O) {
	let i = [];
	for (let [a, o, s] of E(t)) {
		let t = null;
		for (let e of n(a, o)) if (t = await r(e), t) break;
		let c = t ? await x(t, s) : {
			ok: !1,
			reason: "unreachable"
		};
		i.push({
			layer: a,
			file: o,
			check: c
		}), !c.ok && c.reason === "changed" && console.warn(`[data] ${e}/${a}/${o}: the bytes served are not the ones the manifest verified`);
	}
	return w.set(e, i), i;
}
async function O(e) {
	try {
		let t = await fetch(e);
		return t.ok ? await t.arrayBuffer() : null;
	} catch {
		return null;
	}
}
var k = /* @__PURE__ */ new Map();
function A(e) {
	let [i, a] = (0, v.useState)(null), o = e?.id ?? null;
	return (0, v.useEffect)(() => {
		if (o === null || k.has(o)) return;
		let e = !0;
		return r(n(`data/${o}/manifest.json`)).then((r) => {
			r && t(o, r), e && (a(r ? {
				id: o,
				data: r
			} : null), r && T() && D(o, r, (e, t) => [n(`data/${o}/${t}`), n(`data/${o}/${e}/${t}`)]));
		}).catch(() => e && a(null)), () => {
			e = !1;
		};
	}, [o]), o === null ? null : k.get(o) || (i?.id === o ? i.data : null);
}
var j = null, M = (e) => {
	j = e ?? null;
};
function N(e, t, n = {}) {
	let r = new Intl.NumberFormat(t === "ro" ? "ro-RO" : "en-US", j || t === "ro" ? {
		...n,
		useGrouping: "always"
	} : n), i = j ?? (t === "ro" ? " " : null);
	return i ? r.formatToParts(e).map((e) => e.type === "group" ? i : e.value).join("") : r.format(e);
}
var P = (e, t) => N(e, t), F = (e) => /(^|_)(year|since)$/.test(e), I = (e) => String(e), L = {
	N: {
		ro: "nord",
		en: "north"
	},
	NE: {
		ro: "nord-est",
		en: "north-east"
	},
	E: {
		ro: "est",
		en: "east"
	},
	SE: {
		ro: "sud-est",
		en: "south-east"
	},
	S: {
		ro: "sud",
		en: "south"
	},
	SW: {
		ro: "sud-vest",
		en: "south-west"
	},
	W: {
		ro: "vest",
		en: "west"
	},
	NW: {
		ro: "nord-vest",
		en: "north-west"
	},
	SV: {
		ro: "sud-vest",
		en: "south-west"
	},
	V: {
		ro: "vest",
		en: "west"
	},
	NV: {
		ro: "nord-vest",
		en: "north-west"
	}
}, R = {
	tone: {
		ro: "tone",
		en: "tonnes"
	},
	t: {
		ro: "tone",
		en: "tonnes"
	}
};
function z(e, t) {
	let n = L[e.trim().toUpperCase()];
	if (n) return n[t];
	let r = /^(\d{4})-(\d{2})-(\d{2})(?:T\d{2}:\d{2}(?::\d{2})?Z?)?$/.exec(e.trim());
	if (r) return new Date(Date.UTC(+r[1], r[2] - 1, +r[3])).toLocaleDateString(t === "ro" ? "ro-RO" : "en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC"
	});
	let i = /^(-?\d+(?:\.\d+)?)(?:\s+(\S.*))?$/.exec(e.trim());
	if (!i) return e;
	let a = i[2] ? R[i[2].toLowerCase()]?.[t] ?? i[2] : "";
	return `${Number(i[1]).toLocaleString(t === "ro" ? "ro-RO" : "en-US", { maximumFractionDigits: 1 })}${a ? ` ${a}` : ""}`;
}
function B(e, t) {
	let n = /^(\d{4})-(\d{2})-(\d{2})/.exec(e.trim());
	return n ? new Date(Date.UTC(+n[1], n[2] - 1, +n[3])).toLocaleDateString(t === "ro" ? "ro-RO" : "en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
		timeZone: "UTC"
	}) : null;
}
var V = (e) => typeof e == "string" && /^\d{4}-\d{2}-\d{2}/.test(e.trim()), H = (e) => !!e && (/openstreetmap|\bOSM\b/i.test(e.source ?? "") || /openstreetmap|\bOSM\b/i.test(e.license ?? ""));
function U(e, t) {
	if (!e) return null;
	let n = V(e.osm_data_date) ? e.osm_data_date.trim() : null;
	if (n) {
		let e = B(n, t);
		return e ? {
			kind: "osm",
			iso: n.slice(0, 10),
			day: e
		} : null;
	}
	if (!V(e.extracted)) return null;
	let r = B(e.extracted, t);
	return r ? {
		kind: H(e) ? "processed" : "plain",
		iso: e.extracted.trim().slice(0, 10),
		day: r
	} : null;
}
function W(e, t, n = "", r = !1) {
	if (!e) return null;
	let i = r ? e.iso : e.day;
	return e.kind === "osm" ? t === "ro" ? `Date OpenStreetMap din ${i}` : `OpenStreetMap data of ${i}` : e.kind === "processed" ? t === "ro" ? `procesat ${i}` : `processed ${i}` : n ? `${n} ${i}` : i;
}
var G = [
	{
		f: 1 / 10,
		en: "a tenth",
		ro: "o zecime"
	},
	{
		f: 1 / 5,
		en: "a fifth",
		ro: "o cincime"
	},
	{
		f: 1 / 4,
		en: "a quarter",
		ro: "un sfert"
	},
	{
		f: 1 / 3,
		en: "a third",
		ro: "o treime"
	},
	{
		f: 1 / 2,
		en: "a half",
		ro: "o jumătate"
	}
];
function K(e, t) {
	let n = e / 100, r = G[0];
	for (let e of G) Math.abs(n - e.f) < Math.abs(n - r.f) - 1e-12 && (r = e);
	return r[t];
}
function q(e, t) {
	if (!e) return;
	if (t in e) return e[t];
	let n = /^(.+)-over-(.+)$/.exec(t);
	if (n && typeof e[n[1]] == "number" && typeof e[n[2]] == "number" && e[n[2]] > 0) return Number(((e[n[1]] / e[n[2]] - 1) * 100).toFixed(1));
	let r = /^(.+)-minus-(.+)$/.exec(t);
	if (r && typeof e[r[1]] == "number" && typeof e[r[2]] == "number") return e[r[1]] - e[r[2]];
	let i = /^(.+)-([rd])(\d+)$/.exec(t), a = i ? i[1] in e ? e[i[1]] : q(e, i[1]) : void 0;
	if (i && typeof a == "number") return i[2] === "r" ? Math.round(a / Number(i[3])) * Number(i[3]) : Number(a.toFixed(Number(i[3])));
}
function J(e, t) {
	let n = /^(.+)_count$/.exec(t);
	return !!n && !!e && e[`with_${n[1]}_pct`] === 0;
}
function Y(e, t, n, r = "-") {
	return o(X(e, t, n, r));
}
function X(e, t, n, r = "-") {
	return e.replace(/\{([\w-]+)\.([\w-]+)\}/g, (e, i, a) => {
		if (!t) return r ?? e;
		let o = t[i], s = /^(.+)-frac$/.exec(a), c = s ? q(o?.stats, s[1]) : void 0;
		if (s && typeof c == "number") return K(c, n);
		if (a === "extracted" && !(o?.stats && "extracted" in o.stats)) return o?.extracted ? B(o.extracted, n) ?? r ?? e : r ?? e;
		if (J(o?.stats, a)) return r ?? e;
		let l = a === "count" ? o?.count : q(o?.stats, a);
		return a === "osm_data_date" && typeof l == "string" ? B(l, n) ?? r ?? e : typeof l == "number" ? F(a) && Number.isInteger(l) && l >= 1e3 && l <= 2999 ? I(l) : P(l, n) : typeof l == "string" && F(a) && /^[12]\d{3}$/.test(l.trim()) ? l.trim() : typeof l == "string" && l.trim() ? z(l, n) : r ?? e;
	});
}
export { U as a, A as c, d, c as f, M as i, a as l, Y as n, W as o, _ as p, N as r, q as s, X as t, m as u };
