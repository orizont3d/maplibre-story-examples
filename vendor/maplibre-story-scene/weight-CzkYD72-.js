var e = {
	trees: {
		ro: "copaci",
		en: "trees"
	},
	buildings: {
		ro: "clădiri",
		en: "buildings"
	},
	pois: {
		ro: "locuri",
		en: "places"
	},
	petitions: {
		ro: "petiții",
		en: "petitions"
	}
};
function t(t, n, r) {
	let i = t.steps.find((e) => e.chart)?.chart?.split(".")[0];
	for (let a of [t.modules[0] ? r(t.modules[0]) : void 0, i]) {
		let t = a ? n?.[a]?.count : void 0;
		if (a && e[a] && typeof t == "number" && t > 0) return {
			n: t,
			noun: e[a]
		};
	}
	return null;
}
var n = (e, t) => Math.round(e).toString().replace(/\B(?=(\d{3})+(?!\d))/g, t === "ro" ? "." : ","), r = (e, t) => t === "ro" ? e.toFixed(1).replace(".", ",") : e.toFixed(1), i = (e) => {
	let t = Math.round(e) % 100;
	return Math.round(e) >= 20 && (t === 0 || t >= 20);
};
function a(e, t) {
	let a = [];
	return e.count && a.push(`${n(e.count.n, t)} ${t === "ro" && i(e.count.n) ? "de " : ""}${e.count.noun[t]}`), e.bytes && a.push(e.bytes >= 1e6 ? `${r(e.bytes / 1e6, t)} MB${t === "ro" ? " date" : " of data"}` : `${n(e.bytes / 1e3, t)} KB${t === "ro" ? " date" : " of data"}`), a.length ? a.join(" · ") : null;
}
function o(e) {
	let t = e.filter((e) => /\/data\/|\.pmtiles|\.pbf|\/tiles?\//.test(e.name));
	return !t.length || t.some((e) => e.encodedBodySize === 0 && e.transferSize === 0) ? null : t.reduce((e, t) => e + t.encodedBodySize, 0);
}
export { o as dataBytes, t as subjectCount, a as weightLine };
