var e = {
	kind: "none",
	source: "manual",
	wetStreets: !0,
	density: 1.5,
	speed: 1.4,
	wind: .15,
	opacity: .45,
	color: "",
	size: 18
};
function t(e) {
	let t = (t) => {
		let n = Math.sin(e * 12.9898 + t * 78.233) * 43758.5453;
		return n - Math.floor(n);
	};
	return [
		t(1),
		t(2),
		t(3)
	];
}
function n(e, t) {
	if (e.source !== "real" || !t) return e;
	let n = t.snowCm >= .05 && t.snowCm * 10 >= t.rainMm, r = !n && t.rainMm >= .1;
	if (!n && !r) return {
		...e,
		kind: "none"
	};
	let i = n ? t.snowCm / .5 : t.rainMm / 2;
	return {
		...e,
		kind: n ? "snow" : "rain",
		density: e.density * Math.min(2, Math.max(.25, i))
	};
}
export { n, t as r, e as t };
