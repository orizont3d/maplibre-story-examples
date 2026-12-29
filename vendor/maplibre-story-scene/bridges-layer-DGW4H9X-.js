import { a as e, c as t, i as n, l as r, n as i, o as a, r as o, s } from "./bridges-aWrcSnFs.js";
import { f as c, n as l, r as u } from "./drape-DnGDuEfo.js";
import { t as d } from "./drape-flag-tbQ-hqUp.js";
import { n as f, t as p } from "./terrain-ground-kXM5Hy0v.js";
import { B as m, D as h, Dn as g, Et as _, Ot as v, Ut as y, Z as b, b as x, dt as S, f as C, hn as w, nr as T, v as E, x as D, zt as O } from "./three.module-C7XI1S4k.js";
import { t as ee } from "./poduri-flag-DDfFuVXa.js";
import { r as te, t as k } from "./layer-camera-Cjscubrl.js";
import { n as A, r as j } from "./renderers-YLA2di-6.js";
import { t as M } from "./gpu-timer-Dr3LW5TU.js";
var N = [
	"type",
	"spans",
	"piers",
	"deck",
	"parapet",
	"color",
	"lamps",
	"sidewalks",
	"width"
], P = (e) => {
	let t = parseFloat(String(e ?? ""));
	return Number.isFinite(t) && t > 0 ? t : null;
}, F = "#a9a59c", I = "#59616b", L = "#3d4247", R = "#34383d";
function z(e) {
	let t = P(e.width), n = P(e.lanes) ?? 2, r = P(e.tracks) ?? 1, i = t ?? (e.kind === "road" ? n * 3.25 + 4 : e.kind === "path" ? 3 : e.kind === "tram" ? 7 : 5 * r), a = e.kind === "path", o = a ? e.length <= 60 ? 1 : Math.ceil(e.length / 40) : e.length <= 30 ? 1 : Math.min(12, Math.ceil(e.length / 35)), s = e.length / o;
	return {
		type: a ? "footbridge" : "beam",
		width: i,
		spans: o,
		deckDepth: Math.max(a ? .45 : .8, Math.min(3, s / (a ? 30 : 20))),
		parapet: e.kind === "rail" || e.kind === "subway" ? "solid" : "railing",
		railHeight: e.kind === "rail" ? .9 : 1.1,
		lampSpacing: e.kind === "road" && e.length > 30 ? 25 : 0,
		colors: {
			deck: F,
			concrete: F,
			steel: I,
			rail: L,
			lamp: R
		},
		sidewalks: e.kind === "road" ? 2 : 0,
		sidewalkWidth: 2,
		tier: {
			type: "euristic",
			spans: "euristic",
			piers: "euristic",
			deck: "euristic",
			parapet: "euristic",
			color: "euristic",
			lamps: "euristic",
			sidewalks: "euristic",
			width: t ? "osm" : "euristic"
		}
	};
}
var ne = (e) => e >= 17 ? 2 : +(e >= 15);
function B(e, t) {
	let n = l(e), r = n[n.length - 1];
	return {
		L: r,
		at(i) {
			let a = Math.min(r, Math.max(0, i)), o = 1;
			for (; o < e.length - 1 && n[o] < a;) o++;
			let s = n[o] - n[o - 1], c = s > 0 ? (a - n[o - 1]) / s : 0, [l, u] = e[o - 1], [d, f] = e[o], p = Math.hypot(d - l, f - u) || 1;
			return {
				x: l + (d - l) * c,
				y: u + (f - u) * c,
				z: t[o - 1] + (t[o] - t[o - 1]) * c,
				tx: (d - l) / p,
				ty: (f - u) / p
			};
		},
		project(t, r) {
			let i = Infinity, a = 0;
			for (let o = 1; o < e.length; o++) {
				let [s, c] = e[o - 1], [l, u] = e[o], d = l - s, f = u - c, p = d * d + f * f, m = p > 0 ? Math.min(1, Math.max(0, ((t - s) * d + (r - c) * f) / p)) : 0, h = (s + d * m - t) ** 2 + (c + f * m - r) ** 2;
				h < i && (i = h, a = n[o - 1] + m * Math.sqrt(p));
			}
			return a;
		}
	};
}
function re(e, n, r, i, a) {
	let o = [], s = [], c = !1, u = l(e), d = u[u.length - 1];
	if (!(d > 1) || e.length < 2) return {
		boxes: o,
		beams: s,
		waiting: c
	};
	let f = i.camber ?? 0, p = n.map((e, t) => e + f * 4 * (u[t] / d) * (1 - u[t] / d)), m = B(e, p), h = i.width, g = i.deckDepth, _ = h / 2, v = i.type === "truss" || i.type === "through-arch";
	for (let t = 1; t < e.length; t++) {
		let [n, r] = e[t - 1], [s, c] = e[t], l = Math.hypot(s - n, c - r);
		if (l < .5) continue;
		let u = p[t - 1], d = p[t], f = (u + d) / 2, m = Math.atan2(c - r, s - n), y = Math.atan2(d - u, l), b = Math.hypot(l, d - u) + .4, x = (n + s) / 2, S = (r + c) / 2, C = -(c - r) / l, w = (s - n) / l;
		if (o.push({
			part: "deck",
			c: [
				x,
				S,
				f - g / 2
			],
			yaw: m,
			pitch: y,
			size: [
				b,
				h,
				g
			]
		}), a >= 1 && !v) for (let e of [-1, 1]) o.push({
			part: "concrete",
			c: [
				x + C * e * (_ - .2),
				S + w * e * (_ - .2),
				f - g / 2 + .12
			],
			yaw: m,
			pitch: y,
			size: [
				b,
				.45,
				g + .25
			]
		});
		if (i.parapet === "solid") for (let e of [-1, 1]) o.push({
			part: "concrete",
			c: [
				x + C * e * (_ - .15),
				S + w * e * (_ - .15),
				f + i.railHeight / 2
			],
			yaw: m,
			pitch: y,
			size: [
				b,
				.3,
				i.railHeight
			]
		});
	}
	let y = (e, t, n) => [
		e.x - e.ty * t,
		e.y + e.tx * t,
		n
	], b = i.sidewalkWidth ?? 2;
	if ((i.sidewalks ?? 0) > 0 && h > 2 * b + 3) for (let t = 1; t < e.length; t++) {
		let [n, r] = e[t - 1], [a, s] = e[t], c = Math.hypot(a - n, s - r);
		if (c < .5) continue;
		let l = p[t - 1], u = p[t], d = Math.atan2(s - r, a - n), f = Math.atan2(u - l, c), m = Math.hypot(c, u - l) + .4, h = -(s - r) / c, g = (a - n) / c;
		for (let e of i.sidewalks === 1 ? [1] : [-1, 1]) {
			let t = e * (_ - b / 2);
			o.push({
				part: "concrete",
				c: [
					(n + a) / 2 + h * t,
					(r + s) / 2 + g * t,
					(l + u) / 2 + .08
				],
				yaw: d,
				pitch: f,
				size: [
					m,
					b,
					.16
				]
			});
		}
	}
	if (i.parapet !== "solid") {
		let e = i.railHeight, t = _ - .15, n = Math.max(1, Math.round(d / (a === 2 ? 1.5 : 3)));
		for (let r of [-t, t]) {
			let t = m.at(0);
			for (let o = 1; o <= n; o++) {
				let c = m.at(o / n * d);
				s.push({
					part: "rail",
					a: y(t, r, t.z + e),
					b: y(c, r, c.z + e),
					t: .09
				}), a === 2 && (i.parapet === "lattice" ? s.push({
					part: "rail",
					a: y(t, r, t.z + .15),
					b: y(c, r, c.z + e - .1),
					t: .05
				}, {
					part: "rail",
					a: y(t, r, t.z + e - .1),
					b: y(c, r, c.z + .15),
					t: .05
				}) : s.push({
					part: "rail",
					a: y(t, r, t.z + e * .5),
					b: y(c, r, c.z + e * .5),
					t: .05
				})), t = c;
			}
			if (a >= 1) for (let t = 0; t <= n; t++) {
				let i = m.at(t / n * d);
				s.push({
					part: "rail",
					a: y(i, r, i.z),
					b: y(i, r, i.z + e),
					t: .07
				});
			}
		}
	}
	let x = Math.max(1, Math.round(i.spans)), S = d / x, C = (e) => i.archRise ?? Math.min(S * (i.type === "through-arch" ? .18 : .15), i.type === "deck-arch" ? Math.max(1, e) : 40);
	for (let e = 1; e < x; e++) {
		let t = m.at(e * S), n = r(t.x, t.y);
		if (n === null) {
			c = !0;
			continue;
		}
		let s = t.z - g, l = Math.max(.5, s - n + 1), u = Math.atan2(t.ty, t.tx), d = i.pierShape ?? (i.type === "footbridge" ? "columns" : "wall");
		if (d === "column") o.push({
			part: "concrete",
			c: [
				t.x,
				t.y,
				s - l / 2
			],
			yaw: u,
			pitch: 0,
			size: [
				1.4,
				Math.min(3, h * .4),
				l
			]
		}), a >= 1 && o.push({
			part: "concrete",
			c: [
				t.x,
				t.y,
				s - .4
			],
			yaw: u,
			pitch: 0,
			size: [
				2,
				h * .8,
				.8
			]
		});
		else if (d === "columns") for (let e of [-h * .3, h * .3]) o.push({
			part: "concrete",
			c: y(t, e, s - l / 2),
			yaw: u,
			pitch: 0,
			size: [
				.7,
				.7,
				l
			]
		});
		else o.push({
			part: "concrete",
			c: [
				t.x,
				t.y,
				s - l / 2
			],
			yaw: u,
			pitch: 0,
			size: [
				Math.min(2.2, 1 + S / 40),
				h * .85,
				l
			]
		}), a >= 1 && o.push({
			part: "concrete",
			c: [
				t.x,
				t.y,
				s - .4
			],
			yaw: u,
			pitch: 0,
			size: [
				2.6,
				h * .95,
				.8
			]
		});
	}
	for (let e of [0, d]) {
		let t = m.at(e), n = r(t.x, t.y), i = t.z - g, a = (n ?? i - 1) - 2, s = Math.max(1, i - a);
		o.push({
			part: "concrete",
			c: [
				t.x + t.tx * (e === 0 ? 1 : -1),
				t.y + t.ty * (e === 0 ? 1 : -1),
				i - s / 2
			],
			yaw: Math.atan2(t.ty, t.tx),
			pitch: 0,
			size: [
				3,
				h + 1,
				s
			]
		});
	}
	if (i.type === "deck-arch" || i.type === "through-arch") {
		let e = i.type === "deck-arch";
		for (let t = 0; t < x; t++) {
			let n = t * S, o = m.at(n), c = r(o.x, o.y), l = C(e ? (o.z - g - (c ?? o.z - g - 3)) * .8 : 0), u = (t) => {
				let r = m.at(n + t * S);
				return e ? r.z - g - l + l * 4 * t * (1 - t) : r.z + l * 4 * t * (1 - t);
			};
			for (let t of e ? [-h * .32, h * .32] : [-_ + .3, _ - .3]) {
				for (let r = 0; r < 10; r++) {
					let i = m.at(n + r / 10 * S), a = m.at(n + (r + 1) / 10 * S);
					s.push({
						part: e ? "concrete" : "steel",
						a: y(i, t, u(r / 10)),
						b: y(a, t, u((r + 1) / 10)),
						t: e ? .9 : .7
					});
				}
				let r = e ? 2 : 1;
				if (!e && i.hangers === "diagonal" && a >= 1) for (let e = 0; e < 8; e++) {
					let r = e / 8, i = (e + 1) / 8, a = m.at(n + r * S), o = m.at(n + i * S), c = e % 2 == 0;
					s.push({
						part: "steel",
						a: y(a, t, c ? a.z : u(r)),
						b: y(o, t, c ? u(i) : o.z),
						t: .25
					});
				}
				else if (a >= r) for (let r = 1; r < 8; r++) {
					let i = r / 8, a = m.at(n + i * S), o = u(i), c = e ? a.z - g : a.z;
					Math.abs(o - c) > .4 && s.push({
						part: e ? "concrete" : "steel",
						a: y(a, t, Math.min(o, c)),
						b: y(a, t, Math.max(o, c)),
						t: e ? .45 : .12
					});
				}
			}
			if (!e && l > 4.5) {
				let e = m.at(n + S / 2);
				s.push({
					part: "steel",
					a: y(e, -_ + .3, e.z + l),
					b: y(e, _ - .3, e.z + l),
					t: .4
				});
			}
		}
	}
	if (i.type === "truss") {
		let e = i.trussHeight ?? Math.max(3, Math.min(12, S / 8));
		for (let n = 0; n < x; n++) {
			let r = [];
			for (let e = 0; e <= 8; e++) {
				let t = m.at(n * S + e / 8 * S);
				r.push([t.x, t.y]);
			}
			for (let n of t(r, h - .4, e, Math.max(2.5, Math.min(9, S / 8)), 60, {
				flat: i.trussFlat,
				struts: i.trussStruts
			})) {
				let e = m.at(m.project(n.a[0], n.a[1])).z, t = m.at(m.project(n.b[0], n.b[1])).z;
				s.push({
					part: "steel",
					a: [
						n.a[0],
						n.a[1],
						e + n.a[2]
					],
					b: [
						n.b[0],
						n.b[1],
						t + n.b[2]
					],
					t: .4
				});
			}
		}
	}
	if (a >= 1 && i.lampSpacing > 0) {
		let e = h > 14;
		for (let t = i.lampSpacing / 2, n = 0; t < d; t += i.lampSpacing, n++) {
			let r = m.at(t);
			for (let t of e ? [-1, 1] : [n % 2 ? 1 : -1]) {
				let e = t * (_ - .4), n = r.z + 8;
				s.push({
					part: "lamp",
					a: y(r, e, r.z),
					b: y(r, e, n),
					t: .18
				}, {
					part: "lamp",
					a: y(r, e, n),
					b: y(r, e - t * 1.6, n),
					t: .1
				}, {
					part: "lamp",
					a: y(r, e - t * 1.3, n - .15),
					b: y(r, e - t * 1.9, n - .15),
					t: .3
				});
			}
		}
	}
	return {
		boxes: o,
		beams: s,
		waiting: c
	};
}
function ie(e) {
	let t = e.map(() => !1), n = e.map((e) => e.width), r = (e) => {
		let t = e[0], n = e[e.length - 1], r = Math.hypot(n[0] - t[0], n[1] - t[1]) || 1;
		return [(n[0] - t[0]) / r, (n[1] - t[1]) / r];
	}, i = (e, t, n) => {
		let r = Infinity;
		for (let i = 1; i < e.length; i++) {
			let [a, o] = e[i - 1], [s, c] = e[i], l = s - a, u = c - o, d = l * l + u * u, f = d > 0 ? Math.min(1, Math.max(0, ((t - a) * l + (n - o) * u) / d)) : 0;
			r = Math.min(r, Math.hypot(a + l * f - t, o + u * f - n));
		}
		return r;
	};
	return e.forEach((a, o) => {
		if (a.standalone || a.kind !== "path" && a.kind !== "tram" || a.pts.length < 2) return;
		let [s, c] = r(a.pts), l = a.pts[Math.floor(a.pts.length / 2)], u = [
			a.pts[0],
			l,
			a.pts[a.pts.length - 1]
		], d = -1, f = Infinity;
		e.forEach((e, t) => {
			if (t === o || e.kind !== "road" || e.standalone || e.pts.length < 2) return;
			let [n, a] = r(e.pts);
			if (Math.abs(s * n + c * a) < .9) return;
			let l = Math.max(...u.map(([t, n]) => i(e.pts, t, n)));
			l <= e.width / 2 + 5 && l < f && (f = l, d = t);
		}), !(d < 0) && (t[o] = !0, n[d] = Math.max(n[d], 2 * (f + a.width / 2)));
	}), {
		absorbed: t,
		width: n
	};
}
var V = "foto", H = "osm", U = (e, t) => Object.fromEntries(e.map((e) => [e, t])), W = U(["width", "sidewalks"], H), G = {
	w31713587: {
		name: "Pod B-dul 1 Decembrie 1918 (Grigorescu)",
		params: {},
		tier: W
	},
	w1036011399: {
		name: "Podul Rozelor",
		params: {
			type: "footbridge",
			width: 3.5,
			spans: 1,
			deckDepth: .7,
			camber: 2.1,
			parapet: "railing",
			lampSpacing: 0,
			sidewalks: 0,
			colors: {
				deck: "#d4d5d2",
				concrete: "#d4d5d2",
				rail: "#8f9497"
			}
		},
		tier: U([
			"type",
			"spans",
			"piers",
			"deck",
			"parapet",
			"color",
			"lamps",
			"sidewalks"
		], V)
	},
	w1056726954: {
		name: "Podul Zodiac",
		params: {
			type: "truss",
			width: 1.8,
			spans: 2,
			deckDepth: .45,
			trussHeight: 1.4,
			trussFlat: !0,
			trussStruts: !1,
			parapet: "lattice",
			lampSpacing: 0,
			sidewalks: 0,
			pierShape: "wall",
			colors: {
				deck: "#6e655c",
				steel: "#8fa2ae",
				rail: "#8fa2ae",
				concrete: "#9a8f7f"
			}
		},
		tier: U([
			"type",
			"spans",
			"piers",
			"deck",
			"parapet",
			"color",
			"lamps",
			"sidewalks",
			"width"
		], V)
	},
	w1550723832: {
		name: "Pod temporar (Garibaldi)",
		params: {
			type: "truss",
			spans: 2,
			width: 9,
			deckDepth: .9,
			trussHeight: 2.8,
			trussFlat: !0,
			parapet: "railing",
			lampSpacing: 0,
			sidewalks: 1,
			sidewalkWidth: 1.5,
			colors: {
				deck: "#8a8d90",
				steel: "#a9adb0",
				rail: "#a9adb0"
			}
		},
		tier: U([
			"type",
			"deck",
			"parapet",
			"color",
			"lamps",
			"sidewalks"
		], V)
	},
	w527745923: {
		name: "Podul Napoca",
		params: { spans: 1 },
		tier: W
	},
	w607180602: {
		name: "Podul Elisabeta",
		params: {
			type: "truss",
			width: 3,
			spans: 1,
			deckDepth: .5,
			parapet: "lattice",
			railHeight: 1.1,
			trussHeight: 3.2,
			lampSpacing: 0,
			sidewalks: 0,
			colors: {
				deck: "#8a7356",
				steel: "#aeb8bf",
				rail: "#aeb8bf"
			}
		},
		tier: U([
			"type",
			"spans",
			"piers",
			"deck",
			"parapet",
			"color",
			"lamps",
			"sidewalks",
			"width"
		], V)
	},
	w23893983: {
		name: "Podul Horea",
		params: {
			type: "deck-arch",
			spans: 3,
			deckDepth: .9,
			pierShape: "wall",
			parapet: "railing",
			colors: {
				deck: "#b3aa98",
				concrete: "#b3aa98",
				rail: "#3a3d40"
			}
		},
		tier: {
			...U([
				"type",
				"spans",
				"piers",
				"deck",
				"parapet",
				"color"
			], V),
			width: H,
			sidewalks: H
		}
	},
	w315275163: {
		name: "Podul Traian",
		params: {
			type: "beam",
			width: 25,
			spans: 1,
			deckDepth: 2,
			parapet: "railing",
			sidewalks: 2,
			sidewalkWidth: 3,
			colors: {
				rail: "#9a9fa3",
				lamp: "#3b3e42"
			}
		},
		tier: U([
			"type",
			"deck",
			"parapet",
			"color",
			"lamps",
			"sidewalks",
			"width"
		], V)
	},
	w43281193: {
		name: "Podul de pe str. Daniil P. Barceanu",
		params: {},
		tier: W
	},
	w22816763: {
		name: "Podul CF 300 peste Somes",
		params: {},
		tier: { width: H }
	},
	w742409325: {
		name: "Podul Rasaritului",
		params: {
			type: "through-arch",
			spans: 1,
			width: 26,
			deckDepth: 1.1,
			hangers: "diagonal",
			archRise: 9,
			parapet: "railing",
			sidewalks: 2,
			sidewalkWidth: 3,
			colors: {
				deck: "#9fa2a3",
				steel: "#eceeee",
				rail: "#2f3a4a",
				lamp: "#3b3e42"
			}
		},
		tier: U([
			"type",
			"spans",
			"piers",
			"deck",
			"parapet",
			"color",
			"lamps",
			"sidewalks",
			"width"
		], V)
	},
	w866444263: {
		name: "Podul Portelanului",
		params: {
			type: "through-arch",
			spans: 1,
			width: 13,
			deckDepth: 1,
			hangers: "diagonal",
			archRise: 6.5,
			parapet: "railing",
			colors: {
				steel: "#2a9d9a",
				rail: "#2a9d9a"
			}
		},
		tier: {
			...U([
				"type",
				"spans",
				"piers",
				"deck",
				"parapet",
				"color",
				"lamps"
			], V),
			sidewalks: H
		}
	},
	w528219746: {
		name: "Podul Portelanului (vechi, pietonal)",
		params: { standalone: !0 },
		tier: {}
	},
	w23908735: {
		name: "Podul Fabricii",
		params: {
			parapet: "railing",
			lampSpacing: 32,
			sidewalkWidth: 1.8,
			colors: {
				rail: "#e6e6e2",
				lamp: "#8b9095"
			}
		},
		tier: {
			...U([
				"parapet",
				"color",
				"lamps",
				"sidewalks"
			], V),
			width: H
		}
	},
	w23894010: {
		name: "Podul Locomotivei",
		params: { pierShape: "column" },
		tier: W
	},
	w24479517: {
		name: "Podul IRA (str. Traian Vuia)",
		params: {},
		tier: W
	},
	w24676483: {
		name: "Podul de pe str. Beiusului",
		params: {},
		tier: W
	},
	w23908718: {
		name: "Podul de pe str. Oasului (Nadas)",
		params: {
			spans: 1,
			deckDepth: 1,
			sidewalkWidth: 2.8
		},
		tier: {
			...U(["sidewalks", "lamps"], V),
			width: H
		}
	},
	w217327918: {
		name: "Podul de pe str. Giordano Bruno (Nadas)",
		params: { spans: 1 },
		tier: W
	}
};
function ae(e, t) {
	let n = z(t), r = e ? G[e] : void 0;
	if (!r) return n;
	let i = { ...n.tier };
	for (let e of N) r.tier[e] && (i[e] = r.tier[e]);
	return {
		...n,
		...r.params,
		colors: {
			...n.colors,
			...r.params.colors
		},
		tier: i
	};
}
var K = 13, q = 1.2, J = 1.4, Y = .45, X = 3e4, Z = class {
	id = "three:bridges";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new g();
	camera = new D();
	origin = new O();
	decks;
	piers;
	parapets;
	rails;
	real;
	realMat = new y({ color: "#ffffff" });
	truss;
	trussMat = new y({ color: "#4d5560" });
	mat = new y({ color: "#8d8a83" });
	railMat = new _({ color: "#3a3833" });
	lastKey = "";
	revision = new p();
	lines;
	look;
	constructor(e, t, n) {
		this.lines = e, this.look = t, this.mat.color.set(n), this.trussMat.color.set(t.trussColor || "#4d5560");
		let r = new m("#ffffff", 1.6);
		r.position.set(-.5, -.4, 1), this.scene.add(r, new C("#ffffff", .9));
	}
	setLook(e, t) {
		this.look = e, this.mat.color.set(t), this.trussMat.color.set(e.trussColor || "#4d5560"), this.lastKey = "", this.rebuild();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = A(e, t), d.enabled && this.revision.watch(e), e.on("idle", this.rebuild), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.rebuild), this.revision.unwatch();
		for (let e of [
			this.decks,
			this.piers,
			this.parapets,
			this.rails,
			this.truss,
			this.real
		]) e?.geometry.dispose();
		this.realMat.dispose(), this.trussMat.dispose(), this.mat.dispose(), this.railMat.dispose(), j(this.renderer), this.renderer = void 0;
	}
	rebuild = () => {
		let l = this.map;
		if (!l || l.getZoom() < K) return;
		let p = l.getCenter(), m = l.getBounds(), h = d.enabled, g = h ? `${p.lng.toFixed(3)},${p.lat.toFixed(3)},${Math.floor(l.getZoom())},${c(l.getTerrain())},${this.revision.value}` : `${p.lng.toFixed(3)},${p.lat.toFixed(3)},${Math.floor(l.getZoom())}`;
		if (g === this.lastKey) return;
		this.lastKey = g;
		let _ = (m.getEast() - m.getWest()) * .3, y = (m.getNorth() - m.getSouth()) * .3, C = (e) => e.coords.some(([e, t]) => e > m.getWest() - _ && e < m.getEast() + _ && t > m.getSouth() - y && t < m.getNorth() + y), D = te(p, this.origin), k = h ? (e, t) => f(l, e, t) : (e, t) => l.queryTerrainElevation?.([e, t]) ?? 0, A = !1, j = [], M = [], N = [], P = [], F = [], I = new T(1, 0, 0), L = new T(), R = this.look.parapetHeight, z = new w(), B = new T(0, 0, 1), V = new w(), H = new T(0, 1, 0), U = ee.enabled, W = [], G = ne(l.getZoom()), X = this.lines.filter(C), Z = U ? X.map((e) => {
			let t = e.coords.map(([e, t]) => D(e, t));
			return {
				pts: t,
				kind: e.kind,
				params: ae(e.id, {
					kind: e.kind,
					length: a(t),
					lanes: e.lanes,
					tracks: e.tracks
				})
			};
		}) : [], Q = U ? ie(Z.map((e) => ({
			pts: e.pts,
			kind: e.kind,
			width: e.params.width,
			standalone: e.params.standalone
		}))) : null;
		for (let [c, l] of X.entries()) {
			if (Q?.absorbed[c]) continue;
			let d = l.coords.map(([e, t]) => D(e, t)), f = l.coords[0], m = l.coords[l.coords.length - 1], g = n(l.kind, l.level, l.structure, this.look.levelHeight), _ = h ? u(d, k(f[0], f[1]), k(m[0], m[1]), g) : ((e) => d.map(() => e))((k(f[0], f[1]) + k(m[0], m[1])) / 2 + g);
			if (!_) {
				A = !0;
				continue;
			}
			if (U) {
				let e = 111320 * Math.cos(p.lat * Math.PI / 180), t = {
					...Z[c].params,
					width: Q.width[c]
				}, n = re(d, _, (t, n) => k(p.lng + t / e, p.lat + n / 111320), t, G);
				n.waiting && (A = !0), W.push({
					boxes: n.boxes,
					beams: n.beams,
					colors: t.colors
				});
				continue;
			}
			let v = (_[0] + _[_.length - 1]) / 2, y = i[l.kind].width;
			for (let t = 1; t < d.length; t++) {
				let [n, r] = d[t - 1], [i, a] = d[t], s = _[t - 1], c = _[t], u = (s + c) / 2, f = Math.hypot(i - n, a - r);
				if (f < .5) continue;
				z.setFromAxisAngle(B, Math.atan2(a - r, i - n)), h && z.multiply(V.setFromAxisAngle(H, -Math.atan2(c - s, f)));
				let p = Math.hypot(f, c - s);
				if (j.push(new O().compose(new T((n + i) / 2, (r + a) / 2, u - q / 2), z, new T(p + .4, y, q))), l.kind === "rail" || l.kind === "subway" || l.kind === "tram") {
					let e = -(a - r) / f, t = (i - n) / f;
					for (let o of [-.75, .75]) P.push(n + e * o, r + t * o, s + .15, i + e * o, a + t * o, c + .15);
				}
				if (this.look.parapets && e(l.kind)) {
					let e = -(a - r) / f, t = (i - n) / f, s = y / 2 - o / 2;
					for (let c of [-s, s]) N.push(new O().compose(new T((n + i) / 2 + e * c, (r + a) / 2 + t * c, u + R / 2), z.clone(), new T(p + .4, o, R)));
				}
			}
			if (r(l, a(d), this.look)) for (let { a: e, b: n } of t(d, y, this.look.trussHeight ?? 9)) {
				L.set(n[0] - e[0], n[1] - e[1], n[2] - e[2]);
				let t = L.length();
				t < .05 || F.push(new O().compose(new T((e[0] + n[0]) / 2, (e[1] + n[1]) / 2, v + (e[2] + n[2]) / 2), new w().setFromUnitVectors(I, L.divideScalar(t)), new T(t, Y, Y)));
			}
			let [b, x] = d[0], [S, C] = d[d.length - 1], E = (S - b) ** 2 + (C - x) ** 2;
			for (let [e, t] of s(d, this.look.pierSpacing)) {
				let n = 111320 * Math.cos(p.lat * Math.PI / 180), r = k(p.lng + e / n, p.lat + t / 111320);
				if (r === null) {
					A = !0;
					continue;
				}
				let i = E > 0 ? Math.min(1, Math.max(0, ((e - b) * (S - b) + (t - x) * (C - x)) / E)) : .5, a = _[0] + (_[_.length - 1] - _[0]) * i, o = Math.max(.5, a - q - r);
				M.push(new O().compose(new T(e, t, r + o / 2), new w(), new T(J, J, o)));
			}
		}
		for (let e of [
			this.decks,
			this.piers,
			this.parapets,
			this.rails,
			this.truss
		]) e && (this.scene.remove(e), e.geometry.dispose());
		this.real &&= (this.scene.remove(this.real), this.real.geometry.dispose(), void 0), U && (this.real = oe(W, G, this.realMat));
		let $ = () => new E(1, 1, 1);
		this.decks = new S($(), this.mat, Math.max(1, j.length)), this.decks.count = j.length, j.forEach((e, t) => this.decks.setMatrixAt(t, e)), this.piers = new S($(), this.mat, Math.max(1, M.length)), this.piers.count = M.length, M.forEach((e, t) => this.piers.setMatrixAt(t, e)), this.parapets = new S($(), this.mat, Math.max(1, N.length)), this.parapets.count = N.length, N.forEach((e, t) => this.parapets.setMatrixAt(t, e)), this.rails = new v(new x().setAttribute("position", new b(P, 3)), this.railMat), this.truss = new S($(), this.trussMat, Math.max(1, F.length)), this.truss.count = F.length, F.forEach((e, t) => this.truss.setMatrixAt(t, e));
		for (let e of [
			this.decks,
			this.piers,
			this.parapets,
			this.rails,
			this.truss
		]) e.frustumCulled = !1, this.scene.add(e);
		this.real && (this.real.frustumCulled = !1, this.scene.add(this.real)), A && (this.lastKey = ""), l.triggerRepaint();
	};
	render(e, t) {
		!this.renderer || !this.decks || !this.map || this.map.getZoom() < K || t.defaultProjectionData.projectionTransition > .01 || M(this.renderer.getContext(), this.id, () => k(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
function oe(e, t, n) {
	let r = e.reduce((e, t) => e + t.boxes.length + t.beams.length, 0) > X && t > 0, i = [], a = [], o = new w(), s = new w(), c = new T(0, 0, 1), l = new T(0, 1, 0), u = new T(1, 0, 0), d = new T(), f = /* @__PURE__ */ new Map(), p = (e) => {
		let t = f.get(e);
		return t || (t = new h(e), f.set(e, t)), t;
	};
	for (let t of e) {
		for (let e of t.boxes) {
			if (i.length >= X) break;
			o.setFromAxisAngle(c, e.yaw).multiply(s.setFromAxisAngle(l, -e.pitch)), i.push(new O().compose(new T(...e.c), o, new T(...e.size))), a.push(p(t.colors[e.part]));
		}
		for (let e of t.beams) {
			if (i.length >= X || r && e.t < .2) continue;
			d.set(e.b[0] - e.a[0], e.b[1] - e.a[1], e.b[2] - e.a[2]);
			let n = d.length();
			n < .05 || (i.push(new O().compose(new T((e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2, (e.a[2] + e.b[2]) / 2), new w().setFromUnitVectors(u, d.divideScalar(n)), new T(n, e.t, e.t))), a.push(p(t.colors[e.part])));
		}
	}
	let m = new S(new E(1, 1, 1), n, Math.max(1, i.length));
	return m.count = i.length, i.forEach((e, t) => {
		m.setMatrixAt(t, e), m.setColorAt(t, a[t]);
	}), m;
}
export { Z as BridgesLayer };
