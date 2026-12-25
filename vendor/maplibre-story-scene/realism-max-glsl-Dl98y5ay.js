import { c as e } from "./facade-shader-yKw2j5xX.js";
import { n as t } from "./realism-max-D0hXadED.js";
var n = (e, t = 4) => {
	let n = e.toFixed(t).replace(/0+$/, "");
	return n.endsWith(".") ? `${n}0` : n;
}, r = `
float rmHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float rmNoise(vec2 p) {
  vec2 i = floor(p), q = fract(p);
  vec2 u = q * q * (3.0 - 2.0 * q);
  return mix(mix(rmHash(i), rmHash(i + vec2(1.0, 0.0)), u.x), mix(rmHash(i + vec2(0.0, 1.0)), rmHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
// The distance from p to the nearest border of its jittered 3x3 Voronoi cell, in cell units.
float rmVoronoiBorder(vec2 p) {
  vec2 ip = floor(p), fp = fract(p);
  float f1 = 8.0, f2 = 8.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = vec2(float(i), float(j));
    vec2 id = ip + o;
    vec2 site = o + vec2(rmHash(id), rmHash(id + vec2(37.1, 11.7))) * 0.8 + 0.1;
    float d = length(fp - site);
    f2 = min(f2, max(f1, d));
    f1 = min(f1, d);
  }
  return (f2 - f1) * 0.5;
}
// The normal n of a surface at p (the same space as n, metres) carrying the height h (metres): the surface gradient
// from the screen derivatives (taken here: call it outside per-fragment branches).
vec3 rmBump(vec3 n, vec3 p, float h) {
  vec3 dpdx = dFdx(p), dpdy = dFdy(p);
  vec3 r1 = cross(dpdy, n), r2 = cross(n, dpdx);
  float det = dot(dpdx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  vec3 v = abs(det) * n - grad;
  return dot(v, v) > 1e-20 ? normalize(v) : n;
}
// The relief's fade: full near, gone by ${n(t.reliefFar[1], 1)} m and once a facade cell is a few pixels.
float rmReliefFade(float dist, float cellPerPixel) {
  return (1.0 - smoothstep(${n(t.reliefFar[0], 1)}, ${n(t.reliefFar[1], 1)}, dist)) * (1.0 - smoothstep(${n(t.reliefCell[0])}, ${n(t.reliefCell[1])}, cellPerPixel));
}
// The plaster's grain at a point of the wall (metres), 'px' metres a pixel: a height in metres, mostly flat with
// sparse sharp bumps; faded before a grain is a pixel.
float rmPlaster(vec2 uvm, float seed, float px) {
  float n = rmNoise(uvm * ${n(t.plasterPerMetre, 1)} + seed * 71.0) * 0.65 + rmNoise(uvm * ${n(t.plasterPerMetre * 2.3, 1)} + seed * 13.0) * 0.35;
  return pow(abs(n * 2.0 - 1.0), ${n(t.plasterPower, 2)}) * ${n(t.plasterDepth)} * (1.0 - smoothstep(${n(t.plasterGone[0])}, ${n(t.plasterGone[1])}, px));
}
// The splash-back at the foot of a wall: 'y' metres above the ground, 'x' metres along the wall. x of the result is
// the band (0..1), y how green it has gone.
vec2 rmSplash(float x, float y, float seed) {
  float fine = rmNoise(vec2(x * 2.1, y * 2.1) + seed * 31.0);
  float macro = rmNoise(vec2(x * 0.35, seed * 9.0));
  float h = ${n(t.splashHeight)} + (fine - 0.5) * ${n(t.splashFine)} + (macro - 0.5) * ${n(t.splashMacro)};
  float band = 1.0 - smoothstep(0.0, max(h, 0.05), y);
  return vec2(band, smoothstep(${n(t.splashGreenAt[0])}, ${n(t.splashGreenAt[1])}, fine + macro * 0.5));
}
vec3 rmSplashColour(vec3 c, vec2 s, float k) {
  c *= 1.0 - s.x * ${n(t.splashDark)} * k;
  return mix(c, c * ${`vec3(${t.splashGreen.map((e) => n(e)).join(", ")})`}, s.x * s.y * ${n(t.splashGreenMix)} * k);
}
// The puddle fields (the highest values are the lowest-lying spots) at a point of the ground, metres.
float rmPuddleField(vec2 w) {
  return rmNoise(vec2(w.x * 0.095, w.y * 0.075)) * 0.52 + rmNoise(vec2(w.x * 0.25 + 19.4, w.y * 0.22 + 11.8)) * 0.34 + rmNoise(vec2(w.x * 0.68 - 7.3, w.y * 0.68 + 29.1)) * 0.14;
}
float rmWalkField(vec2 w) {
  return rmNoise(vec2(w.x * 0.14 + 7.4, w.y * 0.14 - 13.1)) * 0.65 + rmNoise(w * 0.38) * 0.35;
}
// x = damp stains, y = standing water (none on a dry day), z = the wet film over everything; 'wet' 0..1.
vec3 rmWetMasks(float field, float wet, float drainage) {
  float level = mix(${n(t.wetLevel[0])}, ${n(t.wetLevel[1])}, clamp((wet - ${n(t.wetFrom)}) / ${n(t.wetSpan)}, 0.0, 1.0)) + drainage;
  float damp = smoothstep(level - ${n(t.dampBelow[0])}, level - ${n(t.dampBelow[1])}, field);
  float puddle = smoothstep(level, level + ${n(t.poolEdge)}, field) * smoothstep(${n(t.poolFrom[0])}, ${n(t.poolFrom[1])}, wet);
  return vec3(damp, puddle, smoothstep(${n(t.filmFrom[0])}, ${n(t.filmFrom[1])}, wet));
}
float rmWetDark(vec3 m) { return mix(mix(1.0, ${n(t.dampDark)}, m.x), ${n(t.poolDark)}, m.y) * mix(1.0, ${n(t.filmDark)}, m.z); }
float rmWetRough(float dry, vec3 m) {
  float filmed = mix(dry, dry * ${n(.68 / .9)}, m.z * 0.7);
  return mix(mix(filmed, dry * ${n(.4 / .9)}, m.x * 0.85), 0.1, m.y);
}
// How much of the sky the wet ground mirrors, the view's z in 'cosUp' (water's Fresnel, F0 0.02).
float rmWetMirror(float cosUp, vec3 m) {
  float fres = pow(1.0 - clamp(cosUp, 0.0, 1.0), 5.0) * 0.98 + 0.02;
  return clamp(fres * 1.6, 0.0, 0.85) * max(m.y, max(m.x * 0.35, m.z * 0.15));
}
// The sealed cracks at a point of the asphalt, 'px' metres a pixel, 0..1.
float rmTarSnakes(vec2 w, float px) {
  float zone = smoothstep(0.3, 0.48, rmNoise(w * 0.03 + 17.0));
  if (zone <= 0.001 || px >= ${n(t.tarGone[0])}) return 0.0;
  vec2 warp = (vec2(rmNoise(w * 0.9), rmNoise(w * 0.9 + 31.0)) - 0.5) * 0.6;
  float border = rmVoronoiBorder(w / ${n(t.tarCell)} + warp) * ${n(t.tarCell)};
  float keep = smoothstep(0.38, 0.5, rmNoise(w * 0.6 + 5.0));
  float width = rmNoise(w * 1.7 + 9.0) * 0.012 + 0.014;
  float eff = max(width, px * 0.6);
  return (1.0 - smoothstep(eff, eff + px, border)) * (width / eff) * zone * keep * (1.0 - smoothstep(${n(t.tarGone[1])}, ${n(t.tarGone[0])}, px));
}
// The oil drips: ragged dark blots a hand or two across, one ${n(t.oilCell, 1)} m cell in three.
float rmOilDrip(vec2 w, float px) {
  vec2 cell = floor(w / ${n(t.oilCell)});
  if (rmHash(cell + vec2(7.7, 3.3)) < ${n(t.oilShare)}) return 0.0;
  vec2 centre = (cell + vec2(rmHash(cell + vec2(4.1, 2.2)), rmHash(cell + vec2(8.3, 6.7))) * 0.6 + 0.2) * ${n(t.oilCell)};
  float d = length(w - centre) * ((rmNoise(w * 5.0) - 0.5) * 0.8 + 1.0);
  float r = rmHash(cell + vec2(1.9, 9.4)) * 0.25 + 0.1;
  return (1.0 - smoothstep(r * 0.3, r + px, d)) * (rmHash(cell + vec2(2.6, 5.1)) * 0.6 + 0.4);
}
// The gum on the flags: x = its cover, y = its age (0 a dark fresh blob, 1 a grey ghost); 'k' scales the density.
vec2 rmGum(vec2 w, float px, float k) {
  vec2 coord = w / ${n(t.gumCell)};
  vec2 id = floor(coord);
  float age = rmHash(id + vec2(19.1, 0.7));
  float density = (smoothstep(0.3, 0.8, rmNoise(w * 0.07 + 5.3)) * 0.4 + 0.12) * k;
  if (rmHash(id + vec2(7.7, 3.3)) < 1.0 - density) return vec2(0.0, age);
  vec2 centre = vec2(rmHash(id + vec2(11.3, 2.9)), rmHash(id + vec2(23.9, 17.4))) * 0.6 + 0.2;
  float r = rmHash(id + vec2(4.1, 31.7)) * 0.011 + 0.006;
  float wobble = (rmNoise(coord * 9.0) - 0.5) * 0.35 + 1.0;
  float d = length(fract(coord) - centre) * ${n(t.gumCell)} * wobble;
  float aa = max(px, 0.001);
  return vec2((1.0 - smoothstep(r - aa * 0.5, r + aa, d)) * (1.0 - smoothstep(${n(t.gumGone[1])}, ${n(t.gumGone[0])}, px)), age);
}
vec3 rmGumColour(vec3 c, vec2 gum) { return mix(c, mix(${e(t.gumNew)}, ${e(t.gumOld)}, gum.y), gum.x * mix(0.9, 0.45, gum.y)); }
`;
export { r as t };
