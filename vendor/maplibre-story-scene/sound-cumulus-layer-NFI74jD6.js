import { i as e, l as t, s as n } from "./noise-volume-C3cuZMv5.js";
import { n as r, o as i, s as a, t as o } from "./sound-particles-Dc7zUq7h.js";
import { t as s } from "./motion-jNm3kfKg.js";
import { s as c } from "./sound-clip-BG9mS1rN.js";
import { t as l } from "./anim-clock-CYCznRoQ.js";
import { t as u } from "./quality-D_gPlJE4.js";
import { Cn as d, D as f, Dn as p, Et as m, I as h, M as g, On as _, Ot as v, P as y, Qn as b, Vt as x, Yt as S, Z as C, b as w, it as T, kt as E, nr as D, nt as O, or as k, rr as ee, tr as A, v as te, vn as ne, x as j, yn as M, zt as N } from "./three.module-DNVJTf8V.js";
import { i as P, r as F } from "./layer-camera-Bt6SLn8n.js";
import { n as I, r as L } from "./renderers-B4sAkyYO.js";
import { onVolumeRange as R, volumeRange as z } from "./noise-volume-data-4W5K54zb.js";
import { seaRasters as B } from "./sound-sea-layer-DYqjz8Ob.js";
function V(e, t, n, r = 0) {
	let i = Math.imul(e | 0, 374761393) + Math.imul(t | 0, 668265263) + Math.imul(n | 0, 2147483647) + Math.imul(r | 0, 144665) | 0;
	return i = Math.imul(i ^ i >>> 13, 1274126177), i ^= i >>> 16, (i >>> 0) / 4294967296;
}
var H = (e, t) => (e % t + t) % t;
function U(e, t, n, r, i = 0) {
	let a = Math.floor(e), o = Math.floor(t), s = Math.floor(n), c = 9;
	for (let l = -1; l <= 1; l++) for (let u = -1; u <= 1; u++) for (let d = -1; d <= 1; d++) {
		let f = a + d, p = o + u, m = s + l, h = H(f, r), g = H(p, r), _ = H(m, r), v = f + V(h, g, _, i) - e, y = p + V(h, g, _, i + 1) - t, b = m + V(h, g, _, i + 2) - n;
		c = Math.min(c, v * v + y * y + b * b);
	}
	return 1 - Math.min(1, Math.sqrt(c));
}
var W = (e) => e * e * e * (e * (e * 6 - 15) + 10);
function G(e, t, n, r, i, a, o, s) {
	let c = K[Math.floor(V(H(e, r), H(t, r), H(n, r), i + 7) * 12)];
	return c[0] * a + c[1] * o + c[2] * s;
}
var K = [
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
		1,
		-1,
		0
	],
	[
		-1,
		-1,
		0
	],
	[
		1,
		0,
		1
	],
	[
		-1,
		0,
		1
	],
	[
		1,
		0,
		-1
	],
	[
		-1,
		0,
		-1
	],
	[
		0,
		1,
		1
	],
	[
		0,
		-1,
		1
	],
	[
		0,
		1,
		-1
	],
	[
		0,
		-1,
		-1
	]
];
function q(e, t, n, r, i = 0) {
	let a = Math.floor(e), o = Math.floor(t), s = Math.floor(n), c = e - a, l = t - o, u = n - s, d = W(c), f = W(l), p = W(u), m = (e, t, n) => e + (t - e) * n, h = (e, t, n) => G(a + e, o + t, s + n, r, i, c - e, l - t, u - n);
	return m(m(m(h(0, 0, 0), h(1, 0, 0), d), m(h(0, 1, 0), h(1, 1, 0), d), f), m(m(h(0, 0, 1), h(1, 0, 1), d), m(h(0, 1, 1), h(1, 1, 1), d), f), p);
}
function J(e, t, n, r, i = 0) {
	return .625 * U(e, t, n, r, i) + .25 * U(2 * e, 2 * t, 2 * n, 2 * r, i + 11) + .125 * U(4 * e, 4 * t, 4 * n, 4 * r, i + 23);
}
var re = (e, t, n, r, i) => r + (e - t) / (n - t) * (i - r);
function ie(e = 32) {
	let t = new Uint8Array(e * e * e * 4), n = (e) => Math.round(Math.max(0, Math.min(1, e)) * 255);
	for (let r = 0; r < e; r++) for (let i = 0; i < e; i++) for (let a = 0; a < e; a++) {
		let o = 1 / e, s = a * o, c = i * o, l = r * o, u = .5 + .5 * (.6 * q(4 * s, 4 * c, 4 * l, 4) + .3 * q(8 * s, 8 * c, 8 * l, 8, 3) + .1 * q(16 * s, 16 * c, 16 * l, 16, 5)), d = J(4 * s, 4 * c, 4 * l, 4, 31), f = Math.max(0, Math.min(1, re(u, d - 1, 1, 0, 1))), p = 4 * (a + e * (i + e * r));
		t[p] = n(f), t[p + 1] = n(d), t[p + 2] = n(J(8 * s, 8 * c, 8 * l, 8, 47)), t[p + 3] = n(J(16 * s, 16 * c, 16 * l, 16, 59));
	}
	return t;
}
var ae = 4, oe = 22, Y = 40, X = null;
function se() {
	if (X) return X;
	let e = new g(ie(Y), Y, Y, Y);
	return e.format = ne, e.type = b, e.minFilter = E, e.magFilter = E, e.wrapS = e.wrapT = e.wrapR = d, e.unpackAlignment = 1, e.needsUpdate = !0, X = e, e;
}
var Z = "\nout vec3 vWorld;\nvoid main() { vWorld = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Q = "\nuniform sampler2D uDb; uniform vec3 uBoxMin; uniform vec3 uBoxMax; uniform vec3 uEye;\nuniform float uPerDb; uniform float uShift; uniform float uKnee; uniform float uPeakX; uniform float uMin; uniform float uMax;\nuniform float uStopDb[6]; uniform vec3 uStopRgb[6];\nin vec3 vWorld;\nfloat dbAt(vec2 xy) {\n  vec2 uv = (xy - uBoxMin.xy) / (uBoxMax.xy - uBoxMin.xy);\n  vec2 rd = texture(uDb, uv).rg;\n  return 10.0 * log(pow(10.0, (rd.r + uShift) / 10.0) + pow(10.0, rd.g / 10.0)) / log(10.0);\n}\n// The ceiling: 4.5 m per dB above 45 up to the knee, uPeakX times as steep above it (the towers).\nfloat ceilingOf(float db) {\n  return db <= uKnee ? max(0.0, db - 45.0) * uPerDb : (uKnee - 45.0) * uPerDb + (db - uKnee) * uPerDb * uPeakX;\n}\nvec3 ramp(float db) {\n  vec3 c = uStopRgb[0];\n  for (int i = 1; i < 6; i++) c = mix(c, uStopRgb[i], clamp((db - uStopDb[i - 1]) / (uStopDb[i] - uStopDb[i - 1]), 0.0, 1.0));\n  return c;\n}\n// The ray inside the box, from this fragment (the front face, or the eye when inside) to where it leaves.\nbool rayBox(out vec3 dir, out float tin, out float tout) {\n  dir = normalize(vWorld - uEye);\n  vec3 inv = 1.0 / dir;\n  vec3 t0 = (uBoxMin - uEye) * inv, t1 = (uBoxMax - uEye) * inv;\n  vec3 tmin = min(t0, t1), tmax = max(t0, t1);\n  tin = max(max(max(tmin.x, tmin.y), tmin.z), 0.0); tout = min(min(tmax.x, tmax.y), tmax.z);\n  return tout > tin;\n}", $ = `
precision highp sampler3D;
${Q}
uniform sampler3D uNoise; uniform float uNoiseScale; uniform vec3 uDrift; uniform float uErosion; uniform float uPeakDb;
uniform float uDensity; uniform float uColumn; uniform float uSteps; uniform float uLightSteps; uniform float uLightStep; uniform vec3 uLight; uniform float uDay;
uniform float uAbsorb; uniform float uPowder; uniform float uG; uniform float uAmbient; uniform float uGain; uniform float uMaxAlpha; uniform float uDiag;
uniform float uTime; uniform float uWarp;
layout(location = 0) out vec4 oColor;
// The noise functions after The Book of Shaders (value noise, fBm, its curl; the same
// field as the particle cloud, core/sound-particles.ts FIELD_GLSL) warp where the cloud's 3D noise is read, so the
// body billows and flows slowly instead of sliding as a block. Evaluated once per ray (where it enters the box): the
// march's cost stays the same.
${o}
vec2 gWarp = vec2(0.0);
#ifndef DIRECT
layout(location = 1) out vec4 oDepth;
#endif
// Interleaved gradient noise (Jimenez 2014): a blue-noise-like 0..1 from the pixel alone, the same every frame.
float ign(vec2 px) { return fract(52.9829189 * fract(0.06711056 * px.x + 0.00583715 * px.y)); }
// The density at p (per metre) for a cell at db with ceiling h: the cover from the dB, the body from the 3D noise.
float densityAt(vec3 p, float db, float h) {
  float loud = smoothstep(0.0, 20.0, db - 45.0);
  float cover = max(loud, step(uPeakDb, db));
  vec3 q = (p + uDrift + vec3(gWarp, 0.0)) / uNoiseScale;
  vec4 n = texture(uNoise, q);
  // A ragged ceiling: the column's top moves with the body noise.
  float yy = p.z / (h * (0.78 + 0.44 * n.r));
  if (yy >= 1.0) return 0.0;
  // Rounded at the bottom, fading towards the crest.
  float prof = smoothstep(0.0, 0.1, yy) * (1.0 - smoothstep(0.55, 1.0, yy));
  float shape = clamp((n.r * prof - (1.0 - cover)) / max(cover, 1e-3), 0.0, 1.0);
  if (shape <= 0.0) return 0.0;
  // The erosion: Worley fBm, finer, wispy at the base and billowy above (Schneider 2015).
  vec4 d = texture(uNoise, q * 2.3 + vec3(0.37, 0.11, 0.53));
  float detail = 0.625 * d.g + 0.25 * d.b + 0.125 * d.a;
  detail = mix(detail, 1.0 - detail, clamp(yy * 6.0, 0.0, 1.0));
  float k = detail * uErosion * 0.45;
  float dens = clamp((shape - k) / max(1.0 - k, 1e-3), 0.0, 1.0);
  return uDensity * dens * (0.45 + 0.55 * loud);
}
float densityAnywhere(vec3 p) {
  if (p.z < 0.0 || p.z > uBoxMax.z) return 0.0;
  float db = dbAt(p.xy);
  if (db < uMin || db > uMax) return 0.0;
  float h = ceilingOf(db);
  return h <= 1.0 ? 0.0 : densityAt(p, db, h);
}
// Henyey-Greenstein, scaled so an isotropic phase is 1.
float hg(float c, float g) { float g2 = g * g; return (1.0 - g2) / pow(1.0 + g2 - 2.0 * g * c, 1.5); }
void main() {
  vec3 dir; float tin, tout;
  if (!rayBox(dir, tin, tout)) discard;
  int n = int(uSteps), nl = int(uLightSteps);
  if (uWarp > 0.0) { vec3 at = uEye + dir * tin; gWarp = uWarp * sCurl(at.xy / ${180 .toFixed(1)}, uTime * ${r}); }
  float dt = (tout - tin) / uSteps;
  // The optical depth on the vertical column (core columnFactor), so the foreground's short, steep rays and the
  // horizon's long grazing ones read alike
  float kcol = uColumn > 0.0 ? uColumn * max(abs(dir.z), 0.15) : 1.0;
  float jitter = ign(gl_FragCoord.xy) * dt;
  float T = 1.0; vec3 col = vec3(0.0); float depthSum = 0.0;
  float phase = hg(dot(dir, uLight), uG);
  for (int i = 0; i < 128; i++) {
    if (i >= n || T < 0.02) break;
    float t = tin + jitter + float(i) * dt;
    vec3 p = uEye + dir * t;
    float db = dbAt(p.xy);
    if (db < uMin || db > uMax) continue;
    float h = ceilingOf(db);
    if (h <= 1.0 || p.z > h * 1.22) continue;
    float dens = densityAt(p, db, h);
    if (dens <= 0.0) continue;
    // The light march: how much cloud lies between this point and the light (Beer-Lambert), the powder term
    // brightening the thin edges, the phase favouring the light's direction.
    float od = 0.0;
    for (int j = 1; j <= 6; j++) {
      if (j > nl) break;
      od += densityAnywhere(p + uLight * (float(j) * uLightStep)) * uLightStep;
    }
    float beer = exp(-od * uAbsorb);
    float lit = beer * mix(1.0, 1.0 - exp(-2.0 * od * uAbsorb), uPowder);
    float yy = p.z / h;
    // The ambient: by day the sky from above (brighter up the column); at night the city's glow (brighter down).
    float ambient = uAmbient * mix(0.85 - 0.45 * yy, 0.55 + 0.45 * yy, uDay);
    vec3 c = ramp(db) * (ambient + uGain * lit * (0.55 + 0.45 * phase));
    float a = 1.0 - exp(-dens * dt * kcol);
    col += T * a * c;
    depthSum += T * a * t;
    T *= 1.0 - a;
  }
  float alpha = 1.0 - T;
  if (alpha < 0.004) discard;
#ifdef DIRECT
  oColor = vec4(col / alpha, alpha * uMaxAlpha);
#else
  oColor = vec4(col, alpha);
  oDepth = vec4(depthSum / alpha / uDiag, tin / uDiag, 0.0, 1.0);
#endif
}`, ce = `
${Q}
uniform sampler2D tColor; uniform sampler2D tDepth; uniform vec2 uHalf; uniform vec2 uFull; uniform float uMaxAlpha; uniform float uDiag;
layout(location = 0) out vec4 oColor;
void main() {
  vec3 dir; float tin, tout;
  if (!rayBox(dir, tin, tout)) discard;
  float tinN = tin / uDiag;
  vec2 hp = (gl_FragCoord.xy / uFull) * uHalf - 0.5;
  vec2 f = fract(hp);
  ivec2 b = ivec2(floor(hp)), mx = ivec2(uHalf) - 1;
  float w[4]; w[0] = (1.0 - f.x) * (1.0 - f.y); w[1] = f.x * (1.0 - f.y); w[2] = (1.0 - f.x) * f.y; w[3] = f.x * f.y;
  ivec2 o[4]; o[0] = ivec2(0, 0); o[1] = ivec2(1, 0); o[2] = ivec2(0, 1); o[3] = ivec2(1, 1);
  // The reference depth: the tap this pixel is nearest to.
  int near = 0; float wn = w[0];
  for (int i = 1; i < 4; i++) if (w[i] > wn) { wn = w[i]; near = i; }
  float dref = texelFetch(tDepth, clamp(b + o[near], ivec2(0), mx), 0).x;
  vec4 sum = vec4(0.0); float ws = 0.0;
  for (int i = 0; i < 4; i++) {
    ivec2 at = clamp(b + o[i], ivec2(0), mx);
    vec4 c = texelFetch(tColor, at, 0);
    vec2 d = texelFetch(tDepth, at, 0).xy;
    float k = w[i] * exp(-abs(d.y - tinN) * 40.0) * exp(-abs(d.x - dref) * 12.0);
    sum += c * k; ws += k;
  }
  if (ws <= 1e-5) discard;
  vec4 c = sum / ws;
  if (c.a < 0.004) discard;
  oColor = vec4(c.rgb / c.a, c.a * uMaxAlpha);
}`, le = class {
	id = "three:noise-volume";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	marchScene = new p();
	compositeScene = new p();
	rulerScene = new p();
	camera = new j();
	origin = new N();
	marchMesh;
	directMesh;
	compositeMesh;
	tex;
	target;
	ruler;
	rulerMat = new m({
		color: "#ffffff",
		transparent: !0,
		opacity: .4,
		depthWrite: !1
	});
	off;
	reduced = s();
	eyeInv = new N();
	eye4 = new ee();
	supported = !0;
	warned = !1;
	uniforms = {
		uDb: { value: null },
		uBoxMin: { value: new D() },
		uBoxMax: { value: new D() },
		uEye: { value: new D() },
		uPerDb: { value: 4.5 },
		uShift: { value: 0 },
		uKnee: { value: 70 },
		uPeakX: { value: 3.5 },
		uMin: { value: 45 },
		uMax: { value: 95 },
		uStopDb: { value: e.map(([e]) => e) },
		uStopRgb: { value: e.map(([, e]) => new f(e)) },
		uNoise: { value: null },
		uNoiseScale: { value: 220 },
		uDrift: { value: new D() },
		uErosion: { value: .7 },
		uPeakDb: { value: 72 },
		uDensity: { value: .03 },
		uColumn: { value: 0 },
		uSteps: { value: 64 },
		uLightSteps: { value: 5 },
		uLightStep: { value: 12 },
		uLight: { value: new D(0, 0, -1) },
		uDay: { value: 0 },
		uAbsorb: { value: 1 },
		uPowder: { value: .6 },
		uG: { value: .3 },
		uAmbient: { value: .35 },
		uGain: { value: 1.1 },
		uMaxAlpha: { value: .55 },
		uDiag: { value: 1e3 },
		uTime: { value: 0 },
		uWarp: { value: 0 }
	};
	compositeUniforms = {
		uDb: this.uniforms.uDb,
		uBoxMin: this.uniforms.uBoxMin,
		uBoxMax: this.uniforms.uBoxMax,
		uEye: this.uniforms.uEye,
		uPerDb: this.uniforms.uPerDb,
		uShift: this.uniforms.uShift,
		uKnee: this.uniforms.uKnee,
		uPeakX: this.uniforms.uPeakX,
		uMin: this.uniforms.uMin,
		uMax: this.uniforms.uMax,
		uStopDb: this.uniforms.uStopDb,
		uStopRgb: this.uniforms.uStopRgb,
		uMaxAlpha: this.uniforms.uMaxAlpha,
		uDiag: this.uniforms.uDiag,
		tColor: { value: null },
		tDepth: { value: null },
		uHalf: { value: new A(1, 1) },
		uFull: { value: new A(1, 1) }
	};
	marchMat = new _({
		glslVersion: O,
		vertexShader: Z,
		fragmentShader: $,
		uniforms: this.uniforms,
		transparent: !1,
		depthWrite: !1,
		depthTest: !1,
		side: 0
	});
	directMat = new _({
		glslVersion: O,
		vertexShader: Z,
		fragmentShader: $,
		defines: { DIRECT: 1 },
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		side: 0
	});
	compositeMat = new _({
		glslVersion: O,
		vertexShader: Z,
		fragmentShader: ce,
		uniforms: this.compositeUniforms,
		transparent: !0,
		depthWrite: !1,
		side: 0
	});
	grid;
	centre;
	hourOf;
	look;
	anim = null;
	animKey = "";
	animStart = 0;
	constructor(e, t, n, r, i) {
		this.grid = e, this.centre = t, this.hourOf = i, this.look = n, this.setLook(n);
	}
	setLook(e, t) {
		let n = e.anim ?? null, r = n ? `${n.from}|${n.to}|${n.seconds}` : "";
		r !== this.animKey && (this.animKey = r, this.animStart = l()), this.anim = n;
		let i = this.look.cloudPerDb !== e.cloudPerDb || this.look.cloudPeakFrom !== e.cloudPeakFrom || this.look.cloudPeakX !== e.cloudPeakX;
		this.look = e;
		let a = this.uniforms;
		a.uPerDb.value = e.cloudPerDb, a.uKnee.value = e.cloudPeakFrom, a.uPeakX.value = e.cloudPeakX, a.uMaxAlpha.value = e.cloudMaxAlpha, a.uDensity.value = e.cumulusDensity, a.uColumn.value = e.cumulusColumn ?? 0, a.uSteps.value = e.cumulusSteps, a.uLightSteps.value = e.cumulusLightSteps, a.uLightStep.value = e.cumulusLightStep, a.uErosion.value = e.cumulusErosion, a.uNoiseScale.value = e.cumulusNoiseScale, a.uPeakDb.value = e.cumulusPeakDb, a.uAmbient.value = e.cumulusAmbient, a.uGain.value = e.cumulusGain, a.uG.value = e.cumulusPhase, a.uAbsorb.value = e.cumulusAbsorb, a.uPowder.value = e.cumulusPowder, i && this.map && this.build(), this.map?.triggerRepaint();
	}
	setSun(e, t) {
		let n = Math.min(1, Math.max(0, (t + 6) / 12)), r = e * Math.PI / 180, i = Math.max(10, t) * Math.PI / 180, a = new D(Math.sin(r) * Math.cos(i), Math.cos(r) * Math.cos(i), Math.sin(i));
		this.uniforms.uLight.value.copy(a.multiplyScalar(n).add(new D(0, 0, -1).multiplyScalar(1 - n))).normalize(), this.uniforms.uDay.value = n, this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		if (this.map = e, this.supported = typeof WebGL2RenderingContext < "u" && t instanceof WebGL2RenderingContext, !this.supported) {
			console.warn("sound cloud: needs WebGL2 (3D textures); nothing drawn");
			return;
		}
		this.renderer = I(e, t), this.uniforms.uNoise.value = se(), this.build();
		let n = (t) => {
			this.uniforms.uMin.value = t[0], this.uniforms.uMax.value = t[1], e.triggerRepaint();
		};
		n(z()), this.off = R(n);
	}
	onRemove() {
		this.off?.();
		for (let e of [
			this.marchMesh,
			this.directMesh,
			this.compositeMesh
		]) e?.geometry.dispose();
		this.ruler?.geometry.dispose(), this.tex?.dispose(), this.target?.dispose(), this.marchMat.dispose(), this.directMat.dispose(), this.compositeMat.dispose(), this.rulerMat.dispose(), L(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = this.grid, t = 0, r = 0;
		for (let n = 0; n < e.count; n++) t = Math.max(t, e.i[n] + 1), r = Math.max(r, e.j[n] + 1);
		let { road: i, other: a } = B(e, t, r, 39), o = new Uint16Array(t * r * 2);
		for (let e = 0; e < t * r; e++) o[2 * e] = h.toHalfFloat(i[e]), o[2 * e + 1] = h.toHalfFloat(Math.max(-60, a[e]));
		this.tex?.dispose(), this.tex = new y(o, t, r, M, T), this.tex.minFilter = E, this.tex.magFilter = E, this.tex.needsUpdate = !0, this.uniforms.uDb.value = this.tex;
		let s = F({
			lng: this.centre[0],
			lat: this.centre[1]
		}, this.origin), [c, l] = s(e.origin[0], e.origin[1]), [u, d] = s(e.origin[0] + t * e.cell / e.kx, e.origin[1] + r * e.cell / e.ky), f = n(88, this.look) * 1.3;
		this.uniforms.uBoxMin.value.set(Math.min(c, u), Math.min(l, d), 0), this.uniforms.uBoxMax.value.set(Math.max(c, u), Math.max(l, d), f), this.uniforms.uDiag.value = Math.hypot(u - c, d - l, f);
		let p = new te(Math.abs(u - c), Math.abs(d - l), f);
		p.translate((c + u) / 2, (l + d) / 2, f / 2);
		let m = (e, t, n, r) => {
			e && (t.remove(e), e.geometry.dispose());
			let i = new x(p, n);
			return i.frustumCulled = !1, i.renderOrder = r, t.add(i), i;
		};
		this.marchMesh = m(this.marchMesh, this.marchScene, this.marchMat, 0), this.directMesh = m(this.directMesh, this.marchScene, this.directMat, 0), this.compositeMesh = m(this.compositeMesh, this.compositeScene, this.compositeMat, 10), this.ruler && (this.rulerScene.remove(this.ruler), this.ruler.geometry.dispose());
		let g = [
			0,
			0,
			0,
			0,
			0,
			n(90, this.look)
		];
		for (let e = 50; e <= 90; e += 10) {
			let t = n(e, this.look);
			g.push(-20, 0, t, 20, 0, t);
		}
		let _ = new w();
		_.setAttribute("position", new C(g, 3)), this.ruler = new v(_, this.rulerMat), this.ruler.frustumCulled = !1, this.rulerScene.add(this.ruler);
	}
	halfTarget() {
		let e = this.renderer;
		if (!e) return null;
		let t = Math.max(1, Math.ceil(e.domElement.width / 2)), n = Math.max(1, Math.ceil(e.domElement.height / 2));
		if (this.target && this.target.width === t && this.target.height === n) return this.target;
		this.target?.dispose();
		let r = e.getContext(), i = !!r.getExtension("EXT_color_buffer_float") || !!r.getExtension("EXT_color_buffer_half_float");
		return this.target = new k(t, n, {
			count: 2,
			type: i ? T : b,
			minFilter: S,
			magFilter: S,
			depthBuffer: !1,
			stencilBuffer: !1,
			generateMipmaps: !1
		}), this.compositeUniforms.tColor.value = this.target.textures[0], this.compositeUniforms.tDepth.value = this.target.textures[1], this.compositeUniforms.uHalf.value.set(t, n), this.target;
	}
	render(e, n) {
		let r = this.renderer;
		if (!r || !this.marchMesh || !this.compositeMesh || !this.directMesh || !this.supported || n.defaultProjectionData.projectionTransition > .01) return;
		let o = l();
		if (this.anim) {
			let e = c()?.cloudK;
			this.uniforms.uShift.value = a(this.anim, e ?? i(o - this.animStart, this.anim.seconds, this.reduced));
		} else {
			let e = this.hourOf();
			this.uniforms.uShift.value = e === null ? 0 : t(e);
		}
		let s = this.reduced ? 0 : this.look.cumulusDrift || (this.anim ? 4 : 0);
		if (s > 0) {
			let e = o;
			this.uniforms.uDrift.value.set(.8 * s * e, .6 * s * e, .15 * s * e);
		} else this.uniforms.uDrift.value.set(0, 0, 0);
		this.uniforms.uWarp.value = s > 0 ? 22 : 0, this.uniforms.uTime.value = o;
		let d = u(this.map, 2);
		this.uniforms.uSteps.value = d ? Math.max(24, Math.round(this.look.cumulusSteps * .6)) : this.look.cumulusSteps, this.uniforms.uLightSteps.value = d ? Math.min(3, this.look.cumulusLightSteps) : this.look.cumulusLightSteps, P(this.camera, n, this.origin), this.eyeInv.copy(this.camera.projectionMatrix).invert(), this.eye4.set(0, 0, 1, 0).applyMatrix4(this.eyeInv), Math.abs(this.eye4.w) > 1e-12 && this.uniforms.uEye.value.set(this.eye4.x / this.eye4.w, this.eye4.y / this.eye4.w, this.eye4.z / this.eye4.w);
		let f = this.uniforms.uEye.value, p = this.uniforms.uBoxMin.value, m = this.uniforms.uBoxMax.value, h = f.x > p.x && f.x < m.x && f.y > p.y && f.y < m.y && f.z > p.z && f.z < m.z, g = +!!h;
		for (let e of [
			this.marchMat,
			this.directMat,
			this.compositeMat
		]) e.side !== g && (e.side = g, e.needsUpdate = !0);
		this.compositeMat.depthTest !== !h && (this.compositeMat.depthTest = !h, this.compositeMat.needsUpdate = !0), this.directMat.depthTest !== !h && (this.directMat.depthTest = !h, this.directMat.needsUpdate = !0);
		let _ = this.look.cumulusHalfRes ? this.halfTarget() : null, v = r.getPixelRatio();
		try {
			_ ? (this.marchMesh.visible = !0, this.directMesh.visible = !1, r.resetState(), r.setRenderTarget(_), r.setClearColor(0, 0), r.clear(!0, !1, !1), r.render(this.marchScene, this.camera), r.resetState(), r.setViewport(0, 0, r.domElement.width / v, r.domElement.height / v), r.setRenderTarget(null), this.compositeUniforms.uFull.value.set(r.domElement.width, r.domElement.height), r.render(this.compositeScene, this.camera)) : (this.marchMesh.visible = !1, this.directMesh.visible = !0, r.resetState(), r.render(this.marchScene, this.camera));
		} catch (e) {
			this.warned || (this.warned = !0, console.warn("sound cloud: render failed", e)), r.setRenderTarget(null);
		}
		r.resetState(), r.render(this.rulerScene, this.camera), (s > 0 || this.anim && !this.reduced) && this.map?.triggerRepaint();
	}
};
export { ae as ANIM_DRIFT, le as SoundCumulusLayer, oe as WARP_METRES };
