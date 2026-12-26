import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = /* @__PURE__ */ e({
	LOW_DECK_M: () => i,
	MID_DECK_M: () => a,
	RAIN_MM: () => n,
	SNOW_CM: () => r,
	WET_HOURS: () => 2,
	cloudsAt: () => u,
	fogAt: () => f,
	overcastAt: () => p,
	temperatureAt: () => c,
	weatherAt: () => d,
	wind10At: () => s
}), n = .1, r = .05, i = 1500, a = 3500;
function o(e, t) {
	let n = Math.round((l(t.length >= 16 ? t.slice(0, 16) : `${t.slice(0, 13)}:00`) - l(e.start)) / 60);
	return n < 0 || n >= e.hours ? -1 : n;
}
function s(e, t) {
	if (!e?.wind10_kmh || !e.wind10_from || !t || t.length < 13) return null;
	let n = o(e, t), r = n < 0 ? null : e.wind10_kmh[n], i = n < 0 ? null : e.wind10_from[n];
	return r == null || i == null ? null : {
		kmh: r,
		from: i
	};
}
function c(e, t) {
	if (!e?.temp_c || !t || t.length < 13) return null;
	let n = o(e, t), r = n < 0 ? null : e.temp_c[n];
	return r == null ? null : Math.round(r);
}
var l = (e) => Date.UTC(+e.slice(0, 4), e.slice(5, 7) - 1, +e.slice(8, 10), +e.slice(11, 13), +e.slice(14, 16)) / 6e4;
function u(e, t) {
	if (!e || !t || t.length < 13) return null;
	let n = o(e, t);
	if (n < 0) return null;
	let r = e.cover[n];
	if (r == null) return null;
	let s = e.low[n] ?? 0, c = e.mid[n] ?? 0, u = e.wind_kmh[n], d = e.wind_from[n];
	return {
		hour: `${(/* @__PURE__ */ new Date((l(e.start) + n * 60) * 6e4)).toISOString().slice(0, 13)}:00`,
		coverage: Math.min(1, Math.max(0, r / 100)),
		altitude: c > s ? a : i,
		drift: u === null ? 0 : u / 3.6,
		wind: d === null ? 0 : (d + 180) % 360
	};
}
function d(e, t) {
	if (!e?.rain_mm || !t || t.length < 13) return null;
	let n = o(e, t);
	if (n < 0) return null;
	let r = (t) => t < 0 ? 0 : (e.rain_mm?.[t] ?? 0) + (e.showers_mm?.[t] ?? 0), i = r(n), a = !1;
	for (let e = n; e >= Math.max(0, n - 2); e--) r(e) >= .1 && (a = !0);
	return {
		hour: `${(/* @__PURE__ */ new Date((l(e.start) + n * 60) * 6e4)).toISOString().slice(0, 13)}:00`,
		rainMm: i,
		snowCm: e.snow_cm?.[n] ?? 0,
		wet: a,
		snowDepthM: e.snow_depth_m?.[n] ?? 0
	};
}
function f(e, t) {
	if (!e || !t || t.length < 13 || !e.code && !e.visibility_m) return null;
	let n = o(e, t);
	if (n < 0) return null;
	let r = e.code?.[n], i = e.visibility_m?.[n];
	return r === void 0 && i === void 0 ? null : r === 45 || r === 48 || typeof i == "number" && i < 1e3;
}
function p(e, t) {
	if (!e || !t || t.length < 13) return null;
	let n = o(e, t);
	if (n < 0) return null;
	let r = e.cover[n];
	return r == null ? null : r >= 85;
}
export { p as a, d as c, f as i, s as l, r as n, t as o, u as r, c as s, n as t };
