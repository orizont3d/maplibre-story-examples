function e(e, t, n, r) {
	let i = e.getSource(t);
	i ? i.setData(n) : e.addSource(t, {
		type: "geojson",
		data: n,
		...r === void 0 ? {} : { tolerance: r }
	});
}
export { e as t };
