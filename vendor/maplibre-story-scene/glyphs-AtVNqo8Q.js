import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = /* @__PURE__ */ e({
	TURISTIC_FACES: () => l,
	TURISTIC_FALLBACK: () => i,
	TURISTIC_FONTS: () => n,
	TURISTIC_RANGES: () => r,
	loadTuristicFaces: () => d,
	turisticGlyphUrl: () => s,
	turisticTransformRequest: () => c
}), n = {
	zone: "Cormorant SC SemiBold",
	peak: "Cormorant SemiBold Italic",
	village: "Inter Light",
	text: "Inter Regular"
}, r = [
	"0-255",
	"256-511",
	"512-767",
	"8192-8447",
	"8448-8703"
], i = "Noto Sans Regular", a = new Set(Object.values(n)), o = /^(.*\/)([^/]+)\/(\d+-\d+)\.pbf(\?.*)?$/;
function s(e, t = "/") {
	let n = o.exec(e);
	if (!n) return null;
	let s;
	try {
		s = decodeURIComponent(n[2]);
	} catch {
		return null;
	}
	let c = s.split(",")[0].trim();
	return a.has(c) ? r.includes(n[3]) ? `${t.replace(/\/?$/, "/")}fonts/${encodeURIComponent(c)}/${n[3]}.pbf` : `${n[1]}${encodeURIComponent(i)}/${n[3]}.pbf${n[4] ?? ""}` : null;
}
function c(e, t, n) {
	if (t !== "Glyphs") return;
	let r = s(e, n ?? (typeof location < "u" ? new URL("/", location.href).href : "/"));
	return r ? { url: r } : void 0;
}
var l = [
	{
		family: "Cormorant SC",
		weight: "600",
		style: "normal",
		file: "Cormorant SC SemiBold/cormorantsc-semibold.woff2"
	},
	{
		family: "Cormorant",
		weight: "600",
		style: "italic",
		file: "Cormorant SemiBold Italic/cormorant-semibolditalic.woff2"
	},
	{
		family: "Inter",
		weight: "300",
		style: "normal",
		file: "Inter Light/inter-light.woff2"
	},
	{
		family: "Inter",
		weight: "400",
		style: "normal",
		file: "Inter Regular/inter-regular.woff2"
	}
], u = null;
function d(e = "/") {
	return u || (typeof FontFace > "u" || typeof document > "u" ? u = Promise.resolve() : (u = Promise.all(l.map(async (t) => {
		try {
			let n = new FontFace(t.family, `url("${e.replace(/\/?$/, "/")}fonts/${encodeURI(t.file)}") format("woff2")`, {
				weight: t.weight,
				style: t.style
			});
			document.fonts.add(await n.load());
		} catch {}
	})).then(() => void 0), u));
}
export { t as n, c as r, n as t };
