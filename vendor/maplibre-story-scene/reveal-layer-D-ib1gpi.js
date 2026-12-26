import { n as e } from "./reveal-DOHYtOVy.js";
import { n as t } from "./walls-RuxT2s4J.js";
import { c as n, s as r, t as i } from "./drape-DnGDuEfo.js";
import { r as a, t as o } from "./tiles-CBZffu1U.js";
import { B as s, D as c, Dn as l, On as u, Vt as d, at as f, b as p, f as m, jn as h, nr as g, tr as _, x as v, y, zt as b } from "./three.module-DNVJTf8V.js";
import { r as x, t as S } from "./layer-camera-C9k3Ox_L.js";
import { n as C, r as w } from "./renderers-BXDaajMb.js";
import { t as T } from "./slope-buildings-flag-BwWIsLef.js";
var E = "\nattribute float aGround;   // The terrain's height under the building (m), 0 without 3D terrain\nattribute float aDrop;     // How far its walls' foot goes under aGround: to its lowest ground on a slope (core/drape.ts)\nattribute vec2 aWall;      // Metres along the wall and the wall's length; x = -1 on a roof\nattribute float aEave;     // the eave's height (m); 0 = the old prisms\nattribute float aKind;     // A house modeled after its photographs (1 Casa Matia, 2 Casa Aurarului, 3 Palatul Josika, 4 Palatul Reduta); +0.5 on its main wall\nvarying float vKind;\nattribute vec3 aTint;      // The flat colour of a modeled element (a window, a portal, a column), where aWall.x < -1.5\nvarying vec3 vTint;\nvarying vec2 vWall;\nvarying float vEave;\nattribute float aYear;     // 0 = unknown, 1 = there from the start (GHSL \"before 1975\")\nattribute float aEst;      // 1 = the year is the GHSL epoch of the building's cell\nvarying float vEst;\nuniform float uYear;\nuniform float uRise;\nuniform float uUnknownAt;  // The year the undated appear (0 = always there)\nuniform float uGlassV;\nuniform float uTw;         // The TimeWalk look (timewalk_history/tw/tw-0-done, src/main.js)\nvarying vec3 vLocal;\nvarying float vYear;\nvarying float vK;\nvarying float vTop;\nvoid main() {\n  vTop = position.z; vWall = aWall; vEave = aEave; vKind = aKind; vTint = aTint;\n  float k = aYear <= 0.0 ? 1.0 : (uRise <= 0.0 ? step(aYear, uYear) : clamp((uYear - aYear) / uRise, 0.0, 1.0));\n  // TimeWalk, ours: the undated appear only at the end of the run (fx.reveal.unknownAt), all at once, grey.\n  if (uTw > 0.5 && aYear <= 0.0 && uUnknownAt > 0.0) k = step(uUnknownAt, uYear);\n  // With the glass on, the undated are the glass mesh's; here only their footprint\n  if (uTw > 0.5 && aYear <= 0.0 && uGlassV > 0.0) k = 0.0;\n  vec3 p = position;\n  // TimeWalk: smoothstep(from, to + fade, year), and a building not yet built is its footprint (0.09 m), never gone.\n  if (uTw > 0.5 && aYear > 0.0) { k = smoothstep(aYear, aYear + max(uRise, 0.001), uYear); p.z = p.z * k + (1.0 - k) * 0.09; }\n  else p.z *= k;\n  // On a slope the walls' foot down to the lowest ground (as the building rises), never a wall floating downhill.\n  if (position.z < 0.01) p.z -= aDrop * k;\n  vK = k; vYear = aYear; vLocal = p; vEst = aEst;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p.xy, p.z + aGround, 1.0);\n}", D = "\nuniform vec3 uColors[4];\nuniform float uStops[4];\nuniform int uEras;\nuniform vec3 uUnknown;\nuniform vec3 uNew;\nuniform float uNewSince;\nuniform float uHatch;\nuniform float uYear;\nuniform vec3 uSun;\nuniform float uTw;\nuniform float uNoFill;\nuniform float uDetail;\nvarying vec2 vWall;\nvarying float vEave;\nvarying float vKind;\nvarying vec3 vTint;\nuniform float uGlass;    // Years a risen building stays thick glass before it takes its colour (0 = no glass)\nuniform float uRiseF;\nuniform vec3 uView;       // the view direction in the local frame (from the camera into the scene)\nvarying float vTop;\nvarying vec3 vLocal;\nvarying float vYear;\nvarying float vK;\nvarying float vEst;\nvoid main() {\n  // No footprints on the map, a building shows only from its own year (the demo kept the footprints)\n  if (vK <= 0.02) discard;\n  vec3 n = normalize(cross(dFdx(vLocal), dFdy(vLocal)));\n  float lit = max(dot(n, uSun), dot(-n, uSun));\n  float shade = 0.68 + 0.32 * max(0.0, lit);\n  vec3 c = uUnknown;\n  if (vYear > 0.0) {\n    c = uColors[0];\n    for (int i = 1; i < 4; i++) if (i < uEras && vYear >= uStops[i]) c = uColors[i];\n    if (vYear >= uYear - uNewSince) {\n      c = uNew;\n      if (uHatch > 0.5) {\n        float h = fract((gl_FragCoord.x + gl_FragCoord.y) / 9.0);\n        if (h < 0.3) c = mix(c, vec3(1.0), 0.5);\n      }\n    }\n  }\n  if (uTw > 0.5) {\n    // TimeWalk (tw-0-done main.js ERA, the unknown grey, the footprint before the rise, gold for the last 15 years)\n    vec3 e = vec3(0.910, 0.882, 0.827);                                  // #e8e1d3, 1945 and later\n    if (vYear + 0.5 < 1945.0) e = vec3(0.851, 0.761, 0.608);           // #d9c29b\n    if (vYear + 0.5 < 1850.0) e = vec3(0.788, 0.604, 0.302);           // #c99a4d\n    if (vYear + 0.5 < 1700.0) e = vec3(0.710, 0.392, 0.235);           // #b5643c\n    if (vYear + 0.5 < 1500.0) e = vec3(0.557, 0.231, 0.173);           // #8e3b2c\n    float age = uYear - vYear;\n    float newness = vYear > 0.0 ? smoothstep(15.0, 0.0, age) * step(0.0, age) : 0.0;\n    vec3 base = vYear > 0.0 ? mix(e, vec3(0.949, 0.714, 0.188), newness * 0.75) : vec3(0.553, 0.580, 0.604); // #f2b630, #8d949a\n    c = mix(vec3(0.796, 0.706, 0.549), base, smoothstep(0.02, 0.25, vK));      // #cbb48c footprint\n    vec3 outc = c * shade; float a = 1.0;\n    if (uDetail > 0.5 && vYear > 0.0) {\n      // Third-party code: see THIRD_PARTY.md.\n      float hsh = fract(sin(vYear * 12.9898 + floor((vEave > 0.0 ? vEave : vTop) * 7.0) * 78.233) * 43758.5453);   // one plaster per building (the eave, not the vertex)\n      vec3 pl = vec3(0.910, 0.863, 0.682);                                   // #e8dcae cream\n      if (hsh > 0.2) pl = vec3(0.890, 0.812, 0.690);                         // #e3cfb0\n      if (hsh > 0.4) pl = vec3(0.886, 0.706, 0.604);                         // #e2b49a salmon\n      if (hsh > 0.6) pl = vec3(0.839, 0.678, 0.420);                         // #d6ad6b ochre\n      if (hsh > 0.8) pl = vec3(0.914, 0.875, 0.769);                         // #e9dfc4\n      float kind = floor(vKind + 0.01), mainW = step(0.25, fract(vKind + 0.01));\n      if (kind > 0.5) pl = vec3(0.929, 0.922, 0.902);                        // Casa Matia: white lime (#EDEBE6, the visual study)\n      if (kind > 1.5) pl = vec3(0.914, 0.863, 0.824);                        // Casa Aurarului: pale pink beige (#E9DCD2)\n      if (kind > 2.5) pl = vec3(0.769, 0.416, 0.333);                        // Palatul Josika: brick coral (#C46A55)\n      if (kind > 3.5) pl = vec3(0.60, 0.73, 0.84);                           // Palatul Reduta: its blue facade\n      vec3 col;\n      float eaveH = vEave > 0.0 ? vEave : max(vTop, 0.5);\n      bool isRoof = vEave > 0.0 ? (vWall.x < -0.5 && vWall.x > -1.5) : abs(n.z) > 0.7;\n      if (isRoof) {\n        // red clay tile: rows across the roof, tiles staggered row by row, a tone per tile, darker joints\n        vec2 hn = normalize(n.xy + 1e-5);\n        vec2 tq = vEave > 0.0 ? vec2(dot(vLocal.xy, vec2(-hn.y, hn.x)), (vLocal.z - eaveH) / max(0.25, 1.0 - abs(n.z))) : vec2(vLocal.x * 0.92 + vLocal.y * 0.39, -vLocal.x * 0.39 + vLocal.y * 0.92);\n        float row = floor(tq.y / 0.36), tx = tq.x / 0.24 + 0.5 * mod(row, 2.0);\n        float tone = fract(sin(dot(vec2(floor(tx), row), vec2(41.3, 289.1))) * 43758.5453);\n        float joint = smoothstep(0.0, 0.12, fract(tx)) * smoothstep(0.0, 0.14, fract(tq.y / 0.36));\n        col = mix(vec3(0.40, 0.19, 0.14), mix(vec3(0.60, 0.29, 0.20), vec3(0.74, 0.39, 0.27), tone), joint);\n        col *= 0.80 + 0.20 * fract(tq.y / 0.36);                               // each row's own shade: the courses read\n        if (kind > 0.5 && kind < 1.5) col *= vec3(0.357, 0.227, 0.165) / vec3(0.62, 0.30, 0.21);          // Casa Matia: dark brown tile (#5B3A2A)\n        if (kind > 1.5 && kind < 2.5) col *= vec3(0.353, 0.275, 0.251) / vec3(0.62, 0.30, 0.21);          // Casa Aurarului (#5A4640)\n        if (kind > 2.5 && kind < 3.5) col = vec3(0.812, 0.498, 0.431) * (0.80 + 0.20 * smoothstep(0.0, 0.10, fract(tq.x / 0.6)));   // Palatul Josika: red standing-seam metal (#CF7F6E)\n      } else {\n        vec2 tg = normalize(vec2(-n.y, n.x) + 1e-5);\n        float wl = vWall.y, uu = wl > 0.0 ? vWall.x : dot(vLocal.xy, tg), vv = vLocal.z;\n        float gn = fract(sin(dot(floor(vec2(uu, vv) * 14.0), vec2(127.1, 311.7))) * 43758.5453) * 2.0 - 1.0;\n        float grain = pow(abs(gn), 0.5);                                     // |noise| ^ density, density 0.5 (after tsl-textures, concrete)\n        col = pl * (0.88 + 0.12 * grain);\n        float st = eaveH < 5.0 ? eaveH : 3.2, bay = wl > 0.0 ? wl / max(1.0, floor(wl / 2.4)) : 2.4;   // windows centred on their own wall\n        float bayId = floor(uu / bay), storey = floor(vv / st);\n        vec2 cell = vec2(fract(uu / bay), fract(vv / st));\n        float storeys = max(1.0, floor(eaveH / st + 0.3));\n        float inRow = step(vv, storeys * st);\n        float bh = fract(sin(bayId * 91.7 + hsh * 37.0) * 43758.5453);\n        // the door: one bay in about five on the ground floor, wood, with a light arch above\n        float isDoor = step(0.8, bh) * (1.0 - step(0.5, storey)) * (1.0 - step(0.5, kind));\n        float door = isDoor * step(0.24, cell.x) * step(cell.x, 0.76) * step(cell.y, 0.74);\n        float arch = isDoor * step(0.20, cell.x) * step(cell.x, 0.80) * step(0.74, cell.y) * step(cell.y, 0.82);\n        // the window: glass with a cross of glazing bars, a surround, a sill casting a soft shadow, shutters on some\n        float win = (1.0 - isDoor) * step(0.30, cell.x) * step(cell.x, 0.70) * step(0.30, cell.y) * step(cell.y, 0.80) * inRow;\n        float sur = (1.0 - isDoor) * step(0.24, cell.x) * step(cell.x, 0.76) * step(0.24, cell.y) * step(cell.y, 0.86) * inRow;\n        float sill = (1.0 - isDoor) * step(0.20, cell.x) * step(cell.x, 0.80) * step(0.20, cell.y) * step(cell.y, 0.25) * inRow;\n        float sillSh = (1.0 - isDoor) * step(0.22, cell.x) * step(cell.x, 0.78) * smoothstep(0.20, 0.10, cell.y) * step(0.08, cell.y) * inRow;\n        float shut = (1.0 - isDoor) * step(0.55, fract(bh * 7.0)) * (step(0.16, cell.x) * step(cell.x, 0.24) + step(0.76, cell.x) * step(cell.x, 0.84)) * step(0.30, cell.y) * step(cell.y, 0.80) * inRow;\n        float mull = clamp(step(abs(cell.x - 0.5), 0.018) + step(abs(cell.y - 0.58), 0.014), 0.0, 1.0);\n        float lit = step(0.72, fract(bh * 13.0 + storey * 0.37));           // a few windows catching the sky\n        vec3 glassC = mix(vec3(0.16, 0.22, 0.29), vec3(0.50, 0.63, 0.74), cell.y);\n        glassC = mix(glassC, vec3(0.80, 0.88, 0.93), 0.45 * lit);\n        col = mix(col, col * 0.80, sillSh * 0.7);\n        col = mix(col, vec3(0.95, 0.93, 0.88), sur * 0.9);\n        col = mix(col, mix(glassC, vec3(0.94, 0.93, 0.89), mull), win);\n        col = mix(col, vec3(0.97, 0.95, 0.90), sill);\n        col = mix(col, vec3(0.30, 0.38, 0.30) * (0.85 + 0.15 * step(0.5, fract(cell.y * 18.0))), shut);   // green louvred shutters\n        col = mix(col, vec3(0.36, 0.24, 0.16) * (0.85 + 0.15 * step(0.5, fract(cell.x * 8.0))), door);    // a planked wooden door\n        col = mix(col, vec3(0.95, 0.93, 0.88), arch);\n        col = mix(col, col * 0.9, step(abs(fract(vv / st) - 0.02), 0.012) * step(0.5, storey));             // the string course between storeys\n        float pj = step(0.9, vv) ;\n        vec3 stone = vec3(0.62, 0.58, 0.52) * (0.9 + 0.1 * step(0.5, fract(uu / 0.8 + 0.5 * floor(vv / 0.45))));\n        col = mix(stone * (0.92 + 0.08 * step(0.06, fract(vv / 0.45))), col, pj);                           // a stone plinth with joints\n        col = mix(col, vec3(0.96, 0.94, 0.89), step(eaveH - 0.38, vv) * step(vv, eaveH + 0.02));               // the cornice, at the eave\n        col = mix(col, pl * (0.86 + 0.14 * grain), step(eaveH + 0.02, vv));                                    // the gable above it: plain plaster\n        col *= 1.0 - 0.12 * smoothstep(eaveH - 0.9, eaveH - 0.38, vv) * step(vv, eaveH);                       // its shadow on the wall\n        if (kind > 0.5 && kind < 3.5) col = pl * (0.88 + 0.12 * grain);   // a modeled house: the plain wall; its windows, bands and portal are built pieces (below, aTint)\n        if (kind > 3.5) {   // the house's own entrance, in the middle of its main wall: an ogival stone portal (Casa Matia), a round gate (Casa Aurarului), a plain door\n          float du = abs(uu - wl * 0.5), dw = kind < 1.5 ? 0.85 : kind < 2.5 ? 1.25 : 1.0, dh = kind < 1.5 ? 1.5 : kind < 2.5 ? 1.5 : 2.4;\n          float ah = kind < 1.5 ? 1.732 * dw : kind < 2.5 ? dw : 0.0, tp = vv - dh;\n          float hw = tp <= 0.0 ? dw : kind < 1.5 ? sqrt(max(0.0, 4.0 * dw * dw - tp * tp)) - dw : kind < 2.5 ? sqrt(max(0.0, dw * dw - tp * tp)) : -1.0;\n          float hw2 = tp <= 0.0 ? dw + 0.24 : kind < 1.5 ? sqrt(max(0.0, 4.0 * (dw + 0.24) * (dw + 0.24) - tp * tp)) - dw - 0.24 + 0.24 : kind < 2.5 ? sqrt(max(0.0, (dw + 0.24) * (dw + 0.24) - tp * tp)) : (tp < 0.24 ? dw + 0.24 : -1.0);\n          float inD = mainW * step(du, hw) * step(tp, ah), fr = mainW * step(du, hw2) * step(tp, ah + 0.24);\n          col = mix(col, vec3(0.80, 0.78, 0.72) * (0.9 + 0.1 * grain), fr);\n          col = mix(col, vec3(0.30, 0.20, 0.13) * (0.82 + 0.18 * step(0.5, fract(uu * 3.0))), inD);\n        }\n        if (vWall.x < -1.5) col = vTint * (0.93 + 0.07 * grain);   // a modeled element in its own flat colour\n      }\n      outc = col * shade;\n    }\n    if (uGlass > 0.0 && vYear > 0.0 && vK > 0.02) {\n      // Glass while it rises and for uGlass years after (the physical mesh), then the colour fills in from the ground up.\n      float t = clamp((uYear - (vYear + uRiseF)) / uGlass, 0.0, 1.0);\n      float hgt = max(vTop, 0.5), rel = clamp(vLocal.z / hgt, 0.0, 1.0);\n      float fill = smoothstep(rel - 0.15, rel + 0.15, t * 1.3 - 0.15);            // the colour climbing the wall\n      if (uNoFill > 0.5 || fill < 0.01) discard;       // the glass is the physical mesh below (glassMaterial); here only the colour climbing\n      a = fill;\n    }\n    gl_FragColor = vec4(outc, a);\n    return;\n  }\n  // An epoch standing in for a year: vertical stripes, paler.\n  if (vEst > 0.5 && fract(gl_FragCoord.x / 7.0) < 0.35) c = mix(c, vec3(1.0), 0.45);\n  gl_FragColor = vec4(c * shade, 1.0);\n}";
function O(e) {
	return new u({
		transparent: !0,
		depthWrite: !1,
		side: 2,
		uniforms: {
			uYear: e.uYear,
			uRise: e.uRise,
			uGlass: e.uGlass,
			uUnknownAt: e.uUnknownAt,
			uUnknownSpan: e.uUnknownSpan,
			uSun: e.uSun,
			uView: e.uView
		},
		vertexShader: "\nattribute float aYear;\nattribute float aRnd;\nattribute float aGround;\nattribute float aDrop;\nuniform float uYear; uniform float uRise; uniform float uGlass; uniform float uUnknownAt; uniform float uUnknownSpan;\nvarying float vOn; varying float vRel; varying vec3 vP; varying float vTopH;\nvoid main() {\n  vRel = position.z > 0.01 ? 1.0 : 0.0; vTopH = position.z;\n  float gk = aYear > 0.0 ? smoothstep(aYear, aYear + max(uRise, 0.001), uYear) : 0.0;\n  float gfill = clamp((uYear - (aYear + uRise)) / max(uGlass, 0.001), 0.0, 1.0);\n  vOn = 1.0 - smoothstep(0.55, 1.0, gfill);\n  if (aYear <= 0.0) { float u0 = uUnknownAt + aRnd * uUnknownSpan; gk = uUnknownAt > 0.0 ? smoothstep(u0, u0 + max(uUnknownSpan * 0.1, 0.4), uYear) : 1.0; vOn = 1.0; }\n  vec3 p = position; p.z *= gk;\n  if (gk < 0.02) p = vec3(0.0); else if (position.z < 0.01) p.z -= aDrop * gk;\n  vP = p;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p.xy, p.z + (gk < 0.02 ? 0.0 : aGround), 1.0);\n}",
		fragmentShader: "\nuniform vec3 uSun; uniform vec3 uView;\nvarying float vOn; varying float vRel; varying vec3 vP; varying float vTopH;\nvoid main() {\n  if (vOn <= 0.01) discard;\n  vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));\n  vec3 v = -normalize(uView);\n  if (dot(n, v) < 0.0) n = -n;\n  float up = clamp(n.z, 0.0, 1.0);\n  float sun = max(dot(n, normalize(uSun)), 0.0);\n  float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0);\n  vec3 lit = vec3(1.0, 1.0, 1.0), shadeC = vec3(0.66, 0.77, 0.87);          // white in the light, a cool pale blue in its own shade\n  vec3 body = mix(shadeC, lit, clamp(0.25 + 0.55 * up + 0.5 * sun, 0.0, 1.0));\n  body = mix(body, vec3(0.86, 0.93, 0.97), 0.25 * (1.0 - vRel));                  // denser, cooler towards the foot (thickness)\n  float floors = step(0.9, fract(vP.z / 3.2)) * (1.0 - up);\n  body = mix(body, vec3(0.70, 0.80, 0.88), 0.35 * floors);                       // the floors seen through\n  float rim = smoothstep(0.90, 1.0, vRel) * (1.0 - up) + 0.5 * smoothstep(0.08, 0.0, vRel);\n  vec3 h = normalize(normalize(uSun) + v);\n  float spec = pow(max(dot(n, h), 0.0), 60.0);\n  vec3 col = body + vec3(1.0) * (0.35 * rim + 0.45 * fres + 0.9 * spec);\n  float a = clamp(0.62 + 0.2 * up + 0.3 * rim + 0.3 * fres + 0.4 * spec, 0.0, 0.97);\n  gl_FragColor = vec4(min(col, vec3(1.0)), a * vOn);\n}"
	});
}
var k = "fx:reveal:growth";
function A(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
		let [o, s] = n[i], [c, l] = n[a];
		s > t != l > t && e < (c - o) * (t - s) / (l - s) + o && (r = !r);
	}
	return r;
}
var j = class {
	id = "three:reveal";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new l();
	camera = new v();
	mesh;
	glass;
	lit = !1;
	origin = new b();
	sourceKey;
	look;
	palette;
	lastKey = "";
	tiles = 0;
	uniforms = {
		uYear: { value: 3e3 },
		uRise: { value: 3 },
		uTw: { value: 0 },
		uUnknownAt: { value: 0 },
		uUnknownSpan: { value: 0 },
		uNoFill: { value: 0 },
		uDetail: { value: 0 },
		uGlass: { value: 0 },
		uGlassV: { value: 0 },
		uRiseF: { value: 3 },
		uView: { value: new g(0, .7, -.7) },
		uColors: { value: [
			new c(),
			new c(),
			new c(),
			new c()
		] },
		uStops: { value: [
			0,
			0,
			0,
			0
		] },
		uEras: { value: 1 },
		uUnknown: { value: new c("#c9ccd1") },
		uNew: { value: new c("#0b6f86") },
		uNewSince: { value: 10 },
		uHatch: { value: 1 },
		uSun: { value: new g(.3, .3, .9) }
	};
	material = new u({
		vertexShader: E,
		fragmentShader: D,
		uniforms: this.uniforms,
		side: 2
	});
	rebuild = () => this.build();
	onTile = (e) => {
		e.tile && (e.sourceId === this.sourceKey || e.sourceId === k) && this.tiles++;
	};
	growthUrl;
	datedUrl;
	dated = null;
	constructor(e, t, n, r, i) {
		this.sourceKey = e, this.look = t, this.palette = n, this.growthUrl = r, this.datedUrl = i, this.apply();
	}
	setYear(t) {
		this.uniforms.uYear.value = t, e.year = t, this.map?.triggerRepaint();
	}
	setLook(e, t) {
		let n = e.unknownHeight !== this.look.unknownHeight || e.style !== this.look.style || e.from !== this.look.from;
		this.look = e, this.palette = t, this.apply(), n && (this.lastKey = "", this.build()), this.map?.triggerRepaint();
	}
	setSun(e) {
		this.uniforms.uSun.value.set(e[0], e[1], e[2]).normalize(), this.map?.triggerRepaint();
	}
	apply() {
		let t = this.uniforms, n = this.palette, r = this.look;
		t.uTw.value = +(r.style === "timewalk"), t.uUnknownAt.value = Number(r.unknownAt) || 0, t.uUnknownSpan.value = Number(r.unknownSpan) || 0, t.uGlass.value = Number(r.glassYears) || 0, t.uGlassV.value = t.uGlass.value, t.uNoFill.value = +(r.fill === "realism"), t.uDetail.value = +!!r.detail, e.gate = t.uTw.value > .5 && t.uNoFill.value > .5 ? r.rise + .7 * t.uGlass.value : 0, e.onlyDated = t.uTw.value > .5 && t.uNoFill.value > .5, t.uRiseF.value = r.rise, this.material.transparent = t.uGlass.value > 0, this.glass && (this.glass.visible = t.uTw.value > .5 && t.uGlass.value > 0), t.uRise.value = r.rise, t.uNewSince.value = r.newSince, t.uHatch.value = +!!r.hatchNew, t.uUnknown.value.set(r.unknown || n.unknown), t.uNew.value.set(r.newColor || n.accent);
		let i = n.eras.length ? n.eras.slice(0, 4) : [0];
		t.uEras.value = i.length;
		for (let e = 0; e < 4; e++) t.uStops.value[e] = i[Math.min(e, i.length - 1)], t.uColors.value[e].set(n.colors[Math.min(e, n.colors.length - 1)] ?? n.accent);
	}
	onAdd(e, t) {
		if (this.map = e, this.renderer = C(e, t), e.on("idle", this.rebuild), e.on("sourcedata", this.onTile), this.growthUrl && !e.getSource(k)) try {
			e.addSource(k, {
				type: "vector",
				url: this.growthUrl
			}), e.addLayer({
				id: k,
				type: "fill",
				source: k,
				"source-layer": "growth",
				paint: { "fill-opacity": 0 }
			});
		} catch {}
		this.datedUrl && !this.dated && fetch(this.datedUrl).then((e) => e.ok ? e.json() : null).then((e) => {
			if (!e?.features) return;
			let t = [];
			for (let n of e.features) for (let e of a(n.geometry)) typeof n.properties.year == "number" && t.push({
				id: String(n.properties.id ?? ""),
				name: String(n.properties.name ?? ""),
				ring: e[0],
				h: typeof n.properties.h == "number" ? n.properties.h : null,
				year: n.properties.year
			});
			this.dated = t, this.lastKey = "", this.build();
		}).catch(() => void 0), this.build();
	}
	onRemove() {
		e.year = 1e9, e.gate = 0, e.onlyDated = !1, this.map?.off("idle", this.rebuild), this.map?.off("sourcedata", this.onTile);
		try {
			this.map?.getLayer(k) && this.map.removeLayer(k), this.map?.getSource(k) && this.map.removeSource(k);
		} catch {}
		this.mesh?.geometry.dispose(), this.material.dispose(), w(this.renderer), this.renderer = void 0;
	}
	extras = [];
	pending = 0;
	stale = [];
	build(e = 0) {
		let c = this.map;
		if (!c || !c.getSource(this.sourceKey) || c.getZoom() < 12.5) {
			this.mesh && (this.mesh.visible = !1);
			return;
		}
		let l = c.getCenter(), u = c.getZoom() < 15.2, g = u ? 2 : 4, v = `${l.lng.toFixed(g)},${l.lat.toFixed(g)},${Math.floor(c.getZoom())},${this.tiles},${c.getTerrain() ? Math.round(c.queryTerrainElevation(l) ?? -1) : "flat"}`;
		if (!e) {
			if (v === this.lastKey && this.mesh) {
				this.mesh.visible = !0;
				return;
			}
			this.lastKey = v, this.pending = 0, this.stale.push(...this.extras), this.extras = [];
		}
		let b = x(l, this.origin), S = c.getBounds(), C = Math.max((S.getEast() - S.getWest()) * (u ? .3 : .15), .0055), w = Math.max((S.getNorth() - S.getSouth()) * (u ? .3 : .15), .0038), E = (e, t) => e > S.getWest() - C && e < S.getEast() + C && t > S.getSouth() - w && t < S.getNorth() + w, D = /* @__PURE__ */ new Set(), k = [], A = !!c.getTerrain(), j = this.look.style === "timewalk", M = j ? null : this.epochIndex(c);
		for (let e of o(c, this.sourceKey, "buildings")) {
			let t = String(e.properties?.id ?? e.id ?? ""), o = a(e.geometry), s = o[0]?.[0]?.[0] ?? null;
			if (!t || !s || !E(s[0], s[1])) continue;
			let l = o[0]?.[0] ?? [], u = l[Math.floor(l.length / 2)] ?? s, d = `${t}@${s[0].toFixed(6)},${s[1].toFixed(6)}@${l.length}@${u[0].toFixed(6)},${u[1].toFixed(6)}`;
			if (D.has(d)) continue;
			D.add(d);
			let f = typeof e.properties?.h == "number" ? e.properties.h : null, p = typeof e.properties?.year == "number" && e.properties.year > 0 ? e.properties.year : 0;
			if (p && this.dated) continue;
			let m = 0;
			if (!p && M) {
				let e = o[0]?.[0], t = e ? M(e.reduce((e, t) => e + t[0], 0) / e.length, e.reduce((e, t) => e + t[1], 0) / e.length) : null;
				t && (p = t <= 1975 ? 1 : t, m = 1);
			}
			let h = p || j ? f ?? 9 : Math.min(f ?? this.look.unknownHeight, this.look.unknownHeight);
			for (let e of o) {
				let a = 0, o = 0;
				if (A && T.enabled) {
					let t = r(n(e[0]).map((e) => c.queryTerrainElevation(e)));
					t && (a = t.hi, o = t.hi - t.lo + i);
				} else if (A) {
					let t = e[0], n = Math.max(1, Math.ceil(t.length / 8));
					a = -Infinity;
					for (let e = 0; e < t.length; e += n) {
						let n = c.queryTerrainElevation(t[e]);
						n != null && n > a && (a = n);
					}
					Number.isFinite(a) || (a = 0);
				}
				let l = e[0].map(([e, t]) => b(e, t)), u = Math.sin(s[0] * 12989.8 + s[1] * 78233) * 43758.5453;
				k.push({
					ring: l,
					height: h,
					year: p,
					est: m,
					d: Math.hypot(l[0][0], l[0][1]),
					rnd: u - Math.floor(u),
					ground: a,
					drop: o,
					id: t
				});
			}
		}
		let N = {
			"Casa Matia": 1,
			"Casa Aurarului": 2,
			"Palatul Jósika": 3,
			"Palatul Reduta": 4
		}, P = [];
		if (this.dated) for (let e of this.dated) {
			if (!e.ring.length || !E(e.ring[0][0], e.ring[0][1])) continue;
			let t = 0, a = 0;
			if (A && T.enabled) {
				let o = r(n(e.ring).map((e) => c.queryTerrainElevation(e)));
				o && (t = o.hi, a = o.hi - o.lo + i);
			} else if (A) {
				let n = Math.max(1, Math.ceil(e.ring.length / 8));
				t = -Infinity;
				for (let r = 0; r < e.ring.length; r += n) {
					let n = c.queryTerrainElevation(e.ring[r]);
					n != null && n > t && (t = n);
				}
				Number.isFinite(t) || (t = 0);
			}
			P.push({
				ring: e.ring.map(([e, t]) => b(e, t)),
				height: e.h ?? 6,
				year: e.year,
				ground: t,
				drop: a,
				kind: N[e.name] ?? 0
			});
		}
		{
			let e = /* @__PURE__ */ new Map(), t = [], n = (e) => {
				let t = Infinity, n = Infinity, r = -Infinity, i = -Infinity;
				for (let [a, o] of e) t = Math.min(t, a), n = Math.min(n, o), r = Math.max(r, a), i = Math.max(i, o);
				return {
					x0: t,
					y0: n,
					x1: r,
					y1: i
				};
			}, r = k.map((e) => ({
				f: e,
				b: n(e.ring)
			})).sort((e, t) => (t.b.x1 - t.b.x0) * (t.b.y1 - t.b.y0) - (e.b.x1 - e.b.x0) * (e.b.y1 - e.b.y0));
			for (let { f: n, b: i } of r) {
				let r = n.id ?? "", a = e.get(r) ?? [];
				r && a.some((e) => i.x0 >= e.x0 - .5 && i.y0 >= e.y0 - .5 && i.x1 <= e.x1 + .5 && i.y1 <= e.y1 + .5) || (a.push(i), e.set(r, a), t.push(n));
			}
			k.length = 0, k.push(...t);
		}
		let F = k.sort((e, t) => e.d - t.d), I = F.slice(e * 9e3, (e + 1) * 9e3);
		this.pending = u && F.length > (e + 1) * 9e3 && e < 7 ? e + 1 : 0;
		let L = t(I.map((e) => ({
			ring: e.ring,
			height: e.height,
			lit: 0,
			seed: 0
		})), 0), R = [], z = [], B = [], V = [], H = [];
		for (let e of I) {
			let t = e.ring;
			if (!(t.length < 4)) {
				for (let n = 0; n < t.length - 1; n++) if (!(Math.hypot(t[n + 1][0] - t[n][0], t[n + 1][1] - t[n][1]) < .5)) for (let t = 0; t < 6; t++) R.push(e.year), z.push(e.est), B.push(e.rnd), V.push(e.ground), H.push(e.drop);
			}
		}
		let U = Array.from(L.positions);
		for (let e of I) {
			let t = e.ring;
			if (t.length < 4) continue;
			let n = t.slice(0, -1).map(([e, t]) => new _(e, t)), r = [];
			try {
				r = h.triangulateShape(n, []);
			} catch {
				r = [];
			}
			for (let [t, i, a] of r) for (let r of [
				t,
				i,
				a
			]) U.push(n[r].x, n[r].y, e.height), R.push(e.year), z.push(e.est), B.push(e.rnd), V.push(e.ground), H.push(e.drop);
		}
		let W = Array(U.length / 3 * 2).fill(0), G = Array(U.length / 3).fill(0), K = Array(U.length / 3).fill(0), q = Array(U.length).fill(0), J = (e) => {
			let t = parseInt(e.slice(1), 16);
			return [
				(t >> 16 & 255) / 255,
				(t >> 8 & 255) / 255,
				(t & 255) / 255
			];
		}, Y = (e) => {
			let t = e.ring.slice(0, e.ring.length > 1 && e.ring[0][0] === e.ring[e.ring.length - 1][0] && e.ring[0][1] === e.ring[e.ring.length - 1][1] ? -1 : void 0);
			if (t.length < 3) return;
			let n = t.reduce((e, t) => e + t[0], 0) / t.length, r = t.reduce((e, t) => e + t[1], 0) / t.length, i = e.kind === 1 ? {
				lat: 46.771035,
				lng: 23.587497,
				az: 158.7
			} : e.kind === 2 ? {
				lat: 46.768801,
				lng: 23.593303,
				az: 168.7
			} : {
				lat: 46.768858,
				lng: 23.589449,
				az: 61
			}, a = b(i.lng, i.lat), o = i.az * Math.PI / 180, s = b(i.lng + Math.sin(o) * 1e-4 / Math.cos(i.lat * Math.PI / 180), i.lat + Math.cos(o) * 1e-4), c = Math.hypot(s[0] - a[0], s[1] - a[1]) || 1, l = [(s[0] - a[0]) / c, (s[1] - a[1]) / c], u = [-l[1], l[0]];
			(n - a[0]) * u[0] + (r - a[1]) * u[1] < 0 && (u = [l[1], -l[0]]);
			let d = t.reduce((e, t) => Math.hypot(t[0] - a[0], t[1] - a[1]) < Math.hypot(e[0] - a[0], e[1] - a[1]) ? t : e, t[0]), f = (e, t) => [d[0] + u[0] * e + l[0] * t, d[1] + u[1] * e + l[1] * t], p = (e) => (e[0] - d[0]) * u[0] + (e[1] - d[1]) * u[1], m = (e) => {
				let n = f(e, 8), r = Infinity;
				for (let e = 0; e < t.length; e++) {
					let i = t[e], a = t[(e + 1) % t.length], o = a[0] - i[0], s = a[1] - i[1], c = -l[0] * s + l[1] * o;
					if (Math.abs(c) < 1e-9) continue;
					let u = ((i[0] - n[0]) * s - (i[1] - n[1]) * o) / c, d = ((i[0] - n[0]) * -l[1] - (i[1] - n[1]) * -l[0]) / c;
					u >= 0 && d >= 0 && d <= 1 && u < r && (r = u);
				}
				return Number.isFinite(r) ? 8 - r : 0;
			}, h = e.height, g = (t, n, r, i, a, o) => {
				U.push(t, n, r), R.push(e.year), z.push(0), B.push(0), V.push(e.ground), H.push(e.drop), W.push(i, a), G.push(h), K.push(e.kind), q.push(...o ?? [
					0,
					0,
					0
				]);
			}, _ = (e, t, n) => {
				for (let r of [
					0,
					1,
					2,
					0,
					2,
					3
				]) g(e[r][0], e[r][1], t[r], -3, 0, n);
			}, v = (e, t, n, r, i, a = .06) => {
				let o = J(i), s = Math.max(1, Math.ceil((t - e) / 1.5));
				for (let i = 0; i < s; i++) {
					let c = e + (t - e) * i / s, l = e + (t - e) * (i + 1) / s, u = m((c + l) / 2) + a;
					_([
						f(c, u),
						f(l, u),
						f(l, u),
						f(c, u)
					], [
						n,
						n,
						r,
						r
					], o);
				}
			}, y = (e, t, n) => {
				let r = J(t), i = e.reduce((e, t) => e + t[0], 0) / e.length, a = e.reduce((e, t) => e + t[1], 0) / e.length, o = m(i) + n, s = f(i, o);
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = e[(t + 1) % e.length], c = f(n[0], o), l = f(i[0], o);
					g(s[0], s[1], a, -3, 0, r), g(c[0], c[1], n[1], -3, 0, r), g(l[0], l[1], i[1], -3, 0, r);
				}
			}, x = (e, t, n, r, i, a, o) => {
				let s = J(o), c = [
					f(e, n),
					f(t, n),
					f(t, r),
					f(e, r)
				];
				for (let e = 0; e < 4; e++) _([
					c[e],
					c[(e + 1) % 4],
					c[(e + 1) % 4],
					c[e]
				], [
					i,
					i,
					a,
					a
				], s);
				_(c, [
					a,
					a,
					a,
					a
				], s), _(c, [
					i,
					i,
					i,
					i
				], s);
			}, S = (e, t, n, r, i, a) => {
				let o = J(a), s = f(e, t);
				for (let e = 0; e < 10; e++) {
					let t = e / 10 * Math.PI * 2, a = (e + 1) / 10 * Math.PI * 2, c = [s[0] + Math.cos(t) * n, s[1] + Math.sin(t) * n], l = [s[0] + Math.cos(a) * n, s[1] + Math.sin(a) * n];
					_([
						c,
						l,
						l,
						c
					], [
						r,
						r,
						i,
						i
					], o);
				}
			}, C = (e, t, n, r, i, a = .15, o = !0) => {
				v(e - t / 2 - a, e + t / 2 + a, n - a, r + a, i, .06), v(e - t / 2, e + t / 2, n, r, "#2E3236", .09), o && (v(e - .04, e + .04, n, r, i, .11), v(e - t / 2, e + t / 2, (n + r) / 2 - .04, (n + r) / 2 + .04, i, .11));
			}, w = (e, t, n, r) => {
				let i = [[e - t, 0], [e - t, n]];
				for (let a = 1; a < 6; a++) {
					let o = a / 6;
					i.push([e - t * (1 - o ** 1.6), n + (r - n) * Math.sin(o * Math.PI / 2)]);
				}
				i.push([e, r]);
				for (let a = 5; a >= 1; a--) {
					let o = a / 6;
					i.push([e + t * (1 - o ** 1.6), n + (r - n) * Math.sin(o * Math.PI / 2)]);
				}
				return i.push([e + t, n], [e + t, 0]), i;
			}, T = (e, t, n, r, i) => {
				h = t;
				let a = (e) => {
					let t = r[0] - n[0], i = r[1] - n[1], a = t * t + i * i || 1, o = Math.max(0, Math.min(1, ((e[0] - n[0]) * t + (e[1] - n[1]) * i) / a));
					return [n[0] + o * t, n[1] + o * i];
				};
				for (let n = 0; n < e.length; n++) {
					let r = e[n], o = e[(n + 1) % e.length], s = Math.hypot(o[0] - r[0], o[1] - r[1]);
					if (s < .05) continue;
					g(r[0], r[1], 0, 0, s), g(o[0], o[1], 0, s, s), g(o[0], o[1], t, s, s), g(r[0], r[1], 0, 0, s), g(o[0], o[1], t, s, s), g(r[0], r[1], t, 0, s);
					let c = a(r), l = a(o);
					g(r[0], r[1], t, -1, 0), g(o[0], o[1], t, -1, 0), g(c[0], c[1], i, -1, 0), Math.hypot(c[0] - l[0], c[1] - l[1]) > .05 && (g(o[0], o[1], t, -1, 0), g(l[0], l[1], i, -1, 0), g(c[0], c[1], i, -1, 0));
				}
			}, E = (e, t) => {
				let n = [];
				for (let r = 0; r < e.length; r++) {
					let i = e[r], a = e[(r + 1) % e.length], o = t(p(i)), s = t(p(a));
					if (o >= 0 && n.push(i), o * s < 0) {
						let e = o / (o - s);
						n.push([i[0] + (a[0] - i[0]) * e, i[1] + (a[1] - i[1]) * e]);
					}
				}
				return n;
			}, D = (e) => (e[0] - d[0]) * l[0] + (e[1] - d[1]) * l[1], O = (e, t) => {
				let n = [];
				for (let r = 0; r < e.length; r++) {
					let i = e[r], a = e[(r + 1) % e.length], o = t(D(i)), s = t(D(a));
					if (o >= 0 && n.push(i), o * s < 0) {
						let e = o / (o - s);
						n.push([i[0] + (a[0] - i[0]) * e, i[1] + (a[1] - i[1]) * e]);
					}
				}
				return n;
			}, k = (e, n, r, i, a, o) => {
				let s = O(t, (t) => t + e), c = O(t, (t) => -e - t);
				if (c.length >= 3) {
					let t = c.map(p), n = c.map(D), r = Math.min(...t), i = Math.max(...t), a = (Math.min(...n) - e) / 2, s = Math.max(1, (-e - Math.min(...n)) / 2), l = Math.min(s, (i - r) / 2 - .5);
					T(c, o, f(r + l, a), f(i - l, a), o + Math.min(4, s * .47));
				}
				T(s.length >= 3 ? s : t, n, f(r, -e / 2), f(i, -e / 2), a);
			};
			if (e.kind === 1) {
				let e = "#CDB78F";
				k(11.5, 7.4, .3, 13.45, 13, 6.6), v(4.75, 5.25, 0, 7.3, e), C(2.5, 1.2, 1.2, 2.8, e), C(6.2, 1.2, 1.2, 2.8, e), C(16.6, 1.25, 1, 2.6, e);
				for (let t of [
					2.7,
					6.3,
					9.5
				]) C(t, 1.2, 4.5, 6.05, e);
				for (let t of [13.6, 16.5]) C(t, 1.7, 4.2, 6.15, e), v(t - 1.05, t + 1.05, 6.3, 6.5, e, .12);
				y(w(9.5, 1.55, 1.4, 3.2), e, .07), y(w(9.5, 1.15, 1.3, 2.8), "#67391B", .11), v(7.4, 8, 2.3, 2.7, "#3F3A33", .07), v(12.3, 13.3, 1.6, 3.3, "#3F3A33", .07), v(14.2, 15.2, 1.7, 3.2, "#3F3A33", .07);
				for (let e of [
					5.6,
					6.9,
					9.1,
					12
				]) x(e - .3, e + .3, -6.05, -5.45, 12.4, 14.5, "#EDEBE6");
				x(12.1, 12.7, -2.8, -2.2, 9.6, 11.8, "#EDEBE6");
			} else if (e.kind === 2) {
				let e = E(t, (e) => 9.2 - e), n = E(t, (e) => e - 9.2), r = "#F3EDE6";
				n.length >= 3 && T(n, 5, f(12, -9), f(26, -9), 7.5), e.length >= 3 && T(e, 7, f(4.6, -4.2), f(4.6, -5.3), 12), h = 7, v(0, 9.1, 3.4, 3.7, r, .08);
				for (let e of [
					2,
					4.6,
					7.3
				]) C(e, .9, 1, 2.4, r, .1, !1), v(e - .7, e + .7, 2.45, 2.95, "#CDB48C", .12), C(e, .75, 4.4, 5.5, r, .1);
			} else {
				let e = "#EDEDEA", t = "#2B2B2B", n = 24.35;
				k(13, 13, 6.5, 17.85, 17.5, 10), v(0, n, 0, .6, "#B8B2A8");
				for (let [t, r] of [
					[4.6, 4.9],
					[9, 9.3],
					[10.15, 10.25],
					[11.9, 12.05],
					[12.6, 13]
				]) v(0, n, t, r, e, .08);
				for (let t of [5.7, 19.5]) v(t - .2, t + .2, 4.9, 12.6, e, .07);
				[
					2.9,
					7.7,
					10.25,
					12.8,
					15.35,
					17.9,
					21.7
				].forEach((t, n) => {
					C(t, 1.4, 5.5, 7.65, e, .14), C(t, 1.3, 10.2, 11.65, e, .12), n === 0 || n === 6 ? y([
						[t - .95, 7.85],
						[t + .95, 7.85],
						[t, 8.6]
					], e, .1) : v(t - .85, t + .85, 7.85, 8, e, .12);
				}), v(11.6, 14, 0, 3.6, "#1E1C1A", .07);
				for (let t of [
					2.9,
					6.6,
					19,
					21.9
				]) C(t, 2, .7, 3.5, e, .12, !1);
				let r = [
					8.75,
					11.05,
					14.55,
					16.85
				], i = m(12.8);
				for (let t of r) S(t, i + 2.2, .31, 0, 4.2, e), v(t - .25, t + .25, 0, 4.2, e, .05);
				x(8.3, 17.3, i, i + 2.6, 4.2, 4.9, e), x(8.3, 17.3, i + 2.5, i + 2.6, 4.9, 5.9, t), x(8.3, 8.4, i, i + 2.6, 4.9, 5.9, t), x(17.2, 17.3, i, i + 2.6, 4.9, 5.9, t), x(9.4, 16.2, i - .35, i - .15, 13, 13.45, "#F2F0EA");
				for (let t of [
					3,
					12.5,
					21
				]) x(t - .3, t + .3, -6.8, -6.2, 17, 18.7, e);
			}
		};
		for (let t of e ? [] : P) {
			if (t.kind >= 1 && t.kind <= 3) {
				Y(t);
				continue;
			}
			let e = t.ring.slice(0, t.ring.length > 1 && t.ring[0][0] === t.ring[t.ring.length - 1][0] && t.ring[0][1] === t.ring[t.ring.length - 1][1] ? -1 : void 0);
			if (e.length < 3) continue;
			let n = e.reduce((e, t) => e + t[0], 0) / e.length, r = e.reduce((e, t) => e + t[1], 0) / e.length, i = 0, a = 0, o = 0;
			for (let [t, s] of e) i += (t - n) ** 2, a += (t - n) * (s - r), o += (s - r) ** 2;
			let s = .5 * Math.atan2(2 * a, i - o), c = Math.cos(s), l = -Math.sin(s), u = c, d = Infinity, f = -Infinity;
			for (let [t, i] of e) {
				let e = (t - n) * l + (i - r) * u;
				d = Math.min(d, e), f = Math.max(f, e);
			}
			let p = (d + f) / 2, m = Math.max(.5, (f - d) / 2), g = (e) => (e[0] - n) * l + (e[1] - r) * u - p, v = (t.year < 1500 ? 52 : 35) * Math.PI / 180, y = Math.min(m * Math.tan(v), t.year < 1500 ? 7 : 4.5), b = (e) => t.height + y * Math.max(0, 1 - Math.abs(g(e)) / m), x = [];
			for (let t = 0; t < e.length; t++) {
				let n = e[t], r = e[(t + 1) % e.length], i = Math.hypot(r[0] - n[0], r[1] - n[1]), a = g(n), o = g(r);
				if (a * o < -1e-6) {
					let e = a / (a - o), s = [n[0] + (r[0] - n[0]) * e, n[1] + (r[1] - n[1]) * e];
					x.push({
						p: n,
						q: s,
						u0: 0,
						L: i,
						e: t
					}, {
						p: s,
						q: r,
						u0: i * e,
						L: i,
						e: t
					});
				} else x.push({
					p: n,
					q: r,
					u0: 0,
					L: i,
					e: t
				});
			}
			let S = x.map((e) => e.p), C = 0;
			for (let t = 0; t < e.length; t++) {
				let n = e[t], r = e[(t + 1) % e.length];
				C += n[0] * r[1] - r[0] * n[1];
			}
			let w = (e, t) => {
				let n = Math.hypot(t[0] - e[0], t[1] - e[1]) || 1, r = C > 0 ? 1 : -1;
				return [r * (t[1] - e[1]) / n, -r * (t[0] - e[0]) / n];
			}, T = -1, E = -1;
			if (t.kind) for (let n = 0; n < e.length; n++) {
				let r = e[n], i = e[(n + 1) % e.length], a = Math.hypot(i[0] - r[0], i[1] - r[1]), o = t.kind === 3 ? a * Math.max(.05, w(r, i)[0]) : a;
				o > E && (E = o, T = n);
			}
			let D = (e, n, r, i, a, o = t.kind) => {
				U.push(e, n, r), R.push(t.year), z.push(0), B.push(0), V.push(t.ground), H.push(t.drop), W.push(i, a), G.push(t.height), K.push(o), q.push(0, 0, 0);
			};
			for (let e of x) {
				let { p: n, q: r } = e, i = Math.hypot(r[0] - n[0], r[1] - n[1]);
				if (i < .05) continue;
				let a = b(n), o = b(r), s = t.kind + (e.e === T ? .5 : 0);
				D(n[0], n[1], 0, e.u0, e.L, s), D(r[0], r[1], 0, e.u0 + i, e.L, s), D(r[0], r[1], o, e.u0 + i, e.L, s), D(n[0], n[1], 0, e.u0, e.L, s), D(r[0], r[1], o, e.u0 + i, e.L, s), D(n[0], n[1], a, e.u0, e.L, s);
			}
			if (t.kind === 3 && T >= 0) {
				let n = e[T], r = e[(T + 1) % e.length], i = Math.hypot(r[0] - n[0], r[1] - n[1]) || 1, a = (r[0] - n[0]) / i, o = (r[1] - n[1]) / i, [s, c] = w(n, r), l = (n[0] + r[0]) / 2, u = (n[1] + r[1]) / 2, d = Math.min(i * .5, 8), f = Math.min(3.4, t.height * .55), p = (e, t) => [l + a * e + s * t, u + o * e + c * t], m = (e, t, n, r, i, a) => {
					let o = [
						p(e, n),
						p(t, n),
						p(t, r),
						p(e, r)
					];
					for (let e = 0; e < 4; e++) {
						let t = o[e], n = o[(e + 1) % 4];
						D(t[0], t[1], i, -2, 0), D(n[0], n[1], i, -2, 0), D(n[0], n[1], a, -2, 0), D(t[0], t[1], i, -2, 0), D(n[0], n[1], a, -2, 0), D(t[0], t[1], a, -2, 0);
					}
					for (let e of [i, a]) for (let t of [
						0,
						1,
						2,
						0,
						2,
						3
					]) D(o[t][0], o[t][1], e, -2, 0);
				};
				for (let e of [
					-.5,
					-1 / 6,
					1 / 6,
					.5
				]) m(e * d - .32, e * d + .32, 1.48, 2.12, 0, f);
				m(-d / 2 - .6, d / 2 + .6, 0, 2.3, f, f + .35), m(-d / 2 - .6, d / 2 + .6, 2.18, 2.3, f + .35, f + 1.25);
			}
			for (let e of [1, -1]) {
				let t = S.filter((t) => e * g(t) >= -1e-4);
				if (t.length < 3) continue;
				let n = [];
				try {
					n = h.triangulateShape(t.map(([e, t]) => new _(e, t)), []);
				} catch {
					n = [];
				}
				for (let e of n) for (let n of e) D(t[n][0], t[n][1], b(t[n]), -1, 0);
			}
		}
		let X = new p();
		if (X.setAttribute("aTint", new y(new Float32Array(q), 3)), X.setAttribute("aKind", new y(new Float32Array(K), 1)), X.setAttribute("aWall", new y(new Float32Array(W), 2)), X.setAttribute("aEave", new y(new Float32Array(G), 1)), X.setAttribute("position", new y(new Float32Array(U), 3)), X.setAttribute("aYear", new y(new Float32Array(R), 1)), X.setAttribute("aEst", new y(new Float32Array(z), 1)), X.setAttribute("aRnd", new y(new Float32Array(B), 1)), X.setAttribute("aGround", new y(new Float32Array(V), 1)), X.setAttribute("aDrop", new y(new Float32Array(H), 1)), X.computeBoundingSphere(), e) {
			let e = new d(X, this.material), t = new d(X, this.glass ? this.glass.material : this.material);
			e.frustumCulled = !1, t.frustumCulled = !1, t.renderOrder = 2, t.visible = !!this.glass?.visible, this.scene.add(e), this.glass ? (this.scene.add(t), this.extras.push(e, t)) : this.extras.push(e), this.map?.triggerRepaint();
		} else {
			if (this.glass && (this.glass.geometry = X), this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = X, this.mesh.visible = !0) : (this.mesh = new d(X, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh)), !this.glass && (this.glass = new d(X, O(this.uniforms)), this.glass.frustumCulled = !1, this.glass.renderOrder = 2, this.scene.add(this.glass), !this.lit)) {
				this.lit = !0;
				let e = new f("#ffffff", "#7f97ab", 1.25);
				e.position.set(0, 0, 1), this.scene.add(new m("#ffffff", .9), e);
				let t = new s("#ffffff", 1.4);
				t.position.copy(this.uniforms.uSun.value).multiplyScalar(1e3), this.scene.add(t);
			}
			this.glass.visible = this.uniforms.uTw.value > .5 && this.uniforms.uGlass.value > 0, c.triggerRepaint();
		}
	}
	epochIndex(e) {
		if (!e.getSource(k)) return null;
		let t = .005, n = /* @__PURE__ */ new Map();
		for (let r of o(e, k, "growth")) {
			let e = Number(r.properties?.epoch);
			if (e) for (let i of a(r.geometry)) {
				let r = i[0], a = Infinity, o = Infinity, s = -Infinity, c = -Infinity;
				for (let [e, t] of r) a = Math.min(a, e), o = Math.min(o, t), s = Math.max(s, e), c = Math.max(c, t);
				for (let i = Math.floor(a / t); i <= Math.floor(s / t); i++) for (let a = Math.floor(o / t); a <= Math.floor(c / t); a++) {
					let t = `${i},${a}`;
					n.has(t) || n.set(t, []), n.get(t).push({
						ring: r,
						epoch: e
					});
				}
			}
		}
		return n.size ? (e, r) => {
			for (let i of n.get(`${Math.floor(e / t)},${Math.floor(r / t)}`) ?? []) if (A(e, r, i.ring)) return i.epoch;
			return null;
		} : null;
	}
	render(e, t) {
		if (this.renderer && this.mesh?.visible && !(t.defaultProjectionData.projectionTransition > .01)) {
			if (this.pending) this.build(this.pending);
			else if (this.stale.length) {
				for (let e of this.stale) this.scene.remove(e), e.renderOrder !== 2 && e.geometry.dispose();
				this.stale = [];
			}
			for (let e of this.extras) e.renderOrder === 2 && (e.visible = !!this.glass?.visible);
			if (this.map) {
				let e = this.map.getBearing() * Math.PI / 180, t = this.map.getPitch() * Math.PI / 180;
				this.uniforms.uView.value.set(Math.sin(e) * Math.sin(t), Math.cos(e) * Math.sin(t), -Math.cos(t));
			}
			S(this.renderer, this.scene, this.camera, t, this.origin);
		}
	}
};
export { j as RevealLayer };
