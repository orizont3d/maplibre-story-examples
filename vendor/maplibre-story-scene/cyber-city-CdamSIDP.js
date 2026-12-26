var e = [
	"main",
	"connecting",
	"local"
], t = {
	main: {
		id: "main",
		classes: [
			"motorway",
			"trunk",
			"primary"
		],
		color: "#ff2bd6",
		widthPx: 3.4,
		widthM: 2,
		slot: 110,
		fill: .8,
		speed: 13.9,
		label: {
			en: "Main roads",
			ro: "Drumuri principale"
		}
	},
	connecting: {
		id: "connecting",
		classes: ["secondary", "tertiary"],
		color: "#00e5ff",
		widthPx: 2.4,
		widthM: 1.5,
		slot: 150,
		fill: .5,
		speed: 11.1,
		label: {
			en: "Connecting streets",
			ro: "Străzi de legătură"
		}
	},
	local: {
		id: "local",
		classes: ["minor"],
		color: "#ffb000",
		widthPx: 1.5,
		widthM: 1,
		slot: 210,
		fill: .22,
		speed: 8.3,
		label: {
			en: "Local streets",
			ro: "Străzi locale"
		}
	}
};
function n(n) {
	for (let r of e) if (t[r].classes.includes(n)) return r;
	return null;
}
var r = {
	whisper: .35,
	echo: .6
}, i = {
	enabled: !1,
	mode: "auto",
	gain: 1,
	core: .38,
	halo: .5,
	width: 1,
	timeScale: 22,
	lengthScale: 1,
	tail: 90,
	density: 1,
	dayGleam: .9,
	dayGlint: 1,
	dayPaint: .3,
	colors: {
		main: "",
		connecting: "",
		local: ""
	},
	scan: {
		mode: "off",
		at: .6,
		seconds: 5,
		radius: 9e3,
		width: 320,
		centre: [],
		tau: -1,
		tauSeconds: 1500
	},
	max: 16e3,
	minPx: 1.5,
	metres: 0,
	lanes: 2,
	laneOffset: {
		main: 2,
		connecting: 1.5,
		local: 1
	},
	laneTint: 0,
	headK: 8,
	pulseTail: 6,
	solo: {
		centre: [],
		radius: 0,
		every: 3
	},
	spill: 0,
	spillReach: 14,
	spillFall: 4,
	mist: 0,
	mistColor: "#7d8798",
	mistDrift: .3,
	mistScale: 34,
	floor: 0,
	floorColor: "#1a2230",
	facadeSpill: 0,
	facadeFall: 6,
	rim: 0,
	rimWidth: .6,
	lightColor: "",
	feed: "",
	feedOnly: "",
	feedShare: 1,
	taper: 0,
	colorBy: "class",
	loadLevel: "whisper"
}, a = () => ({
	...i,
	colors: { ...i.colors },
	scan: {
		...i.scan,
		centre: []
	},
	solo: {
		...i.solo,
		centre: []
	},
	laneOffset: { ...i.laneOffset }
});
function o(n = i) {
	return e.map((e) => n.colors?.[e] || t[e].color);
}
var s = (e) => Math.min(1, Math.max(0, e)), c = (e, t, n) => {
	let r = s((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function l(e, t) {
	return e.mode === "night" ? 0 : e.mode === "day" ? 1 : c(-4, 6, t);
}
function u(e) {
	let t = e * Math.PI / 180;
	return [Math.sin(t), Math.cos(t)];
}
function d(e, t, n = !1) {
	if (e.mode === "off") return {
		radius: 0,
		k: 1,
		active: !1
	};
	if (n) return {
		radius: e.radius,
		k: 1,
		active: !1
	};
	let r = s((t - e.at) / Math.max(.01, e.seconds));
	return {
		radius: (1 - (1 - r) ** 2.2) * e.radius,
		k: r,
		active: r > 0 && r < 1
	};
}
function f(e, t, n = !1) {
	return typeof e.tau == "number" && e.tau >= 0 ? t == null || !Number.isFinite(t) ? d(e, 0, !0) : d({
		...e,
		at: 0,
		seconds: Math.max(.01, e.tauSeconds ?? 1500)
	}, t - e.tau, n) : null;
}
var p = (e) => e.colorBy === "load" ? r[e.loadLevel ?? "whisper"] ?? r.whisper : 1, m = .2;
function h(n) {
	let r = [], i = [], a = [], o = [], s = [], c = [], l = [], u = [], d = {
		main: 0,
		connecting: 0,
		local: 0
	}, f = 0, p = [...n].sort((t, n) => e.indexOf(n.cls) - e.indexOf(t.cls)), h = (e, t) => `${Math.round(e)},${Math.round(t)}`, g = e.map(() => /* @__PURE__ */ new Set());
	for (let t of n) {
		let n = e.indexOf(t.cls);
		for (let [e, r] of t.coords) g[n].add(h(e, r));
	}
	let _ = (e, t, n) => {
		for (let r = 0; r < e; r++) if (g[r].has(h(t, n))) return !0;
		return !1;
	}, v = [];
	for (let n of p) {
		let p = e.indexOf(n.cls), h = t[n.cls].widthPx, g = n.coords, y = n.z, b = [], x = [], S = [];
		for (let e = 0; e < g.length; e++) {
			let t = _(p, g[e][0], g[e][1]);
			if (e > 0) {
				let [n, r] = g[e - 1], [i, a] = g[e], o = Math.hypot(i - n, a - r), s = y?.[e - 1] ?? 0, c = y?.[e] ?? 0;
				if (_(p, n, r) && o > 20) {
					let e = 10 / o;
					b.push([n + (i - n) * e, r + (a - r) * e]), x.push(s + (c - s) * e), S.push(1);
				}
				if (t && o > 20) {
					let e = 1 - 10 / o;
					b.push([n + (i - n) * e, r + (a - r) * e]), x.push(s + (c - s) * e), S.push(1);
				}
			}
			b.push(g[e]), x.push(y?.[e] ?? 0), S.push(t ? m : 1);
		}
		let C = 0;
		for (let e = 0; e < b.length - 1; e++) {
			let [t, d] = b[e], [m, g] = b[e + 1], _ = m - t, y = g - d, w = Math.hypot(_, y);
			if (!(w > .3)) continue;
			let T = -y / w, E = _ / w, D = x[e], O = x[e + 1];
			for (let [u, f, _, y, b, x] of [
				[
					t,
					d,
					D,
					1,
					C,
					S[e]
				],
				[
					t,
					d,
					D,
					-1,
					C,
					S[e]
				],
				[
					m,
					g,
					O,
					1,
					C + w,
					S[e + 1]
				],
				[
					m,
					g,
					O,
					-1,
					C + w,
					S[e + 1]
				]
			]) r.push(u, f, _), i.push(T, E), a.push(y), o.push(b), s.push(n.seed), c.push(p), l.push(h), v.push(x);
			u.push(f, f + 1, f + 2, f + 2, f + 1, f + 3), f += 4, C += w;
		}
		d[n.cls] += C;
	}
	return {
		position: new Float32Array(r),
		side: new Float32Array(i),
		across: new Float32Array(a),
		d: new Float32Array(o),
		seed: new Float32Array(s),
		cls: new Float32Array(c),
		width: new Float32Array(l),
		fade: new Float32Array(v),
		index: new Uint32Array(u),
		segments: f / 4,
		metres: d
	};
}
var g = "#fff1c9";
function _(e, t) {
	return 40075016.686 * Math.cos(t * Math.PI / 180) / (512 * 2 ** e);
}
function v(e) {
	let t = {
		spill: [
			0,
			0,
			0
		],
		fall: Math.max(.5, e.facadeFall ?? 6),
		rim: [
			0,
			0,
			0
		],
		width: Math.max(.05, e.rimWidth ?? .6)
	};
	if (!e.enabled || e.mode === "day" || !(e.facadeSpill > 0) && !(e.rim > 0)) return t;
	let n = (e) => {
		let t = /^#?([0-9a-f]{6})$/i.exec(e.trim()), n = t ? parseInt(t[1], 16) : 0;
		return [
			(n >> 16 & 255) / 255,
			(n >> 8 & 255) / 255,
			(n & 255) / 255
		];
	};
	if (e.colorBy === "load") {
		let n = p(e), r = (e) => [
			1,
			1,
			1
		].map(() => Math.max(0, e) * n);
		return {
			...t,
			spill: r(e.facadeSpill),
			rim: r(e.rim),
			byLoad: !0
		};
	}
	let r = e.lightColor ? n(e.lightColor) : o(e).map(n).reduce((e, t) => e.map((e, n) => e + t[n] / 3), [
		0,
		0,
		0
	]), i = (e) => r.map((t) => t * Math.max(0, e));
	return {
		...t,
		spill: i(e.facadeSpill),
		rim: i(e.rim)
	};
}
function y(e, t, n) {
	let r = new Uint8Array(n * n), [i, a, o, s] = t, c = (o - i) / n, l = (s - a) / n;
	if (!(c > 0 && l > 0)) return r;
	for (let t of e) {
		let e = Infinity, o = -Infinity;
		for (let n of t) for (let [, t] of n) e = Math.min(e, t), o = Math.max(o, t);
		let s = Math.max(0, Math.floor((e - a) / l)), u = Math.min(n - 1, Math.ceil((o - a) / l));
		for (let e = s; e <= u; e++) {
			let o = a + (e + .5) * l, s = [];
			for (let e of t) for (let t = 0, n = e.length - 1; t < e.length; n = t++) {
				let [r, i] = e[t], [a, c] = e[n];
				i > o != c > o && s.push(r + (o - i) * (a - r) / (c - i));
			}
			s.sort((e, t) => e - t);
			for (let t = 0; t + 1 < s.length; t += 2) {
				let a = Math.max(0, Math.ceil((s[t] - i) / c - .5)), o = Math.min(n - 1, Math.floor((s[t + 1] - i) / c - .5));
				for (let t = a; t <= o; t++) r[e * n + t] = 255;
			}
		}
	}
	return r;
}
export { n as a, a as c, d, f, y as h, h as i, p as l, u as m, e as n, o, v as p, g as r, l as s, t, _ as u };
