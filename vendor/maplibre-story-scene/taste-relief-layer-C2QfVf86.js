import { r as e, s as t } from "./taste-palette-BlDz3Ebv.js";
import { $ as n, B as r, F as i, H as a, I as o, J as s, K as c, L as l, O as u, R as d, T as f, U as p, V as m, W as h, X as g, Y as _, Z as v, _ as y, at as b, b as x, c as S, ct as C, dt as w, et as T, f as E, ft as D, g as O, h as k, ht as A, i as j, it as M, k as N, l as ee, lt as P, m as F, mt as te, n as I, nt as L, o as ne, ot as re, p as ie, pt as ae, q as oe, r as se, rt as ce, s as le, st as ue, t as de, tt as fe, u as pe, ut as me, v as he, w as ge, y as _e, z as ve } from "./taste-relief-BIcTCpMm.js";
import { At as ye, B as be, Bn as xe, Cn as Se, D as R, Dn as Ce, E as we, En as Te, Et as Ee, H as z, Ht as De, I as Oe, On as B, Ot as ke, P as Ae, Qn as je, S as V, T as Me, Vt as H, Z as U, b as W, ct as Ne, dt as Pe, f as Fe, fn as Ie, it as Le, j as Re, kt as ze, nr as G, ot as Be, qt as Ve, rr as K, rt as q, tr as He, un as Ue, vn as We, x as Ge, xt as Ke, y as J, zt as qe } from "./three.module-DNVJTf8V.js";
import { i as Je, r as Ye } from "./layer-camera-C9k3Ox_L.js";
import { n as Xe, r as Ze } from "./renderers-BXDaajMb.js";
import { a as Qe, i as $e, n as et, r as tt, t as nt } from "./side-dishes--gChIbfU.js";
import { r as rt, t as it } from "./window-view-DYwyotZJ.js";
import { t as at } from "./realism-max-glsl-CUm4iVSE.js";
var Y = (e) => Math.min(1, Math.max(0, Number.isFinite(e) ? e : 0)), ot = (e) => {
	let t = Y(e);
	return t * t * (3 - 2 * t);
}, st = (e, t) => ((e + 1) * t % 1 + 1) % 1, ct = {
	air: .45,
	floor: 1,
	floorStop: [.86, .94],
	rim: .955,
	cluster: .085,
	spacing: .0115,
	pile: .2,
	beats: [.55, .82],
	way: [.72, .93]
};
function lt(e, t, n) {
	let r = Math.floor(t.length / 2), { cols: i, rows: a, cell: o } = e, s = ct, c = ee(e, [
		1,
		1,
		1,
		1
	], n.height), { gx: l, gy: d } = u(c, i, a, o), p = (e, t, n) => f(e, i, a, t, n), m = new Float32Array(r * 2), h = new Float32Array(r * 2), g = new Uint8Array(r), _ = new Float32Array(r), v = new Float32Array(r), y = new Float32Array(r), b = new Float32Array(r), x = n.plateR / o, [S, C] = n.center, w = .5;
	for (let e = 0; e < r; e++) {
		let n = t[e * 2], r = t[e * 2 + 1];
		if (m[e * 2] = h[e * 2] = n, m[e * 2 + 1] = h[e * 2 + 1] = r, v[e] = st(e, .7548776662466927), y[e] = 40 + 70 * st(e, .5698402909980532), !(n >= 0 && r >= 0 && n <= i - 1 && r <= a - 1) || Math.hypot(n - S, r - C) > x) continue;
		let o = p(c, n, r);
		if (o < s.floor) continue;
		let u = n - S, f = r - C, _ = !1;
		for (let e = 0; e < 800; e++) {
			let e = p(l, n, r), t = p(d, n, r), i = Math.hypot(e, t);
			if (i < 1e-4) break;
			let a = n - w * e / i, m = r - w * t / i, h = p(c, a, m);
			if (h >= o - 1e-4) break;
			if (u = -e / i, f = -t / i, n = a, r = m, o = h, o < s.floor) {
				_ = !0;
				break;
			}
		}
		if (_) {
			let t = x * (s.floorStop[0] + (s.floorStop[1] - s.floorStop[0]) * st(e, .3819660112501051));
			for (let e = 0; e < 2e3 && Math.hypot(n - S, r - C) < t; e++) {
				let e = n + w * u, t = r + w * f;
				if (p(c, e, t) >= s.floor || Math.hypot(e - S, t - C) > s.rim * x) break;
				n = e, r = t;
			}
		}
		g[e] = _ ? 2 : 1, h[e * 2] = n, h[e * 2 + 1] = r;
	}
	let T = s.cluster * x, E = /* @__PURE__ */ new Map();
	for (let e = 0; e < r; e++) if (g[e]) {
		let t = `${g[e]}:${Math.floor(h[e * 2] / T)}:${Math.floor(h[e * 2 + 1] / T)}`, n = E.get(t);
		n ? n.push(e) : E.set(t, [e]);
	}
	let D = s.spacing * x, O = 0;
	for (let e of E.values()) {
		let t = 0, n = 0;
		for (let r of e) t += h[r * 2], n += h[r * 2 + 1];
		t /= e.length, n /= e.length;
		let r = 2 * Math.PI * st(O++, .6180339887498949), i = Math.sqrt(e.length);
		e.forEach((e, a) => {
			let c = .62 * D * Math.sqrt(a), l = r + a * 2.399963229728653, u = t + c * Math.cos(l), d = n + c * Math.sin(l), f = Math.hypot(u - S, d - C);
			f > s.rim * x && (u = S + (u - S) * s.rim * x / f, d = C + (d - C) * s.rim * x / f), h[e * 2] = u, h[e * 2 + 1] = d, _[e] = s.pile * D * o * (i - Math.sqrt(a));
		});
	}
	for (let e = 0; e < r; e++) b[e] = Math.hypot(h[e * 2] - m[e * 2], h[e * 2 + 1] - m[e * 2 + 1]) * o;
	return {
		n: r,
		start: m,
		rest: h,
		where: g,
		pile: _,
		turn: v,
		hop: y,
		way: b,
		heaps: E.size
	};
}
var ut = (e, t, n = ct.air) => e >= 1 ? 1 : Y((Y(e) - (1 - n) * Y(t)) / n), dt = (e, t, n = ct.air) => (1 - n) * Y(t) + n * Y(e);
function ft(e, t, n, r, i) {
	if (!(t >= 0 && t < e.n) || !e.where[t]) return null;
	let a = ct, o = ut(n, e.turn[t]), s = e.start[t * 2], c = e.start[t * 2 + 1], l = e.rest[t * 2], u = e.rest[t * 2 + 1], d = (e, t) => {
		let n = s + (l - s) * e, r = c + (u - c) * e;
		return {
			w: e,
			x: n,
			y: r,
			z: t(n, r)
		};
	}, f = i.form, p = (e, t) => i.surface(e, t, f);
	if (r) {
		if (o >= 1) return null;
		let n = Math.min(420, Math.max(60, .3 * e.way[t]));
		return d(1 - ot(o), (r, i) => p(r, i) + e.pile[t] * (1 - o) + n * 4 * o * (1 - o));
	}
	if (o <= 0) return null;
	if (o >= 1) return d(1, (n, r) => p(n, r) + e.pile[t]);
	let [m, h] = a.beats, [g, _] = a.way, v = i.surface(s, c, i.formAt(dt(0, e.turn[t]))), y = i.surface(s + (l - s) * g, c + (u - c) * g, i.formAt(dt(m, e.turn[t])));
	if (o < m) {
		let n = o / m, r = Math.max(e.hop[t], (v - y) / 4);
		return d(g * n, (e, t) => Math.max(p(e, t), v + (y - v) * n + r * 4 * n * (1 - n)));
	}
	let b = Math.min(110, Math.max(25, .18 * Math.abs(v - y)));
	if (o < h) {
		let e = (o - m) / (h - m);
		return d(g + (_ - g) * e, (t, n) => p(t, n) + b * 4 * e * (1 - e));
	}
	let x = (o - h) / (1 - h);
	return d(_ + (1 - _) * x, (n, r) => p(n, r) + .3 * b * 4 * x * (1 - x) + e.pile[t] * x);
}
var pt = "#F4F1EA";
function mt() {
	let e = [
		[0, 0],
		[.55, 0],
		[.62, .015],
		[.92, .075],
		[1, .11],
		[.985, .125],
		[.94, .11],
		[.86, .07],
		[.5, .045],
		[0, .04]
	].map(([e, t]) => new He(e, t));
	return new Ke(e, 48);
}
function ht(e, t, n) {
	let r = document.createElement("canvas");
	r.width = 512, r.height = 192;
	let i = new V(r);
	i.colorSpace = Te, i.anisotropy = 4;
	let a = () => {
		let n = r.getContext("2d");
		n.clearRect(0, 0, 512, 192), n.fillStyle = "#FBF8F1", n.fillRect(0, 0, 512, 192), n.fillStyle = "#2B2118", n.fillRect(0, 0, 512, 8), n.fillRect(0, 184, 512, 8), n.textAlign = "center", n.textBaseline = "middle";
		let a = 82;
		for (n.font = `600 ${a}px Fraunces, Georgia, serif`; n.measureText(e).width > 460 && a > 30;) a -= 4, n.font = `600 ${a}px Fraunces, Georgia, serif`;
		n.fillText(e, 256, t ? 74 : 96), t && (n.font = "600 40px Fraunces, Georgia, serif", n.fillStyle = "#6B5A48", n.fillText(t, 256, 142)), i.needsUpdate = !0;
	};
	a();
	try {
		document.fonts?.load("600 40px Fraunces").then(() => {
			a(), n();
		});
	} catch {}
	return i;
}
function gt(e, t = {}) {
	let n = t.look ?? et, r = t.timing ?? tt, i = t.tableZ ?? 0, a = t.base ?? "/" ?? "/", o = () => t.onLoad?.(), s = new q();
	s.name = "side-dishes", s.visible = !1, e.add(s);
	let c = new Fe("#fff4e4", 1.5), l = new be("#fff0dc", 2.2);
	l.position.set(-1, 1.4, 2.2), s.add(c, l);
	let u = mt(), d = [u], f = $e(nt.length, n), p = new xe(), m = new Re(.012, .012, 1, 6);
	m.rotateX(Math.PI / 2), m.translate(0, 0, .5);
	let h = new Ue(1, .375), g = new Me(.64, 64);
	d.push(m, h, g);
	let _ = nt.map((e, t) => {
		let n = f[t], r = n.r, c = new q();
		c.position.set(n.x, n.y, i), c.scale.setScalar(r);
		let l = new Ve({
			color: pt,
			roughness: .28,
			metalness: 0,
			transparent: !0
		}), _ = new Ve({
			color: "#C9A26B",
			roughness: .8,
			transparent: !0
		}), v = new H(u, l);
		v.rotation.x = Math.PI / 2, c.add(v);
		let y = p.load(`${a.replace(/\/$/, "")}/textures/${e.photo}`, () => o());
		y.colorSpace = Te, y.anisotropy = 4;
		let b = new De({
			map: y,
			transparent: !0,
			toneMapped: !1
		}), x = new H(g, b);
		x.position.z = .052, c.add(x);
		let S = new H(m, _);
		S.position.set(.55, .1, .05), S.scale.set(1, 1, 1.15), c.add(S);
		let C = ht(e.ro, e.hu && e.hu !== e.ro ? e.hu : null, o), w = new De({
			map: C,
			transparent: !0,
			side: 2,
			toneMapped: !1
		}), T = new H(h, w);
		return T.position.set(1.05, .1, 1.05), T.scale.setScalar(1), T.rotation.set(Math.PI / 2, 0, 0), c.add(T), d.push(y, b, C, w, l, _), s.add(c), {
			g: c,
			ceramic: l,
			stickMat: _,
			discMat: b,
			fm: w
		};
	});
	return {
		update(e) {
			let t = !1;
			_.forEach((n, a) => {
				let o = Qe(e, a, r), s = o.alpha > .001, c = f[a].r;
				n.g.visible = s, t ||= s, s && (n.g.position.z = i + o.lift * c, n.g.scale.setScalar(c * (.85 + .15 * o.k)), n.ceramic.opacity = o.alpha, n.stickMat.opacity = o.alpha, n.discMat.opacity = o.alpha, n.fm.opacity = o.alpha);
			}), s.visible = t;
		},
		dispose() {
			e.remove(s), d.forEach((e) => e.dispose());
		}
	};
}
var _t = `
attribute vec3 aColor; attribute vec3 aRing; attribute float aIn;
uniform float uPx; uniform float uHalo; uniform float uGobo; uniform float uBarDim; uniform vec3 uDisc;
varying vec3 vColor; varying vec3 vRing; varying float vPx;
${_}
void main() {
  // the scene's one light: in the shade of the window's frame a bead keeps uBarDim of its own color (a plain factor on
  // the three channels: its hue does not move); in a pane's light it is exactly its kind's color
  float lightHere = uGobo > 0.5 ? mix(uBarDim, 1.0, windowAt(position.xy - uDisc.xy, position.z)) : 1.0;
  vColor = aColor * lightHere; vRing = aRing * lightHere; vPx = uPx * aIn;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aIn > 0.001 ? vPx + 2.0 * uHalo + 2.0 : 0.0;
}`, vt = "\nuniform vec3 uHaloColor; uniform float uHalo; uniform float uRingPx;\nvarying vec3 vColor; varying vec3 vRing; varying float vPx;\nvoid main() {\n  // pixels from the bead's center; the bead's radius, the ring inside it, the hairline outside it\n  float size = vPx + 2.0 * uHalo + 2.0, r = length(gl_PointCoord - 0.5) * size, R = 0.5 * vPx;\n  float a = 1.0 - smoothstep(R + uHalo - 0.5, R + uHalo + 0.5, r);\n  if (a < 0.01) discard;\n  // the edge: a hairline in a darker shade of the bead's own color (never black), and toward it the fill deepens a\n  // little, as a round thing's does (the middle 70 % is the kind's exact color)\n  vec3 c = mix(vColor, mix(vColor, vRing, 0.45), smoothstep(0.7 * R, R, r));\n  c = mix(c, vRing, smoothstep(R - uRingPx - 0.5, R - uRingPx + 0.5, r));\n  c = mix(c, uHaloColor, smoothstep(R - 0.5, R + 0.5, r));\n  gl_FragColor = vec4(c, a);\n}", X = (e) => {
	let t = parseInt(e.slice(1), 16);
	return [
		(t >> 16 & 255) / 255,
		(t >> 8 & 255) / 255,
		(t & 255) / 255
	];
}, yt = () => ({
	uGobo: { value: 0 },
	uBarDim: { value: 1 },
	uDisc: { value: new G() },
	uWinA: { value: new K() },
	uWinB: { value: new K() },
	uWinC: { value: new K() },
	uWinD: { value: new K() }
});
function bt(e, t, n, i, o = yt()) {
	let s = i, l = 16, u = -1, d, f = n.beads.length, m = new Float32Array(f * 3), h = new Float32Array(f * 3), g = new Float32Array(f), _ = n.beads.map((e) => t.toLocal(e.lng, e.lat)), v = new W();
	v.setAttribute("position", new J(m, 3).setUsage(z));
	let y = new Float32Array(f * 3);
	v.setAttribute("aColor", new J(h, 3)), v.setAttribute("aRing", new J(y, 3)), v.setAttribute("aIn", new J(g, 1).setUsage(z));
	let b = {
		...o,
		uPx: { value: s.sizePx },
		uHalo: { value: .75 },
		uRingPx: { value: .6 },
		uHaloColor: { value: new G() }
	}, x = new B({
		vertexShader: _t,
		fragmentShader: vt,
		uniforms: b,
		transparent: !0,
		depthTest: !0,
		depthWrite: !1
	}), S = new Ie(v, x);
	S.frustumCulled = !1, S.renderOrder = 5, S.visible = !1, S.name = "spice-grains";
	let C = () => {
		n.beads.forEach((e, t) => {
			let n = s.colors[e.kind] ? e.kind : r[r.length - 1];
			h.set(X(s.colors[n]), t * 3), y.set(X(s.rings[n]), t * 3);
		}), v.getAttribute("aColor").needsUpdate = !0, v.getAttribute("aRing").needsUpdate = !0, b.uHaloColor.value.set(...X(s.halo));
	}, w = (e, r) => {
		if (u = e, d = r, S.visible = s.enabled && e > 0 && f > 0, S.visible) {
			for (let i = 0; i < f; i++) {
				let o = r?.still ? 1 : p(e, n.beads[i].turn, s.air), c = t.plate, u = a(o, n.beads[i].i, [_[i][0] - c.x, _[i][1] - c.y], c.r, s.drop), d = o >= 1 ? r?.at?.(i) : null;
				d ? (m[i * 3] = d.x, m[i * 3 + 1] = d.y, m[i * 3 + 2] = d.z + l, g[i] = 1) : (m[i * 3] = c.x + u.x, m[i * 3 + 1] = c.y + u.y, m[i * 3 + 2] = (r?.heightAt?.(i) ?? 0) + l + u.z, g[i] = Math.min(1, o * 6));
			}
			v.getAttribute("position").needsUpdate = !0, v.getAttribute("aIn").needsUpdate = !0;
		}
	};
	return C(), e.add(S), {
		points: S,
		count: f,
		set: w,
		update: (e, t) => w(c(s, e, t?.still), t),
		setViewport: (e, t, n) => {
			let r = Math.min(e, t) / 1080;
			b.uPx.value = s.sizePx * r, b.uHalo.value = Math.max(.6, .75 * r), b.uRingPx.value = Math.max(.5, s.ringPx * r);
			let i = n && n > 0 ? Math.max(4, .5 * s.sizePx * r * n) : 16;
			Math.abs(i - l) > .05 * l && (l = i, u >= 0 && w(u, d));
		},
		setLook: (e) => {
			s = e, C(), u >= 0 && w(u, d);
		},
		dispose: () => {
			e.remove(S), v.dispose(), x.dispose();
		}
	};
}
function xt(e, t, n, i, a = 3, o = yt()) {
	let s = i, c = 16, l = n.length, u = new Float32Array(l * 3), d = new Float32Array(l * 3), f = new Float32Array(l), p = new W();
	p.setAttribute("position", new J(u, 3).setUsage(z));
	let m = new Float32Array(l * 3);
	p.setAttribute("aColor", new J(d, 3)), p.setAttribute("aRing", new J(m, 3)), p.setAttribute("aIn", new J(f, 1).setUsage(z));
	let h = {
		...o,
		uPx: { value: s.sizePx },
		uHalo: { value: .75 },
		uRingPx: { value: .6 },
		uHaloColor: { value: new G() }
	}, g = new B({
		vertexShader: _t,
		fragmentShader: vt,
		uniforms: h,
		transparent: !0,
		depthTest: !0,
		depthWrite: !1
	}), _ = new Ie(p, g);
	_.frustumCulled = !1, _.renderOrder = 5, _.visible = !1, _.name = "table-beads";
	let v = () => {
		n.forEach((e, n) => {
			u[n * 3] = t.plate.x + e.x, u[n * 3 + 1] = t.plate.y + e.y, u[n * 3 + 2] = a + c;
		}), p.getAttribute("position").needsUpdate = !0;
	}, y = () => {
		n.forEach((e, t) => {
			let n = s.colors[e.kind] ? e.kind : r[r.length - 1];
			d.set(X(s.colors[n]), t * 3), m.set(X(s.rings[n]), t * 3);
		}), p.getAttribute("aColor").needsUpdate = !0, p.getAttribute("aRing").needsUpdate = !0, h.uHaloColor.value.set(...X(s.halo));
	};
	return v(), y(), e.add(_), {
		count: l,
		set: (e) => {
			_.visible = s.enabled && s.beyond && e > .001 && l > 0, _.visible && (f.fill(Math.min(1, Math.max(0, e))), p.getAttribute("aIn").needsUpdate = !0);
		},
		setViewport: (e, t, n) => {
			let r = Math.min(e, t) / 1080;
			h.uPx.value = s.sizePx * r, h.uHalo.value = Math.max(.6, .75 * r), h.uRingPx.value = Math.max(.5, s.ringPx * r);
			let i = n && n > 0 ? Math.max(4, .5 * s.sizePx * r * n) : 16;
			Math.abs(i - c) > .05 * c && (c = i, v());
		},
		setLook: (e) => {
			s = e, y();
		},
		dispose: () => {
			e.remove(_), p.dispose(), g.dispose();
		}
	};
}
var St = "\nvarying vec3 vN;\nvoid main() { vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Ct = "\nuniform vec3 uWood; uniform vec3 uShade; uniform vec2 uLit;\nvarying vec3 vN;\nvoid main() { float k = 0.5 + 0.5 * dot(normalize(vN.xy + 1e-5), uLit); gl_FragColor = vec4(mix(uShade, uWood, smoothstep(0.15, 0.85, k)), 1.0); }", wt = `
attribute float aShade;
uniform float uGobo; uniform float uBarDim; uniform vec3 uDisc;
varying vec2 vUv; varying float vShade;
${_}
void main() {
  // the scene's one light: the window's frame shades the paper where its bars pass, at the paper's own height
  vUv = uv; vShade = aShade * (uGobo > 0.5 ? mix(uBarDim, 1.0, windowAt(position.xy - uDisc.xy, position.z)) : 1.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`, Tt = "\nuniform sampler2D uMap; uniform float uDim;\nvarying vec2 vUv; varying float vShade;\nvoid main() {\n  // a sharper level than the frame's own asks for: the two names stay crisp when the paper is small in the frame\n  gl_FragColor = vec4(texture2D(uMap, vUv, -0.75).rgb * vShade * uDim, 1.0);\n}", Et = (e) => {
	let t = parseInt(e.slice(1), 16);
	return [
		(t >> 16 & 255) / 255,
		(t >> 8 & 255) / 255,
		(t & 255) / 255
	];
}, Z = 28, Dt = 10;
function Ot(e, t) {
	let n = 2048, r = Math.max(64, Math.round(n * t.flag[1] / t.flag[0])), i = e.getContext("2d");
	if (e.width = n, e.height = r, !i) return;
	let a = (e) => `${t.weight} ${e.toFixed(1)}px ${t.font}`, o = l(n, r, (e, n) => (i.font = a(e), i.measureText(t.lines[n]).width), t.lines);
	i.fillStyle = t.paper, i.fillRect(0, 0, n, r), i.fillStyle = "rgba(43, 58, 66, 0.07)", i.fillRect(0, 0, o.hem, r), i.strokeStyle = t.ink, i.globalAlpha = .35, i.lineWidth = 4, i.beginPath(), i.moveTo(o.hem, 0), i.lineTo(o.hem, r), i.stroke(), i.globalAlpha = 1, i.lineWidth = 12, i.strokeRect(6, 6, 2036, r - 12), i.fillStyle = t.ink, i.textAlign = "center", i.textBaseline = "middle", t.lines.forEach((e, t) => {
		i.font = a(o.size[t]), i.fillText(e, o.x, o.y[t] + .04 * o.size[t]);
	});
}
function kt(e, t, n, r, i) {
	let a = r, s = {
		up: 0,
		unfurl: 0,
		t: 0
	}, c, l = "", u = !1, f = new q(), p = i ?? {
		uGobo: { value: 0 },
		uBarDim: { value: 1 },
		uDisc: { value: new G() },
		uWinA: { value: new K() },
		uWinB: { value: new K() },
		uWinC: { value: new K() },
		uWinD: { value: new K() }
	};
	f.name = "toothpick-flag", f.visible = !1;
	let [m, h] = t.toLocal(...a.lngLat ?? n), g = [
		[0, 0],
		[.55, .035],
		[1, .1],
		[1, .9],
		[.55, .965],
		[0, 1]
	].map(([e, t]) => new He(e, t)), _ = new Ke(g, 10).rotateX(Math.PI / 2), v = new B({
		vertexShader: St,
		fragmentShader: Ct,
		uniforms: {
			uWood: { value: new G() },
			uShade: { value: new G() },
			uLit: { value: new He(-.64, .77) }
		}
	}), y = new H(_, v), b = /* @__PURE__ */ new Float32Array(957), x = /* @__PURE__ */ new Float32Array(638), S = (/* @__PURE__ */ new Float32Array(319)).fill(1), C = [];
	for (let e = 0; e <= Dt; e++) for (let t = 0; t <= Z; t++) {
		let n = e * 29 + t;
		x[n * 2] = t / Z, x[n * 2 + 1] = 1 - e / Dt;
	}
	for (let e = 0; e < Dt; e++) for (let t = 0; t < Z; t++) {
		let n = e * 29 + t, r = n + 1, i = n + Z + 1, a = i + 1;
		C.push(n, i, r, r, i, a);
	}
	let w = new W();
	w.setAttribute("position", new J(b, 3).setUsage(z)), w.setAttribute("uv", new J(x, 2)), w.setAttribute("aShade", new J(S, 1).setUsage(z)), w.setIndex(C);
	let T = typeof document < "u" ? document.createElement("canvas") : null, E = T ? new V(T) : null;
	E && (E.colorSpace = "", E.anisotropy = 16, E.generateMipmaps = !0, E.minFilter = ye, E.magFilter = ze);
	let D = new B({
		vertexShader: wt,
		fragmentShader: Tt,
		uniforms: {
			...p,
			uMap: { value: E },
			uDim: { value: 1 }
		},
		side: 2
	}), O = new H(w, D), k = new B({
		vertexShader: wt,
		fragmentShader: Tt,
		uniforms: {
			...p,
			uMap: { value: E },
			uDim: { value: .74 }
		},
		side: 2
	}), A = new H(w, k);
	for (let e of [
		y,
		A,
		O
	]) e.frustumCulled = !1, e.renderOrder = e === A ? 6.9 : 7, f.add(e);
	e.add(f);
	let j = (e = !1) => {
		v.uniforms.uWood.value.set(...Et(a.wood)), v.uniforms.uShade.value.set(...Et(a.woodShade));
		let t = JSON.stringify([
			a.lines,
			a.font,
			a.weight,
			a.flag,
			a.paper,
			a.ink
		]);
		if (!T || !E || t === l && !e) return;
		l = t, Ot(T, a), E.needsUpdate = !0;
		let n = `${a.weight} 48px ${a.font}`, r = document.fonts;
		!e && r && !r.check(n) && r.load(n, a.lines.join(" ")).then(() => {
			!u && l === t && j(!0);
		}).catch(() => void 0);
	}, M = (e, t) => {
		if (s = e, c = t, f.visible = a.enabled && e.up > .001, !f.visible) return;
		let n = t?.baseZ ?? 0, { along: r, normal: i } = o(t?.bearing ?? a.bearing), [l, u] = a.flag, p = a.stick * 1.1 * e.up, g = n - .1 * a.stick * e.up, _ = g + p;
		if (y.position.set(m, h, g), y.scale.set(a.stickR, a.stickR, Math.max(.001, p)), O.visible = e.unfurl > .001, A.visible = O.visible && a.thick > 0, A.position.set(i[0] * a.thick, i[1] * a.thick, -.6 * a.thick), !O.visible) return;
		let v = _ - .06 * a.stick * e.up, x = l * e.unfurl, C = 1 / Z;
		for (let t = 0; t <= Dt; t++) for (let n = 0; n <= Z; n++) {
			let o = t * 29 + n, s = n / Z, c = t / Dt, l = d(s, c, e.t, a) * e.unfurl;
			b[o * 3] = m + r[0] * s * x + i[0] * l, b[o * 3 + 1] = h + r[1] * s * x + i[1] * l, b[o * 3 + 2] = v - c * u;
			let f = (d(s + C, c, e.t, a) - d(s - C, c, e.t, a)) * e.unfurl / Math.max(1, 2 * C * x);
			S[o] = (.94 - .06 * Math.min(1, Math.max(-1, f * 2.2))) * (1 - .13 * Math.exp(-(((s - .03) / .05) ** 2)));
		}
		w.getAttribute("position").needsUpdate = !0, w.getAttribute("aShade").needsUpdate = !0;
	};
	return j(), {
		group: f,
		set: M,
		update: (e, t) => M(ve(a, e, t?.still, t?.leavesEnd), t),
		face: (e) => {
			Math.abs(e - (c?.bearing ?? a.bearing)) > .01 && M(s, {
				...c,
				bearing: e
			});
		},
		setLook: (e) => {
			a = e, j(), M(s, c);
		},
		dispose: () => {
			u = !0, e.remove(f), _.dispose(), v.dispose(), w.dispose(), D.dispose(), k.dispose(), E?.dispose();
		}
	};
}
var Q = "\nvec3 shoulder(vec3 c) { vec3 over = max(c - 0.8, 0.0); return min(c, vec3(0.8)) + 0.2 * (1.0 - exp(-over / 0.2)); }\nvec3 toSrgb(vec3 c) { c = clamp(c, 0.0, 1.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }\nvec3 toLin(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }\n", $ = "\nuniform vec3 uKey; uniform vec3 uView; uniform vec3 uKeyTint; uniform vec3 uFillTint;\nuniform float uShadow; uniform float uAo; uniform float uFill; uniform float uRim;\n/** The matte shading of core/taste-relief.ts shade(): 1 on a flat face in the open. */\nvec3 studio(vec3 n, float lit, float open) {\n  float key = max(dot(n, uKey), 0.0) / uKey.z;\n  float fill = max(dot(n, vec3(-uKey.xy, uKey.z)), 0.0) / uKey.z;\n  vec3 even = (1.0 - uFill) * uKeyTint + uFill * uFillTint;\n  vec3 s = ((1.0 - uFill) * key * (1.0 - uShadow * (1.0 - lit)) * uKeyTint + uFill * fill * uFillTint) / even;\n  return s * (1.0 - uAo * (1.0 - open));\n}\n", At = `
attribute float aD; attribute float aM; attribute vec2 aG; attribute vec2 aL; attribute vec3 aBase; attribute vec4 aS;
attribute vec4 aT; attribute vec2 aG2; attribute vec2 aL2; uniform float uForm;
uniform float uRise; uniform float uPlinth; uniform float uTop; uniform float uTopLevel; uniform float uTopLift;
uniform float uLeafMode; uniform vec4 uLeaves; uniform float uHeight; uniform float uOnMap; uniform float uLeafWave; uniform vec4 uBreaks;
varying float vD; varying float vM; varying vec3 vN; varying vec2 vL; varying vec2 vUv; varying vec2 vP; varying vec3 vW;
/** The open cabbage (core/taste-relief.ts cabbageZ, the same line): the vertex's four shares, the leaves as they stand. */
${de}
/** The mounds (core/taste-relief.ts moundZ, the same line): height = density, class by class. */
${j}
void main() {
  float slab = uTop * smoothstep(uTopLevel, uTopLevel * 1.03, aD);
  // how far the data stands here, 0..1 of its full height: the whole surface on one rise, or the cabbage leaf by leaf
  float k = uRise, z = position.z * uRise, edgeLift = 0.0;
  // the cabbage's two forms on the same vertex (uForm: 0 the mounds, 1 the inverted cabbage), their heights mixed; the
  // slope and the baked light of each form are mixed the same way (the slope of a mix is the mix of the slopes)
  vec2 slope = aG; vec2 baked = aL;
  if (uLeafMode > 0.5) {
    // the sheet's edge waves a little, in HEIGHT only: an irregular wave (three unrelated lengths, each bent by the
    // other axis) that is 0 at and under each threshold and largest just inside it, so no contour moves in plan
    vec2 w = position.xy;
    float wave = 0.5 * sin(w.x / 43.0 + 1.7 * sin(w.y / 97.0)) + 0.32 * sin(w.y / 29.0 + 2.3 * sin(w.x / 71.0)) + 0.18 * sin((w.x + w.y) / 17.0 + 1.1 * sin((w.x - w.y) / 53.0));
    vec4 past = (vec4(aD) - uBreaks) / (0.22 * uBreaks);
    vec4 lip = step(0.0, past) * past * exp(1.0 - past * past) * 0.858;
    edgeLift = uLeafWave * wave * dot(lip, uLeaves) * step(0.001, aT.x + aS.x);
  }
  if (uLeafMode > 0.5) { z = max(0.0, edgeLift + mix(moundZ(aT, uLeaves, uHeight), cabbageZ(aS, uLeaves, uHeight), uForm)); k = dot(uLeaves, vec4(0.25)); slope = mix(aG2, aG, uForm); baked = mix(aL2, aL, uForm); }
  // the ground (aBase.z, its slope aBase.xy) stands from the first frame; the data rises on it. On the map (no board)
  // the ground is the map's own: its slope shades the surface, its height is not added
  vec3 p = vec3(position.xy, uPlinth + aBase.z * (1.0 - uOnMap) + z + uTopLift * slab + 0.5 * uOnMap);
  vD = aD; vM = aM; vN = vec3(-mix(aBase.xy, slope, k), 1.0); vL = mix(vec2(1.0), baked, k); vUv = uv; vP = position.xy; vW = p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`, jt = `
uniform vec3 uEdges; uniform float uMask; uniform vec3 uRamp[4]; uniform vec3 uInk; uniform vec3 uRest; uniform vec3 uPaper;
uniform float uTop; uniform float uTopLevel; uniform float uMute; uniform float uLinePx; uniform float uRise; uniform float uSurface;
uniform float uLeafMode; uniform vec4 uLeaves; uniform float uOnMap; uniform vec2 uPeak; uniform float uRipple; uniform float uVeins; uniform float uRibs; uniform vec3 uDisc;
uniform sampler2D uSheet; uniform float uHasSheet; uniform float uGobo; uniform float uGoboLeaf; uniform float uEdgeGlow;
varying float vD; varying float vM; varying vec3 vN; varying vec2 vL; varying vec2 vUv; varying vec2 vP; varying vec3 vW;
${at}
${Q}
${$}
${_}
float over(float v, float edge) { float w = max(fwidth(v), 1e-6); return smoothstep(edge - 0.5 * w, edge + 0.5 * w, v); }
float iso(float v, float level, float px) { float w = max(fwidth(v), 1e-6); return 1.0 - smoothstep(0.5 * px - 0.5, 0.5 * px + 0.5, abs(v - level) / w); }
void main() {
  float d = vD;
  // the leaf's rippled edge (the cabbage): a drawn wave around the densest point that carries a contour at most uRipple
  // meters from where the data puts it (the wave is under 1 in size; the data's own slope turns meters into its unit)
  vec2 q = vP - uPeak; float th = atan(q.y, q.x), r = length(q);
  float perM = length(vec2(dFdx(d), dFdy(d))) / max(max(length(dFdx(vP)), length(dFdy(vP))), 1e-3);
  vec4 wave = uRipple * perM * (0.6 * sin(17.0 * th + vec4(0.0, 2.3, 4.6, 6.9)) + 0.4 * sin(7.0 * th - vec4(0.0, 1.1, 2.2, 3.3)));
  vec4 dw = vec4(d) + wave, on = uLeafMode > 0.5 ? step(0.001, uLeaves) : vec4(1.0);
  float m = uLeafMode > 0.5 ? dw.x : vM;
  // the classes, flat: each threshold a clean edge (a leaf not grown yet is not drawn)
  vec3 col = uRamp[0];
  col = mix(col, uRamp[1], over(dw.y, uEdges.x) * on.y);
  col = mix(col, uRamp[2], over(dw.z, uEdges.y) * on.z);
  col = mix(col, uRamp[3], over(dw.w, uEdges.z) * on.w);
  float inside = over(m, uMask) * uSurface * on.x;
  // the sheet under the data: the painted base (districts, water, names), or the bare paper
  vec3 sheet = uHasSheet > 0.5 ? toLin(texture2D(uSheet, vUv).rgb) : uPaper;
  vec3 albedo = mix(sheet, mix(col, uRest, uMute), inside);
  vec3 n = normalize(vN);
  // the leaf (the cabbage): its veins as raised ribs from the heart outward and a fine wrinkle, both from a drawn height
  // (meters) through the screen derivatives (three/realism-max-glsl.ts rmBump); a waxy surface with a soft highlight
  float turn = th * 40.0 / 6.2831853 + 0.08 * sin(r / 260.0);
  float rib = pow(max(cos(6.2831853 * (turn - 0.5)), 0.0), 8.0) * smoothstep(120.0, 420.0, r);
  float bump = uRibs * (rib + 0.25 * rmNoise(vP / 55.0) + 0.12 * rmNoise(vP / 17.0)) * uLeafMode * inside;
  n = rmBump(n, vW, bump);
  // ONE light: the window's frame shades the leaf as it shades the table around it, at the leaf's own height: one more
  // cast shadow of the key (a flat leaf in a pane's light is still exactly its class's color)
  float pane = uGobo > 0.5 ? windowAt(vP - uDisc.xy, vW.z) : 1.0, keyLit = vL.x * mix(1.0, pane, inside * uGoboLeaf);
  vec3 c = albedo * studio(n, keyLit, vL.y);
  // the ribs are a little paler than the leaf, as on a cabbage (drawn; under a tenth of the class's own color)
  c = mix(c, c + 0.08 * (vec3(1.0) - albedo), rib * uVeins * uLeafMode * inside);
  vec3 hv = normalize(uKey + uView);
  c += 0.07 * pow(max(dot(n, hv), 0.0), 18.0) * keyLit * uKeyTint * uLeafMode * inside;
  // the thin edge of a leaf lets the window's light through: a little warmth just inside each leaf's edge, on the pale leaves most
  vec3 thin = vec3(exp(-pow((dw.y - uEdges.x) / (0.06 * uEdges.x), 2.0)) * on.y, exp(-pow((dw.z - uEdges.y) / (0.06 * uEdges.y), 2.0)) * on.z, exp(-pow((dw.w - uEdges.z) / (0.06 * uEdges.z), 2.0)) * on.w);
  c += uEdgeGlow * max(thin.x, max(thin.y, thin.z)) * albedo * uKeyTint * keyLit * uLeafMode * inside;
  c += uRim * pow(1.0 - max(dot(n, uView), 0.0), 3.0) * vec3(1.0, 0.97, 0.92) * uRise * inside;
  // the ink: the foot's outline heavier, a line at each threshold, the proof's slab the heaviest
  float line = iso(m, uMask, mix(1.6, 1.0, uLeafMode) * uLinePx) * on.x;
  line = max(line, inside * max(iso(dw.y, uEdges.x, uLinePx) * on.y, max(iso(dw.z, uEdges.y, uLinePx) * on.z, iso(dw.w, uEdges.z, uLinePx) * on.w)));
  line = max(line, uTop * iso(d, uTopLevel, 3.0 * uLinePx));
  line *= step(0.01, uLinePx) * uSurface;
  // on the map (no board) only the surface is drawn, and around its foot the soft shade it casts on the map (a veil of the ink)
  float veil = uOnMap * (1.0 - inside) * 0.7 * clamp(1.0 - (1.0 - uShadow * (1.0 - vL.x)) * (1.0 - uAo * (1.0 - vL.y)), 0.0, 1.0);
  float a = uOnMap > 0.5 ? max(max(inside, line), veil) : 1.0;
  // on the plate only the map's own disc is kept
  if (uDisc.z > 0.0 && length(vP - uDisc.xy) > uDisc.z) discard;
  if (a < 0.01) discard;
  c = mix(uInk * 0.5, c, max(inside, 1.0 - uOnMap));
  gl_FragColor = vec4(mix(toSrgb(shoulder(c)), toSrgb(uInk), line), a);
}`, Mt = "\nattribute float aTop; attribute float aZ; attribute float aBaseZ; attribute vec3 aN;\nuniform float uRise; uniform float uPlinth;\nvarying vec3 vN; varying float vBelow; varying float vZ;\nvoid main() {\n  float top = uPlinth + aBaseZ + aZ * uRise;\n  vec3 p = vec3(position.xy, aTop * top);\n  vN = aN; vBelow = top - p.z; vZ = p.z;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", Nt = `
uniform vec3 uWall; uniform vec3 uInk; uniform float uPlinth; uniform float uInkM;
varying vec3 vN; varying float vBelow; varying float vZ;
${Q}
${$}
void main() {
  vec3 n = normalize(vN);
  // a side wall never sees the sky straight up: the key and the fill by their own angles, a floor of light so it stays readable
  float key = max(dot(n, uKey), 0.0), fill = max(dot(n, vec3(-uKey.xy, uKey.z)), 0.0);
  vec3 c = uWall * (0.42 + 0.62 * key * uKeyTint + 0.3 * fill * uFillTint) * (0.86 + 0.14 * smoothstep(0.0, uPlinth, vZ));
  float w = max(fwidth(vBelow), 1e-4);
  float ink = 1.0 - smoothstep(uInkM - w, uInkM + w, vBelow);
  ink = max(ink, 0.6 * (1.0 - smoothstep(0.3 * uInkM - w, 0.3 * uInkM + w, abs(vZ - uPlinth))));
  gl_FragColor = vec4(mix(toSrgb(shoulder(c)), toSrgb(uInk), ink), 1.0);
}`, Pt = "\n/** The scene's own surfaces (never a leaf): the ACES filmic curve, or the plain shoulder. */\nvec3 finish(vec3 c) { return toSrgb(uAces > 0.5 ? decorTone(c, uAces) : shoulder(c)); }\nfloat sdRound(vec2 p, vec2 b, float rr) { vec2 d = abs(p) - b + rr; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - rr; }\nvoid plate() {\n  vec2 q = vP - uDisc.xy; float r = length(q), R = uDisc.z, P = uPlate.x, rimOut = P * uPlate.y, aa = max(fwidth(r), 1e-3);\n  vec2 toLight = normalize(uKey.xy);\n  // the table's own frame: along the wall, toward the wall (plate radii)\n  vec2 t = vec2(dot(q, vec2(uWinA.y, -uWinA.x)), dot(q, uWinA.xy)) / P;\n  float edge = max(abs(t.x) - uTableDim.x, -t.y - uTableDim.y), edgeAa = max(fwidth(edge), 1e-5);\n  // the daylight through the window here (the window's frame as geometry, seen or not), or -1: the painted patch below\n  float sunW = uWallOn > 0.5 ? windowLight(q) : -1.0;\n  // the eye's ray mirrored in a level, glossy surface: where it meets the window's wall (the window seen in the oil and the glaze)\n  vec3 vv = normalize(uCam - vec3(vP, 1.0));\n  // inside the open disc the map shows, under a thin glaze: the well's wall shades its edge (most on the window's side),\n  // the window's bars lie faintly across it, and the window itself is a faint sheen in the glaze\n  if (r < R) {\n    float onPlate = step(r, P) * uRoom;\n    float inShade = smoothstep(P * 0.95, P * 0.995, length(q + toLight * 0.05 * P)) * 0.34 * onPlate;\n    inShade = max(inShade, 0.14 * smoothstep(0.95 * P, P, r) * onPlate);\n    if (sunW >= 0.0) inShade = max(inShade, 0.3 * uWinDisc * (1.0 - sunW) * onPlate);\n    vec3 rd = vec3(-vv.xy, vv.z); float kd = dot(rd.xy, uWinA.xy);\n    float sheen = uWallOn > 0.5 && kd > 0.05 ? 0.07 * onPlate * windowThrough(q, dot(rd.xy, vec2(uWinA.y, -uWinA.x)) / kd, rd.z / kd, 6.0) : 0.0;\n    float veil = max(inShade, sheen);\n    if (veil < 0.01) discard;\n    gl_FragColor = vec4(mix(toSrgb(uInk * 0.5), vec3(1.0, 0.97, 0.9), sheen / max(sheen + inShade, 1e-4)), veil); return;\n  }\n  // ---- the table: oiled wood. Planks along the window's wall, each row cut in boards; in a board the growth rings as\n  // the contours of a slow warped field, the fibers along it; the fine terms fade before they are finer than a pixel\n  float pw = uWood.x, rowf = t.y / pw, row = floor(rowf), fy = fract(rowf), fw = max(fwidth(t.y), 1e-5);\n  float h1 = rmHash(vec2(row, 3.7)), h2 = rmHash(vec2(row, 11.3));\n  float len = 5.0 + 3.0 * h2, bx = (t.x + 40.0 * h1) / len, hb = rmHash(vec2(floor(bx), row + 0.5));\n  vec2 g = t + vec2(17.0 * hb, 9.0 * h1);\n  float fine = 1.0 - smoothstep(0.25, 0.8, fw * 90.0), mid = 1.0 - smoothstep(0.25, 0.8, fw * 24.0);\n  float warp = rmNoise(vec2(g.x * 0.35, g.y * 2.1));\n  float field = (fy - 0.5 + 0.9 * (hb - 0.5)) * pw * 5.0 + 1.6 * (warp - 0.5) + 0.25 * rmNoise(vec2(g.x * 1.1, g.y * 6.0));\n  float rings = smoothstep(0.3, 0.95, 0.5 + 0.5 * sin(field * 30.0)) * mid;\n  float fiber = (rmNoise(vec2(g.x * 6.0, g.y * 90.0)) * 0.6 + rmNoise(vec2(g.x * 19.0, g.y * 220.0)) * 0.4 - 0.5) * fine;\n  float seamD = min(fy, 1.0 - fy) * pw, endD = min(fract(bx), 1.0 - fract(bx)) * len, joint = min(seamD, endD);\n  float gap = (1.0 - smoothstep(0.004, 0.012, joint)) * mid;\n  // the boards' edges are worn pale, and the oil is worn dull in patches\n  float wornEdge = (1.0 - smoothstep(0.012, 0.07, joint)) * (0.4 + 0.6 * rmNoise(g * vec2(1.3, 4.0)));\n  float worn = smoothstep(0.45, 0.8, rmNoise(g * 0.45) * 0.6 + rmNoise(g * 1.7) * 0.4);\n  vec3 albedo = uTable * (0.86 + 0.26 * (hb - 0.5)) * (1.0 - 0.3 * rings) * (1.0 + 0.22 * fiber) * (1.0 + 0.1 * wornEdge + 0.06 * worn) * (1.0 - 0.55 * gap);\n  float gloss = uWood.y * (1.0 - 0.45 * worn) * (1.0 - 0.3 * rings) * (1.0 - gap);\n  float relief = P * (0.0012 * fiber - 0.004 * gap - 0.0006 * rings);\n  // ---- a linen napkin lying on it: its weave, a pressed crease, a hem, a soft shade at its edge\n  float nap = 0.0, napShade = 0.0, napRelief = 0.0, cutlery = 0.0, cutShade = 0.0; vec3 linen = vec3(0.0);\n  if (uNapB.z > 0.5) {\n    vec2 np = t - uNapA.xy; np = vec2(np.x * uNapB.x + np.y * uNapB.y, -np.x * uNapB.y + np.y * uNapB.x);\n    float sd = sdRound(np, uNapA.zw, 0.03), naa = max(fwidth(sd), 1e-5);\n    nap = 1.0 - smoothstep(-naa, naa, sd);\n    napShade = (1.0 - smoothstep(0.0, 0.07, sd)) * (1.0 - nap);\n    float weave = (0.5 + 0.5 * sin(np.x * 520.0)) * (0.5 + 0.5 * sin(np.y * 520.0));\n    weave = mix(0.25, weave, 1.0 - smoothstep(0.25, 0.8, max(fwidth(np.x), fwidth(np.y)) * 83.0));\n    float crease = exp(-pow((np.x - 0.3 * uNapA.z) / 0.02, 2.0));\n    float hem = 1.0 - smoothstep(0.004, 0.01, abs(sd + 0.06));\n    linen = uNapCol * (0.9 + 0.1 * weave) * (0.93 + 0.1 * rmNoise(np * 2.3)) * (1.0 - 0.1 * crease) * (1.0 - 0.12 * hem);\n    napRelief = P * 0.0015 * weave;\n    // the cutlery on it (uNapB.w), white and matte, drawn: a knife and a fork along the napkin, each with a soft shade beside it\n    if (uNapB.w > 0.5) {\n      float L = 0.82 * uNapA.w, wk = 0.2 * uNapA.z;\n      float knife = sdRound(np - vec2(wk, 0.0), vec2(0.034, L), 0.03);\n      float fork = min(sdRound(np - vec2(-wk, -0.16 * L), vec2(0.016, 0.84 * L), 0.016), sdRound(np - vec2(-wk, 0.72 * L), vec2(0.046, 0.28 * L), 0.04));\n      float sdc = min(knife, fork), caa = max(fwidth(sdc), 1e-5);\n      cutlery = 1.0 - smoothstep(-caa, caa, sdc);\n      cutShade = (1.0 - smoothstep(0.0, 0.035, sdc)) * (1.0 - cutlery) * nap;\n    }\n    albedo = mix(albedo, linen, nap); gloss = mix(gloss, 0.03, nap); relief = mix(relief, napRelief, nap);\n  }\n  // ---- or a white linen tablecloth over all of it (uWood.w: its folds): a very fine weave, soft folds, no pattern, matte\n  float cloth = step(0.001, uWood.w);\n  if (cloth > 0.5) {\n    float weave = (0.5 + 0.5 * sin(t.x * 520.0)) * (0.5 + 0.5 * sin(t.y * 520.0));\n    weave = mix(0.25, weave, 1.0 - smoothstep(0.25, 0.8, max(fwidth(t.x), fwidth(t.y)) * 83.0));\n    albedo = uTable * (0.97 + 0.03 * weave); gloss = 0.02;\n    relief = P * ((uWood.w - 0.001) * (0.012 * rmNoise(t * 0.9 + 3.1) + 0.004 * rmNoise(t * 2.7)) + 0.0006 * weave);\n    // the napkin lies on the cloth (a step that asks for it): the same linen, a shade whiter than the cloth\n    albedo = mix(albedo, linen, nap); relief = mix(relief, napRelief, nap);\n  }\n  albedo = mix(albedo * (1.0 - 0.16 * cutShade), vec3(0.9, 0.9, 0.89), cutlery); gloss = mix(gloss, 0.1, cutlery);\n  vec3 nb = rmBump(vec3(0.0, 0.0, 1.0), vec3(vP, 0.0), relief);\n  // the painted window (no window light at all): a patch of daylight lying across the table toward the room, its bars in shade\n  vec2 side = vec2(-toLight.y, toLight.x);\n  vec2 win = vec2(dot(q, side), dot(q, -toLight)) / P;\n  float pane = smoothstep(-1.75, -1.6, win.x) * (1.0 - smoothstep(1.6, 1.75, win.x)) * smoothstep(-1.9, -1.7, win.y) * (1.0 - smoothstep(2.3, 2.9, win.y));\n  float bars = (1.0 - smoothstep(0.03, 0.07, abs(win.x))) + (1.0 - smoothstep(0.03, 0.08, abs(win.y - 0.4)));\n  float sun = sunW >= 0.0 ? sunW : pane * (1.0 - 0.75 * clamp(bars, 0.0, 1.0));\n  // the plate's shade on the table: its edge's circle carried away from the window as far as the edge is high under this\n  // light (a low sun: a long shade), softer at its far end; under the edge and just around it the table is dark (the\n  // plate stands on its foot ring, its rim over the table)\n  float reach = (uWallOn > 0.5 ? clamp(uPlate.z / max(uWinB.x, 0.12), 0.04, 0.6) : 0.07) * P;\n  float along = clamp(dot(q, -toLight) / reach, 0.0, 1.0);\n  float shade = 1.0 - smoothstep(-0.02 * P, 0.03 * P + 0.3 * reach * along, length(q + toLight * reach * along) - rimOut);\n  float underLip = 1.0 - smoothstep(rimOut - 0.07 * P, rimOut + 0.09 * P, r);\n  float sunHere = sun * (1.0 - min(1.0, 1.7 * uShadow) * shade);\n  // the wood's own light: the room's ambient, the daylight, and in the oil the room, the window and the sun's glint\n  float fr = 0.04 + 0.96 * pow(1.0 - max(dot(nb, vv), 0.0), 5.0);\n  vec3 rv = reflect(-vv, nb), hv = normalize(uKey + vv); float kf = dot(rv.xy, uWinA.xy);\n  float mirror = uWallOn > 0.5 && kf > 0.05 ? windowThrough(q, dot(rv.xy, vec2(uWinA.y, -uWinA.x)) / kf, rv.z / kf, 5.0) : 0.0;\n  vec3 c = albedo * (0.74 + 0.36 * sunHere * uSun);\n  // (the cloth: core/taste-scene.ts CLOTH_LIGHT, the daylight a tint and never a burn; its folds turn a little to and from the sun)\n  if (cloth > 0.5) sunHere *= clamp(dot(nb, uKey) / max(uKey.z, 0.1), 0.7, 1.3);\n  if (uEnvOn > 0.5) c = albedo * (mix(0.42, 0.5, cloth) * envAt(vec3(0.0, 0.0, 1.0), 1.0) + mix(0.95, 0.5, cloth) * sunHere * uSun) + gloss * fr * (envAt(rv, 0.5) + 3.0 * mirror * uSun) + 0.3 * gloss * sunHere * pow(max(dot(nb, hv), 0.0), 60.0) * uSun;\n  // the drawn tray's soft shade at its foot, and the wall's at the table's far edge (a wall that is seen)\n  vec2 tq = vec2(dot(vP - uTray.xy, vec2(uWinA.y, -uWinA.x)), dot(vP - uTray.xy, uWinA.xy)), td = abs(tq) - uTray.zw;\n  float trayShade = uTrayUp * (1.0 - smoothstep(0.0, 0.07 * P, length(max(td, 0.0)) + min(max(td.x, td.y), 0.0)));\n  float atWall = uWallOn > 0.5 && uOpen < 0.5 ? 1.0 - smoothstep(0.0, 0.12 * P, uWinA.z - dot(q, uWinA.xy)) : 0.0;\n  c *= (1.0 - 0.72 * underLip) * (1.0 - 0.28 * trayShade) * (1.0 - 0.3 * atWall) * (1.0 - 0.3 * napShade);\n  // far from the plate the table falls into the room's dusk (a table with no edge in the frame: warm, dark, never the map)\n  float dusk = uOpen * smoothstep(0.45 * uWood.z, uWood.z, length(t));\n  c = mix(c, mix(vec3(0.03, 0.019, 0.013), 0.3 * c, cloth), 0.85 * dusk);\n  // the table's edge is rounded: a narrow band that catches the light, once the room is in (a table with edges only)\n  float onTable = 1.0 - smoothstep(-edgeAa, edgeAa, edge);\n  c *= 1.0 + 0.2 * uRoom * (1.0 - uOpen) * (1.0 - smoothstep(0.0, 0.04, -edge));\n  // the ink line where the open map ends\n  float px = max(uLinePx, 1.0);\n  // (drawn on the open map only: in the room the plate's own well ends the map, no outline)\n  float ink = (1.0 - smoothstep(0.5 * px, 0.5 * px + 1.0, abs(r - R) / aa)) * (1.0 - uRoom);\n  // with its edges (the seen room) nothing of this plane is left past them: the floor shows, far below. Without, the\n  // table is the whole plane: opaque everywhere around the disc, at any camera\n  gl_FragColor = vec4(mix(finish(c), toSrgb(uInk), ink), smoothstep(R - aa, R + aa, r) * mix(1.0, onTable, uRoom * (1.0 - uOpen)));\n}\n", Ft = "\nattribute float aKind;\nvarying vec3 vN; varying float vKind; varying vec3 vW;\nvoid main() { vN = normal; vKind = aKind; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(vW, 1.0); }", It = `
uniform vec3 uPlaster; uniform vec3 uFrame; uniform vec3 uTable; uniform float uAces; uniform vec3 uDisc; uniform vec4 uPlate; uniform float uRoom; uniform vec3 uCam; uniform vec3 uSun;
varying vec3 vN; varying float vKind; varying vec3 vW;
${Q}
${$}
${oe}
${s}
${_}
${it}
void main() {
  vec3 n = normalize(vN), c; float P = uPlate.x;
  // under the table's level nothing of the wall is drawn where the eye's ray crosses the open map (the map is never
  // covered from below: round 7's brown disc was the wall's foot seen through it)
  if (vW.z < 0.0) { vec2 q0 = uCam.xy + (vW.xy - uCam.xy) * (uCam.z / max(uCam.z - vW.z, 1e-3)) - uDisc.xy; if (length(q0) < uDisc.z) discard; }
  if (vKind > 1.5) {
    // the landscape: baked, already the display's colors
    if (uPanoOn > 0.5) { gl_FragColor = vec4(windowView(normalize(vW - uCam)), uRoom); return; }
    // or the daylight: over white on purpose, a little deeper toward the sill
    c = uSun * mix(2.0, 3.4, clamp((vW.z - uWinC.x) / max(uWinC.z - uWinC.x, 1.0), 0.0, 1.0));
  } else {
    vec3 albedo = vKind > 0.5 ? uFrame : uPlaster;
    float sun = max(dot(n, uKey), 0.0), fr = 0.04 + 0.96 * pow(1.0 - max(dot(n, uView), 0.0), 5.0);
    float bounce = 0.3 * exp(-max(vW.z, 0.0) / max(0.6 * P, 1.0));
    // the light that spills around the opening onto the wall's own face
    vec2 w = vec2(dot(vW.xy - uDisc.xy, vec2(uWinA.y, -uWinA.x)), vW.z);
    float off = length(max(vec2(max(uWinD.x - w.x, w.x - uWinD.y), max(uWinC.x - w.y, w.y - uWinC.z)), 0.0));
    float spill = 0.22 * exp(-off / (0.45 * P)) * step(vKind, 0.5);
    c = albedo * (0.55 * envAt(n, 1.0) + 0.9 * sun * uSun + bounce * uTable + spill * uSun) + (vKind > 0.5 ? 0.5 : 0.08) * fr * envAt(reflect(-uView, n), 0.4);
    c *= 0.8 + 0.2 * smoothstep(0.0, 0.08 * P, vW.z);
    // the high wall falls into the room's dusk; under the table's level it is in the table's shade
    c *= mix(1.0, 0.5, smoothstep(uWinC.z, uWinC.z + 7.0 * P, vW.z)) * mix(0.4, 1.0, smoothstep(-0.3 * P, 0.0, vW.z));
  }
  gl_FragColor = vec4(toSrgb(uAces > 0.5 ? decorTone(c, uAces) : shoulder(c)), uRoom);
}`, Lt = "\nattribute float aO;\nvarying vec3 vN; varying vec3 vW; varying float vO;\nvoid main() { vN = normal; vW = position; vO = aO; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Rt = `
uniform vec3 uCeramic; uniform vec3 uTable; uniform vec3 uDisc; uniform vec4 uPlate; uniform float uRoom; uniform vec3 uCam; uniform vec3 uSun; uniform float uAces; uniform float uWallOn;
uniform vec4 uNorth; uniform vec3 uNorthInk;
varying vec3 vN; varying vec3 vW; varying float vO;
${Q}
${$}
${at}
${oe}
${s}
${_}
float sdSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)); }
void main() {
  vec3 n0 = normalize(vN), v = normalize(uCam - vW);
  vec2 q = vW.xy - uDisc.xy; float P = uPlate.x;
  // the glaze is never perfect: a fine orange peel and a slow waviness (a height in meters, through the screen's derivatives)
  float peel = rmNoise(q / (0.012 * P)) * 0.6 + rmNoise(q / (0.045 * P)) * 0.4;
  vec3 n = rmBump(n0, vW, P * (0.00012 * peel + 0.0012 * rmNoise(q / (0.25 * P))));
  // north, as an inscription in the glaze: an N and a fine arrow on the broad rim, at the disc's own north (drawn in
  // the layer's meters: x east, y north), in units of the letter's height
  float mark = 0.0;
  if (uNorth.x > 0.5) {
    vec2 m = vec2(q.x, q.y - uNorth.y * P) / (uNorth.z * P) + vec2(0.0, 0.5);
    float dN = min(min(sdSeg(m, vec2(-0.32, -0.5), vec2(-0.32, 0.5)), sdSeg(m, vec2(-0.32, 0.5), vec2(0.32, -0.5))), sdSeg(m, vec2(0.32, -0.5), vec2(0.32, 0.5)));
    float dA = min(sdSeg(m, vec2(0.0, 0.78), vec2(0.0, 1.5)), min(sdSeg(m, vec2(0.0, 1.5), vec2(-0.17, 1.22)), sdSeg(m, vec2(0.0, 1.5), vec2(0.17, 1.22))));
    float ma = max(fwidth(m.x) + fwidth(m.y), 1e-4) * 0.5;
    mark = max(1.0 - smoothstep(0.065 - ma, 0.065 + ma, dN), 1.0 - smoothstep(0.04 - ma, 0.04 + ma, dA)) * step(0.3, n0.z) * step(0.0, q.y);
  }
  vec3 albedo = mix(uCeramic * (0.985 + 0.03 * (peel - 0.5)), uNorthInk, 0.88 * mark);
  float sun = uWallOn > 0.5 ? windowLight(q) : 1.0, wrap = max((dot(n, uKey) + 0.2) / 1.2, 0.0);
  float fr = 0.045 + 0.955 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  // porcelain: the room's ambient, the sun through the window (its bars cross the rim where they cross the table), the
  // table's wood thrown back under the edge
  vec3 c = albedo * (0.5 * envAt(n, 1.0) * mix(0.5, 1.0, vO) + 1.5 * sun * wrap * uSun * mix(0.35, 1.0, vO) + 0.22 * (1.0 - vO) * uTable);
  // the glaze: the room mirrored sharp, the window itself with its bars, and the sun as a thin bright line where the
  // surface turns (a tight lobe) inside a soft one
  vec3 rv = reflect(-v, n), hv = normalize(uKey + v); float kf = dot(rv.xy, uWinA.xy), ndh = max(dot(n, hv), 0.0);
  float mirror = uWallOn > 0.5 && kf > 0.05 ? windowThrough(q, dot(rv.xy, vec2(uWinA.y, -uWinA.x)) / kf, rv.z / kf, 2.5) : 0.0;
  float glaze = (1.0 - 0.5 * mark) * mix(0.45, 1.0, vO);
  c += glaze * (fr * (envAt(rv, 0.06) + 5.0 * mirror * uSun) + sun * (2.6 * pow(ndh, 420.0) + 0.22 * pow(ndh, 40.0)) * uSun);
  gl_FragColor = vec4(toSrgb(uAces > 0.5 ? decorTone(c, uAces) : shoulder(c)), uRoom);
}`, zt = "\nattribute float aKind; attribute float aLit;\nvarying vec3 vW; varying float vKind; varying float vLit;\nvoid main() { vW = position; vKind = aKind; vLit = aLit; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Bt = `
uniform vec3 uTable; uniform vec3 uFloor; uniform vec3 uDisc; uniform vec4 uPlate; uniform vec3 uCam; uniform float uAces; uniform vec4 uTableDim; uniform vec4 uWinA;
varying vec3 vW; varying float vKind; varying float vLit;
${Q}
${at}
${oe}
void main() {
  // the ray's own point on the map's plane
  vec2 q0 = uCam.xy + (vW.xy - uCam.xy) * (uCam.z / max(uCam.z - vW.z, 1e-3)) - uDisc.xy;
  if (length(q0) < uDisc.z) discard;
  float P = uPlate.x;
  vec2 t = vec2(dot(vW.xy - uDisc.xy, vec2(uWinA.y, -uWinA.x)), dot(vW.xy - uDisc.xy, uWinA.xy)) / P;
  vec3 c;
  if (vKind < 0.5) {
    // the table's sides and legs: the same wood, its grain along each face
    float grain = rmNoise(vec2((t.x + t.y) * 3.0, vW.z / P * 46.0));
    c = uTable * (0.8 + 0.3 * grain) * vLit;
  } else {
    // the floor: dark boards, darkest under the table
    float boards = 0.88 + 0.12 * rmNoise(vec2(t.x * 1.3, t.y * 14.0));
    float under = 1.0 - 0.55 * (1.0 - smoothstep(-0.5, 2.0, max(abs(t.x) - uTableDim.x, -t.y - uTableDim.y)));
    c = uFloor * boards * under * vLit;
  }
  gl_FragColor = vec4(toSrgb(uAces > 0.5 ? decorTone(c, uAces) : shoulder(c)), 1.0);
}`, Vt = "\nattribute float aFace;\nuniform vec4 uTray; uniform vec4 uWinA; uniform float uTrayH; uniform float uTrayUp;\nvarying vec2 vUv; varying float vFace;\nvoid main() {\n  vec2 f = uWinA.xy, a = vec2(f.y, -f.x);\n  vec3 p = vec3(uTray.xy + a * position.x * uTray.z + f * position.y * uTray.w, 3.0 + position.z * uTrayH * uTrayUp);\n  vUv = uv; vFace = aFace;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", Ht = `
uniform vec4 uTray; uniform float uTrayH; uniform float uTrayUp; uniform vec3 uCard; uniform vec3 uInk; uniform vec3 uLayers; uniform float uLineM; uniform float uSpace;
varying vec2 vUv; varying float vFace;
${Q}
float ln(float d, float w) { float fw = max(fwidth(d), 1e-4); return 1.0 - smoothstep(w - 0.5 * fw, w + 0.5 * fw, abs(d)); }
float rep(float v, float sp) { return mod(v + 0.5 * sp, sp) - 0.5 * sp; }
/** One layer's hatching (m): five ways of drawing with the same pen, none of them a color. */
float hatch(vec2 p, float kind) {
  float w = 0.5 * uLineM, sp = uSpace;
  if (kind < 0.5) return ln(rep(p.x + p.y, 1.4 * sp) * 0.7071, w);
  if (kind < 1.5) return ln(length(vec2(rep(p.x + 0.5 * sp * mod(floor(p.y / sp), 2.0), sp), rep(p.y, sp))), 1.6 * w);
  if (kind < 2.5) return ln(rep(p.y + 0.25 * sp * sin(p.x * 6.2831853 / (3.0 * sp)), sp), w);
  if (kind < 3.5) return max(ln(rep(p.x + p.y, 1.8 * sp) * 0.7071, w), ln(rep(p.x - p.y, 1.8 * sp) * 0.7071, w));
  return ln(rep(p.x, sp), w) * step(0.35, fract(p.y / (1.5 * sp) + 0.5 * mod(floor(p.x / sp + 0.5), 2.0)));
}
/** A section of n equal layers over the height H (the first at the top): the layers' hatching and the lines between them. */
float section(vec2 p, float n, float H) {
  float lh = H / max(n, 1.0), i = min(floor((H - p.y) / lh), n - 1.0);
  float inLayer = step(0.8 * uLineM, abs(rep(p.y, lh))) ;
  return max(ln(rep(p.y, lh), 0.6 * uLineM) * step(0.5 * lh, p.y) * step(p.y, H - 0.5 * lh), 0.75 * hatch(p, mod(i, 5.0)) * inLayer);
}
void main() {
  float W = 2.0 * (vFace < 0.5 ? uTray.z : vFace < 1.5 ? uTray.w : uTray.z), H = vFace < 1.5 ? uTrayH : 2.0 * uTray.w;
  vec2 p = vUv * vec2(W, H);
  float edge = min(min(p.x, W - p.x), min(p.y, H - p.y)), ink = 1.0 - smoothstep(uLineM, uLineM + max(fwidth(edge), 1e-4), edge);
  vec3 paper = uCard * (vFace < 0.5 ? 0.97 : vFace < 1.5 ? 0.9 : 1.0);
  if (vFace < 1.5) ink = max(ink, mix(section(p, uLayers.x, H), section(p, uLayers.y, H), uLayers.z));
  else {
    // the top: the tray's wall as a second line, the dish inside it in loose strokes
    float inner = min(min(p.x, W - p.x), min(p.y, H - p.y)) - 4.0 * uLineM;
    ink = max(ink, max(ln(inner, 0.5 * uLineM), 0.6 * step(0.0, inner - 2.0 * uLineM) * hatch(p, 2.0)));
  }
  float a = smoothstep(0.0, 0.06, uTrayUp);
  if (a < 0.01) discard;
  gl_FragColor = vec4(toSrgb(mix(paper, uInk, clamp(ink, 0.0, 1.0))), a);
}`, Ut = "varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Wt = `
uniform vec3 uDisc; uniform float uRoom; uniform float uGobo; uniform float uCardShade;
varying vec2 vP;
${_}
void main() {
  float a = uGobo * uRoom * uCardShade * (1.0 - windowLight(vP - uDisc.xy));
  if (a < 0.004) discard;
  gl_FragColor = vec4(0.36, 0.31, 0.27, a);
}`, Gt = "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Kt = "uniform sampler2D uMap; uniform float uAlpha; varying vec2 vUv; void main() { vec4 c = texture2D(uMap, vUv); gl_FragColor = vec4(c.rgb, c.a * uAlpha); }", qt = "varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, 1.0, 1.0); }", Jt = `
uniform vec3 uPaper; uniform vec4 uBox; uniform float uReach; uniform vec3 uDisc; uniform vec3 uTable; uniform vec3 uCeramic; uniform vec3 uInk; uniform float uLinePx;
uniform float uAces; uniform float uWallOn; uniform float uWinDisc; uniform vec4 uTray; uniform float uTrayUp;
uniform vec4 uPlate; uniform float uRoom; uniform vec3 uSun; uniform vec4 uTableDim; uniform vec3 uCam;
uniform float uOpen; uniform vec4 uWood; uniform vec4 uNapA; uniform vec4 uNapB; uniform vec3 uNapCol;
varying vec2 vP;
${Q}
${$}
${at}
${oe}
${s}
${_}
${Pt}
float sdBox(vec2 p) { vec2 q = abs(p - uBox.xy) - uBox.zw; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
void main() {
  if (uDisc.z > 0.0) { plate(); return; }
  // toward the light: the block shades this point if the way to the light passes over its footprint within its height
  vec2 dir = normalize(uKey.xy);
  float d = 1e9;
  for (int i = 0; i <= 8; i++) d = min(d, sdBox(vP + dir * uReach * float(i) / 8.0));
  float soft = 0.1 * uReach + 12.0;
  // (never a variable named "cast": a reserved word of GLSL ES, the whole shader is refused and the ground is not drawn)
  float shade = 1.0 - smoothstep(-soft, soft, d);
  float contact = 1.0 - smoothstep(0.0, 0.25 * uReach + 40.0, sdBox(vP));
  vec3 c = uPaper * (1.0 - uShadow * shade) * (1.0 - 0.5 * uAo * contact);
  gl_FragColor = vec4(toSrgb(c), 1.0);
}`, Yt = "\nattribute vec2 aL;\nvarying vec3 vN; varying vec2 vL;\nvoid main() {\n  vN = mat3(instanceMatrix) * normal; vL = aL;\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);\n}", Xt = `
uniform vec3 uInk; uniform float uGloss; uniform float uBaked;
varying vec3 vN; varying vec2 vL;
${Q}
${$}
void main() {
  vec3 n = normalize(vN);
  vec2 l = mix(vec2(1.0), vL, uBaked);
  // a grain is round: its own lower half is in its own shade
  vec3 c = uInk * studio(n, l.x, mix(0.55, 1.0, 0.5 + 0.5 * n.z) * l.y) * 1.25;
  // the glossy glint of the key light (the studio's softbox), white: it carries no data
  vec3 h = normalize(uKey + uView);
  c += uGloss * pow(max(dot(n, h), 0.0), 32.0) * l.x;
  // a bead's edge catches the room: a faint, colorless sheen (it carries no data)
  c += 0.1 * uGloss * pow(1.0 - max(dot(n, uView), 0.0), 3.0);
  gl_FragColor = vec4(toSrgb(shoulder(c)), 1.0);
}`, Zt = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new Ce();
	camera = new Ge();
	origin = new qe();
	mesh;
	walls;
	ground;
	grains;
	spots = [];
	sheet = null;
	light = {
		uKey: { value: new G(0, 0, 1) },
		uView: { value: new G(0, 0, 1) },
		uKeyTint: { value: new G(...se) },
		uFillTint: { value: new G(...I) },
		uShadow: { value: .55 },
		uAo: { value: .55 },
		uFill: { value: .18 },
		uRim: { value: .06 }
	};
	disc = { value: new G(0, 0, 0) };
	room = {
		uEnvGloss: { value: null },
		uEnvRough: { value: null },
		uEnvOn: { value: 0 },
		uEnvTurn: { value: 0 },
		uEnvGain: { value: 1 },
		uAces: { value: 1 },
		uWallOn: { value: 0 },
		uWinA: { value: new K(0, 1, 1, 0) },
		uWinB: { value: new K(1, 0, 1, 1) },
		uWinC: { value: new K(0, 1, 2, 1) },
		uWinD: { value: new K(-1, 1, 0, 0) },
		uWinDisc: { value: 0 },
		uTray: { value: new K(0, 0, 1, 1) },
		uTrayH: { value: 1 },
		uTrayUp: { value: 0 },
		uPlate: { value: new K(1, 1.17, .07, 0) },
		uRoom: { value: 0 },
		uCam: { value: new G(0, 0, 1e5) },
		uSun: { value: new G(...se) },
		uTableDim: { value: new K(5, 3, .2, 5) },
		uOpen: { value: 1 },
		uWood: { value: new K(.82, .55, 7, 0) },
		uNapA: { value: new K(0, 0, 1, 1) },
		uNapB: { value: new K(1, 0, 0, 0) },
		uNapCol: { value: new R("#E7E0D0") },
		uNorth: { value: new K(0, 1.17, .075, 0) },
		uNorthInk: { value: new R("#2B3A42") },
		uGobo: { value: 0 },
		uBarDim: { value: .93 },
		uPano: { value: null },
		uPanoOn: { value: 0 },
		uPanoA: { value: new K(1, -.4, .4, 0) },
		uPanoB: { value: new G(0, 1, 0) }
	};
	shared = {
		uRise: { value: 1 },
		uPlinth: { value: 0 },
		uInk: { value: new R() },
		uPaper: { value: new R() }
	};
	uniforms = {
		...this.light,
		...this.shared,
		...this.room,
		uEdges: { value: new G(25, 50, 100) },
		uMask: { value: 10 },
		uRamp: { value: [
			new R(),
			new R(),
			new R(),
			new R()
		] },
		uRest: { value: new R() },
		uTop: { value: 0 },
		uTopLevel: { value: 1e9 },
		uTopLift: { value: 0 },
		uMute: { value: 0 },
		uLinePx: { value: 2 },
		uSurface: { value: 1 },
		uSheet: { value: null },
		uHasSheet: { value: 0 },
		uLeafMode: { value: 0 },
		uLeafWave: { value: 0 },
		uEdgeGlow: { value: .06 },
		uGoboLeaf: { value: .5 },
		uForm: { value: 1 },
		uLeaves: { value: new K(1, 1, 1, 1) },
		uBreaks: { value: new K(10, 25, 50, 100) },
		uMax: { value: 1 },
		uHeight: { value: 0 },
		uEdge: { value: ne },
		uOnMap: { value: 0 },
		uPeak: { value: new He() },
		uRipple: { value: 0 },
		uVeins: { value: 0 },
		uRibs: { value: 0 },
		uDisc: this.disc
	};
	mat = new B({
		vertexShader: At,
		fragmentShader: jt,
		uniforms: this.uniforms,
		side: 2,
		transparent: !0
	});
	wallMat = new B({
		vertexShader: Mt,
		fragmentShader: Nt,
		uniforms: {
			...this.light,
			...this.shared,
			uWall: { value: new R(t) },
			uInkM: { value: 14 }
		},
		side: 2
	});
	groundMat = new B({
		vertexShader: qt,
		fragmentShader: Jt,
		uniforms: {
			...this.light,
			uPaper: this.shared.uPaper,
			uInk: this.shared.uInk,
			uBox: { value: new K() },
			uReach: { value: 300 },
			uDisc: this.disc,
			uTable: { value: new R("#B98A5A") },
			uCeramic: { value: new R(e) },
			uLinePx: this.uniforms.uLinePx,
			...this.room
		},
		side: 2,
		transparent: !0
	});
	roomMat = new B({
		vertexShader: Ft,
		fragmentShader: It,
		uniforms: {
			...this.light,
			...this.room,
			uDisc: this.disc,
			uPlaster: { value: new R("#EDE4D3") },
			uFrame: { value: new R("#4A3728") },
			uTable: { value: new R("#B98A5A") }
		},
		side: 2,
		transparent: !0
	});
	rimMat = new B({
		vertexShader: Lt,
		fragmentShader: Rt,
		uniforms: {
			...this.light,
			...this.room,
			uDisc: this.disc,
			uCeramic: { value: new R(e) },
			uTable: { value: new R("#B98A5A") }
		},
		side: 2,
		transparent: !0
	});
	underMat = new B({
		vertexShader: zt,
		fragmentShader: Bt,
		uniforms: {
			...this.room,
			uDisc: this.disc,
			uTable: { value: new R("#B98A5A") },
			uFloor: { value: new R("#3B2A20") }
		},
		side: 2
	});
	trayMat = new B({
		vertexShader: Vt,
		fragmentShader: Ht,
		uniforms: {
			...this.room,
			uCard: { value: new R(e) },
			uInk: this.shared.uInk,
			uLayers: { value: new G(1, 1, 1) },
			uLineM: { value: 12 },
			uSpace: { value: 110 }
		},
		transparent: !0,
		side: 2
	});
	wall;
	scaleInk;
	scaleFontAsked = !1;
	cardShade = new H(new W().setAttribute("position", new J(/* @__PURE__ */ new Float32Array(12), 3)).setIndex([
		0,
		1,
		2,
		0,
		2,
		3
	]), new B({
		vertexShader: Ut,
		fragmentShader: Wt,
		uniforms: {
			uDisc: this.disc,
			uRoom: this.room.uRoom,
			uGobo: this.room.uGobo,
			uCardShade: { value: .22 },
			uWinA: this.room.uWinA,
			uWinB: this.room.uWinB,
			uWinC: this.room.uWinC,
			uWinD: this.room.uWinD
		},
		transparent: !0,
		depthWrite: !1
	}));
	tray;
	rim;
	under;
	roomLook = ue(void 0);
	view = rt(void 0);
	pano = null;
	panoOf = null;
	onTable = new q();
	field;
	toLocal;
	props = new q();
	tableM = new q();
	sp;
	tb;
	fl;
	sd;
	spiceSpots = [];
	gather;
	gatherXY = /* @__PURE__ */ new Float32Array();
	peakSpot = null;
	peak = null;
	dishes = null;
	propsKey = "";
	dishStanding = !1;
	menuMake = null;
	menu = null;
	menuKey = "";
	mpp = 0;
	env = null;
	envTex = [];
	tags = [];
	tagKey = "";
	leaderLines;
	leaderTags = [];
	leaderKey = "";
	lang = "en";
	grainR = 0;
	v3 = new G();
	grainMat = new B({
		vertexShader: Yt,
		fragmentShader: Xt,
		uniforms: {
			...this.light,
			uInk: this.shared.uInk,
			uGloss: { value: .55 },
			uBaked: { value: 1 }
		}
	});
	grid;
	places;
	look;
	state = {
		rise: 1,
		grains: 1,
		top: 0
	};
	m4 = new qe();
	plateAt = new He();
	constructor(e, t, n, r, i = "en") {
		this.id = e, this.grid = t, this.places = n, this.look = r, this.lang = i, this.applyLook();
	}
	setEnv(e) {
		if (e === this.env) return;
		this.env = e;
		for (let e of this.envTex) e.dispose();
		this.envTex = [];
		let t = (e) => {
			let t = new Uint16Array(e.data.length);
			for (let n = 0; n < t.length; n++) t[n] = Oe.toHalfFloat(Math.min(65e3, e.data[n]));
			let n = new Ae(t, e.w, e.h, We, Le);
			return n.wrapS = Se, n.wrapT = we, n.magFilter = n.minFilter = ze, n.generateMipmaps = !1, n.colorSpace = "", n.needsUpdate = !0, this.envTex.push(n), n;
		};
		this.room.uEnvGloss.value = e ? t(e.gloss) : null, this.room.uEnvRough.value = e ? t(e.rough) : null, this.applyLook(), this.map?.triggerRepaint();
	}
	setRoom(e, t) {
		let n = JSON.stringify([e, t]) === JSON.stringify([this.roomLook, this.view]);
		this.roomLook = e, this.view = t, !n && (this.applyLook(), this.renderer && (this.buildRoom(), this.buildMenu()), this.map?.triggerRepaint());
	}
	setMenu(e) {
		e !== this.menuMake && (this.menuMake = e, this.buildMenu());
	}
	buildMenu() {
		let e = this.roomLook.menu, t = this.menuMake && this.renderer && this.look.content === "cabbage" && this.look.plate && e.enabled && typeof document < "u", n = t ? JSON.stringify([
			e.width,
			e.timing,
			this.lang
		]) : "";
		if (n === this.menuKey && !!this.menu == !!t) this.set(this.state);
		else if (this.menu?.dispose(), this.menu = null, this.menuKey = n, t && this.menuMake) {
			try {
				this.menu = this.menuMake(this.onTable, {
					width: e.width,
					lang: this.lang,
					timing: e.standing ? void 0 : e.timing,
					onLoad: () => this.map?.triggerRepaint()
				}), this.menu.root.userData.ownFade = !0, this.menu.root.traverse((e) => {
					e.frustumCulled = !1, e !== this.menu.root && (e.renderOrder = 5 + .1 * (e.renderOrder || 0));
				});
			} catch (e) {
				console.info("taste relief: the menu card was not made", e), this.menu = null;
			}
			this.set(this.state);
		}
	}
	setPeak(e) {
		String(e) !== String(this.peak) && (this.peak = e, this.renderer && this.buildProps(!0));
	}
	setDishes(e, t = !1) {
		t !== this.dishStanding && (this.dishStanding = t, this.set(this.state)), JSON.stringify(e) !== JSON.stringify(this.dishes) && (this.dishes = e, this.renderer && this.buildProps());
	}
	setWindowView(e) {
		if (e !== this.panoOf) {
			if (this.panoOf = e, this.pano?.dispose(), this.pano = null, e) {
				let t = new Ae(e.data, e.w, e.h, We, je);
				t.wrapS = t.wrapT = we, t.magFilter = t.minFilter = ze, t.generateMipmaps = !1, t.colorSpace = "", t.needsUpdate = !0, this.pano = t;
			}
			this.room.uPano.value = this.pano, this.applyLook(), this.map?.triggerRepaint();
		}
	}
	sceneGroup() {
		return this.onTable;
	}
	tableFrame() {
		return me(this.look, this.roomLook);
	}
	addOnTable(e) {
		return e.traverse((e) => {
			e.frustumCulled = !1, e.renderOrder ||= 5;
		}), this.onTable.add(e), this.set(this.state), () => {
			this.onTable.remove(e), this.map?.triggerRepaint();
		};
	}
	setLang(e) {
		e !== this.lang && (this.lang = e, this.buildTags(), this.renderer && (this.buildLeaders(), this.buildRoom()), this.buildMenu(), this.map?.triggerRepaint());
	}
	setLook(e) {
		let t = e.height !== this.look.height || e.gamma !== this.look.gamma || e.terrace !== this.look.terrace || e.keyAzimuth !== this.look.keyAzimuth || e.keyElevation !== this.look.keyElevation || e.keySoft !== this.look.keySoft || e.breaks.join() !== this.look.breaks.join() || e.moundEdge !== this.look.moundEdge || e.moundTerrace !== this.look.moundTerrace, n = e.wallAt !== this.look.wallAt || e.wallBearing !== this.look.wallBearing || e.plateR !== this.look.plateR || e.keyAzimuth !== this.look.keyAzimuth || e.keyElevation !== this.look.keyElevation;
		this.look = e, this.applyLook(), t && this.renderer ? this.build() : (n && this.renderer && this.buildRoom(), this.placeGrains()), this.renderer && (this.buildTags(), this.buildLeaders(), t || this.buildProps()), this.map?.triggerRepaint();
	}
	setSheet(e) {
		this.sheet?.dispose(), this.sheet = null, e && (this.sheet = new V(e), this.sheet.anisotropy = 8, this.sheet.colorSpace = ""), this.uniforms.uSheet.value = this.sheet, this.uniforms.uHasSheet.value = +!!this.sheet, this.map?.triggerRepaint();
	}
	set(e) {
		this.state = e, this.shared.uRise.value = e.rise, this.uniforms.uTop.value = e.top;
		let t = this.look.content === "cabbage" && this.look.plate ? e.plate ?? 1 : -1;
		this.disc.value.set(this.plateAt.x, this.plateAt.y, t < 0 ? 0 : fe(this.look.plateR, t));
		let n = e.leaves ?? [
			1,
			1,
			1,
			1
		];
		this.uniforms.uLeaves.value.set(n[0] ?? 0, n[1] ?? 0, n[2] ?? 0, n[3] ?? 0);
		let r = t < 0 ? 0 : C(this.roomLook, t), i = r > .003;
		this.room.uRoom.value = r;
		let a = this.roomLook.windowSeen;
		this.wall && (this.wall.visible = this.look.wall && i && a), this.rim && (this.rim.visible = i), this.scaleInk && (this.scaleInk.visible = i, this.scaleInk.material.uniforms.uAlpha.value = .82 * r), this.under && (this.under.visible = i && a), this.onTable.visible = i, i && this.onTable.children.length && this.onTable.traverse((e) => {
			for (let t = e; t && t !== this.onTable; t = t.parent) if (t.userData.ownFade) return;
			let t = e.material;
			for (let e of Array.isArray(t) ? t : t ? [t] : []) {
				let t = e.uniforms?.uAlpha;
				t ? t.value = r : e.transparent && (e.userData.fullOpacity ??= e.opacity, e.opacity = r * e.userData.fullOpacity);
			}
		});
		let o = e.tray;
		this.room.uTrayUp.value = o?.up ?? 0, this.trayMat.uniforms.uLayers.value.z = o?.mix ?? 1, this.tray && (this.tray.visible = (o?.up ?? 0) > .001 && this.disc.value.z > 0);
		for (let e of this.tags) {
			let t = e.set ? o?.tags ?? 0 : o?.old ?? 0, n = Math.min(1, Math.max(0, t * 1.6 - .6 * e.i / Math.max(1, e.n - 1)));
			e.mesh.material.uniforms.uAlpha.value = n * n * (3 - 2 * n), e.mesh.visible = n > .003 && this.disc.value.z > 0;
		}
		let s = e.leaves ?? [], c = this.look.height, l = e.form ?? 1;
		this.uniforms.uForm.value = l, this.sp?.set(e.spices ?? 0, {
			heightAt: (e) => N(this.spiceSpots[e] ?? null, s, c, l),
			at: this.gatherAt(e, s, l)
		}), this.fl?.set(e.flag ?? {
			up: 0,
			unfurl: 0,
			t: 0
		}, { baseZ: N(this.peakSpot, s, c, l) }), this.tableM.visible = i;
		let u = i ? (e.leaders ?? 0) * r : 0, d = this.leaderLines;
		if (d) {
			d.visible = u > .003, d.material.opacity = .9 * u;
			let e = d.geometry.getAttribute("position"), t = 2 + this.look.plateR * this.roomLook.rimLip * .8;
			this.leaderTags.forEach((n, r) => {
				let i = (this.field ? E(this.field, n.grid[0], n.grid[1], s, c, l) : 0) + 14, a = n.rim[0] - n.at[0], o = n.rim[1] - n.at[1], d = Math.hypot(a, o) || 1, f = Math.max(0, 1 - .1 * this.look.plateR / d);
				e.setXYZ(r * 2, n.at[0], n.at[1], i), e.setXYZ(r * 2 + 1, n.at[0] + a * f, n.at[1] + o * f, t), n.mesh.material.uniforms.uAlpha.value = u, n.mesh.visible = u > .003;
			}), e.needsUpdate = !0;
		}
		this.tb?.set(i ? Math.min(1, 3 * (e.spices ?? 0)) * r : 0), i && this.sd?.update(this.dishStanding ? 1e3 : e.u ?? 0), this.menu && (i ? this.menu.update(this.roomLook.menu.standing ? 1e3 : e.u ?? 0) : this.menu.root.visible = !1), this.placeGrains(), this.map?.triggerRepaint();
	}
	gatherAt(e, t, n) {
		let r = this.gather, i = this.field, a = this.look, o = e.gather ?? 0, s = e.gatherBack === !0;
		if (!r || !i || !a.gather || (s ? o >= 1 : o <= 0)) return;
		let c = this.gatherXY, l = F(a), u = {
			form: n,
			surface: (e, n, r) => E(i, e, n, t, a.height, r),
			formAt: (e) => ie(a, l + e * a.gatherFall)
		};
		return (e) => {
			let t = ft(r, e, o, s, u);
			return t ? {
				x: c[e * 4] + (c[e * 4 + 2] - c[e * 4]) * t.w,
				y: c[e * 4 + 1] + (c[e * 4 + 3] - c[e * 4 + 1]) * t.w,
				z: t.z
			} : null;
		};
	}
	buildProps(e = !1) {
		let t = this.look, n = this.toLocal, r = t.content === "cabbage" && !!n && !!this.field, i = r ? JSON.stringify([
			t.center,
			t.plateR,
			t.spices.byKind,
			t.spices.beyondRing,
			t.flag.lngLat,
			this.peak,
			t.wallBearing,
			this.dishes,
			t.plate
		]) : "";
		if (i === this.propsKey && !e) {
			r && (this.sp?.setLook(t.spices), this.tb?.setLook(t.spices), this.fl?.setLook(t.flag), this.set(this.state));
			return;
		}
		if (this.propsKey = i, this.sp?.dispose(), this.tb?.dispose(), this.fl?.dispose(), this.sd?.dispose(), this.sp = this.fl = this.sd = void 0, this.tb = void 0, this.spiceSpots = [], this.peakSpot = null, this.gather = void 0, this.scene.remove(this.props, this.tableM), !r || !n || !this.field) return;
		let a = this.grid, o = this.field, s = {
			toLocal: n,
			plate: {
				x: this.plateAt.x,
				y: this.plateAt.y,
				r: t.plateR
			}
		}, c = h(this.places, t.center ?? a.peak, t.plateR, t.spices), l = {
			uGobo: this.room.uGobo,
			uBarDim: this.room.uBarDim,
			uDisc: this.disc,
			uWinA: this.room.uWinA,
			uWinB: this.room.uWinB,
			uWinC: this.room.uWinC,
			uWinD: this.room.uWinD
		};
		this.sp = bt(this.props, s, c, t.spices, l), t.plate && (this.tb = xt(this.props, s, m(this.places, t.center ?? a.peak, t.plateR, t.spices.beyondRing), t.spices, 3, l)), this.spiceSpots = c.beads.map((e) => pe(o, ...y(a, e.lng, e.lat)));
		let u = new Float32Array(c.beads.length * 2);
		c.beads.forEach((e, t) => u.set(y(a, e.lng, e.lat), t * 2));
		let d = lt(o, u, {
			height: t.height,
			center: y(a, ...t.center ?? a.peak),
			plateR: t.plateR
		});
		this.gather = d, this.gatherXY = new Float32Array(d.n * 4);
		for (let e = 0; e < d.n; e++) this.gatherXY.set(n(c.beads[e].lng, c.beads[e].lat), e * 4), this.gatherXY.set(n(a.origin[0] + d.rest[e * 2] * a.cell / a.kx, a.origin[1] + d.rest[e * 2 + 1] * a.cell / a.ky), e * 4 + 2);
		let f = t.flag.lngLat ?? this.peak ?? a.peak;
		this.fl = kt(this.props, s, f, t.flag, l), this.peakSpot = pe(o, ...y(a, f[0], f[1])), this.tableM.position.set(this.plateAt.x, this.plateAt.y, 2), this.dishes && t.plate && (this.sd = gt(this.tableM, {
			tableZ: 0,
			onLoad: () => this.map?.triggerRepaint(),
			look: {
				...this.dishes.look,
				plateR: t.plateR,
				wallBearing: t.wallBearing
			},
			timing: this.dishes.timing
		}));
		for (let e of [this.props, this.tableM]) e.traverse((e) => {
			e.frustumCulled = !1;
		}), this.scene.add(e);
		this.set(this.state);
	}
	applyLook() {
		let e = this.look, t = this.uniforms, r = this.grid, a = !!r.mask, o = a ? e.breaks : e.breaks.slice(1);
		t.uEdges.value.set(o[0] ?? 1e9, o[1] ?? 1e9, o[2] ?? 1e9), t.uMask.value = r.maskLevel ?? e.breaks[0] ?? 1e9, t.uRamp.value.forEach((t, n) => t.set(e.ramp[Math.min(n, e.ramp.length - 1)])), this.shared.uInk.value.set(e.ink), this.shared.uPaper.value.set(e.paper), t.uRest.value.set(e.rest), t.uMute.value = +!!e.mute, t.uTopLift.value = e.topLift, t.uSurface.value = e.content === "districts" || e.content === "grains" ? 0 : 1;
		let s = e.content === "cabbage";
		t.uLeafMode.value = +!!s, t.uOnMap.value = +!!s, t.uRipple.value = s ? e.ripple : 0, t.uVeins.value = s ? e.veins : 0, t.uRibs.value = s ? e.ribs : 0, t.uBreaks.value.set(e.breaks[0] ?? 1e9, e.breaks[1] ?? 1e9, e.breaks[2] ?? 1e9, e.breaks[3] ?? 1e9), t.uMax.value = r.max, t.uHeight.value = e.height, t.uTopLevel.value = a ? 1e9 : Math.min(1e9, i(r, e.breaks, e.topShare)), this.shared.uPlinth.value = e.board ? e.plinth : 0, t.uKey.value.set(...he(e.keyAzimuth, e.keyElevation)), t.uShadow.value = e.shadow, t.uAo.value = e.ao, t.uFill.value = e.fill, t.uRim.value = e.rim, this.groundMat.uniforms.uReach.value = Math.max(1, e.plinth) * Math.hypot(t.uKey.value.x, t.uKey.value.y) / Math.max(.05, t.uKey.value.z), this.grainMat.uniforms.uBaked.value = +!!e.board;
		let c = this.roomLook, l = s && e.plate, u = this.room, d = A(e, c);
		u.uEnvOn.value = l && e.env && this.env ? 1 : 0, u.uEnvGain.value = e.envGain, u.uEnvTurn.value = n(this.env?.peakU ?? 0, e.keyAzimuth), u.uAces.value = l && e.aces ? e.neutral ? 2 : 1 : 0, u.uGobo.value = l && e.wall && e.gobo ? 1 : 0, u.uBarDim.value = e.barDim, t.uLeafWave.value = s ? e.leafWave : 0, t.uEdgeGlow.value = e.edgeGlow, t.uGoboLeaf.value = e.goboLeaf, u.uWallOn.value = l && e.wall ? 1 : 0, u.uWinDisc.value = e.windowOnDisc;
		let f = this.view, p = Math.PI / 180, m = !c.windowSeen;
		u.uOpen.value = +!!m, u.uWood.value.set(c.wood.plank, c.wood.gloss, c.wood.dusk, c.cloth.enabled ? .001 + c.cloth.folds : 0), u.uNapCol.value.set(c.napkin.color), u.uNorth.value.set(+!!c.north.enabled, 1 + .6 * (c.rimOut - 1), c.north.size, 0), u.uNorthInk.value.set(c.north.ink);
		for (let e of [
			this.groundMat,
			this.rimMat,
			this.underMat,
			this.roomMat
		]) e.uniforms.uTable.value.set(c.cloth.enabled ? c.cloth.color : m ? c.wood.color : "#B98A5A");
		u.uPlate.value.set(e.plateR, c.rimOut, c.rimLip, 0), u.uTableDim.value.set(c.tableHalf, c.tableFront, c.tableThick, c.floorDrop), u.uSun.value.set(...P(se, c.sunset)), u.uPanoOn.value = this.pano && f.enabled ? 1 : 0, u.uPanoA.value.set(f.span * p, f.low * p, f.high * p, f.tilt * p), u.uPanoB.value.set(d.f[0], d.f[1], 0), u.uWinA.value.set(d.f[0], d.f[1], d.wallAt, d.shift), u.uWinB.value.set(d.slope, d.center, d.pane, d.bar), u.uWinC.value.set(d.sill, d.transom, d.top, d.soft), u.uWinD.value.set(d.left, d.right, d.rows, 0);
		let h = D(e.tray.from, this.lang).length, g = D(e.tray.labels, this.lang).length;
		this.trayMat.uniforms.uLayers.value.set(h || g || 1, g || 1, this.trayMat.uniforms.uLayers.value.z), this.trayMat.uniforms.uSpace.value = .03 * e.plateR, this.walls && (this.walls.visible = e.board), this.ground && (this.ground.visible = e.board || s && e.plate), this.mesh && (this.mesh.visible = e.board || e.content === "cabbage");
	}
	onAdd(e, t) {
		this.map = e, this.renderer = Xe(e, t), this.build(), this.buildMenu();
	}
	onRemove() {
		this.clear(), this.sheet?.dispose(), this.sheet = null, this.mat.dispose(), this.wallMat.dispose(), this.groundMat.dispose(), this.grainMat.dispose(), this.roomMat.dispose(), this.trayMat.dispose(), this.rimMat.dispose(), this.underMat.dispose(), this.pano?.dispose(), this.pano = null, this.panoOf = null, this.room.uPano.value = null;
		for (let e of this.envTex) e.dispose();
		this.envTex = [], this.clearTags(), this.clearLeaders(), this.sp?.dispose(), this.tb?.dispose(), this.fl?.dispose(), this.sd?.dispose(), this.sp = this.fl = this.sd = void 0, this.tb = void 0, this.propsKey = "", this.menu?.dispose(), this.menu = null, this.menuKey = "", Ze(this.renderer), this.renderer = void 0;
	}
	clear() {
		for (let e of [
			this.mesh,
			this.walls,
			this.ground,
			this.grains,
			this.wall,
			this.tray,
			this.rim,
			this.under
		]) e && (this.scene.remove(e), e.geometry.dispose());
		this.mesh = this.walls = this.ground = this.wall = this.tray = this.rim = this.under = void 0, this.grains = void 0, this.scene.remove(this.onTable), this.spots = [];
	}
	build() {
		this.clear();
		let e = this.grid, t = this.look, { cols: n, rows: r } = e, i = [e.origin[0] + (n - 1) * e.cell / (2 * e.kx), e.origin[1] + (r - 1) * e.cell / (2 * e.ky)], a = Ye({
			lng: i[0],
			lat: i[1]
		}, this.origin);
		this.toLocal = a;
		let o = t.content === "cabbage" ? S(e, t) : void 0;
		this.field = o;
		let s = o ? ee(o, [
			1,
			1,
			1,
			1
		], t.height) : ge(e, t), c = e.base ?? new Float32Array(n * r), l = new Float32Array(n * r);
		for (let e = 0; e < l.length; e++) l[e] = c[e] + Math.max(0, s[e]);
		let d = le(l, n, r, e.cell, t), p = u(c, n, r, e.cell), m = n * r, h = new Float32Array(m * 3), g = new Float32Array(m * 2), _ = new Float32Array(m * 2), v = new Float32Array(m * 2), b = new Float32Array(m * 3), C = _, w = v;
		if (o) {
			let i = x(o, [
				1,
				1,
				1,
				1
			], t.height);
			for (let e = 0; e < m; e++) i[e] += c[e];
			let a = le(i, n, r, e.cell, t);
			C = new Float32Array(m * 2), w = new Float32Array(m * 2);
			for (let e = 0; e < m; e++) C[e * 2] = a.gx[e], C[e * 2 + 1] = a.gy[e], w[e * 2] = a.lit[e], w[e * 2 + 1] = a.open[e];
		}
		for (let t = 0; t < r; t++) for (let i = 0; i < n; i++) {
			let o = t * n + i, [l, u] = a(e.origin[0] + i * e.cell / e.kx, e.origin[1] + t * e.cell / e.ky);
			h[o * 3] = l, h[o * 3 + 1] = u, h[o * 3 + 2] = Math.max(0, s[o]), g[o * 2] = i / (n - 1), g[o * 2 + 1] = t / (r - 1), _[o * 2] = d.gx[o], _[o * 2 + 1] = d.gy[o], v[o * 2] = d.lit[o], v[o * 2 + 1] = d.open[o], b[o * 3] = p.gx[o], b[o * 3 + 1] = p.gy[o], b[o * 3 + 2] = c[o];
		}
		let T = [];
		for (let e = 0; e < r - 1; e++) for (let t = 0; t < n - 1; t++) {
			let r = e * n + t, i = r + 1, a = r + n, o = a + 1;
			T.push(r, i, o, r, o, a);
		}
		let E = new W();
		E.setAttribute("position", new J(h, 3)), E.setAttribute("uv", new J(g, 2)), E.setAttribute("aD", new J(e.v, 1)), E.setAttribute("aM", new J(e.mask ?? e.v, 1)), E.setAttribute("aG", new J(_, 2)), E.setAttribute("aL", new J(v, 2)), E.setAttribute("aBase", new J(b, 3)), E.setAttribute("aS", new J(o ? o.share : new Float32Array(m * 4), 4)), E.setAttribute("aT", new J(o ? o.mound : new Float32Array(m * 4), 4)), E.setAttribute("aG2", new J(C, 2)), E.setAttribute("aL2", new J(w, 2)), E.setIndex(T), this.mesh = new H(E, this.mat);
		let D = [];
		for (let e = 0; e < n; e++) D.push(e);
		for (let e = 1; e < r; e++) D.push(e * n + n - 1);
		for (let e = n - 2; e >= 0; e--) D.push((r - 1) * n + e);
		for (let e = r - 2; e >= 1; e--) D.push(e * n);
		let k = [], A = [], j = [], M = [], N = [], P = h[0], F = h[1], te = h[(m - 1) * 3], I = h[(m - 1) * 3 + 1];
		for (let e = 0; e < D.length; e++) {
			let t = D[e], n = D[(e + 1) % D.length], r = h[t * 3], i = h[t * 3 + 1], a = h[n * 3], o = h[n * 3 + 1], s = Math.abs(r - a) < 1e-6 ? Math.abs(r - te) < Math.abs(r - P) ? 1 : -1 : 0, l = s ? 0 : Math.abs(i - I) < Math.abs(i - F) ? 1 : -1;
			for (let [e, u, d, f, p] of [
				[
					r,
					i,
					h[t * 3 + 2],
					1,
					c[t]
				],
				[
					a,
					o,
					h[n * 3 + 2],
					1,
					c[n]
				],
				[
					a,
					o,
					h[n * 3 + 2],
					0,
					c[n]
				],
				[
					r,
					i,
					h[t * 3 + 2],
					1,
					c[t]
				],
				[
					a,
					o,
					h[n * 3 + 2],
					0,
					c[n]
				],
				[
					r,
					i,
					h[t * 3 + 2],
					0,
					c[t]
				]
			]) k.push(e, u, 0), A.push(f), j.push(d), M.push(s, l, 0), N.push(p);
		}
		let L = new W();
		L.setAttribute("position", new U(k, 3)), L.setAttribute("aTop", new U(A, 1)), L.setAttribute("aZ", new U(j, 1)), L.setAttribute("aBaseZ", new U(N, 1)), L.setAttribute("aN", new U(M, 3)), this.walls = new H(L, this.wallMat), this.ground = new H(new Ue(9e5, 9e5), this.groundMat), this.groundMat.uniforms.uBox.value.set((P + te) / 2, (F + I) / 2, Math.abs(te - P) / 2, Math.abs(I - F) / 2), this.ground.renderOrder = 0, this.walls.renderOrder = 1, this.mesh.renderOrder = 2;
		for (let e of [
			this.ground,
			this.walls,
			this.mesh
		]) e.frustumCulled = !1, e.visible = t.board || t.content === "cabbage" && (e === this.mesh || e === this.ground && t.plate), this.scene.add(e);
		if (this.plateAt.set((P + te) / 2, (F + I) / 2), this.buildRoom(), this.buildTags(), this.buildLeaders(!0), this.buildProps(!0), this.uniforms.uPeak.value.set(...a(e.peak[0], e.peak[1])), this.places.length) {
			let i = this.places.filter((i) => {
				let [a, o] = y(e, i.lng, i.lat);
				return !t.board || a >= 0 && o >= 0 && a <= n - 1 && o <= r - 1;
			}), l = (e, t) => !(e >= 0 && t >= 0 && e <= n - 1 && t <= r - 1), u = new Be(1, 2), p = i.length, m = new Float32Array(p * 2);
			this.spots = i.map((t, i) => {
				let [u, h] = y(e, t.lng, t.lat), [g, _] = a(t.lng, t.lat);
				return m[i * 2] = l(u, h) ? 1 : f(d.lit, n, r, u, h), m[i * 2 + 1] = l(u, h) ? 1 : f(d.open, n, r, u, h), {
					x: g,
					y: _,
					z: Math.max(0, f(s, n, r, u, h)),
					ground: f(c, n, r, u, h),
					d: f(e.v, n, r, u, h),
					turn: O(i, p),
					spot: o ? pe(o, u, h) : null
				};
			}), u.setAttribute("aL", new Ne(m, 2)), this.grains = new Pe(u, this.grainMat, Math.max(1, p)), this.grains.count = p, this.grains.frustumCulled = !1, this.grains.renderOrder = 3, this.scene.add(this.grains);
		}
		this.placeGrains();
	}
	buildRoom() {
		for (let e of [
			this.wall,
			this.tray,
			this.rim,
			this.under
		]) e && (this.scene.remove(e), e.geometry.dispose());
		if (this.wall = this.tray = this.rim = this.under = void 0, this.scene.remove(this.onTable, this.cardShade), this.scaleInk) {
			this.scene.remove(this.scaleInk), this.scaleInk.geometry.dispose();
			let e = this.scaleInk.material;
			e.uniforms.uMap.value?.dispose(), e.dispose(), this.scaleInk = void 0;
		}
		let e = this.look, t = this.roomLook, n = e.plateR;
		if (e.content !== "cabbage") return;
		let r = A(e, t), i = this.plateAt.x, a = this.plateAt.y, o = [], s = [], c = [], l = (e, t, n) => [
			i + r.u[0] * e + r.f[0] * (r.wallAt + t),
			a + r.u[1] * e + r.f[1] * (r.wallAt + t),
			n
		], u = (e, t, n) => {
			for (let r of [
				0,
				1,
				2,
				0,
				2,
				3
			]) o.push(...e[r]), s.push(...t), c.push(n);
		};
		for (let e of [...ae(r), ...te(r, n, t)]) {
			let t = (t, n, r) => l(t ? e.a1 : e.a0, n ? e.d1 : e.d0, r ? e.z1 : e.z0), n = [
				r.u[0],
				r.u[1],
				0
			], i = [
				r.f[0],
				r.f[1],
				0
			];
			u([
				t(0, 0, 0),
				t(1, 0, 0),
				t(1, 0, 1),
				t(0, 0, 1)
			], i.map((e) => -e), e.kind), e.kind !== 2 && (u([
				t(0, 0, 0),
				t(0, 1, 0),
				t(0, 1, 1),
				t(0, 0, 1)
			], n.map((e) => -e), e.kind), u([
				t(1, 0, 0),
				t(1, 1, 0),
				t(1, 1, 1),
				t(1, 0, 1)
			], n, e.kind), u([
				t(0, 0, 1),
				t(1, 0, 1),
				t(1, 1, 1),
				t(0, 1, 1)
			], [
				0,
				0,
				1
			], e.kind), u([
				t(0, 0, 0),
				t(1, 0, 0),
				t(1, 1, 0),
				t(0, 1, 0)
			], [
				0,
				0,
				-1
			], e.kind));
		}
		let d = new W();
		d.setAttribute("position", new U(o, 3)), d.setAttribute("normal", new U(s, 3)), d.setAttribute("aKind", new U(c, 1)), this.wall = new H(d, this.roomMat);
		let f = re(t), p = f.pts, m = [], h = [], g = [], _ = [];
		for (let e = 0; e <= 160; e++) {
			let r = e / 160 * 2 * Math.PI, o = Math.cos(r), s = Math.sin(r);
			p.forEach((e, r) => {
				let c = p[Math.max(0, r - 1)], l = p[Math.min(p.length - 1, r + 1)], u = l[0] - c[0], d = l[1] - c[1], _ = Math.hypot(u, d) || 1, v = -d / _, y = u / _, b = e[1] / Math.max(1e-6, t.rimLip);
				m.push(i + n * e[0] * o, a + n * e[0] * s, 2 + n * e[1]), h.push(v * o, v * s, y), g.push(r < f.top ? Math.min(1, .62 + .7 * b) : .12 + .5 * b);
			});
		}
		for (let e = 0; e < 160; e++) for (let t = 0; t < p.length - 1; t++) {
			let n = e * p.length + t, r = n + p.length;
			_.push(n, r, n + 1, n + 1, r, r + 1);
		}
		let v = new W();
		v.setAttribute("position", new U(m, 3)), v.setAttribute("normal", new U(h, 3)), v.setAttribute("aO", new U(g, 1)), v.setIndex(_), this.rim = new H(v, this.rimMat);
		let y = [], x = [], S = [], C = (e, t, o) => [
			i + n * (r.u[0] * e + r.f[0] * t),
			a + n * (r.u[1] * e + r.f[1] * t),
			n * o
		], w = (e, t, n) => {
			for (let r of [
				0,
				1,
				2,
				0,
				2,
				3
			]) y.push(...e[r]), x.push(t), S.push(n[r]);
		}, T = t.tableHalf, E = t.tableFront, D = t.tableThick, O = t.floorDrop, k = e.wallAt;
		w([
			C(-T, -E, -D),
			C(T, -E, -D),
			C(T, -E, 0),
			C(-T, -E, 0)
		], 0, [
			.34,
			.34,
			.5,
			.5
		]);
		for (let e of [-1, 1]) w([
			C(e * T, -E, -D),
			C(e * T, k, -D),
			C(e * T, k, 0),
			C(e * T, -E, 0)
		], 0, [
			.36,
			.5,
			.62,
			.46
		]);
		for (let e of [-1, 1]) {
			let t = e * (T - .55), n = e * (T - .2), r = -E + .2, i = -E + .55;
			for (let [e, a] of [
				[[t, r], [n, r]],
				[[n, r], [n, i]],
				[[n, i], [t, i]],
				[[t, i], [t, r]]
			]) w([
				C(e[0], e[1], -O),
				C(a[0], a[1], -O),
				C(a[0], a[1], -D),
				C(e[0], e[1], -D)
			], 0, [
				.14,
				.14,
				.32,
				.32
			]);
		}
		w([
			C(-250, -250, -O),
			C(250, -250, -O),
			C(250, k, -O),
			C(-250, k, -O)
		], 1, [
			1,
			1,
			1,
			1
		]);
		let j = new W();
		j.setAttribute("position", new U(y, 3)), j.setAttribute("aKind", new U(x, 1)), j.setAttribute("aLit", new U(S, 1)), this.under = new H(j, this.underMat), this.onTable.position.set(i, a, 2), this.onTable.rotation.set(0, 0, -e.wallBearing * Math.PI / 180), this.onTable.scale.setScalar(n), this.onTable.traverse((e) => {
			e.frustumCulled = !1, e !== this.onTable && !e.renderOrder && (e.renderOrder = 5);
		}), this.scene.add(this.onTable);
		let N = [], ee = [], P = [], F = (e, t) => {
			let n = [
				[0, 0],
				[1, 0],
				[1, 1],
				[0, 1]
			];
			for (let r of [
				0,
				1,
				2,
				0,
				2,
				3
			]) N.push(...e[r]), ee.push(...n[r]), P.push(t);
		};
		F([
			[
				-1,
				-1,
				0
			],
			[
				1,
				-1,
				0
			],
			[
				1,
				-1,
				1
			],
			[
				-1,
				-1,
				1
			]
		], 0), F([
			[
				1,
				1,
				0
			],
			[
				-1,
				1,
				0
			],
			[
				-1,
				1,
				1
			],
			[
				1,
				1,
				1
			]
		], 0), F([
			[
				1,
				-1,
				0
			],
			[
				1,
				1,
				0
			],
			[
				1,
				1,
				1
			],
			[
				1,
				-1,
				1
			]
		], 1), F([
			[
				-1,
				1,
				0
			],
			[
				-1,
				-1,
				0
			],
			[
				-1,
				-1,
				1
			],
			[
				-1,
				1,
				1
			]
		], 1), F([
			[
				-1,
				-1,
				1
			],
			[
				1,
				-1,
				1
			],
			[
				1,
				1,
				1
			],
			[
				-1,
				1,
				1
			]
		], 2);
		let I = new W();
		if (I.setAttribute("position", new U(N, 3)), I.setAttribute("uv", new U(ee, 2)), I.setAttribute("aFace", new U(P, 1)), this.tray = new H(I, this.trayMat), this.cardShade.frustumCulled = !1, this.cardShade.renderOrder = 5.8, this.scene.add(this.cardShade), t.scale.enabled && e.plate && typeof document < "u") {
			let n = document.createElement("canvas"), r = n.getContext("2d"), i = ce(e.plateR, this.lang), a = "500 72px Fraunces, 'Iowan Old Style', Georgia, serif";
			if (r) {
				r.font = a;
				let e = Math.ceil(r.measureText(i).width) + 24;
				n.width = e, n.height = 108, r.font = a, r.textBaseline = "middle", r.textAlign = "center", r.fillStyle = t.scale.ink, r.fillText(i, e / 2, 56.88);
				let o = new V(n);
				o.colorSpace = "", o.anisotropy = 8;
				let s = 1.5 * t.scale.size, c = b(t), l = e / 108 * s / c, u = [], d = [], f = [];
				for (let e = 0; e <= 64; e++) for (let [n, r] of [[c + .5 * s, 0], [c - .5 * s, 1]]) {
					let i = t.scale.at * Math.PI / 180 + l * (e / 64 - .5), a = C(n * Math.cos(i), n * Math.sin(i), M(t, n));
					u.push(a[0], a[1], a[2] + 4), d.push(e / 64, r);
				}
				for (let e = 0; e < 64; e++) {
					let t = 2 * e;
					f.push(t, t + 2, t + 3, t, t + 3, t + 1);
				}
				let p = new W();
				p.setAttribute("position", new U(u, 3)), p.setAttribute("uv", new U(d, 2)), p.setIndex(f), this.scaleInk = new H(p, new B({
					vertexShader: Gt,
					fragmentShader: Kt,
					uniforms: {
						uMap: { value: o },
						uAlpha: { value: 0 }
					},
					transparent: !0,
					depthTest: !1,
					depthWrite: !1,
					side: 2
				})), this.scaleInk.frustumCulled = !1, this.scaleInk.renderOrder = 1.6, this.scaleInk.visible = !1, this.scene.add(this.scaleInk);
				let m = document.fonts;
				m && !m.check(a) && !this.scaleFontAsked && (this.scaleFontAsked = !0, m.load(a).then(() => {
					this.renderer && this.buildRoom();
				}).catch(() => void 0));
			}
		}
		this.under.renderOrder = -1, this.wall.renderOrder = 1, this.rim.renderOrder = 1.5, this.tray.renderOrder = 4;
		for (let e of [
			this.under,
			this.wall,
			this.rim,
			this.tray
		]) e.frustumCulled = !1, e.visible = !1, this.scene.add(e);
		this.set(this.state);
	}
	clearLeaders() {
		this.leaderLines &&= (this.scene.remove(this.leaderLines), this.leaderLines.geometry.dispose(), this.leaderLines.material.dispose(), void 0);
		for (let e of this.leaderTags) {
			this.scene.remove(e.mesh), e.mesh.geometry.dispose();
			let t = e.mesh.material;
			t.uniforms.uMap.value?.dispose(), t.dispose();
		}
		this.leaderTags = [], this.leaderKey = "";
	}
	buildLeaders(e = !1) {
		let t = this.look, n = t.leaders, r = this.toLocal, i = t.content === "cabbage" && t.plate && n.enabled && !!r && typeof document < "u", a = this.lang === "ro" ? n.labels.ro : n.labels.en, o = i ? JSON.stringify([
			n.angles,
			n.rim,
			a,
			n.type,
			n.color,
			n.font,
			t.breaks,
			t.center,
			t.plateR,
			t.wallBearing
		]) : "";
		if (o === this.leaderKey && !e || (this.clearLeaders(), this.leaderKey = o, !i || !r)) return;
		let s = this.grid, c = _e(s, t), l = n.type * 2, u = Math.round(l * 1.5), d = `600 ${l}px ${n.font}`;
		for (let e of c) {
			let t = document.createElement("canvas"), i = t.getContext("2d"), o = a[e.k] ?? "";
			if (!i || !o) continue;
			i.font = d;
			let c = Math.ceil(i.measureText(o).width) + 8;
			t.width = c, t.height = u, i.font = d, i.textBaseline = "middle", i.textAlign = "center", i.fillStyle = n.color, i.fillText(o, c / 2, u / 2 + .04 * l);
			let f = new V(t);
			f.colorSpace = "", f.generateMipmaps = !1, f.minFilter = f.magFilter = ze;
			let p = new W();
			p.setAttribute("position", new U(/* @__PURE__ */ new Float32Array(12), 3)), p.setAttribute("uv", new U([
				0,
				0,
				1,
				0,
				1,
				1,
				0,
				1
			], 2)), p.setIndex([
				0,
				1,
				2,
				0,
				2,
				3
			]);
			let m = new H(p, new B({
				vertexShader: Gt,
				fragmentShader: Kt,
				uniforms: {
					uMap: { value: f },
					uAlpha: { value: 0 }
				},
				transparent: !0,
				depthTest: !1,
				depthWrite: !1
			}));
			m.frustumCulled = !1, m.renderOrder = 6, m.visible = !1, this.scene.add(m), this.leaderTags.push({
				mesh: m,
				w: c / 2,
				h: u / 2,
				grid: e.at,
				at: r(s.origin[0] + e.at[0] * s.cell / s.kx, s.origin[1] + e.at[1] * s.cell / s.ky),
				rim: [this.plateAt.x + e.rim[0], this.plateAt.y + e.rim[1]]
			});
		}
		let f = new W();
		f.setAttribute("position", new J(new Float32Array(this.leaderTags.length * 6), 3).setUsage(z)), this.leaderLines = new ke(f, new Ee({
			color: new R(n.color),
			transparent: !0,
			opacity: 0,
			depthTest: !1,
			depthWrite: !1
		})), this.leaderLines.frustumCulled = !1, this.leaderLines.renderOrder = 5.5, this.leaderLines.visible = !1, this.scene.add(this.leaderLines);
		let p = document.fonts;
		!e && this.leaderTags.length && p && !p.check(d) && p.load(d).then(() => {
			this.leaderKey === o && (this.buildLeaders(!0), this.set(this.state));
		}).catch(() => void 0), this.set(this.state);
	}
	clearTags() {
		for (let e of this.tags) {
			this.scene.remove(e.mesh), e.mesh.geometry.dispose();
			let t = e.mesh.material;
			t.uniforms.uMap.value?.dispose(), t.dispose();
		}
		this.tags = [], this.tagKey = "";
	}
	buildTags(t = !1) {
		let n = this.look.tray, r = [D(n.from, this.lang), n.enabled ? D(n.labels, this.lang) : []], i = JSON.stringify([
			r,
			n.type,
			n.font
		]);
		if (i === this.tagKey && !t || typeof document > "u") return;
		this.clearTags(), this.tagKey = i;
		let a = n.type * 2, o = Math.round(a * 1.5), s = Math.round(a * .8), c = Math.round(a * .45), l = `600 ${a}px ${n.font}`, u = `#${this.shared.uInk.value.getHexString()}`;
		r.forEach((t, n) => t.forEach((r, i) => {
			let d = document.createElement("canvas"), f = d.getContext("2d");
			if (!f) return;
			f.font = l;
			let p = Math.ceil(s + 2 * c + f.measureText(r).width) + 2;
			d.width = p, d.height = o, f.font = l, f.textBaseline = "middle", f.lineWidth = 2.4, f.strokeStyle = u, f.fillStyle = u, f.beginPath(), f.moveTo(6, o / 2), f.lineTo(s, o / 2), f.stroke(), f.beginPath(), f.arc(6, o / 2, 4.4, 0, 2 * Math.PI), f.fill(), f.fillStyle = e, f.fillRect(s, 3, p - s - 2, o - 6), f.strokeRect(s, 3, p - s - 2, o - 6), f.fillStyle = u, f.fillText(r, s + c, o / 2 + .04 * a);
			let m = new V(d);
			m.colorSpace = "", m.generateMipmaps = !1, m.minFilter = m.magFilter = ze;
			let h = new W();
			h.setAttribute("position", new U(/* @__PURE__ */ new Float32Array(12), 3)), h.setAttribute("uv", new U([
				0,
				0,
				1,
				0,
				1,
				1,
				0,
				1
			], 2)), h.setIndex([
				0,
				1,
				2,
				0,
				2,
				3
			]);
			let g = new H(h, new B({
				vertexShader: Gt,
				fragmentShader: Kt,
				uniforms: {
					uMap: { value: m },
					uAlpha: { value: 0 }
				},
				transparent: !0,
				depthTest: !1,
				depthWrite: !1
			}));
			g.frustumCulled = !1, g.renderOrder = 6, g.visible = !1, this.scene.add(g), this.tags.push({
				mesh: g,
				set: n,
				i,
				n: t.length,
				w: p / 2,
				h: o / 2
			});
		}));
		let d = document.fonts;
		!t && this.tags.length && d && !d.check(l) && d.load(l).then(() => {
			this.tagKey === i && (this.buildTags(!0), this.set(this.state));
		}).catch(() => void 0), this.set(this.state);
	}
	placeTray(e, t, n, r) {
		let i = this.look, a = this.room, o = w(i.tray, i.plateR, i.wallBearing, e / t), s = this.plateAt.x + o.x, c = this.plateAt.y + o.y;
		a.uTray.value.set(s, c, o.hw, o.hd), a.uTrayH.value = o.h;
		let l = this.roomLook, u = l.napkin, d = e / t > 1.2 ? u.wide : u.tall, f = u.turn * Math.PI / 180;
		if (a.uNapA.value.set(d[0], d[1], .5 * u.size[0], .5 * u.size[1]), a.uNapB.value.set(Math.cos(f), Math.sin(f), u.enabled && (!l.cloth.enabled || u.onCloth) && i.content === "cabbage" && i.plate ? 1 : 0, +!!u.cutlery), this.menu) {
			let n = L(l, e / t);
			this.menu.root.position.set(n.at[0], n.at[1], .004), this.menu.root.rotation.set(0, 0, n.turn * Math.PI / 180);
		}
		if (this.cardShade.visible = !!this.menu && this.menu.root.visible && this.onTable.visible && a.uGobo.value > .5, this.cardShade.visible) {
			let n = L(l, e / t), r = i.wallBearing * Math.PI / 180, a = this.cardShade.geometry.getAttribute("position");
			v(n.at, n.w, n.h, n.turn).forEach(([e, t], n) => a.setXYZ(n, this.plateAt.x + i.plateR * (e * Math.cos(r) + t * Math.sin(r)), this.plateAt.y + i.plateR * (-e * Math.sin(r) + t * Math.cos(r)), 2 + .004 * i.plateR + 5)), a.needsUpdate = !0;
		}
		let p = [
			Math.cos(n),
			-Math.sin(n),
			0
		], m = [
			Math.sin(n) * Math.cos(r),
			Math.cos(n) * Math.cos(r),
			Math.sin(r)
		], h = (n, r, i) => {
			let a = this.v3.set(n, r, i).applyMatrix4(this.camera.projectionMatrix);
			return [.5 * a.x * e, .5 * a.y * t];
		}, g = h(this.plateAt.x, this.plateAt.y, 0), _ = h(this.plateAt.x + 1e3 * p[0], this.plateAt.y + 1e3 * p[1], 0), y = h(this.plateAt.x + 1e3 * m[0], this.plateAt.y + 1e3 * m[1], 1e3 * m[2]), b = 1e3 / Math.max(1e-6, Math.hypot(_[0] - g[0], _[1] - g[1])), x = 1e3 / Math.max(1e-6, Math.hypot(y[0] - g[0], y[1] - g[1])), S = Math.min(e, t) / 1080;
		this.trayMat.uniforms.uLineM.value = 1.3 * S * b, this.mpp = b;
		let C = i.content === "cabbage" ? T(i.grainSize, i.grainPx, b, S) : i.grainSize;
		Math.abs(C - this.grainR) > .02 * Math.max(1, this.grainR) && (this.grainR = C, this.placeGrains());
		for (let t of this.leaderTags) {
			if (!t.mesh.visible) continue;
			let n = Math.min(1, Math.max(.62, i.plateR / b / 420)), r = 2 + i.plateR * l.rimLip * .8, a = t.mesh.geometry.getAttribute("position"), o = .5 * t.w * S * n * b, s = .5 * t.h * S * n * x, c = h(t.rim[0], t.rim[1], r), u = .5 * t.w * S * n + 12, d = (Math.min(.5 * e - u, Math.max(-.5 * e + u, c[0])) - c[0]) * b;
			[
				[-o, -s],
				[o, -s],
				[o, s],
				[-o, s]
			].forEach(([e, n], i) => a.setXYZ(i, t.rim[0] + p[0] * (e + d) + m[0] * n, t.rim[1] + p[1] * (e + d) + m[1] * n, r + m[2] * n)), a.needsUpdate = !0;
		}
		let E = a.uTrayUp.value;
		for (let e of this.tags) {
			if (!e.mesh.visible) continue;
			let t = 3 + (1 - (e.i + .5) / e.n) * o.h * E, n = s + o.u[0] * o.hw - o.f[0] * o.hd, r = c + o.u[1] * o.hw - o.f[1] * o.hd, i = e.mesh.geometry.getAttribute("position"), a = e.w * S * b, l = .5 * e.h * S * x;
			[
				[0, -l],
				[a, -l],
				[a, l],
				[0, l]
			].forEach(([e, a], o) => i.setXYZ(o, n + p[0] * e + m[0] * a, r + p[1] * e + m[1] * a, t + m[2] * a)), i.needsUpdate = !0;
		}
	}
	placeGrains() {
		let e = this.grains;
		if (!e) return;
		let t = this.state, n = this.look, r = this.grainR || n.grainSize, i = Math.max(120, n.height * .9), a = n.board ? n.plinth : 0, o = +!!n.board, s = n.content === "cabbage" ? t.leaves ?? [] : null;
		e.visible = n.grains && t.grains > 0, e.visible && (this.spots.forEach((c, l) => {
			let u = this.disc.value.z <= 0 || Math.hypot(c.x - this.disc.value.x, c.y - this.disc.value.y) <= this.disc.value.z - r, d = k(t.grains, c.turn), f = u ? r * Math.min(1, d * 3) : 0, p = s ? N(c.spot, s, n.height, t.form ?? 1) : o * (c.ground + c.z * t.rise);
			this.m4.makeScale(f, f, f).setPosition(c.x, c.y, a + p + r * .8 + (1 - d) * (1 - d) * i), e.setMatrixAt(l, this.m4);
		}), e.instanceMatrix.needsUpdate = !0);
	}
	render(e, t) {
		let n = this.renderer, r = this.map;
		if (!n || !r || !this.mesh || t.defaultProjectionData.projectionTransition > .01) return;
		let i = r.getCanvas(), a = i.width, o = i.height;
		if (!a || !o) return;
		let s = r.getBearing() * Math.PI / 180, c = r.getPitch() * Math.PI / 180;
		this.light.uView.value.set(-Math.sin(s) * Math.sin(c), -Math.cos(s) * Math.sin(c), Math.cos(c)).normalize(), this.uniforms.uLinePx.value = this.look.line * Math.min(a, o) / 1080, Je(this.camera, t, this.origin);
		let l = g(this.camera.projectionMatrix.elements);
		l && this.room.uCam.value.set(l[0], l[1], l[2]), this.placeTray(a, o, s, c), this.sp?.setViewport(a, o, this.mpp), this.tb?.setViewport(a, o, this.mpp), this.fl?.face(r.getBearing()), n.resetState(), n.render(this.scene, this.camera);
	}
};
export { Zt as TasteReliefLayer };
