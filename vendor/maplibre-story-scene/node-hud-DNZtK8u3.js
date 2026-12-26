var e = (e) => `${String(Math.floor(e / 3600)).padStart(2, "0")}:${String(Math.floor(e % 3600 / 60)).padStart(2, "0")}`;
function t(e, t) {
	let n = new Map(t.map((e) => [e.id, e.distM])), r = e.times.filter((e) => n.has(e.stopId));
	if (r.length < 2) return null;
	let i = r.map((e) => e.arrival ?? e.departure), a = r.map((e) => e.departure ?? e.arrival), o = r.map((e) => n.get(e.stopId)), s = i.map((e, t) => e === null ? -1 : t).filter((e) => e >= 0);
	if (s.length < 2) return null;
	for (let e = 0; e < s.length - 1; e++) {
		let t = s[e], n = s[e + 1];
		for (let e = t + 1; e < n; e++) {
			let r = o[n] - o[t];
			if (!(r > 0)) return null;
			let s = a[t] + (i[n] - a[t]) * (o[e] - o[t]) / r;
			i[e] = a[e] = s;
		}
	}
	let c = s[0], l = s[s.length - 1], u = [];
	for (let e = c; e <= l; e++) {
		let t = i[e], n = a[e];
		if (n < t) return null;
		u.push({
			t,
			d: o[e]
		}), n > t && u.push({
			t: n,
			d: o[e]
		});
	}
	for (let e = 1; e < u.length; e++) if (u[e].t < u[e - 1].t || u[e].d < u[e - 1].d) return null;
	return {
		id: e.id,
		points: u
	};
}
function n(e, n) {
	let r = [...e].sort((e, t) => e.distM - t.distM), i = [], a = [];
	for (let e of n) {
		let n = t(e, r);
		n ? i.push(n) : a.push({
			id: e.id,
			why: e.times.filter((e) => r.some((t) => t.id === e.stopId)).length < 2 ? "too-few-stops" : "times-out-of-order"
		});
	}
	if (!i.length) return null;
	let o = Math.min(...i.map((e) => e.points[0].t)), s = Math.max(...i.map((e) => e.points[e.points.length - 1].t)), c = r[0].distM, l = r[r.length - 1].distM, u = (e) => s > o ? (e - o) / (s - o) : 0, d = (e) => l > c ? (e - c) / (l - c) : 0;
	return {
		t0: o,
		t1: s,
		d0: c,
		d1: l,
		stops: r.map((e) => ({
			id: e.id,
			name: e.name,
			y: d(e.distM)
		})),
		lines: i.map((e) => ({
			id: e.id,
			points: e.points.map((e) => ({
				x: u(e.t),
				y: d(e.d)
			}))
		})),
		skipped: a
	};
}
var r = [
	{
		below: 1.25,
		color: "#2ee6ff"
	},
	{
		below: 1.5,
		color: "#7a6cff"
	},
	{
		below: 2,
		color: "#ff4fd8"
	},
	{
		below: Infinity,
		color: "#ff3b1f"
	}
], i = "#9aa3ad", a = (e) => e === null || !Number.isFinite(e) ? i : r.find((t) => e < t.below).color, o = (e) => e.replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1\xA0");
function s(e, t, n) {
	let r = (r) => {
		let i = n(`{traffic-nodes.${e.key}_${r}}`);
		return t === "ro" ? o(i) : i;
	}, i = `${typeof e.name == "string" ? e.name : e.name[t] ?? e.name.en} · ${e.place}`.toLocaleUpperCase(t === "ro" ? "ro-RO" : "en-US"), a = r("vehicles"), s = r("conflicts"), c = s !== "-" && s.trim() !== "", l = [i, t === "ro" ? `MAȘINI ${a}${c ? ` · APROAPE-ACCIDENTE ${s}` : ""}` : `CARS ${a}${c ? ` · NEAR-MISSES ${s}` : ""}`];
	return e.grade && l.push(n(e.grade[t] ?? e.grade.en)), l;
}
var c = 111320, l = (e, t, n, r) => ({
	x: (e - n) * c * Math.cos(r * Math.PI / 180),
	y: (t - r) * c
});
function u(e, t, n, r, i, a = 800, o = 250, s = 30) {
	let c = e.map((e) => ({
		...e,
		xy: e.coords.map(([e, t]) => l(e, t, r, i))
	})), u = c.find((e) => e.id === t);
	if (!u || u.xy.length < 2) return null;
	let f = (e) => e.slice(1).reduce((t, n, r) => t + Math.hypot(n.x - e[r].x, n.y - e[r].y), 0), p = (e) => {
		let t = e[0], n = e[e.length - 1], r = Math.hypot(n.x - t.x, n.y - t.y) || 1;
		return {
			x: (n.x - t.x) / r,
			y: (n.y - t.y) / r
		};
	}, m = (e) => e.name === u.name && e.id !== u.id, h = /* @__PURE__ */ new Set([u.id]), g = [...u.xy];
	for (let e = f(u.xy); e < a;) {
		let t = g[0], n = p(g.slice(0, 2)), r = c.filter((e) => m(e) && !h.has(e.id) && e.xy.length > 1).map((e) => ({
			e,
			g: Math.hypot(e.xy[e.xy.length - 1].x - t.x, e.xy[e.xy.length - 1].y - t.y),
			h: p(e.xy)
		})).filter((e) => e.g <= s && e.h.x * n.x + e.h.y * n.y > .5).sort((e, t) => e.g - t.g)[0];
		if (!r) break;
		h.add(r.e.id), g = [...r.e.xy, ...g], e += f(r.e.xy) + r.g;
	}
	for (let e = 0; e < o;) {
		let t = g[g.length - 1], n = p(g.slice(-2)), r = c.filter((e) => m(e) && !h.has(e.id) && e.xy.length > 1).map((e) => ({
			e,
			g: Math.hypot(e.xy[0].x - t.x, e.xy[0].y - t.y),
			h: p(e.xy)
		})).filter((e) => e.g <= s && e.h.x * n.x + e.h.y * n.y > .5).sort((e, t) => e.g - t.g)[0];
		if (!r) break;
		h.add(r.e.id), g = [...g, ...r.e.xy], e += f(r.e.xy) + r.g;
	}
	let _ = [0];
	for (let e = 1; e < g.length; e++) _.push(_[e - 1] + Math.hypot(g[e].x - g[e - 1].x, g[e].y - g[e - 1].y));
	let v = l(n[0], n[1], r, i), y = d(g, _, v);
	return {
		pts: g,
		cum: _,
		nodeAt: y.s
	};
}
function d(e, t, n) {
	let r = {
		s: 0,
		off: Infinity
	};
	for (let i = 1; i < e.length; i++) {
		let a = e[i - 1], o = e[i], s = o.x - a.x, c = o.y - a.y, l = s * s + c * c, u = l > 0 ? Math.max(0, Math.min(1, ((n.x - a.x) * s + (n.y - a.y) * c) / l)) : 0, d = Math.hypot(n.x - (a.x + u * s), n.y - (a.y + u * c));
		d < r.off && (r = {
			s: t[i - 1] + u * Math.sqrt(l),
			off: d
		});
	}
	return r;
}
function f(e, t, n = 9, r = 120) {
	let i = t.pts.map((e) => e.x), a = t.pts.map((e) => e.y), o = {
		x0: Math.min(...i) - n,
		x1: Math.max(...i) + n,
		y0: Math.min(...a) - n,
		y1: Math.max(...a) + n
	}, s = [];
	return e.forEach((e, i) => {
		let a = [], c = [];
		for (let r = 0; r < e.t.length; r++) {
			let i = e.x[r], s = e.y[r];
			if (i < o.x0 || i > o.x1 || s < o.y0 || s > o.y1) {
				if (a.length) break;
				continue;
			}
			let l = d(t.pts, t.cum, {
				x: i,
				y: s
			});
			if (l.off > n) {
				if (a.length) break;
			} else if (c.length && l.s < c[c.length - 1]) {
				if (c[c.length - 1] - l.s > 15) {
					a.length = 0, c.length = 0;
					break;
				}
			} else a.push(e.t[r]), c.push(l.s);
		}
		c.length >= 2 && c[c.length - 1] - c[0] >= r && s.push({
			id: String(i),
			t: a,
			s: c
		});
	}), s;
}
function p(e, t) {
	if (t < e.s[0] || t > e.s[e.s.length - 1]) return null;
	for (let n = 1; n < e.s.length; n++) if (t <= e.s[n]) return e.s[n] === e.s[n - 1] ? e.t[n - 1] : e.t[n - 1] + (e.t[n] - e.t[n - 1]) * (t - e.s[n - 1]) / (e.s[n] - e.s[n - 1]);
	return null;
}
function m(e, t, n, r = 600, i = 300) {
	let a = /* @__PURE__ */ new Map();
	for (let o of e) {
		let e = p(o, t - i), s = p(o, t);
		if (e === null || s === null) continue;
		let c = Math.floor((s - n) / r);
		(a.get(c) ?? a.set(c, []).get(c)).push(s - e);
	}
	let o = null;
	for (let [e, t] of [...a.entries()].sort((e, t) => e[0] - t[0])) {
		let i = [...t].sort((e, t) => e - t)[Math.floor(t.length / 2)];
		(!o || i > o.medianS) && (o = {
			t0: n + e * r,
			t1: n + (e + 1) * r,
			medianS: i
		});
	}
	return o;
}
function h(e, t, r, o, s = 600, c = 150, l = 20) {
	let u = Math.max(0, t - s), d = t + c, f = [];
	for (let e = u; e <= d + 1e-6; e += l) f.push({
		id: `s${Math.round(e)}`,
		name: "",
		distM: e
	});
	let m = n(f, e.filter((e) => {
		let n = p(e, t);
		return n !== null && n >= r.t0 && n < r.t1;
	}).map((e) => ({
		id: e.id,
		times: f.map((t) => {
			let n = p(e, t.distM);
			return {
				stopId: t.id,
				arrival: n,
				departure: n
			};
		}).filter((e) => e.arrival !== null)
	})));
	return m ? {
		diagram: m,
		legColors: m.lines.map((e) => e.points.slice(1).map((t, n) => {
			let r = e.points[n], s = (t.x - r.x) * (m.t1 - m.t0), c = (t.y - r.y) * (m.d1 - m.d0);
			return o === null || !(c > 0) ? i : a(s > 0 ? o / (c / s * 3.6) : Infinity);
		})),
		nodeY: m.d1 > m.d0 ? (t - m.d0) / (m.d1 - m.d0) : 0,
		t0: r.t0,
		t1: r.t1,
		cars: m.lines.length,
		before: Math.round(t - m.d0),
		after: Math.round(m.d1 - t)
	} : null;
}
function g(t, n, r, i) {
	let a = `${e(t.t0)}-${e(t.t1)}`, s = i === "ro" ? o(new Intl.NumberFormat("ro-RO", { useGrouping: "always" }).format(t.cars)) : new Intl.NumberFormat("en-US").format(t.cars);
	return i === "ro" ? {
		title: `${n.toLocaleUpperCase("ro-RO")} SPRE ${r.toLocaleUpperCase("ro-RO")} · ${a}`,
		dek: "Fiecare linie e o mașină. Linie culcată = stă la coadă.\nScenariu SUMO, nu măsurătoare.",
		alt: `Diagrama Marey, scenariu SUMO, nu măsurătoare: ${s} mașini simulate care ajung la ${r} între ${e(t.t0)} și ${e(t.t1)}, pe ultimii ${t.before} m de ${n}.`
	} : {
		title: `${n.toUpperCase()} TO ${r.toUpperCase()} · ${a}`,
		dek: "Each line is a car. Flat = standing in the queue.\nSUMO scenario, not measured.",
		alt: `Marey diagram, SUMO scenario, not measured: ${s} simulated cars reaching ${r} between ${e(t.t0)} and ${e(t.t1)}, over the last ${t.before} m of ${n}.`
	};
}
export { s as a, h as i, f as n, m as o, g as r, e as s, u as t };
