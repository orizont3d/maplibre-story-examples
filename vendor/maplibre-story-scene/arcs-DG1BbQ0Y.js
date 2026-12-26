var e = {
	height: .12,
	period: 6,
	tail: .18,
	base: .35,
	width: 4,
	color: "",
	headColor: ""
};
function t(e, t, n) {
	return Math.sin(Math.PI * Math.min(1, Math.max(0, e))) * n * t * 1e3;
}
function n(e, t, n) {
	return !e || t <= 0 ? Math.max(.6, n * .15) : Math.max(.6, n * Math.sqrt(e / t));
}
function r(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return (t >>> 0) % 1e4 / 1e4;
}
export { r as i, t as n, n as r, e as t };
