import { t as e } from "./glyphs-OiK1phAT.js";
var t = "#4a3f35", n = "#fbf6ea", r = {
	hike: "<path d=\"M12 21V4M12 6h6l2 2-2 2h-6M12 12H6l-2 2 2 2h6\"/>",
	climb: "<path d=\"M9 4h5a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4zM9 9v7\"/>",
	cave: "<path d=\"M3 20h18M5 20c0-9 3-14 7-14s7 5 7 14M10 20c0-4 1-6 2-6s2 2 2 6\"/>",
	castle: "<path d=\"M5 20V7h3v3h2.5V7h3v3H16V7h3v13zM10 20v-4a2 2 0 0 1 4 0v4\"/>",
	viewpoint: "<path d=\"M4 18a8 8 0 0 1 16 0zM2 21h20M12 7V4M6.3 9.3 4.2 7.2M17.7 9.3l2.1-2.1\"/>",
	hut: "<path d=\"M3 12l9-8 9 8M6 10v10h12V10M10 20v-5h4v5\"/>",
	camp: "<path d=\"M2 20h20M12 4 4 20M12 4l8 16M12 12l-3 8M12 12l3 8\"/>",
	waterfall: "<path d=\"M3 5h7v15M13 5v10M16 6v8M19 7v6M11 20c2-1.5 4 1.5 6 0s3-1 4 0\"/>",
	reserve: "<path d=\"M12 3l5 7h-3l4 6H6l4-6H7zM12 16v5\"/>",
	peak: "<path d=\"M3 20l7-13 4 7 2-3 5 9z\"/>",
	spring: "<path d=\"M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z\"/>",
	museum: "<path d=\"M3 9l9-5 9 5zM5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18\"/>",
	monument: "<path d=\"M10 20l1-14 1-2 1 2 1 14zM7 20h10\"/>",
	paraglide: "<path d=\"M3 9c3-5 15-5 18 0-3-1.5-15-1.5-18 0zM4.5 9.2l6.5 8M19.5 9.2l-6.5 8\"/><circle cx=\"12\" cy=\"19\" r=\"1.4\"/>",
	ski: "<path d=\"M3 6l18-3M12 4.5V9M8 9h8v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM8 13h8\"/>",
	lake: "<path d=\"M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0\"/>",
	bike: "<circle cx=\"6\" cy=\"16\" r=\"3.5\"/><circle cx=\"18\" cy=\"16\" r=\"3.5\"/><path d=\"M6 16l4-8h5l3 8M10 8l4 8M9 6h3\"/>",
	ferrata: "<path d=\"M8 3v18M16 3v18M8 7h8M8 12h8M8 17h8\"/>"
}, i = Object.keys(r);
function a(e, i = 56) {
	let a = r[e];
	if (!a) throw Error(`No pictogram for "${e}"`);
	let s = i / 2 - 2, c = i * .56 / 24;
	(i - 24 * c) / 2;
	let l = i / 40, u = i / 2, d = o[e] ?? "nature", f = d === "built" ? `<rect x="3" y="3" width="${i - 6}" height="${i - 6}" rx="${i / 8}" fill="${n}" stroke="${t}" stroke-width="${l}"/>` : d === "activity" ? `<path d="M${u} 1.5L${i - 1.5} ${u}L${u} ${i - 1.5}L1.5 ${u}Z" fill="${n}" stroke="${t}" stroke-width="${l}" stroke-linejoin="round"/>` : `<circle cx="${u}" cy="${u}" r="${s}" fill="${n}" stroke="${t}" stroke-width="${l}"/>`, p = c * (d === "activity" ? .82 : 1), m = (i - 24 * p) / 2;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i} ${i}" width="${i}" height="${i}">${f}<g transform="translate(${m} ${m}) scale(${p})" fill="none" stroke="${t}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${a}</g></svg>`;
}
var o = {
	waterfall: "nature",
	cave: "nature",
	viewpoint: "nature",
	spring: "nature",
	peak: "nature",
	reserve: "nature",
	lake: "nature",
	gorge: "nature",
	hut: "built",
	camp: "built",
	castle: "built",
	museum: "built",
	monument: "built",
	climb: "activity",
	ferrata: "activity",
	paraglide: "activity",
	ski: "activity",
	bike: "activity",
	hike: "activity"
}, s = {
	red: "#e5322d",
	blue: "#2f7fe0",
	yellow: "#f2b705"
}, c = [
	"band",
	"cross",
	"triangle",
	"dot"
];
function l(e, t, r = 32) {
	let i = s[t], a = t === "yellow" ? " stroke=\"#8a6d00\" stroke-width=\"0.5\"" : "";
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="${r}" height="${r}"><rect x="0.4" y="0.4" width="15.2" height="15.2" rx="2" fill="${n}" stroke="#8c7f70" stroke-width="0.5"/>${e === "band" ? `<rect x="5" y="1.2" width="6" height="13.6" fill="${i}"${a}/>` : e === "cross" ? `<path d="M6.5 3h3v3.5H13v3H9.5V13h-3V9.5H3v-3h3.5z" fill="${i}"${a}/>` : e === "triangle" ? `<path d="M8 3.4 13 12.1H3z" fill="${i}"${a}/>` : `<circle cx="8" cy="8" r="5" fill="${i}"${a}/>`}</svg>`;
}
var u = (e, t) => `semn-${e}-${t}`;
function d() {
	let e = i.map((e) => ({
		id: `act-${e}`,
		svg: a(e, 56),
		px: 56,
		pixelRatio: 2
	}));
	for (let t of c) for (let n of Object.keys(s)) e.push({
		id: u(t, n),
		svg: l(t, n, 40),
		px: 40,
		pixelRatio: 2
	});
	return e.push({
		id: "semn-varf",
		svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="24" height="24"><path d="M8 3.5 13 12.5H3z" fill="${t}"/></svg>`,
		px: 24,
		pixelRatio: 2
	}), e;
}
var f = "teren-turistic";
function p(t) {
	return /^label_city/.test(t) ? {
		font: e.text,
		spacing: .04,
		transform: "none",
		scale: 1
	} : /^label_town/.test(t) ? {
		font: e.text,
		spacing: .02,
		transform: "none",
		scale: .95
	} : /^label_village/.test(t) ? {
		font: e.village,
		spacing: .02,
		transform: "none",
		scale: .95
	} : null;
}
function m(e) {
	return new Promise((t) => {
		let n = new Image();
		n.onload = () => t(n), n.onerror = () => t(null), n.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
	});
}
async function h(e) {
	for (let { id: t, svg: n, px: r, pixelRatio: i } of d()) {
		if (e.hasImage(t)) continue;
		let a = await m(n);
		if (!a) continue;
		let o = document.createElement("canvas");
		o.width = r, o.height = r;
		let s = o.getContext("2d");
		s.drawImage(a, 0, 0, r, r);
		let c = s.getImageData(0, 0, r, r);
		e.hasImage(t) && e.removeImage(t), e.addImage(t, c, { pixelRatio: i });
	}
}
function g(e) {
	for (let t of e.getStyle().layers) {
		if (t.type !== "symbol") continue;
		let n = p(t.id);
		n && (e.setLayoutProperty(t.id, "text-font", [n.font]), e.setLayoutProperty(t.id, "text-letter-spacing", n.spacing), e.setLayoutProperty(t.id, "text-transform", n.transform));
	}
}
async function _(e, t) {
	t === "teren-turistic" && (g(e), await h(e));
}
export { f as TURISTIC_THEME, _ as applyTuristicStyle, g as applyTuristicTypography, h as ensureTuristicImages, p as placeTypography };
