function e(e, t, n = {}) {
	let r = new URLSearchParams({
		where: n.where ?? "1=1",
		geometry: t.join(","),
		geometryType: "esriGeometryEnvelope",
		inSR: "4326",
		spatialRel: "esriSpatialRelIntersects",
		outFields: (n.outFields ?? ["*"]).join(","),
		returnGeometry: "true",
		outSR: "4326",
		geometryPrecision: "6",
		orderByFields: n.order ?? "OBJECTID",
		resultOffset: String(n.offset ?? 0),
		resultRecordCount: String(n.pageSize ?? 500),
		f: "geojson"
	});
	return `${e.replace(/\/+$/, "")}/query?${r}`;
}
var t = /* @__PURE__ */ new Map();
function n(n, r, i = {}, a = {}) {
	let o = `${n}|${r.join(",")}|${i.where ?? ""}|${(i.outFields ?? []).join(",")}`, s = t.get(o);
	if (s) return s;
	let c = a.fetch ?? fetch, l = i.pageSize ?? 500, u = a.maxPages ?? 20, d = a.timeoutMs ?? 2e4, f = (async () => {
		let t = [];
		for (let a = 0; a < u; a++) {
			let o = new AbortController(), s = setTimeout(() => o.abort(), d), u;
			try {
				let t = await c(e(n, r, {
					...i,
					offset: a * l,
					pageSize: l
				}), { signal: o.signal });
				if (!t.ok) throw Error(`HTTP ${t.status}`);
				u = await t.json();
			} finally {
				clearTimeout(s);
			}
			if (u.error) throw Error(u.error.message ?? "service error");
			let f = u.features ?? [];
			if (t.push(...f), !(u.properties?.exceededTransferLimit ?? u.exceededTransferLimit ?? !1) || !f.length) break;
		}
		return {
			type: "FeatureCollection",
			features: t
		};
	})();
	return t.set(o, f), f.catch(() => t.delete(o)), f;
}
function r(e, t) {
	let n = String(e ?? "").toUpperCase().trim(), r = String(t ?? "").toUpperCase();
	return n === "V" || n === "VE" ? "coastal" : /^A/.test(n) ? "pct1" : n === "X" && r.includes("0.2 PCT") ? "pct02" : n === "X" && r.includes("LEVEE") ? "levee" : null;
}
var i = 6371008.8;
function a(e) {
	let t = (e) => {
		let t = 0;
		for (let n = 0; n < e.length - 1; n++) {
			let [r, i] = e[n], [a, o] = e[n + 1];
			t += (a - r) * Math.PI / 180 * (2 + Math.sin(i * Math.PI / 180) + Math.sin(o * Math.PI / 180));
		}
		return Math.abs(t * i * i / 2);
	}, n = (e) => e.reduce((e, n, r) => e + (r === 0 ? t(n) : -t(n)), 0);
	return e.type === "Polygon" ? n(e.coordinates) : e.type === "MultiPolygon" ? e.coordinates.reduce((e, t) => e + n(t), 0) : 0;
}
function o(e) {
	let t = [];
	return e.features.forEach((e, n) => {
		let i = e.properties ?? {}, o = r(i.FLD_ZONE, i.ZONE_SUBTY);
		if (!o || !e.geometry) return;
		let s = typeof i.STATIC_BFE == "number" && i.STATIC_BFE > -9e3 ? i.STATIC_BFE : null;
		t.push({
			type: "Feature",
			geometry: e.geometry,
			properties: {
				id: String(i.OBJECTID ?? i.FLD_AR_ID ?? n),
				cls: o,
				code: String(i.FLD_ZONE),
				bfe_ft: s,
				area_m2: Math.round(a(e.geometry))
			}
		});
	}), {
		type: "FeatureCollection",
		features: t
	};
}
var s = { "flood-zones": {
	outFields: [
		"OBJECTID",
		"FLD_AR_ID",
		"FLD_ZONE",
		"ZONE_SUBTY",
		"STATIC_BFE"
	],
	shape: o
} }, c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), u = 0;
function d(e, t, n = /* @__PURE__ */ new Date()) {
	let r = { ...c.get(e) ?? {} };
	t && r.ok && n.getTime() - r.ok.getTime() < 5e3 && !(r.failed && r.failed > r.ok) || (t ? r.ok = n : r.failed = n, c.set(e, r), u++, l.forEach((e) => e()));
}
function f(e, t) {
	return e === "home/lights" ? "night-lights" : e === "global/imagery" ? "daily-imagery" : t === "raster-dem" || e.endsWith("/terrain") ? "terrain" : t === "vector" && !e.includes("/") ? "basemap" : null;
}
var p = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson", ee = "https://earthquake.usgs.gov/fdsnws/event/1/query";
function te(e, t = 30, n = 4.5) {
	if (!e) return p;
	let r = new Date(e.getTime() + 36e5), i = /* @__PURE__ */ new Date(e.getTime() - t * 864e5), a = (e) => e.toISOString().slice(0, 19);
	return `${ee}?format=geojson&starttime=${a(i)}&endtime=${a(r)}&minmagnitude=${n}&orderby=magnitude&limit=400`;
}
function m(e, t) {
	let n = (t ?? /* @__PURE__ */ new Date()).getTime();
	return e.filter((e) => typeof e.properties.mag == "number" && e.geometry?.coordinates?.length >= 2).map((e) => ({
		id: e.id,
		mag: e.properties.mag,
		depth: e.geometry.coordinates[2] ?? 0,
		place: e.properties.place ?? "",
		time: e.properties.time,
		lng: e.geometry.coordinates[0],
		lat: e.geometry.coordinates[1],
		daysBefore: Math.max(0, (n - e.properties.time) / 864e5)
	})).sort((e, t) => t.mag - e.mag);
}
var ne = Math.PI, h = ne * 2, g = ne / 180;
180 / ne;
var _ = 398600.8, v = 6378.135, y = 60 / Math.sqrt(v * v * v / _), b = v * y / 60, x = 1 / y, re = .001082616, S = -253881e-11, ie = -165597e-11, C = S / re, w = 2 / 3, T = 1440 / (2 * ne);
function E(e, t) {
	for (var n = [
		31,
		e % 4 == 0 ? 29 : 28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	], r = Math.floor(t), i = 1, a = 0; r > a + n[i - 1] && i < 12;) a += n[i - 1], i += 1;
	var o = i, s = r - a, c = (t - r) * 24, l = Math.floor(c);
	c = (c - l) * 60;
	var u = Math.floor(c);
	return {
		mon: o,
		day: s,
		hr: l,
		minute: u,
		sec: (c - u) * 60
	};
}
function D(e, t, n, r, i, a) {
	var o = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : 0;
	return 367 * e - Math.floor(7 * (e + Math.floor((t + 9) / 12)) * .25) + Math.floor(275 * t / 9) + n + 1721013.5 + ((o / 6e4 + a / 60 + i) / 60 + r) / 24;
}
function O(e, t, n, r, i, a) {
	var o = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : 0;
	if (e instanceof Date) {
		var s = e;
		return D(s.getUTCFullYear(), s.getUTCMonth() + 1, s.getUTCDate(), s.getUTCHours(), s.getUTCMinutes(), s.getUTCSeconds(), s.getUTCMilliseconds());
	}
	return D(e, t, n, r, i, a, o);
}
function ae(e, t) {
	var n = e.e3, r = e.ee2, i = e.peo, a = e.pgho, o = e.pho, s = e.pinco, c = e.plo, l = e.se2, u = e.se3, d = e.sgh2, f = e.sgh3, p = e.sgh4, ee = e.sh2, te = e.sh3, m = e.si2, g = e.si3, _ = e.sl2, v = e.sl3, y = e.sl4, b = e.t, x = e.xgh2, re = e.xgh3, S = e.xgh4, ie = e.xh2, C = e.xh3, w = e.xi2, T = e.xi3, E = e.xl2, D = e.xl3, O = e.xl4, ae = e.zmol, oe = e.zmos, se = t.init, k = t.opsmode, ce = t.ep, le = t.inclp, A = t.nodep, j = t.argpp, ue = t.mp, de, fe, M, N, pe, P, me, F, I, L, R, z, B, V, H, U, W, G, K, q, he, ge = 119459e-10, _e = .01675, ve = .00015835218, ye = .0549;
	he = oe + ge * b, se === "y" && (he = oe), q = he + 2 * _e * Math.sin(he), W = Math.sin(q), L = .5 * W * W - .25, R = -.5 * W * Math.cos(q);
	var be = l * L + u * R, J = m * L + g * R, xe = _ * L + v * R + y * W, Se = d * L + f * R + p * W, Ce = ee * L + te * R;
	he = ae + ve * b, se === "y" && (he = ae), q = he + 2 * ye * Math.sin(he), W = Math.sin(q), L = .5 * W * W - .25, R = -.5 * W * Math.cos(q);
	var we = r * L + n * R, Te = w * L + T * R, Ee = E * L + D * R + O * W, De = x * L + re * R + S * W, Oe = ie * L + C * R;
	return z = be + we, H = J + Te, U = xe + Ee, B = Se + De, V = Ce + Oe, se === "n" && (z -= i, H -= s, U -= c, B -= a, V -= o, le += H, ce += z, N = Math.sin(le), M = Math.cos(le), le >= .2 ? (V /= N, B -= M * V, j += B, A += V, ue += U) : (P = Math.sin(A), pe = Math.cos(A), de = N * P, fe = N * pe, me = V * pe + H * M * P, F = -V * P + H * M * pe, de += me, fe += F, A %= h, A < 0 && k === "a" && (A += h), G = ue + j + M * A, I = U + B - H * A * N, G += I, K = A, A = Math.atan2(de, fe), A < 0 && k === "a" && (A += h), Math.abs(K - A) > ne && (A < K ? A += h : A -= h), ue += U, j = G - ue - M * A)), {
		ep: ce,
		inclp: le,
		nodep: A,
		argpp: j,
		mp: ue
	};
}
function oe(e) {
	var t = e.epoch, n = e.ep, r = e.argpp, i = e.tc, a = e.inclp, o = e.nodep, s = e.np, c, l, u, d, f, p, ee, te, m, ne, g, _, v, y, b, x, re, S, ie, C, w, T, E, D, O, ae, oe, se, k, ce, le, A, j, ue, de, fe, M, N, pe, P, me, F, I, L, R, z, B, V, H, U, W, G, K, q, he, ge, _e, ve, ye, be, J, xe, Se, Ce = .01675, we = .0549, Te = 29864797e-13, Ee = 4.7968065e-7, De = .39785416, Oe = .91744867, ke = .1945905, Ae = -.98088458, je = s, Y = n, Me = Math.sin(o), Ne = Math.cos(o), Pe = Math.sin(r), X = Math.cos(r), Fe = Math.sin(a), Ie = Math.cos(a), Z = Y * Y, Le = 1 - Z, Re = Math.sqrt(Le), ze = 0, Be = 0, Ve = 0, He = 0, Ue = 0, We = t + 18261.5 + i / 1440, Ge = (4.523602 - .00092422029 * We) % h, Q = Math.sin(Ge), Ke = Math.cos(Ge), $ = .91375164 - .03568096 * Ke, qe = Math.sqrt(1 - $ * $), Je = .089683511 * Q / qe, Ye = Math.sqrt(1 - Je * Je), Xe = 5.8351514 + .001944368 * We, Ze = .39785416 * Q / qe, Qe = Ye * Ke + .91744867 * Je * Q;
	Ze = Math.atan2(Ze, Qe), Ze += Xe - Ge;
	var $e = Math.cos(Ze), et = Math.sin(Ze);
	C = ke, w = Ae, D = Oe, O = De, T = Ne, E = Me, g = Te;
	for (var tt = 1 / je, nt = 0; nt < 2;) nt += 1, c = C * T + w * D * E, u = -w * T + C * D * E, ee = -C * E + w * D * T, te = w * O, m = w * E + C * D * T, ne = C * O, l = Ie * ee + Fe * te, d = Ie * m + Fe * ne, f = -Fe * ee + Ie * te, p = -Fe * m + Ie * ne, _ = c * X + l * Pe, v = u * X + d * Pe, y = -c * Pe + l * X, b = -u * Pe + d * X, x = f * Pe, re = p * Pe, S = f * X, ie = p * X, J = 12 * _ * _ - 3 * y * y, xe = 24 * _ * v - 6 * y * b, Se = 12 * v * v - 3 * b * b, G = 3 * (c * c + l * l) + J * Z, K = 6 * (c * u + l * d) + xe * Z, q = 3 * (u * u + d * d) + Se * Z, he = -6 * c * f + Z * (-24 * _ * S - 6 * y * x), ge = -6 * (c * p + u * f) + Z * (-24 * (v * S + _ * ie) + -6 * (y * re + b * x)), _e = -6 * u * p + Z * (-24 * v * ie - 6 * b * re), ve = 6 * l * f + Z * (24 * _ * x - 6 * y * S), ye = 6 * (d * f + l * p) + Z * (24 * (v * x + _ * re) - 6 * (b * S + y * ie)), be = 6 * d * p + Z * (24 * v * re - 6 * b * ie), G = G + G + Le * J, K = K + K + Le * xe, q = q + q + Le * Se, B = g * tt, z = -.5 * B / Re, V = B * Re, R = -15 * Y * V, H = _ * y + v * b, U = v * y + _ * b, W = v * b - _ * y, nt === 1 && (ae = R, oe = z, se = B, k = V, ce = H, le = U, A = W, j = G, ue = K, de = q, fe = he, M = ge, N = _e, pe = ve, P = ye, me = be, F = J, I = xe, L = Se, C = $e, w = et, D = $, O = qe, T = Ye * Ne + Je * Me, E = Me * Ye - Ne * Je, g = Ee);
	var rt = (4.7199672 + (.2299715 * We - Xe)) % h, it = (6.2565837 + .017201977 * We) % h, at = 2 * ae * le, ot = 2 * ae * A, st = 2 * oe * M, ct = 2 * oe * (N - fe), lt = -2 * se * ue, ut = -2 * se * (de - j), dt = -2 * se * (-21 - 9 * Z) * Ce, ft = 2 * k * I, pt = 2 * k * (L - F), mt = -18 * k * Ce, ht = -2 * oe * P, gt = -2 * oe * (me - pe), _t = 2 * R * U, vt = 2 * R * W, yt = 2 * z * ge, bt = 2 * z * (_e - he), xt = -2 * B * K, St = -2 * B * (q - G), Ct = -2 * B * (-21 - 9 * Z) * we, wt = 2 * V * xe, Tt = 2 * V * (Se - J), Et = -18 * V * we, Dt = -2 * z * ye, Ot = -2 * z * (be - ve);
	return {
		snodm: Me,
		cnodm: Ne,
		sinim: Fe,
		cosim: Ie,
		sinomm: Pe,
		cosomm: X,
		day: We,
		e3: vt,
		ee2: _t,
		em: Y,
		emsq: Z,
		gam: Xe,
		peo: ze,
		pgho: He,
		pho: Ue,
		pinco: Be,
		plo: Ve,
		rtemsq: Re,
		se2: at,
		se3: ot,
		sgh2: ft,
		sgh3: pt,
		sgh4: mt,
		sh2: ht,
		sh3: gt,
		si2: st,
		si3: ct,
		sl2: lt,
		sl3: ut,
		sl4: dt,
		s1: R,
		s2: z,
		s3: B,
		s4: V,
		s5: H,
		s6: U,
		s7: W,
		ss1: ae,
		ss2: oe,
		ss3: se,
		ss4: k,
		ss5: ce,
		ss6: le,
		ss7: A,
		sz1: j,
		sz2: ue,
		sz3: de,
		sz11: fe,
		sz12: M,
		sz13: N,
		sz21: pe,
		sz22: P,
		sz23: me,
		sz31: F,
		sz32: I,
		sz33: L,
		xgh2: wt,
		xgh3: Tt,
		xgh4: Et,
		xh2: Dt,
		xh3: Ot,
		xi2: yt,
		xi3: bt,
		xl2: xt,
		xl3: St,
		xl4: Ct,
		nm: je,
		z1: G,
		z2: K,
		z3: q,
		z11: he,
		z12: ge,
		z13: _e,
		z21: ve,
		z22: ye,
		z23: be,
		z31: J,
		z32: xe,
		z33: Se,
		zmol: rt,
		zmos: it
	};
}
function se(e) {
	var t = e.cosim, n = e.argpo, r = e.s1, i = e.s2, a = e.s3, o = e.s4, s = e.s5, c = e.sinim, l = e.ss1, u = e.ss2, d = e.ss3, f = e.ss4, p = e.ss5, ee = e.sz1, te = e.sz3, m = e.sz11, g = e.sz13, _ = e.sz21, v = e.sz23, b = e.sz31, x = e.sz33, re = e.t, S = e.tc, ie = e.gsto, C = e.mo, T = e.mdot, E = e.no, D = e.nodeo, O = e.nodedot, ae = e.xpidot, oe = e.z1, se = e.z3, k = e.z11, ce = e.z13, le = e.z21, A = e.z23, j = e.z31, ue = e.z33, de = e.ecco, fe = e.eccsq, M = e.emsq, N = e.em, pe = e.argpm, P = e.inclm, me = e.mm, F = e.nm, I = e.nodem, L = e.irez, R = e.atime, z = e.d2201, B = e.d2211, V = e.d3210, H = e.d3222, U = e.d4410, W = e.d4422, G = e.d5220, K = e.d5232, q = e.d5421, he = e.d5433, ge = e.dedt, _e = e.didt, ve = e.dmdt, ye = e.dnodt, be = e.domdt, J = e.del1, xe = e.del2, Se = e.del3, Ce = e.xfact, we = e.xlamo, Te = e.xli, Ee = e.xni, De, Oe, ke, Ae, je, Y, Me, Ne, Pe, X, Fe, Ie, Z, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Q, Ke, $, qe, Je, Ye, Xe, Ze, Qe, $e, et = 17891679e-13, tt = 21460748e-13, nt = 2.2123015e-7, rt = 17891679e-13, it = 7.3636953e-9, at = 2.1765803e-9, ot = .0043752690880113, st = 3.7393792e-7, ct = 1.1428639e-7, lt = .00015835218, ut = 119459e-10;
	L = 0, F < .0052359877 && F > .0034906585 && (L = 1), F >= .00826 && F <= .00924 && N >= .5 && (L = 2);
	var dt = l * ut * p, ft = u * ut * (m + g), pt = -ut * d * (ee + te - 14 - 6 * M), mt = f * ut * (b + x - 6), ht = -ut * u * (_ + v);
	(P < .052359877 || P > ne - .052359877) && (ht = 0), c !== 0 && (ht /= c);
	var gt = mt - t * ht;
	ge = dt + r * lt * s, _e = ft + i * lt * (k + ce), ve = pt - lt * a * (oe + se - 14 - 6 * M);
	var _t = o * lt * (j + ue - 6), vt = -lt * i * (le + A);
	(P < .052359877 || P > ne - .052359877) && (vt = 0), be = gt + _t, ye = ht, c !== 0 && (be -= t / c * vt, ye += vt / c);
	var yt = 0, bt = (ie + S * ot) % h;
	if (N += ge * re, P += _e * re, pe += be * re, I += ye * re, me += ve * re, L !== 0) {
		if (Ze = (F / y) ** +w, L === 2) {
			Qe = t * t;
			var xt = N;
			N = de;
			var St = M;
			M = fe, $e = N * M, Le = -.306 - (N - .64) * .44, N <= .65 ? (Re = 3.616 - 13.247 * N + 16.29 * M, Be = -19.302 + 117.39 * N - 228.419 * M + 156.591 * $e, Ve = -18.9068 + 109.7927 * N - 214.6334 * M + 146.5816 * $e, He = -41.122 + 242.694 * N - 471.094 * M + 313.953 * $e, Ue = -146.407 + 841.88 * N - 1629.014 * M + 1083.435 * $e, We = -532.114 + 3017.977 * N - 5740.032 * M + 3708.276 * $e) : (Re = -72.099 + 331.819 * N - 508.738 * M + 266.724 * $e, Be = -346.844 + 1582.851 * N - 2415.925 * M + 1246.113 * $e, Ve = -342.585 + 1554.908 * N - 2366.899 * M + 1215.972 * $e, He = -1052.797 + 4758.686 * N - 7193.992 * M + 3651.957 * $e, Ue = -3581.69 + 16178.11 * N - 24462.77 * M + 12422.52 * $e, We = N > .715 ? -5149.66 + 29936.92 * N - 54087.36 * M + 31324.56 * $e : 1464.74 - 4664.75 * N + 3763.64 * M), N < .7 ? (Ke = -919.2277 + 4988.61 * N - 9064.77 * M + 5542.21 * $e, Ge = -822.71072 + 4568.6173 * N - 8491.4146 * M + 5337.524 * $e, Q = -853.666 + 4690.25 * N - 8624.77 * M + 5341.4 * $e) : (Ke = -37995.78 + 161616.52 * N - 229838.2 * M + 109377.94 * $e, Ge = -51752.104 + 218913.95 * N - 309468.16 * M + 146349.42 * $e, Q = -40023.88 + 170470.89 * N - 242699.48 * M + 115605.82 * $e), $ = c * c, De = .75 * (1 + 2 * t + Qe), Oe = 1.5 * $, Ae = 1.875 * c * (1 - 2 * t - 3 * Qe), je = -1.875 * c * (1 + 2 * t - 3 * Qe), Me = 35 * $ * De, Ne = 39.375 * $ * $, Pe = 9.84375 * c * ($ * (1 - 2 * t - 5 * Qe) + .33333333 * (-2 + 4 * t + 6 * Qe)), X = c * (4.92187512 * $ * (-2 - 4 * t + 10 * Qe) + 6.56250012 * (1 + 2 * t - 3 * Qe)), Fe = 29.53125 * c * (2 - 8 * t + Qe * (-12 + 8 * t + 10 * Qe)), Ie = 29.53125 * c * (-2 - 8 * t + Qe * (12 + 8 * t - 10 * Qe)), Ye = F * F, Xe = Ze * Ze, Je = 3 * Ye * Xe, qe = Je * rt, z = qe * De * Le, B = qe * Oe * Re, Je *= Ze, qe = Je * st, V = qe * Ae * Be, H = qe * je * Ve, Je *= Ze, qe = 2 * Je * it, U = qe * Me * He, W = qe * Ne * Ue, Je *= Ze, qe = Je * ct, G = qe * Pe * We, K = qe * X * Q, qe = 2 * Je * at, q = qe * Fe * Ge, he = qe * Ie * Ke, we = (C + D + D - (bt + bt)) % h, Ce = T + ve + 2 * (O + ye - ot) - E, N = xt, M = St;
		}
		L === 1 && (Z = 1 + M * (-2.5 + .8125 * M), Be = 1 + 2 * M, ze = 1 + M * (-6 + 6.60937 * M), De = .75 * (1 + t) * (1 + t), ke = .9375 * c * c * (1 + 3 * t) - .75 * (1 + t), Y = 1 + t, Y *= 1.875 * Y * Y, J = 3 * F * F * Ze * Ze, xe = 2 * J * De * Z * et, Se = 3 * J * Y * ze * nt * Ze, J = J * ke * Be * tt * Ze, we = (C + D + n - bt) % h, Ce = T + ae + ve + be + ye - (E + ot)), Te = we, Ee = E, R = 0, F = E + yt;
	}
	return {
		em: N,
		argpm: pe,
		inclm: P,
		mm: me,
		nm: F,
		nodem: I,
		irez: L,
		atime: R,
		d2201: z,
		d2211: B,
		d3210: V,
		d3222: H,
		d4410: U,
		d4422: W,
		d5220: G,
		d5232: K,
		d5421: q,
		d5433: he,
		dedt: ge,
		didt: _e,
		dmdt: ve,
		dndt: yt,
		dnodt: ye,
		domdt: be,
		del1: J,
		del2: xe,
		del3: Se,
		xfact: Ce,
		xlamo: we,
		xli: Te,
		xni: Ee
	};
}
function k(e) {
	var t = (e - 2451545) / 36525, n = -62e-7 * t * t * t + .093104 * t * t + 3164400184.812866 * t + 67310.54841;
	return n = n * g / 240 % h, n < 0 && (n += h), n;
}
function ce(e, t, n, r, i, a, o) {
	return e instanceof Date ? k(O(e)) : k(t === void 0 ? e : O(e, t, n, r, i, a, o));
}
function le(e) {
	var t = e.ecco, n = e.epoch, r = e.inclo, i = e.opsmode, a = e.no, o = t * t, s = 1 - o, c = Math.sqrt(s), l = Math.cos(r), u = l * l, d = (y / a) ** +w, f = .75 * re * (3 * u - 1) / (c * s), p = f / (d * d), ee = d * (1 - p * p - p * (1 / 3 + 134 * p * p / 81));
	p = f / (ee * ee), a /= 1 + p;
	var te = (y / a) ** +w, m = Math.sin(r), ne = te * s, g = 1 - 5 * u, _ = -g - u - u, v = 1 / te, b = ne * ne, x = te * (1 - t), S = "n", ie;
	if (i === "a") {
		var C = n - 7305, T = Math.floor(C + 1e-8), E = C - T, D = .017202791694070362, O = 1.7321343856509375, ae = 5075514194322695e-30, oe = D + h;
		ie = (O + D * T + oe * E + C * C * ae) % h, ie < 0 && (ie += h);
	} else ie = ce(n + 2433281.5);
	return {
		no: a,
		method: S,
		ainv: v,
		ao: te,
		con41: _,
		con42: g,
		cosio: l,
		cosio2: u,
		eccsq: o,
		omeosq: s,
		posq: b,
		rp: x,
		rteosq: c,
		sinio: m,
		gsto: ie
	};
}
function A(e) {
	var t = e.irez, n = e.d2201, r = e.d2211, i = e.d3210, a = e.d3222, o = e.d4410, s = e.d4422, c = e.d5220, l = e.d5232, u = e.d5421, d = e.d5433, f = e.dedt, p = e.del1, ee = e.del2, te = e.del3, m = e.didt, ne = e.dmdt, g = e.dnodt, _ = e.domdt, v = e.argpo, y = e.argpdot, b = e.t, x = e.tc, re = e.gsto, S = e.xfact, ie = e.xlamo, C = e.no, w = e.atime, T = e.em, E = e.argpm, D = e.inclm, O = e.xli, ae = e.mm, oe = e.xni, se = e.nodem, k = e.nm, ce = .13130908, le = 2.8843198, A = .37448087, j = 5.7686396, ue = .95240898, de = 1.8014998, fe = 1.050833, M = 4.4108898, N = .0043752690880113, pe = 720, P = -720, me = 259200, F, I, L, R, z, B, V, H, U = 0, W = 0, G = (re + x * N) % h;
	if (T += f * b, D += m * b, E += _ * b, se += g * b, ae += ne * b, t !== 0) {
		(w === 0 || b * w <= 0 || Math.abs(b) < Math.abs(w)) && (w = 0, oe = C, O = ie), F = b > 0 ? pe : P;
		for (var K = 381; K === 381;) t === 2 ? (H = v + y * w, L = H + H, I = O + O, V = n * Math.sin(L + O - j) + r * Math.sin(O - j) + i * Math.sin(H + O - ue) + a * Math.sin(-H + O - ue) + o * Math.sin(L + I - de) + s * Math.sin(I - de) + c * Math.sin(H + O - fe) + l * Math.sin(-H + O - fe) + u * Math.sin(H + I - M) + d * Math.sin(-H + I - M), z = oe + S, B = n * Math.cos(L + O - j) + r * Math.cos(O - j) + i * Math.cos(H + O - ue) + a * Math.cos(-H + O - ue) + c * Math.cos(H + O - fe) + l * Math.cos(-H + O - fe) + 2 * (o * Math.cos(L + I - de) + s * Math.cos(I - de) + u * Math.cos(H + I - M) + d * Math.cos(-H + I - M)), B *= z) : (V = p * Math.sin(O - ce) + ee * Math.sin(2 * (O - le)) + te * Math.sin(3 * (O - A)), z = oe + S, B = p * Math.cos(O - ce) + 2 * ee * Math.cos(2 * (O - le)) + 3 * te * Math.cos(3 * (O - A)), B *= z), Math.abs(b - w) >= pe ? K = 381 : (W = b - w, K = 0), K === 381 && (O += z * F + V * me, oe += V * F + B * me, w += F);
		k = oe + V * W + B * W * W * .5, R = O + z * W + V * W * W * .5, t === 1 ? (ae = R - se - E + G, U = k - C) : (ae = R - 2 * se + 2 * G, U = k - C), k = C + U;
	}
	return {
		atime: w,
		em: T,
		argpm: E,
		inclm: D,
		xli: O,
		mm: ae,
		xni: oe,
		nodem: se,
		dndt: U,
		nm: k
	};
}
var j;
(function(e) {
	e[e.None = 0] = "None", e[e.MeanEccentricityOutOfRange = 1] = "MeanEccentricityOutOfRange", e[e.MeanMotionBelowZero = 2] = "MeanMotionBelowZero", e[e.PerturbedEccentricityOutOfRange = 3] = "PerturbedEccentricityOutOfRange", e[e.SemiLatusRectumBelowZero = 4] = "SemiLatusRectumBelowZero", e[e.Decayed = 6] = "Decayed";
})(j ||= {});
function ue(e, t) {
	var n, r, i, a, o, s, c, l, u, d, f, p, ee, te, m, g, _, x, S, ie, T, E, D, O, oe, se, k, ce = 15e-13;
	e.t = t, e.error = j.None;
	var le = e.mo + e.mdot * e.t, ue = e.argpo + e.argpdot * e.t, de = e.nodeo + e.nodedot * e.t;
	u = ue, T = le;
	var fe = e.t * e.t;
	if (D = de + e.nodecf * fe, _ = 1 - e.cc1 * e.t, x = e.bstar * e.cc4 * e.t, S = e.t2cof * fe, e.isimp !== 1) {
		c = e.omgcof * e.t;
		var M = 1 + e.eta * Math.cos(le);
		s = e.xmcof * (M * M * M - e.delmo), g = c + s, T = le + g, u = ue - g, p = fe * e.t, ee = p * e.t, _ = _ - e.d2 * fe - e.d3 * p - e.d4 * ee, x += e.bstar * e.cc5 * (Math.sin(T) - e.sinmao), S = S + e.t3cof * p + ee * (e.t4cof + e.t * e.t5cof);
	}
	E = e.no;
	var N = e.ecco;
	if (ie = e.inclo, e.method === "d") {
		te = e.t;
		var pe = A({
			irez: e.irez,
			d2201: e.d2201,
			d2211: e.d2211,
			d3210: e.d3210,
			d3222: e.d3222,
			d4410: e.d4410,
			d4422: e.d4422,
			d5220: e.d5220,
			d5232: e.d5232,
			d5421: e.d5421,
			d5433: e.d5433,
			dedt: e.dedt,
			del1: e.del1,
			del2: e.del2,
			del3: e.del3,
			didt: e.didt,
			dmdt: e.dmdt,
			dnodt: e.dnodt,
			domdt: e.domdt,
			argpo: e.argpo,
			argpdot: e.argpdot,
			t: e.t,
			tc: te,
			gsto: e.gsto,
			xfact: e.xfact,
			xlamo: e.xlamo,
			no: e.no,
			atime: e.atime,
			em: N,
			argpm: u,
			inclm: ie,
			xli: e.xli,
			mm: T,
			xni: e.xni,
			nodem: D,
			nm: E
		});
		N = pe.em, u = pe.argpm, ie = pe.inclm, T = pe.mm, D = pe.nodem, E = pe.nm;
	}
	if (E <= 0) return e.error = j.MeanMotionBelowZero, null;
	var P = (y / E) ** +w * _ * _;
	if (E = y / P ** 1.5, N -= x, N >= 1 || N < -.001) return e.error = j.MeanEccentricityOutOfRange, null;
	N < 1e-6 && (N = 1e-6), T += e.no * S, oe = T + u + D, D %= h, u %= h, oe %= h, T = (oe - u - D) % h;
	var me = {
		am: P,
		em: N,
		im: ie,
		Om: D,
		om: u,
		mm: T,
		nm: E
	}, F = Math.sin(ie), I = Math.cos(ie), L = N;
	if (O = ie, d = u, k = D, se = T, a = F, i = I, e.method === "d") {
		var R = ae(e, {
			inclo: e.inclo,
			init: "n",
			ep: L,
			inclp: O,
			nodep: k,
			argpp: d,
			mp: se,
			opsmode: e.operationmode
		});
		if (L = R.ep, k = R.nodep, d = R.argpp, se = R.mp, O = R.inclp, O < 0 && (O = -O, k += ne, d -= ne), L < 0 || L > 1) return e.error = j.PerturbedEccentricityOutOfRange, null;
	}
	e.method === "d" && (a = Math.sin(O), i = Math.cos(O), e.aycof = -.5 * C * a, e.xlcof = Math.abs(i + 1) > 15e-13 ? -.25 * C * a * (3 + 5 * i) / (1 + i) : -.25 * C * a * (3 + 5 * i) / ce);
	var z = L * Math.cos(d);
	g = 1 / (P * (1 - L * L));
	var B = L * Math.sin(d) + g * e.aycof, V = (se + d + k + g * e.xlcof * z - k) % h;
	l = V, m = 9999.9;
	for (var H = 1; Math.abs(m) >= 1e-12 && H <= 10;) r = Math.sin(l), n = Math.cos(l), m = 1 - n * z - r * B, m = (V - B * n + z * r - l) / m, Math.abs(m) >= .95 && (m = m > 0 ? .95 : -.95), l += m, H += 1;
	var U = z * n + B * r, W = z * r - B * n, G = z * z + B * B, K = P * (1 - G);
	if (K < 0) return e.error = j.SemiLatusRectumBelowZero, null;
	var q = P * (1 - U), he = Math.sqrt(P) * W / q, ge = Math.sqrt(K) / q, _e = Math.sqrt(1 - G);
	g = W / (1 + _e);
	var ve = P / q * (r - B - z * g), ye = P / q * (n - z + B * g);
	f = Math.atan2(ve, ye);
	var be = (ye + ye) * ve, J = 1 - 2 * ve * ve;
	g = 1 / K;
	var xe = .5 * re * g, Se = xe * g;
	e.method === "d" && (o = i * i, e.con41 = 3 * o - 1, e.x1mth2 = 1 - o, e.x7thm1 = 7 * o - 1);
	var Ce = q * (1 - 1.5 * Se * _e * e.con41) + .5 * xe * e.x1mth2 * J;
	if (Ce < 1) return e.error = j.Decayed, null;
	f -= .25 * Se * e.x7thm1 * be;
	var we = k + 1.5 * Se * i * be, Te = O + 1.5 * Se * i * a * J, Ee = he - E * xe * e.x1mth2 * be / y, De = ge + E * xe * (e.x1mth2 * J + 1.5 * e.con41) / y, Oe = Math.sin(f), ke = Math.cos(f), Ae = Math.sin(we), je = Math.cos(we), Y = Math.sin(Te), Me = Math.cos(Te), Ne = -Ae * Me, Pe = je * Me, X = Ne * Oe + je * ke, Fe = Pe * Oe + Ae * ke, Ie = Y * Oe, Z = Ne * ke - je * Oe, Le = Pe * ke - Ae * Oe, Re = Y * ke;
	return {
		position: {
			x: Ce * X * v,
			y: Ce * Fe * v,
			z: Ce * Ie * v
		},
		velocity: {
			x: (Ee * X + De * Z) * b,
			y: (Ee * Fe + De * Le) * b,
			z: (Ee * Ie + De * Re) * b
		},
		meanElements: me
	};
}
function de(e, t) {
	var n = t.opsmode, r = t.satn, i = t.epoch, a = t.xbstar, o = t.xecco, s = t.xargpo, c = t.xinclo, l = t.xmo, u = t.xno, d = t.xnodeo, f, p, ee, te, m, h, g, _, y, b, S, T, E, D, O, k, ce, A, j, de, fe, M, N, pe, P, me, F, I, L, R, z, B, V, H, U, W, G, K, q, he, ge, _e, ve, ye, be, J, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, je = 15e-13, Y = e;
	Y.isimp = 0, Y.method = "n", Y.aycof = 0, Y.con41 = 0, Y.cc1 = 0, Y.cc4 = 0, Y.cc5 = 0, Y.d2 = 0, Y.d3 = 0, Y.d4 = 0, Y.delmo = 0, Y.eta = 0, Y.argpdot = 0, Y.omgcof = 0, Y.sinmao = 0, Y.t = 0, Y.t2cof = 0, Y.t3cof = 0, Y.t4cof = 0, Y.t5cof = 0, Y.x1mth2 = 0, Y.x7thm1 = 0, Y.mdot = 0, Y.nodedot = 0, Y.xlcof = 0, Y.xmcof = 0, Y.nodecf = 0, Y.irez = 0, Y.d2201 = 0, Y.d2211 = 0, Y.d3210 = 0, Y.d3222 = 0, Y.d4410 = 0, Y.d4422 = 0, Y.d5220 = 0, Y.d5232 = 0, Y.d5421 = 0, Y.d5433 = 0, Y.dedt = 0, Y.del1 = 0, Y.del2 = 0, Y.del3 = 0, Y.didt = 0, Y.dmdt = 0, Y.dnodt = 0, Y.domdt = 0, Y.e3 = 0, Y.ee2 = 0, Y.peo = 0, Y.pgho = 0, Y.pho = 0, Y.pinco = 0, Y.plo = 0, Y.se2 = 0, Y.se3 = 0, Y.sgh2 = 0, Y.sgh3 = 0, Y.sgh4 = 0, Y.sh2 = 0, Y.sh3 = 0, Y.si2 = 0, Y.si3 = 0, Y.sl2 = 0, Y.sl3 = 0, Y.sl4 = 0, Y.gsto = 0, Y.xfact = 0, Y.xgh2 = 0, Y.xgh3 = 0, Y.xgh4 = 0, Y.xh2 = 0, Y.xh3 = 0, Y.xi2 = 0, Y.xi3 = 0, Y.xl2 = 0, Y.xl3 = 0, Y.xl4 = 0, Y.xlamo = 0, Y.zmol = 0, Y.zmos = 0, Y.atime = 0, Y.xli = 0, Y.xni = 0, Y.bstar = a, Y.ecco = o, Y.argpo = s, Y.inclo = c, Y.mo = l, Y.no = u, Y.nodeo = d, Y.operationmode = n;
	var Me = 78 / v + 1, Ne = 42 / v, Pe = Ne * Ne * Ne * Ne;
	Y.init = "y", Y.t = 0;
	var X = le({
		satn: r,
		ecco: Y.ecco,
		epoch: i,
		inclo: Y.inclo,
		no: Y.no,
		method: Y.method,
		opsmode: Y.operationmode
	}), Fe = X.ao, Ie = X.con42, Z = X.cosio, Le = X.cosio2, Re = X.eccsq, ze = X.omeosq, Be = X.posq, Ve = X.rp, He = X.rteosq, Ue = X.sinio;
	if (Y.no = X.no, Y.con41 = X.con41, Y.gsto = X.gsto, Y.a = (Y.no * x) ** (-2 / 3), Y.alta = Y.a * (1 + Y.ecco) - 1, Y.altp = Y.a * (1 - Y.ecco) - 1, Y.error = 0, ze >= 0 || Y.no >= 0) {
		if (Y.isimp = 0, Ve < 220 / v + 1 && (Y.isimp = 1), F = Me, fe = Pe, A = (Ve - 1) * v, A < 156) {
			F = A - 78, A < 98 && (F = 20);
			var We = (120 - F) / v;
			fe = We * We * We * We, F = F / v + 1;
		}
		j = 1 / Be, J = 1 / (Fe - F), Y.eta = Fe * Y.ecco * J, T = Y.eta * Y.eta, S = Y.ecco * Y.eta, de = Math.abs(1 - T), h = fe * J ** 4, g = h / de ** 3.5, te = g * Y.no * (Fe * (1 + 1.5 * T + S * (4 + T)) + .375 * re * J / de * Y.con41 * (8 + 3 * T * (8 + T))), Y.cc1 = Y.bstar * te, m = 0, Y.ecco > 1e-4 && (m = -2 * h * J * C * Y.no * Ue / Y.ecco), Y.x1mth2 = 1 - Le, Y.cc4 = 2 * Y.no * g * Fe * ze * (Y.eta * (2 + .5 * T) + Y.ecco * (.5 + 2 * T) - re * J / (Fe * de) * (-3 * Y.con41 * (1 - 2 * S + T * (1.5 - .5 * S)) + .75 * Y.x1mth2 * (2 * T - S * (1 + T)) * Math.cos(2 * Y.argpo))), Y.cc5 = 2 * g * Fe * ze * (1 + 2.75 * (T + S) + S * T), _ = Le * Le, ve = 1.5 * re * j * Y.no, ye = .5 * ve * re * j, be = -.46875 * ie * j * j * Y.no, Y.mdot = Y.no + .5 * ve * He * Y.con41 + .0625 * ye * He * (13 - 78 * Le + 137 * _), Y.argpdot = -.5 * ve * Ie + .0625 * ye * (7 - 114 * Le + 395 * _) + be * (3 - 36 * Le + 49 * _), Se = -ve * Z, Y.nodedot = Se + (.5 * ye * (4 - 19 * Le) + 2 * be * (3 - 7 * Le)) * Z, xe = Y.argpdot + Y.nodedot, Y.omgcof = Y.bstar * m * Math.cos(Y.argpo), Y.xmcof = 0, Y.ecco > 1e-4 && (Y.xmcof = -w * h * Y.bstar / S), Y.nodecf = 3.5 * ze * Se * Y.cc1, Y.t2cof = 1.5 * Y.cc1, Y.xlcof = Math.abs(Z + 1) > 15e-13 ? -.25 * C * Ue * (3 + 5 * Z) / (1 + Z) : -.25 * C * Ue * (3 + 5 * Z) / je, Y.aycof = -.5 * C * Ue;
		var Ge = 1 + Y.eta * Math.cos(Y.mo);
		if (Y.delmo = Ge * Ge * Ge, Y.sinmao = Math.sin(Y.mo), Y.x7thm1 = 7 * Le - 1, 2 * ne / Y.no >= 225) {
			Y.method = "d", Y.isimp = 1, ge = 0, O = Y.inclo;
			var Q = oe({
				epoch: i,
				ep: Y.ecco,
				argpp: Y.argpo,
				tc: ge,
				inclp: Y.inclo,
				nodep: Y.nodeo,
				np: Y.no,
				e3: Y.e3,
				ee2: Y.ee2,
				peo: Y.peo,
				pgho: Y.pgho,
				pho: Y.pho,
				pinco: Y.pinco,
				plo: Y.plo,
				se2: Y.se2,
				se3: Y.se3,
				sgh2: Y.sgh2,
				sgh3: Y.sgh3,
				sgh4: Y.sgh4,
				sh2: Y.sh2,
				sh3: Y.sh3,
				si2: Y.si2,
				si3: Y.si3,
				sl2: Y.sl2,
				sl3: Y.sl3,
				sl4: Y.sl4,
				xgh2: Y.xgh2,
				xgh3: Y.xgh3,
				xgh4: Y.xgh4,
				xh2: Y.xh2,
				xh3: Y.xh3,
				xi2: Y.xi2,
				xi3: Y.xi3,
				xl2: Y.xl2,
				xl3: Y.xl3,
				xl4: Y.xl4,
				zmol: Y.zmol,
				zmos: Y.zmos
			});
			Y.e3 = Q.e3, Y.ee2 = Q.ee2, Y.peo = Q.peo, Y.pgho = Q.pgho, Y.pho = Q.pho, Y.pinco = Q.pinco, Y.plo = Q.plo, Y.se2 = Q.se2, Y.se3 = Q.se3, Y.sgh2 = Q.sgh2, Y.sgh3 = Q.sgh3, Y.sgh4 = Q.sgh4, Y.sh2 = Q.sh2, Y.sh3 = Q.sh3, Y.si2 = Q.si2, Y.si3 = Q.si3, Y.sl2 = Q.sl2, Y.sl3 = Q.sl3, Y.sl4 = Q.sl4, p = Q.sinim, f = Q.cosim, y = Q.em, b = Q.emsq, M = Q.s1, N = Q.s2, pe = Q.s3, P = Q.s4, me = Q.s5, I = Q.ss1, L = Q.ss2, R = Q.ss3, z = Q.ss4, B = Q.ss5, V = Q.sz1, H = Q.sz3, U = Q.sz11, W = Q.sz13, G = Q.sz21, K = Q.sz23, q = Q.sz31, he = Q.sz33, Y.xgh2 = Q.xgh2, Y.xgh3 = Q.xgh3, Y.xgh4 = Q.xgh4, Y.xh2 = Q.xh2, Y.xh3 = Q.xh3, Y.xi2 = Q.xi2, Y.xi3 = Q.xi3, Y.xl2 = Q.xl2, Y.xl3 = Q.xl3, Y.xl4 = Q.xl4, Y.zmol = Q.zmol, Y.zmos = Q.zmos, ce = Q.nm, Ce = Q.z1, we = Q.z3, Te = Q.z11, Ee = Q.z13, De = Q.z21, Oe = Q.z23, ke = Q.z31, Ae = Q.z33;
			var Ke = ae(Y, {
				inclo: O,
				init: Y.init,
				ep: Y.ecco,
				inclp: Y.inclo,
				nodep: Y.nodeo,
				argpp: Y.argpo,
				mp: Y.mo,
				opsmode: Y.operationmode
			});
			Y.ecco = Ke.ep, Y.inclo = Ke.inclp, Y.nodeo = Ke.nodep, Y.argpo = Ke.argpp, Y.mo = Ke.mp, E = 0, D = 0, k = 0;
			var $ = se({
				cosim: f,
				emsq: b,
				argpo: Y.argpo,
				s1: M,
				s2: N,
				s3: pe,
				s4: P,
				s5: me,
				sinim: p,
				ss1: I,
				ss2: L,
				ss3: R,
				ss4: z,
				ss5: B,
				sz1: V,
				sz3: H,
				sz11: U,
				sz13: W,
				sz21: G,
				sz23: K,
				sz31: q,
				sz33: he,
				t: Y.t,
				tc: ge,
				gsto: Y.gsto,
				mo: Y.mo,
				mdot: Y.mdot,
				no: Y.no,
				nodeo: Y.nodeo,
				nodedot: Y.nodedot,
				xpidot: xe,
				z1: Ce,
				z3: we,
				z11: Te,
				z13: Ee,
				z21: De,
				z23: Oe,
				z31: ke,
				z33: Ae,
				ecco: Y.ecco,
				eccsq: Re,
				em: y,
				argpm: E,
				inclm: O,
				mm: k,
				nm: ce,
				nodem: D,
				irez: Y.irez,
				atime: Y.atime,
				d2201: Y.d2201,
				d2211: Y.d2211,
				d3210: Y.d3210,
				d3222: Y.d3222,
				d4410: Y.d4410,
				d4422: Y.d4422,
				d5220: Y.d5220,
				d5232: Y.d5232,
				d5421: Y.d5421,
				d5433: Y.d5433,
				dedt: Y.dedt,
				didt: Y.didt,
				dmdt: Y.dmdt,
				dnodt: Y.dnodt,
				domdt: Y.domdt,
				del1: Y.del1,
				del2: Y.del2,
				del3: Y.del3,
				xfact: Y.xfact,
				xlamo: Y.xlamo,
				xli: Y.xli,
				xni: Y.xni
			});
			Y.irez = $.irez, Y.atime = $.atime, Y.d2201 = $.d2201, Y.d2211 = $.d2211, Y.d3210 = $.d3210, Y.d3222 = $.d3222, Y.d4410 = $.d4410, Y.d4422 = $.d4422, Y.d5220 = $.d5220, Y.d5232 = $.d5232, Y.d5421 = $.d5421, Y.d5433 = $.d5433, Y.dedt = $.dedt, Y.didt = $.didt, Y.dmdt = $.dmdt, Y.dnodt = $.dnodt, Y.domdt = $.domdt, Y.del1 = $.del1, Y.del2 = $.del2, Y.del3 = $.del3, Y.xfact = $.xfact, Y.xlamo = $.xlamo, Y.xli = $.xli, Y.xni = $.xni;
		}
		Y.isimp !== 1 && (ee = Y.cc1 * Y.cc1, Y.d2 = 4 * Fe * J * ee, _e = Y.d2 * J * Y.cc1 / 3, Y.d3 = (17 * Fe + F) * _e, Y.d4 = .5 * _e * Fe * J * (221 * Fe + 31 * F) * Y.cc1, Y.t3cof = Y.d2 + 2 * ee, Y.t4cof = .25 * (3 * Y.d3 + Y.cc1 * (12 * Y.d2 + 10 * ee)), Y.t5cof = .2 * (3 * Y.d4 + 12 * Y.cc1 * Y.d3 + 6 * Y.d2 * Y.d2 + 15 * ee * (2 * Y.d2 + ee)));
	}
	ue(Y, 0), Y.init = "n";
}
function fe(e, t) {
	var n = "i", r = 0, i = e.substring(2, 7), a = parseInt(e.substring(18, 20), 10), o = parseFloat(e.substring(20, 32)), s = parseFloat(e.substring(33, 43)), c = parseFloat(`${e.substring(44, 45)}.${e.substring(45, 50)}E${e.substring(50, 52)}`), l = parseFloat(`${e.substring(53, 54)}.${e.substring(54, 59)}E${e.substring(59, 61)}`), u = parseFloat(t.substring(8, 16)) * g, d = parseFloat(t.substring(17, 25)) * g, f = parseFloat(`.${t.substring(26, 33).replace(/\s/g, "0")}`), p = parseFloat(t.substring(34, 42)) * g, ee = parseFloat(t.substring(43, 51)) * g, te = parseFloat(t.substring(52, 63)) / T, m = a < 57 ? a + 2e3 : a + 1900, ne = E(m, o), h = ne.mon, _ = ne.day, v = ne.hr, y = ne.minute, b = ne.sec, x = {
		error: r,
		satnum: i,
		epochyr: a,
		epochdays: o,
		ndot: s,
		nddot: c,
		bstar: l,
		inclo: u,
		nodeo: d,
		ecco: f,
		argpo: p,
		mo: ee,
		no: te,
		jdsatepoch: O(m, h, _, v, y, b)
	};
	return de(x, {
		opsmode: n,
		satn: x.satnum,
		epoch: x.jdsatepoch - 2433281.5,
		xbstar: x.bstar,
		xecco: x.ecco,
		xargpo: x.argpo,
		xinclo: x.inclo,
		xmo: x.mo,
		xno: x.no,
		xnodeo: x.nodeo
	}), x;
}
var M = {
	iss: 1,
	"earth-obs": 10,
	gnss: 8
}, N = ["gps-ops", "galileo"], pe = 25544, P = [
	40697,
	42063,
	60989,
	41335,
	43437,
	42969,
	39084,
	49260
], me = M.gnss / N.length;
function F(e) {
	let t = e.split(/\r?\n/).map((e) => e.trimEnd()).filter(Boolean), n = [];
	for (let e = 0; e + 2 < t.length; e++) t[e + 1].startsWith("1 ") && t[e + 2].startsWith("2 ") && !t[e].startsWith("1 ") && !t[e].startsWith("2 ") && (n.push([
		t[e].trim(),
		t[e + 1],
		t[e + 2]
	]), e += 2);
	return n;
}
function I(e, t) {
	let n = [];
	for (let [r, i, a] of e) try {
		let e = fe(i, a);
		n.push({
			id: Number(i.slice(2, 7)),
			name: r,
			group: t(r, Number(i.slice(2, 7))),
			line1: i,
			line2: a,
			epoch: /* @__PURE__ */ new Date((e.jdsatepoch - 2440587.5) * 864e5)
		});
	} catch {}
	return n;
}
function L(e, t) {
	return e.length <= t ? e : Array.from({ length: t }, (n, r) => e[Math.floor(r * e.length / t)]);
}
var R = {
	text: "Orbital data: CelesTrak",
	licence: "CelesTrak, used with the maintainer's written permission",
	url: "https://celestrak.org/",
	attribution: "Orbital data: CelesTrak (positions propagated from the elements, estimated)"
};
function z(e = {}) {
	return {
		id: "satellites",
		kind: "estimated",
		tier: "A",
		delivery: "pull",
		access: "proxy",
		refreshSeconds: 7200,
		credit: R,
		async read(t, n) {
			let r = e.proxy ?? "";
			if (!r) return null;
			let i = e.fetch ?? ((e) => fetch(e)), a = [
				"stations",
				"resource",
				...N
			], o = await Promise.all(a.map(async (e) => {
				try {
					let t = await i(`${r.replace(/\/$/, "")}/live/satellites?set=${e}`);
					return t.ok ? {
						set: e,
						tle: F(await t.text())
					} : null;
				} catch {
					return null;
				}
			})), s = [];
			for (let e of o) e && (e.set === "stations" ? s.push(...I(e.tle, () => "iss").filter((e) => e.id === pe)) : e.set === "resource" ? s.push(...L(I(e.tle, () => "earth-obs").filter((e) => P.includes(e.id)), M["earth-obs"])) : s.push(...L(I(e.tle, () => "gnss"), me)));
			if (!s.length) return null;
			let c = n ?? (e.now ?? (() => /* @__PURE__ */ new Date()))(), l = s.filter((e) => Math.abs(c.getTime() - e.epoch.getTime()) <= 2592e5);
			return l.length ? {
				readAt: (e.now ?? (() => /* @__PURE__ */ new Date()))(),
				items: l,
				source: "satellites"
			} : null;
		}
	};
}
var B = [
	-60,
	-30,
	0,
	30,
	60
], V = [
	-150,
	-90,
	-30,
	30,
	90,
	150
];
B.flatMap((e) => V.map((t) => [e, t]));
function H(e) {
	return {
		type: "FeatureCollection",
		features: e.map((e) => {
			let t = Math.min(14, 2 + e.speed * .9), n = (e.dir + 180) % 360 * Math.PI / 180, r = Math.max(-85, Math.min(85, e.lat + t * Math.cos(n))), i = e.lng + t * Math.sin(n) / Math.max(.2, Math.cos(e.lat * Math.PI / 180));
			return {
				type: "Feature",
				properties: {
					speed: e.speed,
					dir: e.dir
				},
				geometry: {
					type: "LineString",
					coordinates: [[e.lng, e.lat], [i, r]]
				}
			};
		})
	};
}
var U = {
	aircraft: 900,
	fires: 2e3,
	air: 4e3,
	ships: 600
}, W = [
	"europe",
	"north-america-east",
	"north-america-west",
	"east-asia",
	"middle-east-south-asia",
	"oceania"
], G = (e) => typeof e == "number" && Number.isFinite(e), K = (e) => G(e) ? e : null, q = (e, t) => G(e) && G(t) && Math.abs(e) <= 90 && Math.abs(t) <= 180, he = (e) => {
	let t = e?.p;
	return Array.isArray(t) ? t.filter(Array.isArray) : [];
};
function ge(e, t) {
	return e.length <= t ? e : Array.from({ length: t }, (n, r) => e[Math.floor(r * e.length / t)]);
}
var _e = (e) => he(e).flatMap((e) => q(e[0], e[1]) ? [{
	lat: e[0],
	lng: e[1],
	track: K(e[2]),
	altFt: K(e[3])
}] : []), ve = (e) => he(e).flatMap((e) => q(e[0], e[1]) && (e[3] === "h" || e[3] === "n") && typeof e[4] == "string" ? [{
	lat: e[0],
	lng: e[1],
	frp: K(e[2]),
	conf: e[3],
	time: e[4]
}] : []), ye = (e) => he(e).flatMap((e) => q(e[0], e[1]) && G(e[2]) && e[2] >= 0 && G(e[3]) ? [{
	lat: e[0],
	lng: e[1],
	pm25: e[2],
	n: e[3]
}] : []), be = (e) => he(e).flatMap((e) => q(e[0], e[1]) ? [{
	lat: e[0],
	lng: e[1],
	cog: K(e[2]),
	sog: K(e[3])
}] : []), J = (e, t) => ge(e, t < 3 ? 300 : t < 6 ? 600 : U.aircraft), xe = (e, t) => ge(e, t < 4 ? 200 : t < 7 ? 400 : U.ships), Se = (e, t) => e.slice(0, t < 3 ? 800 : U.fires);
async function Ce(e, t) {
	let n = e.proxy ?? "";
	if (!n) return null;
	let r = e.fetch ?? ((e) => fetch(e));
	try {
		let e = await r(`${n.replace(/\/$/, "")}/live/${t}`);
		return e.ok ? await e.json() : null;
	} catch {
		return null;
	}
}
var we = (e) => (e.now ?? (() => /* @__PURE__ */ new Date()))();
function Te(e = {}) {
	return {
		id: "aircraft",
		kind: "measured",
		tier: "B",
		delivery: "pull",
		access: "proxy",
		refreshSeconds: 1200,
		credit: {
			text: "Aircraft: adsb.lol (current positions of a sample of regions, no identity, no history)",
			licence: "ODbL 1.0; commercial use not yet confirmed by the maintainers",
			url: "https://www.adsb.lol/",
			attribution: "Contains information from adsb.lol, made available under the ODbL"
		},
		async read(t, n) {
			if (n) return null;
			let r = await Promise.all(W.map((t) => Ce(e, `aircraft?cell=${t}`)));
			if (r.every((e) => e === null)) return null;
			let i = ge(r.flatMap((e) => e ? _e(e) : []).sort((e, t) => e.lat - t.lat || e.lng - t.lng), U.aircraft);
			return {
				readAt: we(e),
				items: i,
				source: "aircraft"
			};
		}
	};
}
function Ee(e = {}) {
	return {
		id: "fires",
		kind: "measured",
		tier: "A",
		delivery: "pull",
		access: "proxy",
		refreshSeconds: 900,
		credit: {
			text: "Active fires: NASA FIRMS (VIIRS hotspots of the past 24 h, detected hotspots, not confirmed fires)",
			licence: "NASA Earthdata data use policy (open, acknowledgment asked)",
			url: "https://www.earthdata.nasa.gov/data/tools/firms",
			attribution: "We acknowledge the use of data and/or imagery from NASA's Fire Information for Resource Management System (FIRMS)"
		},
		async read(t, n) {
			if (n) return null;
			let r = await Ce(e, "fires?product=viirs");
			return r === null ? null : {
				readAt: we(e),
				items: ve(r).slice(0, U.fires),
				source: "fires"
			};
		}
	};
}
function De(e = {}) {
	return {
		id: "air",
		kind: "measured",
		tier: "B",
		delivery: "pull",
		access: "proxy",
		refreshSeconds: 600,
		credit: {
			text: "Air (PM2.5): Sensor.Community, citizen sensors, not official (median of the outdoor sensors in each 1 degree cell, three or more)",
			licence: "Database Contents License 1.0 as linked by the source; data terms not yet confirmed on the source",
			url: "https://sensor.community/",
			attribution: "Air: Sensor.Community contributors (citizen sensors, not official)"
		},
		async read(t, n) {
			if (n) return null;
			let r = await Ce(e, "air");
			return r === null ? null : {
				readAt: we(e),
				items: ye(r).slice(0, U.air),
				source: "air"
			};
		}
	};
}
function Oe(e = {}) {
	return {
		id: "ships",
		kind: "measured",
		tier: "A",
		delivery: "pull",
		access: "proxy",
		refreshSeconds: 60,
		credit: {
			text: "Ships: Fintraffic / digitraffic.fi AIS, Finnish waters only (current positions, no names, no history)",
			licence: "CC BY 4.0",
			url: "https://www.digitraffic.fi/en/terms-of-service/",
			attribution: "Source: Fintraffic / digitraffic.fi, license CC 4.0 BY (AIS, Finnish waters only)"
		},
		async read(t, n) {
			if (n) return null;
			let r = await Ce(e, "ships");
			return r === null ? null : {
				readAt: we(e),
				items: be(r).slice(0, U.ships),
				source: "ships"
			};
		}
	};
}
var ke = (e, t, n, r = e) => ({
	text: e,
	licence: t,
	url: n,
	attribution: r
}), Ae = "NASA Global Imagery Browse Services (GIBS), part of NASA's Earth Science Data and Information System (ESDIS)", je = "Night lights: NASA Black Marble (GIBS)";
function Y(e = {}) {
	return {
		id: "quakes",
		kind: "measured",
		tier: "A",
		delivery: "pull",
		access: "direct",
		refreshSeconds: 300,
		credit: ke("Earthquakes: USGS Earthquake Hazards Program", "US government, public domain", "https://earthquake.usgs.gov/"),
		async read(t, n) {
			let r = e.fetch ?? fetch;
			try {
				let t = await r(te(n));
				if (!t.ok) return null;
				let i = await t.json();
				return {
					readAt: (e.now ?? (() => /* @__PURE__ */ new Date()))(),
					items: m(i.features ?? [], n),
					source: "quakes"
				};
			} catch {
				return null;
			}
		}
	};
}
function Me(e, t = {}) {
	return {
		id: "arcgis",
		key: e.url,
		kind: "measured",
		tier: e.tier,
		delivery: "pull",
		access: "direct",
		refreshSeconds: 60,
		bbox: !0,
		credit: e.credit,
		async read(r) {
			try {
				let i = await n(e.url, r.bbox, { outFields: e.outFields }, {
					fetch: t.fetch,
					timeoutMs: t.timeoutMs
				});
				return {
					readAt: (t.now ?? (() => /* @__PURE__ */ new Date()))(),
					items: (e.shape ? e.shape(i) : i).features,
					source: "arcgis"
				};
			} catch {
				return null;
			}
		}
	};
}
var Ne = [
	{
		id: "basemap",
		kind: "measured",
		tier: "A",
		delivery: "tiles",
		access: "direct",
		refreshSeconds: 0,
		bbox: !0,
		credit: ke("Map data: OpenStreetMap contributors, tiles by OpenFreeMap", "ODbL 1.0", "https://openfreemap.org/")
	},
	{
		id: "terrain",
		kind: "measured",
		tier: "A",
		delivery: "tiles",
		access: "direct",
		refreshSeconds: 0,
		bbox: !0,
		credit: ke("Terrain tiles: AWS Open Data", "Open data, with attribution", "https://registry.opendata.aws/terrain-tiles/")
	},
	{
		id: "night-lights",
		kind: "measured",
		tier: "A",
		delivery: "tiles",
		access: "direct",
		refreshSeconds: 0,
		bbox: !0,
		credit: ke(`Night lights: NASA Black Marble, ${Ae}`, "NASA Earthdata data use policy (open, citation encouraged)", "https://www.earthdata.nasa.gov/learn/use-data/data-use-policy", je)
	},
	{
		id: "daily-imagery",
		kind: "measured",
		tier: "A",
		delivery: "tiles",
		access: "direct",
		refreshSeconds: 0,
		bbox: !0,
		credit: ke(`Daily imagery: NASA MODIS Terra, ${Ae}`, "NASA Earthdata data use policy (open, citation encouraged)", "https://www.earthdata.nasa.gov/learn/use-data/data-use-policy", `Daily imagery: NASA MODIS Terra via ${Ae}`)
	},
	Y(),
	z(),
	Te(),
	Ee(),
	De(),
	Oe(),
	{
		id: "arcgis",
		kind: "measured",
		tier: "D",
		delivery: "pull",
		access: "direct",
		refreshSeconds: 60,
		bbox: !0,
		credit: ke("Public ArcGIS layers: the publisher named on each layer", "Per layer (the place file says it)", "https://developers.arcgis.com/rest/")
	}
], Pe = (e) => Ne.find((t) => t.id === e), X = /* @__PURE__ */ new Map();
async function Fe(e, t, n, r = () => /* @__PURE__ */ new Date()) {
	if (!e.read) return null;
	let i = `${e.id}|${e.key ?? e.credit.url}|${t.bbox.join(",")}|${n ? n.toISOString() : "live"}`, a = r().getTime(), o = X.get(i);
	if (o && a - o.at < e.refreshSeconds * 1e3) return o.snap;
	let s = await e.read(t, n);
	return d(e.id, s !== null, r()), X.set(i, {
		at: a,
		snap: s
	}), s;
}
export { J as a, H as c, s as d, Fe as i, f as l, Me as n, Se as o, Pe as r, xe as s, je as t, d as u };
