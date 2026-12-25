var e = {
	enabled: !1,
	relief: 1,
	plaster: 1,
	splash: .6,
	streaks: .7,
	wetness: 0,
	wetSource: "manual",
	tar: 1,
	oil: 1,
	gum: .35
};
function t(t) {
	let n = {
		...e,
		...t
	}, r = +!!n.enabled, i = (e, t = 1) => Number.isFinite(e) ? Math.max(0, Math.min(t, e)) * r : 0;
	return {
		relief: i(n.relief, 2),
		plaster: i(n.plaster),
		splash: i(n.splash),
		streaks: i(n.streaks),
		wetness: i(n.wetness),
		tar: i(n.tar),
		oil: i(n.oil),
		gum: i(n.gum)
	};
}
function n(n, i) {
	let a = t(n).wetness;
	return (n?.wetSource ?? e.wetSource) === "real" ? i?.wet ? i.rainMm >= r.rainMm ? a : a * r.afterRain : 0 : a;
}
var r = {
	brickDome: .0045,
	brickEdge: .018,
	brickGone: [.006, .012],
	sill: .016,
	belt: .022,
	coping: .024,
	louver: .012,
	louverGone: [.012, .025],
	reliefFar: [16, 150],
	reliefCell: [.03, .1],
	joint: .004,
	plasterPower: 5.25,
	plasterPerMetre: 42,
	plasterDepth: .0035,
	plasterGone: [.004, .012],
	splashHeight: .55,
	splashFine: .5,
	splashMacro: .3,
	splashDark: .5,
	splashGreen: [
		.78,
		.9,
		.62
	],
	splashGreenAt: [.4, .7],
	splashGreenMix: .7,
	streakDark: .24,
	streakTop: 2.5,
	streakSill: .9,
	wetLevel: [.86, .56],
	wetFrom: .1,
	wetSpan: .55,
	dampBelow: [.09, .015],
	poolEdge: .022,
	poolFrom: [.1, .22],
	filmFrom: [.2, .8],
	dampDark: .72,
	poolDark: .6,
	filmDark: .8,
	walkDrainage: .06,
	tarCell: 2.4,
	tarDark: .62,
	tarGloss: .38,
	tarGone: [.12, .06],
	oilCell: 2.5,
	oilShare: .66,
	oilDark: .45,
	oilGloss: .18,
	gumCell: .32,
	gumNew: "#34332f",
	gumOld: "#77756f",
	gumGone: [.04, .015],
	rainMm: .1,
	afterRain: .6,
	wrap: 1024
};
function i(e, t, n = r.wrap) {
	let i = 111320 * Math.cos(Math.round(t * 10) / 10 * Math.PI / 180), a = (e) => (e % n + n) % n;
	return [a(e * i), a(t * 111320)];
}
export { t as a, n as i, r as n, i as r, e as t };
