import { c as e, i as t, l as n, o as r, r as i, s as a } from "./hex-board-BxIr6IG8.js";
import { At as o, Bn as s, Cn as c, D as l, Dn as u, Fn as d, Mt as f, N as p, On as m, S as h, T as g, Vt as _, b as v, ct as y, fn as b, j as x, k as S, kt as C, lt as w, nr as T, or as E, ot as D, rr as O, sn as k, tr as A, v as ee, x as te, y as j, z as ne, zt as M } from "./three.module-DNVJTf8V.js";
import { i as re, r as ie, t as N } from "./layer-camera-Bt6SLn8n.js";
import { n as ae, r as oe } from "./renderers-B4sAkyYO.js";
import { n as se } from "./BufferGeometryUtils-CAH3mnWo.js";
var P = "\nfloat riseEase(float t, float delay, float span) {\n  float u = span > 0.0 ? clamp((t - delay) / span, 0.0, 1.0) : step(delay, t);\n  return 1.0 - pow(1.0 - u, 3.0);\n}", F = "\nprecision highp sampler2DShadow;\nuniform vec3 uSH[9]; uniform float uEnvK; uniform vec3 uAmbL; uniform vec3 uKeyL; uniform float uExposure;\nuniform sampler2DShadow uShadow; uniform float uUseShadow; uniform float uShadowPx;\nvarying vec4 vSh; varying vec3 vN;\nvec3 shIrr(vec3 n) {\n  return uSH[0] * 0.282095 + uSH[1] * 0.488603 * n.y + uSH[2] * 0.488603 * n.z + uSH[3] * 0.488603 * n.x\n    + uSH[4] * 1.092548 * n.x * n.y + uSH[5] * 1.092548 * n.y * n.z + uSH[6] * 0.315392 * (3.0 * n.z * n.z - 1.0)\n    + uSH[7] * 1.092548 * n.x * n.z + uSH[8] * 0.546274 * (n.x * n.x - n.y * n.y);\n}\nfloat shadowAt() {\n  if (uUseShadow < 0.5) return 1.0;\n  vec3 c = vSh.xyz / vSh.w * 0.5 + 0.5;\n  if (c.x <= 0.0 || c.x >= 1.0 || c.y <= 0.0 || c.y >= 1.0 || c.z >= 1.0) return 1.0;\n  float z = c.z - 0.0015, s = 0.0;\n  for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) s += textureLod(uShadow, vec3(c.xy + vec2(float(i), float(j)) * uShadowPx, z), 0.0);\n  return s / 9.0;\n}\nvec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }\nvec3 toLin(vec3 c) { return pow(c, vec3(2.2)); }\nvec3 toSrgb(vec3 c) { return pow(c, vec3(1.0 / 2.2)); }\nvec3 herLight(vec3 albedo, float ndl) {\n  vec3 l = uAmbL + uEnvK * max(shIrr(normalize(vN)), vec3(0.0)) + uKeyL * ndl * shadowAt();\n  return toSrgb(aces(toLin(albedo) * l * uExposure));\n}", I = `
attribute float aFace;   // 1 on the top face, 0 on the sides
attribute float aRad;    // 0 at the top's centre, 1 on its outline
attribute vec4 aA;       // from: x, y (local metres), radius, turn
attribute vec4 aB;       // to
attribute vec4 aH;       // height from, height to, the rise's delay (s), 1 = terrain only
attribute vec4 aCa;      // top color from, hatched
attribute vec4 aCb;      // top color to, hatched
attribute vec2 aHide;    // 1 = hidden, from and to
attribute vec2 aT;
attribute float aW;      // the cell's turn in the fade's wave, 0 at the city's middle, 1 at its farthest cell
uniform float uK; uniform float uTime; uniform float uCellRise; uniform float uGap; uniform vec3 uSun; uniform vec2 uShade; uniform vec3 uKeyDir; uniform float uHK;
varying vec3 vTop; varying float vHatch; varying float vFace; varying float vRad; varying float vShade; varying vec2 vLocal; varying float vR;
varying float vZ; varying float vNdl; varying vec2 vAlong;
varying vec4 vColA; varying vec4 vColB; varying vec2 vLayers;
uniform mat4 uLightVP; uniform float uDepthPass; uniform float uLift; uniform vec2 uShift; uniform vec2 uClip; varying vec4 vSh; varying vec3 vN; uniform float uFloor;
uniform float uWave; uniform float uMix; varying float vWave;
${P}
void main() {
  vec4 g = mix(aA, aB, uK);
  float hide = mix(aHide.x, aHide.y, uK);
  float r = g.z * (1.0 - uGap) * (1.0 - hide);
  float c = cos(g.w), s = sin(g.w);
  vec2 q = vec2(c * position.x - s * position.y, s * position.x + c * position.y);
  vec2 nrm = vec2(c * normal.x - s * normal.y, s * normal.x + c * normal.y);
  float e = riseEase(uTime, aH.z, uCellRise);
  // Not yet risen: a flat plate one metre thick, its color on the map (the flat map the board rises from). The heights
  // follow the size transition, or (the style day's fade, uHK >= 0) the fade from terrain to residents. The fade as a
  // wave from the city's middle out, each cell on its own turn (aW), its height easing out with a small overshoot, its
  // color arriving with it (vWave).
  float hk = uHK > -0.5 ? uHK : uK;
  vWave = uMix;
  if (uWave > 0.0 && uHK > -0.5) {
    float t = clamp(uHK * (1.0 + uWave) - aW * uWave, 0.0, 1.0), o = t - 1.0;
    hk = 1.0 + o * o * o; // ease-out cubic, no overshoot
    vWave = uMix > -0.5 ? clamp(uMix * (1.0 + uWave) - aW * uWave, 0.0, 1.0) : uMix;
  }
  float h = max(mix(aH.x, aH.y, hk) * e, uLift > 0.0 ? 0.0 : 1.0) * (1.0 - hide);
  if (uLift > 0.0 && e <= 0.0) r = 0.0;
  // A cell that has no place on the end's map (alpha 2 at the end) is gone once its turn in the fade is over
  // (in the shadow pass too); the fragment shader dissolves it on the way.
  if (aCb.w > 1.5 && aCb.w < 2.5 && (uMix > -0.5 ? vWave : 1.0) >= 0.999) r = 0.0;
  // On the tray a rising cell comes up from the floor through the water: its base and its top both grow with it. On
  // the tray every prism reaches down to the tray's floor (uFloor) under the see-through water; its top stays where it
  // was (the lift plus its height).
  float zTop = h + uLift * e, zBase = uFloor * e;
  vec3 pos = vec3(g.xy + r * q, zBase + position.z * (zTop - zBase));
  vec4 col = mix(aCa, aCb, uK);
  vTop = col.rgb; vHatch = col.a; vFace = aFace; vRad = aRad; vLocal = pos.xy; vR = max(g.z, 1.0);
  vShade = mix(uShade.x, uShade.y, clamp(dot(normalize(vec3(nrm, normal.z)), uSun) / 0.7071, 0.0, 1.0));
  vColA = aCa; vColB = aCb; vLayers = aT; vZ = pos.z;
  vNdl = max(0.0, dot(normalize(vec3(nrm, normal.z)), uKeyDir));
  // Along the side face: the position's run along the face's own direction (a texture coordinate that does not stretch).
  vAlong = vec2(dot(pos.xy, vec2(-nrm.y, nrm.x)), pos.z);
  vN = normalize(vec3(nrm, normal.z));
  vSh = uLightVP * vec4(pos, 1.0);
  // The shadow pass draws the board from the key light.
  // The second tray at the end (uShift): the same board again beside the first; its shadows read where it stands.
  gl_Position = uDepthPass > 0.5 ? vSh : projectionMatrix * modelViewMatrix * vec4(pos + vec3(uShift, 0.0), 1.0);
  // Moved on the screen after the projection.
  if (uDepthPass < 0.5) gl_Position.xy += uClip * gl_Position.w;
}`, L = `
precision highp sampler2DArray;
${F}
uniform float uDepthPass;
uniform vec3 uKeyDir;
uniform vec3 uSide; uniform vec3 uNoData; uniform float uOpacity; uniform float uRim;
uniform sampler2DArray uTex; uniform float uUseTex; uniform float uTexM; uniform float uLow; uniform vec3 uAmb; uniform vec3 uKey; uniform vec3 uWater;
varying vec3 vTop; varying float vHatch; varying float vFace; varying float vRad; varying float vShade; varying vec2 vLocal; varying float vR;
varying float vZ; varying float vNdl; varying vec2 vAlong;
varying vec4 vColA; varying vec4 vColB; varying vec2 vLayers;
/** 0 = the colors of the start, 1 = of the end; driven by the size transition, or by the style fade (uFade). */
uniform float uMix; uniform float uWave; varying float vWave;
// The texture's derivatives, taken in main() outside every branch (inside one they are undefined).
vec2 gdx; vec2 gdy;
vec3 material(vec2 uv, vec3 tint, float layer) {
  if (uUseTex < 0.5) return tint;
  // A layer + 10: the same material's texture in gray (over its own mean) times the class's color; then the
  // relief's path unchanged.
  float L = layer > 9.5 ? layer - 10.0 : layer;
  vec3 t = textureGrad(uTex, vec3(uv / uTexM, L), gdx, gdy).rgb;
  if (layer > 9.5) {
    float m = L < 0.5 ? 0.147 : L < 1.5 ? 0.81 : L < 2.5 ? 0.569 : L < 3.5 ? 0.342 : 0.569;
    return tint * clamp(dot(t, vec3(0.2126, 0.7152, 0.0722)) / m, 0.5, 1.5);
  }
  return layer > 4.5 ? uWater * (0.8 + 0.4 * t.r) : t;
}
vec3 herLightHue(vec3 albedo, float ndl) {
  vec3 lw = vec3(0.2126, 0.7152, 0.0722);
  vec3 top = uAmbL + uEnvK * max(shIrr(vec3(0.0, 0.0, 1.0)), vec3(0.0)) + uKeyL * max(uKeyDir.z, 0.0);
  vec3 here = uAmbL + uEnvK * max(shIrr(normalize(vN)), vec3(0.0)) + uKeyL * ndl * shadowAt();
  vec3 l = top * (dot(here, lw) / max(dot(top, lw), 1e-4));
  return toSrgb(aces(toLin(albedo) * l * uExposure));
}
// The same light's strength without its hue (white): for a color that must stay as written (a cell with no value).
vec3 herLightWhite(vec3 albedo, float ndl) {
  vec3 here = uAmbL + uEnvK * max(shIrr(normalize(vN)), vec3(0.0)) + uKeyL * ndl * shadowAt();
  return toSrgb(aces(toLin(albedo) * vec3(dot(here, vec3(0.2126, 0.7152, 0.0722))) * uExposure));
}
vec3 lit(vec3 c) { return uLow > 0.5 ? herLightHue(c, vNdl) : c; }
vec3 endOf(vec4 col, float layer, float w) {
  float rim = step(0.001, uRim) * smoothstep(0.94 - w, 0.94, vRad);
  if (layer > -0.5) {
    vec3 c = vFace > 0.5 ? material(vLocal, col.rgb, layer) * mix(1.0, 0.82, rim) : material(vAlong, col.rgb, layer);
    return uLow > 0.5 ? (layer > 9.5 ? herLightWhite(c, vNdl) : lit(c)) : c * (vFace > 0.5 ? 1.0 : vShade);
  }
  // A data end's sides in its own color, a little darker (0.85) for the turn of the face; never lit (a data color
  // is never tinted).
  if (vFace < 0.5) return col.rgb * 0.85;
  vec3 c = mix(col.rgb, uNoData, col.a * step(0.6, fract((vLocal.x + vLocal.y) / (vR * 0.3))));
  // A data color is never lit.
  return mix(c, uSide * uRim, rim);
}
void main() {
  // The derivative outside the branch (inside one it is undefined where a pixel quad spans a top and a side), and never
  // zero (smoothstep with equal edges is undefined).
  float w = max(fwidth(vRad) * 1.5, 1e-4);
  vec2 uvT = (vFace > 0.5 ? vLocal : vAlong) / uTexM;
  gdx = dFdx(uvT); gdy = dFdy(uvT);
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 c;
  if (vLayers.x > -0.5 || vLayers.y > -0.5 || uMix > -0.5) {
    // The style day: each end's look, mixed.
    float m = uMix > -0.5 ? (uWave > 0.0 ? vWave : uMix) : 0.0;
    // A cell with no place on the end's map (alpha 2 at the end) dissolves with its turn of the fade (a fixed
    // dither, so it does not shimmer) and shows its start's look until it is gone.
    if (vColB.a > 1.5 && vColB.a < 2.5) {
      if (fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453) < m) discard;
      c = endOf(vColA, vLayers.x, w);
    } else
    c = m <= 0.0 ? endOf(vColA, vLayers.x, w) : m >= 1.0 ? endOf(vColB, vLayers.y, w) : mix(endOf(vColA, vLayers.x, w), endOf(vColB, vLayers.y, w), m);
    // A cell with no value seen as under shallow clear water: its soil, the water's color over it.
    if (vColB.a > 2.5) c = mix(c, uWater * 0.92, 0.2 * clamp(m, 0.0, 1.0));
  } else if (vFace > 0.5) {
    c = vTop;
    // No residents: diagonal stripes of the no-data gray over the neutral tone (in the board's own metres, so they hold still).
    float stripe = step(0.6, fract((vLocal.x + vLocal.y) / (vR * 0.3)));
    c = mix(c, uNoData, vHatch * stripe);
    // A thin neutral outline inside the top face keeps two cells of one class apart.
    c = mix(c, uSide * uRim, step(0.001, uRim) * smoothstep(0.94 - w, 0.94, vRad));
  } else {
    c = uLow > 0.5 ? lit(uSide) : uSide * vShade;
  }
  gl_FragColor = vec4(c, uOpacity);
}`, ce = `
attribute vec4 aP;   // x, y, the top of its prism (m), turn
attribute vec4 aS;   // footprint radius (m), height (m), its size's resolution (-1 = always), the rise's delay (s)
uniform float uK; uniform float uResA; uniform float uResB; uniform float uTime; uniform float uCellRise; uniform vec3 uSun; uniform vec3 uKeyDir;
uniform mat4 uLightVP; uniform float uDepthPass; uniform float uLift; uniform vec2 uShift; uniform vec2 uClip; varying vec4 vSh; varying vec3 vN;
varying float vShade; varying float vNdl;
${P}
void main() {
  float own = aS.z < 0.0 ? 1.0 : (abs(aS.z - uResA) < 0.5 ? 1.0 - uK : 0.0) + (abs(aS.z - uResB) < 0.5 ? uK : 0.0);
  // The symbols of a size are there only near that size's end of the transition.
  float w = smoothstep(0.6, 1.0, own);
  float e = riseEase(uTime, aS.w, uCellRise);
  float pop = uCellRise > 0.0 ? clamp((uTime - aS.w - uCellRise) / 0.3, 0.0, 1.0) : 1.0;
  float k = w * pop;
  float c = cos(aP.w), s = sin(aP.w);
  vec2 q = vec2(c * position.x - s * position.y, s * position.x + c * position.y);
  vec2 nrm = vec2(c * normal.x - s * normal.y, s * normal.x + c * normal.y);
  vec3 pos = vec3(aP.xy + q * aS.x * k, max(aP.z * e, 1.0) + position.z * aS.y * k + uLift * e);
  vShade = 0.66 + 0.34 * max(0.0, dot(normalize(vec3(nrm, normal.z)), uSun));
  vNdl = max(0.0, dot(normalize(vec3(nrm, normal.z)), uKeyDir));
  vN = normalize(vec3(nrm, normal.z));
  vSh = uLightVP * vec4(pos, 1.0);
  // The second tray at the end (uShift): the same board again beside the first; its shadows read where it stands.
  gl_Position = uDepthPass > 0.5 ? vSh : projectionMatrix * modelViewMatrix * vec4(pos + vec3(uShift, 0.0), 1.0);
  // Moved on the screen after the projection.
  if (uDepthPass < 0.5) gl_Position.xy += uClip * gl_Position.w;
}`, le = `
${F}
uniform vec3 uColor; uniform float uOpacity; uniform float uLow; uniform float uDepthPass; uniform float uMatte;
varying float vShade; varying float vNdl;
void main() {
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  // Mostly their own color, a little of the light's shading.
  vec3 c = uLow > 0.5 ? herLight(uColor, vNdl) : uColor * vShade;
  gl_FragColor = vec4(mix(c, uColor * (0.86 + 0.14 * vNdl), uMatte), uOpacity);
}`, ue = "\nuniform mat4 uLightVP; uniform float uDepthPass; uniform float uWall; uniform float uR; uniform vec3 uKeyDir; uniform vec2 uC; uniform vec2 uZ; uniform vec2 uShift; uniform vec2 uClip;\nvarying vec4 vSh; varying vec3 vN; varying float vNdl; varying vec2 vUvW; varying vec3 vPos;\nvoid main() {\n  vec3 pos = position; vPos = pos;\n  vN = normalize(normal); vNdl = max(0.0, dot(vN, uKeyDir));\n  // Once around the wall and once up it, once across a cap.\n  vec2 d = pos.xy - uC;\n  vUvW = uWall > 0.5 && abs(vN.z) < 0.5 ? vec2(atan(d.y, d.x) / 6.2831853 + 0.5, (pos.z - uZ.x) / max(uZ.y, 1.0)) : d / (2.0 * uR) + 0.5;\n  vSh = uLightVP * vec4(pos, 1.0);\n  // The second tray at the end (uShift): the same board again beside the first; its shadows read where it stands.\n  gl_Position = uDepthPass > 0.5 ? vSh : projectionMatrix * modelViewMatrix * vec4(pos + vec3(uShift, 0.0), 1.0);\n  // Moved on the screen after the projection.\n  if (uDepthPass < 0.5) gl_Position.xy += uClip * gl_Position.w;\n}", de = `
precision highp sampler2DArray;
${F}
uniform float uDepthPass; uniform sampler2DArray uTex; uniform float uUseTex; uniform float uTexM; uniform float uLayer; uniform vec3 uTint; uniform float uAlpha;
uniform sampler2D uEnvMap; uniform float uUseEnv; uniform vec3 uCam; uniform float uCatcher; uniform vec3 uBg; uniform vec2 uShift; uniform vec3 uKeyDir; uniform float uGrain;
varying float vNdl; varying vec2 vUvW; varying vec3 vPos;
const float PI = 3.14159265;
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), u.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x), u.y);
}
void main() {
  vec2 uv = vUvW / uTexM, dx = dFdx(uv), dy = dFdy(uv);
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  // The ground under the tray: the background's own color, darkened only where the tray's shadow falls.
  if (uCatcher > 0.5) { gl_FragColor = vec4(uBg * 0.55, (1.0 - shadowAt()) * 0.45 * uAlpha); return; }
  vec3 t = uUseTex > 0.5 ? textureGrad(uTex, vec3(uv, uLayer), dx, dy).rgb : uTint;
  if (uGrain > 0.5) {
    float l = dot(t, vec3(0.2126, 0.7152, 0.0722)) / 0.81;
    float fade = 1.0 - smoothstep(3.0, 8.0, max(length(dx), length(dy)) * 512.0);
    // 18:32: and a second, large level, soft patches of sand (value noise on the ground, ~600 m, about +-20 %), so the
    // bed reads as sand from the steps' distance too; no edge and no fine frequency, so nothing shimmers.
    float patches = (vnoise(vPos.xy / 600.0) * 0.65 + vnoise(vPos.xy / 260.0 + 17.0) * 0.35) * 2.0 - 1.0;
    vec3 c = uTint * (1.0 + clamp(l - 1.0, -0.3, 0.3) * 5.5 * fade * (uUseTex > 0.5 ? 1.0 : 0.0)) * (1.0 + 0.2 * patches);
    gl_FragColor = vec4(herLight(c, vNdl), uAlpha);
    return;
  }
  if (uLayer > 4.5) {
    vec3 v = normalize(vPos + vec3(uShift, 0.0) - uCam);
    vec3 n = normalize(vec3((t.r - 0.5) * 0.08, (t.g - 0.5) * 0.08, 1.0));
    vec3 r = reflect(v, n);
    vec2 e = vec2(atan(-r.y, r.x) / (2.0 * PI) + 0.5, asin(clamp(r.z, -1.0, 1.0)) / PI + 0.5);
    vec3 sky = uUseEnv > 0.5 ? textureGrad(uEnvMap, e, vec2(0.0), vec2(0.0)).rgb : uTint;
    vec3 base = herLight(uTint * (0.8 + 0.4 * (uUseTex > 0.5 ? t.r : 0.5)), vNdl);
    float f0 = 0.028, fr = f0 + (1.0 - f0) * pow(1.0 - abs(dot(-v, n)), 5.0);
    vec3 c = mix(vec3(0.33, 0.66, 0.86) * (0.88 + 0.24 * t.r), min(sky * 1.45, vec3(1.0)), 0.45 + 0.4 * fr);
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = clamp(mix(vec3(l), c, 1.3), 0.0, 1.0);
    c += vec3(1.0, 0.8, 0.56) * pow(max(dot(r, uKeyDir), 0.0), 60.0) * 0.55;
    c = min(c, vec3(1.0));
    gl_FragColor = vec4(c, uAlpha * clamp(0.42 + 0.55 * fr, 0.0, 0.68));
    return;
  }
  gl_FragColor = vec4(herLight(t, vNdl), uAlpha);
}`, fe = "\nvarying vec3 vP; varying vec3 vN;\nvoid main() { vP = position; vN = normalize(normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", pe = "\nuniform float uR; uniform float uOpacity;\nvarying vec3 vP; varying vec3 vN;\nfloat hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nvoid main() {\n  float rim = pow(1.0 - abs(vN.z), 2.5);\n  vec2 q = vP.xy / uR * 18.0;\n  float frost = mix(hash(floor(q)), hash(floor(q) + 1.0), 0.5);\n  float a = (0.05 + 0.32 * rim + 0.05 * frost) * uOpacity;\n  gl_FragColor = vec4(mix(vec3(1.0), vec3(0.82, 0.95, 1.0), rim), a);\n}", me = `
attribute vec4 aB;   // x, y, the top of its cell (m), the rise's delay (s)
attribute vec4 aS;   // width, height, mast height (m), 1 = a sign (beside its post, a little off it), 0 = a flag (beside its mast)
attribute vec4 aUv;  // its text in the atlas: u0, v0, u1, v1
attribute float aTray; // 0 on every tray, 1 only on the first, 2 only on the second (the end's two titles)
uniform vec3 uCam; uniform float uTime; uniform float uCellRise; uniform float uLift; uniform vec2 uShift; uniform vec2 uClip; uniform float uPass;
varying vec2 vUv;
${P}
void main() {
  float e = riseEase(uTime, aB.w, uCellRise);
  float pop = uCellRise > 0.0 ? clamp((uTime - aB.w - uCellRise) / 0.3, 0.0, 1.0) : 1.0;
  vec2 to = uCam.xy - aB.xy - uShift; to = length(to) > 1e-3 ? normalize(to) : vec2(0.0, -1.0);
  // To the viewer's right when facing the camera (the text reads left to right, not mirrored).
  vec2 right = vec2(-to.y, to.x);
  float on = aTray < 0.5 || abs(aTray - 1.0 - uPass) < 0.5 ? 1.0 : 0.0;
  float w = aS.x * pop * on, h = aS.y * pop * on, x0 = aS.w > 0.5 ? 0.04 : 0.0; // a sign hangs just beside its post, never across its text
  vec2 xy = aB.xy + uShift + right * (x0 + position.x) * w;
  float top = (aB.z + uLift) * e + aS.z * pop;
  float z = top - h + position.y * h;
  vUv = mix(aUv.xy, aUv.zw, position.xy);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(xy, z, 1.0);
  gl_Position.xy += uClip * gl_Position.w;
}`, he = "\nuniform sampler2D uAtlas; uniform float uOpacity;\nvarying vec2 vUv;\nvoid main() { vec4 t = texture2D(uAtlas, vUv); if (t.a < 0.5) discard; gl_FragColor = vec4(t.rgb, uOpacity); }", ge = "\nattribute float aSize; attribute float aSeed;\nuniform float uU; uniform float uTop; uniform float uFall; uniform float uPx;\nvoid main() {\n  vec3 p = position;\n  p.z = mod(p.z - uU * uFall * (0.6 + 0.8 * aSeed), uTop);\n  p.x += sin(uU * 0.6 + aSeed * 6.283) * 40.0;\n  gl_PointSize = aSize * uPx;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", _e = "\nuniform sampler2D uSprite; uniform vec3 uColor; uniform float uOpacity;\n// The three.js sprites are white on black (made for additive blending): their brightness is the flake's alpha.\nvoid main() { vec4 t = texture2D(uSprite, gl_PointCoord); float a = max(t.r, max(t.g, t.b)) * t.a; if (a < 0.05) discard; gl_FragColor = vec4(uColor, a * uOpacity); }";
function ve() {
	let e = [], t = [], n = [], r = [], i = (e) => [Math.cos(e * Math.PI / 3), Math.sin(e * Math.PI / 3)], a = (i, a, o, s, c, l, u, d) => {
		e.push(i, a, o), t.push(s, c, l), n.push(u), r.push(d);
	};
	for (let e = 0; e < 6; e++) {
		let t = i(e), n = i(e + 1);
		a(0, 0, 1, 0, 0, 1, 1, 0), a(t[0], t[1], 1, 0, 0, 1, 1, 1), a(n[0], n[1], 1, 0, 0, 1, 1, 1);
		let r = (e + .5) * Math.PI / 3, o = Math.cos(r), s = Math.sin(r);
		a(t[0], t[1], 0, o, s, 0, 0, 1), a(n[0], n[1], 0, o, s, 0, 0, 1), a(n[0], n[1], 1, o, s, 0, 0, 1), a(t[0], t[1], 0, o, s, 0, 0, 1), a(n[0], n[1], 1, o, s, 0, 0, 1), a(t[0], t[1], 1, o, s, 0, 0, 1);
	}
	return {
		position: new Float32Array(e),
		normal: new Float32Array(t),
		face: new Float32Array(n),
		rad: new Float32Array(r)
	};
}
function R(e) {
	let t = se(e.map((e) => e.index ? e.toNonIndexed() : e).map((e) => (e.deleteAttribute("uv"), e)));
	return t.computeVertexNormals(), t;
}
var z = (e) => e.rotateX(Math.PI / 2);
function ye() {
	let e = 1 / 2.25;
	return R([
		[1, 0],
		[1.15 / 1.5, .6],
		[.8 / 1.5, 1.25]
	].map(([t, n]) => z(new S(t, e, 3)).translate(0, 0, e / 2 + n * e)));
}
function be() {
	return R([new ee(1.4, 1.4, .62).translate(0, 0, .31), z(new S(1.12, .38, 4)).rotateZ(Math.PI / 4).translate(0, 0, .81)]);
}
function xe() {
	return R([
		[1, -1.55],
		[1.2, 0],
		[.8, 1.55]
	].map(([e, t]) => new D(e / 1.2, 1).translate(t / 1.2, 0, 0)));
}
function Se(e, t, n, r, i, a, o) {
	if (e.save(), e.beginPath(), e.rect(n, r, i, a), e.clip(), t === "sign") {
		let t = e.createLinearGradient(0, r, 0, r + a);
		t.addColorStop(0, "#c99e6a"), t.addColorStop(.5, "#b88b58"), t.addColorStop(1, "#a47848"), e.fillStyle = t, e.fillRect(n, r, i, a);
		for (let t = 0; t < 14; t++) {
			let s = r + (t + .5) / 14 * a, c = .8 + (t * 37 + o * 11) % 7 * .35, l = (t * 1.7 + o) % 6.28;
			e.strokeStyle = t % 3 == 0 ? "rgba(80, 48, 22, 0.35)" : "rgba(110, 70, 36, 0.18)", e.lineWidth = t % 3 == 0 ? 1.4 : .8, e.beginPath();
			for (let r = n; r <= n + i; r += 6) {
				let i = s + Math.sin(r / (18 + t) + l) * c;
				r === n ? e.moveTo(r, i) : e.lineTo(r, i);
			}
			e.stroke();
		}
		e.strokeStyle = "rgba(60, 36, 16, 0.45)", e.lineWidth = 1.2, e.beginPath(), e.moveTo(n, r + a / 2), e.lineTo(n + i, r + a / 2), e.stroke();
	} else {
		e.fillStyle = "#f3ead8", e.fillRect(n, r, i, a), e.strokeStyle = "rgba(120, 100, 70, 0.07)", e.lineWidth = 1;
		for (let t = n; t < n + i; t += 3) e.beginPath(), e.moveTo(t + .5, r), e.lineTo(t + .5, r + a), e.stroke();
		for (let t = r; t < r + a; t += 3) e.beginPath(), e.moveTo(n, t + .5), e.lineTo(n + i, t + .5), e.stroke();
		let t = e.createLinearGradient(n, 0, n + i, 0);
		for (let e = 0; e <= 6; e++) t.addColorStop(e / 6, e % 2 ? "rgba(90, 70, 40, 0.10)" : "rgba(255, 255, 255, 0.10)");
		e.fillStyle = t, e.fillRect(n, r, i, a);
	}
	e.restore(), e.strokeStyle = t === "sign" ? "#4a3220" : "#26322e", e.lineWidth = 3, e.strokeRect(n + 1.5, r + 1.5, i - 3, a - 3);
}
function Ce() {
	return R([z(new x(1, 1, 1, 6)).translate(0, 0, .5)]);
}
function B() {
	return R([new D(1, 0).scale(1, 1, .8).translate(0, 0, .5)]);
}
var V = null;
function we() {
	return V ||= new s().loadAsync("/textures/lowpoly/envmap-ldr.jpg").then((e) => (e.colorSpace = "", e.wrapS = c, e.generateMipmaps = !1, e.minFilter = C, e), () => null), V;
}
var H = null;
function U() {
	return H ||= new Promise((e) => {
		let t = new Image();
		t.onload = () => {
			try {
				let n = t.width, r = Math.round(t.height / n), i = document.createElement("canvas");
				i.width = n, i.height = n * r;
				let a = i.getContext("2d");
				a.drawImage(t, 0, 0);
				let s = new p(new Uint8Array(a.getImageData(0, 0, n, n * r).data.buffer), n, n, r);
				s.wrapS = s.wrapT = c, s.generateMipmaps = !0, s.minFilter = o, s.magFilter = C, s.anisotropy = 4, s.colorSpace = "", s.needsUpdate = !0, e(s);
			} catch {
				e(null);
			}
		}, t.onerror = () => e(null), t.src = "/textures/lowpoly/lowpoly-layers.jpg";
	}), H;
}
var W = null;
function Te() {
	if (!W) {
		let e = new s();
		W = Promise.all([
			1,
			2,
			3,
			4,
			5
		].map((t) => e.loadAsync(`/textures/lowpoly/snowflake${t}.png`).then((e) => e, () => null))).then((e) => e.filter((e) => e !== null));
	}
	return W;
}
var G = new T(-.5, .5, .707).normalize(), K = new T(.41, -.41, .82).normalize(), q = new l(10682367).multiplyScalar(.42).lerp(new l(1, 1, 1).multiplyScalar(.42), .5), J = new l(16763790).multiplyScalar(.72), Y = [
	1.5047,
	1.3662,
	1.6358,
	-.0313,
	.0361,
	.1149,
	.8542,
	.8853,
	1.2194,
	.1729,
	.1548,
	.1887,
	.1389,
	.1339,
	.1578,
	.009,
	.0389,
	.078,
	.2185,
	.2509,
	.3777,
	.023,
	.0369,
	.0619,
	.0837,
	.0793,
	.093
], X = (e, t) => new l(e).convertSRGBToLinear().multiplyScalar(t), Z = {
	amb: X(10682367, .25),
	env: .35,
	key: X(16763790, 1.1),
	exposure: 1
}, Q = 2048, $ = (e) => new l().setStyle(e, f), Ee = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new u();
	camera = new te();
	origin = new M();
	data;
	meshes = [];
	prism;
	ghost;
	ghostMesh;
	pieceMats = [];
	snowMats = [];
	bannerMats = [];
	shared = {
		uLightVP: { value: new M() },
		uDepthPass: { value: 0 },
		uLift: { value: 0 },
		uFloor: { value: 0 },
		uShift: { value: new A(0, 0) },
		uClip: { value: new A(0, 0) },
		uSH: { value: Array.from({ length: 9 }, (e, t) => new T(Y[t * 3], Y[t * 3 + 1], Y[t * 3 + 2])) },
		uEnvK: { value: Z.env },
		uAmbL: { value: Z.amb },
		uKeyL: { value: Z.key },
		uExposure: { value: Z.exposure },
		uShadow: { value: null },
		uUseShadow: { value: 0 },
		uShadowPx: { value: 1 / Q }
	};
	shadowRT;
	sky = { value: null };
	useSky = { value: 0 };
	camPos = { value: new T(0, 0, 1e5) };
	pass = { value: 0 };
	shadowKey = "";
	phaseNow;
	warned = !1;
	ok = !0;
	constructor(e, t, n) {
		this.id = e, this.data = n, this.phaseNow = {
			riseT: 1e6,
			from: n.from,
			to: n.to,
			k: 1,
			crossfade: !1
		}, ie(t, this.origin);
	}
	set(e) {
		this.data = e, this.map && this.build();
	}
	phase(e) {
		this.phaseNow = e, this.apply(), this.map?.triggerRepaint();
	}
	apply() {
		let e = this.phaseNow, t = this.data;
		if (this.prism) {
			let n = this.prism.uniforms;
			n.uTime.value = e.riseT, n.uK.value = e.crossfade ? 0 : e.k, n.uOpacity.value = t.opacity * (e.crossfade ? 1 - e.k : 1), n.uMix.value = t.style ? t.style.globe?.twin ? 0 : t.style.fade ? e.fade ?? 0 : n.uK.value < .5 ? 0 : 1 : -1, n.uHK.value = t.style?.fade ? t.style.globe?.twin ? 0 : e.fade ?? 0 : -1;
			let r = e.crossfade || t.opacity < 1;
			this.prism.transparent !== r && (this.prism.transparent = r, this.prism.needsUpdate = !0);
		}
		this.ghost && this.ghostMesh && (this.ghostMesh.visible = e.crossfade && e.k > 0, this.ghost.uniforms.uTime.value = e.riseT, this.ghost.uniforms.uK.value = 1, this.ghost.uniforms.uOpacity.value = t.opacity * e.k, this.ghost.uniforms.uMix.value = t.style ? 1 : -1);
		for (let t of this.pieceMats) t.uniforms.uTime && (t.uniforms.uTime.value = e.riseT, t.uniforms.uK.value = e.crossfade ? e.k < .5 ? 0 : 1 : e.k);
		for (let t of this.snowMats) t.uniforms.uU && (t.uniforms.uU.value = e.u ?? 0);
		for (let t of this.bannerMats) t.uniforms.uTime.value = e.riseT;
	}
	onAdd(e, t) {
		this.map = e;
		try {
			this.renderer = ae(e, t);
		} catch {
			this.ok = !1;
			return;
		}
		this.build();
	}
	onRemove() {
		this.clear(), this.shadowRT?.dispose(), this.shadowRT = void 0, oe(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	clear() {
		for (let e of this.meshes) this.scene.remove(e), e.geometry.dispose();
		this.ghostMesh && this.scene.remove(this.ghostMesh), this.meshes = [];
		for (let e of [
			this.prism,
			this.ghost,
			...this.pieceMats,
			...this.snowMats,
			...this.bannerMats
		]) (e?.uniforms?.uAtlas?.value)?.dispose(), e?.dispose();
		this.prism = void 0, this.ghost = void 0, this.ghostMesh = void 0, this.pieceMats = [], this.snowMats = [], this.bannerMats = [];
	}
	build() {
		this.clear();
		let i = this.data, o = i.prisms.length;
		if (!o) return;
		let s = ve(), c = new Float32Array(o * 4), l = new Float32Array(o * 4), u = new Float32Array(o * 4), d = new Float32Array(o * 4), f = new Float32Array(o * 4), p = new Float32Array(o * 2), h = new Float32Array(o * 2), g = new Float32Array(o), v = 0, b = 0, x = 0, S = 1;
		for (let e of i.prisms) e.kind !== "terrain" && (v += e.to.x, b += e.to.y, x += 1);
		v /= Math.max(1, x), b /= Math.max(1, x);
		for (let e of i.prisms) e.kind !== "terrain" && (S = Math.max(S, Math.hypot(e.to.x - v, e.to.y - b)));
		i.prisms.forEach((e, t) => {
			g[t] = e.kind === "terrain" ? 1 : Math.min(1, Math.hypot(e.to.x - v, e.to.y - b) / S), c.set([
				e.from.x,
				e.from.y,
				e.from.radius,
				e.from.rot
			], t * 4), l.set([
				e.to.x,
				e.to.y,
				e.to.radius,
				e.to.rot
			], t * 4), u.set([
				e.from.height,
				e.to.height,
				e.delay,
				+(e.kind === "terrain")
			], t * 4);
			let n = $(e.from.color), r = $(e.to.color);
			d.set([
				n.r,
				n.g,
				n.b,
				e.from.outline ? 2 : e.from.wet ? 3 : +!!e.from.hatch
			], t * 4), f.set([
				r.r,
				r.g,
				r.b,
				e.to.outline ? 2 : e.to.wet ? 3 : +!!e.to.hatch
			], t * 4), p.set([+!!e.from.hidden, +!!e.to.hidden], t * 2), h.set([e.from.layer ?? -1, e.to.layer ?? -1], t * 2);
		});
		let C = new w();
		C.setAttribute("position", new j(s.position, 3)), C.setAttribute("normal", new j(s.normal, 3)), C.setAttribute("aFace", new j(s.face, 1)), C.setAttribute("aRad", new j(s.rad, 1));
		for (let [e, t, n] of [
			[
				"aA",
				c,
				4
			],
			[
				"aB",
				l,
				4
			],
			[
				"aH",
				u,
				4
			],
			[
				"aCa",
				d,
				4
			],
			[
				"aCb",
				f,
				4
			],
			[
				"aHide",
				p,
				2
			],
			[
				"aT",
				h,
				2
			],
			[
				"aW",
				g,
				1
			]
		]) C.setAttribute(e, new y(t, n));
		C.instanceCount = o;
		let T = i.style, E = +(T?.light === "lowpoly");
		this.shared.uLift.value = T?.globe ? T.globe.r * .0373 - 15 : 0, this.shared.uFloor.value = T?.globe ? T.globe.r * .0093 : 0;
		let D = () => ({
			...this.shared,
			uTex: { value: null },
			uUseTex: { value: 0 },
			uTexM: { value: T?.texMeters ?? 160 },
			uLow: { value: E },
			uMix: { value: -1 },
			uHK: { value: -1 },
			uWave: { value: T?.wave ?? 0 },
			uAmb: { value: q },
			uKey: { value: J },
			uKeyDir: { value: K },
			uWater: { value: $("#55aaff") },
			uK: { value: 1 },
			uTime: { value: 1e6 },
			uCellRise: { value: i.cellRise },
			uGap: { value: i.gap },
			uSun: { value: G },
			uSide: { value: $(i.sideColor) },
			uNoData: { value: $(t) },
			uShade: { value: new A(n[0], n[1]) },
			uOpacity: { value: i.opacity },
			uRim: { value: e }
		});
		this.prism = new m({
			vertexShader: I,
			fragmentShader: L,
			uniforms: D(),
			transparent: i.opacity < 1,
			depthWrite: !0,
			side: 2
		}), this.ghost = new m({
			vertexShader: I,
			fragmentShader: L,
			uniforms: D(),
			transparent: !0,
			depthWrite: !0,
			side: 2
		});
		let O = new _(C, this.prism);
		if (this.ghostMesh = new _(C, this.ghost), this.ghostMesh.visible = !1, this.ghostMesh.renderOrder = 1, this.add(O), this.add(this.ghostMesh), this.meshes = [O], T?.textures) {
			let e = [this.prism, this.ghost];
			U().then((t) => {
				if (t) {
					for (let n of e) n && (n.uniforms.uTex.value = t, n.uniforms.uUseTex.value = 1);
					this.map?.triggerRepaint();
				}
			});
		}
		let k = T?.lowpoly ? a : {
			...r,
			stone: a.stone
		}, ee = [
			[
				"tree",
				ye(),
				k.tree
			],
			[
				"house",
				be(),
				k.house
			],
			[
				"stone",
				B(),
				k.stone
			],
			[
				"bankstone",
				B(),
				a.bankstone
			]
		];
		for (let [e, t, n] of ee) {
			let r = i.pieces.filter((t) => t.kind === e);
			if (!r.length) {
				t.dispose();
				continue;
			}
			let a = new Float32Array(r.length * 4), o = new Float32Array(r.length * 4);
			r.forEach((e, t) => {
				a.set([
					e.x,
					e.y,
					e.top,
					e.turn
				], t * 4), o.set([
					e.r,
					e.h,
					e.res,
					e.delay
				], t * 4);
			}), this.addPieces(t, a, o, r.length, n, 1);
		}
		if (i.clouds.length) {
			let e = new Float32Array(i.clouds.length * 4), t = new Float32Array(i.clouds.length * 4);
			i.clouds.forEach((n, r) => {
				e.set([
					n.x,
					n.y,
					n.z,
					n.turn
				], r * 4), t.set([
					n.r,
					n.r,
					-1,
					0
				], r * 4);
			}), this.addPieces(xe(), e, t, i.clouds.length, r.cloud, i.style?.lowpoly ? 1 : .85, i.style?.lowpoly ? .8 : 0);
		}
		i.labels?.length && this.addLabels(i.labels), T?.globe && (this.addGlobe(T.globe), console.info(`hex board tray: radius ${Math.round(T.globe.r)} m at ${Math.round(T.globe.cx)}, ${Math.round(T.globe.cy)}, water top ${T.globe.seaTop.toFixed(0)} m, ${this.meshes.length} meshes`)), T?.snow && this.addSnow(i.prisms.reduce((e, t) => Math.max(e, t.to.height), 0)), this.fitLight(E === 1), this.apply(), this.map?.triggerRepaint();
	}
	addLabels(e) {
		let t = e.length, n = new Float32Array(t * 4), r = new Float32Array(t * 4);
		e.forEach((e, t) => {
			n.set([
				e.x,
				e.y,
				e.top,
				0
			], t * 4), r.set([
				e.h * .045,
				e.mast,
				-1,
				e.delay
			], t * 4);
		}), this.addPieces(Ce(), n, r, t, a.mast, 1), e.some((e) => e.tray) && (this.meshes[this.meshes.length - 1].userData.symbol = !1);
		let i = "600 40px \"Noto Sans\", \"Open Sans\", sans-serif", o = document.createElement("canvas"), s = o.getContext("2d");
		s.font = i;
		let c = e.map((e) => Math.ceil(s.measureText(e.text).width) + 44);
		o.width = Math.min(4096, 2 ** Math.ceil(Math.log2(Math.max(...c, 64)))), o.height = 2 ** Math.ceil(Math.log2(t * 64)), s.font = i, s.textBaseline = "middle";
		let l = new Float32Array(t * 4), u = new Float32Array(t * 4), d = new Float32Array(t * 4), f = new Float32Array(t);
		e.forEach((e, t) => {
			let n = Math.min(c[t], o.width), r = t * 64;
			Se(s, e.kind, 0, r + 2, n, 60, t);
			let i = r + 32 + 1;
			s.fillStyle = e.kind === "sign" ? "rgba(255, 236, 200, 0.55)" : "rgba(255, 255, 250, 0.8)", s.fillText(e.text, 23.2, i + 1.6), s.fillStyle = e.kind === "sign" ? "#2b1d12" : "#26322e", s.fillText(e.text, 21.4, i - .8), s.fillStyle = e.kind === "sign" ? "#4a3220" : "#3a4642", s.fillText(e.text, 22, i), l.set([
				e.x,
				e.y,
				e.top,
				e.delay
			], t * 4), f[t] = e.tray ?? 0, u.set([
				e.h * (n / 64),
				e.h,
				e.mast,
				+(e.kind === "sign")
			], t * 4), d.set([
				0,
				1 - (r + 64) / o.height,
				n / o.width,
				1 - r / o.height
			], t * 4);
		});
		let p = new h(o);
		p.colorSpace = "", p.anisotropy = 4;
		let g = new w();
		g.setAttribute("position", new j(new Float32Array([
			0,
			0,
			0,
			1,
			0,
			0,
			1,
			1,
			0,
			0,
			0,
			0,
			1,
			1,
			0,
			0,
			1,
			0
		]), 3)), g.setAttribute("aB", new y(l, 4)), g.setAttribute("aS", new y(u, 4)), g.setAttribute("aUv", new y(d, 4)), g.setAttribute("aTray", new y(f, 1)), g.instanceCount = t;
		let v = new m({
			vertexShader: me,
			fragmentShader: he,
			side: 2,
			transparent: !1,
			uniforms: {
				uCam: this.camPos,
				uTime: { value: this.phaseNow.riseT },
				uCellRise: { value: this.data.cellRise },
				uLift: this.shared.uLift,
				uShift: this.shared.uShift,
				uClip: this.shared.uClip,
				uPass: this.pass,
				uAtlas: { value: p },
				uOpacity: { value: 1 }
			}
		}), b = new _(g, v);
		b.renderOrder = 2, b.userData.banner = !0, b.userData.symbol = !0, this.add(b), this.meshes.push(b), this.bannerMats.push(v);
	}
	addGlobe(e) {
		let t = { value: null }, n = { value: 0 };
		U().then((e) => {
			e && (t.value = e, n.value = 1, this.map?.triggerRepaint());
		}), we().then((e) => {
			e && (this.sky.value = e, this.useSky.value = 1, this.map?.triggerRepaint());
		});
		let r = (t, n) => t.rotateX(Math.PI / 2).translate(e.cx, e.cy, n), a = (r, i, a, o, s, c, l = !1, u = [0, 1]) => {
			let d = new m({
				vertexShader: ue,
				fragmentShader: de,
				transparent: s < 1 || l,
				depthWrite: !l,
				side: c,
				uniforms: {
					...this.shared,
					uTex: t,
					uUseTex: n,
					uTexM: { value: 1 },
					uC: { value: new A(e.cx, e.cy) },
					uZ: { value: new A(u[0], u[1]) },
					uLayer: { value: i },
					uTint: { value: $(a) },
					uAlpha: { value: s },
					uWall: { value: +!!o },
					uR: { value: e.r },
					uKeyDir: { value: K },
					uEnvMap: this.sky,
					uUseEnv: this.useSky,
					uCam: this.camPos,
					uCatcher: { value: +!!l },
					uBg: { value: $("#FFEECC") },
					uGrain: { value: 0 }
				}
			}), f = new _(r, d);
			return l && (f.renderOrder = -1, f.userData.catcher = !0), this.add(f), this.meshes.push(f), this.pieceMats.push(d), f;
		}, o = e.r, s = o * .0093, c = o * .0583, l = o * .0373;
		a(r(new g(o * 1.9, 96).rotateX(-Math.PI / 2), .5), 0, "#FFEECC", !1, 1, 2, !0), a(r(new x(o * 1.05, o * 1.05, s, 96), s / 2), 0, i[0], !0, 1, 0, !1, [0, s]);
		let u = a(r(new g(o, 96).rotateX(-Math.PI / 2), s + 1), 1, "#2f6f8f", !1, 1, 2).material.uniforms;
		u.uGrain = { value: 1 }, u.uTexM = { value: 200 / (2 * o) }, a(r(new x(o * 1.01, o * 1.01, c, 96, 1, !0), c / 2), 3, i[3], !0, 1, 2, !1, [0, c]), a(r(new x(o, o, l, 96, 1, !0), l / 2), 5, "#55aaff", !1, .999, 0);
		let f = a(r(new g(o, 96).rotateX(-Math.PI / 2), l), 5, "#55aaff", !1, 1, 2);
		if (f.material.transparent = !0, f.material.depthWrite = !1, f.renderOrder = 3, !e.dome) return;
		let p = new d(e.r, 96, 48, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2).translate(e.cx, e.cy, 0);
		for (let t of [1, 0]) {
			let n = new m({
				vertexShader: fe,
				fragmentShader: pe,
				transparent: !0,
				depthWrite: !1,
				side: t,
				uniforms: {
					uR: { value: e.r },
					uOpacity: { value: 1 }
				}
			}), r = new _(p, n);
			r.renderOrder = t === 1 ? 4 : 5, r.userData.dome = !0, this.add(r), this.meshes.push(r), this.snowMats.push(n);
		}
	}
	fitLight(e) {
		if (this.shadowKey = "", !e) {
			this.shared.uUseShadow.value = 0;
			return;
		}
		let t = this.data, n = Infinity, r = -Infinity, i = Infinity, a = -Infinity, o = 0;
		for (let e of t.prisms) {
			let t = e.to.radius;
			n = Math.min(n, e.to.x - t), r = Math.max(r, e.to.x + t), i = Math.min(i, e.to.y - t), a = Math.max(a, e.to.y + t), o = Math.max(o, e.to.height, e.from.height);
		}
		for (let e of t.clouds) o = Math.max(o, e.z + e.r);
		o += this.shared.uLift.value;
		let s = t.style?.globe;
		s && (n = Math.min(n, s.cx - s.r * 1.9), r = Math.max(r, s.cx + s.r * 1.9), i = Math.min(i, s.cy - s.r * 1.9), a = Math.max(a, s.cy + s.r * 1.9));
		let c = new T((n + r) / 2, (i + a) / 2, 0), l = Math.hypot(r - n, a - i) + o * 2, u = new k();
		u.up.set(0, 0, 1), u.position.copy(c).addScaledVector(K, l), u.lookAt(c), u.updateMatrixWorld();
		let d = u.matrixWorldInverse, f = Infinity, p = -Infinity, m = Infinity, h = -Infinity, g = Infinity, _ = -Infinity;
		for (let e of [n, r]) for (let t of [i, a]) for (let n of [0, o]) {
			let r = new T(e, t, n).applyMatrix4(d);
			f = Math.min(f, r.x), p = Math.max(p, r.x), m = Math.min(m, r.y), h = Math.max(h, r.y), g = Math.min(g, -r.z), _ = Math.max(_, -r.z);
		}
		if (u.left = f, u.right = p, u.bottom = m, u.top = h, u.near = Math.max(1, g - 10), u.far = _ + 10, u.updateProjectionMatrix(), this.shared.uLightVP.value.multiplyMatrices(u.projectionMatrix, d), !this.shadowRT) {
			let e = new ne(Q, Q);
			e.compareFunction = 515, e.minFilter = e.magFilter = C, this.shadowRT = new E(Q, Q, {
				depthTexture: e,
				depthBuffer: !0
			});
		}
		this.shared.uShadow.value = this.shadowRT.depthTexture, this.shared.uUseShadow.value = 1;
	}
	shadowPass(e) {
		let t = this.renderer, n = this.shadowRT, r = this.phaseNow;
		if (!t || !n || !this.shared.uUseShadow.value) return;
		let i = `${this.data.cellRise > 0 && r.riseT < 1e5 ? Math.round(r.riseT * 30) : "up"}|${r.k.toFixed(3)}|${(r.fade ?? 0).toFixed(3)}|${this.meshes.length}`;
		if (i === this.shadowKey) return;
		this.shadowKey = i;
		let a = e.getParameter(e.FRAMEBUFFER_BINDING), o = e.getParameter(e.VIEWPORT), s = [this.prism, ...this.pieceMats].filter((e) => !!e), c = s.map((e) => [e.transparent, e.depthWrite]), l = this.scene.children.filter((e) => e.isPoints || e === this.ghostMesh || e.userData.dome || e.userData.banner), u = l.map((e) => e.visible);
		for (let e of s) e.transparent = !1, e.depthWrite = !0;
		for (let e of l) e.visible = !1;
		this.shared.uDepthPass.value = 1, t.resetState(), t.setRenderTarget(n), t.clear(!1, !0, !1), t.render(this.scene, this.camera), t.setRenderTarget(null), this.shared.uDepthPass.value = 0, s.forEach((e, t) => {
			e.transparent = c[t][0], e.depthWrite = c[t][1];
		}), l.forEach((e, t) => {
			e.visible = u[t];
		}), e.bindFramebuffer(e.FRAMEBUFFER, a), e.viewport(o[0], o[1], o[2], o[3]), t.resetState();
	}
	addSnow(e) {
		let t = this.data, n = Infinity, r = -Infinity, i = Infinity, a = -Infinity;
		for (let e of t.prisms) n = Math.min(n, e.to.x), r = Math.max(r, e.to.x), i = Math.min(i, e.to.y), a = Math.max(a, e.to.y);
		if (!Number.isFinite(n)) return;
		let o = Math.max(e, 600) * 2.2, s = 24301, c = () => (s = s * 1664525 + 1013904223 >>> 0, s / 4294967296), l = [
			20,
			10,
			10,
			8,
			5
		];
		Te().then((e) => {
			this.map && (e.forEach((e, s) => {
				let u = /* @__PURE__ */ new Float32Array(780), d = /* @__PURE__ */ new Float32Array(260), f = /* @__PURE__ */ new Float32Array(260), p = t.style?.globe;
				for (let e = 0; e < 260; e++) {
					let t = n + c() * (r - n), m = i + c() * (a - i);
					if (p) {
						let e = c() * Math.PI * 2, n = p.r * .95 * Math.sqrt(c());
						t = p.cx + n * Math.cos(e), m = p.cy + n * Math.sin(e);
					}
					u.set([
						t,
						m,
						c() * (p ? p.r * .6 : o)
					], e * 3), d[e] = l[s] * (.6 + .4 * c()), f[e] = c();
				}
				let h = new v();
				h.setAttribute("position", new j(u, 3)), h.setAttribute("aSize", new j(d, 1)), h.setAttribute("aSeed", new j(f, 1));
				let g = new m({
					vertexShader: ge,
					fragmentShader: _e,
					transparent: !0,
					depthWrite: !1,
					uniforms: {
						uU: { value: this.phaseNow.u ?? 0 },
						uTop: { value: t.style?.globe ? t.style.globe.r * .6 : o },
						uFall: { value: (t.style?.globe ? t.style.globe.r * .6 : o) / 14 },
						uPx: { value: Math.min(2, window.devicePixelRatio || 1) },
						uSprite: { value: e },
						uColor: { value: $("#7fc9d6") },
						uOpacity: { value: .9 }
					}
				}), _ = new b(h, g);
				_.frustumCulled = !1, _.renderOrder = 3, this.scene.add(_), this.meshes.push(_), this.snowMats.push(g);
			}), this.map.triggerRepaint());
		});
	}
	add(e) {
		e.frustumCulled = !1, this.scene.add(e);
	}
	addPieces(e, t, n, r, i, a, o = 0) {
		let s = this.data, c = new w();
		c.setAttribute("position", e.getAttribute("position")), c.setAttribute("normal", e.getAttribute("normal")), c.setAttribute("aP", new y(t, 4)), c.setAttribute("aS", new y(n, 4)), c.instanceCount = r;
		let l = new m({
			vertexShader: ce,
			fragmentShader: le,
			transparent: a < 1,
			depthWrite: a >= 1,
			side: 2,
			uniforms: {
				...this.shared,
				uMatte: { value: o },
				uLow: { value: +(s.style?.light === "lowpoly") },
				uAmb: { value: q },
				uKey: { value: J },
				uKeyDir: { value: K },
				uK: { value: 1 },
				uResA: { value: s.from },
				uResB: { value: s.to },
				uTime: { value: 1e6 },
				uCellRise: { value: s.cellRise },
				uSun: { value: G },
				uColor: { value: $(i) },
				uOpacity: { value: a * s.opacity }
			}
		}), u = new _(c, l);
		u.renderOrder = 2, o === 0 && (u.userData.symbol = !0), this.add(u), this.meshes.push(u), this.pieceMats.push(l);
	}
	stats() {
		return {
			prisms: this.data.prisms.length,
			pieces: this.data.pieces.length,
			clouds: this.data.clouds.length,
			draws: this.meshes.length + +!!this.ghostMesh?.visible
		};
	}
	render(e, t) {
		if (this.renderer && this.ok && this.meshes.length) {
			if (t.defaultProjectionData.projectionTransition > .01) this.warned || (this.warned = !0, console.info("hex board: not drawn while the globe projection is on"));
			else try {
				if (this.data.style?.globe) {
					re(this.camera, t, this.origin);
					let e = new O(0, 0, 1, 0).applyMatrix4(this.camera.projectionMatrix.clone().invert());
					Math.abs(e.w) > 1e-9 && this.camPos.value.set(e.x / e.w, e.y / e.w, e.z / e.w);
				}
				let n = this.data.style?.globe, r = n?.twin, i = 0, a = new A(), o = new A(), s = new A(), c = new A();
				if (r && n) {
					let e = this.phaseNow, t = n.align ?? 0;
					i = e.still || !(t > 0) ? 1 : Math.min(1, Math.max(0, ((e.u ?? 0) - t) / 1.5)), i = i * i * (3 - 2 * i);
					let l = this.camera.projectionMatrix, u = l.clone().invert(), d = new O(0, 0, -1, 1).applyMatrix4(u), f = new O(0, 0, 1, 1).applyMatrix4(u), p = new T(d.x / d.w, d.y / d.w, d.z / d.w), m = new T(f.x / f.w, f.y / f.w, f.z / f.w), h = Math.abs(m.z - p.z) > 1e-9 ? -p.z / (m.z - p.z) : 0;
					a = new A(p.x + (m.x - p.x) * h, p.y + (m.y - p.y) * h);
					let g = (e, t) => {
						let n = new O(e, t, 0, 1).applyMatrix4(l);
						return new A(n.x / n.w, n.y / n.w);
					};
					c = g(a.x, a.y), o = g(n.cx, n.cy), s = g(n.cx + r, n.cy), this.shared.uShift.value.set((a.x - n.cx) * i, (a.y - n.cy) * i), this.shared.uClip.value.set((o.x - c.x) * i, (o.y - c.y) * i);
				}
				if (this.shadowPass(e), N(this.renderer, this.scene, this.camera, t, this.origin), r && n && this.prism) {
					let o = this.prism.uniforms.uMix.value, l = this.prism.uniforms.uHK.value, u = this.scene.children.filter((e) => e.userData.symbol && !e.userData.banner), d = u.map((e) => e.visible);
					for (let e of u) e.visible = !1;
					this.pass.value = 1, this.prism.uniforms.uMix.value = 1, this.prism.uniforms.uHK.value = 1, this.shared.uShift.value.set(0, 0), this.shared.uClip.value.set(0, 0), this.shadowKey = "", this.shadowPass(e);
					let f = r + (a.x - n.cx - r) * i, p = (a.y - n.cy) * i;
					this.shared.uShift.value.set(f, p), this.shared.uClip.value.set((s.x - c.x) * i, (s.y - c.y) * i), N(this.renderer, this.scene, this.camera, t, this.origin), this.shared.uShift.value.set(0, 0), this.shared.uClip.value.set(0, 0), this.pass.value = 0, this.prism.uniforms.uMix.value = o, this.prism.uniforms.uHK.value = l, u.forEach((e, t) => {
						e.visible = d[t];
					}), this.shadowKey = "";
				}
			} catch (e) {
				console.info("hex board: not drawn", e), this.ok = !1;
			}
		}
	}
};
export { Ee as HexBoardLayer };
