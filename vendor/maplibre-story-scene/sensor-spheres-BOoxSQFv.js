var e = {
	enabled: !1,
	base: 2.5,
	perUnit: .6,
	opacity: .42
};
function t(e, t) {
	return e == null || !Number.isFinite(e) || e < 0 ? null : t.base + Math.sqrt(e) * t.perUnit * 3;
}
export { t as n, e as t };
