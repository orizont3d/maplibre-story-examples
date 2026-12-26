var e = {
	enabled: !1,
	base: -1,
	thickness: 250,
	density: .004,
	falloff: 2,
	slices: 10,
	color: "",
	whenReal: !1,
	glow: "",
	glowGain: 0,
	glowFalloff: 3,
	aerial: !1,
	sunGlow: 0,
	sunGlowColor: "",
	sunGlowPower: 6,
	clearNear: 0,
	groundColor: "",
	groundFalloff: 3
};
function t(e) {
	let t = Math.max(1, Math.round(e.slices)), n = e.thickness / t, r = [];
	for (let i = 0; i < t; i++) {
		let t = n * (i + .5), a = Math.exp(-e.falloff * (t / e.thickness));
		r.push({
			height: t,
			alpha: Math.min(.95, 1 - Math.exp(-e.density * n * a))
		});
	}
	return r;
}
function n(e, t) {
	return e.groundColor ? Math.min(1, Math.exp(-Math.max(0, e.groundFalloff ?? 3) * Math.max(0, t) / Math.max(1, e.thickness))) : 0;
}
function r(e) {
	let t = e.filter((e) => Number.isFinite(e)).sort((e, t) => e - t);
	return t.length ? t[Math.min(t.length - 1, Math.floor(t.length * .1))] : 0;
}
function i(e, t) {
	return !e.glow || !(e.glowGain ?? 0) ? 0 : Math.min(1, Math.max(0, e.glowGain ?? 0)) * Math.exp(-(e.glowFalloff ?? 3) * Math.max(0, t) / Math.max(1, e.thickness));
}
export { n as a, t as i, r as n, i as r, e as t };
