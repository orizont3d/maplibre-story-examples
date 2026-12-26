var e = {
	enabled: !1,
	modelShare: 1,
	faint: .3,
	size: 3.2,
	color: "#d8e87a",
	pulse: .18,
	period: 4,
	max: 12e3,
	lift: 0
}, t = (e) => e - Math.floor(e), n = (e, n, r) => t(Math.sin(e * 12.9898 + n * 78.233 + r * 37.719) * 43758.5453);
function r(e, t) {
	let r = [];
	for (let i of [!0, !1]) for (let a of e) {
		if (a.mapped !== i) continue;
		if (r.length >= t.max) return r;
		if (!i && n(a.x, a.y, 1) >= t.modelShare) continue;
		let e = Math.max(3, a.h ?? 9), o = .85 + .3 * n(a.x, a.y, 2);
		r.push({
			x: a.x,
			y: a.y,
			z: a.z + (t.lift > 0 ? t.lift * (.5 + n(a.x, a.y, 4)) : e * .85),
			scale: i ? o : o * t.faint,
			glow: i ? 1 : t.faint,
			phase: n(a.x, a.y, 3) * Math.PI * 2
		});
	}
	return r;
}
export { r as n, e as t };
