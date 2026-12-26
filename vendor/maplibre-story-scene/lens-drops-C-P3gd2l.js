var e = {
	enabled: !1,
	source: "real",
	amount: .6,
	size: 1
};
function t(e, t) {
	return e.enabled ? e.source === "manual" ? Math.min(1, e.amount) : !t || t.kind !== "rain" ? 0 : Math.min(1, e.amount * Math.min(2, t.density / 1.5)) : 0;
}
export { t as n, e as t };
