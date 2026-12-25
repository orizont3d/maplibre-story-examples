import { l as e, m as t } from "./scale-D5LnHFay.js";
var n = {
	en: [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	],
	ro: [
		"ianuarie",
		"februarie",
		"martie",
		"aprilie",
		"mai",
		"iunie",
		"iulie",
		"august",
		"septembrie",
		"octombrie",
		"noiembrie",
		"decembrie"
	]
};
function r(e, t) {
	let r = /^(\d{4})-(\d{2})-(\d{2})/.exec(e ?? "");
	return !r || +r[2] < 1 || +r[2] > 12 ? "" : `${+r[3]} ${n[t][r[2] - 1]} ${r[1]}`;
}
var i = (e, t) => String(e).replace(/\B(?=(\d{3})+(?!\d))/g, t === "ro" ? "." : ",");
function a(n, r) {
	let a = n.filter((e) => e.cam.length >= 3 && e.cam[2] >= 5 && e.projection !== "globe").map((n) => e(t(n.cam[1], n.cam[2])));
	if (!a.length) return "";
	let o = Math.min(...a), s = Math.max(...a);
	return o === s ? `1:${i(o, r)}` : `1:${i(o, r)} ${r === "ro" ? "până la" : "to"} 1:${i(s, r)}`;
}
function o(e, t) {
	let n = e.some((e) => Math.abs(((e.cam[3] ?? 0) % 360 + 540) % 360 - 180) >= 1);
	return t === "ro" ? n ? "nordul se rotește cu camera (săgeata din cadru)" : "nordul sus" : n ? "north turns with the camera (the arrow on the frame)" : "north up";
}
var s = {
	en: {
		scale: "Scale",
		center: "at the frame's center",
		projection: "Web Mercator (EPSG:3857), the globe at the end"
	},
	ro: {
		scale: "Scara",
		center: "la centrul cadrului",
		projection: "Web Mercator (EPSG:3857), globul la final"
	}
};
function c(e, t, n, i) {
	let c = [
		n,
		e.title[i],
		r(e.t, i)
	].filter(Boolean).join(" · "), l = a(t, i);
	return {
		title: c,
		lines: [...l ? [`${s[i].scale} ${l}, ${s[i].center}`] : [], `${o(t, i).replace(/^./, (e) => e.toUpperCase())} · ${s[i].projection}`]
	};
}
function l(e) {
	return e.clip?.finalCartouche === !0;
}
export { c as finalCartouche, l as finalCartoucheOn };
