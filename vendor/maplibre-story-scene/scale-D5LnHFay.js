function e(e, t) {
	return Math.abs((e.bearing % 360 + 540) % 360 - 180) > 1 || e.pitch > 1 || e.zoom < 5 || t === "globe";
}
var t = (e) => e <= 15;
function n(e, n, r) {
	return !n || n.length < 3 || r === "globe" || n[2] < 5 || e?.scaleBar === !1 ? !1 : t(n[4] ?? 0);
}
var r = (e, n) => t(e) ? "" : n === "ro" ? "la centru" : "at center";
function i(e, t) {
	return !e || !Number.isFinite(e) || Math.abs(e - 1) < .05 ? "" : `relief ×${e.toLocaleString(t === "ro" ? "ro-RO" : "en-US", { maximumFractionDigits: 1 })}`;
}
function a(e, t) {
	return 40075016.686 * Math.cos(e * Math.PI / 180) / (512 * 2 ** t);
}
var o = .0254 / 96, s = (e, t) => a(e, t) / o;
function c(e) {
	if (!Number.isFinite(e) || e <= 1) return 1;
	let t = 10 ** Math.max(0, Math.floor(Math.log10(e)) - 1);
	return Math.round(e / t) * t;
}
function l(e, t, n, r = !1) {
	let i = c(s(e, t)), a = String(i).replace(/\B(?=(\d{3})+(?!\d))/g, n === "ro" ? "." : ",");
	return r ? `1:${a}` : n === "ro" ? `1:${a} în centrul cadrului` : `1:${a} at the frame's centre`;
}
var u = {
	enabled: !1,
	bare: !1,
	tiles: !1,
	object: !1,
	rail: !1,
	dataEnds: 0
}, d = [[
	2,
	"Earth",
	"Pământul"
], [
	6,
	"country",
	"țara"
]], f = /^\d{2}\/\d{2} · /;
function p(e, t, n, r) {
	let i = [];
	return e.forEach((e, a) => {
		let o = r(e.fx);
		if (!o || !f.test(o) || a > t) return;
		let s = (e.path?.length ? e.path[e.path.length - 1] : e.cam)[2];
		(a < t || n >= s - .05) && i.push({
			z: s,
			label: o,
			major: !0
		});
	}), i;
}
function m(e, t, n = 0) {
	let r = E(e, 1), i = d.map(([e, n, r]) => ({
		z: e,
		label: t === "ro" ? r : n,
		major: !0
	}));
	return n > 1 && i.push({
		z: E(e, n),
		label: t === "ro" ? `datele hărții se opresc (1:${n})` : `the map's data ends (1:${n})`,
		major: !0
	}), i.push({
		z: r,
		label: "1:1",
		major: !0
	}), {
		top: r,
		marks: i
	};
}
var h = [
	.01,
	.02,
	.05,
	.1,
	.2,
	.5,
	1,
	2,
	5,
	10,
	20,
	50,
	100,
	200,
	500,
	1e3,
	2e3,
	5e3,
	1e4,
	2e4,
	5e4,
	1e5,
	2e5,
	5e5,
	1e6,
	2e6,
	5e6
];
function g(e, t, n, r, i = 0) {
	let o = a(e, t), s = n * o, c = h.reduce((e, t) => Math.abs(Math.log(t / s)) < Math.abs(Math.log(e / s)) ? t : e), l = (e) => String(e).replace(".", r === "ro" ? "," : "."), u = c >= 1e3 ? `${l(c / 1e3)} km` : c >= 1 ? `${l(c)} m` : `${l(Math.round(c * 100))} cm`;
	return {
		px: c / o,
		label: i > 15 ? r === "ro" ? `${u} în centrul cadrului` : `${u} at the frame's centre` : u
	};
}
var _ = [
	5,
	10,
	15
];
function v(e, t, n, r = 0) {
	if (typeof n != "number" || !(n > 0) || r >= 1) return null;
	let i = a(e, t);
	return {
		px: _.map((e) => n * 1e3 / 60 * e / i),
		labels: _.map((e, t) => t === _.length - 1 ? `${e} min` : String(e))
	};
}
function y(e, t) {
	let n = e?.walkScale;
	if (typeof n != "string") return null;
	let [r, i] = n.split("."), a = t?.[r]?.stats?.[i];
	return typeof a == "number" && a > 0 ? a : null;
}
function b(e, t, n, r = []) {
	let i = e?.scaleCounter;
	if (!i?.enabled || !i.rail || !t || t.length < 3) return null;
	let a = m(t[1], n, i.dataEnds ?? 0), o = a.marks.flatMap((e) => r.some((t) => Math.abs(t.z - e.z) < .6) ? e.label === "1:1" || e.label.startsWith("1:") || /1:\d/.test(e.label) ? [{
		...e,
		below: !0
	}] : [] : [e]);
	return {
		top: a.top,
		marks: [...o, ...r],
		z: Math.max(0, Math.min(a.top, t[2]))
	};
}
function x(e, t) {
	let n = Math.max(0, Math.min(16, Math.floor(e))), r = n < 12 ? t === "ro" ? "generalizate" : "generalised" : n < 14 ? t === "ro" ? "mai fine" : "finer" : t === "ro" ? "detaliu complet" : "full detail";
	return t === "ro" ? `tile-uri: zoom ${n} · ${r}` : `tiles: zoom ${n} · ${r}`;
}
var S = (e) => e === "ro" ? "obiecte: puncte OpenStreetMap + detalii din teren (pozele mele)" : "objects: OpenStreetMap points + field details (my photos)";
function C(e, t) {
	let n = e?.scaleCounter;
	return n?.enabled && n.object ? S(t) : "";
}
function w(e, t, n) {
	let r = e?.scaleCounter;
	return !r?.enabled || !r.tiles || !t || t.length < 3 ? "" : x(t[2], n);
}
function T(e, t, n) {
	let r = e?.scaleCounter;
	return !r?.enabled || !t || t.length < 3 ? "" : l(t[1], t[2], n, !!r.bare);
}
var E = (e, t) => Math.log2(40075016.686 * Math.cos(e * Math.PI / 180) / (512 * t * o));
export { v as _, C as a, i as c, r as d, T as f, y as g, w as h, a as i, c as l, s as m, u as n, p as o, t as p, n as r, b as s, f as t, g as u, e as v };
