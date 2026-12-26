var e = 1.75, t = {
	enabled: !1,
	walker: !1,
	color: ""
};
function n(e) {
	if (e === null) return {
		leg: 0,
		arm: 0,
		bob: 0
	};
	let t = e / 1.4 * Math.PI * 2;
	return {
		leg: Math.sin(t) * .45,
		arm: -Math.sin(t) * .35,
		bob: Math.abs(Math.cos(t)) * .03
	};
}
export { e as n, n as r, t };
