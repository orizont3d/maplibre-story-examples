import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = /* @__PURE__ */ e({
	extractedLocalOf: () => s,
	localIso: () => o,
	placeSeconds: () => a,
	placeTime: () => r,
	wallClock: () => i
});
function n(e, t) {
	let n = new Intl.DateTimeFormat("en-US", {
		timeZone: t,
		hourCycle: "h23",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	}).formatToParts(new Date(e)), r = (e) => Number(n.find((t) => t.type === e)?.value ?? 0);
	return Date.UTC(r("year"), r("month") - 1, r("day"), r("hour"), r("minute"), r("second")) - e;
}
function r(e, t) {
	let r = (/* @__PURE__ */ new Date(`${e}Z`)).getTime(), i = r - n(r, t);
	return i = r - n(i, t), new Date(i);
}
function i(e, t) {
	let n = new Intl.DateTimeFormat("en-CA", {
		timeZone: t,
		hour12: !1,
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit"
	}).formatToParts(e), r = (e) => n.find((t) => t.type === e)?.value ?? "00";
	return {
		date: `${r("year")}-${r("month")}-${r("day")}`,
		hours: Number(r("hour")) % 24,
		minutes: Number(r("minute"))
	};
}
function a(e, t) {
	let { hours: n, minutes: r } = i(e, t);
	return n * 3600 + r * 60 + e.getUTCSeconds();
}
function o(e, t) {
	let n = i(e, t);
	return `${n.date}T${String(n.hours).padStart(2, "0")}:${String(n.minutes).padStart(2, "0")}`;
}
function s(e, t) {
	if (!e) return;
	let n = new Date(e);
	return Number.isNaN(n.getTime()) ? void 0 : o(n, t);
}
export { t as a, r as i, o as n, i as o, a as r, s as t };
