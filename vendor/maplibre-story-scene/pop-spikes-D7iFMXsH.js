import { n as e } from "./color-BFu_iter.js";
var t = {
	"higher-lighter": {
		ramp: [
			"#4b726c",
			"#5f8a72",
			"#81a071",
			"#adb276",
			"#cfc595",
			"#e7dcbf",
			"#f8f5ec"
		],
		after: "Imhof, Cartographic Relief Presentation (1982), ch. 13"
	},
	humid: {
		ramp: [
			"#407750",
			"#5e8d53",
			"#88a05d",
			"#b3af78",
			"#d5c1a0",
			"#e8d9cc",
			"#f8f5ef"
		],
		after: "Patterson and Jenny, Cartographic Perspectives 69 (2011)"
	}
};
function n(e) {
	return t[e.trim()]?.ramp ?? null;
}
var r = {
	enabled: !1,
	ramp: "",
	stretch: !0,
	min: 0,
	max: 2e3,
	clip: 2,
	opacity: .55,
	gamma: 1,
	steps: 12,
	multidirectional: !0,
	colouredLight: !0
};
function i(e, t = 2) {
	let n = e.filter((e) => Number.isFinite(e)).sort((e, t) => e - t);
	if (!n.length) return null;
	let r = (e) => n[Math.min(n.length - 1, Math.max(0, Math.round(e / 100 * (n.length - 1))))], i = r(t), a = r(100 - t);
	return a - i < 1 ? {
		min: i,
		max: i + 1
	} : {
		min: i,
		max: a
	};
}
function a(t, r) {
	let i = n(t);
	if (i) return i;
	let a = t.split(",").map((e) => e.trim()).filter(Boolean);
	return a.length >= 2 && a.every((t) => e(t)) ? a : r;
}
function o(t, n) {
	let r = t.map(e).filter((e) => !!e);
	if (!r.length) return "#808080";
	if (r.length === 1) return t[0];
	let i = Math.min(1, Math.max(0, n)) * (r.length - 1), a = Math.min(r.length - 2, Math.floor(i)), o = i - a;
	return `#${r[a].map((e, t) => Math.round(e + (r[a + 1][t] - e) * o)).map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function s(e, t, n, r = 1, i = 12) {
	let a = Math.max(2, Math.round(i)), s = [
		"interpolate",
		["linear"],
		["elevation"]
	];
	for (let i = 0; i <= a; i++) {
		let c = i / a;
		s.push(Math.round((e + (t - e) * c) * 10) / 10, o(n, c ** (1 / Math.max(.1, r))));
	}
	return s;
}
function c(e, t) {
	let n = t ? e : 315, r = (e) => Math.round((e % 360 + 360) % 360);
	return {
		direction: [
			r(n - 45),
			r(n),
			r(n + 45),
			r(n + 90)
		],
		altitude: [
			30,
			45,
			30,
			20
		]
	};
}
function l(e) {
	return e ? {
		highlight: [
			"#ffe2b8",
			"#fff4dc",
			"#d9e6ff",
			"#c9d2ff"
		],
		shadow: [
			"#3d2c55",
			"#2c2338",
			"#24344f",
			"#2a2f4a"
		]
	} : {
		highlight: [
			"#b8c0d8",
			"#c4cbe0",
			"#b8c0d8",
			"#aab3cc"
		],
		shadow: [
			"#10131c",
			"#0d1018",
			"#10131c",
			"#121520"
		]
	};
}
var u = {
	enabled: !1,
	scale: .25,
	log: !1,
	radius: .4,
	ramp: "",
	tipFade: !0,
	opacity: .9
};
function d(e) {
	let t = new DataView(e), n = [];
	for (let r = 0; r + 8 <= e.byteLength; r += 8) n.push({
		lng: t.getInt16(r, !0) / 180,
		lat: t.getInt16(r + 2, !0) / 360,
		people: t.getUint32(r + 4, !0)
	});
	return n;
}
function f(e, t) {
	return e <= 0 ? 0 : t.log ? Math.max(0, Math.log10(e / 1e3)) * t.scale * 1e5 : e * t.scale;
}
function p(e, t, n) {
	return {
		type: "FeatureCollection",
		features: e.map((e) => {
			let r = t / 2 / 111.32, i = t / 2 / (111.32 * Math.cos(e.lat * Math.PI / 180));
			return {
				type: "Feature",
				properties: {
					people: e.people,
					h: Math.round(f(e.people, n))
				},
				geometry: {
					type: "Polygon",
					coordinates: [[
						[e.lng - i, e.lat - r],
						[e.lng + i, e.lat - r],
						[e.lng + i, e.lat + r],
						[e.lng - i, e.lat + r],
						[e.lng - i, e.lat - r]
					]]
				}
			};
		})
	};
}
export { l as a, c, r as i, a as l, d as n, i as o, p as r, s, u as t };
