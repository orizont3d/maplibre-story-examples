var e = {
	enabled: !1,
	text: "",
	distance: 600,
	height: 220,
	color: "",
	opacity: .92,
	condense: .62
}, t = (e, t) => (e.text.trim() || t).toLocaleUpperCase("ro-RO");
function n(e, t) {
	let n = e * Math.PI / 180;
	return {
		x: Math.sin(n) * t,
		y: Math.cos(n) * t,
		rot: -n
	};
}
export { n, t as r, e as t };
