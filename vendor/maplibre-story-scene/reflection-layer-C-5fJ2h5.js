import { t as e } from "./data-B5gVUXGp.js";
import { Ai as t, Di as n, Ei as r, Fi as i, Ii as a, Li as o, Mi as s, Ni as c, Oi as l, Pi as u, Ri as d, Yn as f, ar as p, cr as m, dr as h, ji as g, ki as _, lr as v, nr as y, or as b, pr as x, sr as ee, ur as te } from "./fx-BVC9kUCe.js";
import { t as S } from "./clouds-BjAXLTh6.js";
import { i as ne } from "./maplibre-gl-DSJk2B9l.js";
import { t as C } from "./motion-jNm3kfKg.js";
import { n as w, t as T } from "./anim-clock-CYCznRoQ.js";
import { m as re } from "./streets-CRbaab_m.js";
import { a as E, s as D } from "./quality-D_gPlJE4.js";
import { r as ie, t as O } from "./tiles-bIZonZFb.js";
import { At as k, B as ae, Cn as oe, D as A, Dn as j, Fn as M, Ht as N, I as P, J as F, On as I, P as L, Vt as R, Y as se, Z as z, b as ce, bt as le, dt as B, f as ue, it as V, jn as H, kn as de, kt as U, nr as W, or as G, qt as fe, rr as K, rt as pe, tr as q, un as J, vn as Y, wn as me, x as he, zt as X } from "./three.module-DNVJTf8V.js";
import { i as ge, r as _e, t as ve } from "./layer-camera-Bt6SLn8n.js";
import { n as ye, r as be } from "./renderers-B4sAkyYO.js";
import { t as xe } from "./frame-cap-iHRzfy7X.js";
import { t as Se } from "./building-pick-DRh2Zyyr.js";
import { n as Ce } from "./BufferGeometryUtils-CAH3mnWo.js";
import { n as we } from "./mirror-source-8snVjimD.js";
var Te = (e, t, n = .5) => ({
	w: Math.max(1, Math.round(e * n)),
	h: Math.max(1, Math.round(t * n))
});
function Ee(e, t, n) {
	let r = new Float64Array(n), i = new Float64Array(n), a = () => {
		for (let e = 1, t = 0; e < n; e++) {
			let a = n >> 1;
			for (; t & a; a >>= 1) t ^= a;
			if (t ^= a, e < t) {
				let n = r[e];
				r[e] = r[t], r[t] = n, n = i[e], i[e] = i[t], i[t] = n;
			}
		}
		for (let e = 2; e <= n; e <<= 1) {
			let t = e >> 1, a = Math.cos(2 * Math.PI / e), o = Math.sin(2 * Math.PI / e);
			for (let s = 0; s < n; s += e) {
				let e = 1, n = 0;
				for (let c = 0; c < t; c++) {
					let l = s + c, u = l + t, d = r[u] * e - i[u] * n, f = r[u] * n + i[u] * e;
					r[u] = r[l] - d, i[u] = i[l] - f, r[l] += d, i[l] += f;
					let p = e * a - n * o;
					n = e * o + n * a, e = p;
				}
			}
		}
	};
	for (let o = 0; o < 2; o++) for (let s = 0; s < n; s++) {
		for (let a = 0; a < n; a++) {
			let c = o === 0 ? s * n + a : a * n + s;
			r[a] = e[c], i[a] = t[c];
		}
		a();
		for (let a = 0; a < n; a++) {
			let c = o === 0 ? s * n + a : a * n + s;
			e[c] = r[a], t[c] = i[a];
		}
	}
}
function De(e) {
	let t = e | 0;
	return () => {
		t = t + 1831565813 | 0;
		let e = Math.imul(t ^ t >>> 15, 1 | t);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function Oe(e = 256, t = 49723857, n = 5, r = 56, i = .3) {
	let a = e * e, o = De(t), s = new Float64Array(a), c = new Float64Array(a);
	for (let e = 0; e < a; e++) {
		let t = Math.sqrt(-2 * Math.log(Math.max(o(), 1e-9))), n = 2 * Math.PI * o();
		s[e] = t * Math.cos(n), c[e] = t * Math.sin(n);
	}
	let l = new Float64Array(a), u = new Float64Array(a), d = new Float64Array(a), f = new Float64Array(a), p = Math.cos(i), m = Math.sin(i);
	for (let t = 0; t < e; t++) {
		let i = t < e / 2 ? t : t - e;
		for (let a = 0; a < e; a++) {
			let o = a < e / 2 ? a : a - e, h = Math.hypot(o, i);
			if (h < 1 || h > e / 2 - 2) continue;
			let g = (o * p + i * m) / h, _ = Math.sqrt((.22 + g * g) * Math.exp(-1.25 * (n / h) ** 2 - (h / r) ** 2)) / (h * h), v = t * e + a, y = (e - t) % e * e + (e - a) % e, b = (s[v] + s[y]) * _, x = (c[v] - c[y]) * _;
			d[v] = b, f[v] = x, l[v] = -o * x - i * b, u[v] = o * b - i * x;
		}
	}
	Ee(l, u, e), Ee(d, f, e);
	let h = 0, g = 0;
	for (let e = 0; e < a; e++) h += l[e] * l[e] + u[e] * u[e], g += d[e] * d[e];
	let _ = 1 / Math.sqrt(h / a), v = 1 / Math.sqrt(g / a), y = new Float32Array(a * 4);
	for (let e = 0; e < a; e++) {
		let t = l[e] * _, n = u[e] * _;
		y.set([
			t,
			n,
			t * t + n * n,
			d[e] * v
		], e * 4);
	}
	let b = [y];
	for (let t = e; t > 1; t >>= 1) {
		let e = t >> 1, n = new Float32Array(e * e * 4);
		for (let r = 0; r < e; r++) for (let i = 0; i < e; i++) for (let a = 0; a < 4; a++) {
			let o = (2 * r * t + 2 * i) * 4 + a;
			n[(r * e + i) * 4 + a] = .25 * (y[o] + y[o + 4] + y[o + t * 4] + y[o + t * 4 + 4]);
		}
		b.push(n), y = n;
	}
	return {
		n: e,
		levels: b
	};
}
var ke = [
	[
		61,
		0,
		.052
	],
	[
		23.3,
		1.93,
		.06
	],
	[
		8.7,
		4.07,
		.064
	],
	[
		3.3,
		2.71,
		.064
	]
], Ae = null;
function je() {
	if (Ae) return Ae;
	let e = Oe(), t = P.toHalfFloat, n = e.levels.map((n, r) => {
		let i = e.n >> r, a = new Uint16Array(n.length);
		for (let e = 0; e < n.length; e++) a[e] = t(n[e]);
		return {
			data: a,
			width: i,
			height: i
		};
	}), r = new L(n[0].data, e.n, e.n, Y, V);
	return r.mipmaps = n, r.wrapS = r.wrapT = oe, r.magFilter = U, r.minFilter = k, r.generateMipmaps = !1, r.anisotropy = 8, r.needsUpdate = !0, Ae = r, r;
}
var Me = `
float waterHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float waterNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(waterHash(i), waterHash(i + vec2(1.0, 0.0)), f.x), mix(waterHash(i + vec2(0.0, 1.0)), waterHash(i + vec2(1.0, 1.0)), f.x), f.y); }
// vec4(mean slope x, mean slope z, unresolved slope variance, 0): four layers of the baked sea, with wind patches
// drifting over it so the energy varies and the tiling never shows.
vec4 leanWaves(vec2 p) {
  p *= uWaveScale;
  float gustA = waterNoise(p * 0.0047 + vec2(uTime * 0.011, -uTime * 0.007));
  float gustB = waterNoise(p * 0.0135 + vec2(-uTime * 0.009, uTime * 0.013) + 31.7);
  float energy = mix(0.45, 1.3, smoothstep(0.18, 0.82, gustA * 0.62 + gustB * 0.38));
  vec2 slope = vec2(0.0);
  float variance = energy * energy * 0.0022; // capillary ripples, always under a pixel
  ${ke.map(([e, t, n]) => {
	let r = Math.cos(t), i = Math.sin(t), a = .8 * Math.sqrt(e / 9) / e;
	return `{ vec2 uv = vec2(p.x * ${r.toFixed(6)} - p.y * ${i.toFixed(6)}, p.x * ${i.toFixed(6)} + p.y * ${r.toFixed(6)}) / ${e.toFixed(2)} + vec2(${(Math.cos(.3) * a).toFixed(6)}, ${(Math.sin(.3) * a).toFixed(6)}) * uTime;
    vec4 smp = texture2D(uWaves, uv); float amp = energy * ${n.toFixed(4)};
    slope += vec2(smp.x * ${r.toFixed(6)} + smp.y * ${i.toFixed(6)}, smp.y * ${r.toFixed(6)} - smp.x * ${i.toFixed(6)}) * amp;
    variance += max(smp.z - dot(smp.xy, smp.xy), 0.0) * amp * amp; }`;
}).join("\n")}
  return vec4(slope, variance, 0.0);
}
vec4 g_waves; vec3 g_waterN;
`, Ne = () => Me;
function Pe(e, t, n = 1, r = "y") {
	let i = new fe({
		color: e,
		roughness: .2,
		metalness: .3
	}), a = r === "z" ? "vWaterPos.xy" : "vWaterPos.xz", o = r === "z" ? "vec3(-g_waves.x, -g_waves.y, 1.0)" : "vec3(-g_waves.x, 1.0, -g_waves.y)", s = {
		uWaves: { value: je() },
		uTime: t,
		uWaveScale: { value: n }
	};
	return i.onBeforeCompile = (e) => {
		Object.assign(e.uniforms, s), e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWaterPos;").replace("#include <project_vertex>", "#include <project_vertex>\nvWaterPos = (modelMatrix * vec4(transformed, 1.0)).xyz;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", `#include <common>\nuniform sampler2D uWaves; uniform float uTime; uniform float uWaveScale; varying vec3 vWaterPos;${Me}`).replace("#include <roughnessmap_fragment>", `g_waves = leanWaves(${a});
        g_waterN = normalize((viewMatrix * vec4(normalize(${o}), 0.0)).xyz);
        float roughnessFactor = clamp(pow(g_waves.z, 0.25), 0.08, 0.65);`).replace("#include <metalnessmap_fragment>", "float waterFresnel = pow(1.0 - clamp(dot(g_waterN, normalize(vViewPosition)), 0.0, 1.0), 5.0) * 0.98 + 0.02;\n        float metalnessFactor = clamp(waterFresnel * 1.6, 0.0, 0.9);").replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal = g_waterN;");
	}, i.customProgramCacheKey = () => `lean-water-${r}`, i;
}
function Fe(e, t) {
	let n = {
		uWaves: { value: je() },
		uTime: t,
		uWaveScale: { value: e.scale },
		uRefl: { value: null },
		uRes: { value: new q(1, 1) },
		uEye: { value: new W(0, 0, 1e3) },
		uSunDir: { value: new W(-.6, .3, .1).normalize() },
		uSkyTop: { value: new A() },
		uSkyHor: { value: new A() },
		uWater: { value: new A() },
		uSun: { value: new A() },
		uReflect: { value: 0 },
		uDistort: { value: 0 },
		uClouds: { value: 0 },
		uBlur: { value: 0 },
		uOpacity: { value: 1 },
		uRipple: { value: 0 },
		uRippleSize: { value: 1 },
		uShore: { value: 0 },
		uDebug: { value: 0 },
		uCalm: { value: 1 },
		uShallow: { value: new A("#7fc4c9") },
		uDepthRange: { value: 0 },
		uFoam: { value: 0 },
		uFoamW: { value: .4 },
		uWetAdd: { value: 0 },
		uAbsorb: { value: 0 },
		uTint: { value: 0 },
		uFlood: { value: 0 },
		uRamp0: { value: new A() },
		uRamp1: { value: new A() },
		uRamp2: { value: new A() },
		uRamp3: { value: new A() },
		uRampU: { value: new A() },
		uFloodAlpha: { value: new K(1, 1, 1, 1) },
		uFloodAlphaU: { value: 1 },
		uFloodP: { value: new K(0, 0, 0, 0) },
		uHm: { value: null },
		uHmBox: { value: new K(0, 0, 1, 1) },
		uHmSize: { value: new q(1, 1) },
		uHmOn: { value: 0 },
		uInvVP: { value: new X() },
		uTargetRes: { value: new q(1, 1) },
		uLevel: { value: 0 },
		uCloudOn: { value: 0 },
		uCloudCell: { value: S },
		uCloudCover: { value: 0 },
		uCloudAlt: { value: 1500 },
		uCloudSize: { value: 1200 },
		uCloudOpacity: { value: .5 },
		uCloudDrift: { value: 0 },
		uCloudWind: { value: 0 },
		uCloudOrigin: { value: new q() },
		uCloudColor: { value: new A("#ffffff") }
	};
	return Ie(n, e), n;
}
function Ie(e, t) {
	e.uWaveScale.value = t.scale, e.uSkyTop.value.set(t.skyTop), e.uSkyHor.value.set(t.skyHorizon), e.uWater.value.set(t.color), e.uSun.value.set(t.sun), e.uReflect.value = t.reflect, e.uDistort.value = t.distortion, e.uClouds.value = t.clouds, e.uBlur.value = t.blur, e.uOpacity.value = t.opacity, e.uRipple.value = t.ripple, e.uRippleSize.value = Math.max(.05, t.rippleSize), e.uShore.value = Math.max(0, t.shoreFade), e.uDebug.value = t.debug === "target" ? 1 : t.debug === "alpha" ? 2 : 0, e.uWetAdd.value = Math.min(.5, Math.max(0, t.wetAdd ?? 0)), e.uAbsorb.value = Math.max(0, t.absorb ?? 0), e.uShallow.value.set(t.shallow ?? "#7fc4c9"), e.uDepthRange.value = Math.max(0, t.depthRange ?? 0), e.uFoam.value = Math.min(1, Math.max(0, t.foam ?? 0)), e.uFoamW.value = Math.max(.05, t.foamWidth ?? .4), e.uCalm.value = Math.min(1, Math.max(0, t.calm ?? 1)), e.uTint.value = Math.min(1, Math.max(0, t.extent?.depthTint ?? 0));
	let n = t.extent ? t.flood ?? null : null;
	e.uFlood.value = +!!n, n && ([
		e.uRamp0,
		e.uRamp1,
		e.uRamp2,
		e.uRamp3,
		e.uRampU
	].forEach((e, t) => e.value.set(n.ramp[t])), e.uFloodAlpha.value.set(n.alpha[0], n.alpha[1], n.alpha[2], n.alpha[3]), e.uFloodAlphaU.value = n.alpha[4], e.uFloodP.value.set(n.reflectBase, n.reflect, n.reflectMax, n.glint));
}
function Le(e, t, n) {
	let r = !!t && t.mode !== "off" && t.coverage > 0;
	e.uCloudOn.value = +!!r, t && (e.uCloudCover.value = t.coverage, e.uCloudAlt.value = t.altitude, e.uCloudSize.value = t.size, e.uCloudOpacity.value = t.opacity, e.uCloudDrift.value = t.drift, e.uCloudWind.value = t.wind * Math.PI / 180, e.uCloudColor.value.set(t.color || n));
}
function Re(e, t, n) {
	let r = t * Math.PI / 180, i = Math.max(2, n) * Math.PI / 180;
	e.uSunDir.value.set(Math.sin(r) * Math.cos(i), Math.cos(r) * Math.cos(i), Math.sin(i)).normalize();
}
var ze = "\nuint cloudU(int v) { return v >= 0 ? uint(v) : (0u - uint(-v)); }\nfloat cloudHash(int i, int j, int salt) {\n  uint h = cloudU(i) * 374761393u + cloudU(j) * 668265263u + cloudU(salt) * 2246822519u;\n  h = (h ^ (h >> 13)) * 1274126177u;\n  return float(h ^ (h >> 16)) / 4294967296.0;\n}\n// p in the cloud layer's local metres; 0..1 how much cloud covers that point of the deck.\nfloat cloudField(vec2 p, float t) {\n  float dx = sin(uCloudWind) * uCloudDrift * t, dy = cos(uCloudWind) * uCloudDrift * t;\n  int ci = int(floor(p.x / uCloudCell)), cj = int(floor(p.y / uCloudCell));\n  float dens = 0.0;\n  for (int di = -1; di <= 1; di++) for (int dj = -1; dj <= 1; dj++) {\n    int i = ci + di, j = cj + dj;\n    if (cloudHash(i, j, 1) > uCloudCover) continue;\n    vec2 c = vec2(float(i) * uCloudCell + mod(cloudHash(i, j, 2) * uCloudCell + dx, uCloudCell), float(j) * uCloudCell + mod(cloudHash(i, j, 3) * uCloudCell + dy, uCloudCell));\n    float size = uCloudSize * (0.6 + 0.8 * cloudHash(i, j, 5));\n    float d = length(p - c) / (size * 0.55);\n    dens = max(dens, smoothstep(1.0, 0.3, d) * uCloudOpacity * (0.7 + 0.3 * cloudHash(i, j, 6)));\n  }\n  return clamp(dens * 1.6, 0.0, 1.0);\n}";
function Be(e) {
	return new I({
		depthTest: !1,
		depthWrite: !1,
		transparent: !1,
		uniforms: e,
		vertexShader: "void main() { gl_Position = vec4(position.xy, 0.9999, 1.0); }",
		fragmentShader: `
      uniform mat4 uInvVP; uniform vec2 uTargetRes; uniform vec3 uEye; uniform float uLevel; uniform float uTime;
      uniform vec3 uSkyTop; uniform vec3 uSkyHor; uniform vec3 uSun; uniform vec3 uSunDir; uniform float uClouds;
      uniform float uCloudOn; uniform float uCloudCell; uniform float uCloudCover; uniform float uCloudAlt; uniform float uCloudSize;
      uniform float uCloudOpacity; uniform float uCloudDrift; uniform float uCloudWind; uniform vec2 uCloudOrigin; uniform vec3 uCloudColor;
      uniform sampler2D uWaves; uniform float uWaveScale;
      ${Ne()}
      ${ze}
      float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * waterNoise(p); p *= 2.03; a *= 0.5; } return s; }
      void main() {
        vec2 ndc = (gl_FragCoord.xy / uTargetRes) * 2.0 - 1.0;
        vec4 f = uInvVP * vec4(ndc, 1.0, 1.0);
        vec3 d = normalize(f.xyz / f.w - uEye);
        // Where the ray meets the water's plane; above the horizon the sky of that direction is painted anyway.
        float tt = d.z < -1e-4 ? (uLevel - uEye.z) / d.z : -1.0;
        vec2 hit = tt > 0.0 ? uEye.xy + d.xy * tt : uEye.xy;
        vec3 r = vec3(d.x, d.y, abs(d.z));
        float up = clamp(r.z, 0.0, 1.0);
        vec3 sky = mix(uSkyHor, uSkyTop, pow(up, 0.6));
        // The cloud deck where the mirrored ray meets it (the same field as the cloud layer's, or the streaks).
        vec2 deck = hit + r.xy * (max(uCloudAlt - uLevel, 100.0) / max(r.z, 0.04));
        float cloud = uCloudOn > 0.5 ? cloudField(deck - uCloudOrigin, uTime) : smoothstep(0.45, 0.8, fbm(deck * 0.0004 + vec2(uTime * 0.004, 0.0))) * uClouds;
        // A deck seen from flat is thinner than one seen from under.
        cloud *= mix(0.35, 1.0, up);
        sky = mix(sky, uCloudOn > 0.5 ? uCloudColor : mix(uSkyHor, vec3(1.0), 0.35), cloud);
        // The afterglow round the sun's direction (at blue hour: the lit horizon where the sun went down).
        sky += uSun * pow(max(dot(r, uSunDir), 0.0), 48.0) * 0.5;
        gl_FragColor = vec4(sky, 1.0);
        #include <colorspace_fragment>
      }`
	});
}
var Ve = "\n        if (uFlood > 0.5) {\n          vec3 data = vBand < 0.5 ? uRamp0 : vBand < 1.5 ? uRamp1 : vBand < 2.5 ? uRamp2 : vBand < 3.5 ? uRamp3 : uRampU;\n          float classAlpha = vBand < 0.5 ? uFloodAlpha.x : vBand < 1.5 ? uFloodAlpha.y : vBand < 2.5 ? uFloodAlpha.z : vBand < 3.5 ? uFloodAlpha.w : uFloodAlphaU;\n          float share = clamp(uFloodP.x + (uFloodP.y - uFloodP.x) * pow(1.0 - cosT, 3.0), 0.0, uFloodP.z);\n          vec3 fh = normalize(v + uSunDir);\n          // Added light as a screen blend: it only lightens, never clips, and keeps the classes' order.\n          vec3 light = clamp(seen * share + uSun * min(pow(max(dot(n, fh), 0.0), 180.0) * 0.8, uFloodP.w), 0.0, 1.0);\n          vec3 fcol = data + (1.0 - data) * light;\n          gl_FragColor = vec4(fcol, classAlpha);\n          #include <colorspace_fragment>\n          return;\n        }";
function He(e) {
	return new I({
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -4,
		uniforms: e,
		vertexShader: "\n      attribute float aTint; attribute float aBand;\n      varying vec3 vPos; varying float vTint; varying float vBand;\n      void main() { vPos = (modelMatrix * vec4(position, 1.0)).xyz; vTint = aTint; vBand = aBand; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
		fragmentShader: `
      uniform sampler2D uWaves; uniform float uTime; uniform float uWaveScale; uniform sampler2D uRefl; uniform vec2 uRes;
      uniform vec3 uEye; uniform vec3 uSunDir;
      uniform vec3 uSkyTop; uniform vec3 uSkyHor; uniform vec3 uWater; uniform vec3 uSun;
      uniform float uReflect; uniform float uDistort; uniform float uClouds; uniform float uBlur; uniform float uOpacity;
      uniform float uRipple; uniform float uRippleSize; uniform float uShore; uniform float uDebug;
      uniform sampler2D uHm; uniform vec4 uHmBox; uniform vec2 uHmSize; uniform float uHmOn;
      uniform float uCalm; uniform float uTint;
      uniform vec3 uShallow; uniform float uDepthRange; uniform float uFoam; uniform float uFoamW;
      uniform float uWetAdd; uniform float uAbsorb;
      uniform float uFlood; uniform vec3 uRamp0; uniform vec3 uRamp1; uniform vec3 uRamp2; uniform vec3 uRamp3; uniform vec3 uRampU;
      uniform vec4 uFloodAlpha; uniform float uFloodAlphaU; uniform vec4 uFloodP;
      varying vec3 vPos; varying float vTint; varying float vBand;
      ${Ne()}
      float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * waterNoise(p); p *= 2.03; a *= 0.5; } return s; }
      // The terrain's drawn height under this point (metres), bilinear over the float map; alpha 0 where none is drawn.
      vec2 terrainAt(vec2 p) {
        vec2 st = (p - uHmBox.xy) * uHmBox.zw * uHmSize - 0.5;
        vec2 i = floor(st), f = fract(st);
        ivec2 hi = ivec2(uHmSize) - 1;
        vec4 a = texelFetch(uHm, clamp(ivec2(i), ivec2(0), hi), 0), b = texelFetch(uHm, clamp(ivec2(i) + ivec2(1, 0), ivec2(0), hi), 0);
        vec4 c = texelFetch(uHm, clamp(ivec2(i) + ivec2(0, 1), ivec2(0), hi), 0), d = texelFetch(uHm, clamp(ivec2(i) + ivec2(1, 1), ivec2(0), hi), 0);
        vec4 m = mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        return vec2(m.r, m.a);
      }
      void main() {
        // UCalm 0 inside an official flood extent, a flat and still surface (no wave is invented there).
        vec4 w = leanWaves(vPos.xy) * uCalm;
        // Small capillary ripples over the LEAN field, two drifting value-noise layers at uRippleSize metres.
        vec2 rp = vPos.xy / uRippleSize;
        vec2 rip = (vec2(waterNoise(rp + vec2(uTime * 0.9, uTime * 0.4)), waterNoise(rp * 1.37 - vec2(uTime * 0.5, uTime * 0.8))) - 0.5) * uRipple * 0.12 * uCalm;
        vec3 n = normalize(vec3(-w.x - rip.x, -w.y - rip.y, 1.0));
        vec3 v = normalize(uEye - vPos);
        float cosT = clamp(dot(n, v), 0.0, 1.0);
        // The mirror's share (Schlick's shape): the look's reflect sets how much even the view from above mirrors
        // (a bright mirror by choice, more than water's physical 2 %), the grazing view a full mirror.
        float fres = mix(0.55 * uReflect, 1.0, pow(1.0 - cosT, 3.0));
        // The sky the mirrored ray reaches, for the pixels the target does not cover (the mirrored sky off).
        vec3 r = reflect(-v, n);
        float up = clamp(r.z, 0.0, 1.0);
        vec3 sky = mix(uSkyHor, uSkyTop, pow(up, 0.6));
        vec2 cp = (vPos.xy + r.xy / max(r.z, 0.05) * 1200.0) * 0.0004 + vec2(uTime * 0.004, 0.0);
        float cloud = smoothstep(0.45, 0.8, fbm(cp));
        sky = mix(sky, mix(uSkyHor, vec3(1.0), 0.35), cloud * uClouds);
        // The mirror at this pixel (the sky, the clouds and the city), shifted by the wave slope, read from a blurrier
        // mip level where the field's unresolved slope is larger (drei's MeshReflectorMaterial blur, from the wave
        // field instead of a blur pass).
        vec2 uv = gl_FragCoord.xy / uRes;
        float lod = uBlur * clamp(w.z * 40.0, 0.0, 1.0) * 4.0;
        vec4 refl = texture2DLodEXT(uRefl, clamp(uv + n.xy * uDistort, 0.001, 0.999), lod);
        if (uDebug > 0.5) {
          gl_FragColor = uDebug > 1.5 ? vec4(vec3(refl.a), 1.0) : vec4(mix(vec3(1.0, 0.0, 1.0), refl.rgb, refl.a), 1.0);
          #include <colorspace_fragment>
          return;
        }
        vec3 seen = mix(sky, refl.rgb, refl.a);
        ${Ve}
        // The water itself: the troughs darker, the crests lighter (the slope's energy standing in for the height).
        vec3 water = uWater * (0.85 + 0.3 * clamp(length(w.xy) * 6.0, 0.0, 1.0)) * (1.0 - 0.5 * uTint * vTint);
        // The colour by the depth over the drawn terrain, light in the shallows, and a band of foam where the depth
        // runs out (the shore, the walls), broken by a drifting noise.
        float foamK = 0.0, depthHere = -1.0, depthWeight = 0.0;
        if (uHmOn > 0.5 && (uFoam > 0.0 || uDepthRange > 0.0 || uAbsorb > 0.0)) {
          vec2 tzd = terrainAt(vPos.xy);
          float dep = max(0.0, vPos.z - tzd.x);
          depthHere = dep; depthWeight = tzd.y;
          if (uDepthRange > 0.0) water = mix(water, mix(uShallow, water, smoothstep(0.0, uDepthRange, dep)), tzd.y);
          foamK = uFoam * (1.0 - smoothstep(0.0, uFoamW, dep)) * tzd.y * (0.55 + 0.45 * waterNoise(vPos.xy * 0.9 + vec2(uTime * 0.25, -uTime * 0.18)));
        }
        vec3 col = mix(water, seen, fres);
        col = mix(col, vec3(0.94, 0.96, 0.97), clamp(foamK, 0.0, 1.0));
        // The wet-ground of Threejs-Punk (MIT): the reflection ADDED as light at a low share, a screen blend
        // (it only lightens), on top of our water: "a hint of neon, not a chrome floor".
        if (uWetAdd > 0.0) col = 1.0 - (1.0 - col) * (1.0 - clamp(seen * uWetAdd, 0.0, 1.0));
        // The low sun's glint where a wave's normal halves the angle between the eye and the sun.
        vec3 h = normalize(v + uSunDir);
        col += uSun * pow(max(dot(n, h), 0.0), 180.0) * 0.8;
        // The shore fades out where the drawn terrain rises towards and above the water's level (the depth
        // from the DEM, 30 m here: soft, not exact).
        float alpha = uOpacity;
        if (uShore > 0.0 && uHmOn > 0.5) {
          vec2 tz = terrainAt(vPos.xy);
          float depth = vPos.z - tz.x;
          alpha *= mix(1.0, smoothstep(-uShore, uShore * 0.5, depth), tz.y);
        }
        // the depth's clarity (Beer-Lambert): clear at the shore, denser where it is deep (our depth: the level over the drawn terrain)
        if (uAbsorb > 0.0 && depthHere >= 0.0) alpha *= mix(1.0, 1.0 - exp(-uAbsorb * max(depthHere, 0.05)), depthWeight);
        gl_FragColor = vec4(col, alpha);
        #include <colorspace_fragment>
      }`
	});
}
function Ue(e, t, n, r = { value: 1 }) {
	return new I({
		side: 2,
		depthWrite: !0,
		depthTest: !0,
		uniforms: {
			uColor: { value: new A(e) },
			uLow: { value: new A(t.facadeLow) },
			uWindow: { value: new A(t.windowColor) },
			uSunDir: n,
			uLight: r,
			uShade: { value: t.facadeShade },
			uGradient: { value: t.facadeGradient },
			uRoof: { value: t.roofLine },
			uWindows: { value: t.windows }
		},
		vertexShader: "\n      attribute float aDepth; attribute vec2 aNormal; attribute vec2 aUV; attribute float aH;\n      uniform vec3 uSunDir; uniform float uShade;\n      varying float vDepth; varying vec2 vUV; varying float vH; varying float vShade;\n      void main() {\n        vDepth = aDepth; vUV = aUV; vH = aH;\n        // The wall towards the sun's side lighter, the one away darker; the rest a hemisphere's share.\n        float side = dot(normalize(aNormal), normalize(uSunDir.xy + vec2(1e-5, 0.0)));\n        vShade = mix(1.0, 0.74 + 0.36 * side, uShade);\n        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n      }",
		fragmentShader: "\n      uniform vec3 uColor; uniform vec3 uLow; uniform vec3 uWindow; uniform float uGradient; uniform float uRoof; uniform float uWindows; uniform float uLight;\n      varying float vDepth; varying vec2 vUV; varying float vH; varying float vShade;\n      float bayHash(vec2 c) { return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }\n      void main() {\n        float t = clamp(vUV.y / max(vH, 1.0), 0.0, 1.0);\n        // uLight: the moment's neutral light (fx.waterMirror.facadeLight 'moment'), 1 otherwise; the lit windows keep theirs.\n        vec3 col = uColor * vShade * uLight;\n        col *= mix(1.0, 0.62 + 0.38 * t, uGradient);\n        col *= 1.0 - uRoof * 0.6 * smoothstep(0.86, 1.0, t);\n        // The windows: 3 m bays, 3.2 m storeys, the pane inside each; lit by the bay's own number.\n        vec2 g = vec2(vUV.x / 3.0, vUV.y / 3.2);\n        vec2 cell = floor(g), f = fract(g);\n        float pane = step(0.3, f.x) * step(f.x, 0.75) * step(0.25, f.y) * step(f.y, 0.72) * step(0.6, vUV.y) * step(t, 0.92);\n        float lit = pane * step(1.0 - uWindows, bayHash(cell));\n        col = mix(col, uWindow, lit * 0.9);\n        col = mix(col, uLow, clamp(vDepth / 60.0, 0.0, 1.0));\n        gl_FragColor = vec4(col, 1.0);\n        #include <colorspace_fragment>\n      }"
	});
}
var Z = 1024, We = new L(new Uint8Array([
	0,
	0,
	0,
	0
]), 1, 1);
We.needsUpdate = !0;
var Q = /* @__PURE__ */ new Map(), $ = {
	flood: "off",
	extent: "basemap",
	prerenders: 0,
	drawn: 0,
	lastTriangles: 0,
	target: [0, 0],
	sky: !1,
	mirrorMeshes: 0,
	mirrorTriangles: 0,
	water: 0,
	city: 0,
	found: 0,
	z0: 0,
	zoom: 0,
	key: "",
	near: 0,
	max: 0,
	stretch: 1,
	heightMap: !1,
	lastError: "",
	reaching: -1,
	pitchForHalf: 0,
	pitch: 0,
	facadeLight: 1,
	layersAsked: 0,
	layersDrawn: 0
};
typeof window < "u" && (window.__odWater = $);
function Ge(e, t) {
	let n = e.getLayer("od:cladiri-3d");
	return n?.source && e.getSource(n.source) ? {
		features: O(e, n.source, n.sourceLayer ?? "buildings"),
		height: (e) => Number(e.properties?.h ?? 0)
	} : e.getStyle().layers.find((t) => t.type === "fill-extrusion" && "source-layer" in t && t["source-layer"] === "building" && e.getLayoutProperty(t.id, "visibility") !== "none") ? {
		features: O(e, t, "building"),
		height: (e) => Number(e.properties?.render_height ?? e.properties?.height ?? 0)
	} : {
		features: [],
		height: () => 0
	};
}
function Ke(e, t, n, r = 0, i = 4) {
	let a = (e) => e.slice(0, -1).map(([e, t]) => new q(e, t)), o = a(e), s = t.map(a), c = [];
	try {
		c = H.triangulateShape(o, s);
	} catch {
		return null;
	}
	let l = [...o, ...s.flat()], u = [];
	for (let e of c) for (let t of e) {
		let e = l[t];
		e && u.push(e.x, e.y, n[t] ?? 0);
	}
	if (!u.length) return null;
	let d = new ce();
	return d.setAttribute("position", new z(u, 3)), d.setAttribute("aTint", new z(new Float32Array(u.length / 3).fill(r), 1)), d.setAttribute("aBand", new z(new Float32Array(u.length / 3).fill(i), 1)), d;
}
var qe = class {
	approachTry = 0;
	builtRp = null;
	z0base = 0;
	exag = 1;
	lift = 0;
	vpMirror = new X();
	reflectM = new X();
	originInv = new X();
	id = "three:reflections";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new j();
	camera = new he();
	origin = new X();
	mask;
	surface;
	surfaceTime = { value: 0 };
	lights;
	still = C();
	mirror;
	maskMat = new N({
		colorWrite: !1,
		depthWrite: !1,
		depthTest: !0,
		stencilWrite: !0,
		stencilRef: 1,
		stencilFunc: 519,
		stencilZPass: me
	});
	mirrorMat = new N({
		color: "#1d2a33",
		transparent: !0,
		opacity: .5,
		depthWrite: !1,
		depthTest: !1,
		side: 2,
		stencilWrite: !0,
		stencilRef: 1,
		stencilFunc: 514,
		stencilZPass: le
	});
	lastKey = "";
	water = { ...r };
	waterScene = new j();
	mirrorScene = new j();
	lampMirror;
	lampsSeen = -1;
	mirrorFrame;
	waterSurface;
	waterMirror;
	skyQuad;
	target;
	u = Fe(this.water, this.surfaceTime);
	inv = new X();
	eye = new K();
	toLocal;
	cloudOrigin = () => null;
	moment;
	clouds = null;
	facadeLight = { value: 1 };
	sunAltitude = null;
	hm;
	hmDirty = !0;
	mirrorFrames = 0;
	gl;
	look;
	constructor(e, t) {
		this.look = e, t && this.setWater(t), this.mirrorMat.opacity = e.opacity, this.mirrorMat.color.set(e.tint);
	}
	setWater(e) {
		let t = v(e), n = JSON.stringify(t) !== JSON.stringify(this.water);
		this.water = t, Ie(this.u, t), this.applyMomentSky(), this.applyFacadeLight(), n && (this.lastKey = "", this.rebuild());
	}
	setSun(e) {
		this.sunAltitude = e.altitude, Re(this.u, e.azimuth, e.altitude), this.applyFacadeLight(), this.map?.triggerRepaint();
	}
	setMoment(e, t, n) {
		this.moment = t, this.sunAltitude = e.altitude, Re(this.u, e.azimuth, e.altitude), this.applyMomentSky(), this.applyFacadeLight(), n !== void 0 && this.clouds && !this.clouds.color && this.u.uCloudColor.value.set(n), this.map?.triggerRepaint();
	}
	applyMomentSky() {
		this.water.sky === "moment" && this.moment && (this.u.uSkyTop.value.set(this.moment.sky), this.u.uSkyHor.value.set(this.moment.horizon));
	}
	applyFacadeLight() {
		let e = this.water.facadeLight === "moment" && this.sunAltitude !== null;
		this.facadeLight.value = e ? u(this.sunAltitude) : 1, $.facadeLight = this.facadeLight.value;
		let t = this.waterMirror?.material;
		if (!e || !t || !this.map?.getLayer("od:cladiri-3d")) return;
		let n = this.map.getPaintProperty("od:cladiri-3d", "fill-extrusion-color");
		typeof n == "string" && t.uniforms.uColor.value.set(n);
	}
	setClouds(e, t, n) {
		this.cloudOrigin = n, this.clouds = e, Le(this.u, e, t), this.map?.triggerRepaint();
	}
	setLook(e) {
		let t = e.ripples !== this.look.ripples || e.rippleScale !== this.look.rippleScale || e.rippleColor !== this.look.rippleColor;
		this.look = e, this.mirrorMat.opacity = e.opacity, this.mirrorMat.color.set(e.tint), this.surface && (this.surface.material.opacity = e.rippleOpacity), t ? (this.lastKey = "", this.rebuild()) : this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.gl = t, this.renderer = ye(e, t), e.on("idle", this.onIdle), e.on("moveend", this.soon), e.on("sourcedata", this.soon), e.on("sourcedata", this.terrainChanged), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.onIdle), this.map?.off("moveend", this.soon), this.map?.off("sourcedata", this.soon), this.map?.off("sourcedata", this.terrainChanged), this.timer && clearTimeout(this.timer);
		for (let e of [
			this.mask,
			this.mirror,
			this.surface,
			this.waterSurface,
			this.waterMirror,
			this.skyQuad
		]) e?.geometry.dispose();
		for (let e of [
			this.waterSurface,
			this.waterMirror,
			this.skyQuad
		]) (e?.material)?.dispose();
		this.skyQuad && this.mirrorScene.remove(this.skyQuad), this.skyQuad = void 0, this.target?.dispose(), this.target = void 0, this.u.uRefl.value = null, this.dropHeightMap(), (this.surface?.material)?.dispose(), this.maskMat.dispose(), this.mirrorMat.dispose(), be(this.renderer), this.renderer = void 0;
	}
	timer;
	soon = () => {
		w() ? this.exportDirty = !0 : (this.timer && clearTimeout(this.timer), this.timer = setTimeout(() => {
			this.timer = void 0, this.map?.isMoving() || this.rebuild(!0);
		}, 350));
	};
	terrainChanged = (e) => {
		let t = this.map?.getTerrain();
		t && e.sourceId === t.source && (this.hmDirty = !0);
	};
	counts = "";
	exportDirty = !1;
	onIdle = () => {
		w() ? this.exportDirty = !0 : this.rebuild();
	};
	exportFrames = 0;
	rebuild = (r = !1) => {
		let o = this.map;
		if (!o || o.getZoom() < (this.water.extent ? 15 : 12)) return;
		let u = o.getCenter(), f = this.water.enabled ? this.water.extent ?? null : null, v = f?.cycle ? m(f, x()).rp : f?.rp, S = `${u.lng.toFixed(4)},${u.lat.toFixed(4)},${Math.floor(o.getZoom())},${o.getBearing().toFixed(0)}${this.water.reachCull ? `,p${Math.round(o.getPitch() / 5)}` : ""}${v ? `,rp${v}` : ""}`;
		if (S === this.lastKey && r !== !0) return;
		let C = re(o);
		if (!C) return;
		let T = f && v ? {
			...f,
			rp: v
		} : f;
		this.builtRp = v ?? null;
		let E = T ? h(o) : null, D = T ? te(E ? O(o, E, y) : [], T.rp) : null, k = D ? ee(D) : [], oe = D ? p(D) : [], A = D ? D.map((e, t) => ({
			geometry: {
				type: "Polygon",
				coordinates: [e.outer, ...e.holes]
			},
			tint: k[t],
			band: oe[t]
		})) : O(o, C, "water").map((e) => ({
			geometry: e.geometry,
			tint: 0,
			band: 4
		}));
		if (D && T?.flatAt != null) for (let e of O(o, C, "water")) A.push({
			geometry: e.geometry,
			tint: 0,
			band: 4
		});
		if (T?.sceneUrl) {
			let t = Q.get(T.sceneUrl);
			if (t || (Q.set(T.sceneUrl, "loading"), fetch(e(T.sceneUrl)).then((e) => e.ok ? e.json() : null).then((e) => {
				Q.set(T.sceneUrl, (e?.features ?? []).filter((e) => e.properties.kind === "extent").map((e) => ({
					rp: e.properties.rp,
					geometry: e.geometry
				}))), this.lastKey = "", this.rebuild(!0);
			}).catch(() => Q.set(T.sceneUrl, []))), A.length = 0, Array.isArray(t)) for (let e of t) e.rp === T.rp && A.push({
				geometry: e.geometry,
				tint: 0,
				band: 4
			});
		}
		if (T?.around) {
			let [e, t, n] = T.around, r = n / (Math.cos(t * Math.PI / 180) * 111320), i = n / 110540;
			A.length = 0, A.push({
				geometry: {
					type: "Polygon",
					coordinates: [[
						[e - r, t - i],
						[e + r, t - i],
						[e + r, t + i],
						[e - r, t + i],
						[e - r, t - i]
					]]
				},
				tint: 0,
				band: 4
			});
		}
		let j = this.look.enabled && (this.water.liveMirror !== !1 || w()) ? Se.filter((e) => o.getLayer(e)) : [], M = j.length ? o.queryRenderedFeatures({ layers: j }) : [], N = this.water.liveMirror === !1 && !w(), P = this.water.enabled && !N && o.getZoom() >= this.water.cityFromZoom ? Ge(o, C) : {
			features: [],
			height: () => 0
		}, F = `${A.length}/${M.length}/${P.features.length}`;
		if (S === this.lastKey && F === this.counts) return;
		this.lastKey = S, this.counts = F, Object.assign($, {
			flood: T && this.water.flood ? `tier ${this.water.flood.tier}` : "off",
			extent: T ? D.length ? `official 1 in ${T.rp}` : "no-data" : "basemap",
			water: A.length,
			city: P.features.length,
			found: 0,
			zoom: o.getZoom(),
			key: S,
			near: this.water.near,
			max: this.water.max,
			stretch: this.water.facadeStretch,
			mirrorMeshes: 0,
			mirrorTriangles: 0
		});
		let I = _e(u, this.origin);
		this.toLocal = I;
		let L = !!o.getTerrain(), le = (e, t) => L ? o.queryTerrainElevation([e, t]) ?? NaN : 0, B = [], V = [];
		for (let e of A) for (let t of ie(e.geometry)) {
			let [n, ...r] = T?.smooth ? t.map((e) => b(e, T.smooth)) : t;
			if (!n || n.length < 4) continue;
			let i = [], a = (e) => e.map(([e, t]) => I(e, t));
			for (let e of [n, ...r]) for (let [t, n] of e.slice(0, -1)) {
				let e = le(t, n);
				i.push(e);
				let [r, a] = I(t, n);
				V.push({
					x: r,
					y: a,
					z: e
				});
			}
			B.push({
				outer: a(n),
				holes: r.map(a),
				z: i,
				tint: e.tint,
				band: e.band
			});
		}
		let H = L ? o.getTerrain()?.exaggeration ?? 1 : 0;
		this.exag = T?.flatAt == null ? 1 : H;
		let U = T?.flatAt == null ? g(V, this.water.levelRadius) : T.flatAt * H;
		if (T?.flatAt != null) for (let e of B) e.z = e.z.map(() => U);
		this.u.uLevel.value = U + this.lift, this.z0base = U, $.z0 = U;
		let W = [], G = [];
		for (let e of B) {
			let t = Ke(e.outer, e.holes, e.z.map((e) => Number.isFinite(e) ? e : U), e.tint, e.band);
			t && (W.push(t), G.push(e.outer));
		}
		let fe = (e, t) => {
			let n = le(e, t);
			return Number.isFinite(n) ? n : U;
		}, K = /* @__PURE__ */ new Set(), J = [];
		for (let e of M) {
			let t = String(e.properties?.id ?? "");
			if (!t || K.has(t) || J.length >= Math.min(2500, this.water.max ?? 2500)) continue;
			K.add(t);
			let n = Number(e.properties?.h ?? 0), r = e.geometry.type === "Polygon" ? e.geometry.coordinates[0] : e.geometry.type === "MultiPolygon" ? e.geometry.coordinates[0][0] : null;
			if (!r || r.length < 4 || !(n > 0)) continue;
			let i = new de(r.map(([e, t]) => new q(...I(e, t))));
			J.push(new se(i, {
				depth: n,
				bevelEnabled: !1
			}).scale(1, 1, -1).translate(0, 0, U));
		}
		for (let e of [this.mask, this.mirror]) e && (this.scene.remove(e), e.geometry.dispose());
		this.mask = this.mirror = void 0;
		for (let e of [this.waterSurface, this.waterMirror]) e && (this.waterScene.remove(e), this.mirrorScene.remove(e), e.geometry.dispose(), e.material.dispose());
		if (this.waterSurface = this.waterMirror = void 0, !W.length) {
			o.triggerRepaint();
			return;
		}
		let Y = Ce(W).translate(0, 0, .1);
		for (let e of W) e.dispose();
		if (this.water.enabled) {
			this.waterSurface = new R(Y.clone().translate(0, 0, .15), He(this.u)), this.waterSurface.frustumCulled = !1, this.waterScene.add(this.waterSurface);
			let e = d(G, 300);
			if (e && L && this.water.shoreFade > 0) {
				let t = ne.fromLngLat(u, 0), { bounds: n, local: r } = _(e, t, t.meterInMercatorCoordinateUnits());
				this.u.uHmBox.value.set(r[0], r[1], r[2], r[3]), this.hmBounds = n, this.hm && (this.hm.bounds = n), this.hmDirty = !0;
			}
			let r = i(G, this.water.near), f = !!this.water.reachCull, p = o.getVerticalFieldOfView(), m = l(o.getPitch(), p), h = [], g = [];
			for (let e of P.features) {
				let i = P.height(e);
				if (i > 0) for (let a of ie(e.geometry)) {
					let e = a[0];
					if (!e || e.length < 4) continue;
					let o = e.map(([e, t]) => I(e, t));
					if (!t(o[0], r)) continue;
					if (f) {
						let e = n(o, G, this.water.near);
						if (!(s(i, e, m.flattest) > 0)) continue;
						h.push({
							h: i,
							d: e
						});
					}
					let c = fe(e[0][0], e[0][1]);
					g.push({
						ring: o,
						base: c,
						top: c + i * (f ? 1 : Math.max(.1, this.water.facadeStretch)),
						d: Math.hypot(o[0][0], o[0][1])
					});
				}
			}
			g.sort((e, t) => e.d - t.d).splice(this.water.max), $.found = g.length;
			{
				let e = f ? a(h, o.getPitch(), p) : null;
				$.reaching = e ? e.reaching : -1, $.pitchForHalf = e ? Math.round(e.pitchForHalf * 10) / 10 : 0, $.pitch = o.getPitch();
			}
			let v = [], y = {
				depth: [],
				normal: [],
				uv: [],
				h: []
			}, b = 0;
			for (let e of g) b = c(e.ring, e.base, e.top, U, v, y, b);
			if (v.length) {
				let e = new ce();
				e.setAttribute("position", new z(v, 3)), e.setAttribute("aDepth", new z(y.depth, 1)), e.setAttribute("aNormal", new z(y.normal, 2)), e.setAttribute("aUV", new z(y.uv, 2)), e.setAttribute("aH", new z(y.h, 1));
				let t = o.getLayer("od:cladiri-3d") ? o.getPaintProperty("od:cladiri-3d", "fill-extrusion-color") : void 0;
				this.waterMirror = new R(e, Ue(typeof t == "string" ? t : this.water.facadeHigh, this.water, this.u.uSunDir, this.facadeLight)), this.waterMirror.frustumCulled = !1, this.mirrorScene.add(this.waterMirror), $.mirrorMeshes = 1, $.mirrorTriangles = v.length / 9;
			}
		}
		if (this.mirrorFrame = {
			toLocal: I,
			z0: U,
			rings: G
		}, this.lampsSeen = -1, this.buildLampMirror(), this.look.enabled && J.length) {
			if (this.mask = new R(Y, this.maskMat), this.surface &&= (this.scene.remove(this.surface), this.surface.geometry.dispose(), this.surface.material.dispose(), void 0), this.look.ripples) {
				let e = Pe(this.look.rippleColor, this.surfaceTime, this.look.rippleScale, "z");
				if (e.transparent = !0, e.opacity = this.look.rippleOpacity, e.depthWrite = !1, this.surface = new R(this.mask.geometry.clone().translate(0, 0, .12), e), this.surface.frustumCulled = !1, this.surface.renderOrder = 3, !this.lights) {
					this.lights = new pe();
					let e = new ae("#fff4e0", 1.6);
					e.position.set(-.5, -.35, 1), this.lights.add(e, new ue("#dfe8f0", .7)), this.scene.add(this.lights);
				}
				this.scene.add(this.surface);
			}
			this.mirror = new R(Ce(J.map((e) => e.toNonIndexed())), this.mirrorMat), this.mask.renderOrder = 1, this.mirror.renderOrder = 2;
			for (let e of [this.mask, this.mirror]) e.frustumCulled = !1, this.scene.add(e);
		} else Y.dispose();
		for (let e of J) e.dispose();
		o.triggerRepaint();
	};
	setEye() {
		this.inv.copy(this.camera.projectionMatrix).invert(), this.eye.set(0, 0, 1, 0).applyMatrix4(this.inv), Math.abs(this.eye.w) > 1e-12 && this.u.uEye.value.set(this.eye.x / this.eye.w, this.eye.y / this.eye.w, this.eye.z / this.eye.w), this.u.uInvVP.value.copy(this.inv);
	}
	hmBounds;
	heightMap(e) {
		if (this.hm) return this.hm;
		if (!this.hmBounds || !e.getExtension("EXT_color_buffer_float")) return;
		let t = e.createTexture();
		if (!t) return;
		let n = e.getParameter(e.TEXTURE_BINDING_2D);
		return e.bindTexture(e.TEXTURE_2D, t), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA32F, Z, Z, 0, e.RGBA, e.FLOAT, null), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.bindTexture(e.TEXTURE_2D, n), this.hm = {
			gl: t,
			tex: new F(t),
			bounds: this.hmBounds
		}, this.u.uHm.value = this.hm.tex, this.u.uHmSize.value.set(Z, Z), this.hm;
	}
	dropHeightMap() {
		this.hm && (this.gl?.deleteTexture(this.hm.gl), this.hm.tex.dispose(), this.hm = void 0, this.u.uHm.value = null, this.u.uHmOn.value = 0);
	}
	buildLampMirror() {
		let e = this.map, n = this.mirrorFrame;
		if (this.lampMirror &&= (this.mirrorScene.remove(this.lampMirror), this.lampMirror.geometry.dispose(), this.lampMirror.material.dispose(), void 0), !e || !n || !this.water.lamps) return;
		let r = e.getLayer("three:street-lamps")?.implementation;
		this.lampsSeen = r?.headsVersion ?? -1;
		let a = r?.nightShare ?? 0;
		if (!r?.heads?.length || a <= .2) return;
		let o = i(n.rings, this.water.lampsNear ?? 60), s = [], c = new A(), l = [];
		for (let e of r.heads) {
			let [r, i] = n.toLocal(e.lng, e.lat);
			if (t([r, i], o) && (s.push(new X().makeTranslation(r, i, 2 * n.z0 - e.z)), c.set(e.col), l.push(c.r, c.g, c.b), s.length >= 400)) break;
		}
		if (!s.length) return;
		let u = new M(.9, 8, 6), d = new N({
			color: "#ffffff",
			transparent: !0,
			opacity: .85 * a,
			blending: 2,
			depthWrite: !1,
			vertexColors: !1
		}), f = new B(u, d, s.length);
		s.forEach((e, t) => {
			f.setMatrixAt(t, e), f.setColorAt(t, new A(l[t * 3], l[t * 3 + 1], l[t * 3 + 2]));
		}), f.frustumCulled = !1, this.lampMirror = f, this.mirrorScene.add(f);
	}
	prerender(e, t) {
		let n = this.renderer, r = this.map;
		if (r && this.water.enabled && !this.waterSurface && r.getZoom() >= (this.water.extent ? 15 : 12) && this.approachTry++ % 12 == 0 && this.rebuild(!0), r && this.exportDirty && w() && this.exportFrames++ % 10 == 0 && (this.exportDirty = !1, this.rebuild(!0)), !n || !r || !this.water.enabled || !this.waterSurface || t.defaultProjectionData.projectionTransition > .01) return;
		let i = this.water.extent?.cycle ? m(this.water.extent, x()) : null;
		i && i.rp !== this.builtRp && this.rebuild(!0);
		let a = i ? i.lift : 0;
		a * this.exag !== this.lift && (this.lift = a * this.exag, this.waterScene.position.z = this.lift, this.waterScene.updateMatrixWorld(!0), this.u.uLevel.value = this.z0base + this.lift), this.water.lamps && (r.getLayer("three:street-lamps")?.implementation?.headsVersion ?? -1) !== this.lampsSeen && this.buildLampMirror(), $.prerenders++;
		let s = this.water.shoreFade > 0 && !!t.renderTerrainHeightMap;
		if (s && this.hmDirty) try {
			let n = this.heightMap(e);
			n && (t.renderTerrainHeightMap({
				texture: n.gl,
				width: Z,
				height: Z,
				bounds: n.bounds
			}), this.hmDirty = !1);
		} catch (e) {
			$.lastError = `heightMap: ${String(e)}`, this.dropHeightMap(), this.hmDirty = !1;
		}
		if (this.u.uHmOn.value = s && this.hm ? 1 : 0, $.heightMap = this.u.uHmOn.value === 1, this.water.liveMirror === !1 && !w()) {
			this.setEye(), this.u.uRefl.value !== We && (this.u.uRefl.value = We, r.triggerRepaint());
			return;
		}
		let c = !w(), { w: l, h: u } = Te(n.domElement.width, n.domElement.height, c ? D(E(r), Math.min(.25, this.water.targetScale ?? .5)) : this.water.targetScale ?? .5), d = !this.target || this.target.width !== l || this.target.height !== u || this.target.texture.generateMipmaps === c;
		d && (this.target?.dispose(), this.target = new G(l, u, c ? {
			depthBuffer: !0,
			stencilBuffer: !1,
			generateMipmaps: !1,
			minFilter: U,
			magFilter: U
		} : {
			depthBuffer: !0,
			stencilBuffer: !1,
			generateMipmaps: !0,
			minFilter: k,
			magFilter: U
		}), this.u.uRefl.value = this.target.texture), this.u.uTargetRes.value.set(l, u), this.water.mirrorSky && !this.skyQuad && (this.skyQuad = new R(new J(2, 2), Be(this.u)), this.skyQuad.frustumCulled = !1, this.skyQuad.renderOrder = -1, this.mirrorScene.add(this.skyQuad)), this.skyQuad && (this.skyQuad.visible = this.water.mirrorSky);
		let f = this.cloudOrigin();
		if (f && this.toLocal) {
			let [e, t] = this.toLocal(f[0], f[1]);
			this.u.uCloudOrigin.value.set(e, t);
		}
		ge(this.camera, t, this.origin), this.setEye();
		let p = this.water.flood?.frameSkip ?? 1;
		if (p > 1 && !d && !w() && this.mirrorFrames++ % p !== 0) return;
		n.resetState(), n.setRenderTarget(this.target ?? null), n.setClearColor(0, 0), n.clear(!0, !0, !1), n.render(this.mirrorScene, this.camera);
		let h = this.water.layers ?? [];
		if ($.layersAsked = h.length, $.layersDrawn = 0, h.length) {
			this.reflectM.fromArray(o(this.u.uLevel.value)), this.originInv.copy(this.origin).invert(), this.vpMirror.fromArray(t.defaultProjectionData.mainMatrix).multiply(this.origin).multiply(this.reflectM).multiply(this.originInv);
			for (let e of h) {
				let t = this.map?.getLayer(e)?.implementation;
				if (we(t)) try {
					t.drawMirror(n, this.vpMirror), $.layersDrawn++;
				} catch (t) {
					$.lastError = `${e}: ${String(t)}`;
				}
			}
		}
		n.setRenderTarget(null), $.drawn++, $.lastTriangles = n.info.render.triangles, $.target = [l, u], $.sky = !!this.skyQuad?.visible;
	}
	render(e, t) {
		let n = this.renderer;
		if (n && !(t.defaultProjectionData.projectionTransition > .01)) {
			if (this.water.enabled) {
				if (!this.waterSurface) return;
				let e = this.still || !!this.water.flood?.still;
				this.surfaceTime.value = f(T() * (this.water.flow ?? 1), e), e || xe(this.map), this.u.uRes.value.set(n.domElement.width, n.domElement.height), ge(this.camera, t, this.origin), this.setEye(), ve(n, this.waterScene, this.camera, t, this.origin);
			} else this.mask && this.mirror && (this.surface && (this.surfaceTime.value = this.still ? 0 : T() * (this.water.flow ?? 1), this.still || xe(this.map)), n.resetState(), n.clearStencil(), ve(n, this.scene, this.camera, t, this.origin), n.clearStencil());
		}
	}
};
export { qe as ReflectionLayer };
