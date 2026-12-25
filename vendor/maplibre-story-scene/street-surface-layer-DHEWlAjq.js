import { t as e } from "./data-B5gVUXGp.js";
import { t } from "./roads-DcyxyM3N.js";
import { a as n, i as r, n as i, r as a, t as o } from "./realism-max-D0hXadED.js";
import { a as s, c, d as l, f as u, h as d, i as f, l as p, m, n as h, p as g, r as _, s as v, t as y, u as ee } from "./street-surface-BTg51u7z.js";
import { n as b, t as x } from "./street-BtN4OgBK.js";
import { c as S, l as C, r as w } from "./disc-clip-D4EBz-uL.js";
import { a as te } from "./walls-DaXZloa7.js";
import { a as T, i as E, r as D, t as ne } from "./inside-park-Bh1XNlCo.js";
import { n as O, r as k, t as A } from "./tiles-bIZonZFb.js";
import { D as j, Dn as M, Mt as N, On as P, Vt as F, b as I, nr as L, tr as R, x as z, y as B, zt as V } from "./three.module-DNVJTf8V.js";
import { i as H, r as re, t as U } from "./layer-camera-Bt6SLn8n.js";
import { n as W, r as G } from "./renderers-B4sAkyYO.js";
import { i as K, n as ie, r as q, s as J, t as Y, u as X } from "./lane-store-DTifcwk3.js";
import { n as Z, t as ae } from "./pattern-glsl-B6dZJzn_.js";
import { o as oe } from "./aerial-DeSwC98I.js";
import { a as se, i as ce, l as le, o as ue } from "./realism-light-glsl-CnVOlGpF.js";
import { setRlCsm as de } from "./realism-light-layer-B2baFlFD.js";
import { t as fe } from "./realism-max-glsl-Dl98y5ay.js";
import { i as Q } from "./wet-reflection-CGU-gyf2.js";
var pe = "\nattribute vec3 aRoad;\nattribute vec4 aLine;\nattribute vec2 aDir;\nvarying vec3 vRoad;\nvarying vec4 vLine;\nvarying vec2 vDir;\nvarying vec3 vPos;\nvarying vec3 vN;\nvoid main() {\n  vRoad = aRoad; vLine = aLine; vDir = aDir; vPos = position; vN = normal;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}", me = `
uniform vec3 uEye;
uniform vec3 uSun;
uniform vec3 uSunCol;
uniform vec3 uSky;
uniform float uNight;
uniform float uFade;
uniform float uRange;
uniform float uKerb;
uniform float uWear;
uniform float uGloss;
// fx.realismMax (core/realism-max.ts): the ground's share of the closest level of detail, every strength 0 = off
uniform float uRmWet;
uniform float uRmTar;
uniform float uRmOil;
uniform float uRmGum;
uniform vec2 uRmOrigin;      // this build's local origin in the ground's own metres (the patterns stay put between builds)
// The lights mirrored about the road, drawn before the map; xy = one over the drawing buffer's size, z = the strength
// (0 = none this frame)
uniform sampler2D uMirrorTex;
uniform vec3 uMirror;
varying vec3 vRoad;
varying vec4 vLine;
varying vec2 vDir;
varying vec3 vPos;
varying vec3 vN;
${se}
${ce}
float h21(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
}
// Octave i at frequency f (cycles per metre) counts only while a cell is wider than ~3 px: its mean (0) beyond.
float octave(vec2 p, float f, float px) { return (vnoise(p * f) - 0.5) * (1.0 - smoothstep(0.15, 0.4, px * f)); }
// The sky and the Sun on a surface of colour c, normal n, roughness r: diffuse + GGX sheen with Schlick's Fresnel.
vec3 shade(vec3 c, vec3 n, float r, float ao, float shadow, float gloss) {
  vec3 L = normalize(uSun);
  vec3 V = normalize(uEye - vPos);
  float day = 1.0 - uNight;
  float ndl = max(dot(n, L), 0.0) * step(0.0, uSun.z) * (1.0 - shadow);
  vec3 amb = mix(vec3(0.16, 0.17, 0.2), mix(vec3(0.78), uSky, 0.25), day) * ao;
  vec3 col = c * (amb + uSunCol * ndl * 0.7);
  // His Sun, hemisphere and baked sky on the ground, the
  // Sun's shadow cascades over it (the kerb's own shadow stays)
  if (uRl > 0.5) { float lit = rlShadow(vPos, n, 1.0) * (1.0 - shadow); col = c * rlLight(n, max(dot(n, L), 0.0), lit, ao); ndl = max(dot(n, L), 0.0) * step(0.0, uSun.z) * lit; }
  vec3 H = normalize(L + V);
  float a = r * r, a2 = a * a;
  float nh = max(dot(n, H), 0.0), vh = max(dot(V, H), 0.0), nv = max(dot(n, V), 1e-3);
  float dd = nh * nh * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159 * dd * dd);
  float F = 0.04 + 0.96 * pow(clamp(1.0 - vh, 0.0, 1.0), 5.0);
  // Smith's height-correlated visibility (Heitz 2014) instead of 1 / (4 L.H^2), which blew up with the Sun at 3
  // degrees (the white footway of the golden hour); capped so a grazing sheen stays a sheen.
  float Vis = 0.5 / (ndl * sqrt(nv * nv * (1.0 - a2) + a2) + nv * sqrt(ndl * ndl * (1.0 - a2) + a2) + 1e-4);
  float spec = min(D * Vis * F * ndl, 1.5);
  col += uSunCol * spec * gloss * uGloss * 0.6;
  // The sky in the asphalt at a grazing view (Fresnel of the view), faint.
  float fv = pow(clamp(1.0 - dot(n, V), 0.0, 1.0), 5.0);
  // (fx.realismLight: the baked sky along the mirrored view, blurred by the surface's roughness)
  col = mix(col, uRl > 0.5 ? rlEnvD(reflect(-V, n), r) : uSky * day + vec3(0.04) * uNight, fv * 0.25 * (1.0 - r) * gloss);
  return col;
}
${fe}
// fx.realismMax: the sky in a wet ground (a pool fully, a damp stain partly, the film barely), by water's Fresnel.
vec3 wetSky(vec3 col, vec3 m) {
  vec3 V = normalize(uEye - vPos);
  return mix(col, uRl > 0.5 ? rlEnvD(reflect(-V, vec3(0.0, 0.0, 1.0)), 0.05) : uSky * (1.0 - uNight) + vec3(0.04) * uNight, rmWetMirror(V.z, m));
}
// The mirrored lights at this fragment's own place on the screen (Reflector's sampling), stretched a little down the
// screen as a rough mirror does, times the wetness of the spot (1 - roughness).
vec3 mirrorLight(float rough) {
  if (uMirror.z <= 0.0) return vec3(0.0);
  // On wet asphalt a light is not a sharp mirrored image but a long vertical streak (the micro-ripples spread it along
  // the view). 12 taps up the screen, falling off with distance, the streak longer where the spot is rougher; a hair
  // of sideways spread so it is not a hard line.
  vec2 uv = gl_FragCoord.xy * uMirror.xy;
  float len = mix(40.0, 160.0, clamp(rough, 0.0, 1.0));
  vec3 r = vec3(0.0); float wsum = 0.0;
  for (int i = 0; i < 12; i++) {
    float f = float(i) / 11.0;
    float w = exp(-3.0 * f);
    float side = (fract(sin(dot(gl_FragCoord.xy + float(i), vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 3.0;
    r += texture2D(uMirrorTex, uv + vec2(side * uMirror.x, f * len * uMirror.y)).rgb * w;
    wsum += w;
  }
  r /= wsum;
  return r * (1.0 - 0.6 * clamp(rough, 0.0, 1.0)) * uMirror.z;
}
float fadeOut() {
  float d = length(vPos.xy - uEye.xy);
  return uFade * (1.0 - smoothstep(uRange * 0.7, uRange, d));
}
`, he = `
uniform vec3 uAsphalt;
uniform vec3 uPaint;
${me}
${Z}
float bit(float v, float b) { return mod(floor(v / b), 2.0); }
// A painted line of 'w' metres centred at x = 0, dashed (period, duty) along u, or solid with period 0.
float paintLine(float x, float w, float u, float period, float duty) {
  float px = max(fwidth(x), 1e-4);
  float ww = max(w, 1.5 * px);
  float cov = clamp((ww * 0.5 - abs(x)) / px + 0.5, 0.0, 1.0) * (w / ww);
  if (period > 0.0) cov *= filteredPulse(u / period, 0.0, duty, fwidth(u) / period);
  return cov;
}
void main() {
  float u = vRoad.x, across = vRoad.y;
  float W = vLine.x, halfW = W * 0.5, marks = vLine.z, seed = vLine.w;
  vec2 p = vec2(u, across) + seed * 917.0;
  float px = max(fwidth(u), fwidth(across));
  // The aggregate and the blotches: five octaves from 2 cm to 7 m, each faded to its mean once under a few pixels.
  float g = octave(p, 45.0, px) * 0.9 + octave(p, 11.0, px) * 0.6 + octave(p, 2.7, px) * 0.35 + octave(p, 0.6, px) * 0.4 + octave(p, 0.14, px) * 0.5;
  vec3 c = uAsphalt * (1.0 + 0.22 * g);
  float rough = 0.62 - 0.08 * g;
  // The wheel tracks: two per lane (the lanes of roads.ts laneLayout), darker and polished.
  float lanes = max(1.0, floor((halfW - 0.5) / 2.75));
  float laneW = (halfW - 0.5) / lanes;
  float acr = abs(across) - 0.5;
  float inLane = mod(max(acr, 0.0), laneW) - laneW * 0.5;
  // Squared by hand: GLSL pow of a negative base is undefined in GLSL (NaN on some drivers: black pixels).
  float ta = (inLane - 0.85) / 0.32, tb = (inLane + 0.85) / 0.32;
  float track = (exp(-ta * ta) + exp(-tb * tb)) * step(0.0, acr) * uWear;
  c *= 1.0 - 0.1 * track;
  rough -= 0.2 * track;
  // Patches: now and then a lane's stretch relaid (darker, smoother, a lighter seam).
  float cell = floor((u + seed * 53.0) / 13.0);
  float ph = h21(vec2(cell, seed * 7.0));
  float side = sign(across + 1e-3);
  if (ph > 0.8 && uWear > 0.0 && side == (h21(vec2(cell, 3.0)) > 0.5 ? 1.0 : -1.0)) {
    float u0 = cell * 13.0 - seed * 53.0 + 2.0 + 3.0 * h21(vec2(cell, 5.0));
    float len = 2.5 + 4.0 * h21(vec2(cell, 9.0));
    float a0 = 0.4, a1 = min(halfW - 0.2, 0.4 + laneW);
    float du = min(u - u0, u0 + len - u), da = min(abs(across) - a0, a1 - abs(across));
    float inside = step(0.0, du) * step(0.0, da);
    float seam = inside * (1.0 - smoothstep(0.0, 0.06 + px, min(du, da)));
    c = mix(c, c * 0.82, inside * uWear);
    rough -= 0.08 * inside;
    c = mix(c, c * 1.25, seam * 0.6 * uWear);
  }
  // Cracks: thin dark lines on an iso-line of a noise, only where a second noise says so (sparse), faded far away.
  float cn = vnoise(p * 0.8) * 0.65 + vnoise(p * 2.3) * 0.35;
  float cw = 0.01 + px;
  float crack = (1.0 - smoothstep(0.0, cw, abs(cn - 0.55))) * smoothstep(0.72, 0.86, vnoise(p * 0.11 + 4.0)) * (1.0 - smoothstep(0.02, 0.08, px));
  c *= 1.0 - 0.25 * crack * uWear;
  // fx.realismMax (after slop-newyork, MIT): the sealed cracks, glossy black bands over the wider cracks,
  // and the oil drips, satin blots a hand or two across; both on the ground's own coordinates.
  vec2 gw = vPos.xy + uRmOrigin;
  if (uRmTar > 0.0) { float tar = rmTarSnakes(gw, px) * uRmTar; c *= 1.0 - ${i.tarDark.toFixed(2)} * tar; rough -= ${i.tarGloss.toFixed(2)} * tar; }
  if (uRmOil > 0.0) { float oil = rmOilDrip(gw, px) * uRmOil; c *= 1.0 - ${i.oilDark.toFixed(2)} * oil; rough -= ${i.oilGloss.toFixed(2)} * oil; }
  // The kerb's shadow on the asphalt (the Sun behind the kerb) and its contact darkening at the foot.
  vec2 left = vec2(-vDir.y, vDir.x);
  vec2 outDir = left * side;
  float toward = dot(uSun.xy, outDir);
  float kerbLen = (uSun.z > 0.0 && toward > 0.0) ? min(3.0, uKerb * toward / max(uSun.z, 0.02)) : 0.0;
  float x = halfW - abs(across);
  float shadow = (1.0 - smoothstep(kerbLen - 0.04 - px, kerbLen + 0.06 + px, x)) * step(0.001, kerbLen) * step(0.0, vLine.y - 0.01);
  float ao = 1.0 - 0.3 * exp(-x / 0.12) * step(0.01, vLine.y);
  // The markings, by the rules of core/street.ts streetLayers (no new one): worn paint.
  float paint = 0.0;
  // Town dashes (DASH: 3 m on, 6 m off), continuous in the curves and by the junctions (bit 8, per
  // segment, core/street-surface.ts centreSolid).
  float period = bit(marks, 8.0) > 0.5 ? 0.0 : ${(h.on + h.off).toFixed(1)}, duty = ${(h.on / (h.on + h.off)).toFixed(4)};
  if (bit(marks, 1.0) > 0.5) paint = max(paint, paintLine(across, 0.15, u, period, duty));
  if (bit(marks, 2.0) > 0.5) paint = max(paint, paintLine(abs(across) - halfW * 0.5, 0.12, u, period, duty));
  if (bit(marks, 4.0) > 0.5) paint = max(paint, paintLine(abs(across) - (halfW - 0.3), 0.12, u, 0.0, 0.0));
  paint *= 1.0 - uWear * (0.25 + 0.35 * smoothstep(0.35, 0.75, vnoise(p * 3.0))) - 0.3 * track * uWear;
  c = mix(c, uPaint, clamp(paint, 0.0, 1.0));
  rough = mix(rough, 0.5, paint);
  // fx.realismMax (after slop-newyork, MIT, roadWetMasks): damp stains, then pools that grow and merge as the
  // wetness rises, a film over all; the water darkens the asphalt, smooths it and mirrors the sky.
  vec3 wet = vec3(0.0); float roughMin = 0.25;
  if (uRmWet > 0.0) { wet = rmWetMasks(rmPuddleField(gw), uRmWet, 0.0); c *= rmWetDark(wet); rough = rmWetRough(rough, wet); roughMin = mix(0.25, 0.1, max(wet.y, wet.x * 0.5)); }
  vec3 col = shade(c, vec3(0.0, 0.0, 1.0), clamp(rough, roughMin, 0.8), ao, shadow, 1.0);
  if (uRmWet > 0.0) { col = wetSky(col, wet); col += mirrorLight(rough); }
  float a = fadeOut();
  gl_FragColor = vec4(col * a, a);
}`, ge = `
uniform vec3 uFootway;
uniform vec3 uKerbCol;
uniform float uSlab;
${me}
${ae}
void main() {
  float u = vRoad.x, across = vRoad.y, up = vRoad.z;
  float halfW = vLine.x * 0.5, seed = vLine.w;
  float e = abs(across) - halfW;                 // metres from the kerb's face, onto the footway
  float px = max(fwidth(u), fwidth(e));
  vec2 p = vec2(u, e) + seed * 613.0;
  vec3 n = normalize(vN);
  vec3 c; float rough; float ao = 1.0;
  float speck = octave(p, 60.0, px) * 0.8 + octave(p, 9.0, px) * 0.5 + octave(p, 1.3, px) * 0.4;
  if (n.z < 0.5) {
    // The kerb's face: granite, darker at its foot.
    c = uKerbCol * (0.92 + 0.25 * speck);
    rough = 0.55;
    ao = 0.75 + 0.25 * smoothstep(0.0, uKerb, up);
  } else if (e < 0.18) {
    // The kerb's top (18 cm of granite) and the light line on its arris.
    c = uKerbCol * (1.0 + 0.25 * speck);
    rough = 0.5;
    float arris = 1.0 - smoothstep(0.0, 0.02 + px, e);
    c += arris * 0.08;
    c *= 1.0 - 0.35 * joints(u, 1.0, 0.008);
  } else {
    // Slabs of uSlab metres with antialiased joints; each slab its own tone, a weathering over all.
    float s = uSlab;
    vec2 q = vec2(u, e - 0.18);
    vec2 id = floor(q / s);
    float tone = (h21(id + seed) - 0.5) * 0.09 * cells(s, q);
    float j = max(joints(q.x, s, 0.008), joints(q.y, s, 0.008));
    c = uFootway * (1.0 + tone + 0.18 * speck + 0.1 * octave(p, 0.25, px) * uWear);
    c *= 1.0 - 0.38 * j;
    rough = 0.7;
    // fx.realismMax (after slop-newyork, MIT): flattened gum, a dark fresh blob here and there, grey ghosts of older ones
    if (uRmGum > 0.0) { vec2 gum = rmGum(vPos.xy + uRmOrigin, px, uRmGum); c = rmGumColour(c, gum); rough -= 0.25 * gum.x; }
    ao = 1.0 - 0.15 * exp(-(e - 0.18) / 0.05);
  }
  // fx.realismMax: the flags after the rain (their own field; they drain better than the carriageway)
  vec3 wet = vec3(0.0); float gloss = 0.15;
  if (uRmWet > 0.0 && n.z > 0.5) {
    wet = rmWetMasks(rmWalkField(vPos.xy + uRmOrigin), uRmWet, ${i.walkDrainage.toFixed(2)});
    wet.y *= smoothstep(0.5, 0.9, n.z);
    c *= mix(1.0, ${i.dampDark.toFixed(2)}, max(wet.x, wet.y)) * mix(1.0, ${i.filmDark.toFixed(2)}, wet.z);
    rough = mix(mix(rough, rough * ${(.55 / .9).toFixed(4)}, max(wet.z, wet.x * 0.7)), 0.2, wet.y);
    gloss = mix(0.15, 1.0, max(wet.y, wet.z * 0.4));
  }
  vec3 col = shade(c, n, rough, ao, 0.0, gloss);
  if (uRmWet > 0.0) col = wetSky(col, vec3(0.0, wet.y, wet.z * 2.0));
  float a = fadeOut();
  gl_FragColor = vec4(col * a, a);
}`;
function $(e, t) {
	return e.setStyle(t, N);
}
var _e = [
	[
		"positions",
		"position",
		3
	],
	[
		"normals",
		"normal",
		3
	],
	[
		"road",
		"aRoad",
		3
	],
	[
		"line",
		"aLine",
		4
	],
	[
		"dir",
		"aDir",
		2
	]
], ve = class {
	id = "three:street-surface";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new M();
	camera = new z();
	origin = new V();
	look = { ...s };
	common = {
		uEye: { value: new L(0, 0, 1e4) },
		uSun: { value: new L(.3, -.5, .8).normalize() },
		uSunCol: { value: new j(1, .96, .9) },
		uSky: { value: $(new j(), "#c9d6e3") },
		uNight: { value: 0 },
		uFade: { value: 0 },
		uRange: { value: s.range },
		uKerb: { value: s.kerbHeight },
		uWear: { value: 1 },
		uGloss: { value: 1 },
		uRmWet: { value: 0 },
		uRmTar: { value: 0 },
		uRmOil: { value: 0 },
		uRmGum: { value: 0 },
		uRmOrigin: { value: new R(0, 0) },
		uMirrorTex: { value: null },
		uMirror: { value: new L(0, 0, 0) },
		...le()
	};
	roadUniforms = {
		...this.common,
		uAsphalt: { value: new j() },
		uPaint: { value: new j() }
	};
	walkUniforms = {
		...this.common,
		uFootway: { value: new j() },
		uKerbCol: { value: new j() },
		uSlab: { value: .5 }
	};
	blend = {
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		side: 2
	};
	walkMaterial = new P({
		vertexShader: pe,
		fragmentShader: ge,
		uniforms: this.walkUniforms,
		...this.blend
	});
	roadMaterial = new P({
		vertexShader: pe,
		fragmentShader: he,
		uniforms: this.roadUniforms,
		...this.blend
	});
	walk;
	road;
	built = null;
	roadIndex;
	toLocal;
	lanesUrl = "";
	lanesFile = null;
	source;
	constructor(e, t) {
		this.source = e, this.setLook(t);
	}
	setLook(t) {
		let n = {
			...s,
			...t
		}, r = n.kerbHeight !== this.look.kerbHeight || n.range !== this.look.range || n.walkWidth !== this.look.walkWidth || JSON.stringify(n.roundabouts) !== JSON.stringify(this.look.roundabouts) || JSON.stringify(n.profiles) !== JSON.stringify(this.look.profiles);
		this.look = n;
		let i = this.look;
		this.common.uRange.value = i.range, this.common.uKerb.value = i.kerbHeight, this.common.uWear.value = i.wear, this.common.uGloss.value = i.gloss, $(this.roadUniforms.uAsphalt.value, i.asphalt), $(this.roadUniforms.uPaint.value, i.paint), $(this.walkUniforms.uFootway.value, i.footway), $(this.walkUniforms.uKerbCol.value, i.kerb), this.walkUniforms.uSlab.value = Math.max(.1, i.slab), X(this.look.profiles, this.look.roundabouts), this.look.lanes && this.lanesUrl !== this.look.lanes ? (this.lanesUrl = this.look.lanes, q(e(this.look.lanes)).then((e) => {
			this.lanesFile = e, this.built = null, this.map?.triggerRepaint();
		})) : this.look.lanes || (this.lanesUrl = "", this.lanesFile = null), r && (this.built = null), this.map?.triggerRepaint();
	}
	setMax(e) {
		this.max = {
			...o,
			...e
		};
		let t = n(this.max);
		this.common.uRmWet.value = r(this.max, this.weather), this.common.uRmTar.value = t.tar, this.common.uRmOil.value = t.oil, this.common.uRmGum.value = t.gum, this.map?.triggerRepaint();
	}
	max = { ...o };
	weather = null;
	setWeather(e) {
		this.weather = e;
		let t = r(this.max, e);
		t !== this.common.uRmWet.value && (this.common.uRmWet.value = t, this.map?.triggerRepaint());
	}
	setSun(e, t, n) {
		this.common.uSun.value.set(e[0], e[1], e[2]).normalize();
		let r = Math.asin(Math.max(-1, Math.min(1, e[2]))) * 180 / Math.PI, i = Math.max(0, Math.min(1, (r + 1) / 6)), a = Math.max(0, Math.min(1, (r - 2) / 30));
		$(this.common.uSunCol.value, "#ff9d55").lerp($(new j(), "#fff2dc"), a).multiplyScalar(1.5 * i), this.common.uNight.value = Math.max(0, Math.min(1, t)), n && $(this.common.uSky.value, n), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = W(e, t);
		for (let t of [
			this.common,
			this.roadUniforms,
			this.walkUniforms
		]) ue(t, e);
		e.on("idle", this.onIdle), this.offPark = D(() => {
			this.built = null, this.build(), this.map?.triggerRepaint();
		});
	}
	offPark;
	onRemove() {
		this.offPark?.(), this.offPark = void 0, this.map?.off("idle", this.onIdle);
		for (let e of [this.walk, this.road]) e?.geometry.dispose();
		this.walkMaterial.dispose(), this.roadMaterial.dispose(), G(this.renderer), this.renderer = void 0;
	}
	onIdle = () => {
		this.map && this.map.getZoom() >= this.look.fromZoom - .5 && (this.built = null, this.build(), this.map.triggerRepaint());
	};
	needsBuild(e) {
		if (!this.built) return !0;
		let t = e.getCenter(), n = (t.lat - this.built.lat) * 111320, r = (t.lng - this.built.lng) * 111320 * Math.cos(t.lat * Math.PI / 180);
		return Math.hypot(r, n) > this.look.range / 3;
	}
	build() {
		let e = this.map;
		if (!e || !e.getSource(this.source)) return;
		let n = e.getCenter(), r = !!e.getTerrain(), i = C(e), o = `${n.lng.toFixed(5)},${n.lat.toFixed(5)},${S(i)}`;
		if (this.built?.key === o && !this.groundMoved(e)) return;
		let s = re(n, this.origin);
		this.common.uRmOrigin.value.fromArray(a(n.lng, n.lat));
		let h = this.look.range, g = h * h, D = [], j = /* @__PURE__ */ new Set(), M = 0, N = A(e, this.source, "transportation"), P = /* @__PURE__ */ new Map(), F = (e) => `${e[0].toFixed(6)},${e[1].toFixed(6)}`;
		for (let e of N) if (t[String(e.properties?.class ?? "")]) for (let t of O(e.geometry)) t.forEach((e, n) => {
			let r = F(e);
			P.set(r, (P.get(r) ?? 0) + (n === 0 || n === t.length - 1 ? 1 : 2));
		});
		let I = Object.keys(e.getStyle().sources).find((e) => e.endsWith("/buildings")), L = [];
		if (I && this.look.walkWidth > 0) {
			let t = (h + 60) * (h + 60);
			for (let n of A(e, I, "buildings")) for (let e of k(n.geometry)) {
				let n = (e[0] ?? []).map(([e, t]) => s(e, t));
				n.length > 2 && n.some(([e, n]) => e * e + n * n < t) && L.push(n);
			}
		}
		let R = L.length ? new _(L) : null, z = e.getLayer("fx:sidewalks") ? Object.keys(e.getStyle().sources).find((e) => e.endsWith("/blocks")) : void 0, B = [];
		if (z) for (let t of A(e, z, "sidewalks")) for (let e of k(t.geometry)) B.push((e[0] ?? []).map(([e, t]) => s(e, t)));
		let V = B.length ? new y(B) : null, H = T(), U = E(H);
		for (let a of N) {
			let o = String(a.properties?.class ?? ""), l = (() => {
				let e = O(a.geometry)[0];
				return e && J(o, e)?.width || t[o];
			})();
			if (!l || o === "service" || a.properties?.brunnel === "tunnel" || a.properties?.brunnel === "bridge") continue;
			let d = a.properties?.oneway === 1, p = (o !== "service" && (!d || l >= 7 && o !== "minor") ? f.centre : 0) | (b.includes(o) ? f.lanes : 0) | (x.includes(o) ? f.edges : 0);
			for (let t of O(a.geometry).flatMap((e) => w(i, e))) {
				let i = t[0];
				if (!i) continue;
				let d = `${i[0].toFixed(6)},${i[1].toFixed(6)},${t.length}`;
				if (j.has(d) || (j.add(d), U && t.some(([e, t]) => e >= U[0] && e <= U[2] && t >= U[1] && t <= U[3]) && ne({
					coords: t,
					service: a.properties?.service
				}, H))) continue;
				let m = t.map(([e, t]) => ({
					ll: [e, t],
					xy: s(e, t)
				})), h = m.map(({ xy: e }) => e[0] * e[0] + e[1] * e[1] < g), _ = h.indexOf(!0), v = h.lastIndexOf(!0);
				if (_ < 0) continue;
				let y = m.slice(Math.max(0, _ - 1), Math.min(m.length, v + 2)), b = ee(y.map((e) => e.ll), 6 / 111320), x = b.map(([e, t]) => s(e, t)), S = Math.max(0, this.look.walkWidth), C, w;
				if (r) {
					C = [], w = [];
					let t = l / 2 + S, r = 1 / (111320 * Math.cos(n.lat * Math.PI / 180)), i = 1 / 111320;
					for (let n = 0; n < b.length; n++) {
						let a = x[Math.max(0, n - 1)], o = x[Math.min(x.length - 1, n + 1)], s = Math.hypot(o[0] - a[0], o[1] - a[1]) || 1, c = -(o[1] - a[1]) / s, l = (o[0] - a[0]) / s, u = b[n], d = e.queryTerrainElevation(u);
						d ?? M++, C.push(d ?? 0), w.push([e.queryTerrainElevation([u[0] + c * t * r, u[1] + l * t * i]) ?? d ?? 0, e.queryTerrainElevation([u[0] - c * t * r, u[1] - l * t * i]) ?? d ?? 0]);
					}
				}
				let T = p & f.centre ? c(x, b.map((e) => (P.get(F(e)) ?? 0) >= 3)) : void 0, E = o === "motorway" || o === "trunk" ? 0 : S, O = J(o, t) ? {
					hw: x.map(() => l / 2),
					left: x.map(() => E),
					right: x.map(() => E)
				} : u(x, l / 2, E, R, .1, V);
				D.push({
					coords: x,
					z: C,
					zSide: w,
					width: l,
					footway: E,
					marks: p,
					seed: te(d),
					solid: T,
					hw: O.hw,
					walkL: O.left,
					walkR: O.right
				});
			}
			if (D.length > 1500) break;
		}
		let W = D, G = [], q = this.lanesFile;
		if (q) {
			let t = /* @__PURE__ */ new Map();
			for (let e of K(q, s).values()) {
				let n = Y(e);
				for (let e = 0; e < n.length - 1; e++) {
					let r = [
						n[e][0],
						n[e][1],
						n[e + 1][0],
						n[e + 1][1]
					];
					for (let e = Math.floor(Math.min(r[0], r[2]) / 20) - 1; e <= Math.floor(Math.max(r[0], r[2]) / 20) + 1; e++) for (let n = Math.floor(Math.min(r[1], r[3]) / 20) - 1; n <= Math.floor(Math.max(r[1], r[3]) / 20) + 1; n++) {
						let i = `${e}:${n}`, a = t.get(i);
						a ? a.push(r) : t.set(i, [r]);
					}
				}
			}
			let n = (e) => (t.get(`${Math.floor(e[0] / 20)}:${Math.floor(e[1] / 20)}`) ?? []).some(([t, n, r, i]) => {
				let a = r - t, o = i - n, s = a * a + o * o || 1, c = Math.max(0, Math.min(1, ((e[0] - t) * a + (e[1] - n) * o) / s));
				return Math.hypot(t + c * a - e[0], n + c * o - e[1]) < 8;
			});
			W = W.filter((e) => e.coords.filter(n).length < e.coords.length / 2);
			let i = Math.max(0, this.look.walkWidth), a = (t, n) => r ? e.queryTerrainElevation([t, n]) ?? 0 : 0;
			for (let e of K(q, s).values()) {
				if (e.length < .5) continue;
				let t = Y(e), n = ie(e.lane), r = e.lane.role === "traffic" && e.shift !== 0;
				W.push({
					coords: t,
					z: e.lane.coords.map(([e, t]) => a(e, t)),
					width: e.width,
					footway: n ? i : 0,
					marks: r ? f.edges : 0,
					seed: e.id.length * .137 % 1,
					hw: t.map(() => e.width / 2),
					walkL: t.map(() => 0),
					walkR: t.map(() => n ? i : 0)
				});
			}
			for (let e of q.junctions) {
				if (e.coords.length < 3) continue;
				let t = e.coords.map(([e, t]) => s(e, t)), n = t.reduce((e, t) => e + t[0], 0) / t.length, r = t.reduce((e, t) => e + t[1], 0) / t.length;
				G.push({
					x: n,
					y: r,
					z: a(...e.coords[0]),
					ring: t,
					zRing: e.coords.map(([e, t]) => a(e, t)),
					ramp: !1
				});
			}
		}
		for (let t of q ? [] : this.look.roundabouts ?? []) {
			let [i, a] = s(t.at[0], t.at[1]);
			if (i * i + a * a > g) continue;
			let o = 111320 * Math.cos(n.lat * Math.PI / 180);
			W = d(W, {
				x: i,
				y: a,
				r: t.r,
				hw: t.hw
			}, (n, s) => r ? e.queryTerrainElevation([t.at[0] + (n - i) / o, t.at[1] + (s - a) / 110540]) ?? 0 : 0);
		}
		let X = [...l(W), ...G], Z = v(p(W, X), this.look.kerbHeight, X);
		this.walk = this.mesh(this.walk, Z.walk, this.walkMaterial, 0), this.road = this.mesh(this.road, Z.road, this.roadMaterial, 1), this.roadIndex = m(Z.road.positions), this.toLocal = s, this.built = {
			lng: n.lng,
			lat: n.lat,
			key: o,
			ground: r ? e.queryTerrainElevation(n) ?? null : 0,
			missing: M
		};
	}
	heightAt(e, t) {
		let n = this.map;
		if (!n || !this.roadIndex || !this.toLocal || !this.road || n.getZoom() < this.look.fromZoom - .5 || this.built && this.built.ground === null && n.getTerrain()) return null;
		let [r, i] = this.toLocal(e, t);
		return g(this.roadIndex, r, i);
	}
	groundMoved(e) {
		let t = this.built;
		if (!t || !e.getTerrain()) return !1;
		let n = e.queryTerrainElevation([t.lng, t.lat]) ?? null;
		return n === null ? !1 : t.ground === null || Math.abs(n - t.ground) > .25;
	}
	mesh(e, t, n, r) {
		let i = new I();
		for (let [e, n, r] of _e) i.setAttribute(n, new B(t[e], r));
		if (e) return e.geometry.dispose(), e.geometry = i, e;
		let a = new F(i, n);
		return a.frustumCulled = !1, a.renderOrder = r, this.scene.add(a), a;
	}
	render(e, t) {
		let n = this.map;
		if (!this.renderer || !n || t.defaultProjectionData.projectionTransition > .01) return;
		let r = n.getZoom(), i = this.look.fromZoom;
		if (r < i - .5 || ((this.needsBuild(n) || this.groundMoved(n)) && (this.built && (this.built.key = ""), this.build()), !this.road) || (this.common.uMirrorTex.value = Q.texture, this.common.uMirror.value.set(1 / Q.width, 1 / Q.height, Q.texture ? Q.strength : 0), this.built && this.built.ground === null && n.getTerrain())) return;
		let a = Math.max(0, Math.min(1, (r - (i - .5)) / .5));
		this.common.uFade.value = a * a * (3 - 2 * a), H(this.camera, t, this.origin), oe(this.common, this.camera), de(n, this.origin, this.common), U(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { ve as StreetSurfaceLayer };
