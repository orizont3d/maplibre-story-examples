import { D as e, nr as t, rr as n, zt as r } from "./three.module-DNVJTf8V.js";
var i = "\nuniform vec3 uEye;           // the camera, local metres\nuniform vec3 uFogColor;      // the sky palette's fog colour\nuniform float uFogDensity;   // per metre at the ground\nuniform float uFogHeight;    // metres over which the haze thins by e\nuniform float uFogStrength;  // 0 = off\nuniform vec3 uFogSun;\nuniform vec3 uFogWarm;       // the warm, bright haze toward it\nuniform vec3 uFogCool;       // the cool haze away from it\nuniform vec4 uFogSunLook;    // strength (0 = off: the fog colour as it was), lobe exponent, cool share, the sun's height weight", a = "\nfloat aerialMix(vec3 world) {\n  if (uFogStrength <= 0.0) return 0.0;\n  float za = max(uEye.z, 0.0), zb = max(world.z, 0.0);\n  float mean = abs(zb - za) < 1.0 ? exp(-za / uFogHeight) : (exp(-za / uFogHeight) - exp(-zb / uFogHeight)) * uFogHeight / (zb - za);\n  float tau = uFogDensity * length(world - uEye) * mean;\n  return (1.0 - exp(-tau * tau)) * uFogStrength;\n}\n// The haze's colour along the view to `world` (core/aerial-sun.ts sunwardWeights / sunwardColor and core/volumes.ts\n// aerialTint are its tested twins): `base` cooled away from the sun, then warmed in a lobe around it; `base`\n// itself while the look is off. The base is the fog colour, or the realism light's haze (rlHaze) on the volumes.\nvec3 aerialTint(vec3 base, vec3 world) {\n  if (uFogSunLook.x <= 0.0) return base;\n  vec3 d = world - uEye;\n  float l = length(d);\n  float c = l > 1e-3 ? clamp(dot(d / l, uFogSun), -1.0, 1.0) : 0.0;\n  float k = uFogSunLook.x * uFogSunLook.w;\n  vec3 cooled = mix(base, uFogCool, k * uFogSunLook.z * max(-c, 0.0));\n  return mix(cooled, uFogWarm, k * pow(max(c, 0.0), uFogSunLook.y));\n}\nvec3 aerialColor(vec3 world) { return aerialTint(uFogColor, world); }\nvec3 aerial(vec3 c, vec3 world) { return mix(c, aerialColor(world), aerialMix(world)); }", o = () => ({
	uEye: { value: new t() },
	uFogColor: { value: new e("#cfd8dc") },
	uFogDensity: { value: 0 },
	uFogHeight: { value: 1500 },
	uFogStrength: { value: 0 },
	uFogSun: { value: new t(0, 0, 1) },
	uFogWarm: { value: new e("#ffffff") },
	uFogCool: { value: new e("#93a7bd") },
	uFogSunLook: { value: new n(0, 6, 0, 0) }
});
function s(e, t) {
	t ? (e.uFogSun.value.set(...t.dir), e.uFogWarm.value.set(t.warm), e.uFogCool.value.set(t.cool), e.uFogSunLook.value.set(...t.look)) : e.uFogSunLook.value.x = 0;
}
function c(e, t) {
	e.uFogStrength.value = t.enabled ? t.strength : 0, e.uFogDensity.value = t.density / 1e3, e.uFogHeight.value = Math.max(1, t.height);
}
var l = new r(), u = new n();
function d(e, t) {
	l.copy(t.projectionMatrix).invert(), u.set(0, 0, 1, 0).applyMatrix4(l), Math.abs(u.w) > 1e-12 && e.uEye.value.set(u.x / u.w, u.y / u.w, u.z / u.w);
}
export { s as a, c as i, i as n, d as o, o as r, a as t };
