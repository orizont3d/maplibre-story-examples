function e(e, t) {
	let [n, r] = e.to.split("."), i = (t?.[n]?.series?.find((e) => e.id === r)?.rows ?? []).filter((e) => !e.small && e.far300_old_pct !== null && e.far300_new_pct !== null && e.far300_diff_pct !== null), a = i.filter((t) => (t.new_people ?? 0) >= (e.minPeople ?? 0)).sort((e, t) => t.far300_diff_pct - e.far300_diff_pct).slice(0, e.top ?? 6), o = e.exception ? i.find((t) => t.name === e.exception) : void 0;
	return o && !a.includes(o) && a.push(o), a.map((e) => ({
		name: e.name,
		a: e.far300_old_pct,
		b: e.far300_new_pct
	}));
}
function t(e, t) {
	if (t < e.at) return null;
	let n = (t - e.at) / Math.max(1e-6, e.in);
	if (n < 1) return { frame: Math.max(1, Math.min(11, Math.round(n * 12))) };
	let r = -1;
	return (e.lit ?? []).forEach((e, n) => {
		t >= e.at && (r = n);
	}), { lit: r };
}
function n(e, t, n) {
	return {
		t: "frame" in n ? n.frame / 12 : 1,
		rows: t,
		lit: "lit" in n && n.lit >= 0 ? e.lit[n.lit].names : void 0,
		exception: e.exception,
		label: e.label,
		legend: e.legend,
		...e.sub ? { sub: e.sub } : {}
	};
}
var r = (e, t) => "frame" in t ? `${e}:m${t.frame}` : `${e}:l${t.lit}`, i = (e, t) => `${Math.round(e)}% \u2192 ${Math.round(t)}%`;
function a(e, t = "growth.units_compare") {
	let [n, r] = t.split("."), a = e?.[n]?.series?.find((e) => e.id === r), o = /* @__PURE__ */ new Map();
	for (let e of a?.rows ?? []) e.far300_old_pct !== null && e.far300_new_pct !== null && o.set(e.name, i(e.far300_old_pct, e.far300_new_pct));
	return o;
}
export { a, e as i, r as n, n as r, t };
