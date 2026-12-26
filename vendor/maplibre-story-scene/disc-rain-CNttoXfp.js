var e = {
	enabled: !1,
	rain: 0,
	count: 9e3,
	height: 120,
	speed: 9,
	wind: [1.2, -.6],
	length: 2.6,
	width: 1.3,
	opacity: .6,
	color: "#dce6ee",
	splash: .7,
	wet: 0,
	wetColor: "#1e2328",
	gloss: .8,
	skyColor: "#c9d3dc"
};
function t(t) {
	let n = t?.discRain ?? {};
	return {
		...e,
		...n,
		wind: Array.isArray(n.wind) && n.wind.length === 2 ? [Number(n.wind[0]) || 0, Number(n.wind[1]) || 0] : e.wind
	};
}
function n(e) {
	return e.enabled ? Math.round(Math.max(0, Math.min(1, e.rain)) * Math.max(0, Math.min(4e4, e.count))) : 0;
}
function r(e, t) {
	let n = Math.sin(e * 12.9898 + t * 78.233) * 43758.5453;
	return n - Math.floor(n);
}
var i = (e) => [
	r(e, 1),
	r(e, 2),
	r(e, 3)
];
export { n, i as r, t };
