var e = {
	enabled: !1,
	color: "",
	radius: 14,
	max: 400,
	pill: !0
};
function t(e, t) {
	let n = /* @__PURE__ */ new Set(), r = e.filter((e) => {
		let t = `${e[0].toFixed(6)},${e[1].toFixed(6)}`;
		return !n.has(t) && (n.add(t), !0);
	});
	if (r.length <= t) return r;
	let i = r.length / t;
	return Array.from({ length: t }, (e, t) => r[Math.floor(t * i)]);
}
export { t as n, e as t };
