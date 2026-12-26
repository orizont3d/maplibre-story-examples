var e = {
	rise: 3,
	yearsPerSecond: 8,
	newSince: 10,
	newColor: "",
	hatchNew: !0,
	unknown: "",
	unknownHeight: 6,
	counterSize: 9,
	hold: 1.5,
	style: "",
	unknownAt: 0,
	glassYears: 0,
	fill: ""
}, t = [], n = {
	year: 1e9,
	gate: 0,
	onlyDated: !1
};
function r(e, t, n, r) {
	return t <= e || n <= 0 ? t : Math.min(t, e + n * Math.max(0, r));
}
export { r as i, n, t as r, e as t };
