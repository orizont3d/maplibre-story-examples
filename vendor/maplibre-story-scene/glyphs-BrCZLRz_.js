import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = /* @__PURE__ */ e({
	HARTA1918_FACES: () => l,
	HARTA1918_FALLBACK: () => i,
	HARTA1918_FONTS: () => n,
	HARTA1918_RANGES: () => r,
	harta1918GlyphUrl: () => s,
	harta1918TransformRequest: () => c,
	loadHarta1918Faces: () => d
}), n = {
	title: "Old Standard TT Bold",
	name: "Old Standard TT Regular",
	nameItalic: "Old Standard TT Italic",
	label: "Libre Caslon Text Regular",
	water: "Libre Caslon Text Italic"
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
		family: "Old Standard TT",
		weight: "400",
		style: "normal",
		file: "Old Standard TT Regular/oldstandardtt-regular.woff2"
	},
	{
		family: "Old Standard TT",
		weight: "700",
		style: "normal",
		file: "Old Standard TT Bold/oldstandardtt-bold.woff2"
	},
	{
		family: "Old Standard TT",
		weight: "400",
		style: "italic",
		file: "Old Standard TT Italic/oldstandardtt-italic.woff2"
	},
	{
		family: "Libre Caslon Text",
		weight: "400 700",
		style: "normal",
		file: "Libre Caslon Text Regular/librecaslontext-regular.woff2"
	},
	{
		family: "Libre Caslon Text",
		weight: "400 700",
		style: "italic",
		file: "Libre Caslon Text Italic/librecaslontext-italic.woff2"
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
export { c as n, t };
