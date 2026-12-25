function e(e, t) {
	let n = 0;
	for (let r = 0; r < e.steps.length; r++) {
		let i = e.steps[r];
		if (t < n + i.duration || r === e.steps.length - 1) return {
			index: r,
			into: Math.max(0, t - n),
			fx: i.fx ?? {}
		};
		n += i.duration;
	}
	return null;
}
var t = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
export { e as n, t };
