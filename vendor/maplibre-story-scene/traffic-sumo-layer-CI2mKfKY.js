import { t as e } from "./data-12-ixFeH.js";
import { Ct as t, St as n } from "./fx-C6A3OkC5.js";
import { a as r, c as i, i as a, l as o, m as s, u as c } from "./traffic-source-BYH-dT3I.js";
import { f as l } from "./cyber-city-CdamSIDP.js";
import { i as u, r as d, t as f } from "./realism-max-CeuKk6b7.js";
import { o as p } from "./street-surface-_iAoRsM2.js";
import { t as m } from "./motion-jNm3kfKg.js";
import { n as h, t as g } from "./anim-clock-CcNz7O9S.js";
import { m as _ } from "./streets-8PL3bRzj.js";
import { i as v } from "./quality-D_gPlJE4.js";
import { n as y } from "./traffic-tracks-CR4h6DMP.js";
import { a as b, i as x, n as S, o as C, s as w, t as T } from "./traffic-ribbons-D6bCs8Ts.js";
import { n as E } from "./tiles-CBZffu1U.js";
import { i as ee } from "./car-yield-5uILSVth.js";
import { An as te, B as ne, D, Dn as re, En as ie, H as O, Ht as k, On as A, P as j, Qn as M, S as ae, Sn as oe, Vt as N, Yt as se, Z as ce, b as P, ct as le, dt as F, f as ue, it as de, kn as fe, kt as I, nr as L, or as pe, rr as R, rt as me, tr as he, un as z, x as B, y as V, yn as ge, zt as H } from "./three.module-DNVJTf8V.js";
import { i as _e, r as ve, t as ye } from "./layer-camera-C9k3Ox_L.js";
import { n as be, r as xe, t as Se } from "./renderers-BXDaajMb.js";
import { bloomSources as U } from "./bloom-layer-BTHdg-kc.js";
import { t as Ce } from "./gpu-timer-Dr3LW5TU.js";
import { o as we } from "./street-sim-D2tRMSOY.js";
import { SHADOW_FRAG as Te, SHADOW_VERT as Ee, carColourOf as De, carGeometry as Oe, carMaterials as ke } from "./cars-layer-Buy1REvc.js";
import { a as Ae, n as je, o as Me, r as Ne } from "./traffic-load-field-CoqSpJPG.js";
import { t as Pe } from "./realism-max-glsl-CUm4iVSE.js";
import { i as W, n as Fe, r as Ie, t as Le } from "./wet-reflection-DTZMc7oA.js";
var Re = [
	"Florești",
	"Mănăștur",
	"Grigorescu",
	"Centru"
], ze = "#2b5f93", Be = "#e9e4d8";
function Ve(e, t, n) {
	let r = [];
	for (let i = 0; i < e.length - 1; i++) {
		let [a, o] = e[i], [s, c] = e[i + 1], l = Math.hypot(s - a, c - o) || 1, u = -(c - o) / l * t / 2, d = (s - a) / l * t / 2;
		r.push(a + u, o + d, n, a - u, o - d, n, s + u, c + d, n, s + u, c + d, n, a - u, o - d, n, s - u, c - d, n);
	}
	let i = new P();
	return i.setAttribute("position", new ce(r, 3)), i;
}
function He(e, t) {
	let n = document.createElement("canvas"), r = n.getContext("2d");
	r.font = "600 64px Inter, system-ui, sans-serif";
	let i = Math.ceil(r.measureText(e).width) + 24;
	n.width = i, n.height = 88, r.font = "600 64px Inter, system-ui, sans-serif", r.textBaseline = "middle", r.textAlign = "center", r.lineWidth = 10, r.strokeStyle = "rgba(8,10,16,0.9)", r.strokeText(e, i / 2, n.height / 2), r.fillStyle = Be, r.fillText(e, i / 2, n.height / 2);
	let a = new ae(n);
	return a.colorSpace = ie, new N(new z(t * i / n.height, t), new k({
		map: a,
		transparent: !0,
		depthTest: !1,
		depthWrite: !1,
		toneMapped: !1
	}));
}
function Ue(e, t) {
	let n = new fe();
	n.moveTo(0, e / 2), n.lineTo(e * .32, -e / 2), n.lineTo(0, -e * .28), n.lineTo(-e * .32, -e / 2), n.closePath();
	let r = new N(new te(n), new k({
		color: Be,
		transparent: !0,
		opacity: .92,
		depthTest: !1,
		depthWrite: !1,
		toneMapped: !1
	}));
	return r.rotation.z = -t * Math.PI / 180, r;
}
function We(e, t, n, r, i, a) {
	let o = new me(), s = _(e);
	if (s) {
		let n = new k({
			color: ze,
			transparent: !0,
			opacity: .9,
			depthTest: !1,
			depthWrite: !1,
			toneMapped: !1
		});
		for (let e of a ?? []) o.add(new N(Ve(e.map(([e, n]) => t(e, n)), 4 * i, 0), n));
		if (!a?.length) {
			let r = /* @__PURE__ */ new Set();
			for (let a of e.querySourceFeatures(s, { sourceLayer: "waterway" })) if (a.properties?.class === "river") for (let e of E(a.geometry)) {
				let a = `${e[0][0].toFixed(5)},${e[0][1].toFixed(5)},${e.length}`;
				r.has(a) || (r.add(a), o.add(new N(Ve(e.map(([e, n]) => t(e, n)), 4 * i, 0), n)));
			}
		}
		let r = /* @__PURE__ */ new Set();
		for (let n of e.querySourceFeatures(s, { sourceLayer: "place" })) {
			let e = String(n.properties?.name ?? n.properties?.["name:latin"] ?? "");
			if (!Re.includes(e) || r.has(e) || n.geometry.type !== "Point") continue;
			r.add(e);
			let [a, s] = t(...n.geometry.coordinates), c = He(e, 20 * i);
			c.position.set(a, s, 1), o.add(c);
		}
	}
	for (let e of n) {
		let [n, a] = t(e[0], e[1]), s = Ue(52 * i, r);
		s.position.set(n, a, 2), o.add(s);
	}
	return o;
}
var Ge = null;
function Ke(e) {
	return Ge ??= fetch(e).then((e) => e.ok ? e.json() : null).then((e) => e ? e.ways.map((e) => e.coords) : null).catch(() => null), Ge;
}
function qe(e) {
	let t = e + 2654435769 | 0;
	return t = Math.imul(t ^ t >>> 16, 2246822507), t = Math.imul(t ^ t >>> 13, 3266489909), t ^= t >>> 16, (t >>> 0) / 4294967296;
}
function Je(e) {
	let t = e.tracks.length, n = new Float32Array(t), r = new Float64Array(t), i = new Float64Array(t), a = Infinity, o = -Infinity, s = [];
	for (let c = 0; c < t; c++) {
		let t = e.tracks[c].t;
		n[c] = qe(c), r[c] = t.length > 1 ? t[0] : Infinity, i[c] = t.length > 1 ? t[t.length - 1] : -Infinity, t.length > 1 && (a = Math.min(a, r[c]), o = Math.max(o, i[c]), s.push([r[c], 1], [i[c], -1]));
	}
	s.sort((e, t) => e[0] - t[0] || t[1] - e[1]);
	let c = 0, l = 0;
	for (let [, e] of s) c += e, c > l && (l = c);
	return {
		set: e,
		rank: n,
		order: Int32Array.from(Array.from({ length: t }, (e, t) => t).sort((e, t) => n[e] - n[t] || e - t)),
		t0: r,
		t1: i,
		window: {
			t0: Number.isFinite(a) ? a : 0,
			t1: Number.isFinite(o) ? o : 0
		},
		peak: l
	};
}
var G = .0081;
function Ye(e, t, n, r, i = 1, a = Infinity, o = 0) {
	let s = Math.min(a, Math.floor(n.length / 3), r.length), { order: c, rank: l, t0: u, t1: d } = e, f = e.set.tracks, p = 0;
	for (let e = 0; e < c.length && p < s; e++) {
		let a = c[e];
		if (l[a] >= i) break;
		if (t < u[a] || t > d[a]) continue;
		let { t: s, x: m, y: h } = f[a], g = s.length, _ = 0, v = g - 1;
		for (; _ < v;) {
			let e = _ + v + 1 >> 1;
			s[e] <= t ? _ = e : v = e - 1;
		}
		let y = Math.min(_, g - 2), b = (t - s[y]) / Math.max(s[y + 1] - s[y], 1e-9), x = m[y + 1] - m[y], S = h[y + 1] - h[y], C = m[y] + b * x, w = h[y] + b * S;
		if (x * x + S * S < G) {
			let e = y - 1;
			for (; e >= 0 && (m[e + 1] - m[e]) ** 2 + (h[e + 1] - h[e]) ** 2 < G;) e--;
			if (e < 0) for (e = y + 1; e < g - 1 && (m[e + 1] - m[e]) ** 2 + (h[e + 1] - h[e]) ** 2 < G;) e++;
			e >= 0 && e < g - 1 && (x = m[e + 1] - m[e], S = h[e + 1] - h[e]);
		}
		let T = Math.atan2(S, x), E = p * 3;
		n[E] = C - Math.cos(T) * o, n[E + 1] = w - Math.sin(T) * o, n[E + 2] = T, r[p++] = a;
	}
	return p;
}
function Xe(e, t, n) {
	return e.peak > 0 ? Math.min(t, n / e.peak) : t;
}
function Ze(e, t) {
	let n = 111320, r = n * Math.cos(e.lat0 * Math.PI / 180), i = 6371008.8, a = Math.PI / 180, o = Math.cos(t.lat * a), s = (e) => Math.log(Math.tan(Math.PI / 4 + e * a / 2)), c = s(t.lat);
	return (l, u, d) => {
		let f = e.lon0 + l / r, p = e.lat0 + u / n;
		d[0] = (f - t.lng) * a * i * o, d[1] = (s(p) - c) * i * o;
	};
}
var Qe = 4.4, K = 111320;
function $e(e, t, n, r) {
	let { t: i, x: a, y: o } = e, s = i.length;
	if (t <= i[0]) {
		n[r] = a[0], n[r + 1] = o[0];
		return;
	}
	if (t >= i[s - 1]) {
		n[r] = a[s - 1], n[r + 1] = o[s - 1];
		return;
	}
	let c = 0, l = s - 1;
	for (; c < l;) {
		let e = c + l + 1 >> 1;
		i[e] <= t ? c = e : l = e - 1;
	}
	let u = Math.min(c, s - 2), d = (t - i[u]) / Math.max(i[u + 1] - i[u], 1e-9);
	n[r] = a[u] + d * (a[u + 1] - a[u]), n[r + 1] = o[u] + d * (o[u + 1] - o[u]);
}
function et(e, t, n, r, i, a = 0, o = Qe) {
	let s = Math.max(0, n) / 8, c = 0;
	for (let n = 0; n < 9; n++) $e(e, t - n * s, i, a + n * 2), n && (c += Math.hypot(i[a + n * 2] - i[a + n * 2 - 2], i[a + n * 2 + 1] - i[a + n * 2 - 1]));
	if (c >= o) return c;
	let l = i[a], u = i[a + 1], d = Math.cos(r), f = Math.sin(r);
	for (let e = 1; e < 9; e++) {
		let t = o * e / 8;
		i[a + e * 2] = l - d * t, i[a + e * 2 + 1] = u - f * t;
	}
	return o;
}
function tt(e, t, n, r, i) {
	let a = 1, o = 0;
	for (let s = 0; s < 9; s++) {
		let c = t + Math.max(0, s - 1) * 3, l = t + Math.min(8, s + 1) * 3, u = e[c] - e[l], d = e[c + 1] - e[l + 1], f = Math.hypot(u, d);
		f > 1e-4 ? (u /= f, d /= f, a = u, o = d) : (u = a, d = o);
		let p = t + s * 3;
		for (let t = 0; t < 2; t++) {
			let a = (i + s * 2 + t) * 3, o = (i + s * 2 + t) * 2;
			n[a] = e[p], n[a + 1] = e[p + 1], n[a + 2] = e[p + 2], r[o] = -d, r[o + 1] = u;
		}
	}
}
function nt(e) {
	let t = new Float32Array(e * 18), n = new Float32Array(e * 18), r = new Uint32Array(e * 8 * 6);
	for (let i = 0; i < e; i++) {
		for (let e = 0; e < 9; e++) for (let r = 0; r < 2; r++) {
			let a = i * 18 + e * 2 + r;
			t[a] = r ? 1 : -1, n[a] = e / 8;
		}
		for (let e = 0; e < 8; e++) {
			let t = i * 18 + e * 2, n = (i * 8 + e) * 6;
			r[n] = t, r[n + 1] = t + 1, r[n + 2] = t + 2, r[n + 3] = t + 2, r[n + 4] = t + 1, r[n + 5] = t + 3;
		}
	}
	return {
		across: t,
		along: n,
		index: r
	};
}
var rt = (e, t) => (e + 32768) * 65536 + (t + 32768);
function it(e, t, n = 40) {
	let r = K * Math.cos(t.lat0 * Math.PI / 180), i = [], a = /* @__PURE__ */ new Map();
	return e.edges.forEach((e, o) => {
		for (let s = 0; s < e.coords.length - 1; s++) {
			let c = (e.coords[s][0] - t.lon0) * r, l = (e.coords[s][1] - t.lat0) * K, u = (e.coords[s + 1][0] - t.lon0) * r, d = (e.coords[s + 1][1] - t.lat0) * K;
			if (Math.hypot(u - c, d - l) < .001) continue;
			let f = i.length / 5;
			i.push(o, c, l, u, d);
			for (let e = Math.floor(Math.min(c, u) / n) - 1; e <= Math.floor(Math.max(c, u) / n) + 1; e++) for (let t = Math.floor(Math.min(l, d) / n) - 1; t <= Math.floor(Math.max(l, d) / n) + 1; t++) {
				let n = rt(e, t), r = a.get(n);
				r ? r.push(f) : a.set(n, [f]);
			}
		}
	}), {
		cell: n,
		cells: a,
		segs: Float32Array.from(i)
	};
}
function at(e, t, n, r, i, a = 12) {
	let o = e.cells.get(rt(Math.floor(t / e.cell), Math.floor(n / e.cell)));
	if (!o) return -1;
	let s = -1, c = a;
	for (let a of o) {
		let o = a * 5, l = e.segs[o + 1], u = e.segs[o + 2], d = e.segs[o + 3] - l, f = e.segs[o + 4] - u;
		if (r * d + i * f <= 0) continue;
		let p = Math.min(1, Math.max(0, ((t - l) * d + (n - u) * f) / (d * d + f * f))), m = Math.hypot(t - (l + p * d), n - (u + p * f));
		m < c && (c = m, s = e.segs[o]);
	}
	return s;
}
function ot(e, t, n, r) {
	let i = Math.cos(r), a = Math.sin(r);
	for (let r = 0; r < 9; r++) {
		let o = t[n + r * 2], s = t[n + r * 2 + 1];
		if (r) {
			let e = t[n + r * 2 - 2] - o, c = t[n + r * 2 - 1] - s;
			e * e + c * c > .01 && (i = e, a = c);
		}
		let c = at(e, o, s, i, a);
		if (c >= 0) return c;
	}
	return -1;
}
var st = /* @__PURE__ */ new WeakMap();
function ct(e, t, n) {
	let r = st.get(e);
	r || (r = /* @__PURE__ */ new Map(), st.set(e, r));
	let i = `${t.id}:${t.at[0]},${t.at[1]}:${n}`, a = r.get(i);
	if (a) return a;
	let o = (t.at[0] - e.lon0) * K * Math.cos(e.lat0 * Math.PI / 180), s = (t.at[1] - e.lat0) * K, c = n * n, l = new Uint8Array(e.tracks.length);
	return e.tracks.forEach((e, t) => {
		for (let n = 0; n < e.t.length; n++) if ((e.x[n] - o) ** 2 + (e.y[n] - s) ** 2 < c) {
			l[t] = 1;
			break;
		}
	}), r.set(i, l), l;
}
var q = {
	color: 16775404,
	distance: 36,
	angle: .14,
	penumbra: .85,
	pitch: .145,
	toeOut: .005,
	noseOffset: .08,
	height: .65,
	half: .6
}, lt = (e) => Math.max(0, Math.min(1.28, (e - .6) * 1.45)), ut = (e) => .24 + 1.31 * Math.min(1, Math.max(0, e)), dt = (e, t) => e + Math.max(0, 5 - t) * 3.2;
function ft(e, t, n, r, i, a, o, s = a.length) {
	let c = Math.min(s, a.length, o.length), l = 0;
	for (let s = 0; s < t && c > 0; s++) {
		let t = e[s * n] - r.x, u = e[s * n + 1] - r.y, d = dt(Math.hypot(t, u), t * i.x + u * i.y);
		if (l === c && d >= o[l - 1]) continue;
		let f = l < c ? l++ : l - 1;
		for (; f > 0 && o[f - 1] > d;) o[f] = o[f - 1], a[f] = a[f - 1], f--;
		o[f] = d, a[f] = s;
	}
	return l;
}
var pt = .55, J = {
	look: 1.2,
	from: .4,
	full: 1.2,
	still: .3
};
function mt(e, t, n, r) {
	let i = e.length;
	if (i < 2 || r < e[0] || r > e[i - 1]) return -1;
	let a = 0, o = i - 1;
	for (; a < o;) {
		let t = a + o + 1 >> 1;
		e[t] <= r ? a = t : o = t - 1;
	}
	let s = Math.min(a, i - 2);
	return Math.hypot(t[s + 1] - t[s], n[s + 1] - n[s]) / Math.max(e[s + 1] - e[s], 1e-9);
}
function ht(e, t, n, r) {
	let i = mt(e, t, n, r);
	if (i < 0) return 0;
	let a = mt(e, t, n, r + J.look), o = a < 0 ? i : a;
	return i < J.still ? +(o < J.still) : Math.min(1, Math.max(0, (i - o - J.from) / J.full));
}
var Y = (e) => e.toFixed(4), gt = "\nattribute float aBrake;\nuniform vec3 uEye;\nuniform vec2 uRmOrigin;\nvarying vec2 vCar;\nvarying vec3 vEye;\nvarying float vBrake;\nvarying vec2 vGround;\nvoid main() {\n  vec2 p = vec2(4.0, 0.0) + position.xy * vec2(76.0, 64.0);\n  vCar = p; vBrake = aBrake;\n  // The ground's own metres (core/realism-max.ts groundOrigin): where the asphalt's pools are.\n  vGround = (instanceMatrix * vec4(p, 0.0, 1.0)).xy + uRmOrigin;\n  // The camera in the car's frame: the instance is a turn about z and a place.\n  vec3 e = uEye - instanceMatrix[3].xyz;\n  vEye = vec3(dot(e.xy, instanceMatrix[0].xy), dot(e.xy, instanceMatrix[1].xy), e.z);\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 0.05, 1.0);\n}", _t = `
${Pe}
uniform vec3 uHead;
uniform vec3 uTail;
uniform float uOn;
uniform float uWet;
uniform float uWetLen;
uniform float uMirror;
uniform float uRmWet;
varying vec2 vGround;
varying vec2 vCar;
varying vec3 vEye;
varying float vBrake;
// One low beam on a flat road, from a lamp at 'side' of the nose.
float beam(vec2 p, float side) {
  vec3 lamp = vec3(${Y(2.2 + q.noseOffset)}, side * ${Y(q.half)}, ${Y(q.height)});
  vec3 v = vec3(p, 0.0) - lamp;
  float r = length(v);
  vec3 axis = normalize(vec3(${Y(Math.cos(q.pitch))}, side * ${Y(q.toeOut)}, ${Y(-Math.sin(q.pitch))}));
  float cone = smoothstep(${Y(Math.cos(q.angle))}, ${Y(Math.cos(q.angle * (1 - q.penumbra)))}, dot(v / r, axis));
  float cut = clamp(1.0 - pow(r / ${Y(q.distance)}, 4.0), 0.0, 1.0);
  float lit = cone * cut * cut * (${Y(q.height)} / r) / max(r * r, 0.01);
  // The frame is not tone mapped: the inverse-square pool is compressed (a square root) so its far end still reads.
  return sqrt(lit * 100.0);
}
// The streak of a pair of lamps (their foot at 'foot', 'h' m up) on the wet road: along the line from the lamps to
// the viewer, from the mirror point on towards the viewer, wider as it runs.
float streak(vec2 p, vec2 foot, float h) {
  vec2 toEye = vEye.xy - foot;
  float D = max(length(toEye), 0.001);
  vec2 d = toEye / D, q = p - foot;
  float along = dot(q, d), across = q.x * d.y - q.y * d.x;
  float mirror = D * h / (h + max(vEye.z, 0.3));
  float run = smoothstep(mirror * 0.35 - 0.4, mirror, along) * exp(-max(0.0, along - mirror) / (0.4 * uWetLen)) * step(along, D);
  float w = 0.75 + 0.03 * max(0.0, along);
  return run * exp(-(across * across) / (w * w));
}
void main() {
  vec3 c = uHead * (beam(vCar, 1.0) + beam(vCar, -1.0)) * 0.55;
  // The tail lights' glow on the road behind; fuller and wider while braking.
  vec2 b = vCar - vec2(-3.4, 0.0);
  c += uTail * exp(-dot(b, b) / (2.2 + 2.6 * vBrake)) * (0.10 + 0.42 * vBrake);
  if (uWet > 0.0) {
    // How grazing the view of this point is (core/wet-streets.ts wetStrength): a quarter from above, all of it low.
    float g = 1.0 - clamp(vEye.z / max(length(vec3(vCar, 0.0) - vEye), 0.001), 0.0, 1.0);
    // After createGround.js: the reflection times the wetness, 1 - roughness; the roughness is the asphalt's own here
    // (dry 0.9, a film 0.68, a damp stain 0.4, a pool 0.1), scaled by his 0.55 where it is wet at all.
    vec3 wm = rmWetMasks(rmPuddleField(vGround), uRmWet, 0.0);
    float rough = rmWetRough(0.9, wm) * mix(1.0, ${Y(pt)}, max(wm.y, max(wm.x, wm.z)));
    float k = uWet * uMirror * (1.0 - rough) * 1.6 * (0.25 + 0.75 * g * g);
    vec2 toEye = normalize(vEye.xy + vec2(1e-4, 0.0));
    // The headlights are seen from ahead of the car, the tail lights from behind it.
    c += uHead * streak(vCar, vec2(2.2, 0.0), ${Y(q.height)}) * smoothstep(0.0, 0.5, toEye.x) * k * 0.7;
    c += uTail * streak(vCar, vec2(-2.2, 0.0), 0.8) * smoothstep(0.0, 0.5, -toEye.x) * k * (0.30 + 0.70 * vBrake);
  }
  c *= uOn;
  if (max(c.r, max(c.g, c.b)) < 0.004) discard;
  gl_FragColor = vec4(c, 0.0);
}`, vt = "\nattribute float aBrake;\nvarying vec2 vFace;\nvarying float vRear;\nvarying float vBrake;\nvoid main() {\n  vFace = position.yz; vRear = step(position.x, 0.0); vBrake = aBrake;\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);\n}", yt = "\nuniform vec3 uHead;\nuniform vec3 uTail;\nuniform float uOn;\nvarying vec2 vFace;\nvarying float vRear;\nvarying float vBrake;\nfloat spot(vec2 p, vec2 c, vec2 r) { vec2 d = (p - c) / r; return exp(-dot(d, d)); }\nvoid main() {\n  float pair = spot(vFace, vec2(0.62, 0.72), vec2(0.17, 0.10)) + spot(vFace, vec2(-0.62, 0.72), vec2(0.17, 0.10));\n  float halo = spot(vFace, vec2(0.62, 0.72), vec2(0.42, 0.30)) + spot(vFace, vec2(-0.62, 0.72), vec2(0.42, 0.30));\n  float third = spot(vFace, vec2(0.0, 1.12), vec2(0.22, 0.035));\n  vec3 rear = uTail * (pair * (0.45 + 0.85 * vBrake) + halo * 0.35 * vBrake + third * vBrake);\n  vec3 front = uHead * (pair + halo * 0.22);\n  vec3 c = mix(front, rear, vRear) * uOn;\n  if (max(c.r, max(c.g, c.b)) < 0.004) discard;\n  gl_FragColor = vec4(c, 0.0);\n}";
function bt() {
	let e = (e) => [
		e,
		-1.3,
		.3,
		e,
		1.3,
		.3,
		e,
		1.3,
		1.35,
		e,
		-1.3,
		1.35
	];
	return {
		positions: Float32Array.from([...e(2.24), ...e(-2.24)]),
		index: Uint16Array.from([
			0,
			1,
			2,
			0,
			2,
			3,
			4,
			5,
			6,
			4,
			6,
			7
		])
	};
}
function xt(e, t) {
	return e > 0 && e < 1 ? {
		r: t * (.2 + .8 * (1 - (1 - e) ** 3)),
		half: Math.max(0, .9 * (1 - e) ** .6 * Math.min(1, e / .12))
	} : null;
}
var St = "\nuniform float uOuter;\nvarying vec2 vAt;\nvoid main() {\n  vAt = position.xy * 2.0 * uOuter;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * 2.0 * uOuter, position.z, 1.0);\n}", Ct = "\nuniform vec3 uColor;\nuniform float uR;\nuniform float uHalf;\nvarying vec2 vAt;\nvoid main() {\n  if (abs(length(vAt) - uR) > uHalf) discard;\n  gl_FragColor = vec4(uColor, 1.0);\n}", wt = [
	"#2ee6ff",
	"#7a6cff",
	"#ff4fd8",
	"#ff3b1f"
], Tt = 2.2, Et = 2.6, X = 20, Z = "\nuniform vec4 uBoot;      // centre x, y, radius, width (m)\nuniform float uBootOn;   // 1 = the ring is masking (before it has landed)\nuniform float uBootRing; // 1 = the ring is on its way\nvec2 bootAt(vec2 p) {\n  float d = distance(p, uBoot.xy), w = max(1.0, uBoot.w);\n  float inside = (1.0 - smoothstep(uBoot.z - w * 0.5, uBoot.z + w * 0.5, d)) * step(0.5, uBoot.z);\n  float off = (d - uBoot.z) / w;\n  return vec2(mix(1.0, inside, uBootOn), uBootRing * exp(-off * off));\n}", Q = .8, Dt = `
attribute vec2 aNormal;
attribute float aAcross;
attribute float aAlong;
attribute float aLanes;
attribute float aSeed;
attribute vec4 aLook;
uniform float uMpp;
uniform float uRibbonPx;
uniform float uShare;
uniform float uFloor;
uniform float uGapPx;
varying float vAcross;
varying float vU;
varying float vLanes;
varying float vSeed;
varying float vWide;
varying vec4 vLook;
varying vec2 vWorld;
void main() {
  vWorld = position.xy;
  float road = aLanes * ${3 .toFixed(1)};
  float least = uRibbonPx * uMpp * (uFloor + (1.0 - uFloor) * aLook.x);
  // At the road's own width the ribbon keeps uShare of it, along the middle of its side.
  float kept = max(road * uShare, least);
  float w = max(road, least);
  float side = (w - min(w, kept)) * 0.5;
  w = min(w, kept);
  vAcross = aAcross; vU = aAlong; vLanes = aLanes; vSeed = aSeed; vLook = aLook;
  vWide = clamp(least / road - 1.0, 0.0, 1.0);          // 0 = the road at its own width, 1 = widened for the screen
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy + aNormal * (side + uGapPx * uMpp * 0.5 + aAcross * w), position.z, 1.0);
}`, Ot = `
uniform vec3 uColor;
uniform float uGain;
uniform float uLights;
uniform float uByLoad;
uniform vec3 uSteps;
uniform vec3 uLoad0;
uniform vec3 uLoad1;
uniform vec3 uLoad2;
uniform vec3 uLoad3;
varying float vAcross;
varying float vU;
varying float vLanes;
varying float vSeed;
varying float vWide;
varying vec4 vLook;
varying vec2 vWorld;
${Z}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  float gain = vLook.x, fill = vLook.y, phase = vLook.z;
  // The band: soft at both sides, its strength the flow.
  float band = smoothstep(0.0, 0.18, vAcross) * smoothstep(1.0, 0.72, vAcross);
  float wide = band * gain;
  // The lights: per lane, one cell per car, moving with the phase (towards +u, the driving direction).
  float lanes = max(1.0, vLanes);
  float la = vAcross * lanes;
  float lane = min(floor(la), lanes - 1.0);
  float inLane = (la - lane) * ${3 .toFixed(1)};
  float laneSeed = fract(vSeed + lane * 0.37);
  float s = vU - phase + laneSeed * 1000.0;
  float k = floor(s / ${T.toFixed(1)});
  float xm = s - k * ${T.toFixed(1)};
  float lit = step(hash(vec2(k, laneSeed * 37.0)), fill) * step(0.0005, fill);
  float glow = smoothstep(-0.5, 0.6, xm) * smoothstep(5.6, 2.2, xm) * smoothstep(0.4, 0.9, inLane) * smoothstep(2.6, 2.1, inLane);
  float lights = uLights * (1.0 - vWide) * lit * glow;
  // Near, a faint band stays under the lights so the edge keeps its flow; widened, only the band.
  vec2 boot = bootAt(vWorld);
  float a = uGain * max(wide * mix(0.22, 1.0, max(vWide, 1.0 - uLights)), lights) * boot.x * (1.0 + ${Q.toFixed(1)} * boot.y);
  if (a < 0.004) discard;
  // The colour by the load (the corridor's steps), or the one colour.
  float ld = vLook.w;
  vec3 col = ld >= uSteps.z ? uLoad3 : ld >= uSteps.y ? uLoad2 : ld >= uSteps.x ? uLoad1 : uLoad0;
  gl_FragColor = vec4(mix(uColor, col, uByLoad) * a, 0.0);
}`, kt = "\nuniform float uMpp;\nuniform float uDotPx;\nvarying vec2 vCar;\nvarying vec2 vQuad;\nvarying float vFar;\nvarying vec2 vWorld;\nvoid main() {\n  vWorld = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xy;\n  float least = uDotPx * uMpp;\n  vFar = smoothstep(1.0, 2.0, least / 2.0);\n  vec2 nearP = vec2(3.0, 0.0) + position.xy * vec2(12.4, 4.4);\n  vec2 farP = position.xy * (2.0 * max(least, 1.0));\n  vCar = nearP; vQuad = position.xy;\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(mix(nearP, farP, vFar), 0.5, 1.0);\n}", At = `
uniform float uOn;
uniform vec3 uHead;
uniform vec3 uTail;
varying vec2 vCar;
varying vec2 vQuad;
varying float vFar;
varying vec2 vWorld;
${Z}
float spot(vec2 p, vec2 c, float r) { vec2 d = p - c; return exp(-dot(d, d) / (r * r)); }
void main() {
  // Near: metres in the car's frame, the nose at +2.2.
  float head = spot(vCar, vec2(2.15, 0.6), 0.28) + spot(vCar, vec2(2.15, -0.6), 0.28);
  float ahead = max(0.0, vCar.x - 2.2);
  float pool = step(2.2, vCar.x) * exp(-ahead / 3.2) * exp(-(vCar.y * vCar.y) / (0.9 + 0.12 * ahead * ahead)) * 0.42;
  float tail = spot(vCar, vec2(-2.15, 0.62), 0.2) + spot(vCar, vec2(-2.15, -0.62), 0.2);
  vec3 closeUp = uHead * (head + pool) + uTail * tail * 0.9;
  // Far: one round point.
  float r = length(vQuad) * 2.0;
  vec3 away = uHead * (1.0 - smoothstep(0.25, 1.0, r));
  vec3 c = mix(closeUp, away, vFar) * uOn * bootAt(vWorld).x;
  if (max(c.r, max(c.g, c.b)) < 0.004) discard;
  gl_FragColor = vec4(c, 0.0);
}`, jt = "\nattribute vec2 aNormal;\nattribute float aAcross;\nattribute float aU;\nattribute float aLoad;\nuniform float uMpp;\nuniform float uCyclePx;\nuniform float uCycleM;\nvarying float vAcross;\nvarying float vU;\nvarying float vLoad;\nvarying vec2 vWorld;\nvoid main() {\n  float hw = 0.5 * max(uCycleM, uCyclePx * uMpp);\n  vAcross = aAcross; vU = aU; vLoad = aLoad; vWorld = position.xy;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy + aNormal * (aAcross * hw), position.z, 1.0);\n}", Mt = `
uniform float uCycleGain;
uniform vec3 uSteps;
uniform vec3 uLoad0;
uniform vec3 uLoad1;
uniform vec3 uLoad2;
uniform vec3 uLoad3;
varying float vAcross;
varying float vU;
varying float vLoad;
varying vec2 vWorld;
${Z}
void main() {
  float across = 1.0 - smoothstep(0.3, 1.0, abs(vAcross));
  // The head (vU 0) at full strength, the trail fading to nothing at its end.
  float along = pow(clamp(1.0 - vU, 0.0, 1.0), 1.5);
  vec2 boot = bootAt(vWorld);
  // A comet: the head brighter and whiter than the trail (white-magenta over the bundle), the tail fading.
  float head = smoothstep(0.82, 1.0, 1.0 - vU);
  float a = uCycleGain * across * along * (1.0 + 1.2 * head) * boot.x * (1.0 + ${Q.toFixed(1)} * boot.y);
  if (a < 0.004) discard;
  vec3 col = vLoad >= uSteps.z ? uLoad3 : vLoad >= uSteps.y ? uLoad2 : vLoad >= uSteps.x ? uLoad1 : uLoad0;
  col = mix(col, vec3(1.0), 0.55 * head);
  gl_FragColor = vec4(col * a, 0.0);
}`, Nt = class {
	id;
	split;
	context;
	rivers;
	twin = !1;
	splitShift = new H();
	splitRect = new R();
	splitBg = new D("#0b0f17");
	setSplit(e) {
		this.split = e, !e && this.context && ($(this.context.scene), this.context = void 0), this.map?.triggerRepaint();
	}
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new re();
	camera = new B();
	origin = new H();
	bloomSource;
	look;
	data;
	index;
	looks;
	cars;
	shadows;
	lights;
	mats = ke();
	shadowMat = new A({
		vertexShader: Ee,
		fragmentShader: Te,
		uniforms: { uStrength: { value: .45 } },
		transparent: !0,
		depthWrite: !1,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -2
	});
	bootUniforms = {
		uBoot: { value: new R(0, 0, 0, 320) },
		uBootOn: { value: 0 },
		uBootRing: { value: 0 }
	};
	scan;
	scanCentre;
	toLocal;
	lightUniforms = {
		...this.bootUniforms,
		uMpp: { value: 1 },
		uDotPx: { value: 2.4 },
		uOn: { value: 1 },
		uHead: { value: new D("#fff1c9") },
		uTail: { value: new D("#ff2a1a") }
	};
	lightMat = new A({
		vertexShader: kt,
		fragmentShader: At,
		uniforms: this.lightUniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 201,
		side: 2
	});
	sun = new ne("#ffffff", 1.3);
	ambient = new ue("#ffffff", .95);
	roadLights;
	lamps;
	poolMatrix = new le(/* @__PURE__ */ new Float32Array(512), 16);
	poolBrake = new le(/* @__PURE__ */ new Float32Array(32), 1);
	poolIx = /* @__PURE__ */ new Int32Array(32);
	poolScore = /* @__PURE__ */ new Float32Array(32);
	streetUniforms = {
		uEye: { value: new L() },
		uHead: { value: new D(q.color) },
		uTail: { value: new D("#ff2a1a") },
		uOn: { value: 0 },
		uWet: { value: 0 },
		uWetLen: { value: 26 },
		uMirror: { value: 1 },
		uRmWet: { value: 0 },
		uRmOrigin: { value: new he() }
	};
	roadLightMat = new A({
		vertexShader: gt,
		fragmentShader: _t,
		uniforms: this.streetUniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 201,
		side: 2,
		polygonOffset: !0,
		polygonOffsetFactor: -3,
		polygonOffsetUnits: -3
	});
	lampMat = new A({
		vertexShader: vt,
		fragmentShader: yt,
		uniforms: this.streetUniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 201,
		side: 2
	});
	wet = n;
	asphalt = f;
	ring;
	ringUniforms = {
		uColor: { value: new D("#ffffff") },
		uOuter: { value: 1 },
		uR: { value: 0 },
		uHalf: { value: 0 }
	};
	ringMat = new A({
		vertexShader: St,
		fragmentShader: Ct,
		uniforms: this.ringUniforms,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -2,
		side: 2
	});
	sample = /* @__PURE__ */ new Float32Array();
	ids = /* @__PURE__ */ new Int32Array();
	drawnIds = /* @__PURE__ */ new Int32Array();
	col = new D();
	toFrame;
	xy = [0, 0];
	ground = /* @__PURE__ */ new Map();
	lift = 0;
	ribbons;
	ribbonUniforms = {
		...this.bootUniforms,
		uMpp: { value: 1 },
		uRibbonPx: { value: 3 },
		uShare: { value: 1 },
		uFloor: { value: .35 },
		uGapPx: { value: 0 },
		uColor: { value: new D("#ffd166") },
		uGain: { value: 1 },
		uLights: { value: 1 },
		uByLoad: { value: 0 },
		uSteps: { value: new L(1.25, 1.5, 2) },
		uLoad0: { value: new D("#4fd1a0") },
		uLoad1: { value: new D("#ffd166") },
		uLoad2: { value: new D("#ff6a00") },
		uLoad3: { value: new D("#ff2d55") }
	};
	ribbonMat = new A({
		vertexShader: Dt,
		fragmentShader: Ot,
		uniforms: this.ribbonUniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 201,
		side: 2
	});
	edgeLooks = /* @__PURE__ */ new Float32Array();
	vertexLooks;
	ribbonEdge = /* @__PURE__ */ new Uint32Array();
	looksTau = NaN;
	lastMask;
	cycles;
	cycleUniforms = {
		...this.bootUniforms,
		uMpp: this.ribbonUniforms.uMpp,
		uCyclePx: { value: 2 },
		uCycleM: { value: 1.6 },
		uCycleGain: { value: 1 },
		uSteps: this.ribbonUniforms.uSteps,
		uLoad0: this.ribbonUniforms.uLoad0,
		uLoad1: this.ribbonUniforms.uLoad1,
		uLoad2: this.ribbonUniforms.uLoad2,
		uLoad3: this.ribbonUniforms.uLoad3
	};
	cycleMat = new A({
		vertexShader: jt,
		fragmentShader: Mt,
		uniforms: this.cycleUniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 201,
		side: 2
	});
	cycleSample = /* @__PURE__ */ new Float32Array();
	cycleIds = /* @__PURE__ */ new Int32Array();
	trail = /* @__PURE__ */ new Float32Array(18);
	trailFrame = /* @__PURE__ */ new Float32Array(27);
	grid;
	field;
	fieldClasses = /* @__PURE__ */ new Uint8Array();
	fieldMinute = -1;
	twins;
	hour = 12;
	hourAt = 0;
	night = 1;
	groundKey = "";
	still = m();
	constructor(e, t = {}) {
		this.id = t.id ?? "three:traffic-sumo", this.twin = !!t.twin, this.look = e, this.sun.position.set(-.4, -.5, 1), this.scene.add(this.sun, this.ambient), this.applyLook();
	}
	get scenario() {
		return this.data;
	}
	setLook(e) {
		let t = this.look;
		this.look = e, this.applyLook(), this.data && (e.fullFlow !== t.fullFlow || e.gainGamma !== t.gainGamma) && (this.looks = C(this.data.flow, e.fullFlow, e.gainGamma), this.looksTau = NaN), this.data && (e.realistic !== t.realistic || e.max !== t.max) && this.buildCars(), this.data && e.max !== t.max && this.buildCycles(), this.map?.triggerRepaint();
	}
	setHour(e) {
		e !== this.hour && (this.hour = e, this.hourAt = g(), this.map?.triggerRepaint());
	}
	setNight(e) {
		this.night = e, this.sun.intensity = 1.3 * (1 - .75 * e), this.ambient.intensity = .95 * (1 - .6 * e), this.map?.triggerRepaint();
	}
	setWet(e, t = f) {
		this.wet = e, this.asphalt = t, this.map?.triggerRepaint();
	}
	setData(e) {
		this.data = e ?? void 0, this.index = e ? Je(e.tracks) : void 0, this.looks = e ? C(e.flow, this.look.fullFlow, this.look.gainGamma) : void 0, this.looksTau = NaN, this.groundKey = "", this.grid = void 0, this.twins = void 0, this.dropField(), this.build();
	}
	setBoot(e, t) {
		this.scan = e, this.scanCentre = t, this.map?.triggerRepaint();
	}
	fieldNow = () => {
		let e = this.data;
		if (e) {
			if (!this.field) {
				let t = Me(e.flow), n = Math.max(1, Math.ceil(e.flow.edges.length / 256)), r = new j(t.data, t.size, t.size, ge, M);
				this.fieldClasses = new Uint8Array(256 * n);
				let i = new j(this.fieldClasses, 256, n, oe, M);
				for (let e of [r, i]) e.magFilter = se, e.minFilter = se, e.generateMipmaps = !1, e.unpackAlignment = 1, e.needsUpdate = !0;
				this.field = {
					box: t.box,
					map: r,
					classes: i,
					dim: [256, n],
					colors: this.look.loadColors ?? wt,
					live: !1
				}, this.fieldMinute = -1, this.map?.triggerRepaint();
			}
			return this.field;
		}
	};
	dropField() {
		this.field?.map.dispose(), this.field?.classes.dispose(), this.field = void 0, this.fieldMinute = -1;
	}
	updateField(e, t) {
		let n = this.field, r = this.looks, i = this.data;
		if (!n || !r || !i) return;
		this.twins ??= je(i.flow);
		let a = t ? Ne(r, e, this.look.loadSteps ?? [
			1.25,
			1.5,
			2
		], this.twins, this.fieldClasses) : -1;
		n.live = a >= 0, n.colors = this.look.loadColors ?? wt, a >= 0 && a !== this.fieldMinute && (this.fieldMinute = a, n.classes.needsUpdate = !0);
	}
	stats() {
		let e = this.data ? this.data.tracks.tracks.reduce((e, t) => e + t.t.length, 0) : 0;
		return {
			vehicles: this.index?.set.tracks.length ?? 0,
			peak: this.index?.peak ?? 0,
			instances: this.cars?.count ?? 0,
			carTriangles: (this.cars?.geometry.index?.count ?? this.cars?.geometry.getAttribute("position")?.count ?? 0) / 3,
			ribbonTriangles: (this.ribbons?.geometry.index?.count ?? 0) / 3,
			trackBytes: e * 24
		};
	}
	applyLook() {
		this.lightUniforms.uDotPx.value = this.look.dotPx, this.ribbonUniforms.uRibbonPx.value = this.look.ribbonPx, this.ribbonUniforms.uFloor.value = this.look.widthFloor ?? .35, this.ribbonUniforms.uGapPx.value = this.look.gapPx ?? 0, this.ribbonUniforms.uShare.value = Math.min(1, Math.max(.02, this.look.ribbonShare ?? 1)), this.ribbonUniforms.uGain.value = this.look.gain, this.ribbonUniforms.uColor.value.set(this.look.color || "#ffd166");
		let e = this.ribbonUniforms, t = this.look.loadSteps ?? [
			1.25,
			1.5,
			2
		], n = this.look.loadColors ?? [
			"#4fd1a0",
			"#ffd166",
			"#ff6a00",
			"#ff2d55"
		];
		e.uByLoad.value = +(this.look.colorBy === "load"), e.uSteps.value.set(t[0], t[1], t[2]), e.uLoad0.value.set(n[0]), e.uLoad1.value.set(n[1]), e.uLoad2.value.set(n[2]), e.uLoad3.value.set(n[3]);
		let r = this.cycleUniforms;
		r.uCyclePx.value = this.look.cyclePx ?? 2, r.uCycleM.value = this.look.cycleMetres ?? 1.6, r.uCycleGain.value = this.look.cycleGain ?? 1, this.fieldMinute = -1;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = be(e, t), this.bloomSource = {
			scene: this.scene,
			origin: this.origin
		}, U.add(this.bloomSource), e.on("idle", this.onIdle), Ae(e, this.fieldNow), this.build();
	}
	onRemove() {
		this.bloomSource && U.delete(this.bloomSource), this.map?.off("idle", this.onIdle), this.map && (i(this.map, null), Ae(this.map, null)), this.dropCars(), this.dropRibbons(), this.dropCycles(), this.dropField(), this.cycleMat.dispose(), this.mats.flat.dispose(), this.mats.paint.dispose(), this.shadowMat.dispose(), this.lightMat.dispose(), this.ribbonMat.dispose(), this.roadLightMat.dispose(), this.lampMat.dispose(), this.ringMat.dispose(), W.texture === this.mirrorTarget?.texture && (W.texture = null, W.strength = 0), this.mirrorTarget?.dispose(), this.mirrorTarget = void 0, xe(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	onIdle = () => {
		let e = this.map;
		e && this.data && this.groundKeyNow(e) !== this.groundKey && this.build();
	};
	groundKeyNow(e) {
		let t = e.getTerrain(), n = this.data, r = t && n ? Math.round(e.queryTerrainElevation([n.tracks.lon0, n.tracks.lat0]) ?? 0) : 0;
		return `${t ? `${t.source}:${t.exaggeration}:${r}:${Math.floor(e.getZoom())}` : "flat"},${+!!e.getLayer("three:street-surface")}`;
	}
	dropCars() {
		for (let e of [
			this.cars,
			this.shadows,
			this.lights,
			this.roadLights,
			this.lamps,
			this.ring
		]) e && (this.scene.remove(e), e.geometry.dispose());
		this.cars = this.shadows = this.lights = this.roadLights = this.lamps = void 0, this.ring = void 0;
	}
	dropCycles() {
		this.cycles &&= (this.scene.remove(this.cycles), this.cycles.geometry.dispose(), void 0);
	}
	dropRibbons() {
		this.ribbons && (this.scene.remove(this.ribbons), this.ribbons.geometry.dispose(), this.ribbons = void 0, this.vertexLooks = void 0);
	}
	build() {
		let e = this.map, t = this.data;
		if (!e) return;
		if (!t) {
			this.dropCars(), this.dropRibbons(), this.dropCycles();
			return;
		}
		this.groundKey = this.groundKeyNow(e);
		let n = {
			lng: t.tracks.lon0,
			lat: t.tracks.lat0
		}, r = ve(n, this.origin);
		this.toLocal = r, this.toFrame = Ze(t.tracks, n), this.ground.clear(), this.lift = e.getLayer("three:street-surface") ? p : 0;
		let i = !!e.getTerrain();
		this.dropRibbons();
		let a = S(t.flow.edges.map((t) => ({
			coords: t.coords.map(([e, t]) => r(e, t)),
			lanes: Math.max(1, t.lanes),
			z: i ? t.coords.map(([t, n]) => (e.queryTerrainElevation([t, n]) ?? 0) + this.lift) : void 0
		}))), o = new P();
		o.setAttribute("position", new V(a.positions, 3)), o.setAttribute("aNormal", new V(a.normals, 2)), o.setAttribute("aAcross", new V(a.across, 1)), o.setAttribute("aAlong", new V(a.along, 1)), o.setAttribute("aLanes", new V(a.lanes, 1)), o.setAttribute("aSeed", new V(a.seeds, 1)), this.vertexLooks = new V(new Float32Array(a.vertices * 4), 4), this.vertexLooks.setUsage(O), o.setAttribute("aLook", this.vertexLooks), o.setIndex(new V(a.index, 1)), this.ribbonEdge = a.edge, this.edgeLooks = new Float32Array(t.flow.edges.length * 4), this.looksTau = NaN, this.ribbons = new N(o, this.ribbonMat), this.ribbons.frustumCulled = !1, this.ribbons.renderOrder = -2, this.ribbons.layers.enable(1), this.scene.add(this.ribbons), this.buildCars(), this.buildCycles(), e.triggerRepaint();
	}
	buildCycles() {
		if (this.dropCycles(), !this.data) return;
		let e = Math.max(1, Math.round(this.look.max)), t = nt(e), n = new P(), r = (t) => {
			let n = new V(new Float32Array(e * 18 * t), t);
			return n.setUsage(O), n;
		};
		n.setAttribute("position", r(3)), n.setAttribute("aNormal", r(2)), n.setAttribute("aLoad", r(1)), n.setAttribute("aAcross", new V(t.across, 1)), n.setAttribute("aU", new V(t.along, 1)), n.setIndex(new V(t.index, 1)), n.setDrawRange(0, 0), this.cycles = new N(n, this.cycleMat), this.cycles.frustumCulled = !1, this.cycles.renderOrder = -1.5, this.cycles.visible = !1, this.cycles.layers.enable(1), this.scene.add(this.cycles), this.cycleSample = new Float32Array(e * 3), this.cycleIds = new Int32Array(e);
	}
	placeCycles(e) {
		let t = this.cycles, n = this.index, r = this.data, i = this.looks;
		if (!t || !n || !r || !i || !this.toFrame) return 0;
		if (!this.look.cycles) return t.geometry.setDrawRange(0, 0), 0;
		let o = this.cycleIds.length, s = Ye(n, e, this.cycleSample, this.cycleIds, Xe(n, a(v(this.map)), o), o, 0), c = this.look.node ? r.nodes?.nodes.find((e) => e.id === this.look.node) : void 0, l = c ? ct(r.tracks, c, r.nodes?.radius_m ?? 25) : void 0;
		this.grid ??= it(r.flow, r.tracks);
		let u = Math.min(i.n - 1, Math.max(0, Math.floor((e - i.t0) / i.step))), d = t.geometry, f = d.getAttribute("position"), p = d.getAttribute("aNormal"), m = d.getAttribute("aLoad"), h = f.array, g = p.array, _ = m.array, y = !!this.map.getTerrain(), b = this.trail, x = this.trailFrame, S = this.xy, C = Math.max(0, this.look.cycleSeconds ?? 20), w = 0;
		for (let t = 0; t < s; t++) {
			let n = this.cycleIds[t];
			if (l && !l[n]) continue;
			let a = this.cycleSample[t * 3 + 2];
			et(r.tracks.tracks[n], e, C, a, b);
			let o = ot(this.grid, b, 0, a), s = o >= 0 ? i.load[o * i.n + u] : 0;
			for (let e = 0; e < 9; e++) {
				let t = b[e * 2], n = b[e * 2 + 1];
				this.toFrame(t, n, S), x[e * 3] = S[0], x[e * 3 + 1] = S[1], x[e * 3 + 2] = (y ? this.groundAt(t, n) : 0) + this.lift + .6;
			}
			tt(x, 0, h, g, w * 18), _.fill(s, w * 18, (w + 1) * 18), w++;
		}
		for (let [e, t] of [
			[f, 3],
			[p, 2],
			[m, 1]
		]) e.clearUpdateRanges(), e.addUpdateRange(0, w * 18 * t), e.needsUpdate = !0;
		return d.setDrawRange(0, w * 8 * 6), w;
	}
	placeBoot(e, t) {
		let n = this.bootUniforms, r = this.look.boot && this.scan ? this.scan : void 0, i = r ? l(r, e, t) : null;
		if (n.uBootOn.value = i && i.k < 1 ? 1 : 0, n.uBootRing.value = +!!i?.active, !r || !i || !this.toLocal) return;
		let a = r.centre?.length === 2 ? r.centre : this.scanCentre, o = a ? this.toLocal(a[0], a[1]) : [0, 0];
		n.uBoot.value.set(o[0], o[1], i.radius, Math.max(1, r.width));
	}
	buildCars() {
		if (this.dropCars(), !this.data) return;
		let e = Math.max(1, Math.round(this.look.max)), t = !!this.look.realistic;
		this.cars = new F(Oe(t), t ? this.mats.paint : this.mats.flat, e), this.cars.count = 0, this.cars.frustumCulled = !1, this.cars.setColorAt(0, this.col), this.shadows = new F(new z(5.6, 2.8).translate(0, 0, .03), this.shadowMat, e), this.shadows.instanceMatrix = this.cars.instanceMatrix, this.shadows.count = 0, this.shadows.frustumCulled = !1, this.shadows.renderOrder = -1, this.lights = new F(new z(1, 1), this.lightMat, e), this.lights.instanceMatrix = this.cars.instanceMatrix, this.lights.count = 0, this.lights.frustumCulled = !1, this.lights.renderOrder = 1, this.lights.layers.enable(1), this.scene.add(this.shadows, this.cars, this.lights), this.poolMatrix.setUsage(O), this.poolBrake.setUsage(O);
		let n = new z(1, 1), r = bt(), i = new P();
		i.setAttribute("position", new V(r.positions, 3)), i.setIndex(new V(r.index, 1));
		for (let e of [n, i]) e.setAttribute("aBrake", this.poolBrake);
		this.roadLights = new F(n, this.roadLightMat, 32), this.lamps = new F(i, this.lampMat, 32);
		for (let e of [this.roadLights, this.lamps]) e.instanceMatrix = this.poolMatrix, e.count = 0, e.frustumCulled = !1;
		this.roadLights.renderOrder = 0, this.lamps.renderOrder = 2, this.lamps.layers.enable(1), this.ring = new N(new z(1, 1), this.ringMat), this.ring.frustumCulled = !1, this.ring.visible = !1, this.ring.renderOrder = -1, this.scene.add(this.roadLights, this.lamps, this.ring), this.sample = new Float32Array(e * 3), this.ids = new Int32Array(e), this.drawnIds = new Int32Array(e).fill(-1);
	}
	groundAt(e, t) {
		let n = this.map, r = this.data.tracks, i = e / X, a = t / X, o = Math.floor(i), s = Math.floor(a), c = i - o, l = a - s, u = (e, t) => {
			let i = (e + 32768) * 65536 + (t + 32768), a = this.ground.get(i);
			return a === void 0 && (a = n.queryTerrainElevation(y(r, e * X, t * X)) ?? 0, this.ground.set(i, a)), a;
		}, d = u(o, s), f = u(o + 1, s), p = u(o, s + 1), m = u(o + 1, s + 1);
		return d + (f - d) * c + (p - d) * l + (d - f - p + m) * c * l;
	}
	placeCars(e, t) {
		let n = this.cars, r = this.index;
		if (!n || !r || !this.toFrame) return 0;
		if (!(this.look.cars && t >= this.look.dotZoom)) return n.count = 0, this.shadows && (this.shadows.count = 0), this.lights && (this.lights.count = 0), this.roadLights && (this.roadLights.count = 0), this.lamps && (this.lamps.count = 0), 0;
		let i = n.instanceMatrix.count, o = Ye(r, e, this.sample, this.ids, Xe(r, a(v(this.map)), i), i, Tt), s = n.instanceMatrix.array, c = !!this.map.getTerrain(), l = this.xy, u = !!this.look.realistic, d = Infinity, f = -1, p = ee(), m = r.set, h = 111320 * Math.cos(m.lat0 * Math.PI / 180), g = p ? (p.lng - m.lon0) * h : 0, _ = p ? (p.lat - m.lat0) * 111320 : 0, y = 0;
		for (let e = 0; e < o; e++) {
			let t = e * 3, n = this.sample[t], r = this.sample[t + 1];
			if (!(p && (n - g) ** 2 + (r - _) ** 2 < Et * Et) && !we(m.lon0 + n / h, m.lat0 + r / 111320)) {
				if (y !== e) {
					let i = y * 3;
					this.sample[i] = n, this.sample[i + 1] = r, this.sample[i + 2] = this.sample[t + 2], this.ids[y] = this.ids[e];
				}
				y++;
			}
		}
		let b = y;
		for (let e = 0; e < b; e++) {
			let t = e * 3, i = this.sample[t], a = this.sample[t + 1], o = this.sample[t + 2];
			this.toFrame(i, a, l);
			let p = Math.cos(o), m = Math.sin(o), h = e * 16;
			s[h] = p, s[h + 1] = m, s[h + 2] = 0, s[h + 3] = 0, s[h + 4] = -m, s[h + 5] = p, s[h + 6] = 0, s[h + 7] = 0, s[h + 8] = 0, s[h + 9] = 0, s[h + 10] = 1, s[h + 11] = 0, s[h + 12] = l[0], s[h + 13] = l[1], s[h + 14] = (c ? this.groundAt(i, a) : 0) + this.lift, s[h + 15] = 1;
			let g = this.ids[e];
			this.drawnIds[e] !== g && (this.drawnIds[e] = g, n.setColorAt(e, this.col.set(De(r.rank[g], u, 0))), d = Math.min(d, e), f = e);
		}
		let x = t >= this.look.bodyZoom;
		n.count = x ? b : 0, this.shadows && (this.shadows.count = x ? b : 0), this.lights && (this.lights.count = b);
		let S = n.instanceMatrix;
		S.clearUpdateRanges(), S.addUpdateRange(0, b * 16), S.needsUpdate = !0;
		let C = n.instanceColor;
		return C && f >= 0 && (C.clearUpdateRanges(), C.addUpdateRange(d * 3, (f - d + 1) * 3), C.needsUpdate = !0), this.placeStreetLights(e, b, x, s, m, h), b;
	}
	placeStreetLights(e, n, r, i, a, o) {
		let s = this.roadLights, c = this.lamps, l = this.map;
		if (!s || !c || !l) return;
		let f = r ? Math.min(32, Math.max(0, Math.round(this.look.headlights ?? 0))) : 0;
		if (!f) {
			s.count = 0, c.count = 0;
			return;
		}
		let p = l.getCenter(), m = l.getBearing() * Math.PI / 180, h = l.getPitch() * Math.PI / 180, g = 40075016.686 * Math.cos(p.lat * Math.PI / 180) / (512 * 2 ** l.getZoom()) * .5 * l.getCanvas().clientHeight / Math.tan(l.getVerticalFieldOfView() * Math.PI / 360), _ = (p.lng - a.lon0) * o, v = (p.lat - a.lat0) * 111320, y = g * Math.sin(h), b = Math.max(.3, g * Math.cos(h)), x = _ - Math.sin(m) * y, S = v - Math.cos(m) * y, C = ft(this.sample, n, 3, {
			x,
			y: S
		}, {
			x: Math.sin(m),
			y: Math.cos(m)
		}, this.poolIx, this.poolScore, f), w = this.poolMatrix.array, T = this.poolBrake.array;
		for (let t = 0; t < C; t++) {
			let n = this.poolIx[t], r = a.tracks[this.ids[n]];
			w.set(i.subarray(n * 16, n * 16 + 16), t * 16), T[t] = ht(r.t, r.x, r.y, e);
		}
		this.poolMatrix.clearUpdateRanges(), this.poolMatrix.addUpdateRange(0, C * 16), this.poolMatrix.needsUpdate = !0, this.poolBrake.clearUpdateRanges(), this.poolBrake.addUpdateRange(0, C), this.poolBrake.needsUpdate = !0, s.count = C, c.count = C, this.toFrame(x, S, this.xy), this.streetUniforms.uEye.value.set(this.xy[0], this.xy[1], b + (l.getTerrain() ? this.groundAt(_, v) : 0) + this.lift);
		let E = t(this.wet, this.night);
		this.streetUniforms.uWet.value = E.wet, this.streetUniforms.uWetLen.value = E.length, this.streetUniforms.uMirror.value = 1, this.streetUniforms.uRmWet.value = u(this.asphalt, null) || .6, this.streetUniforms.uRmOrigin.value.fromArray(d(a.lon0, a.lat0)), this.streetUniforms.uOn.value = lt(ut(this.night));
	}
	placeRing(e) {
		let t = this.ring, n = this.look.pulse, r = this.map, i = this.data;
		if (!t || !r || !i) return;
		let a = n && n.length >= 5 ? xt((e - n[2]) / Math.max(1e-6, n[3]), n[4]) : null;
		if (t.visible = !!a && a.half > 0, !a || !t.visible) return;
		let o = 111320 * Math.cos(i.tracks.lat0 * Math.PI / 180), s = (n[0] - i.tracks.lon0) * o, c = (n[1] - i.tracks.lat0) * 111320;
		this.toFrame(s, c, this.xy), t.position.set(this.xy[0], this.xy[1], (r.getTerrain() ? this.groundAt(s, c) : 0) + this.lift + .04), this.ringUniforms.uOuter.value = n[4] + 2, this.ringUniforms.uR.value = a.r, this.ringUniforms.uHalf.value = a.half, this.ringUniforms.uColor.value.set(this.look.pulseColor || "#ffffff");
	}
	mirrorTarget;
	mirrorCamera = (() => {
		let e = new B();
		return e.layers.set(1), e;
	})();
	mirror = new H();
	prerender(e, n) {
		let r = this.renderer, i = this.map, a = this.data, o = t(this.wet, this.night);
		if (!(r && i && a && o.wet > 0 && (this.look.headlights ?? 0) > 0 && i.getZoom() >= this.look.bodyZoom && n.defaultProjectionData.projectionTransition <= .01)) {
			W.texture && W.texture === this.mirrorTarget?.texture && (W.texture = null, W.strength = 0);
			return;
		}
		let s = Math.max(1, Math.round(r.domElement.width * Fe)), c = Math.max(1, Math.round(r.domElement.height * Fe));
		(!this.mirrorTarget || this.mirrorTarget.width !== s || this.mirrorTarget.height !== c) && (this.mirrorTarget?.dispose(), this.mirrorTarget = new pe(s, c, {
			minFilter: I,
			magFilter: I,
			depthBuffer: !0,
			type: de
		}));
		let l = i.getCenter(), u = 111320 * Math.cos(a.tracks.lat0 * Math.PI / 180), d = (i.getTerrain() ? this.groundAt((l.lng - a.tracks.lon0) * u, (l.lat - a.tracks.lat0) * 111320) : 0) + this.lift;
		Ie(d, this.mirror);
		let f = new H().fromArray(Array.from(n.defaultProjectionData.mainMatrix));
		r.resetState(), r.setRenderTarget(this.mirrorTarget), r.setClearColor(0, 0), r.clear(!0, !0, !1);
		for (let e of U) this.mirrorCamera.projectionMatrix.copy(f).multiply(e.origin).multiply(this.mirror), this.mirrorCamera.projectionMatrixInverse.copy(this.mirrorCamera.projectionMatrix).invert(), r.render(e.scene, this.mirrorCamera);
		r.setRenderTarget(null), W.texture = this.mirrorTarget.texture, W.width = r.domElement.width, W.height = r.domElement.height, W.strength = Le * o.wet;
	}
	frozen() {
		return this.still && !h();
	}
	render(t, n) {
		let a = this.map, l = this.data, u = this.looks;
		if (!this.renderer || !a || !l || !u || n.defaultProjectionData.projectionTransition > .01) return;
		let d = this.frozen(), f = s({
			clip: o(),
			hour: this.hour,
			sinceHour: g() - this.hourAt,
			run: this.look.run,
			still: d
		}) + (this.split?.tauOffset ?? 0), p = c(a), m = r(l.source, "loaded", {
			t0: u.t0,
			t1: u.t0 + u.n * u.step
		}, f), h = m.drawn !== "model", _ = 0;
		if (this.ribbons && (this.ribbons.visible = h && this.look.ribbons), this.lights && (this.lights.visible = h), this.roadLights && (this.roadLights.visible = h), this.lamps && (this.lamps.visible = h), this.ring && !h && (this.ring.visible = !1), this.cycles && (this.cycles.visible = h && !!this.look.cycles), this.updateField(f, h), h) {
			this.placeBoot(f, d);
			let t = a.getZoom(), r = 40075016.686 * Math.cos(a.getCenter().lat * Math.PI / 180) / (512 * 2 ** t);
			if (this.lightUniforms.uMpp.value = r, this.ribbonUniforms.uMpp.value = r, this.lightUniforms.uOn.value = this.look.dayLights + (1 - this.look.dayLights) * this.night, _ = this.placeCars(f, t), this.placeCycles(f), this.placeRing(f), this.ribbons) {
				this.ribbonUniforms.uLights.value = this.look.cars && t >= Math.min(16, this.look.bodyZoom) ? 0 : 1;
				let e = this.data ? b(this.data.flow, this.data.nodes?.nodes.find((e) => e.id === this.look.node), this.look.restGain ?? .08) : void 0;
				this.look.ribbons && (f !== this.looksTau || e !== this.lastMask) && this.vertexLooks && x(u, f, this.edgeLooks, e) && (this.lastMask = e, w(this.edgeLooks, this.ribbonEdge, this.vertexLooks.array), this.vertexLooks.needsUpdate = !0, this.looksTau = f);
			}
			let i = this.renderer.getContext(), o = this.split;
			if (!o) Ce(i, this.id, () => ye(this.renderer, this.scene, this.camera, n, this.origin));
			else {
				let t = i.drawingBufferWidth, r = i.drawingBufferHeight, a = t >= r, s = o.ratio, c = a ? o.side === "before" ? [
					0,
					0,
					Math.round(t * s),
					r
				] : [
					Math.round(t * s),
					0,
					t - Math.round(t * s),
					r
				] : o.side === "before" ? [
					0,
					r - Math.round(r * s),
					t,
					Math.round(r * s)
				] : [
					0,
					0,
					t,
					r - Math.round(r * s)
				];
				_e(this.camera, n, this.origin);
				let l = o.side === "before" ? -1 : 1;
				this.splitShift.makeTranslation(a ? l * (1 - s) : 0, a ? 0 : -l * (1 - s), 0), this.camera.projectionMatrix.premultiply(this.splitShift), this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
				let u = this.renderer;
				u.resetState(), u.state.scissor(this.splitRect.set(c[0], c[1], c[2], c[3])), u.state.setScissorTest(!0), u.state.buffers.color.setClear(this.splitBg.r, this.splitBg.g, this.splitBg.b, 1, !1), i.clear(i.COLOR_BUFFER_BIT);
				let d = this.map, f = `${o.side}|${JSON.stringify(o.arrows ?? [])}|${o.bearing ?? 0}|${d.getZoom().toFixed(1)}`;
				if (this.toLocal && (!this.context || this.context.key !== f || this.context.rivers === 0 && ++this.context.tries % 30 == 0)) {
					this.context && $(this.context.scene);
					let t = 40075016.686 * Math.cos(d.getCenter().lat * Math.PI / 180) / (512 * 2 ** d.getZoom());
					this.rivers === void 0 && (this.rivers = null, Ke(e("data/cluj-napoca/traffic/rivers.json")).then((e) => {
						this.rivers = e, this.context && (this.context.key = ""), this.map?.triggerRepaint();
					}));
					let n = new re(), r = We(d, this.toLocal, o.arrows ?? [], o.bearing ?? 0, t, this.rivers ?? void 0);
					n.add(r), this.context = {
						scene: n,
						key: f,
						rivers: r.children.length,
						tries: this.context?.tries ?? 0
					};
				}
				this.context && u.render(this.context.scene, this.camera), Ce(i, this.id, () => u.render(this.scene, this.camera)), u.state.setScissorTest(!1);
			}
		}
		this.twin ? h && !d && a.triggerRepaint() : (!p || p.drawn !== m.drawn || p.fallback !== m.fallback || p.asked !== l.source || p.cars !== this.look.cars || p.ribbons !== this.look.ribbons || p.rest !== this.look.rest ? i(a, {
			...m,
			asked: l.source,
			cars: this.look.cars,
			ribbons: this.look.ribbons,
			rest: this.look.rest,
			edges: p?.edges ?? l.flow.edges.map((e) => e.coords),
			label: l.label,
			level: l.level,
			vehicles: _,
			tau: f
		}) : (p.vehicles = _, p.tau = f), h && !d && (o() !== null || this.look.run !== 0) && a.triggerRepaint());
	}
};
function $(e) {
	Se(e), e.clear();
}
export { Nt as TrafficSumoLayer };
