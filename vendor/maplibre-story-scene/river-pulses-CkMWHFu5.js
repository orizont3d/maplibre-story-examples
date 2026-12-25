var e = {
	enabled: !1,
	color: "#3f9fe0",
	pulseColor: "#d9f1ff",
	opacity: .95,
	widthMain: 2.6,
	widthRiver: 1.8,
	widthCanal: 1.4,
	widthStream: .9,
	tributariesOnly: !0,
	spacing: 6e3,
	speed: 2600,
	pulse: .8,
	fadeIn: .8,
	basin: !0,
	basinColor: "#e8f4ff",
	basinWidth: 1.4,
	basinDash: 1400,
	basinGap: 1e3,
	basinIn: 1.2,
	basinOutAt: 0,
	basinOutSeconds: 1.6
}, t = (e) => Math.min(1, Math.max(0, e)), n = (e) => {
	let n = t(e);
	return n * n * (3 - 2 * n);
}, r = (e, t, r, i, a) => e < i ? r > t ? n((e - t) / (r - t)) : 1 : a > i ? n((a - e) / (a - i)) : 0;
function i(e, t, r = !1) {
	return r || t.fadeIn <= 0 ? 1 : n(e / t.fadeIn);
}
function a(e, t, i = !1) {
	return t.basin ? i ? 1 : t.basinOutAt <= 0 ? t.basinIn > 0 ? n(e / t.basinIn) : 1 : r(e, 0, t.basinIn, t.basinOutAt, t.basinOutAt + Math.max(0, t.basinOutSeconds)) : 0;
}
function o(e, t) {
	let n = (e) => !!e.fx?.riverPulses?.enabled, r = 0, i = null;
	for (let a = 0; a < e.steps.length; a++) {
		let o = e.steps[a];
		if (i = n(o) ? i ?? r : null, t < r + o.duration || a === e.steps.length - 1) return i === null ? null : Math.max(0, t - i);
		r += o.duration;
	}
	return null;
}
var s = null;
function c(e) {
	s = e;
}
var l = () => s;
function u(e) {
	let t = {
		lines: [],
		basin: null,
		basinKm2: null,
		river: null
	}, n = (e?.features ?? []).some((e) => e.geometry?.type === "Polygon" && e.properties?.kind === "basin" && e.properties?.closure === "intake");
	for (let r of e?.features ?? []) {
		let e = r.geometry, i = r.properties ?? {};
		if (e?.type === "LineString" && (i.kind === "rau" || i.kind === "canal" || i.kind === "parau")) {
			let n = e.coordinates;
			Array.isArray(n) && n.length > 1 && t.lines.push({
				coords: n,
				kind: i.kind,
				main: i.main === 1 || i.main === !0,
				dEnd: typeof i.d_end == "number" && Number.isFinite(i.d_end) ? i.d_end : 0
			});
		} else if (e?.type === "Polygon" && i.kind === "basin" && (i.closure === "intake" || !n)) {
			let n = e.coordinates?.[0];
			Array.isArray(n) && n.length > 3 && (t.basin = n, t.basinKm2 = typeof i.km2 == "number" && Number.isFinite(i.km2) ? i.km2 : null, t.river = typeof i.river == "string" ? i.river : null);
		}
	}
	return t;
}
var d = (e, t) => e.filter((e) => e.kind !== "parau" || e.main || !t.tributariesOnly);
function f(e, t) {
	return e.kind === "parau" ? t.widthStream : e.kind === "canal" ? t.widthCanal : e.main ? t.widthMain : t.widthRiver;
}
function p(e, t, n) {
	let r = d(e.lines, t), i = t.basin && e.basin ? e.basin : null, a = 0;
	for (let e of r) a += e.coords.length - 1;
	i && (a += i.length - 1);
	let o = new Float32Array(a * 12), s = new Float32Array(a * 12), c = new Float32Array(a * 8), l = new Float32Array(a * 4), u = new Float32Array(a * 4), p = new Float32Array(a * 4), m = new Float32Array(a * 4), h = new Uint32Array(a * 6), g = 0, _ = t.spacing > 0 ? t.spacing : 1, v = Math.PI / 180, y = (e, t, n, r, i, a, d, f, _, y) => {
		let b = i - n, x = a - r, S = Math.hypot(b, x);
		if (!(S > 0)) return;
		let C = -x / S, w = b / S, T = g * 4, E = e[2] ?? 0, D = t[2] ?? 0;
		for (let h = 0; h < 4; h++) {
			let g = h >> 1, b = T + h, x = g ? t : e, S = x[0] * v, O = x[1] * v;
			o[b * 3] = g ? i : n, o[b * 3 + 1] = g ? a : r, o[b * 3 + 2] = g ? D : E, s[b * 3] = Math.sin(S) * Math.cos(O), s[b * 3 + 1] = Math.sin(O), s[b * 3 + 2] = Math.cos(S) * Math.cos(O), c[b * 2] = C, c[b * 2 + 1] = w, l[b] = h & 1 ? 1 : -1, u[b] = g ? f : d, p[b] = _, m[b] = y;
		}
		h.set([
			T,
			T + 1,
			T + 2,
			T + 2,
			T + 1,
			T + 3
		], g * 6), g++;
	};
	for (let e of r) {
		let r = e.coords.map((e) => n(e[0], e[1])), i = 0;
		for (let e = 1; e < r.length; e++) i += Math.hypot(r[e][0] - r[e - 1][0], r[e][1] - r[e - 1][1]);
		let a = e.dEnd + i, o = f(e, t);
		for (let t = 1; t < r.length; t++) {
			let n = r[t - 1], i = r[t], s = Math.hypot(i[0] - n[0], i[1] - n[1]), c = a % _;
			y(e.coords[t - 1], e.coords[t], n[0], n[1], i[0], i[1], c, c - s, o, 0), a -= s;
		}
	}
	if (i) {
		let e = 0;
		for (let r = 1; r < i.length; r++) {
			let [a, o] = n(i[r - 1][0], i[r - 1][1]), [s, c] = n(i[r][0], i[r][1]), l = Math.hypot(s - a, c - o);
			y(i[r - 1], i[r], a, o, s, c, e, e + l, t.basinWidth, 1), e += l;
		}
	}
	return g === a ? {
		position: o,
		sphere: s,
		side: c,
		across: l,
		d: u,
		width: p,
		basin: m,
		index: h,
		segments: g
	} : {
		position: o.subarray(0, g * 12),
		sphere: s.subarray(0, g * 12),
		side: c.subarray(0, g * 8),
		across: l.subarray(0, g * 4),
		d: u.subarray(0, g * 4),
		width: p.subarray(0, g * 4),
		basin: m.subarray(0, g * 4),
		index: h.subarray(0, g * 6),
		segments: g
	};
}
var m = (e, t) => 40075016.686 * Math.cos(t * Math.PI / 180) / (512 * 2 ** e);
export { u as a, i as c, m as i, c as l, a as n, l as o, p as r, o as s, e as t };
