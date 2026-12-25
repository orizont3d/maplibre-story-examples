import { _ as e, g as t, h as n, m as r } from "./ez-trees-B1N_HW6N.js";
var i = {
	tilia_cordata: {
		latin: "Tilia cordata",
		variant: "tei",
		crown: 11,
		h: 17
	},
	tilia_tomentosa: {
		latin: "Tilia tomentosa",
		variant: "tei",
		crown: 14,
		h: 22
	},
	acer_platanoides: {
		latin: "Acer platanoides",
		variant: "artar",
		crown: 13,
		h: 17
	},
	acer_campestre: {
		latin: "Acer campestre",
		variant: "artar",
		crown: 7,
		h: 10
	},
	carpinus_betulus: {
		latin: "Carpinus betulus",
		variant: "carpen",
		crown: 9,
		h: 12
	},
	quercus_robur: {
		latin: "Quercus robur",
		variant: "stejar",
		crown: 18,
		h: 24
	},
	quercus_cerris: {
		latin: "Quercus cerris",
		variant: "stejar",
		crown: 14,
		h: 22
	},
	betula_pendula: {
		latin: "Betula pendula",
		variant: "mesteacan",
		crown: 7.5,
		h: 17
	}
}, a = [
	["carpinus_betulus", 4],
	["acer_campestre", 3],
	["tilia_tomentosa", 2],
	["acer_platanoides", 1]
], o = [
	["betula_pendula", 2],
	["acer_platanoides", 2],
	["tilia_cordata", 2],
	["carpinus_betulus", 2]
], s = [
	"Cornus sanguinea",
	"Crataegus monogyna",
	"Corylus avellana",
	"Viburnum opulus",
	"Ligustrum vulgare",
	"Rosa canina"
], c = {
	screenRows: [3, 7.5],
	screenStep: [8.75, 9],
	entryGap: 15,
	promenadeIn: 5,
	promenadeWidth: 4,
	promenadeStep: 9,
	axisWidth: 4.5,
	axisStep: 10,
	loopWidth: 3,
	linkWidth: 2.25,
	lawns: [{
		u: -128,
		v: 36,
		a: 30,
		b: 22.5
	}, {
		u: 95,
		v: -15,
		a: 20,
		b: 15
	}],
	entrances: [[-88, -34], [40, -40]],
	groups: [8, 12],
	groupGap: 25,
	solitary: [4, 6],
	solitaryGap: 25,
	cover: [.3, .35],
	count: [110, 140],
	boundary: 2,
	building: 3,
	rampR: 20,
	rampSide: 5,
	scale: [.6, 1],
	shrubs: !0,
	shrubMax: 90
};
function l(e) {
	return () => {
		e |= 0, e = e + 1831565813 | 0;
		let t = Math.imul(e ^ e >>> 15, 1 | e);
		return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
var u = (e) => {
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t = Math.imul(t ^ e.charCodeAt(n), 16777619);
	return t >>> 0;
}, d = (e, t) => {
	let n = t.reduce((e, t) => e + t[1], 0), r = e() * n;
	for (let [e, n] of t) if (r -= n, r < 0) return e;
	return t[t.length - 1][0];
}, f = (e, t, n) => {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
};
function ee(e, t, n) {
	let r = n[0] - t[0], i = n[1] - t[1], a = r * r + i * i, o = a ? Math.max(0, Math.min(1, ((e[0] - t[0]) * r + (e[1] - t[1]) * i) / a)) : 0;
	return Math.hypot(e[0] - t[0] - o * r, e[1] - t[1] - o * i);
}
var te = (e, t) => {
	let n = Infinity;
	for (let r = 1; r < t.length; r++) n = Math.min(n, ee(e, t[r - 1], t[r]));
	return t.length === 1 ? Math.hypot(e[0] - t[0][0], e[1] - t[0][1]) : n;
}, p = (e) => {
	let t = 0;
	for (let n = 1; n < e.length; n++) t += Math.hypot(e[n][0] - e[n - 1][0], e[n][1] - e[n - 1][1]);
	return t;
};
function m(e, t) {
	for (let n = 1; n < e.length; n++) {
		let r = Math.hypot(e[n][0] - e[n - 1][0], e[n][1] - e[n - 1][1]);
		if (t <= r || n === e.length - 1) {
			let i = r ? Math.min(1, t / r) : 0, a = r ? [(e[n][0] - e[n - 1][0]) / r, (e[n][1] - e[n - 1][1]) / r] : [1, 0];
			return {
				p: [e[n - 1][0] + a[0] * i * r, e[n - 1][1] + a[1] * i * r],
				d: a
			};
		}
		t -= r;
	}
	return {
		p: e[0],
		d: [1, 0]
	};
}
function ne(e) {
	let t = [];
	for (let n = 0; n < e.length - 1; n++) {
		let r = e[Math.max(0, n - 1)], i = e[n], a = e[n + 1], o = e[Math.min(e.length - 1, n + 2)], s = Math.max(2, Math.ceil(Math.hypot(a[0] - i[0], a[1] - i[1])));
		for (let e = 0; e < s; e++) {
			let n = e / s, c = n * n, l = c * n;
			t.push([0, 1].map((e) => .5 * (2 * i[e] + (-r[e] + a[e]) * n + (2 * r[e] - 5 * i[e] + 4 * a[e] - o[e]) * c + (-r[e] + 3 * i[e] - 3 * a[e] + o[e]) * l)));
		}
	}
	return t.push(e[e.length - 1]), t;
}
function h(h, re = {}, ie = 8, g = {}) {
	let _ = {
		...c,
		...re
	}, v = l(u("cora-r15471120") ^ ie), y = h[0]?.[0] ?? [], ae = t(y[0] ?? [0, 0]), b = y.map(ae.to), x = 0, oe = 0, se = 0;
	for (let e = 0; e < b.length - 1; e++) {
		let t = b[e][0] * b[e + 1][1] - b[e + 1][0] * b[e][1];
		x += t, oe += (b[e][0] + b[e + 1][0]) * t, se += (b[e][1] + b[e + 1][1]) * t;
	}
	let S = b.length > 2 && x ? ae.from([oe / (3 * x), se / (3 * x)]) : y[0] ?? [0, 0], C = t(S), w = y.map(C.to), ce = Math.abs(x) / 2, T = [[w]], le = {
		trees: [],
		shrubs: [],
		alleys: [],
		groups: [],
		cover: 0,
		sides: [],
		inLawnCore: () => !1,
		origin: S,
		toLocal: C.to,
		toLngLat: C.from
	};
	if (w.length < 4 || ce < 100) return le;
	let ue = x > 0, E = (e) => f(e[0], e[1], w), D = g.entry ? C.to(g.entry) : w.reduce((e, t) => t[1] < e[1] ? t : e, w[0]), de = e(w), O = [Math.cos(de.angle), Math.sin(de.angle)];
	D[0] * O[0] + D[1] * O[1] > 0 && (O = [-O[0], -O[1]]);
	let k = [O[1], -O[0]], A = (e, t) => [e * O[0] + t * k[0], e * O[1] + t * k[1]], j = (e) => [e[0] * O[0] + e[1] * O[1], e[0] * k[0] + e[1] * k[1]], fe = w.map((e) => j(e)[0]), pe = Math.min(...fe), me = Math.max(...fe), M = w.slice(0, -1).map((e, t) => {
		let n = w[t + 1], r = n[0] - e[0], i = n[1] - e[1], a = Math.hypot(r, i) || 1, o = ue ? [i / a, -r / a] : [-i / a, r / a], s = (Math.atan2(o[0], o[1]) * 180 / Math.PI + 360) % 360, c = [(e[0] + n[0]) / 2, (e[1] + n[1]) / 2], l = !1;
		for (let e = 1.5; e <= 40 && !l; e += 1.5) l = E([c[0] + o[0] * e, c[1] + o[1] * e]);
		let u = l ? "notch" : s >= 90 && s < 180 ? "SE" : s >= 180 && s < 270 ? "SW" : s >= 270 ? "NW" : "NE", d = j(c)[0] < pe + .35 * (me - pe);
		return {
			a: e,
			b: n,
			n: [-o[0], -o[1]],
			len: a,
			side: u,
			screen: u === "SE" || u === "SW" && d,
			promenade: !1
		};
	}), N = [];
	for (let e = 0; e < M.length; e++) {
		if (M[e].side !== "NW" || e > 0 && M[e - 1].side === "NW") continue;
		let t = [];
		for (let n = e; n < M.length && M[n].side === "NW"; n++) t.push(n);
		if (M[0].side === "NW" && t[t.length - 1] === M.length - 1 && e > 0) for (let e = 0; e < M.length && M[e].side === "NW" && !t.includes(e); e++) t.push(e);
		let n = (e) => e.reduce((e, t) => e + M[t].len, 0);
		n(t) > n(N) && (N = t);
	}
	for (let e of N) M[e].promenade = !0;
	let P = g.ramp ? {
		at: C.to(g.ramp.at),
		end: g.ramp.end ? C.to(g.ramp.end) : null
	} : null, he = (g.buildings ?? []).map((e) => e.map((e) => e.map(C.to))).filter((e) => e[0]?.some(([e, t]) => Math.hypot(e, t) < 500)), F = (e, t = 0) => !!P && (Math.hypot(e[0] - P.at[0], e[1] - P.at[1]) < _.rampR + t || !!P.end && ee(e, P.at, P.end) < _.rampSide + 3.5 + t), ge = (e) => {
		let t = [], n = M.findIndex((t) => !e(t));
		n < 0 && (n = 0);
		let r = [];
		for (let i = 1; i <= M.length; i++) {
			let a = (n + i) % M.length;
			e(M[a]) ? r.push(a) : r.length && (t.push(r), r = []);
		}
		return r.length && t.push(r), t;
	}, I = (e, t) => {
		let n = [];
		return e.forEach((r, i) => {
			let a = M[r], o = i > 0 ? M[e[i - 1]].n : a.n, s = [a.n[0] + o[0], a.n[1] + o[1]], c = Math.hypot(s[0], s[1]) || 1, l = Math.max(.5, (s[0] * a.n[0] + s[1] * a.n[1]) / c);
			n.push([a.a[0] + s[0] / c * (t / l), a.a[1] + s[1] / c * (t / l)]), i === e.length - 1 && n.push([a.b[0] + a.n[0] * t, a.b[1] + a.n[1] * t]);
		}), n;
	}, L = [], [R, z] = _.lawns, B = (() => {
		let e = [-D[0], -D[1]], t = Math.hypot(e[0], e[1]) || 1;
		return [D[0] + e[0] / t * 3, D[1] + e[1] / t * 3];
	})(), V = w.reduce((e, t) => j(t)[0] > j(e)[0] ? t : e, w[0]), _e = (() => {
		let e = Math.hypot(V[0], V[1]) || 1;
		return [V[0] - V[0] / e * 10, V[1] - V[1] / e * 10];
	})(), H = (R.u + R.a + z.u - z.a) / 2, U = ((e) => {
		let t = Infinity, n = -Infinity;
		for (let r = -200; r <= 200; r += 1) E(A(e, r)) && (t = Math.min(t, r), n = Math.max(n, r));
		return t <= n ? [t, n] : null;
	})(H), ve = U ? (U[0] + U[1]) / 2 : 0, ye = ne([
		B,
		A(R.u + R.a * .3, R.v + R.b + 7),
		A(H, ve),
		A(z.u, z.v + z.b + 8),
		_e
	]).filter(E);
	L.push({
		kind: "axis",
		width: _.axisWidth,
		line: ye,
		ll: []
	});
	{
		let e = [], t = Math.ceil(2 * Math.PI * (R.a + 5));
		for (let r = 0; r <= t; r++) {
			let i = r / t * 2 * Math.PI, a = A(R.u + (R.a + 5) * Math.cos(i), R.v + (R.b + 5) * Math.sin(i));
			E(a) && n(a[0], a[1], T) >= 3 && !F(a) ? e.push(a) : (e.length > 8 && L.push({
				kind: "loop",
				width: _.loopWidth,
				line: e,
				ll: []
			}), e = []);
		}
		e.length > 8 && L.push({
			kind: "loop",
			width: _.loopWidth,
			line: e,
			ll: []
		});
	}
	let be = ge((e) => e.promenade), xe = [];
	for (let e of be) {
		let t = I(e, _.promenadeIn), r = [], i = p(t);
		for (let e = 0; e <= i; e += 1) {
			let i = m(t, e).p;
			E(i) && n(i[0], i[1], T) >= _.promenadeIn - .5 && !F(i) && r.push(i);
		}
		r.length > 8 && (xe.push(r), L.push({
			kind: "promenade",
			width: _.promenadeWidth,
			line: r,
			ll: []
		}));
	}
	let Se = [];
	for (let [e, t] of _.entrances) {
		let n = A(e, t), r = null, i = Infinity;
		for (let e of xe) for (let t of e) {
			let e = Math.hypot(t[0] - n[0], t[1] - n[1]);
			e < i && (i = e, r = t);
		}
		if (!r || i > 30) continue;
		Se.push(r);
		let a = null, o = Infinity;
		for (let e of ye) {
			let t = Math.hypot(e[0] - r[0], e[1] - r[1]);
			t < o && (o = t, a = e);
		}
		if (a && o < 120) {
			let e = Math.ceil(o);
			L.push({
				kind: "link",
				width: _.linkWidth,
				line: Array.from({ length: e + 1 }, (t, n) => [r[0] + (a[0] - r[0]) * n / e, r[1] + (a[1] - r[1]) * n / e]),
				ll: []
			});
		}
	}
	let Ce = (e, t = 0) => L.every((n) => te(e, n.line) >= n.width / 2 + 1.5 + t), we = (e, t, n) => {
		let [r, i] = j(e);
		return ((r - t.u) / (t.a * n)) ** 2 + ((i - t.v) / (t.b * n)) ** 2 <= 1;
	}, Te = (e, t, n = .8) => _.lawns.some((r) => we([e, t], r, n)), Ee = (e, t) => {
		let n = Infinity;
		for (let r = 0; r < 72; r++) {
			let i = r / 72 * 2 * Math.PI, a = A(t.u + t.a * Math.cos(i), t.v + t.b * Math.sin(i));
			n = Math.min(n, Math.hypot(e[0] - a[0], e[1] - a[1]));
		}
		return n;
	}, W = [], G = (e, t, n, r, a) => {
		let o = i[t], s = C.from(e);
		return {
			x: e[0],
			y: e[1],
			lng: s[0],
			lat: s[1],
			species: t,
			latin: o.latin,
			variant: o.variant,
			crown: o.crown * n,
			h: o.h * n,
			rot: v() * Math.PI * 2,
			role: r,
			...a === void 0 ? {} : { group: a }
		};
	}, K = (e, t, i, a = !0) => E(e) && n(e[0], e[1], T) >= _.boundary && r(e[0], e[1], he) >= _.building + t && !F(e) && Ce(e) && (!a || !Te(e[0], e[1])) && W.every((t) => Math.hypot(t.x - e[0], t.y - e[1]) >= i), q = (e = _.scale[0], t = _.scale[1]) => e + (t - e) * v(), De = (e, t) => {
		let n = v() * Math.PI * 2, r = v() * t;
		return [e[0] + Math.cos(n) * r, e[1] + Math.sin(n) * r];
	}, Oe = ge((e) => e.screen);
	for (let e of Oe) _.screenRows.forEach((t, n) => {
		let r = I(e, t), o = p(r), s = _.screenStep[0] + (_.screenStep[1] - _.screenStep[0]) * v();
		for (let e = n * s / 2 + s / 2; e < o; e += s) {
			let n = De(m(r, e).p, .8);
			if (Math.hypot(n[0] - D[0], n[1] - D[1]) < _.entryGap / 2 + t) continue;
			let o = d(v, a), c = q(), l = i[o].crown * c / 2;
			K(n, l, s * .6, !1) && !Te(n[0], n[1]) && W.push(G(n, o, c, "screen"));
		}
	});
	let J = [];
	if (_.shrubs) for (let e of Oe) {
		let t = I(e, 1.6), r = p(t);
		for (let e = 2; e < r;) {
			let i = 3 + Math.floor(v() * 7), a = s[Math.floor(v() * s.length)];
			for (let o = 0; o < i && e < r; o++, e += 1.5 + v()) {
				let { p: r, d: i } = m(t, e), o = (v() - .5) * 1.6, s = [r[0] - i[1] * o, r[1] + i[0] * o];
				if (Math.hypot(s[0] - D[0], s[1] - D[1]) < _.entryGap / 2 || !E(s) || n(s[0], s[1], T) < .6 || F(s) || !Ce(s, -1.5)) continue;
				let c = C.from(s);
				J.push({
					x: s[0],
					y: s[1],
					lng: c[0],
					lat: c[1],
					latin: a,
					h: 2 + v() * 2,
					rot: v() * Math.PI * 2
				});
			}
			e += 3 + v() * 6;
		}
	}
	let ke = J.length <= _.shrubMax ? J : Array.from({ length: _.shrubMax }, (e, t) => J[Math.floor(t * J.length / _.shrubMax)]), Ae = (e, t, n, r, a, o = () => !0) => {
		let s = p(e);
		for (let c = n / 2; c < s; c += n) {
			let { p: s, d: l } = m(e, c), u = t(s, l);
			if (!o(s) || Se.some((e) => Math.hypot(e[0] - u[0], e[1] - u[1]) < 6 + _.linkWidth)) continue;
			let d = q(.85, 1), f = i[r].crown * d / 2;
			K(u, f, n * .6) && W.push(G(u, r, d, a));
		}
	};
	for (let e of xe) {
		let t = _.promenadeWidth / 2 + 1.75;
		Ae(e, (e, r) => {
			let i = [e[0] - r[1] * t, e[1] + r[0] * t], a = [e[0] + r[1] * t, e[1] - r[0] * t];
			return n(i[0], i[1], T) > n(a[0], a[1], T) ? i : a;
		}, _.promenadeStep, "tilia_cordata", "promenade");
	}
	{
		let e = _.axisWidth / 2 + 1.75, t = R.u + R.a, n = z.u;
		Ae(ye, (t, n) => [t[0] + n[1] * e, t[1] - n[0] * e], _.axisStep, "acer_platanoides", "axis", (e) => {
			let r = j(e)[0];
			return r > t && r < n;
		});
	}
	let je = [], Y = (() => {
		let e = Math.hypot(B[0], B[1]) || 1;
		return [-B[0] / e, -B[1] / e];
	})(), Me = [
		[A(R.u + R.a * .32, R.v - R.b * .15), "quercus_robur"],
		[[B[0] + Y[0] * 14 + Y[1] * 8, B[1] + Y[1] * 14 - Y[0] * 8], "tilia_tomentosa"],
		[A(z.u + z.a * .55, z.v), "quercus_cerris"],
		[A(R.u - R.a - 11, R.v - R.b * .5), "tilia_tomentosa"],
		[A(H, ve - 14), "quercus_robur"],
		[A(R.u + R.a * .2, R.v - R.b - 11), "quercus_cerris"],
		[A(H + 18, ve + 14), "tilia_tomentosa"],
		[A(z.u - z.a - 10, z.v - 6), "quercus_cerris"]
	];
	for (let [e, t] of Me) {
		if (je.length >= _.solitary[1]) break;
		for (let n = 0; n < 6; n++) {
			let r = n ? De(e, 3) : e;
			if (je.some((e) => Math.hypot(e[0] - r[0], e[1] - r[1]) < _.solitaryGap)) continue;
			let a = i[t].crown / 2;
			if (K(r, a, a, !1)) {
				W.push(G(r, t, 1, "solitary")), je.push(r);
				break;
			}
		}
	}
	let Ne = w.map((e) => e[0]), Pe = w.map((e) => e[1]), Fe = Math.min(...Ne), Ie = Math.max(...Ne), Le = Math.min(...Pe), Re = Math.max(...Pe), X = [], ze = _.groups[0] + Math.floor(v() * (_.groups[1] - _.groups[0] + 1)), Be = (e) => _.lawns.some((t) => !we(e, t, 1) && Ee(e, t) >= 6 && Ee(e, t) <= 16), Ve = (e) => {
		let t = j(e)[0];
		return t > R.u + R.a + 5 && t < z.u - z.a - 5;
	};
	for (let e = 0; e < 3e3 && X.length < ze; e++) {
		let e = [Fe + (Ie - Fe) * v(), Le + (Re - Le) * v()];
		(Be(e) || Ve(e)) && (X.some((t) => Math.hypot(t[0] - e[0], t[1] - e[1]) < _.groupGap) || !K(e, 4, 7) || n(e[0], e[1], T) < 10 || !Ce(e, 2) || X.push(e));
	}
	let He = 0, Z = [];
	X.forEach((e, t) => {
		let [n, r] = j(e), a = d(v, o);
		He < 2 && r < R.v && Math.abs(n - R.u) < R.a + 10 && (a = "betula_pendula", He++);
		let s = Number(d(v, [
			["3", 2],
			["5", 3],
			["7", 1],
			["4", 1],
			["6", 1]
		])), c = i[a].crown * (.5 + .3 * v()), l = q(), u = [], f = G(e, a, l, "group", t);
		W.push(f), u.push(W.length - 1);
		for (let e = 0; e < 80 && u.length < s; e++) {
			let e = W[u[Math.floor(v() * u.length)]], n = c * (.9 + .3 * v()), r = v() * Math.PI * 2, o = [e.x + Math.cos(r) * n, e.y + Math.sin(r) * n], s = q(), l = i[a].crown * s / 2;
			K(o, l, Math.max(.8 * c, i[a].crown * .5)) && (W.push(G(o, a, s, "group", t)), u.push(W.length - 1));
		}
		Z.push(u);
	});
	let Q = () => {
		let e = 0, t = 0, n = /* @__PURE__ */ new Map();
		for (let e of W) {
			let t = e.crown / 2;
			for (let r = Math.floor((e.x - t) / 12); r <= Math.floor((e.x + t) / 12); r++) for (let i = Math.floor((e.y - t) / 12); i <= Math.floor((e.y + t) / 12); i++) {
				let t = `${r},${i}`;
				(n.get(t) ?? n.set(t, []).get(t)).push(e);
			}
		}
		for (let r = Math.floor(Le) + .5; r < Re; r++) for (let i = Math.floor(Fe) + .5; i < Ie; i++) f(i, r, w) && (t++, n.get(`${Math.floor(i / 12)},${Math.floor(r / 12)}`)?.some((e) => (e.x - i) ** 2 + (e.y - r) ** 2 <= (e.crown / 2) ** 2) && e++);
		return t ? e / t : 0;
	}, Ue = () => Z.map((e, t) => ({
		m: e,
		g: t
	})).filter(({ m: e }) => e.length > 3), We = () => {
		let e = Ue();
		if (!e.length) {
			let e = W.map((e) => e.role).lastIndexOf("axis");
			if (e < 0 || W.length <= _.count[1]) return !1;
			W.splice(e, 1);
			for (let t of Z) for (let n = 0; n < t.length; n++) t[n] > e && t[n]--;
			return !0;
		}
		let t = e.reduce((e, t) => t.m.length > e.m.length ? t : e, e[0]).m.pop();
		W.splice(t, 1);
		for (let e of Z) for (let n = 0; n < e.length; n++) e[n] > t && e[n]--;
		return !0;
	}, Ge = () => {
		let e = Z.map((e, t) => ({
			m: e,
			g: t
		})).sort((e, t) => e.m.length - t.m.length);
		for (let { m: t, g: n } of e) {
			if (t.length >= 7 || !t.length) continue;
			let e = W[t[0]].species, r = i[e].crown * .65;
			for (let a = 0; a < 60; a++) {
				let a = W[t[Math.floor(v() * t.length)]], o = v() * Math.PI * 2, s = [a.x + Math.cos(o) * r * 1.05, a.y + Math.sin(o) * r * 1.05], c = q();
				if (K(s, i[e].crown * c / 2, Math.max(.8 * r, i[e].crown * .5))) return W.push(G(s, e, c, "group", n)), t.push(W.length - 1), !0;
			}
		}
		return !1;
	}, $ = Q();
	for (let e = 0; e < 60 && ($ > _.cover[1] || W.length > _.count[1]) && We(); e++) $ = Q();
	for (let e = 0; e < 60 && ($ < _.cover[0] || W.length < _.count[0]) && W.length < _.count[1] && Ge(); e++) $ = Q();
	for (let e = 0; e < 20 && $ < _.cover[0]; e++) {
		for (let e of W) if (e.role !== "solitary") {
			let t = i[e.species];
			if (e.crown < t.crown) {
				let n = Math.min(1, e.crown / t.crown + .05);
				r(e.x, e.y, he) >= _.building + t.crown * n / 2 && (e.crown = t.crown * n, e.h = t.h * n);
			}
		}
		$ = Q();
	}
	for (let e of L) e.ll = e.line.map(C.from);
	return {
		trees: W,
		shrubs: ke,
		alleys: L,
		groups: X,
		cover: $,
		sides: M.map((e) => ({
			a: e.a,
			b: e.b,
			side: e.side,
			screen: e.screen,
			promenade: e.promenade
		})),
		inLawnCore: Te,
		origin: S,
		toLocal: C.to,
		toLngLat: C.from
	};
}
function re(e, n) {
	let r = e[0]?.[0];
	if (!r || r.length < 2 || !n) return null;
	let i = t(n), a = r.map(i.to), o = null, s = Infinity;
	for (let e = 1; e < a.length; e++) {
		let t = a[e - 1], n = a[e], r = n[0] - t[0], i = n[1] - t[1], c = r * r + i * i, l = c ? Math.max(0, Math.min(1, -(t[0] * r + t[1] * i) / c)) : 0, u = [t[0] + r * l, t[1] + i * l], d = Math.hypot(u[0], u[1]);
		d < s && (s = d, o = u);
	}
	return o ? i.from(o) : null;
}
var ie = {
	tei: ["tei", "artar"],
	artar: ["artar", "tei"],
	carpen: [
		"carpen",
		"tei",
		"artar"
	],
	stejar: [
		"stejar",
		"castan",
		"tei"
	],
	mesteacan: ["mesteacan", "plop"]
};
function g(e, t, n = [], r = null) {
	let i = h(e, t.plan ?? {}, t.seed, {
		buildings: n,
		ramp: r
	}), a = (e) => {
		for (let n of ie[e] ?? [e]) {
			let e = t.variants.indexOf(n);
			if (e >= 0) return e;
		}
		return 0;
	}, o = i.trees.map((e) => ({
		lng: e.lng,
		lat: e.lat,
		variant: a(e.variant),
		h: e.h,
		rot: e.rot
	})), s = a(t.plan?.shrubVariant ?? "carpen"), c = i.shrubs.map((e) => ({
		lng: e.lng,
		lat: e.lat,
		variant: s,
		h: e.h,
		rot: e.rot
	}));
	return {
		trees: [...o.slice(0, t.max), ...c],
		alleys: i.alleys.map((e) => e.ll)
	};
}
export { c as PARK_PLAN, i as PLAN_SPECIES, g as parkPlanIn, h as parkPlanTrees, re as rampAnchor };
