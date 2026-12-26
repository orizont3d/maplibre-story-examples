import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = {
	"geo-istorie": ["geo-istorie", "geomorfologie"],
	demografie: ["varsta"]
};
function n(e) {
	let n = new Set(new URLSearchParams(e).getAll("f").flatMap((e) => e.split(",")).map((e) => e.trim().toLowerCase()).filter(Boolean));
	return Object.keys(t).filter((e) => n.has(e));
}
function r(e = typeof location < "u" ? location.search : "") {
	return [...new Set(n(e).flatMap((e) => t[e]))];
}
var i = /* @__PURE__ */ e({
	dataUrl: () => f,
	listedFile: () => c,
	registerDataPaths: () => l,
	sourceShown: () => m
}), a = () => typeof window < "u" ? window.location.href : "http://localhost/", o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = (e, t) => s.has(e) ? s.get(e).has(t) : null;
function l(e, t) {
	let n = 0;
	t && s.set(e, new Set(Object.values(t).flatMap((e) => Object.keys(e?.files ?? {}))));
	for (let r of Object.values(t ?? {})) for (let [t, i] of Object.entries(r?.paths ?? {})) typeof i != "string" || i.includes("..") || i.startsWith("/") || /^[a-z]+:/i.test(i) || (o.set(`${e}/${t}`, `${e}/${i}`), n++);
	return n;
}
var u = () => typeof location > "u" ? [] : (new URLSearchParams(location.search).get("tc") ?? "").split(",").filter((e) => /^[\w.-]+$/.test(e)), d = (e) => {
	let t = /^(\.\/)?data\/([\w-]+)\/([\w.-]+)$/.exec(e);
	return t && u().includes(t[3]) ? `data/${t[2]}/_tiling-candidat/${t[3]}` : e;
}, f = (e) => e.startsWith("http") ? e : new URL(d(e), a()).href, p = (e) => !e || typeof location < "u" && n(location.search).includes(e), m = (e) => !!e && !(e.private && 0) && p(e.flag);
export { m as a, l as i, i as n, r as o, c as r, f as t };
