import { d as e, g as t, h as n, o as r, p as i, r as a, u as o } from "./taste-palette-BlDz3Ebv.js";
var s = (e, t) => {
	let n = e * Math.PI / 180, r = t * Math.PI / 180;
	return [
		Math.sin(n) * Math.cos(r),
		Math.cos(n) * Math.cos(r),
		Math.sin(r)
	];
}, c = (e) => Math.min(1, Math.max(0, Number.isFinite(e) ? e : 0)), l = (e) => {
	let t = c(e);
	return t * t * (3 - 2 * t);
}, u = (e, t, n) => l((n - e) / Math.max(1e-9, t - e)), d = `
vec3 acesFit(vec3 v) { return (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081); }
vec3 acesFilmic(vec3 c) {
  c *= 1.0 / 0.6;
  c = vec3(dot(vec3(0.59719, 0.35458, 0.04823), c), dot(vec3(0.076, 0.90834, 0.01566), c), dot(vec3(0.0284, 0.13383, 0.83777), c));
  c = acesFit(c);
  return clamp(vec3(dot(vec3(1.60475, -0.53108, -0.07367), c), dot(vec3(-0.10208, 1.10813, -0.00605), c), dot(vec3(-0.00327, -0.07276, 1.07602), c)), 0.0, 1.0);
}
/** The Khronos PBR Neutral curve (core/taste-scene.ts pbrNeutral, the same constants), after NEUTRAL_GAIN. */
vec3 pbrNeutral(vec3 c) {
  c *= ${1.25.toFixed(2)};
  float low = min(c.r, min(c.g, c.b)), lift = low < 0.08 ? low - 6.25 * low * low : 0.04;
  c -= lift;
  float peak = max(c.r, max(c.g, c.b));
  if (peak < 0.76) return c;
  float room = 0.24, top = 1.0 - room * room / (peak + room - 0.76);
  c *= top / peak;
  return mix(c, vec3(top), 1.0 - 1.0 / (0.15 * (peak - top) + 1.0));
}
/** The room's own surfaces: mode 1 the ACES curve, 2 the neutral one (it keeps the hues). */
vec3 decorTone(vec3 c, float mode) { return mode > 1.5 ? pbrNeutral(c) : acesFilmic(c); }
`, f = (e, t) => .2126 * e[t] + .7152 * e[t + 1] + .0722 * e[t + 2];
function p(e, t, n, r, i, a) {
	let o = new Float32Array(r * i * 4), s = t / r, c = n / i;
	for (let l = 0; l < i; l++) for (let i = 0; i < r; i++) {
		let u = Math.floor(i * s), d = Math.max(u + 1, Math.floor((i + 1) * s)), f = Math.floor(l * c), p = Math.max(f + 1, Math.floor((l + 1) * c)), m = 0, h = 0, g = 0, _ = 0;
		for (let r = f; r < p && r < n; r++) for (let n = u; n < d && n < t; n++) {
			let i = (r * t + n) * 4, o = e[i], s = e[i + 1], c = e[i + 2];
			Number.isFinite(o) && Number.isFinite(s) && Number.isFinite(c) && (m += Math.min(a, Math.max(0, o)), h += Math.min(a, Math.max(0, s)), g += Math.min(a, Math.max(0, c)), _++);
		}
		let v = (l * r + i) * 4, y = _ ? 1 / _ : 0;
		o[v] = m * y, o[v + 1] = h * y, o[v + 2] = g * y, o[v + 3] = 1;
	}
	return {
		w: r,
		h: i,
		data: o
	};
}
function m(e, t) {
	let n = 2 * Math.PI * e, r = Math.PI * t, i = Math.sin(r);
	return [
		i * Math.sin(n),
		i * Math.cos(n),
		Math.cos(r)
	];
}
function h(e, t, n) {
	if (!(t >= 8 && n >= 4) || e.length < t * n * 4) return null;
	let r = Math.min(256, t), i = Math.min(128, n), a = p(e, t, n, r, i, 64), o = p(a.data, r, i, Math.min(64, r), Math.min(32, i), 64), s = {
		w: 32,
		h: 16,
		data: /* @__PURE__ */ new Float32Array(2048)
	}, c = [], l = [];
	for (let e = 0; e < o.h; e++) for (let t = 0; t < o.w; t++) c.push(m((t + .5) / o.w, (e + .5) / o.h)), l.push(Math.sin(Math.PI * (e + .5) / o.h));
	let u = -1, d = 0, h = .5, g = 0, _ = 0;
	for (let e = 0; e < 16; e++) for (let t = 0; t < 32; t++) {
		let n = m((t + .5) / 32, (e + .5) / 16), r = 0, i = 0, a = 0, p = 0;
		for (let e = 0; e < c.length; e++) {
			let t = c[e], s = n[0] * t[0] + n[1] * t[1] + n[2] * t[2];
			if (s <= 0) continue;
			let u = s * s, d = u * u * u * l[e];
			r += d * o.data[e * 4], i += d * o.data[e * 4 + 1], a += d * o.data[e * 4 + 2], p += d;
		}
		let v = (e * 32 + t) * 4, y = p > 0 ? 1 / p : 0;
		s.data[v] = r * y, s.data[v + 1] = i * y, s.data[v + 2] = a * y, s.data[v + 3] = 1;
		let b = f(s.data, v), x = Math.sin(Math.PI * (e + .5) / 16);
		b > u && e >= 4 && e < 10 && (u = b, d = (t + .5) / 32, h = (e + .5) / 16), e < 8 && (g += b * x, _ += x);
	}
	if (g = _ > 0 ? g / _ : 0, !(g > 1e-6)) return null;
	let v = 1 / g;
	for (let e of [a, s]) for (let t = 0; t < e.data.length; t += 4) e.data[t] *= v, e.data[t + 1] *= v, e.data[t + 2] *= v;
	return {
		gloss: a,
		rough: s,
		peakU: d,
		peakV: h,
		gain: v
	};
}
var g = (e, t) => ((e - t / 360) % 1 + 1) % 1, _ = "\nuniform sampler2D uEnvGloss; uniform sampler2D uEnvRough; uniform float uEnvOn; uniform float uEnvTurn; uniform float uEnvGain;\nvec2 envUv(vec3 d) { return vec2(fract(atan(d.x, d.y + 1e-6) / 6.2831853 + uEnvTurn), acos(clamp(d.z, -1.0, 1.0)) / 3.14159265); }\n/** The room around a direction: sharp (0) to rough (1). With no map: an even room. */\nvec3 envAt(vec3 d, float rough) {\n  if (uEnvOn < 0.5) return vec3(0.9);\n  vec2 uv = envUv(normalize(d));\n  return mix(texture2D(uEnvGloss, uv).rgb, texture2D(uEnvRough, uv).rgb, rough) * uEnvGain;\n}\n";
function v(e, t) {
	if (t && !t.windowSeen) return y(e, t.light);
	let n = e.plateR, r = e.wallBearing * Math.PI / 180, i = [Math.sin(r), Math.cos(r)], a = [Math.cos(r), -Math.sin(r)], o = s(e.keyAzimuth, e.keyElevation), c = Math.max(.25, o[0] * i[0] + o[1] * i[1]), l = o[0] * a[0] + o[1] * a[1], u = Math.max(-1.5, Math.min(1.5, l / c)), d = o[2] / c, f = e.wallAt * n, p = .09 * n, m = 1.17 * n, h = u * f, g = 2 * (m * Math.hypot(1, u) + 1.5 * p), _ = Math.min(.12 * n, .6 * d * Math.max(.05 * n, f - m)), v = d * (f + m + .3 * n), b = v + Math.max(.9 * n, .25 * v);
	return {
		f: i,
		u: a,
		wallAt: f,
		shift: u,
		slope: d,
		center: h,
		pane: g,
		left: h - 1.5 * g,
		right: h + 1.5 * g,
		sill: _,
		transom: v,
		top: b,
		bar: p,
		height: b + .6 * n,
		thick: .12 * n,
		soft: .012 * n,
		rows: 0
	};
}
function y(e, t) {
	let n = e.plateR, r = e.wallBearing * Math.PI / 180, i = [Math.sin(r), Math.cos(r)], a = [Math.cos(r), -Math.sin(r)], o = s(e.keyAzimuth, e.keyElevation), c = Math.max(.25, o[0] * i[0] + o[1] * i[1]), l = o[0] * a[0] + o[1] * a[1], u = Math.max(-1.5, Math.min(1.5, l / c)), d = o[2] / c, f = t.wallAt * n, p = t.pane * n, m = t.row * n, h = u * f, g = .5 * t.panes * p, _ = d * f + .5 * m, v = _ + Math.ceil(d * 14 * n / m) * m;
	return {
		f: i,
		u: a,
		wallAt: f,
		shift: u,
		slope: d,
		center: h,
		pane: p,
		left: h - g,
		right: h + g,
		sill: 0,
		transom: _,
		top: v,
		bar: t.bar * n,
		height: v + .6 * n,
		thick: .12 * n,
		soft: t.soft * n,
		rows: m
	};
}
var b = "\nuniform vec4 uWinA; uniform vec4 uWinB; uniform vec4 uWinC; uniform vec4 uWinD;\n/** core/taste-scene.ts windowLight: q from the plate's center (m). uWinA f.xy, wallAt, shift; uWinB slope, center, pane, bar; uWinC sill, transom, top, soft; uWinD left, right, rows. */\nfloat winFold(float v, float p) { return v - p * floor(v / p + 0.5); }\nfloat winBar(float d, float s) { return 1.0 - smoothstep(0.5 * uWinB.w - s, 0.5 * uWinB.w + s, abs(d)); }\n/** The light that reaches q along a way that meets the wall shift m along it and slope m up per metre of distance; k widens the penumbra. */\nfloat windowThrough(vec2 q, float shift, float slope, float k) {\n  float sw = uWinA.z - dot(q, uWinA.xy);\n  if (sw <= 0.0) return 0.0;\n  float lat = dot(q, vec2(uWinA.y, -uWinA.x)) + shift * sw, hh = slope * sw, soft = k * (uWinC.w + 0.02 * sw), hs = soft * max(0.3, slope);\n  float inside = smoothstep(-soft, soft, lat - uWinD.x) * (1.0 - smoothstep(-soft, soft, lat - uWinD.y)) * smoothstep(-hs, hs, hh - uWinC.x) * (1.0 - smoothstep(-hs, hs, hh - uWinC.z));\n  float bars = max(winBar(winFold(lat - uWinB.y - 0.5 * uWinB.z, uWinB.z), soft), winBar(uWinD.z > 0.0 ? winFold(hh - uWinC.y, uWinD.z) : hh - uWinC.y, hs));\n  return inside * (1.0 - bars);\n}\nfloat windowLight(vec2 q) { return windowThrough(q, uWinA.w, uWinB.x, 1.0); }\n/** The same light at a point z m over the table (core/taste-scene.ts windowLight with z): ONE window for everything\n *  that stands in the scene, so the frame's shade crosses the table, the plate, the menu, the leaves, the flag and the\n *  beads as one pattern, each at its own height. */\nfloat windowAt(vec2 q, float z) {\n  float sw = uWinA.z - dot(q, uWinA.xy);\n  if (sw <= 0.0) return 0.0;\n  float lat = dot(q, vec2(uWinA.y, -uWinA.x)) + uWinA.w * sw, hh = uWinB.x * sw + z, soft = uWinC.w + 0.02 * sw, hs = soft * max(0.3, uWinB.x);\n  float inside = smoothstep(-soft, soft, lat - uWinD.x) * (1.0 - smoothstep(-soft, soft, lat - uWinD.y)) * smoothstep(-hs, hs, hh - uWinC.x) * (1.0 - smoothstep(-hs, hs, hh - uWinC.z));\n  float bars = max(winBar(winFold(lat - uWinB.y - 0.5 * uWinB.z, uWinB.z), soft), winBar(uWinD.z > 0.0 ? winFold(hh - uWinC.y, uWinD.z) : hh - uWinC.y, hs));\n  return inside * (1.0 - bars);\n}\n";
function x(e) {
	let t = 12 * e.wallAt, n = e.thick, r = e.bar, i = .45 * n, a = [
		{
			a0: -t,
			a1: e.left,
			d0: 0,
			d1: n,
			z0: 0,
			z1: e.height,
			kind: 0
		},
		{
			a0: e.right,
			a1: t,
			d0: 0,
			d1: n,
			z0: 0,
			z1: e.height,
			kind: 0
		},
		{
			a0: e.left,
			a1: e.right,
			d0: 0,
			d1: n,
			z0: 0,
			z1: e.sill,
			kind: 0
		},
		{
			a0: e.left,
			a1: e.right,
			d0: 0,
			d1: n,
			z0: e.top,
			z1: e.height,
			kind: 0
		},
		{
			a0: e.left - r,
			a1: e.right + r,
			d0: -.6 * n,
			d1: n,
			z0: e.sill - .35 * r,
			z1: e.sill,
			kind: 1
		},
		{
			a0: e.left,
			a1: e.right,
			d0: i,
			d1: i + .5 * r,
			z0: e.transom - .5 * r,
			z1: e.transom + .5 * r,
			kind: 1
		},
		{
			a0: e.left,
			a1: e.right,
			d0: n,
			d1: n + 1,
			z0: e.sill,
			z1: e.top,
			kind: 2
		}
	];
	for (let t of [e.center - .5 * e.pane, e.center + .5 * e.pane]) a.push({
		a0: t - .5 * r,
		a1: t + .5 * r,
		d0: i,
		d1: i + .5 * r,
		z0: e.sill,
		z1: e.top,
		kind: 1
	});
	return a;
}
var S = {
	tableHalf: 5.6,
	tableFront: 3.1,
	tableThick: .22,
	floorDrop: 5,
	rimOut: 1.3,
	rimLip: .075,
	roomAt: .55,
	sunset: .4,
	wallHeight: 18,
	view: {},
	windowSeen: !1,
	light: {
		wallAt: 4.6,
		pane: 1.5,
		panes: 6,
		row: .9,
		bar: .12,
		soft: .03
	},
	wood: {
		plank: .82,
		color: "#9C6B42",
		gloss: .55,
		dusk: 7
	},
	cloth: {
		enabled: !0,
		color: "#E9E4D8",
		folds: 1
	},
	napkin: {
		enabled: !0,
		wide: [-1.72, -1.02],
		tall: [-1.25, -1.9],
		size: [1.25, 1.25],
		turn: 11,
		color: "#E7E0D0",
		onCloth: !1,
		cutlery: !1
	},
	north: {
		enabled: !0,
		ink: "#2B3A42",
		size: .075
	},
	scale: {
		enabled: !1,
		at: -90,
		size: .058,
		ink: "#2B3A42"
	},
	menu: {
		enabled: !0,
		wide: [2.62, .08],
		tall: [2.7, -.2],
		tower: [2.7, -.2],
		width: 2,
		turn: -8,
		standing: !0,
		timing: {}
	}
};
function C(e) {
	let t = {
		...S,
		...e && typeof e == "object" ? e : {}
	}, n = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r, r = S, i = (e) => e && typeof e == "object" ? e : {}, a = i(t.light), o = i(t.wood), s = i(t.napkin), c = i(t.north), l = i(t.menu), u = i(t.cloth), d = i(t.scale), f = (e, t) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e) ? e : t, p = (e, t) => Array.isArray(e) && e.length === 2 ? [n(e[0], -12, 12, t[0]), n(e[1], -12, 12, t[1])] : [...t];
	return {
		tableHalf: n(t.tableHalf, 2, 30, S.tableHalf),
		tableFront: n(t.tableFront, 1.5, 30, S.tableFront),
		tableThick: n(t.tableThick, .05, 1, S.tableThick),
		floorDrop: n(t.floorDrop, 1, 12, S.floorDrop),
		rimOut: n(t.rimOut, 1.08, 1.5, S.rimOut),
		rimLip: n(t.rimLip, .02, .2, S.rimLip),
		roomAt: n(t.roomAt, .5, .95, S.roomAt),
		sunset: n(t.sunset, 0, 1, S.sunset),
		wallHeight: n(t.wallHeight, 6, 60, S.wallHeight),
		view: t.view && typeof t.view == "object" ? t.view : {},
		windowSeen: t.windowSeen === !0,
		light: {
			wallAt: n(a.wallAt, 2.5, 12, r.light.wallAt),
			pane: n(a.pane, .4, 6, r.light.pane),
			panes: Math.round(n(a.panes, 1, 12, r.light.panes)),
			row: n(a.row, .15, 6, r.light.row),
			bar: n(a.bar, .02, .5, r.light.bar),
			soft: n(a.soft, .005, .3, r.light.soft)
		},
		wood: {
			plank: n(o.plank, .2, 4, r.wood.plank),
			color: f(o.color, r.wood.color),
			gloss: n(o.gloss, 0, 1, r.wood.gloss),
			dusk: n(o.dusk, 3, 40, r.wood.dusk)
		},
		cloth: {
			enabled: u.enabled !== !1,
			color: f(u.color, r.cloth.color),
			folds: n(u.folds, 0, 1, r.cloth.folds)
		},
		napkin: {
			enabled: s.enabled !== !1,
			wide: p(s.wide, r.napkin.wide),
			tall: p(s.tall, r.napkin.tall),
			size: [n(Array.isArray(s.size) ? s.size[0] : void 0, .3, 4, r.napkin.size[0]), n(Array.isArray(s.size) ? s.size[1] : void 0, .3, 4, r.napkin.size[1])],
			turn: n(s.turn, -180, 180, r.napkin.turn),
			color: f(s.color, r.napkin.color),
			onCloth: s.onCloth === !0,
			cutlery: s.cutlery === !0
		},
		north: {
			enabled: c.enabled !== !1,
			ink: f(c.ink, r.north.ink),
			size: n(c.size, .03, .12, r.north.size)
		},
		scale: {
			enabled: d.enabled === !0,
			at: n(d.at, -180, 180, r.scale.at),
			size: n(d.size, .03, .12, r.scale.size),
			ink: f(d.ink, r.scale.ink)
		},
		menu: {
			enabled: l.enabled !== !1,
			wide: p(l.wide, r.menu.wide),
			tall: p(l.tall, r.menu.tall),
			tower: p(l.tower, r.menu.tower),
			width: n(l.width, .5, 6, r.menu.width),
			turn: n(l.turn, -180, 180, r.menu.turn),
			standing: l.standing !== !1,
			timing: Object.fromEntries(Object.entries(l.timing && typeof l.timing == "object" ? l.timing : {}).filter(([e, t]) => [
				"revealAt",
				"dishesAt",
				"stagger",
				"fade"
			].includes(e) && typeof t == "number" && Number.isFinite(t)))
		}
	};
}
function ee(e, t) {
	let n = (2 * e / 1e3).toFixed(1);
	return t === "ro" ? `Farfuria are ${n.replace(".", ",")} km în diametru.` : `The plate is ${n} km across.`;
}
var te = (e) => 1 + .6 * (e.rimOut - 1);
function ne(e, t) {
	let { pts: n, top: r } = w(e);
	for (let e = 1; e < r; e++) if (t <= n[e][0]) {
		let [r, i] = n[e - 1], [a, o] = n[e];
		return i + (o - i) * (t - r) / Math.max(1e-9, a - r);
	}
	return n[r - 1][1];
}
var re = (e, t) => u(e.roomAt, 1, t), ie = (e, t) => e * (1 + 7 * (1 - c(t)) * (1 - c(t))), ae = (e, t) => [
	e[0] + (1.22 - e[0]) * t,
	e[1] + (.84 - e[1]) * t,
	e[2] + (.56 - e[2]) * t
];
function oe(e, t) {
	let n = e.wallBearing * Math.PI / 180, r = !t.windowSeen;
	return {
		R: e.plateR,
		u: [Math.cos(n), -Math.sin(n)],
		f: [Math.sin(n), Math.cos(n)],
		halfW: r ? 40 : t.tableHalf,
		front: r ? 40 : t.tableFront,
		back: (r ? t.light.wallAt : e.wallAt) - .072,
		plate: t.rimOut,
		lip: t.rimLip
	};
}
function w(e) {
	let t = e.rimOut - 1, n = e.rimLip, r = .3 * n, i = [];
	for (let e = 0; e <= 8; e++) {
		let r = e / 8;
		i.push([1 + .24 * t * r, .56 * n * r * r * (3 - 2 * r)]);
	}
	for (let e = 1; e <= 8; e++) {
		let a = e / 8;
		i.push([1 + t * (.24 + (.76 - r / (2 * t)) * a), n * (.56 + .44 * (.8 * a + .2 * a * a))]);
	}
	let a = i.length;
	for (let e = 1; e <= 6; e++) {
		let a = e / 6 * Math.PI;
		i.push([1 + t - .5 * r + .5 * r * Math.sin(a), n - .5 * r + .5 * r * Math.cos(a)]);
	}
	let o = 1 + .2 * t;
	for (let e = 1; e <= 6; e++) {
		let a = e / 6;
		i.push([1 + t - .5 * r - (t - .5 * r - .2 * t) * a, (n - r) * (1 - a) * (1 - a)]);
	}
	return {
		pts: i,
		top: a,
		foot: o
	};
}
function se(e, t, n) {
	let r = 12 * e.wallAt;
	return [{
		a0: -r,
		a1: r,
		d0: 0,
		d1: e.thick,
		z0: e.height,
		z1: Math.max(e.height + t, n.wallHeight * t),
		kind: 0
	}, {
		a0: -r,
		a1: r,
		d0: 0,
		d1: e.thick,
		z0: -n.floorDrop * t,
		z1: 0,
		kind: 0
	}];
}
function ce(e) {
	let t = (t) => [
		e[t],
		e[4 + t],
		e[8 + t],
		e[12 + t]
	], [n, r, i] = [
		t(0),
		t(1),
		t(3)
	], a = n[0] * (r[1] * i[2] - r[2] * i[1]) - n[1] * (r[0] * i[2] - r[2] * i[0]) + n[2] * (r[0] * i[1] - r[1] * i[0]);
	return Math.abs(a) > 1e-30 ? [
		(-n[3] * (r[1] * i[2] - r[2] * i[1]) - n[1] * (-r[3] * i[2] + r[2] * i[3]) + n[2] * (-r[3] * i[1] + r[1] * i[3])) / a,
		(n[0] * (-r[3] * i[2] + r[2] * i[3]) + n[3] * (r[0] * i[2] - r[2] * i[0]) + n[2] * (-r[0] * i[3] + r[3] * i[0])) / a,
		(n[0] * (-r[1] * i[3] + r[3] * i[1]) - n[1] * (-r[0] * i[3] + r[3] * i[0]) - n[3] * (r[0] * i[1] - r[1] * i[0])) / a
	] : null;
}
var T = {
	enabled: !1,
	at: .4,
	rise: 1.6,
	labels: {
		en: [],
		ro: []
	},
	from: {
		en: [],
		ro: []
	},
	labelsAt: 2.3,
	labelFade: .5,
	swapAt: .5,
	swap: 1.5,
	sinkAt: -1,
	sink: .6,
	wide: [1.39, -.41],
	tall: [-.98, -1.56],
	size: [
		.3,
		.3,
		.76
	],
	type: 20,
	font: "Inter, system-ui, sans-serif"
}, E = (e) => {
	let t = (e) => Array.isArray(e) ? e.filter((e) => typeof e == "string" && e.trim()).map((e) => String(e).trim()).slice(0, 6) : [], n = e ?? {};
	return {
		en: t(n.en),
		ro: t(n.ro)
	};
};
function le(e) {
	let t = {
		...T,
		...e && typeof e == "object" ? e : {}
	}, n = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r, r = (e, t) => Array.isArray(e) && e.length === 2 ? [n(e[0], -6, 6, t[0]), n(e[1], -6, 6, t[1])] : [...t], i = E(t.labels), a = Array.isArray(t.size) && t.size.length === 3 ? t.size : T.size;
	return {
		enabled: t.enabled === !0 && i.en.length > 0,
		at: n(t.at, 0, 60, .4),
		rise: n(t.rise, 0, 10, 1.6),
		labels: i,
		from: E(t.from),
		labelsAt: n(t.labelsAt, 0, 60, 2.3),
		labelFade: n(t.labelFade, 0, 10, .5),
		swapAt: n(t.swapAt, 0, 60, .5),
		swap: n(t.swap, 0, 10, 1.5),
		sinkAt: n(t.sinkAt, -1, 60, -1),
		sink: n(t.sink, 0, 10, .6),
		wide: r(t.wide, T.wide),
		tall: r(t.tall, T.tall),
		size: [
			n(a[0], .1, 3, .3),
			n(a[1], .1, 3, .3),
			n(a[2], .1, 3, .76)
		],
		type: n(t.type, 10, 60, 20),
		font: typeof t.font == "string" && t.font ? t.font : T.font
	};
}
var ue = (e, t) => t === "ro" && e.ro.length ? e.ro : e.en;
function de(e, t, n = !1) {
	if (!e.enabled) return {
		up: 0,
		old: 0,
		tags: 0,
		mix: 1
	};
	let r = e.sinkAt >= 0;
	if (n) return {
		up: +!r,
		old: 0,
		tags: +!r,
		mix: 1
	};
	let i = e.rise > 0 ? l((t - e.at) / e.rise) : 1, a = r ? e.sink > 0 ? l((t - e.sinkAt) / e.sink) : +(t >= e.sinkAt) : 0, o = r ? e.sink > 0 ? l((t - e.sinkAt) / (.4 * e.sink)) : a : 0, s = e.from.en.length > 0, c = Math.max(1e-6, e.swap), u = s ? 1 - l((t - e.swapAt) / (.4 * c)) : 0, d = s ? l((t - e.swapAt - .6 * c) / (.4 * c)) : e.labelFade > 0 ? l((t - e.labelsAt) / e.labelFade) : +(t >= e.labelsAt);
	return {
		up: i * (1 - a),
		old: u * i * (1 - o),
		tags: d * i * (1 - o),
		mix: s ? l((t - e.swapAt - .3 * c) / (.4 * c)) : 1
	};
}
var fe = (e) => e.enabled ? Math.max(e.at + e.rise, e.from.en.length ? e.swapAt + e.swap : e.labelsAt + e.labelFade, e.sinkAt >= 0 ? e.sinkAt + e.sink : 0) : 0;
function pe(e, t, n, r) {
	let i = n * Math.PI / 180, a = [Math.sin(i), Math.cos(i)], o = [Math.cos(i), -Math.sin(i)], [s, c] = r > 1.2 ? e.wide : e.tall;
	return {
		x: t * (s * o[0] + c * a[0]),
		y: t * (s * o[1] + c * a[1]),
		hw: .5 * e.size[0] * t,
		hd: .5 * e.size[1] * t,
		h: e.size[2] * t,
		u: o,
		f: a
	};
}
var me = (e, t, n, r = 1) => t > 0 && n > 0 ? Math.max(e, .5 * t * r * n) : e;
function he(e, t, n, r) {
	let i = r * Math.PI / 180, a = Math.cos(i), o = Math.sin(i);
	return [
		[-1, -1],
		[1, -1],
		[1, 1],
		[-1, 1]
	].map(([r, i]) => [
		e[0] + .5 * (r * t * a - i * n * o),
		e[1] + .5 * (r * t * o + i * n * a),
		0
	]);
}
var ge = 1448 / 1024;
function _e(e, t) {
	return {
		at: t > 1.2 ? e.menu.wide : t < .65 ? e.menu.tower : e.menu.tall,
		w: e.menu.width,
		h: e.menu.width * ge,
		turn: e.menu.turn
	};
}
var D = (e) => Math.min(1, Math.max(0, Number.isFinite(e) ? e : 0)), O = [
	"restaurant",
	"cafe",
	"bakery",
	"fast_food",
	"other"
], ve = (e) => e === "restaurant" || e === "cafe" || e === "bakery" || e === "fast_food" ? e : "other";
function k(e) {
	let t = [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)), n = .2126 * t[0] + .7152 * t[1] + .0722 * t[2] < 48;
	return `#${t.map((e) => Math.round(n ? e + .3 * (128 - e) : .58 * e).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}
var ye = Object.fromEntries(Object.entries(i).map(([e, t]) => [e, k(t)])), A = {
	enabled: !1,
	at: 1,
	fall: 3.2,
	air: .3,
	byKind: .7,
	sizePx: 7,
	drop: 900,
	colors: { ...i },
	ring: r,
	halo: a,
	rings: { ...ye },
	ringPx: .6,
	beyond: !1,
	beyondRing: [1.36, 1.56]
}, be = /^#[0-9a-f]{6}$/i;
function j(e) {
	let t = {
		...A,
		...e && typeof e == "object" ? e : {}
	}, n = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r, o = (e, t) => typeof e == "string" && be.test(e) ? e : t, s = t.colors && typeof t.colors == "object" ? t.colors : {}, c = Object.fromEntries(O.map((e) => [e, o(s[e], i[e])]));
	return {
		enabled: t.enabled === !0,
		at: n(t.at, 0, 60, 1),
		fall: n(t.fall, 0, 20, 3.2),
		air: n(t.air, .05, 1, .3),
		byKind: n(t.byKind, 0, 1, .7),
		sizePx: n(t.sizePx, 2, 30, 7),
		drop: n(t.drop, 0, 5e3, 900),
		colors: c,
		ring: o(t.ring, r),
		halo: o(t.halo, a),
		rings: Object.fromEntries(O.map((e) => [e, k(c[e])])),
		ringPx: n(t.ringPx, .3, 3, .6),
		beyond: t.beyond === !0,
		beyondRing: Array.isArray(t.beyondRing) && t.beyondRing.length === 2 ? [n(t.beyondRing[0], 1.05, 6, 1.36), Math.max(n(t.beyondRing[0], 1.05, 6, 1.36), n(t.beyondRing[1], 1.05, 6, 1.56))] : [...A.beyondRing]
	};
}
var xe = .6180339887498949;
function Se(e, t, n = A.byKind) {
	let r = e * xe % 1, i = D(n), a = O.length;
	return (1 - i) * r + i * ((O.indexOf(t) + r) / a);
}
function Ce(e, t, n, r = A) {
	let i = 111320 * Math.cos(t[1] * Math.PI / 180), a = /* @__PURE__ */ new Set(), o = Object.fromEntries(O.map((e) => [e, 0])), s = [], c = 0, l = 0;
	return e.forEach((e, u) => {
		if (!e || !Number.isFinite(e.lng) || !Number.isFinite(e.lat)) return;
		let d = ve(e.kind), f = e.id ? String(e.id) : `${e.lng.toFixed(7)},${e.lat.toFixed(7)},${d}`;
		a.has(f) || (a.add(f), l += 1, Math.hypot((e.lng - t[0]) * i, (e.lat - t[1]) * 110574) > n ? c += 1 : (o[d] += 1, s.push({
			i: u,
			id: f,
			lng: e.lng,
			lat: e.lat,
			kind: d,
			turn: Se(u, d, r.byKind)
		})));
	}), {
		beads: s,
		counts: o,
		beyond: c,
		places: l
	};
}
function we(e, t, n, r = A.beyondRing) {
	let i = 111320 * Math.cos(t[1] * Math.PI / 180), a = /* @__PURE__ */ new Set(), o = [];
	e.forEach((e, r) => {
		if (!e || !Number.isFinite(e.lng) || !Number.isFinite(e.lat)) return;
		let s = ve(e.kind), c = e.id ? String(e.id) : `${e.lng.toFixed(7)},${e.lat.toFixed(7)},${s}`;
		if (a.has(c)) return;
		a.add(c);
		let l = (e.lng - t[0]) * i, u = (e.lat - t[1]) * 110574, d = Math.hypot(l, u);
		d > n && o.push({
			i: r,
			id: c,
			kind: s,
			dist: d,
			bearing: Math.atan2(l, u),
			x: 0,
			y: 0
		});
	});
	let s = o.reduce((e, t) => Math.max(e, t.dist), n);
	for (let e of o) {
		let t = n * (r[0] + (r[1] - r[0]) * (s > n ? (e.dist - n) / (s - n) : 0));
		e.x = t * Math.sin(e.bearing), e.y = t * Math.cos(e.bearing);
	}
	return o;
}
var M = (e, t, n = !1) => e.enabled ? n || !(e.fall > 0) ? 1 : D((t - e.at) / e.fall) : 0, Te = (e) => e.enabled && e.fall > 0 ? e.at + e.fall : 0;
function Ee(e, t, n = A.air) {
	let r = Math.min(1, Math.max(.05, n));
	return D((D(e) - (1 - r) * D(t)) / r);
}
var De = {
	fall: .5,
	one: .8,
	two: .94
};
function Oe(e, t, n, r, i = A.drop) {
	let a = D(e), o = De;
	if (a >= o.two) return {
		x: n[0],
		y: n[1],
		z: 0
	};
	let s = 2 * Math.PI * (t * .5698402909980532 % 1), c = r * (.02 + .04 * (t * .7548776662466927 % 1)), l = .95 * r, u = n[0] + c * Math.cos(s), d = n[1] + c * Math.sin(s);
	Math.hypot(u, d) > l && (u = n[0] - c * Math.cos(s), d = n[1] - c * Math.sin(s));
	let f = Math.hypot(u, d);
	if (f > l) {
		let e = Math.min(l, Math.hypot(n[0], n[1])) / f;
		u *= e, d *= e;
	}
	if (a < o.fall) {
		let e = a / o.fall;
		return {
			x: u,
			y: d,
			z: i * (1 - e * e)
		};
	}
	let p = a < o.one, m = p ? (a - o.fall) / (o.one - o.fall) : (a - o.one) / (o.two - o.one), h = p ? 0 : .65, g = h + ((p ? .65 : 1) - h) * m;
	return {
		x: u + (n[0] - u) * g,
		y: d + (n[1] - d) * g,
		z: i * (p ? 1 / 6 : 1 / 20) * 4 * m * (1 - m)
	};
}
var N = (e) => Math.min(1, Math.max(0, Number.isFinite(e) ? e : 0)), ke = (e) => 1 - (1 - N(e)) ** 3, Ae = (e) => {
	let t = N(e);
	return t * t * (3 - 2 * t);
}, je = ["Varză à la Cluj", "Kolozsvári káposzta"], P = {
	enabled: !1,
	at: -1,
	after: .3,
	rise: 1.1,
	unfurl: .9,
	lngLat: null,
	stick: 2e3,
	stickR: 26,
	flag: [2400, 1060],
	bearing: -15,
	wave: 26,
	waves: .8,
	speed: .4,
	breath: 105,
	curl: 44,
	crease: 9,
	thick: 9,
	t0: 0,
	lines: [...je],
	font: "Fraunces, 'Iowan Old Style', Georgia, serif",
	weight: 600,
	paper: a,
	ink: r,
	wood: n,
	woodShade: t
}, Me = /^#[0-9a-f]{6}$/i;
function Ne(e) {
	let i = {
		...P,
		...e && typeof e == "object" ? e : {}
	}, o = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r, s = (e, t) => typeof e == "string" && Me.test(e) ? e : t, c = Array.isArray(i.lines) ? i.lines.filter((e) => typeof e == "string" && e.trim()).map((e) => String(e).trim()).slice(0, 2) : [], l = Array.isArray(i.flag) && i.flag.length === 2 ? i.flag : P.flag, u = Array.isArray(i.lngLat) && i.lngLat.length === 2 && i.lngLat.every((e) => typeof e == "number" && Number.isFinite(e)) ? [i.lngLat[0], i.lngLat[1]] : null;
	return {
		enabled: i.enabled === !0 && c.length > 0,
		at: o(i.at, -1, 60, -1),
		after: o(i.after, 0, 20, .3),
		rise: o(i.rise, 0, 10, 1.1),
		unfurl: o(i.unfurl, 0, 10, .9),
		lngLat: u,
		stick: o(i.stick, 100, 6e3, 2e3),
		stickR: o(i.stickR, 2, 200, 26),
		flag: [o(l[0], 100, 6e3, 2400), o(l[1], 50, 4e3, 1060)],
		bearing: o(i.bearing, -360, 360, -15),
		wave: o(i.wave, 0, 400, 26),
		waves: o(i.waves, .2, 4, .8),
		speed: o(i.speed, 0, 2, .4),
		breath: o(i.breath, 0, 200, 105),
		curl: o(i.curl, 0, 300, 44),
		crease: o(i.crease, 0, 80, 9),
		thick: o(i.thick, 0, 60, 9),
		t0: o(i.t0, 0, 600, 0),
		lines: c.length ? c : [...je],
		font: typeof i.font == "string" && i.font ? i.font : P.font,
		weight: o(i.weight, 100, 900, 600),
		paper: s(i.paper, a),
		ink: s(i.ink, r),
		wood: s(i.wood, n),
		woodShade: s(i.woodShade, t)
	};
}
var Pe = (e, t = 0) => e.at >= 0 ? e.at : Math.max(0, t) + e.after, Fe = (e, t = 0) => e.enabled ? Pe(e, t) + Math.max(e.rise, .5 * e.rise + e.unfurl) : 0;
function F(e, t, n = !1, r = 0) {
	if (!e.enabled) return {
		up: 0,
		unfurl: 0,
		t: 0
	};
	if (n) return {
		up: 1,
		unfurl: 1,
		t: 0
	};
	let i = t - Pe(e, r);
	return {
		up: e.rise > 0 ? ke(i / e.rise) : +(i >= 0),
		unfurl: e.unfurl > 0 ? Ae((i - .5 * e.rise) / e.unfurl) : +(i >= .5 * e.rise),
		t: (e.t0 ?? 0) + Math.max(0, Number.isFinite(t) ? t : 0)
	};
}
function Ie(e, t, n, r = P) {
	let i = N(e), a = N(t), o = i ** 1.3, s = 2 * Math.PI, c = r.wave * o * (.74 * Math.sin(s * r.waves * i) + .26 * Math.sin(s * 2.3 * r.waves * i + 1.1 * a)), l = (r.curl ?? 0) * i * i * (.8 + .2 * a), u = -(r.crease ?? 0) * Math.exp(-(((i - .075) / .035) ** 2)) * Math.min(1, i / .03), d = (r.breath ?? 0) * o * (.8 * Math.sin(s * (.22 * i - r.speed * n)) + .2 * Math.sin(s * (.8 * i - 1.7 * r.speed * n) + .9 * a));
	return c + l + u + d;
}
function Le(e) {
	let t = e * Math.PI / 180;
	return {
		along: [Math.cos(t), -Math.sin(t)],
		normal: [Math.sin(t), Math.cos(t)]
	};
}
function Re(e, t, n, r) {
	let i = Math.round(.055 * e), a = Math.round(.05 * e), o = e - i - 2 * a, s = r.length > 1 ? [.3 * t, .215 * t] : [.36 * t], c = Math.max(...s.map((e, t) => n(e, t)));
	c > o && (s = s.map((e) => e * o / c));
	let l = .32 * (s[1] ?? 0), u = (t - (s[0] + (s[1] ? l + s[1] : 0))) / 2;
	return {
		hem: i,
		x: i + a + o / 2,
		size: s,
		y: s.length > 1 ? [u + .5 * s[0], u + s[0] + l + .5 * s[1]] : [t / 2]
	};
}
var I = (e) => Math.min(1, Math.max(0, Number.isFinite(e) ? e : 0)), L = (e) => {
	let t = I(e);
	return t * t * (3 - 2 * t);
}, R = (e) => 1 - (1 - I(e)) ** 3, ze = [
	10,
	25,
	50,
	100
], z = {
	enabled: !1,
	at: 2.4,
	fade: .6,
	until: -1,
	angles: [
		-160,
		-136,
		-44,
		-20
	],
	rim: 1.16,
	labels: {
		en: [
			"10 per km²",
			"25",
			"50",
			"100 or more"
		],
		ro: [
			"10 pe km²",
			"25",
			"50",
			"100 sau mai multe"
		]
	},
	type: 19,
	color: "#5E6764",
	font: "Fraunces, 'Iowan Old Style', Georgia, serif"
}, B = {
	enabled: !1,
	content: "density",
	board: !0,
	center: null,
	blockW: 6400,
	blockH: 4800,
	plinth: 260,
	relief: 2,
	cell: 20,
	kernel: "gaussian",
	sigma: 375,
	height: 640,
	gamma: .6,
	terrace: 1,
	breaks: [...ze],
	ramp: [...e],
	ink: r,
	paper: o,
	rest: o,
	line: 2.2,
	rise: 3,
	riseDelay: 1,
	grains: !0,
	grainSize: 22,
	grainsAt: 3.2,
	grainsFall: 2.4,
	top10: !1,
	topShare: .1,
	topAt: 1.5,
	topFade: 1.2,
	topLift: 90,
	glow: .1,
	mute: !1,
	keyAzimuth: 305,
	keyElevation: 38,
	keySoft: .22,
	shadow: .55,
	ao: .55,
	fill: .18,
	rim: .06,
	leafAt: 1,
	leafEvery: 2,
	leafRise: 2,
	fold: !1,
	foldAt: .4,
	form: "inverted",
	foldTo: "",
	morphAt: .5,
	morph: 0,
	moundEdge: .5,
	moundTerrace: .5,
	gather: !1,
	gatherAt: -1,
	gatherFall: 2.9,
	gatherBack: !1,
	neutral: !1,
	gobo: !1,
	barDim: .93,
	goboLeaf: .5,
	leafWave: 0,
	edgeGlow: .06,
	leaders: z,
	ripple: 24,
	veins: 1,
	plate: !0,
	plateR: 3900,
	plateIn: 0,
	ribs: 7,
	env: !0,
	envGain: 1,
	aces: !0,
	wall: !0,
	wallAt: 1.25,
	wallBearing: -15,
	windowOnDisc: .35,
	grainPx: 5.5,
	tray: T,
	leafSlope: .9,
	leafStep: 280,
	leafClear: .05,
	spices: A,
	flag: P,
	series: "",
	coverage: .5
};
function Be(e) {
	let t = {
		...z,
		...e && typeof e == "object" ? e : {}
	}, n = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r, r = (e, t) => Array.isArray(e) && e.length && e.every((e) => typeof e == "string" && e.trim()) ? e.map((e) => String(e).trim()).slice(0, 4) : [...t], i = t.labels && typeof t.labels == "object" ? t.labels : {};
	return {
		enabled: t.enabled === !0,
		at: n(t.at, 0, 60, 2.4),
		fade: n(t.fade, 0, 10, .6),
		until: n(t.until, -1, 60, -1),
		angles: Array.isArray(t.angles) && t.angles.length >= 4 && t.angles.every((e) => typeof e == "number" && Number.isFinite(e)) ? t.angles.slice(0, 4) : [...z.angles],
		rim: n(t.rim, 1.02, 1.45, 1.16),
		labels: {
			en: r(i.en, z.labels.en),
			ro: r(i.ro, z.labels.ro)
		},
		type: n(t.type, 10, 40, 19),
		color: typeof t.color == "string" && /^#[0-9a-f]{6}$/i.test(t.color) ? t.color : z.color,
		font: typeof t.font == "string" && t.font ? t.font : z.font
	};
}
function Ve(e, t, n = !1) {
	if (!e.enabled) return 0;
	if (n) return e.until >= 0 ? 0 : 1;
	let r = (t) => e.fade > 0 ? L(t / e.fade) : +(t >= 0);
	return r(t - e.at) * (e.until >= 0 ? 1 - r(t - e.until) : 1);
}
function He(e, t) {
	let n = H(e, ...t.center ?? e.peak), r = t.plateR, i = t.wallBearing * Math.PI / 180, a = [], o = t.breaks;
	for (let s = 0; s < Math.min(4, o.length); s++) {
		let c = (t.leaders.angles[s] ?? 0) * Math.PI / 180, l = t.leaders.rim * Math.cos(c), u = t.leaders.rim * Math.sin(c), d = [r * (l * Math.cos(i) + u * Math.sin(i)), r * (-l * Math.sin(i) + u * Math.cos(i))], f = n[0] + d[0] / e.cell, p = n[1] + d[1] / e.cell, m = -1, h = Infinity, g = -1, _ = Infinity;
		for (let t = 0; t < e.v.length; t++) {
			let i = e.v[t];
			if (W(i, o) !== s) continue;
			let a = t % e.cols, c = (t - a) / e.cols;
			if (Math.hypot(a - n[0], c - n[1]) * e.cell > .9 * r) continue;
			let l = (a - f) ** 2 + (c - p) ** 2;
			l < _ && (_ = l, g = t), i >= 1.25 * o[s] && l < h && (h = l, m = t);
		}
		let v = m >= 0 ? m : g;
		if (s === Math.min(4, o.length) - 1 && W(e.max, o) === s) {
			let [t, n] = H(e, ...e.peak), r = Math.round(n) * e.cols + Math.round(t);
			W(e.v[r] ?? 0, o) === s && (v = r);
		}
		v >= 0 && a.push({
			k: s,
			at: [v % e.cols, Math.floor(v / e.cols)],
			rim: d
		});
	}
	return a;
}
function Ue(e) {
	let t = {
		...B,
		...e?.tasteRelief ?? {}
	}, n = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r, r = Array.isArray(t.ramp) && t.ramp.length >= 2 ? t.ramp.map(String) : [...B.ramp], i = Array.isArray(t.breaks) ? t.breaks.filter((e) => typeof e == "number" && e > 0).sort((e, t) => e - t).slice(0, r.length) : [];
	i.length !== r.length && i.length !== r.length - 1 && (i = [...B.breaks].slice(0, r.length));
	let a = t.content === "walk" || t.content === "districts" || t.content === "grains" || t.content === "cabbage" ? t.content : "density", o = Array.isArray(t.center) && t.center.length === 2 && t.center.every((e) => typeof e == "number" && Number.isFinite(e)) ? [t.center[0], t.center[1]] : null;
	return {
		...t,
		enabled: t.enabled === !0,
		content: a,
		board: t.board !== !1 && a !== "grains" && a !== "cabbage",
		center: o,
		blockW: n(t.blockW, 500, 4e4, 6400),
		blockH: n(t.blockH, 500, 4e4, 4800),
		plinth: n(t.plinth, 0, 2e3, 260),
		relief: n(t.relief, 0, 10, 2),
		cell: n(t.cell, 10, 200, 20),
		kernel: "gaussian",
		sigma: n(t.sigma, 50, 2e3, 375),
		height: n(t.height, 0, 3e3, 640),
		gamma: n(t.gamma, .2, 1, .6),
		terrace: n(t.terrace, 0, 1, 1),
		breaks: i,
		ramp: r,
		line: n(t.line, 0, 8, 2.2),
		rise: n(t.rise, 0, 20, 3),
		riseDelay: n(t.riseDelay, 0, 20, 1),
		grains: t.grains !== !1 && !(a === "cabbage" && j(t.spices).enabled),
		grainSize: n(t.grainSize, 1, 80, 22),
		grainsAt: n(t.grainsAt, 0, 60, 3.2),
		grainsFall: n(t.grainsFall, 0, 20, 2.4),
		top10: t.top10 === !0,
		topShare: n(t.topShare, .01, 1, .1),
		topAt: n(t.topAt, 0, 60, 1.5),
		topFade: n(t.topFade, 0, 20, 1.2),
		topLift: n(t.topLift, 0, 600, 90),
		glow: n(t.glow, 0, .5, .1),
		mute: t.mute === !0,
		keyAzimuth: n(t.keyAzimuth, 0, 360, 305),
		keyElevation: n(t.keyElevation, 5, 85, 38),
		keySoft: n(t.keySoft, .01, 1, .22),
		shadow: n(t.shadow, 0, 1, .55),
		ao: n(t.ao, 0, 1, .55),
		fill: n(t.fill, 0, .6, .18),
		rim: n(t.rim, 0, .4, .06),
		leafAt: n(t.leafAt, -1, 60, 1),
		leafEvery: n(t.leafEvery, 0, 20, 2),
		leafRise: n(t.leafRise, 0, 20, 2),
		fold: t.fold === !0,
		foldAt: n(t.foldAt, 0, 60, .4),
		form: t.form === "mounds" ? "mounds" : "inverted",
		foldTo: t.foldTo === "mounds" || t.foldTo === "inverted" ? t.foldTo : "",
		morphAt: n(t.morphAt, 0, 60, .5),
		morph: n(t.morph, 0, 20, 0),
		moundEdge: n(t.moundEdge, .05, 1.2, .5),
		moundTerrace: n(t.moundTerrace, 0, 1, .5),
		gather: t.gather === !0 && a === "cabbage" && j(t.spices).enabled,
		gatherAt: n(t.gatherAt, -1, 60, -1),
		gatherFall: n(t.gatherFall, 0, 20, 2.9),
		gatherBack: t.gatherBack === !0 || t.fold === !0,
		neutral: t.neutral === !0,
		gobo: t.gobo === !0,
		barDim: n(t.barDim, .4, 1, .93),
		goboLeaf: n(t.goboLeaf, 0, 1, .5),
		leafWave: n(t.leafWave, 0, 60, 0),
		edgeGlow: n(t.edgeGlow, 0, .4, .06),
		ripple: n(t.ripple, 0, 60, 24),
		veins: n(t.veins, 0, 1, 1),
		plate: t.plate !== !1,
		plateR: n(t.plateR, 500, 2e4, 3900),
		plateIn: n(t.plateIn, 0, 10, 0),
		ribs: n(t.ribs, 0, 40, 7),
		env: t.env !== !1,
		envGain: n(t.envGain, 0, 4, 1),
		aces: t.aces !== !1,
		wall: t.wall !== !1,
		wallAt: n(t.wallAt, 1.2, 4, 1.25),
		wallBearing: n(t.wallBearing, -180, 360, -15),
		windowOnDisc: n(t.windowOnDisc, 0, 1, .35),
		grainPx: n(t.grainPx, 0, 30, 5.5),
		tray: le(a === "cabbage" ? t.tray : null),
		leafSlope: n(t.leafSlope, .2, 3, .9),
		leafStep: n(t.leafStep, 60, 1e3, 280),
		leafClear: n(t.leafClear, 0, .5, .05),
		spices: j(a === "cabbage" ? t.spices : null),
		flag: Ne(a === "cabbage" ? t.flag : null),
		leaders: Be(a === "cabbage" ? t.leaders : null),
		series: typeof t.series == "string" ? t.series : "",
		coverage: n(t.coverage, .05, 1, .5)
	};
}
function We(e, t) {
	if (!(t > 0) || !e.length) return null;
	let n = Infinity;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (!Number.isFinite(r)) return null;
		n = Math.min(n, r);
	}
	let r = new Float32Array(e.length);
	for (let i = 0; i < r.length; i++) r[i] = (e[i] - n) * t;
	return r;
}
function Ge(e, t, n, r) {
	let i = new Float32Array(t * n), a = new Float32Array(t * n);
	for (let o = 0; o < n; o++) for (let s = 0; s < t; s++) {
		let c = Math.max(0, s - 1), l = Math.min(t - 1, s + 1), u = Math.max(0, o - 1), d = Math.min(n - 1, o + 1);
		i[o * t + s] = (e[o * t + l] - e[o * t + c]) / ((l - c) * r || r), a[o * t + s] = (e[d * t + s] - e[u * t + s]) / ((d - u) * r || r);
	}
	return {
		gx: i,
		gy: a
	};
}
function Ke(e, t, n, r) {
	let [i, a] = H(e, t[0], t[1]), o = Math.max(0, Math.round(i - n / e.cell)), s = Math.min(e.cols - 1, Math.round(i + n / e.cell)), c = Math.max(0, Math.round(a - r / e.cell)), l = Math.min(e.rows - 1, Math.round(a + r / e.cell)), u = Math.max(2, s - o + 1), d = Math.max(2, l - c + 1), f = (t) => {
		if (!t) return;
		let n = new Float32Array(u * d);
		for (let r = 0; r < d; r++) for (let i = 0; i < u; i++) n[r * u + i] = t[Math.min(e.rows - 1, c + r) * e.cols + Math.min(e.cols - 1, o + i)];
		return n;
	};
	return {
		...e,
		origin: [e.origin[0] + o * e.cell / e.kx, e.origin[1] + c * e.cell / e.ky],
		cols: u,
		rows: d,
		v: f(e.v),
		mask: f(e.mask),
		z: f(e.z),
		base: f(e.base)
	};
}
function qe(e, t = B) {
	let n = e.filter((e) => e && Number.isFinite(e.lng) && Number.isFinite(e.lat));
	if (!n.length) return null;
	let r = Infinity, i = -Infinity, a = Infinity, o = -Infinity;
	for (let e of n) r = Math.min(r, e.lng), i = Math.max(i, e.lng), a = Math.min(a, e.lat), o = Math.max(o, e.lat);
	let s = 110574, c = 111320 * Math.cos((a + o) / 2 * Math.PI / 180), { cell: l, sigma: u } = t, d = 4 * u, f = Math.ceil(((i - r) * c + 2 * d) / l) + 1, p = Math.ceil(((o - a) * s + 2 * d) / l) + 1, m = [r - d / c, a - d / s], h = new Float32Array(f * p), g = Math.ceil(d / l), _ = 1e6 / (2 * Math.PI * u * u), v = 1 / (2 * u * u);
	for (let e of n) {
		let t = (e.lng - m[0]) * c, n = (e.lat - m[1]) * s, r = Math.round(t / l), i = Math.round(n / l);
		for (let e = Math.max(0, i - g); e <= Math.min(p - 1, i + g); e++) {
			let i = e * l - n;
			for (let n = Math.max(0, r - g); n <= Math.min(f - 1, r + g); n++) {
				let r = n * l - t;
				h[e * f + n] += _ * Math.exp(-(r * r + i * i) * v);
			}
		}
	}
	let y = 0, b = 0;
	for (let e = 0; e < h.length; e++) h[e] > y && (y = h[e], b = e);
	return {
		origin: m,
		kx: c,
		ky: s,
		cell: l,
		cols: f,
		rows: p,
		v: h,
		max: y,
		peak: [m[0] + b % f * l / c, m[1] + Math.floor(b / f) * l / s],
		places: n.length,
		sigma: u
	};
}
function V(e, t, n, r, i) {
	if (!(r >= 0 && i >= 0 && r <= t - 1 && i <= n - 1)) return 0;
	let a = Math.min(t - 2, Math.floor(r)), o = Math.min(n - 2, Math.floor(i)), s = r - a, c = i - o, l = o * t + a;
	return (e[l] * (1 - s) + e[l + 1] * s) * (1 - c) + (e[l + t] * (1 - s) + e[l + t + 1] * s) * c;
}
var H = (e, t, n) => [(t - e.origin[0]) * e.kx / e.cell, (n - e.origin[1]) * e.ky / e.cell], U = (e, t, n) => {
	let r = I((n - e) / Math.max(1e-9, t - e));
	return r * r * (3 - 2 * r);
}, Je = .12;
function Ye(e, t, n) {
	let r = n.length;
	if (!r) return 0;
	let i = 0;
	for (let a = 0; a < r; a++) {
		let o = a + 1 < r ? n[a + 1] : Math.max(t, n[a] * 1.12);
		i += U(n[a], n[a] * 1.12, e) + .25 * I((e - n[a]) / Math.max(1e-9, o - n[a]));
	}
	return i / (1.25 * r);
}
function Xe(e, t, n) {
	let r = n.breaks[0] ?? 0, i = Math.max(1e-9, t - r), a = I((e - r) / i), o = .02, s = ((a + o) ** n.gamma - o ** n.gamma) / (1.02 ** n.gamma - o ** n.gamma), c = n.terrace ?? 1;
	return n.height * ((1 - c) * s + c * Ye(e, t, n.breaks));
}
function Ze(e, t) {
	if (e.z) return e.z;
	let n = new Float32Array(e.v.length);
	for (let r = 0; r < n.length; r++) n[r] = Xe(e.v[r], e.max, t);
	return n;
}
function Qe(e, t) {
	let n = 0;
	for (let r of t) e >= r && (n += 1);
	return n;
}
function W(e, t) {
	let n = -1;
	for (let r = 0; r < t.length; r++) e >= t[r] && (n = r);
	return n;
}
function $e(e, t, n = .1) {
	let r = t[0] ?? 0, i = [];
	for (let t = 0; t < e.v.length; t++) e.v[t] >= r && i.push(e.v[t]);
	return i.length ? (i.sort((e, t) => t - e), i[Math.max(0, Math.ceil(i.length * n) - 1)]) : Infinity;
}
function G(e, t) {
	let n = e * Math.PI / 180, r = t * Math.PI / 180;
	return [
		Math.sin(n) * Math.cos(r),
		Math.cos(n) * Math.cos(r),
		Math.sin(r)
	];
}
function et(e, t, n, r, i = B) {
	let a = t * n, o = new Float32Array(a), s = 0;
	for (let t = 0; t < a; t++) o[t] = Math.max(0, e[t]), s = Math.max(s, o[t]);
	let c = new Float32Array(a), l = new Float32Array(a), u = new Float32Array(a), d = new Float32Array(a), [f, p, m] = G(i.keyAzimuth, i.keyElevation), h = Math.hypot(f, p) || 1e-9, g = f / h, _ = p / h, v = m / h * r, y = Math.max(.01, i.keySoft), b = v - y * r, x = Math.min(Math.max(t, n), b > 0 ? Math.ceil(s / b) + 1 : Math.max(t, n)), S = Array.from({ length: 8 }, (e, t) => [Math.cos(t * Math.PI / 4), Math.sin(t * Math.PI / 4)]), C = [
		1,
		2,
		3,
		5,
		8,
		12
	];
	for (let e = 0; e < n; e++) for (let i = 0; i < t; i++) {
		let a = e * t + i, f = o[a];
		c[a] = (o[e * t + Math.min(t - 1, i + 1)] - o[e * t + Math.max(0, i - 1)]) / ((Math.min(t - 1, i + 1) - Math.max(0, i - 1)) * r || r), l[a] = (o[Math.min(n - 1, e + 1) * t + i] - o[Math.max(0, e - 1) * t + i]) / ((Math.min(n - 1, e + 1) - Math.max(0, e - 1)) * r || r);
		let p = 1;
		for (let a = 1; a <= x; a++) {
			let c = f + v * a;
			if (c - s > y * a * r) break;
			let l = c - V(o, t, n, i + g * a, e + _ * a);
			if (l <= 0) {
				p = 0;
				break;
			}
			p = Math.min(p, l / (y * a * r));
		}
		u[a] = L(p);
		let m = 0;
		for (let [a, s] of S) {
			let c = 0;
			for (let l of C) c = Math.max(c, (V(o, t, n, i + a * l, e + s * l) - f) / (l * r));
			m += c / Math.sqrt(1 + c * c);
		}
		d[a] = 1 - m / S.length;
	}
	return {
		gx: c,
		gy: l,
		lit: u,
		open: d
	};
}
var tt = [
	1.05,
	1,
	.92
], nt = [
	.94,
	.99,
	1.1
], rt = .22, it = .04, at = (e) => Math.exp(-e * e);
function ot(e, t, n, r) {
	let i = t * n, a = new Float32Array(i), o = new Float32Array(i), s = new Float32Array(i).fill(Infinity), c = (e, t, n, r, i) => {
		let c = (r - t) ** 2 + (i - n) ** 2;
		c < s[e] && (s[e] = c, a[e] = r, o[e] = i);
	};
	for (let i = 0; i < n; i++) for (let a = 0; a < t; a++) {
		let o = i * t + a, s = e[o] - r;
		if (a + 1 < t) {
			let t = e[o + 1] - r;
			if (s < 0 != t < 0) {
				let e = a + s / (s - t);
				c(o, a, i, e, i), c(o + 1, a + 1, i, e, i);
			}
		}
		if (i + 1 < n) {
			let n = e[o + t] - r;
			if (s < 0 != n < 0) {
				let e = i + s / (s - n);
				c(o, a, i, a, e), c(o + t, a, i + 1, a, e);
			}
		}
	}
	let l = (e, t, n, r) => {
		s[r] < Infinity && c(e, t, n, a[r], o[r]);
	};
	for (let e = 0; e < 4; e++) {
		let r = e % 2 == 0;
		for (let e = 0; e < i; e++) {
			let a = r ? e : i - 1 - e, o = a % t, s = (a - o) / t;
			for (let e = -1; e <= 1; e++) for (let r = -1; r <= 1; r++) {
				let i = o + r, c = s + e;
				(r || e) && i >= 0 && c >= 0 && i < t && c < n && l(a, o, s, c * t + i);
			}
		}
	}
	let u = new Float32Array(i);
	for (let e = 0; e < i; e++) u[e] = Math.sqrt(s[e]);
	return u;
}
var st = .05;
function ct(e, t, n, r, i = B.moundEdge, a = B.moundTerrace) {
	let o = n[r];
	if (!(r >= 0 && r < n.length) || !(o > 0) || !(e > o)) return 0;
	let s = r + 1 < n.length ? n[r + 1] : Math.max(t, o * (1 + i));
	return a * U(o, o * (1 + i), e) + (1 - a) * I(Math.log(e / o) / Math.max(1e-9, Math.log(s / o)));
}
function lt(e, t) {
	let { cols: n, rows: r, cell: i } = e, a = n * r, o = t.breaks, s = new Float32Array(a * 4), c = new Float32Array(a * 4), l = Math.max(1e-6, t.height);
	if (!o.length || !(t.height > 0)) return {
		cols: n,
		rows: r,
		cell: i,
		share: s,
		mound: c
	};
	let u = o.slice(0, 4).map((t) => {
		let o = ot(e.v, n, r, t);
		for (let n = 0; n < a; n++) o[n] = (e.v[n] >= t ? 1 : -1) * (Number.isFinite(o[n]) ? o[n] * i : 1e9);
		return o;
	}), d = t.plate ? H(e, ...t.center ?? e.peak) : null, f = t.plateR * (1 - t.leafClear), p = Math.min(4, o.length);
	for (let r = 0; r < a; r++) {
		let a = u[0][r], m = d ? f - Math.hypot(r % n - d[0], Math.floor(r / n) - d[1]) * i : 1e9;
		if (e.v[r] > o[0] && m > 0) {
			let n = L(m / 300);
			for (let i = 0; i < p; i++) c[r * 4 + i] = n * ct(e.v[r], e.max, o, i, t.moundEdge, t.moundTerrace) / p;
		}
		if (a = Math.min(a, m), !(a > 0)) continue;
		let h = u[1]?.[r] ?? -1e9, g = Math.max(i, Math.min(1e7, a - h)), _ = I(a / g);
		s[r * 4] = Math.min(1, t.leafSlope * g / (2 * l)) * (1 - (1 - _) * (1 - _));
		for (let e = 1; e < Math.min(4, o.length); e++) {
			let n = u[e][r];
			s[r * 4 + e] = rt * L(n / t.leafStep) + (n > 0 ? it * I(n / (6 * t.leafStep)) : 0) - st * at(n / 70);
		}
	}
	return {
		cols: n,
		rows: r,
		cell: i,
		share: s,
		mound: c
	};
}
function K(e, t, n, r, i, a) {
	return Math.max(0, a * I(i[0] ?? 0) * e * (1 - I(i[1] ?? 0) * t - I(i[2] ?? 0) * n - I(i[3] ?? 0) * r));
}
var ut = "float cabbageZ(vec4 s, vec4 leaves, float height) { return max(0.0, height * leaves.x * s.x * (1.0 - dot(leaves.yzw, s.yzw))); }";
function q(e, t, n, r, i, a) {
	return a * (I(i[0] ?? 0) * e + I(i[1] ?? 0) * t + I(i[2] ?? 0) * n + I(i[3] ?? 0) * r);
}
var dt = "float moundZ(vec4 m, vec4 leaves, float height) { return height * dot(leaves, m); }", ft = (e, t, n) => e + (t - e) * I(n);
function pt(e, t, n) {
	let r = new Float32Array(e.cols * e.rows), i = e.mound;
	for (let e = 0; e < r.length; e++) r[e] = q(i[e * 4], i[e * 4 + 1], i[e * 4 + 2], i[e * 4 + 3], t, n);
	return r;
}
function mt(e, t, n, r, i, a = 1) {
	if (!(t >= 0 && n >= 0 && t <= e.cols - 1 && n <= e.rows - 1)) return 0;
	let o = Math.min(e.cols - 2, Math.floor(t)), s = Math.min(e.rows - 2, Math.floor(n)), c = t - o, l = n - s, u = s * e.cols + o, d = e.share, f = e.mound, p = (e) => ft(q(f[e * 4], f[e * 4 + 1], f[e * 4 + 2], f[e * 4 + 3], r, i), K(d[e * 4], d[e * 4 + 1], d[e * 4 + 2], d[e * 4 + 3], r, i), a);
	return (p(u) * (1 - c) + p(u + 1) * c) * (1 - l) + (p(u + e.cols) * (1 - c) + p(u + e.cols + 1) * c) * l;
}
function ht(e, t, n) {
	let r = new Float32Array(e.cols * e.rows), i = e.share;
	for (let e = 0; e < r.length; e++) r[e] = K(i[e * 4], i[e * 4 + 1], i[e * 4 + 2], i[e * 4 + 3], t, n);
	return r;
}
function gt(e, t, n) {
	if (!(t >= 0 && n >= 0 && t <= e.cols - 1 && n <= e.rows - 1)) return null;
	let r = Math.min(e.cols - 2, Math.floor(t)), i = Math.min(e.rows - 2, Math.floor(n)), a = t - r, o = n - i, s = i * e.cols + r, c = /* @__PURE__ */ new Float32Array(16), l = /* @__PURE__ */ new Float32Array(16);
	return [
		s,
		s + 1,
		s + e.cols,
		s + e.cols + 1
	].forEach((t, n) => {
		c.set(e.share.subarray(t * 4, t * 4 + 4), n * 4), l.set(e.mound.subarray(t * 4, t * 4 + 4), n * 4);
	}), {
		w: [
			(1 - a) * (1 - o),
			a * (1 - o),
			(1 - a) * o,
			a * o
		],
		s: c,
		m: l
	};
}
function _t(e, t, n, r = 1) {
	if (!e) return 0;
	let i = 0;
	for (let a = 0; a < 4; a++) i += e.w[a] * ft(q(e.m[a * 4], e.m[a * 4 + 1], e.m[a * 4 + 2], e.m[a * 4 + 3], t, n), K(e.s[a * 4], e.s[a * 4 + 1], e.s[a * 4 + 2], e.s[a * 4 + 3], t, n), r);
	return i;
}
function vt(e, t, n = !1, r = 4) {
	let i = (t) => e.leafRise > 0 ? R(t / e.leafRise) : +(t >= 0);
	return e.fold ? Array.from({ length: r }, (a, o) => n ? 0 : 1 - i(t - e.foldAt - (r - 1 - o) * e.leafEvery)) : e.leafAt < 0 ? Array.from({ length: r }, () => 0) : Array.from({ length: r }, (r, a) => n ? 1 : i(t - e.leafAt - a * e.leafEvery));
}
var J = (e, t = 4) => (e.fold ? e.foldAt : Math.max(0, e.leafAt)) + (t - 1) * e.leafEvery + e.leafRise, yt = (e) => (e.fold && e.foldTo ? e.foldTo : e.form) === "mounds" ? 0 : 1;
function bt(e, t, n = !1) {
	let r = yt(e);
	if (n || !(e.morph > 0)) return r;
	let i = L((t - e.morphAt) / e.morph);
	return r ? i : 1 - i;
}
var Y = (e) => e.gather && (e.fold || e.gatherBack === !0), X = (e) => Math.max(0, e.gatherAt);
function xt(e, t, n = !1) {
	return e.gather ? n || !(e.gatherFall > 0) || !Y(e) && e.gatherAt < 0 ? 1 : I((t - X(e)) / e.gatherFall) : 0;
}
var St = (e) => Math.max(e.morph > 0 ? e.morphAt + e.morph : 0, e.gather && e.gatherFall > 0 && (Y(e) || e.gatherAt >= 0) ? X(e) + e.gatherFall : 0);
function Ct(e, t, n = !1) {
	if (e.content === "cabbage") {
		let r = e.leafAt < 0 && !e.fold && e.grainsFall > 0 && !n;
		return {
			rise: 1,
			grains: e.grains ? r ? I((t - e.grainsAt) / e.grainsFall) : 1 : 0,
			top: 0,
			leaves: vt(e, t, n, e.ramp.length),
			plate: e.plate ? n || !(e.plateIn > 0) ? 1 : L(t / e.plateIn) : 0,
			tray: de(e.tray, t, n),
			spices: M(e.spices, t, n),
			flag: F($ === null ? e.flag : {
				...e.flag,
				t0: $
			}, t, n, e.fold || e.leafAt < 0 ? 0 : J(e, e.ramp.length)),
			u: n ? 0 : Math.max(0, t),
			form: bt(e, t, n),
			gather: xt(e, t, n),
			gatherBack: Y(e),
			leaders: Ve(e.leaders, t, n)
		};
	}
	return e.content === "grains" || e.content === "districts" ? {
		rise: e.content === "grains" ? 0 : 1,
		grains: +(e.content === "grains"),
		top: 0
	} : n ? {
		rise: 1,
		grains: +!!e.grains,
		top: +!!e.top10
	} : {
		rise: e.rise > 0 ? R((t - e.riseDelay) / e.rise) : 1,
		grains: e.grains ? e.grainsFall > 0 ? I((t - e.grainsAt) / e.grainsFall) : +(t >= e.grainsAt) : 0,
		top: e.top10 ? e.topFade > 0 ? L((t - e.topAt) / e.topFade) : +(t >= e.topAt) : 0
	};
}
var wt = (e) => e.content === "cabbage" ? Math.max(J(e, e.ramp.length), St(e), e.leaders.enabled ? Math.max(e.leaders.at, e.leaders.until) + e.leaders.fade : 0, fe(e.tray), e.plateIn, e.grains && e.leafAt < 0 && !e.fold ? e.grainsAt + e.grainsFall : 0, Te(e.spices), Fe(e.flag, e.fold || e.leafAt < 0 ? 0 : J(e, e.ramp.length))) : Math.max(e.rise > 0 ? e.riseDelay + e.rise : 0, e.grains ? e.grainsAt + e.grainsFall : 0, e.top10 ? e.topAt + e.topFade : 0);
function Tt(e, t) {
	let n = .7 * I(t);
	return R((I(e) - n) / .3);
}
var Et = (e, t) => t > 1 ? e * .6180339887498949 % 1 : 0, Z = null, Q = /* @__PURE__ */ new Map(), Dt = () => Z;
function Ot(e) {
	if (e === null && ($ = null), e !== Z && (Z = e, e !== null)) for (let t of Q.values()) t(e);
}
var $ = null;
function kt(e) {
	$ = e === null || !Number.isFinite(e) ? null : Math.max(0, e);
}
function At(e, t = "density") {
	e ? Q.set(t, e) : Q.delete(t);
}
export { g as $, qe as A, O as B, We as C, Ot as D, kt as E, $e as F, j as G, Oe as H, Le as I, _ as J, M as K, Re as L, wt as M, Ue as N, Ge as O, Ct as P, h as Q, Ie as R, Qe as S, V as T, Ee as U, we as V, Ce as W, ce as X, b as Y, he as Z, H as _, B as a, te as at, pt as b, lt as c, re as ct, Ke as d, pe as dt, me as et, mt as f, ue as ft, Et as g, Tt as h, v as ht, dt as i, ne as it, Dt as j, _t as k, ht as l, ae as lt, X as m, se as mt, nt as n, _e as nt, Je as o, w as ot, bt as p, x as pt, d as q, tt as r, ee as rt, et as s, C as st, ut as t, ie as tt, gt as u, oe as ut, G as v, Ze as w, At as x, He as y, F as z };
