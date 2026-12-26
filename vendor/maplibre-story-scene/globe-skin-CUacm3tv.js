var e = {
	warm: "#ff952f",
	rim: "#8fb8e0",
	core: "#fff4e6",
	label: "#c8d4e6",
	labelStrong: "#f2f6fb",
	space: "#03060c",
	live: "#00f6ff",
	liveDeep: "#00a3b0",
	saturation: .7,
	exposure: .85,
	lightsGlow: .8
}, t = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
};
function n(n, i, a, o, s, c, l, u = e.lightsGlow, d = 0) {
	let f = t(-.2, .2, o), p = d * (1 - f);
	return [
		i[0] + (n[0] - i[0]) * f + r[0] * p,
		i[1] + (n[1] - i[1]) * f + r[1] * p,
		i[2] + (n[2] - i[2]) * f + r[2] * p
	];
}
var r = [
	.03,
	.065,
	.13
];
function i(e) {
	let t = parseInt(e.replace("#", "").slice(0, 6), 16);
	return [
		(t >> 16 & 255) / 255,
		(t >> 8 & 255) / 255,
		(t & 255) / 255
	];
}
function a(e, t) {
	return {
		lng: (e + 150 + 540) % 360 - 180,
		lat: -t * .3
	};
}
export { n as i, a as n, i as r, e as t };
