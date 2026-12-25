var e = 1.2, t = .6, n = .4, r = (e) => Math.min(1, Math.max(0, e)), i = (e) => {
	let t = r(e);
	return t * t * (3 - 2 * t);
};
function a(a, o, s = !1, c = "en") {
	let l = 0;
	for (let u = 0; u < a.steps.length; u++) {
		let d = a.steps[u].duration;
		if (o < l + d || u === a.steps.length - 1) {
			let f = o - l, p = a.steps[u].spotlight, m = a.steps[u - 1]?.spotlight, h = 0, g = null, _ = 0;
			p?.stops && f >= p.stops.at ? h = s ? 1 : i((f - p.stops.at) / p.stops.in) : m?.stops && m.stops.out > 0 && f < m.stops.out && (h = s ? 1 : 1 - i(f / m.stops.out)), p?.mode && f >= p.mode.at ? (g = p.mode.name, _ = s ? 1 : i((f - p.mode.at) / p.mode.in)) : m?.mode && m.mode.out > 0 && f < m.mode.out && (g = m.mode.name, _ = s ? 0 : 1 - i(f / m.mode.out));
			let v = 0;
			p?.cell && f >= p.cell.at && f < p.cell.to && (v = s ? 1 : Math.min(1, (f - p.cell.at) / n, (p.cell.to - f) / n));
			let y = 0, b = 0, x = a.steps[u + 1]?.spotlight?.area;
			if (p?.area && f >= p.area.at && f < p.area.to) {
				let e = m?.area && p.area.at <= 0 ? 1 : (f - p.area.at) / t, n = x && x.at <= 0 && p.area.to >= d - 1e-6 ? 1 : (p.area.to - f) / t;
				y = s ? 1 : Math.max(0, Math.min(1, e, n));
				let r = p.area.dim ?? .35, i = m?.area && p.area.at <= 0 ? m.area.dim ?? .35 : r;
				b = s ? r : i + (r - i) * Math.min(1, Math.max(0, f / t));
			}
			let S, C;
			if (p?.rings) {
				let e = m?.rings?.show ?? [], t = p.rings.hide === void 0 ? 1 : 1 - Math.min(1, Math.max(0, (f - p.rings.hide) / 1));
				S = {
					o: [],
					d: [],
					...p.rings.lines === !1 ? { lines: !1 } : {}
				}, p.rings.show.forEach((n, r) => {
					let i = n === null ? 0 : n < 0 ? e[r] !== null && e[r] !== void 0 ? 1 : Math.min(1, f / 1) : Math.min(1, Math.max(0, (f - n) / 1));
					S.o.push((s ? n === null ? 0 : 1 : i) * t), S.d.push(n === null ? 0 : n < 0 && e[r] !== null && e[r] !== void 0 || s ? 1 : i);
				}), C = 1 - t;
			}
			let w;
			if (p?.outlines?.length) {
				let e = p.outlines.filter((e) => s || f >= e.at), n = e.length ? e.reduce((e, t) => t.at > e.at ? t : e) : null, r = a.steps[u].chartMorph?.lit, i = r ? s ? void 0 : r.filter((e) => f >= e.at).pop()?.names ?? [] : void 0;
				w = e.map((e) => {
					let r = e.to ?? d, a = s ? 1 : Math.max(0, Math.min(1, (f - e.at) / t, (r - f) / t)), o = i && e.name ? i.includes(e.name) : e === n;
					return {
						ring: e.ring,
						colour: e.colour,
						o: a,
						draw: s ? 1 : Math.min(1, Math.max(0, (f - e.at) / 1)),
						newest: o,
						...e.name ? { name: e.name } : {},
						...e.label ? { label: e.label } : {},
						...e.note ? { note: e.note[c] } : {}
					};
				}).filter((e) => e.o > 0), w.length || (w = void 0);
			}
			let T, E = p?.reach;
			if (E && (s || f >= E.at)) {
				let n = (e) => Math.round(r(e) * 50) / 50, i = s ? 1 : n(Math.min((f - E.at) / t, ((E.to ?? d) - f) / t)), a = s ? 1 : n((f - E.farAt) / t), o = s || f < E.farAt ? 0 : Math.round(Math.exp(-(f - E.farAt) / .5) * 50) / 50, l = E.line && (s || f >= E.line.at) ? {
					from: E.line.from,
					to: E.line.to,
					draw: s ? 1 : n((f - E.line.at) / e),
					...E.line.text ? { text: E.line.text[c] } : {},
					textO: s ? 1 : n((f - E.line.at - e) / t)
				} : void 0, u = (e) => [e.reduce((e, t) => e + t[0], 0) / e.length, e.reduce((e, t) => e + t[1], 0) / e.length], p = u(E.far[0] ?? [[0, 0]]), m = Math.cos(p[1] * Math.PI / 180), h = E.far.map((e) => {
					let t = u(e);
					return Math.hypot((t[0] - p[0]) * m, t[1] - p[1]);
				}), g = Math.max(1e-9, ...h), _ = E.far.map((e, t) => {
					let r = E.heroAt === void 0 ? E.farAt : t === 0 ? E.heroAt : E.farAt + (E.ripple ?? 0) * (h[t] / g);
					return s ? {
						o: 1,
						h: 0
					} : {
						o: n((f - r) / .4),
						h: f < r ? 0 : Math.round(Math.exp(-(f - r) / .5) * 20) / 20
					};
				});
				i > 0 && (T = {
					o: i,
					stops: E.stops,
					radius: E.radius,
					far: E.far,
					farO: E.heroAt !== void 0 && !s ? n((f - E.heroAt) / .4) : a,
					halo: o,
					cells: _,
					colour: E.colour,
					...l ? { line: l } : {}
				});
			}
			return S || w || T ? {
				stops: h,
				mode: g,
				k: _,
				...T ? { reach: T } : {},
				...v > 0 ? {
					cell: v,
					ring: p.cell.ring
				} : {},
				...y > 0 ? {
					area: y,
					areaRing: p.area.ring,
					areaDim: b,
					areaHatch: !!p.area.hatch,
					areaDraw: s ? 1 : Math.min(1, Math.max(0, (f - p.area.at) / 1))
				} : {},
				...S ? {
					rings: S,
					cells: C
				} : {},
				...w ? { outlines: w } : {}
			} : v > 0 || y > 0 ? {
				stops: h,
				mode: g,
				k: _,
				...v > 0 ? {
					cell: v,
					ring: p.cell.ring
				} : {},
				...y > 0 ? {
					area: y,
					areaRing: p.area.ring,
					areaDim: b,
					areaHatch: !!p.area.hatch,
					areaDraw: s ? 1 : Math.min(1, Math.max(0, (f - p.area.at) / 1))
				} : {}
			} : h > 0 || _ > 0 ? {
				stops: h,
				mode: g,
				k: _
			} : null;
		}
		l += d;
	}
	return null;
}
var o = null, s = null, c = (e, t) => e === t || !!e && !!t && e.stops === t.stops && e.mode === t.mode && e.k === t.k && e.cell === t.cell && e.area === t.area && e.areaDim === t.areaDim && e.areaDraw === t.areaDraw && JSON.stringify(e.rings) === JSON.stringify(t.rings) && e.cells === t.cells && JSON.stringify(e.outlines?.map((e) => [
	e.o,
	e.draw,
	e.newest,
	e.colour,
	e.ring,
	e.note
])) === JSON.stringify(t.outlines?.map((e) => [
	e.o,
	e.draw,
	e.newest,
	e.colour,
	e.ring,
	e.note
])) && JSON.stringify(e.reach && {
	...e.reach,
	stops: 0,
	far: 0
}) === JSON.stringify(t.reach && {
	...t.reach,
	stops: 0,
	far: 0
});
function l(e) {
	c(e, o) || (o = e, s?.(e));
}
var u = () => o;
function d(e) {
	s = e;
}
export { l as i, u as n, d as r, a as t };
