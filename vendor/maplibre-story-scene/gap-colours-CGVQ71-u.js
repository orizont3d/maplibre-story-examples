var e = [[0, 3], [12.25, 40]], t = e[1][1] / e[1][0], n = () => [
	"max",
	e[0][1],
	[
		"*",
		t,
		["sqrt", [
			"coalesce",
			["get", "mean_lei_m"],
			0
		]]
	]
];
function r(n) {
	return Math.max(e[0][1], t * Math.sqrt(Math.max(0, n)));
}
var i = [[0, 3], [Math.sqrt(600), 34]], a = i[1][1] / i[1][0], o = () => [
	"max",
	i[0][1],
	[
		"*",
		a,
		["sqrt", [
			"coalesce",
			["get", "mean_per_resident"],
			0
		]]
	]
];
function s(e) {
	return Math.max(i[0][1], a * Math.sqrt(Math.max(0, e)));
}
var c = [[0, 3], [135, 22]], l = c[1][1] / c[1][0], u = () => [
	"max",
	c[0][1],
	[
		"*",
		l,
		["sqrt", [
			"coalesce",
			["get", "signatures"],
			0
		]]
	]
];
function d(e) {
	return Math.max(c[0][1], l * Math.sqrt(Math.max(0, e)));
}
var f = "#3b7dd8", p = "#d8573b", m = "#8a8f98";
export { u as a, s as c, d as i, o as l, p as n, r as o, f as r, n as s, m as t };
