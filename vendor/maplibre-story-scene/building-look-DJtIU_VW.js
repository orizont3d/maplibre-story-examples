var e = [
	"gabled",
	"hipped",
	"half-hipped",
	"pyramidal",
	"skillion",
	"dome",
	"onion",
	"round",
	"mansard",
	"gambrel"
], t = 6.4, n = (e) => typeof e.h == "number" ? e.h : o(e.roof) && e.roof_src === "inferred" ? t : 9, r = (e) => Math.min(typeof e.roof_h == "number" ? e.roof_h : 0, n(e) * .5), i = {
	gable: "gabled",
	gabled: "gabled",
	hip: "hipped",
	hipped: "hipped",
	"half-hip": "half-hipped",
	"half-hipped": "half-hipped",
	halfhipped: "half-hipped",
	pyramid: "pyramidal",
	pyramidal: "pyramidal",
	skillion: "skillion",
	shed: "skillion",
	"lean-to": "skillion",
	"mono-pitched": "skillion",
	dome: "dome",
	onion: "onion",
	round: "round",
	barrel: "round",
	mansard: "mansard",
	gambrel: "gambrel"
};
function a(e) {
	return typeof e == "string" ? i[e.trim().toLowerCase().replace(/[_ ]+/g, "-")] ?? null : null;
}
var o = (e) => a(e) !== null, s = [
	0,
	12,
	30,
	80
];
function c(e, t) {
	let n = (e) => {
		let t = e.replace("#", ""), n = t.length === 3 ? t.split("").map((e) => e + e).join("") : t.slice(0, 6);
		return [
			0,
			2,
			4
		].map((e) => parseInt(n.slice(e, e + 2), 16));
	}, r = Math.min(e.length, s.length);
	if (!r) return "#999999";
	if (t <= s[0]) return e[0];
	for (let i = 1; i < r; i++) if (t <= s[i]) {
		let r = (t - s[i - 1]) / (s[i] - s[i - 1]), a = n(e[i - 1]), o = n(e[i]);
		return "#" + a.map((e, t) => Math.round(e + (o[t] - e) * r).toString(16).padStart(2, "0")).join("");
	}
	return e[r - 1];
}
var l = [
	"brick",
	"concrete",
	"glass",
	"stone",
	"metal",
	"wood",
	"plaster"
], u = (e) => l.indexOf(e) + 1, d = [
	"tiles",
	"slate",
	"metal",
	"copper",
	"glass",
	"concrete",
	"grass",
	"wood"
], f = (e) => d.indexOf(e) + 1, p = /* @__PURE__ */ new Set([
	"church",
	"cathedral",
	"chapel",
	"religious",
	"mosque",
	"synagogue",
	"temple",
	"monastery",
	"shrine",
	"castle"
]);
function m(e) {
	return e ? e.historic === 1 || typeof e.kind == "string" && p.has(e.kind) || typeof e.year == "number" && e.year > 0 && e.year < 1900 : !1;
}
function h(e, t = .62) {
	return `#${[
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)).map((e) => Math.round(e + (255 - e) * t).toString(16).padStart(2, "0")).join("")}`;
}
var g = (e, t) => {
	let i = typeof e.base == "number" ? e.base : 0, a = typeof e.h == "number" ? e.h : t ? n(e) : 9;
	return Math.max(i, t && o(e.roof) ? a - r(e) : a);
}, _ = (e) => {
	let t = String(e ?? ""), n = 2166136261;
	for (let e = 0; e < t.length; e++) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return (n >>> 0) / 4294967296;
};
function v(e, t, n = !1, r = !1) {
	if (m(e)) return 0;
	if (typeof e.h == "number") return t;
	if (n && r) return -t;
	if (n) return _(e.id) < .35 ? Math.min(t, 3.2) : 0;
	let i = typeof e.levels == "number" && e.levels > 0 ? e.levels : 0;
	return i ? Math.min(t, i * 3.2) : Math.min(t, 3.2);
}
export { o as a, m as c, c as d, f, n as i, v as l, g as m, t as n, r as o, a as p, e as r, h as s, s as t, u };
