function e(e, t, n, r) {
	let i = e.filter((e) => Number.isFinite(e.start));
	if (!i.length || !(t.seconds > 0)) return null;
	let a = Math.min(...i.map((e) => e.start)), o = Math.max(...i.map((e) => e.start + e.length));
	if (n < a || n > o) return null;
	let s = i.filter((e) => e.start <= n).sort((e, t) => t.start - e.start)[0];
	if (!s || !(s.length > 0)) return null;
	let c = e.filter((e) => e.epoch < s.epoch).map((e) => e.epoch), l = c.length ? Math.max(...c) : t.from > 0 ? t.from : s.epoch, u = s.epoch - l;
	if (!(u > 0)) return null;
	let d = Math.max(1, Math.round(u / s.length));
	return r === "ro" ? `1 s ≈ ${d} ${d === 1 ? "an" : "ani"}` : `1 s ≈ ${d} ${d === 1 ? "year" : "years"}`;
}
function t(e, t, n) {
	if (!(e > 0) || !(t > 0)) return null;
	let r = Math.round(e * 100 / t / 10) * 10;
	return n === "ro" ? `100 m ≈ ${r} locuri / km²` : `100 m ≈ ${r} places / km²`;
}
function n(e, t) {
	if (!e || Math.abs(e - 1) < .05) return null;
	let n = e.toFixed(1);
	return t === "ro" ? `relief ×${n.replace(".", ",")}` : `relief ×${n}`;
}
var r = {
	7: 5.161293,
	8: .737327,
	9: .105332
}, i = [25, 75], a = [
	"#D55E00",
	"#F0E442",
	"#0072B2"
], o = 4e4;
function s(e) {
	return e == null || !Number.isFinite(e) ? null : e < i[0] ? 0 : e < i[1] ? 1 : 2;
}
var c = {
	en: [
		"mostly not served",
		"mixed",
		"mostly served"
	],
	ro: [
		"în mare parte neservite",
		"mixte",
		"în mare parte servite"
	]
};
function l(e, t) {
	return e.filter((e) => e.res === t && e.pop > 0);
}
function u(e, t) {
	let n = [
		0,
		1,
		2
	].map((e) => ({
		cls: e,
		cells: 0,
		residents: 0
	}));
	for (let r of l(e, t)) {
		let e = r.cls ?? s(r.walk_pct);
		e != null && (n[e].cells += 1, n[e].residents += r.pop);
	}
	return n;
}
function d(e, t, n, s = (e) => e.toLocaleString(n === "ro" ? "ro-RO" : "en-US")) {
	let l = u(e ?? [], t), d = [
		`< ${i[0]} %`,
		`${i[0]}-${i[1]} %`,
		`>= ${i[1]} %`
	], f = l.map((t) => ({
		label: n === "ro" ? `${c.ro[t.cls]} (${d[t.cls]} dintre locuitori la cel mult 10 minute pe jos de un parc)${e ? `: ${s(t.cells)} celule` : ""}` : `${c.en[t.cls]} (${d[t.cls]} of residents within 10 minutes' walk of a park)${e ? `: ${s(t.cells)} cells` : ""}`,
		color: a[t.cls]
	})), p = r[t], m = n === "ro" ? `celula de ~${p.toFixed(2).replace(".", ",")} km2; înălțimea = locuitori pe km2 (${s(o)} = 600 m, aceeași scară la toate mărimile)` : `cell of ~${p.toFixed(2)} km2; height = residents per km2 (${s(o)} = 600 m, the same scale at every size)`;
	return [...f, {
		label: m,
		color: "#8a8f98"
	}];
}
function f(e) {
	return e == null || !Number.isFinite(e) || e < 0 ? null : Math.min(e, o) / o * 600;
}
function p(e) {
	let t = e?.sizes;
	if (!t) return null;
	let n = [];
	for (let e of [
		"9",
		"8",
		"7"
	]) {
		let r = t[e], i = (e) => e && [
			e.cells,
			e.walk_pct,
			e.mislabelled_pct,
			e.peak_density_km2
		].every((e) => typeof e == "number" && Number.isFinite(e)), a = r?.sixteen_origins;
		if (!r || typeof r.area_km2 != "number" || !i(r.origin_a) || !i(r.origin_b_vertex_shift) || !a?.mislabelled_pct || !a?.peak_density_km2) return null;
		n.push({
			areaKm2: r.area_km2,
			a: r.origin_a,
			b: r.origin_b_vertex_shift,
			mislabelled: a.mislabelled_pct,
			peak: a.peak_density_km2
		});
	}
	return n;
}
var m = (e, t, n = 1) => e.toFixed(n).replace(".", t === "ro" ? "," : ".");
function h(e, t) {
	if (!e || e.length < 2) return null;
	let n = e[0], r = e[e.length - 1], i = r.a.walk_pct, a = Math.max(...e.map((e) => e.mislabelled.max - e.mislabelled.min)), o = Math.min(...e.map((e) => e.mislabelled.min)), s = Math.max(...e.map((e) => e.mislabelled.max)), c = r.a.mislabelled_pct - n.a.mislabelled_pct > a, l = Math.max(...e.map((e) => e.peak.max / e.peak.min));
	return t === "ro" ? `${m(i, t)} % dintre locuitori sunt la 10 minute pe jos de un parc, indiferent de mărimea celulei. Ce se schimbă este descrierea: pe celule de ${m(n.areaKm2, t, 2)} km2, ${m(n.a.mislabelled_pct, t)} % dintre locuitori sunt descriși greșit de celula lor; pe celule de ${m(r.areaKm2, t, 1)} km2, ${m(r.a.mislabelled_pct, t)} %. Mutarea grilei schimbă această cifră cu cel mult ${m(a, t)} puncte procentuale (între ${m(o, t)} % și ${m(s, t)} %), ${c ? "deci diferența dintre mărimi e mai mare decât zgomotul așezării grilei" : "deci diferența dintre mărimi nu depășește zgomotul așezării grilei"}. Densitatea maximă se schimbă până la ${m(l, t)} ori numai din deplasarea grilei.` : `${m(i, t)}% of residents are within 10 minutes' walk of a park, whatever the cell size. What changes is the description: on cells of ${m(n.areaKm2, t, 2)} km2, ${m(n.a.mislabelled_pct, t)}% of residents are described wrongly by their cell; on cells of ${m(r.areaKm2, t, 1)} km2, ${m(r.a.mislabelled_pct, t)}%. Shifting the grid moves that figure by at most ${m(a, t)} percentage points (between ${m(o, t)}% and ${m(s, t)}%), so ${c ? "the difference between sizes is larger than the noise of where the grid starts" : "the difference between sizes does not exceed the noise of where the grid starts"}. The peak density alone moves by up to ${m(l, t)} times when the grid is shifted.`;
}
var g = "zi20-tabla", _ = {
	enabled: !1,
	resolution: 9,
	from: 0,
	heightMode: "terrain",
	exaggeration: 3,
	residentsMatch: !1,
	residentsGain: 1,
	sideColor: "#b6ac9e",
	pieces: !0,
	clouds: !1,
	transition: 2.5,
	transitionAt: 1.5,
	rise: 0,
	riseAt: 0,
	cellRise: .6,
	apron: 5e3,
	apronRes: 8,
	plinth: 30,
	gap: .04,
	quality: "auto",
	opacity: 1,
	top: "class",
	textures: !0,
	texMeters: 160,
	water: !1,
	forest: !1,
	stones: !1,
	light: "neutral",
	snow: !1,
	fadeTo: "none",
	tray: !1,
	cloudCount: 0,
	labels: "none",
	classPalette: "day",
	colorBy: "access",
	twin: !1,
	fadeAt: 1,
	fade: 3,
	wave: 0
};
function v(e) {
	let t = e?.hexBoard ?? {}, n = {
		..._,
		...t
	}, r = (e, t) => e === 9 || e === 8 || e === 7 ? e : t, i = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) ? Math.min(r, Math.max(n, e)) : t;
	return {
		...n,
		enabled: n.enabled === !0,
		resolution: r(Number(n.resolution), _.resolution),
		from: r(Number(n.from), 0),
		heightMode: n.heightMode === "residents" ? "residents" : "terrain",
		exaggeration: i(n.exaggeration, _.exaggeration, .5, 10),
		residentsGain: i(n.residentsGain, _.residentsGain, .5, 10),
		residentsMatch: n.residentsMatch === !0,
		sideColor: /^#[0-9a-f]{6}$/i.test(String(n.sideColor)) ? String(n.sideColor) : _.sideColor,
		pieces: n.pieces !== !1,
		clouds: n.clouds === !0,
		transition: i(n.transition, _.transition, 0, 20),
		transitionAt: i(n.transitionAt, _.transitionAt, 0, 120),
		rise: i(n.rise, 0, 0, 30),
		riseAt: i(n.riseAt, 0, 0, 120),
		cellRise: i(n.cellRise, _.cellRise, .05, 5),
		apron: i(n.apron, _.apron, 0, 2e4),
		plinth: i(n.plinth, _.plinth, 0, 500),
		gap: i(n.gap, _.gap, 0, .3),
		quality: [
			"auto",
			"full",
			"balanced",
			"light",
			"minimal"
		].includes(n.quality) ? n.quality : "auto",
		opacity: i(n.opacity, 1, .2, 1),
		apronRes: Number(n.apronRes) === 9 ? 9 : 8,
		top: n.top === "gray" || n.top === "bands" ? n.top : "class",
		textures: n.textures !== !1,
		texMeters: i(n.texMeters, _.texMeters, 20, 2e3),
		water: n.water === !0,
		forest: n.forest === !0,
		stones: n.stones === !0,
		snow: n.snow === !0,
		light: n.light === "lowpoly" ? "lowpoly" : "neutral",
		classPalette: n.classPalette === "violet" ? "violet" : "day",
		colorBy: n.colorBy === "density" ? "density" : "access",
		twin: n.twin === !0,
		labels: n.labels === "full" || n.labels === "small" ? n.labels : "none",
		tray: n.tray === !0,
		cloudCount: Math.round(i(n.cloudCount, 0, 0, 12)),
		fadeTo: n.fadeTo === "class" ? "class" : "none",
		fadeAt: i(n.fadeAt, _.fadeAt, 0, 120),
		fade: i(n.fade, _.fade, 0, 30),
		wave: i(n.wave, _.wave, 0, 3)
	};
}
var y = [
	"#302319",
	"#f4ca83",
	"#76ad49",
	"#6e513c",
	"#909192",
	"#55aaff"
], b = [
	.05,
	.25,
	.7,
	.93
];
function x(e) {
	let t = e.filter(z).sort((e, t) => e - t);
	if (t.length < 20) return null;
	let n = (e) => {
		let n = e * (t.length - 1), r = Math.floor(n), i = Math.ceil(n);
		return t[r] + (t[i] - t[r]) * (n - r);
	}, r = b.map((e) => Math.round(n(e) / 5) * 5);
	for (let e = 1; e < r.length; e++) r[e] = Math.max(r[e], r[e - 1] + 5);
	return r;
}
var S = (e, t) => {
	let n = 0;
	for (; n < t.length && e >= t[n];) n += 1;
	return n;
};
function C(e, t, n) {
	if (!z(e) || !(n > t)) return "#b8b4ae";
	let r = Math.min(1, Math.max(0, (e - t) / (n - t))), i = Math.round(222 - r * 150).toString(16).padStart(2, "0");
	return `#${i}${i}${i}`;
}
var w = null;
function T(e) {
	w = e;
}
var ee = () => w, E = null;
function te(e) {
	E = e;
}
var ne = () => E, re = [
	"#e9d8f2",
	"#b28ccf",
	"#6a3d9a"
], ie = "#808080", ae = 1.5, oe = {
	tree: "#5d7f3a",
	house: "#c9a27a",
	stone: "#9a958e",
	cloud: "#ffffff",
	mast: "#4a3f33",
	bankstone: "#5f86b0"
};
function se(e) {
	return e ? new URLSearchParams(e).getAll("f").flatMap((e) => e.split(",")).some((e) => e.trim().toLowerCase() === g) : !1;
}
var D = (e) => /^[0-9a-f]{15,16}$/i.test(e) ? BigInt(`0x${e}`) : null, O = 52n, k = (e) => BigInt((15 - e) * 3);
function A(e) {
	let t = D(e);
	return t === null || (t >> 59n & 15n) != 1n ? null : Number(t >> O & 15n);
}
function ce(e, t) {
	let n = D(e), r = A(e);
	return n === null || r === null || t < 1 || t > r ? null : Number(n >> k(t) & 7n);
}
function j(e, t) {
	let n = D(e), r = A(e);
	if (n === null || r === null || !Number.isInteger(t) || t < 0 || t > r) return null;
	let i = n & ~(15n << O) | BigInt(t) << O;
	for (let e = t + 1; e <= 15; e++) i |= 7n << k(e);
	return i.toString(16).padStart(e.length, "0");
}
function M(e, t) {
	let n = D(e), r = A(e);
	if (n === null || r === null || r >= 15 || !Number.isInteger(t) || t < 0 || t > 6) return null;
	let i = r + 1;
	return ((n & ~(15n << O) | BigInt(i) << O) & ~(7n << k(i)) | BigInt(t) << k(i)).toString(16).padStart(e.length, "0");
}
function N(e) {
	let t = Infinity;
	for (let n = 0; n < e.length; n++) for (let r = n + 1; r < e.length; r++) {
		let i = Math.hypot(e[n].x - e[r].x, e[n].y - e[r].y);
		i > 1e-6 && i < t && (t = i);
	}
	if (!Number.isFinite(t)) return null;
	let n = 0, r = 0, i = 0, a = 0;
	for (let o = 0; o < e.length; o++) for (let s = o + 1; s < e.length; s++) {
		let c = e[s].x - e[o].x, l = e[s].y - e[o].y, u = Math.hypot(c, l);
		if (u <= 1e-6 || u > 1.25 * t) continue;
		let d = 6 * Math.atan2(l, c);
		n += u, r += 1, i += Math.cos(d), a += Math.sin(d);
	}
	return r ? {
		d: n / r,
		angle: Math.atan2(a, i) / 6
	} : null;
}
var P = Math.asin(Math.sqrt(3) / (2 * Math.sqrt(7))), F = (e) => ({
	radius: e.d / Math.sqrt(3),
	rot: e.angle + Math.PI / 6
});
function I(e, t) {
	let n = Math.PI / 3;
	return t - Math.round((t - e) / n) * n;
}
function L(e, t, n, r) {
	let i = Math.cos(-r), a = Math.sin(-r), o = Math.abs(e * i - t * a), s = Math.abs(e * a + t * i), c = Math.sqrt(3) / 2 * n;
	return s <= c + 1e-9 && Math.sqrt(3) * o + s <= 2 * c + 1e-9;
}
function R(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of e) {
		let e = j(r, t), a = ce(r, t + 1);
		if (!e || a === null || a > 6) continue;
		let o = n.get(e);
		o || n.set(e, o = []), o.push({
			d: a,
			p: i
		});
	}
	let r = Array.from({ length: 7 }, () => ({
		x: 0,
		y: 0,
		n: 0
	}));
	for (let e of n.values()) {
		let t = e.find((e) => e.d === 0);
		if (t) for (let n of e) r[n.d].x += n.p.x - t.p.x, r[n.d].y += n.p.y - t.p.y, r[n.d].n += 1;
	}
	let i = r.map((e, t) => t === 0 ? {
		x: 0,
		y: 0
	} : e.n ? {
		x: e.x / e.n,
		y: e.y / e.n
	} : null);
	for (let e = 1; e <= 6; e++) !i[e] && i[7 - e] && (i[e] = {
		x: -i[7 - e].x,
		y: -i[7 - e].y
	});
	let a = /* @__PURE__ */ new Map();
	for (let [e, t] of n) {
		let n = 0, r = 0, o = 0;
		for (let e of t) {
			let t = i[e.d];
			t && (n += e.p.x - t.x, r += e.p.y - t.y, o += 1);
		}
		o ? a.set(e, {
			x: n / o,
			y: r / o,
			n: t.length,
			approx: !1
		}) : a.set(e, {
			x: t.reduce((e, t) => e + t.p.x, 0) / t.length,
			y: t.reduce((e, t) => e + t.p.y, 0) / t.length,
			n: t.length,
			approx: !0
		});
	}
	return {
		centres: a,
		offsets: i
	};
}
var z = (e) => typeof e == "number" && Number.isFinite(e);
function B(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = 0;
	for (let n of e) {
		let e = j(n.id, t);
		if (!e) {
			i += 1;
			continue;
		}
		let a = r.get(e);
		if (a || r.set(e, a = {
			pop: 0,
			served: 0,
			e: 0,
			en: 0,
			g: 0,
			gn: 0,
			t: 0,
			tn: 0,
			atoms: 0,
			parts: 0
		}), a.parts += 1, z(n.elev) && (a.e += n.elev, a.en += 1), n.filler) continue;
		a.atoms += 1;
		let o = z(n.pop) && n.pop > 0 ? n.pop : 0;
		o > 0 && z(n.sharePct) ? (a.pop += o, a.served += o * Math.min(100, Math.max(0, n.sharePct)) / 100) : o > 0 && (a.pop += o), z(n.green) && (a.g += n.green, a.gn += 1), z(n.trees) && (a.t += n.trees, a.tn += 1);
	}
	let a = /* @__PURE__ */ new Set();
	for (let n of e) if (!n.filler && z(n.pop) && n.pop > 0 && !z(n.sharePct)) {
		let e = j(n.id, t);
		e && a.add(e);
	}
	let o = [];
	for (let [e, c] of r) {
		let r = n(e);
		if (!r || !z(r.x) || !z(r.y)) {
			i += c.parts;
			continue;
		}
		let l = c.pop > 0 && !a.has(e) ? 100 * c.served / c.pop : null;
		o.push({
			id: e,
			res: t,
			x: r.x,
			y: r.y,
			atoms: c.atoms,
			parts: c.parts,
			pop: c.pop,
			sharePct: l,
			cls: s(l),
			elev: c.en ? c.e / c.en : null,
			green: c.gn ? c.g / c.gn : null,
			trees: c.tn ? c.t : null,
			filler: c.atoms === 0
		});
	}
	return {
		cells: o.sort((e, t) => e.id.localeCompare(t.id)),
		dropped: i
	};
}
function le(e, t, n) {
	let r = e.filter((e) => A(e.id) === 9 && z(e.x) && z(e.y)), i = e.length - r.length;
	if (r.length < 2) return null;
	let a = N(r);
	if (!a) return null;
	let o = new Map(r.map((e) => [e.id, {
		x: e.x,
		y: e.y
	}])), s = R(o, 8), c = {
		...F(a),
		d: a.d
	}, l = [...r];
	for (let [e, n] of s.centres) if (!n.approx) for (let r = 0; r <= 6; r++) {
		let i = M(e, r), a = s.offsets[r];
		if (!i || !a || o.has(i)) continue;
		let u = n.x + a.x, d = n.y + a.y;
		l.push({
			id: i,
			x: u,
			y: d,
			pop: 0,
			sharePct: null,
			elev: t ? t(u, d, c.radius, c.rot) : null,
			filler: !0
		}), o.set(i, {
			x: u,
			y: d
		});
	}
	let u = new Map([...s.centres].map(([e, t]) => [e, {
		x: t.x,
		y: t.y
	}])), d = R(u, 7), f = N([...u.values()]) ?? {
		d: a.d * Math.sqrt(7),
		angle: a.angle + P
	}, p = N([...d.centres.values()]) ?? {
		d: f.d * Math.sqrt(7),
		angle: f.angle - P
	}, m = {
		...F(f),
		d: f.d
	}, h = {
		...F(p),
		d: p.d
	};
	m.rot = I(c.rot, m.rot), h.rot = I(m.rot, h.rot);
	let g = /* @__PURE__ */ new Set();
	if (n) {
		for (let [e, r] of d.centres) if (!r.approx) for (let i = 0; i <= 6; i++) {
			let a = M(e, i), u = d.offsets[i];
			if (!a || !u || s.centres.has(a)) continue;
			let f = r.x + u.x, p = r.y + u.y, m = 0;
			for (let e = 0; e <= 6; e++) {
				let r = M(a, e), i = s.offsets[e];
				if (!r || !i || o.has(r)) continue;
				let u = f + i.x, d = p + i.y;
				n(u, d) && (l.push({
					id: r,
					x: u,
					y: d,
					pop: 0,
					sharePct: null,
					elev: t ? t(u, d, c.radius, c.rot) : null,
					filler: !0
				}), o.set(r, {
					x: u,
					y: d
				}), g.add(r), m += 1);
			}
			m && s.centres.set(a, {
				x: f,
				y: p,
				n: 0,
				approx: !1
			});
		}
	}
	let _ = B(l, 9, (e) => o.get(e) ?? null), v = B(l, 8, (e) => s.centres.get(e) ?? null), y = B(l, 7, (e) => d.centres.get(e) ?? null);
	i += _.dropped;
	let b = [...s.centres.values(), ...d.centres.values()].filter((e) => e.approx).length;
	return {
		atoms: l.sort((e, t) => e.id.localeCompare(t.id)),
		cells: {
			9: _.cells,
			8: v.cells,
			7: y.cells
		},
		hex: {
			9: c,
			8: m,
			7: h
		},
		dropped: i,
		approx: b,
		holes: g
	};
}
function V(e, t, n, r) {
	let i = [{
		x: e,
		y: t
	}];
	for (let a = 0; a < 6; a++) {
		let o = r + Math.PI / 6 + a * Math.PI / 3;
		i.push({
			x: e + .6 * n * Math.cos(o),
			y: t + .6 * n * Math.sin(o)
		});
	}
	return i;
}
function ue(e, t, n, r, i) {
	let a = 0, o = 0;
	for (let s of V(t, n, r, i)) {
		let t = e(s.x, s.y);
		z(t) && (a += t, o += 1);
	}
	return o >= 4 ? a / o : null;
}
var H = {
	full: {
		level: 0,
		apron: 900,
		pieces: 4e3,
		clouds: 8
	},
	balanced: {
		level: 1,
		apron: 450,
		pieces: 1500,
		clouds: 5
	},
	light: {
		level: 2,
		apron: 150,
		pieces: 400,
		clouds: 0
	},
	minimal: {
		level: 3,
		apron: 0,
		pieces: 0,
		clouds: 0
	}
};
function de(e, t = 0) {
	if (e !== "auto") return H[e];
	let n = Math.min(3, Math.max(0, Math.round(t)));
	return Object.values(H).find((e) => e.level === n);
}
function fe(e, t, n, r, i = 8) {
	let a = e.cells[i];
	if (!a.length || !(n > 0) || !(t > 0)) return [];
	let { d: o, radius: s, rot: c } = e.hex[i], l = c - Math.PI / 6, u = {
		x: o * Math.cos(l),
		y: o * Math.sin(l)
	}, d = {
		x: o * Math.cos(l + Math.PI / 3),
		y: o * Math.sin(l + Math.PI / 3)
	}, f = Infinity, p = -Infinity, m = Infinity, h = -Infinity, g = 0, _ = 0;
	for (let e of a) f = Math.min(f, e.x), p = Math.max(p, e.x), m = Math.min(m, e.y), h = Math.max(h, e.y), g += e.x, _ += e.y;
	g /= a.length, _ /= a.length, f -= t, p += t, m -= t, h += t;
	let v = a[0], y = Math.ceil(Math.hypot(p - f, h - m) / o * 1.2) + 2, b = /* @__PURE__ */ new Map(), x = (e, t) => `${Math.floor(e / o)}|${Math.floor(t / o)}`;
	for (let e of a) {
		let t = x(e.x, e.y);
		(b.get(t) ?? b.set(t, []).get(t)).push(e);
	}
	let S = (e, t) => {
		let n = Math.floor(e / o), r = Math.floor(t / o);
		for (let i = -1; i <= 1; i++) for (let a = -1; a <= 1; a++) for (let s of b.get(`${n + i}|${r + a}`) ?? []) if (Math.hypot(s.x - e, s.y - t) < .5 * o) return !0;
		return !1;
	}, C = [];
	for (let e = -y; e <= y; e++) for (let t = -y; t <= y; t++) {
		let n = v.x + e * u.x + t * d.x, r = v.y + e * u.y + t * d.y;
		n < f || n > p || r < m || r > h || S(n, r) || C.push({
			x: n,
			y: r,
			elev: null,
			under: [],
			far: Math.hypot(n - g, r - _)
		});
	}
	C.sort((e, t) => e.far - t.far || e.x - t.x || e.y - t.y);
	let w = e.hex[7], T = e.hex[8];
	return C.slice(0, Math.floor(n)).map(({ far: t, ...n }) => ({
		...n,
		elev: r ? r(n.x, n.y, s, c) : null,
		under: [...i === 9 && e.cells[8].some((e) => L(n.x - e.x, n.y - e.y, T.radius, T.rot)) ? [8] : [], ...e.cells[7].some((e) => L(n.x - e.x, n.y - e.y, w.radius, w.rot)) ? [7] : []]
	}));
}
function U(e, t = []) {
	let n = Infinity;
	for (let t of e.atoms) z(t.elev) && (n = Math.min(n, t.elev));
	for (let e of t) z(e.elev) && (n = Math.min(n, e.elev));
	return Number.isFinite(n) ? n : null;
}
function W(e, t, n) {
	if (t.heightMode === "residents") {
		let n = e.res && !e.filler && z(e.pop) && e.pop > 0 ? z(e.density) ? e.density : e.pop / r[e.res] : null;
		return t.plinth + (f(n) ?? 0) * (t.residentsGain ?? 1);
	}
	return !z(e.elev) || n === null ? t.plinth : t.plinth + Math.max(0, e.elev - n) * t.exaggeration;
}
function pe(e, t) {
	return e.enabled && e.heightMode === "terrain" ? n(e.exaggeration, t) : null;
}
var G = "#55504a", K = {
	tree: "#4a4032",
	house: "#2e2820",
	cloud: "#ffffff"
}, me = [.76, 1], he = .8;
function ge(e, t) {
	return e.filler ? {
		color: t,
		hatch: !1
	} : e.cls === null ? {
		color: t,
		hatch: !0
	} : {
		color: a[e.cls],
		hatch: !1
	};
}
var q = (e) => Math.min(1, Math.max(0, e));
function _e(e, t, n = !1) {
	let r = e.resolution, i = e.from && e.from !== e.resolution ? e.from : e.resolution, a = i === r ? 1 : e.transition > 0 ? q((t - e.transitionAt) / e.transition) : +(t >= e.transitionAt), o = n ? a : a * a * a * (a * (6 * a - 15) + 10), s = e.rise > 0 && !n ? t - e.riseAt : 1e6, c = e.fadeTo === "none" ? 0 : n ? +(t >= e.fadeAt) : e.fade > 0 ? q((t - e.fadeAt) / e.fade) : +(t >= e.fadeAt);
	return {
		riseT: s,
		from: i,
		to: r,
		k: o,
		crossfade: n && i !== r,
		u: n ? 0 : t,
		fade: c * c * (3 - 2 * c),
		still: n
	};
}
var ve = (e) => Math.max(e.rise > 0 ? e.riseAt + e.rise : 0, e.from && e.from !== e.resolution ? e.transitionAt + e.transition : 0, e.fadeTo === "none" ? 0 : e.fadeAt + e.fade, e.snow ? 3600 : 0);
function J(e, t) {
	if (!e.length || !(t.rise > 0)) return e.map(() => 0);
	let n = e.reduce((e, t) => e + t.x, 0) / e.length, r = e.reduce((e, t) => e + t.y, 0) / e.length, i = e.map((e, t) => ({
		i: t,
		far: Math.hypot(e.x - n, e.y - r)
	})).sort((e, t) => e.far - t.far || e.i - t.i), a = Math.max(0, t.rise - t.cellRise), o = Array(e.length).fill(0);
	return i.forEach((t, n) => {
		o[t.i] = e.length > 1 ? n / (e.length - 1) * a : 0;
	}), o;
}
function Y(e) {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	return t >>> 0;
}
function X(e) {
	let t = e >>> 0;
	return () => {
		t = t + 1831565813 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
var Z = {
	greenShare: .3,
	treesPerAtom: 20,
	perCell: 4,
	footprint: .16,
	houseFull: 4e4
};
function ye(e, t, n) {
	if (!(n > 0)) return [];
	let i = [];
	for (let n of e) {
		if (n.filler) continue;
		let e = X(Y(n.id)), a = n.atoms > 0 && z(n.trees) ? n.trees / n.atoms : 0, o = z(n.green) && n.green >= Z.greenShare || a >= Z.treesPerAtom ? Math.min(3, 1 + Math.floor(Math.max(z(n.green) ? n.green : 0, Math.min(1, a / (3 * Z.treesPerAtom))) * 3)) : 0, s = n.pop > 0 ? n.pop / r[n.res] : 0, c = n.pop > 0 ? Math.min(3, 1 + Math.floor(3 * s / Z.houseFull)) : 0, l = [...Array(o).fill("tree"), ...Array(c).fill("house")], u = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		].map((t) => ({
			s: t,
			k: e()
		})).sort((e, t) => e.k - t.k).map((e) => e.s), d = Y(`${n.id}|rank`);
		l.sort((e, t) => e === t ? 0 : e === "house" ? -1 : 1).slice(0, Z.perCell).forEach((r, a) => {
			let o = u[a], c = t.rot + Math.PI / 6 + (o - 1) * Math.PI / 3, l = o === 0 ? 0 : .5 * t.radius, f = .75 + .25 * e(), p = Z.footprint * t.radius * f;
			i.push({
				kind: r,
				cell: n.id,
				res: n.res,
				x: n.x + l * Math.cos(c),
				y: n.y + l * Math.sin(c),
				r: p,
				h: r === "tree" ? p * 3.2 : p * (1.1 + .9 * Math.min(1, s / Z.houseFull)),
				turn: e() * Math.PI * 2,
				rank: d
			});
		});
	}
	if (i.length <= n) return i.map(({ rank: e, ...t }) => t);
	let a = [...new Set(i.map((e) => e.cell))].sort((e, t) => Y(`${e}|rank`) - Y(`${t}|rank`) || e.localeCompare(t)), o = /* @__PURE__ */ new Set(), s = 0;
	for (let e of a) {
		let t = i.filter((t) => t.cell === e).length;
		if (s + t > n) break;
		o.add(e), s += t;
	}
	return i.filter((e) => o.has(e.cell)).map(({ rank: e, ...t }) => t);
}
function be(e, t, n) {
	if (!(n > 0)) return [];
	let r = [];
	for (let n of e) {
		if (n.water) continue;
		let e = X(Y(`${n.id}|style`)), i = [];
		if (t.pieces && n.pop > 0) {
			let e = n.pop / n.areaKm2;
			i.push(...Array(Math.min(3, 1 + Math.floor(3 * e / Z.houseFull))).fill("house"));
		}
		if (t.forest && z(n.wood) && n.wood >= Z.greenShare && i.push(...Array(Math.min(3, 1 + Math.floor(n.wood * 3))).fill("tree")), t.stones && n.band === 4 && i.push(...Array(1 + Math.floor(e() * 2)).fill("stone")), !i.length) continue;
		let a = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		].map((t) => ({
			s: t,
			k: e()
		})).sort((e, t) => e.k - t.k).map((e) => e.s), o = Y(`${n.id}|rank`);
		i.slice(0, Z.perCell).forEach((t, i) => {
			let s = a[i], c = n.rot + Math.PI / 6 + (s - 1) * Math.PI / 3, l = s === 0 ? 0 : .5 * n.radius, u = .75 + .25 * e(), d = Z.footprint * n.radius * u * (t === "stone" ? .7 : 1);
			r.push({
				kind: t,
				cell: n.id,
				res: n.res,
				x: n.x + l * Math.cos(c),
				y: n.y + l * Math.sin(c),
				r: d,
				h: t === "tree" ? d * 3.2 : t === "stone" ? d * .8 : d * 1.4,
				turn: e() * Math.PI * 2,
				rank: o
			});
		});
	}
	return r.length <= n ? r.map(({ rank: e, ...t }) => t) : r.sort((e, t) => e.rank - t.rank).slice(0, Math.floor(n)).map(({ rank: e, ...t }) => t);
}
function xe(e, t, n) {
	let r = X(Y(`${e}|clouds`));
	return Array.from({ length: Math.max(0, Math.floor(t)) }, () => ({
		x: n.x0 + r() * (n.x1 - n.x0),
		y: n.y0 + r() * (n.y1 - n.y0),
		z: n.top * (1.6 + .8 * r()),
		r: 260 + 240 * r(),
		turn: r() * Math.PI * 2
	}));
}
function Se(e, t, n, r, i) {
	let a = U(e, t), o = (t) => {
		let r = /* @__PURE__ */ new Map(), i = e.hex[t];
		for (let o of e.cells[t]) r.set(o.id, {
			x: o.x,
			y: o.y,
			radius: i.radius,
			rot: i.rot,
			height: W(o, n, a),
			...ge(o, n.sideColor),
			hidden: !1
		});
		return r;
	}, s = o(r), c = r === i ? s : o(i), l = e.cells[r], u = J(l, n), d = new Map(l.map((e, t) => [e.id, u[t]])), f = [];
	for (let t of e.atoms) {
		let e = j(t.id, r), n = j(t.id, i), a = e ? s.get(e) : void 0, o = n ? c.get(n) : void 0;
		a && o && f.push({
			id: t.id,
			from: a,
			to: {
				...o,
				rot: I(a.rot, o.rot)
			},
			delay: d.get(e) ?? 0,
			kind: "city"
		});
	}
	let p = e.hex[n.apronRes], m = Math.max(0, n.rise - n.cellRise);
	return t.forEach((e, t) => {
		let o = {
			x: e.x,
			y: e.y,
			radius: p.radius,
			rot: p.rot,
			height: W({
				elev: e.elev,
				filler: !0
			}, {
				...n,
				heightMode: n.heightMode
			}, a),
			color: n.sideColor,
			hatch: !1,
			hidden: !1
		};
		f.push({
			id: `apron-${t}`,
			from: {
				...o,
				hidden: e.under.includes(r)
			},
			to: {
				...o,
				hidden: e.under.includes(i)
			},
			delay: n.rise > 0 ? m : 0,
			kind: "terrain"
		});
	}), f;
}
function Ce(e, t, n, r, i) {
	let a = U(e, t);
	return e.cells[r].filter((e) => !e.filler).map((e) => ({
		id: e.id,
		res: r,
		pop: Math.round(e.pop),
		share_pct: e.sharePct === null ? null : Math.round(e.sharePct * 10) / 10,
		class: e.cls === null ? null : c[i][e.cls],
		elev_m: e.elev === null ? null : Math.round(e.elev),
		height_m: Math.round(W(e, n, a)),
		parts: e.atoms
	})).sort((e, t) => t.pop - e.pop || e.id.localeCompare(t.id));
}
var Q = null;
function we(e) {
	Q = e;
}
var Te = () => Q;
function Ee(e) {
	let t = [
		"< 25%",
		"25-75%",
		">= 75%"
	], n = [
		"< 25 %",
		"25-75 %",
		">= 75 %"
	], r = [
		2,
		1,
		0
	].map((e) => ({
		label: {
			en: `Top face: ${c.en[e]} (${t[e]} of the cell's residents within 10 minutes' walk of a park), estimated`,
			ro: `Fața de sus: ${[
				"în mare parte neservite",
				"mixte",
				"în mare parte servite"
			][e]} (${n[e]} dintre locuitorii celulei la cel mult 10 minute pe jos de un parc), estimat`
		},
		color: a[e],
		shape: "hex"
	}));
	r.push({
		label: {
			en: "Hatched: no residents in the cell, so no share",
			ro: "Hașurat: niciun locuitor în celulă, deci niciun procent"
		},
		color: G,
		shape: "hex-hatch"
	});
	let i = e.exaggeration.toFixed(1);
	return r.push(e.heightMode === "terrain" ? {
		label: {
			en: `Height: the terrain's mean in the cell, x${i} (measured terrain, drawn taller); plain hexagons are terrain only`,
			ro: `Înălțimea: media terenului în celulă, x${i.replace(".", ",")} (teren măsurat, desenat mai înalt); hexagoanele simple sunt doar teren`
		},
		color: e.sideColor,
		shape: "side"
	} : {
		label: {
			en: "Height: residents per km2, estimated (the same scale at every cell size)",
			ro: "Înălțimea: locuitori pe km2, estimat (aceeași scară la orice mărime de celulă)"
		},
		color: e.sideColor,
		shape: "side"
	}), e.pieces && (r.push({
		label: {
			en: "Tree, drawn: a symbol on cells with a mapped park or many mapped trees (OpenStreetMap), not a tree count",
			ro: "Copac, desenat: un simbol pe celulele cu parc cartat sau cu mulți copaci cartați (OpenStreetMap), nu un număr de copaci"
		},
		color: K.tree,
		shape: "tree"
	}), r.push({
		label: {
			en: "House, drawn: a symbol on cells with residents, one to three by residents per km2 (estimated), not a building",
			ro: "Casă, desenată: un simbol pe celulele cu locuitori, una până la trei după locuitori pe km2 (estimat), nu o clădire"
		},
		color: K.house,
		shape: "house"
	})), r;
}
function De(e, t, n) {
	let r = t.exaggeration.toFixed(1), i = t.heightMode === "terrain" ? n === "ro" ? `Înălțimea prismelor este terenul, exagerat de ${r.replace(".", ",")} ori` : `The prisms' height is the terrain, exaggerated ${r} times` : n === "ro" ? "Înălțimea prismelor este numărul estimat de locuitori pe km2" : "The prisms' height is the estimated residents per km2", a = t.pieces ? n === "ro" ? "; copacii și casele sunt simboluri desenate, nu obiecte cartate" : "; the trees and houses are drawn symbols, not mapped objects" : "", o = n === "ro" ? ". Locuitorii sunt un model (GHS-POP), drumul pe jos la fel." : ". Residents are a model (GHS-POP), and so is the walk.";
	return {
		maup: h(e, n),
		note: `${i}${a}${o}`
	};
}
var $ = null, Oe = null;
function ke(e) {
	e !== $ && ($ = e, e !== null && Oe?.(e));
}
var Ae = () => $;
function je(e) {
	Oe = e;
}
export { f as $, C as A, X as B, Ee as C, pe as D, Ce as E, ue as F, be as G, te as H, je as I, i as J, p as K, W as L, Ae as M, se as N, Te as O, v as P, s as Q, J as R, Se as S, ye as T, we as U, T as V, ke as W, c as X, a as Y, o as Z, De as _, ae as a, ve as b, he as c, re as d, d as et, fe as f, U as g, ee as h, G as i, Y as j, de as k, me as l, S as m, g as n, n as nt, K as o, x as p, r as q, y as r, e as rt, oe as s, _ as t, t as tt, ie as u, xe as v, _e as w, le as x, ne as y, V as z };
