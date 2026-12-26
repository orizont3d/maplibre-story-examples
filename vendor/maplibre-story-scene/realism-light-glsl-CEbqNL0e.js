import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { t } from "./realism-light-uniforms-pilrBKmA.js";
import { D as n, P as r, n as i, nr as a, rr as o, zt as s } from "./three.module-DNVJTf8V.js";
var c = /* @__PURE__ */ e({
	ENV_SIZE: () => 128,
	RL_DEPTH_FRAG: () => S,
	RL_DEPTH_VERT: () => x,
	RL_GLSL: () => h,
	RL_SHARED: () => _,
	RL_UNIFORMS_GLSL: () => m,
	adoptRl: () => b,
	rlShared: () => y,
	rlUniforms: () => g
}), l = 128, u = 512, d = Math.log2(u) - 2, f = 1 / (3 * Math.max(2 ** d, 112)), p = 1 / u, m = "\nuniform float uRl;             // 1 = the realism light, 0 = the layer's own\nuniform vec3 uRlSun;           // to the real Sun, unit (local frame: x east, y north, z up)\nuniform vec3 uRlSunColor;      // the Sun's colour x its strength / pi (linear; 0 once it is under the horizon)\nuniform vec3 uRlHemiSky;       // the hemisphere's sky and ground x its strength / pi (linear)\nuniform vec3 uRlHemiGround;\nuniform float uRlEnvK;         // the environment's weight (his envIntensity)\nuniform float uRlExposure;     // the scale before the display curve\nuniform vec3 uRlTop;           // the sky as two colours (linear): the environment's twin and its fallback\nuniform vec3 uRlHorizon;\nuniform float uRlEnvOn;        // 1 once the sky is baked\nuniform float uRlEnvMix;       // the baked sky's share over its two-colour twin (core/realism-light.ts envShare)\nuniform sampler2D uRlEnv;      // the baked sky (PMREM, cubeUV)\nuniform float uRlGlow;         // the windows' glow at night (his interiorGlow; 1 = as they were)\nuniform float uRlCsmOn;        // 1 while the two cascades hold the Sun's shadows\nuniform sampler2D uRlCsm0;\nuniform sampler2D uRlCsm1;\nuniform mat4 uRlCsmMat0;       // this layer's local metres to each cascade's clip space\nuniform mat4 uRlCsmMat1;\nuniform vec4 uRlCsmBias;       // the normal offsets (m) of the two cascades, then their depth biases\nuniform float uRlCsmTexel;     // 1 / the maps' size", h = `
#ifndef ENVMAP_TYPE_CUBE_UV
#define ENVMAP_TYPE_CUBE_UV
#endif
#define CUBEUV_TEXEL_WIDTH ${f}
#define CUBEUV_TEXEL_HEIGHT ${p}
#define CUBEUV_MAX_MIP ${d.toFixed(1)}
${i.cube_uv_reflection_fragment}
vec3 rlSkyTwin(vec3 d) {
  vec3 s = mix(uRlHorizon, uRlTop, clamp(d.z * 1.4, 0.0, 1.0));
  return mix(s, uRlHemiGround * 0.5, clamp(-d.z * 4.0, 0.0, 1.0));
}
vec3 rlEnv(vec3 d, float roughness) {
  vec3 twin = rlSkyTwin(d);
  if (uRlEnvOn < 0.5 || uRlEnvMix <= 0.0) return twin;
  // the baked sky's frame: x east, y up, z south
  return mix(twin, textureCubeUV(uRlEnv, vec3(d.x, d.z, -d.y), roughness).rgb, uRlEnvMix);
}
// the same sky through the display curve, for the layers whose colours are written as they are shown
vec3 rlEnvD(vec3 d, float roughness) { return pow(max(rlEnv(d, roughness), vec3(0.0)), vec3(1.0 / 2.2)); }
vec3 rlHaze(vec3 viewDir) { return rlEnv(normalize(vec3(viewDir.xy, max(viewDir.z, 0.015))), 0.0); }
vec3 rlHemi(vec3 n) { return mix(uRlHemiGround, uRlHemiSky, 0.5 * n.z + 0.5); }
float rlUnpack(vec4 v) { return dot(v, vec4(1.0, 1.0 / 255.0, 1.0 / 65025.0, 1.0 / 16581375.0)); }
float rlTap(sampler2D map, vec2 uv, float ref) {
  float lit = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) lit += step(ref, rlUnpack(texture2D(map, uv + vec2(float(i), float(j)) * uRlCsmTexel)));
  return lit / 9.0;
}
// 1 in the Sun, 0 in a cast shadow; the fallback where no cascade covers the point (or with the cascades off)
float rlShadow(vec3 p, vec3 n, float fallback) {
  if (uRlCsmOn < 0.5) return fallback;
  vec3 s = (uRlCsmMat0 * vec4(p + n * uRlCsmBias.x, 1.0)).xyz * 0.5 + 0.5;
  if (s.x > 0.01 && s.x < 0.99 && s.y > 0.01 && s.y < 0.99 && s.z > 0.0 && s.z < 1.0) return rlTap(uRlCsm0, s.xy, s.z - uRlCsmBias.z);
  s = (uRlCsmMat1 * vec4(p + n * uRlCsmBias.y, 1.0)).xyz * 0.5 + 0.5;
  if (s.x > 0.01 && s.x < 0.99 && s.y > 0.01 && s.y < 0.99 && s.z > 0.0 && s.z < 1.0) return rlTap(uRlCsm1, s.xy, s.z - uRlCsmBias.w);
  return fallback;
}
// the Sun (ndl its cosine on the face, lit from rlShadow), the hemisphere and the baked sky's light on a face of
// normal n, occluded by ao; his sum, scaled, through the display curve (he tone maps after, these layers do not)
vec3 rlLight(vec3 n, float ndl, float lit, float ao) {
  vec3 sum = uRlSunColor * ndl * lit + (rlHemi(n) + rlEnv(n, 1.0) * uRlEnvK) * ao;
  return pow(max(sum * uRlExposure, vec3(0.0)), vec3(1.0 / 2.2));
}`;
function g() {
	let e = () => {
		let e = new r(new Uint8Array([
			255,
			255,
			255,
			255
		]), 1, 1);
		return e.needsUpdate = !0, e;
	};
	return {
		uRl: { value: 0 },
		uRlSun: { value: new a(0, 0, 1) },
		uRlSunColor: { value: new n(0, 0, 0) },
		uRlHemiSky: { value: new n(0, 0, 0) },
		uRlHemiGround: { value: new n(0, 0, 0) },
		uRlEnvK: { value: 0 },
		uRlExposure: { value: .44 },
		uRlTop: { value: new n(0, 0, 0) },
		uRlHorizon: { value: new n(0, 0, 0) },
		uRlEnvOn: { value: 0 },
		uRlEnvMix: { value: 0 },
		uRlEnv: { value: e() },
		uRlGlow: { value: 1 },
		uRlCsmOn: { value: 0 },
		uRlCsm0: { value: e() },
		uRlCsm1: { value: e() },
		uRlCsmMat0: { value: new s() },
		uRlCsmMat1: { value: new s() },
		uRlCsmBias: { value: new o(.05, .05, .001, .001) },
		uRlCsmTexel: { value: 1 / 2048 }
	};
}
var _ = [
	"uRl",
	"uRlSun",
	"uRlSunColor",
	"uRlHemiSky",
	"uRlHemiGround",
	"uRlEnvK",
	"uRlExposure",
	"uRlTop",
	"uRlHorizon",
	"uRlEnvOn",
	"uRlEnvMix",
	"uRlEnv",
	"uRlGlow",
	"uRlCsmOn",
	"uRlCsm0",
	"uRlCsm1",
	"uRlCsmBias",
	"uRlCsmTexel"
], v = /* @__PURE__ */ new WeakMap();
function y(e) {
	let t = v.get(e);
	return t || (t = g(), v.set(e, t)), t;
}
t(y);
function b(e, t) {
	let n = y(t);
	for (let t of _) e[t] = n[t];
}
var x = "void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", S = "\nvec4 rlPack(float d) {\n  vec4 e = fract(d * vec4(1.0, 255.0, 65025.0, 16581375.0));\n  e -= e.yzww * vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0, 0.0);\n  return e;\n}\nvoid main() { gl_FragColor = rlPack(min(gl_FragCoord.z, 0.99999)); }";
export { m as a, y as c, h as i, g as l, S as n, b as o, x as r, c as s, l as t };
