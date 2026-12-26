function e(e, t, n = 24) {
	let r = Math.min(e.length, t.length) >> 2, i = -1, a = -1;
	for (let o = 0; o < r; o++) {
		let r = o * 4;
		Math.abs(e[r] - t[r]) + Math.abs(e[r + 1] - t[r + 1]) + Math.abs(e[r + 2] - t[r + 2]) > n && (i < 0 && (i = o), a = o);
	}
	return i < 0 ? null : {
		left: i,
		right: a
	};
}
function t(e, t, n, r, i) {
	let a = Math.min(e.length, t.length) >> 2, o = 0;
	for (let s of [-1, 1]) for (let c = Math.ceil(r); c <= i; c++) {
		let r = Math.round(n + s * c);
		if (r < 0 || r >= a) continue;
		let i = r * 4, l = Math.abs(e[i] - t[i]) + Math.abs(e[i + 1] - t[i + 1]) + Math.abs(e[i + 2] - t[i + 2]);
		l > o && (o = l);
	}
	return o;
}
export { e as differingSpan, t as ringStray };
