var e = {
	enabled: !1,
	size: 3,
	pole: 10,
	color: ""
};
function t(e) {
	if (e === null || e <= .5) return {
		stand: 0,
		ripple: 0,
		speed: 0
	};
	let t = Math.min(1, e / 30);
	return {
		stand: Math.min(1, e / 15),
		ripple: .25 + .55 * t,
		speed: 1.2 + 3 * t
	};
}
var n = (e) => {
	let t = (e + 180) * Math.PI / 180;
	return Math.atan2(Math.cos(t), Math.sin(t));
};
export { n, t as r, e as t };
