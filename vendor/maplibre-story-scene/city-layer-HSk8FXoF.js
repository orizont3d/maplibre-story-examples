import { Ct as e, Qr as t, St as n, Yr as r, d as i, f as a, h as o, i as s, l as c, m as l, n as u, p as d, si as f, u as p } from "./fx-BVC9kUCe.js";
import { h as m, n as h, r as g } from "./traffic-source-_FMgdqr_.js";
import { c as _ } from "./cars-CCbss3M2.js";
import { i as v, n as y, o as b, r as x, s as ee } from "./roads-DcyxyM3N.js";
import { c as S, l as C, m as w, u as T } from "./building-look-DJtIU_VW.js";
import { t as E } from "./motion-jNm3kfKg.js";
import { n as D, t as O } from "./anim-clock-CYCznRoQ.js";
import { a as k, i as te, n as A, t as j } from "./walls-DaXZloa7.js";
import { r as ne } from "./traffic-ribbons-ZOouhHbC.js";
import { l as re } from "./drape-CJEuNbSK.js";
import { t as ie } from "./drape-flag-DurN5uaZ.js";
import { n as ae, r as oe, t as M } from "./tiles-bIZonZFb.js";
import { D as N, Dn as se, Et as P, On as F, Ot as I, Vt as L, b as R, dt as z, j as B, jn as V, nr as H, rr as U, tr as W, x as G, y as K, zt as q } from "./three.module-DNVJTf8V.js";
import { i as ce, r as le } from "./layer-camera-Bt6SLn8n.js";
import { n as ue, r as de } from "./renderers-B4sAkyYO.js";
import { bloomSources as J } from "./bloom-layer-B7wWGm-r.js";
import { t as fe } from "./tile-cut-T1SHlWPe.js";
import { n as Y, r as X, t as Z } from "./LineSegments2-D_50hIny.js";
import { a as pe, i as me, o as he, r as ge } from "./aerial-DeSwC98I.js";
import { a as _e, i as Q, n as ve, o as ye, r as be, s as xe, t as Se, u as Ce } from "./city-shaders-CY4e1SCm.js";
var we = .05;
function Te(e, t) {
	let n = A(e.map((e) => ({
		ring: e.ring,
		cut: e.cut,
		height: e.height,
		lit: e.known ? e.height : -e.height,
		seed: e.seed,
		ground: e.ground
	}))), r = [], i = [], a = [], o = [], s = [], c = [];
	if (t) for (let t of e) {
		if (t.ring.length < 4) continue;
		let e = (e) => e.slice(0, -1).map(([e, t]) => new W(e, t)), n = e(t.ring), l = (t.holes ?? []).filter((e) => e.length >= 4).map(e), u = n.concat(...l), d = t.height + t.ground + we, f = t.known ? t.height : -t.height;
		for (let e of V.triangulateShape(n, l)) for (let n of e) {
			let e = u[n];
			r.push(e.x, e.y, d), i.push(e.x, e.y), a.push(0, 0, 1), o.push(f), s.push(t.seed), c.push(0, 0, -1, 0);
		}
	}
	let l = n.count, u = r.length / 3, d = new Float32Array((l + u) * 3), f = new Float32Array((l + u) * 2), p = new Float32Array((l + u) * 3), m = new Float32Array(l + u), h = new Float32Array(l + u), g = new Float32Array((l + u) * 4);
	d.set(n.positions), f.set(n.uvs), m.set(n.floors), h.set(n.seeds), g.set(n.edges);
	for (let e = 0; e < l; e++) p[e * 3] = n.normals[e * 2], p[e * 3 + 1] = n.normals[e * 2 + 1];
	return d.set(r, l * 3), f.set(i, l * 2), p.set(a, l * 3), m.set(o, l), h.set(s, l), g.set(c, l * 4), {
		positions: d,
		uvs: f,
		normals: p,
		tops: m,
		seeds: h,
		edges: g,
		count: l + u,
		wallCount: l
	};
}
function Ee(e) {
	let t = new R();
	return t.setAttribute("position", new K(e.positions, 3)), t.setAttribute("uv", new K(e.uvs, 2)), t.setAttribute("normal", new K(e.normals, 3)), t.setAttribute("aTop", new K(e.tops, 1)), t.setAttribute("aSeed", new K(e.seeds, 1)), t.setAttribute("aEdge", new K(e.edges, 4)), t;
}
var De = "\nattribute float aTop;    // the wall's top above the ground (m); negative = the height is not known\nattribute float aSeed;\nattribute vec4 aEdge;    // along the wall from its corner, the wall's length, its index (-1 on a roof), the pier\nvarying vec2 vUv;\nvarying float vTop;\nvarying float vSeed;\nvarying vec4 vEdge;\nvarying vec3 vNormal;\nvarying float vH;        // the fragment's height above the ground: up the wall, or the roof's own\nvoid main() {\n  vUv = uv; vTop = aTop; vSeed = aSeed; vEdge = aEdge; vNormal = normal;\n  vH = normal.z > 0.5 ? abs(aTop) : uv.y;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}", Oe = "\nuniform int uStyle;          // 1 brick, 2 rainbow, 3 neon, 4 toon\nuniform float uStrength;\nuniform vec3 uSun;           // unit, local frame (x east, y north, z up); z <= 0 = night\nuniform float uNight;\nuniform float uTime;\nuniform vec3 uBrick;         // the brick's length, the course, the joint (m)\nuniform vec2 uBrickLook;     // relief, jitter\nuniform vec4 uRainbow;       // span (m), bands (m), hue at the ground, hue at the top\nuniform vec3 uRainbowLook;   // saturation, value, hue shift (turns)\nuniform vec3 uUnknown;\nuniform vec3 uNeonA;\nuniform vec3 uNeonB;\nuniform vec4 uNeon;          // spacing (m), width (m), glow, flicker\nuniform vec2 uNeonLook;      // wall darkening, lit by day too\nuniform vec4 uToon;          // roof lightening, shade darkening, the lit / shaded step, window darkness\nuniform vec4 uToonWin;       // meters per floor, meters per bay, windows on (1 / 0), outline width (m)\nuniform vec3 uToonLight;     // the fixed light (unit, local frame), not the sun: an illustration keeps its tones all day\nuniform float uToonLine;\nvarying vec2 vUv;\nvarying float vTop;\nvarying float vSeed;\nvarying vec4 vEdge;\nvarying vec3 vNormal;\nvarying float vH;\n\nfloat hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n\n// hue-saturation-value to RGB\nvec3 hsv2rgb(vec3 c) {\n  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);\n  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);\n  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);\n}\n\nvoid main() {\n  bool roof = vNormal.z > 0.5;\n  if (uStyle == 1) {\n    if (roof) discard;\n    float len = uBrick.x, course = uBrick.y, mortar = uBrick.z;\n    float row = floor(vUv.y / course);\n    float x = vUv.x + mod(row, 2.0) * 0.5 * len;\n    float col = floor(x / len);\n    vec2 f = vec2(x - col * len, vUv.y - row * course);\n    float edge = min(min(f.x, len - f.x), min(f.y, course - f.y));\n    float w = max(fwidth(edge), 1e-4);\n    float joint = 1.0 - smoothstep(mortar * 0.5 - w, mortar * 0.5 + w, edge);\n    // The bevel: a light line under the brick's top edge, a dark one over its bottom edge.\n    float bevel = (1.0 - smoothstep(0.0, course * 0.18, course - f.y)) - (1.0 - smoothstep(0.0, course * 0.18, f.y));\n    float lum = uBrickLook.y * 2.0 * (hash(vec2(col, row) + vSeed * 917.0) - 0.5) + uBrickLook.x * 0.4 * bevel;\n    lum = mix(lum, -uBrickLook.x, joint);\n    // Under a few pixels per course the pattern is noise: it fades to the plain wall.\n    float px = course / max(fwidth(vUv.y) + fwidth(vUv.x) * 0.25, 1e-5);\n    lum *= smoothstep(1.5, 4.0, px) * uStrength;\n    gl_FragColor = lum >= 0.0 ? vec4(vec3(lum), lum) : vec4(0.0, 0.0, 0.0, -lum);\n    return;\n  }\n  vec3 n = normalize(vNormal);\n  if (uStyle == 4) {\n    // Relief only, premultiplied like the brick: it lightens or darkens the color under it, never tints it.\n    if (roof) { float l = uToon.x * uStrength; gl_FragColor = vec4(vec3(l), l); return; }\n    float lit = dot(normalize(n.xy + vec2(1e-5)), normalize(uToonLight.xy + vec2(1e-5)));\n    float aa = max(fwidth(lit), 1e-3);\n    float dark = uToon.y * (1.0 - smoothstep(uToon.z - aa, uToon.z + aa, lit));\n    float top = abs(vTop);\n    if (uToonWin.z > 0.5 && vTop > 0.0) {\n      float fu = fract(vUv.x / uToonWin.y), fv = fract(vUv.y / uToonWin.x);\n      float wu = 0.25 - abs(fu - 0.5), wv = min(fv - 0.3, 0.75 - fv);\n      float inside = step(0.0, wu) * step(0.0, wv) * step(uToonWin.x * 0.45, vUv.y) * step(vUv.y, top - uToonWin.x * 0.4);\n      // Under a few pixels per floor the windows are noise: they fade to the plain wall.\n      float px = uToonWin.x / max(fwidth(vUv.y), 1e-5);\n      dark = max(dark, uToon.w * inside * smoothstep(3.0, 6.0, px));\n    }\n    if (uToonWin.w > 0.0) {\n      float d = min(abs(top - vUv.y), min(vEdge.x, vEdge.y - vEdge.x));\n      float w = max(fwidth(d), 1e-4);\n      float line = 1.0 - smoothstep(uToonWin.w * 0.5, uToonWin.w * 0.5 + w, d);\n      dark = max(dark, uToonLine * line);\n    }\n    dark *= uStrength;\n    gl_FragColor = vec4(0.0, 0.0, 0.0, dark);\n    return;\n  }\n  if (uStyle == 2) {\n    float h = uRainbow.y > 0.0 ? floor(max(vH, 0.0) / uRainbow.y) * uRainbow.y : max(vH, 0.0);\n    float t = clamp(h / max(uRainbow.x, 1.0), 0.0, 1.0);\n    vec3 col = hsv2rgb(vec3(fract(mix(uRainbow.z, uRainbow.w, t) + uRainbowLook.z), uRainbowLook.x, uRainbowLook.y));\n    if (vTop < 0.0) col = uUnknown;\n    float shade = uSun.z <= 0.0 ? 0.6 : 0.55 + 0.45 * max(dot(n, uSun), 0.0);\n    gl_FragColor = vec4(col * shade * uStrength, uStrength);\n    return;\n  }\n  if (roof) discard;\n  float night = uNeonLook.y > 0.5 ? 1.0 : uNight;\n  float top = abs(vTop);\n  float d = min(abs(top - vUv.y), min(vEdge.x, vEdge.y - vEdge.x));\n  if (vTop > 0.0) {\n    float fr = fract(vUv.y / uNeon.x);\n    float rows = min(fr, 1.0 - fr) * uNeon.x;\n    // The floor lines only while a floor is a few pixels tall; the outline stays.\n    d = mix(d, min(d, rows), smoothstep(1.5, 4.0, uNeon.x / max(fwidth(vUv.y), 1e-5)));\n  }\n  float w = max(fwidth(d), 1e-4);\n  float core = 1.0 - smoothstep(uNeon.y * 0.5, uNeon.y * 0.5 + w, d);\n  float halo = exp(-d / max(uNeon.y * 4.0, 1e-3)) * 0.35 * uNeon.z;\n  float blink = 1.0 - step(1.0 - uNeon.w, hash(vec2(vSeed * 31.0, 7.0))) * step(0.6, hash(vec2(vSeed * 53.0, floor(uTime * 6.0))));\n  vec3 c = mix(uNeonA, uNeonB, step(0.5, fract(vSeed * 7.0)));\n  float e = (core + halo) * night * blink * uStrength;\n  gl_FragColor = vec4(c * e, clamp(uNeonLook.x * night * uStrength, 0.0, 1.0));\n}", ke = {
	off: 0,
	brick: 1,
	rainbow: 2,
	neon: 3,
	toon: 4
};
function Ae() {
	return {
		uStyle: { value: 0 },
		uStrength: { value: 1 },
		uSun: { value: new H(.3, -.5, .8).normalize() },
		uNight: { value: 0 },
		uTime: { value: 0 },
		uBrick: { value: new H(6.4, 1.92, .08) },
		uBrickLook: { value: new W(.35, .1) },
		uRainbow: { value: new U(120, 0, .66, 0) },
		uRainbowLook: { value: new H(.8, .95, 0) },
		uUnknown: { value: new N("#b9b9b9") },
		uNeonA: { value: new N("#3df5ff") },
		uNeonB: { value: new N("#ff3df0") },
		uNeon: { value: new U(3.2, .18, 1, 0) },
		uNeonLook: { value: new W(.55, 0) },
		uToon: { value: new U(.22, .28, .1, .3) },
		uToonWin: { value: new U(3.2, 3, 1, .25) },
		uToonLight: { value: new H(-.54, .54, .64) },
		uToonLine: { value: .55 }
	};
}
function je(e, t, n, r) {
	e.uStyle.value = ke[n], e.uStrength.value = Math.min(1, Math.max(0, t.strength));
	let i = c(t.brick.module);
	e.uBrick.value.set(i.length, i.course, i.mortar), e.uBrickLook.value.set(t.brick.relief, t.brick.jitter);
	let a = t.rainbow;
	e.uRainbow.value.set(a.span, a.bands, a.hueLow, a.hueHigh), e.uRainbowLook.value.set(a.saturation, a.value, e.uRainbowLook.value.z), e.uUnknown.value.set(a.unknown || "#b9b9b9");
	let s = t.neon;
	e.uNeonA.value.set(s.colorA), e.uNeonB.value.set(s.colorB), e.uNeon.value.set(Math.max(.5, s.spacing), s.width, s.glow, r ? 0 : s.flicker), e.uNeonLook.value.set(s.wall, +!!s.always);
	let l = t.toon;
	e.uToon.value.set(l.light, l.shade, l.step, l.windowDark), e.uToonWin.value.set(Math.max(1, l.floor), Math.max(.5, l.bay), +!!l.windows, Math.max(0, l.outline)), e.uToonLight.value.set(...o(l.azimuth)), e.uToonLine.value = l.outlineDark;
}
function Me(e, t, n, r) {
	e.uTime.value = r ? 0 : n, e.uRainbowLook.value.z = r ? 0 : n * t.rainbow.speed % 1;
}
function Ne(e) {
	return new F({
		vertexShader: De,
		fragmentShader: Oe,
		uniforms: e,
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		side: 2,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -2
	});
}
var Pe = "\nvarying vec3 vN;\nvoid main() {\n  vN = normalize(mat3(instanceMatrix) * normal);\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);\n}", Fe = "\nuniform vec3 uSun;\nuniform float uRelief;\nuniform float uStrength;\nvarying vec3 vN;\nvoid main() {\n  vec3 n = normalize(vN);\n  float lum = n.z > 0.5 ? 0.25 : (uSun.z <= 0.0 ? -0.5 : dot(n.xy, normalize(uSun.xy + vec2(1e-4))) * 0.9 - 0.1);\n  lum *= uRelief * uStrength;\n  gl_FragColor = lum >= 0.0 ? vec4(vec3(lum), lum) : vec4(0.0, 0.0, 0.0, -lum);\n}";
function Ie(e) {
	let t = c(e);
	return new B(t.studRadius, t.studRadius, t.studHeight, 10, 1, !1).rotateX(Math.PI / 2).translate(0, 0, t.studHeight / 2);
}
function Le(e, t, n) {
	if (!(n > 0)) return /* @__PURE__ */ new Float32Array();
	let r = [], i = [], o = 0;
	for (let a of e) {
		let e = d(a.ring, a.holes ?? [], t);
		if (r.push(e), i.push(e.length), o += e.length, o > n) break;
	}
	let s = a(i, n), c = [];
	for (let t = 0; t < s; t++) for (let [n, i] of r[t]) c.push(n, i, e[t].height + e[t].ground);
	return new Float32Array(c);
}
function Re(e, t, n) {
	let r = e.length / 3, i = new z(Ie(t), n, r), a = new q();
	for (let t = 0; t < r; t++) i.setMatrixAt(t, a.makeTranslation(e[t * 3], e[t * 3 + 1], e[t * 3 + 2]));
	return i.instanceMatrix.needsUpdate = !0, i.frustumCulled = !1, i;
}
function ze(e) {
	return e.ink ? e.exporting ? e.sourceLoaded : e.movedByStory && e.sinceBuildMs >= 300 : !1;
}
var Be = (e) => !e.originalEvent, $ = 1.8, Ve = class {
	id = "three:city";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new se();
	camera = new G();
	mesh;
	edges;
	edgeMaterial = new P({
		color: "#4fa3b4",
		transparent: !0,
		opacity: .55,
		depthWrite: !1
	});
	origin = new q();
	uniforms = {
		uShare: { value: .4 },
		uNight: { value: 1 },
		uWarm: { value: new N("#ffd166") },
		uCool: { value: new N("#b4c3f3") },
		uCell: { value: new W(3, 3.2) },
		uWin: { value: new U(.27, .73, .28, .75) },
		uCoolShare: { value: .18 },
		uGlow: { value: .55 },
		uGlowFalloff: { value: 9 },
		uFlicker: { value: .15 },
		uFarGain: { value: 1.25 },
		...ge(),
		uBounce: { value: 0 },
		uBounceBand: { value: 9 },
		uBounceColor: { value: new N("#ffd166") },
		uRoom: { value: 0 },
		uRoomMix: { value: .85 }
	};
	lampLook = u().lamps;
	ink = null;
	inkUniforms = {
		uSun: { value: new H(0, 0, 1) },
		uPaper: { value: new N("#faf8f2") },
		uInk: { value: new N("#111111") },
		uCell: { value: 6 },
		uPattern: { value: 0 },
		uThresholds: { value: new H(.25, .55, .8) }
	};
	inkMaterial = new F({
		vertexShader: ve,
		fragmentShader: Se,
		uniforms: this.inkUniforms,
		side: 2,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -2
	});
	fatEdges;
	fatMaterial = new Y({
		color: 1118481,
		linewidth: 1.2,
		worldUnits: !1,
		depthWrite: !1,
		transparent: !0
	});
	chosenId = null;
	chosenEdges;
	chosenMaterial = new Y({
		color: 16762173,
		linewidth: 3,
		worldUnits: !1,
		depthWrite: !1,
		transparent: !0
	});
	material = new F({
		vertexShader: Ce,
		fragmentShader: xe,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		side: 2,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -2
	});
	sourceKey;
	roadSource;
	roads;
	reducedMotion = E();
	roadUniforms = {
		uStreamGain: { value: 1 },
		uTime: { value: 0 },
		uShare: { value: .3 },
		uSlot: { value: 18 },
		uNight: { value: 1 },
		uWarm: { value: new N("#ffd166") },
		uCool: { value: new N("#d2ffff") },
		uWet: { value: 0 },
		uWetLen: { value: n.length },
		uWetLamps: { value: 0 },
		uLampSpacing: { value: 30 },
		uLampColor: { value: new N("#ffd166") },
		uSheen: { value: 0 },
		uSheenColor: { value: new N("#000000") }
	};
	wetLook = { ...n };
	applyWet() {
		let t = this.roadUniforms, n = e(this.wetLook, this.roadUniforms.uNight.value);
		t.uWet.value = n.wet, t.uWetLen.value = n.length, t.uWetLamps.value = this.roadEffects.lamps ? n.lamps : 0, t.uLampSpacing.value = Math.max(1, this.lampLook.spacing), t.uLampColor.value.copy(this.lampUniforms.uWarm.value), t.uSheen.value = n.sheen, this.wetLook.sheen && t.uSheenColor.value.set(this.wetLook.sheen);
	}
	pace = 1;
	lastFrame = 0;
	baseShare = .4;
	roadMaterial = new F({
		vertexShader: ye,
		fragmentShader: _e,
		uniforms: this.roadUniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		side: 2
	});
	lamps;
	lampUniforms = {
		uNight: { value: 1 },
		uWarm: { value: new N("#ffd166") },
		uPool: { value: .22 },
		uBloomPass: { value: 0 }
	};
	lampMaterial = new F({
		vertexShader: Q,
		fragmentShader: be,
		uniforms: this.lampUniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 201,
		side: 2
	});
	roadEffects = {
		traffic: !1,
		lamps: !1
	};
	roofs = "off";
	edgesOn = !0;
	wet = !1;
	poolOpacity = u().lamps.poolOpacity;
	hidden = /* @__PURE__ */ new Set();
	setHidden(e) {
		let t = new Set(e);
		t.size === this.hidden.size && e.every((e) => this.hidden.has(e)) || (this.hidden = t, this.lastKey = "", this.build());
	}
	setChosen(e, t, n) {
		this.chosenMaterial.color.set(t), this.chosenMaterial.linewidth = n;
		let r = n > 0 ? e : null;
		r === this.chosenId ? this.map?.triggerRepaint() : (this.chosenId = r, this.lastKey = "", this.build());
	}
	setWet(e) {
		e !== this.wet && (this.wet = e, this.lampUniforms.uPool.value = this.poolOpacity * (e ? $ : 1), this.map?.triggerRepaint());
	}
	rebuild = () => this.build();
	tiles = 0;
	onTile = (e) => {
		e.tile && (e.sourceId === this.sourceKey || e.sourceId === this.roadSource) && this.tiles++;
	};
	storyMoved = !1;
	builtAt = 0;
	onMove = (e) => {
		Be(e) && (this.storyMoved = !0);
	};
	sourceLoaded() {
		try {
			return !!this.map?.isSourceLoaded(this.sourceKey);
		} catch {
			return !1;
		}
	}
	windows;
	elsewhere = !1;
	setWindowsElsewhere(e) {
		e !== this.elsewhere && (this.elsewhere = e, this.map?.triggerRepaint());
	}
	constructor(e, t, n, r = !0) {
		this.sourceKey = e, this.windows = r, this.roadSource = n?.source, n && (this.roadEffects = {
			traffic: n.traffic,
			lamps: n.lamps
		}), this.lightColors(t), t.edge && this.edgeMaterial.color.set(t.edge);
	}
	lightColors(e) {
		this.lampUniforms.uWarm.value.set(e.warm), this.roadUniforms.uWarm.value.set(e.warm), this.uniforms.uWarm.value.set(e.warm), this.uniforms.uCool.value.set(e.cool);
	}
	setColors(e, t) {
		this.lightColors(e), this.windows = t, this.map?.triggerRepaint();
	}
	setWindowColors(e, t) {
		this.uniforms.uWarm.value.set(e), this.uniforms.uCool.value.set(t), this.map?.triggerRepaint();
	}
	knownOnly = !1;
	setLook(e) {
		let t = e.windows, r = this.uniforms;
		{
			let e = !!t.knownOnly;
			e !== this.knownOnly && (this.knownOnly = e, this.lastKey = "", this.build());
		}
		r.uCell.value.set(t.spacing, t.storey), r.uWin.value.set(...s(t)), r.uCoolShare.value = t.coolShare, r.uGlow.value = t.glow, r.uGlowFalloff.value = t.glowFalloff, r.uFlicker.value = t.flicker, r.uFarGain.value = t.farGain, me(this.uniforms, e.aerial), this.poolOpacity = e.lamps.poolOpacity, this.roadUniforms.uStreamGain.value = e.trafficGain, this.lampUniforms.uPool.value = this.poolOpacity * (this.wet ? $ : 1);
		let i = e.roofs.enabled ? e.roofs.parts ? "parts" : "roofs" : "off";
		(JSON.stringify(e.lamps) !== JSON.stringify(this.lampLook) || i !== this.roofs) && (this.lampLook = { ...e.lamps }, this.roofs = i, this.lastKey = "", this.build()), this.edgeMaterial.color.set(e.edges.color), this.edgeMaterial.opacity = e.edges.opacity, this.edgesOn = e.edges.enabled, this.wetLook = {
			...n,
			...e.wetStreets ?? {}
		}, this.applyWet(), this.map?.triggerRepaint();
	}
	setInk(e, t) {
		let n = !!this.ink;
		if (this.ink = e && e.enabled ? e : null, t && this.inkUniforms.uSun.value.set(t[0], t[1], t[2]), this.ink) {
			let e = this.inkUniforms;
			e.uPaper.value.set(this.ink.paper), e.uInk.value.set(this.ink.lineColor), e.uCell.value = this.ink.toneScale, e.uPattern.value = this.ink.tone === "dots" ? 0 : this.ink.tone === "hatch" ? 1 : 2, e.uThresholds.value.set(...this.ink.thresholds), this.fatMaterial.color.set(this.ink.lineColor), this.fatMaterial.linewidth = this.ink.lineWidth;
		}
		this.mesh && (this.mesh.material = this.ink ? this.inkMaterial : this.material), n !== !!this.ink && (this.lastKey = "", this.build()), this.map?.triggerRepaint();
	}
	styleLook = p();
	styleDrawn = "off";
	styleUniforms = Ae();
	styleMaterial = Ne(this.styleUniforms);
	styleMesh;
	studUniforms = {
		uSun: this.styleUniforms.uSun,
		uRelief: { value: .35 },
		uStrength: this.styleUniforms.uStrength
	};
	studMaterial = new F({
		vertexShader: Pe,
		fragmentShader: Fe,
		uniforms: this.studUniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 205
	});
	studs;
	get studCount() {
		return this.studs?.count ?? 0;
	}
	setBuildingStyle(e, t, n) {
		let r = i(e, t), a = this.styleLook, o = r !== this.styleDrawn || r === "brick" && (e.brick.module !== a.brick.module || e.brick.studs !== a.brick.studs || e.brick.maxStuds !== a.brick.maxStuds || e.brick.studsFromZoom !== a.brick.studsFromZoom);
		this.styleLook = e, this.styleDrawn = r, n && this.styleUniforms.uSun.value.set(n[0], n[1], n[2]), je(this.styleUniforms, e, r, this.reducedMotion), this.studUniforms.uRelief.value = e.brick.relief, o && (this.lastKey = "", this.build()), this.map?.triggerRepaint();
	}
	buildStyle(e, t) {
		if (this.styleMesh &&= (this.scene.remove(this.styleMesh), this.styleMesh.geometry.dispose(), void 0), this.studs &&= (this.scene.remove(this.studs), this.studs.geometry.dispose(), this.studs.dispose(), void 0), this.styleDrawn === "off") return;
		let n = this.roofs === "off";
		this.styleMesh = new L(Ee(Te(e, (this.styleDrawn === "rainbow" || this.styleDrawn === "toon") && n)), this.styleMaterial), this.styleMesh.frustumCulled = !1, this.styleMesh.renderOrder = -.5, this.scene.add(this.styleMesh);
		let r = this.styleLook.brick;
		if (this.styleDrawn === "brick" && r.studs && n && t >= r.studsFromZoom) {
			let t = Le(e, r.module, r.maxStuds);
			t.length && (this.studs = Re(t, r.module, this.studMaterial), this.studs.renderOrder = -.4, this.scene.add(this.studs));
		}
	}
	setPoolBlend(e) {
		let t = e ? 104 : 100;
		this.lampMaterial.blendEquation !== t && (this.lampMaterial.blendEquation = t, this.lampMaterial.needsUpdate = !0, this.map?.triggerRepaint());
	}
	setAerialSun(e) {
		pe(this.uniforms, e), this.map?.triggerRepaint();
	}
	setSky(e) {
		this.uniforms.uFogColor.value.set(e), this.map?.triggerRepaint();
	}
	setTime(e, t, n = .3) {
		this.baseShare = e, this.uniforms.uShare.value = e, this.uniforms.uNight.value = t, this.roadUniforms.uShare.value = n;
		let r = ee(n);
		this.pace = r.pace, this.roadUniforms.uSlot.value = r.slot, this.roadUniforms.uNight.value = t, this.lampUniforms.uNight.value = t, this.styleUniforms.uNight.value = t, this.applyWet(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = ue(e, t), e.on("idle", this.rebuild), e.on("sourcedata", this.onTile), e.on("move", this.onMove), this.build(), this.bloomSource = {
			scene: this.scene,
			origin: this.origin
		}, J.add(this.bloomSource);
	}
	bloomSource;
	onRemove() {
		this.bloomSource && J.delete(this.bloomSource), this.map?.off("idle", this.rebuild), this.map?.off("sourcedata", this.onTile), this.map?.off("move", this.onMove), this.mesh?.geometry.dispose(), this.material.dispose(), this.roads?.geometry.dispose(), this.roadMaterial.dispose(), this.lamps?.geometry.dispose(), this.lampMaterial.dispose(), this.chosenEdges?.geometry.dispose(), this.chosenMaterial.dispose(), this.styleMesh?.geometry.dispose(), this.styleMaterial.dispose(), this.studs && (this.studs.geometry.dispose(), this.studs.dispose()), this.studMaterial.dispose(), de(this.renderer), this.renderer = void 0;
	}
	lastKey = "";
	build() {
		let e = this.map;
		if (!e || !e.getSource(this.sourceKey) || e.getZoom() < 14) {
			this.mesh && (this.mesh.visible = !1), this.edges && (this.edges.visible = !1), this.styleMesh && (this.styleMesh.visible = !1), this.studs && (this.studs.visible = !1);
			return;
		}
		let t = e.getCenter(), n = e.getTerrain(), r = n ? Math.round(e.queryTerrainElevation(t) ?? 0) : 0, i = `${t.lng.toFixed(3)},${t.lat.toFixed(3)},${Math.floor(e.getZoom())},${this.tiles},${n ? `${n.source}:${n.exaggeration}:${r}` : "flat"},tr${m(e)}${this.styleDrawn === "brick" && this.styleLook.brick.studs && e.getZoom() >= this.styleLook.brick.studsFromZoom ? ",studs" : ""}`;
		if (i === this.lastKey && this.mesh) {
			this.mesh.visible = !0, this.edges && (this.edges.visible = !0), this.styleMesh && (this.styleMesh.visible = !0), this.studs && (this.studs.visible = !0);
			return;
		}
		this.lastKey = i;
		let a = le(t, this.origin), o = e.getBounds(), s = (o.getEast() - o.getWest()) * .15, c = (o.getNorth() - o.getSouth()) * .15, l = (e, t) => e > o.getWest() - s && e < o.getEast() + s && t > o.getSouth() - c && t < o.getNorth() + c, u = /* @__PURE__ */ new Set(), d = [], f = [];
		for (let t of M(e, this.sourceKey, "buildings")) {
			let n = String(t.properties?.id ?? t.id ?? ""), r = oe(t.geometry), i = r[0]?.[0]?.[0] ?? null;
			if (!n || !i || !l(i[0], i[1])) continue;
			let o = `${n}@${i[0].toFixed(6)},${i[1].toFixed(6)}`;
			if (u.has(o) || (u.add(o), this.roofs === "parts" && t.properties?.parts === 1) || this.hidden.has(n)) continue;
			let s = w(t.properties ?? {}, this.roofs !== "off"), c = typeof t.properties?.h == "number" ? s : null, p = typeof t.properties?.levels == "number" ? t.properties.levels * 3.2 : null, m = this.knownOnly ? C(t.properties ?? {}, s, !0) : S(t.properties) ? 0 : c ?? p ?? 3.2, h = T(t.properties?.material) === 3 ? 0 : .6, g = e.getTerrain() ? e.queryTerrainElevation(i) ?? 0 : 0;
			for (let e of r) {
				let r = e[0], i = t, o = r.map(([e, t]) => a(e, t)), l = i._z === void 0 ? void 0 : r.slice(0, -1).map((e, t) => fe(e, r[t + 1], i._z, i._x, i._y)), u = this.styleDrawn === "off" || e.length < 2 ? void 0 : e.slice(1).map((e) => e.map(([e, t]) => a(e, t)));
				d.push({
					ring: o,
					holes: u,
					known: c !== null,
					cut: l,
					height: s,
					lit: Math.min(m, s),
					seed: k(n),
					d: Math.hypot(o[0][0], o[0][1]),
					pier: h,
					ground: g
				}), n === this.chosenId && f.push(d[d.length - 1]);
			}
		}
		let p = d.sort((e, t) => e.d - t.d).slice(0, 8e3);
		this.buildRoads(e, a, l);
		let h = te(p.map((e) => e.ring)), g = A(p.map((e, t) => ({
			...e,
			party: h[t]
		}))), _ = new R();
		_.setAttribute("position", new K(g.positions, 3)), _.setAttribute("uv", new K(g.uvs, 2)), _.setAttribute("aSeed", new K(g.seeds, 1)), _.setAttribute("aLit", new K(g.floors, 1)), _.setAttribute("aEdge", new K(g.edges, 4)), this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = _, this.mesh.visible = !0) : (this.mesh = new L(_, this.material), this.mesh.frustumCulled = !1, this.mesh.layers.enable(1), this.scene.add(this.mesh)), this.buildStyle(p, e.getZoom());
		let v = j(p), y = new R();
		if (y.setAttribute("position", new K(v, 3)), this.edges ? (this.edges.geometry.dispose(), this.edges.geometry = y, this.edges.visible = !0) : (this.edges = new I(y, this.edgeMaterial), this.edges.frustumCulled = !1, this.scene.add(this.edges)), this.fatEdges &&= (this.scene.remove(this.fatEdges), this.fatEdges.geometry.dispose(), void 0), this.ink) {
			let e = new X();
			e.setPositions(v), this.fatEdges = new Z(e, this.fatMaterial), this.fatEdges.frustumCulled = !1, this.scene.add(this.fatEdges);
		}
		if (this.mesh && (this.mesh.material = this.ink ? this.inkMaterial : this.material), this.chosenEdges &&= (this.scene.remove(this.chosenEdges), this.chosenEdges.geometry.dispose(), void 0), f.length) {
			let e = new X();
			e.setPositions(j(f)), this.chosenEdges = new Z(e, this.chosenMaterial), this.chosenEdges.frustumCulled = !1, this.chosenEdges.renderOrder = 2, this.scene.add(this.chosenEdges);
		}
		e.triggerRepaint();
	}
	buildRoads(e, t, n) {
		if (!this.roadSource || !e.getSource(this.roadSource)) return;
		let r = [], i = /* @__PURE__ */ new Set();
		for (let a of M(e, this.roadSource, "transportation")) {
			let o = b(String(a.properties?.class ?? ""));
			if (!o || a.properties?.brunnel === "tunnel") continue;
			let s = ae(a.geometry);
			for (let c of s) {
				let s = c[0];
				if (!s || !n(s[0], s[1])) continue;
				let l = `${s[0].toFixed(6)},${s[1].toFixed(6)},${c.length}`;
				if (i.has(l)) continue;
				i.add(l);
				let u = c.map(([e, n]) => t(e, n)), d = e.getTerrain() ? ie.enabled ? re(u, c, a.properties?.brunnel, (t, n) => e.queryTerrainElevation([t, n])) ?? void 0 : c.map(([t, n]) => e.queryTerrainElevation([t, n]) ?? 0) : void 0;
				r.push({
					coords: u,
					width: o,
					seed: k(l),
					z: d
				});
			}
			if (r.length > 6e3) break;
		}
		if (this.roadEffects.traffic) {
			let n = h(e), i = x(n ? ne(r, n.map((e) => e.map(([e, n]) => t(e, n)))) : r), a = new R();
			a.setAttribute("position", new K(i.positions, 3)), a.setAttribute("uv", new K(i.uvs, 2)), a.setAttribute("aSeed", new K(i.seeds, 1)), a.setAttribute("aWidth", new K(i.widths, 1)), this.roads ? (this.roads.geometry.dispose(), this.roads.geometry = a) : (this.roads = new L(a, this.roadMaterial), this.roads.frustumCulled = !1, this.roads.renderOrder = -1, this.roads.layers.enable(1), this.scene.add(this.roads));
		}
		if (this.roadEffects.lamps) {
			let e = y(v(r, this.lampLook.spacing), this.lampLook.pool, this.lampLook.head, this.lampLook.headHeight), t = new R();
			t.setAttribute("position", new K(e.positions, 3)), t.setAttribute("aCorner", new K(e.corners, 2)), t.setAttribute("aKind", new K(e.kinds, 1)), t.setAttribute("aSeed", new K(e.seeds, 1)), this.lamps ? (this.lamps.geometry.dispose(), this.lamps.geometry = t) : (this.lamps = new L(t, this.lampMaterial), this.lamps.frustumCulled = !1, this.lamps.renderOrder = -2, this.lamps.layers.enable(1), this.lamps.onBeforeRender = (e, t, n) => {
				this.lampUniforms.uBloomPass.value = +(n.layers.mask === 2);
			}, this.scene.add(this.lamps));
		}
	}
	render(e, n) {
		if (this.renderer && this.ink) {
			let e = performance.now();
			ze({
				ink: !0,
				exporting: D(),
				sourceLoaded: D() && this.sourceLoaded(),
				movedByStory: this.storyMoved,
				sinceBuildMs: e - this.builtAt
			}) && (this.storyMoved = !1, this.builtAt = e, this.build());
		}
		if (!this.renderer || !this.mesh?.visible || n.defaultProjectionData.projectionTransition > .01) return;
		this.mesh.visible = this.ink ? !0 : this.windows && !this.elsewhere && this.uniforms.uNight.value > .01, this.edges && (this.edges.visible = this.edgesOn && !this.ink), this.fatEdges && (this.fatEdges.visible = !!this.ink, this.fatMaterial.resolution.set(this.renderer.domElement.width, this.renderer.domElement.height)), this.chosenEdges && this.chosenMaterial.resolution.set(this.renderer.domElement.width, this.renderer.domElement.height), this.uniforms.uShare.value = this.baseShare * f();
		{
			let e = r();
			this.uniforms.uRoom.value = e.depth, this.uniforms.uRoomMix.value = e.mix;
		}
		{
			let e = t();
			this.uniforms.uBounce.value = e.strength, this.uniforms.uBounceBand.value = e.band, e.color ? this.uniforms.uBounceColor.value.set(e.color) : this.uniforms.uBounceColor.value.copy(this.uniforms.uWarm.value);
		}
		if (ce(this.camera, n, this.origin), he(this.uniforms, this.camera), this.renderer.resetState(), this.roads && (this.roads.visible = _(!!this.map?.getLayer("three:cars"), this.map?.getZoom() ?? 0) && !g(this.map)), this.roads) {
			if (D()) this.reducedMotion || (this.roadUniforms.uTime.value = O() * this.pace);
			else {
				let e = O(), t = this.lastFrame ? Math.min(.1, e - this.lastFrame) : 0;
				this.lastFrame = e, this.reducedMotion || (this.roadUniforms.uTime.value += t * this.pace);
			}
		}
		this.lamps && (this.lamps.visible = this.lampUniforms.uNight.value > .1);
		let i = this.styleDrawn !== "off" && l(this.styleLook, this.styleDrawn, this.reducedMotion);
		this.styleDrawn !== "off" && Me(this.styleUniforms, this.styleLook, O(), this.reducedMotion), this.renderer.render(this.scene, this.camera), this.mesh.visible = !0, (this.roads?.visible && !this.reducedMotion || i) && this.map?.triggerRepaint();
	}
};
export { Ve as CityLayer };
