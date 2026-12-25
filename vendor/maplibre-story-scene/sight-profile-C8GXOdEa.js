var e = {
	curvature: .85714,
	earthR: 6371e3,
	step: 15,
	targetClear: 45
}, t = (e, t, n, r) => [(e - n) * 111320 * Math.cos(r * Math.PI / 180), (t - r) * 110574];
function n(n, r, i, a, o) {
	let [s, c] = t(a[0], a[1], r[0], r[1]), l = Math.hypot(s, c);
	if (l <= e.step) return {
		seen: !0,
		blockedAt: null,
		dist: l
	};
	let u = (t) => e.curvature * t * t / (2 * e.earthR), d = n(r[0], r[1]) + i, f = (n(a[0], a[1]) + o - u(l) - d) / l, p = Math.floor((l - e.targetClear) / e.step);
	for (let t = 1; t <= p; t++) {
		let i = t * e.step, o = i / l;
		if ((n(r[0] + (a[0] - r[0]) * o, r[1] + (a[1] - r[1]) * o) - u(i) - d) / i > f) return {
			seen: !1,
			blockedAt: i,
			dist: l
		};
	}
	return {
		seen: !0,
		blockedAt: null,
		dist: l
	};
}
var r = (e, t, n) => e * 256 + t + n / 256 - 32768;
function i(r, i, a, o, s) {
	let c = n(r, i, a, o, s), [l, u] = t(o[0], o[1], i[0], i[1]), d = Math.hypot(l, u), f = (t) => e.curvature * t * t / (2 * e.earthR), p = r(i[0], i[1]) + a, m = r(o[0], o[1]) + s - f(d), h = [...Array.from({ length: Math.floor(d / e.step) + 1 }, (t, n) => n * e.step), d].filter((e, t, n) => t === 0 || e > n[t - 1] + 1e-6), g = [], _ = [], v = [];
	for (let e of h) {
		let t = e / d;
		g.push(Math.round(e) / 1e3), _.push(Math.round((r(i[0] + (o[0] - i[0]) * t, i[1] + (o[1] - i[1]) * t) - f(e)) * 10) / 10), v.push(Math.round((p + (m - p) * e / d) * 10) / 10);
	}
	return {
		result: c,
		km: g,
		ground: _,
		sight: v
	};
}
var a = /* @__PURE__ */ new Map();
function o(e, t) {
	let n = a, i = (i, a) => {
		let o = `${e}|${t}|${i}/${a}`;
		return n.has(o) || n.set(o, fetch(e.replace("{z}", String(t)).replace("{x}", String(i)).replace("{y}", String(a))).then((e) => e.ok ? e.blob() : null).then(async (e) => {
			if (!e) return null;
			let t = await createImageBitmap(e), n = new OffscreenCanvas(t.width, t.height).getContext("2d");
			n.drawImage(t, 0, 0);
			let i = n.getImageData(0, 0, t.width, t.height).data, a = new Float32Array(t.width * t.height);
			for (let e = 0; e < a.length; e++) a[e] = r(i[e * 4], i[e * 4 + 1], i[e * 4 + 2]);
			return a;
		}).catch(() => null)), n.get(o);
	}, o = 2 ** t, s = (e, t) => {
		let n = t * Math.PI / 180;
		return [(e + 180) / 360 * o * 256, (1 - Math.log(Math.tan(n) + 1 / Math.cos(n)) / Math.PI) / 2 * o * 256];
	};
	return async (e, t) => {
		let [n, r] = s(e[0], e[1]), [a, o] = s(t[0], t[1]), c = /* @__PURE__ */ new Map(), l = [];
		for (let e = Math.floor(Math.min(n, a) / 256) - 1; e <= Math.floor(Math.max(n, a) / 256) + 1; e++) for (let t = Math.floor(Math.min(r, o) / 256) - 1; t <= Math.floor(Math.max(r, o) / 256) + 1; t++) l.push([e, t]);
		(await Promise.all(l.map(([e, t]) => i(e, t)))).forEach((e, t) => c.set(`${l[t][0]}/${l[t][1]}`, e));
		let u = (e, t) => {
			let n = c.get(`${Math.floor(e / 256)}/${Math.floor(t / 256)}`);
			return n ? n[Math.floor(t) % 256 * 256 + Math.floor(e) % 256] : NaN;
		};
		return (e, t) => {
			let [n, r] = s(e, t), i = Math.floor(n - .5), a = Math.floor(r - .5), o = n - .5 - i, c = r - .5 - a;
			return (u(i, a) * (1 - o) + u(i + 1, a) * o) * (1 - c) + (u(i, a + 1) * (1 - o) + u(i + 1, a + 1) * o) * c;
		};
	};
}
var s = /* @__PURE__ */ new Map();
function c(e, t, n = 12) {
	let r = e.viewpoints?.[0], a = r?.probes?.find((e) => e.id === t), c = e.sources.terrain;
	if (!r || !a || c?.kind !== "raster-dem") return Promise.resolve(null);
	let l = `${e.id}|${t}|${n}|${r.lon},${r.lat},${r.height}|${a.lon},${a.lat},${a.height}`;
	if (!s.has(l)) {
		let e = [r.lon, r.lat], t = [a.lon, a.lat];
		s.set(l, o(c.url, n)(e, t).then((n) => i(n, e, r.height, t, a.height)).catch(() => null));
	}
	return s.get(l);
}
function l(e, t) {
	return {
		id: e,
		kind: "profile",
		form: "profile",
		unit: "m",
		x: t.km,
		values: t.ground,
		values2: t.sight,
		label: {
			en: "Bare ground from the belvedere to West City Tower, and the line of sight",
			ro: "Pământ gol de pe belvedere la West City Tower, și linia privirii"
		},
		label2: {
			en: "the line of sight (the cyan scan)",
			ro: "linia privirii (scanul cyan)"
		},
		note: {
			en: "bare ground · Terrain Tiles · the curvature included",
			ro: "pământ gol · Terrain Tiles · cu curbura Pământului"
		}
	};
}
export { c as computeSight, o as groundReader, l as sightSeries };
