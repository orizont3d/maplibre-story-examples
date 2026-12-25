var e = (e) => e?.view ?? "3d";
function t(e, t) {
	return e === "2d" ? 0 : e === "2.5d" ? Math.min(45, Math.max(30, t)) : t;
}
var n = (e) => Math.max(.001, Math.min(e.duration, e.fly ?? Math.min(3, e.duration * .6)));
function r(t, r, i) {
	let a = t.steps[r];
	if (!a?.view && !t.steps[r - 1]?.view) return;
	let o = e(a);
	return {
		view: o,
		grow: o !== "2d" && e(t.steps[r - 1]) === "2d" ? i ?? n(a) : 0
	};
}
function i(t, r, i) {
	let a = t.steps[r];
	if (e(a) === "2d") return 0;
	if (e(t.steps[r - 1]) !== "2d") return 1;
	let o = Math.min(1, Math.max(0, i / n(a)));
	return 1 - (1 - o) * (1 - o);
}
var a = null, o = null;
function s(e) {
	e !== a && (a = e, e !== null && o?.(e));
}
var c = () => a;
function l(e) {
	o = e;
}
export { r as a, t as c, l as i, i as n, s as o, c as r, e as s, n as t };
