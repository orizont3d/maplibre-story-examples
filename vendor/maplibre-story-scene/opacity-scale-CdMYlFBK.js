function e(t, n) {
	if (t == null) return n;
	if (typeof t == "number") return t * n;
	if (Array.isArray(t) && (t[0] === "interpolate" || t[0] === "step") && JSON.stringify(t).includes("[\"zoom\"]")) {
		let r = [...t], i = t[0] === "interpolate" ? 4 : 2;
		for (let t = i; t < r.length; t += 2) r[t] = e(r[t], n);
		return r;
	}
	return [
		"*",
		n,
		t
	];
}
export { e as t };
