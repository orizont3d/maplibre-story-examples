var e = (e, t) => e < t ? "past" : e === t ? "current" : "future";
function t(t, n, r, i, a, o) {
	let s = 2 * Math.PI / 30, c = [];
	for (let l = 1; l <= 30; l++) {
		let u = (l - t) * s + n, d = Math.cos(u), f = e(l, t);
		c.push({
			day: l,
			x: r + a * Math.sin(u),
			y: i + o * d,
			depth: d,
			scale: (.5 + .5 * (d + 1) / 2) * (f === "current" ? 1.6 : 1),
			state: f
		});
	}
	return c.sort((e, t) => e.depth - t.depth);
}
var n = (e, t) => ({ title: e.title[t] }), r = (e, t) => `${t === "ro" ? "Ziua" : "Day"} ${e}/30`, i = "#30DayMapChallenge 2026";
function a(e, t, n) {
	return [.../* @__PURE__ */ new Set([t, ...n.filter((t) => t.day === e).map((e) => e.place)])];
}
var o = { 30: "Pen & paper" };
export { o as LATE_THEMES, i as SERIES_TITLE, n as appEndOf, e as boxState, r as dayLabel, a as endPlaces, t as ringAt };
