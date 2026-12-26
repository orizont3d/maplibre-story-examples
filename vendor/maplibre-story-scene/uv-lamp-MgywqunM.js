var e = {
	enabled: !1,
	radius: 220,
	dark: .82,
	tint: "#7c4dff",
	breath: .12
}, t = (e, t) => t.radius * (1 + t.breath * Math.sin(e / 6 * 2 * Math.PI));
export { t as n, e as t };
