import { l as e, u as t } from "./traffic-source-BYH-dT3I.js";
import { a as n, d as r, f as i, h as a, i as o, l as s, m as c, n as l, o as u, r as d, s as f, t as p, u as m } from "./cyber-city-CdamSIDP.js";
import { t as h } from "./motion-jNm3kfKg.js";
import { t as g } from "./anim-clock-CcNz7O9S.js";
import { a as _ } from "./walls-RuxT2s4J.js";
import { n as v, r as y, t as b } from "./tiles-CBZffu1U.js";
import { D as x, Dn as S, Mt as C, On as w, P as T, Qn as E, Sn as D, Vt as O, b as k, kt as A, nr as j, rr as M, tr as N, un as P, x as F, y as I, zt as L } from "./three.module-DNVJTf8V.js";
import { r as R, t as z } from "./layer-camera-C9k3Ox_L.js";
import { n as B, r as V } from "./renderers-BXDaajMb.js";
import { i as H, t as U } from "./traffic-load-field-CoqSpJPG.js";
var W = 3.2, G = `
attribute vec2 aSide; attribute float aAcross; attribute float aD; attribute float aSeed; attribute float aClass; attribute float aW; attribute float aFade;
uniform float uScale; uniform float uWidth; uniform float uLift; uniform vec2 uViewport; uniform float uMinPx; uniform float uMetres; uniform vec3 uWidthM; uniform float uLanes; uniform vec3 uLaneOff;
varying float vAcross; varying float vD; varying float vSeed; varying float vClass; varying vec2 vDir; varying vec2 vWorld; varying float vCover; varying float vHalfM; varying float vFade;
void main() {
  vFade = aFade;
  vAcross = aAcross; vD = aD; vSeed = aSeed; vClass = aClass; vDir = vec2(aSide.y, -aSide.x); vWorld = position.xy;
  // the line's width in ground metres here (its half): in pixels at the frame's centre (the city seen whole), or, with
  // fx.cyberCity.metres, the class's own metres (core/cyber-city.ts lineMetres): the pulses grow as the camera comes down
  int kc = int(aClass + 0.5);
  float wm = kc == 0 ? uWidthM.x : kc == 1 ? uWidthM.y : uWidthM.z;
  float lineM = uMetres > 0.0 ? wm * uMetres * 0.5 : aW * uWidth * 0.5 * uScale;
  // Under a steep pitch a street across the view is foreshortened to under a pixel; the ribbon is widened on the
  // screen to uMinPx and its light scaled down by the same share
  vec3 p0 = vec3(position.xy, position.z + uLift);
  vec4 c0 = projectionMatrix * modelViewMatrix * vec4(p0, 1.0);
  vec4 c1 = projectionMatrix * modelViewMatrix * vec4(p0 + vec3(aSide, 0.0), 1.0);
  float g = 1.0;
  if (uMinPx > 0.0 && c0.w > 1e-3 && c1.w > 1e-3) {
    float pxPerM = length((c1.xy / c1.w - c0.xy / c0.w) * 0.5 * uViewport);
    float px = 2.0 * lineM * pxPerM;
    g = px > 1e-9 ? max(1.0, uMinPx / px) : ${12 .toFixed(1)};
  }
  g = min(g, ${12 .toFixed(1)});
  vCover = 1.0 / g;
  // metres mode with two lanes: the ribbon reaches the lane off the axis and its halo (core/cyber-city.ts laneCentre)
  float laneOff = uMetres > 0.0 && uLanes > 1.5 ? (kc == 0 ? uLaneOff.x : kc == 1 ? uLaneOff.y : uLaneOff.z) * uMetres : 0.0;
  vHalfM = (laneOff + lineM * ${W.toFixed(1)}) * g;
  float halfM = vHalfM * aAcross;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p0.xy + aSide * halfM, p0.z, 1.0);
}`, K = `
precision highp float;
uniform float uTime; uniform float uMotion; uniform float uGain; uniform float uCore; uniform float uHalo; uniform float uDensity; uniform float uLength; uniform float uTail;
uniform vec3 uColors[3]; uniform vec3 uModel[3]; // per class: slot m, fill, speed m/s (x timeScale)
uniform float uDay; uniform vec2 uSun; uniform vec3 uSunColor; uniform float uGleam; uniform float uGlint; uniform float uPaint;
uniform vec4 uScan; // centre x, y, radius, width (m)
uniform vec4 uSolo; // fx.cyberCity.solo: centre x, y, radius (m, 0 = off), every (slots)
uniform float uScanMode; // 0 off, 1 boot, 2 dawn, 3 pulse
uniform float uScanOn; // the ring is on its way
uniform float uMetres; uniform vec3 uWidthM; uniform float uLanes; uniform vec3 uLaneOff; uniform float uLaneTint; uniform float uHeadK; uniform float uPulseTail; uniform float uTaper;
uniform float uByLoad; // The color of the load of the nearest simulated street, no class colors, no modeled cycles
${U}
varying float vAcross; varying float vD; varying float vSeed; varying float vClass; varying vec2 vDir; varying vec2 vWorld; varying float vCover; varying float vHalfM; varying float vFade;
float slotDraw(float slot, float seed, float lane) {
  float a = fract(slot * 0.1031 + seed * 37.719), b = fract(lane * 0.257 + seed * 91.137 + 0.5);
  return fract((a + b) * (a * 33.33 + b * 17.17 + 1.0) * 7.0);
}
void main() {
  int k = int(vClass + 0.5);
  vec3 color = k == 0 ? uColors[0] : k == 1 ? uColors[1] : uColors[2];
  vec3 model = k == 0 ? uModel[0] : k == 1 ? uModel[1] : uModel[2];
  // By the load, the street's own point (its axis) asks the traffic scenario; nothing where it says nothing
  if (uByLoad > 0.5) { vec4 ll = loadLight(vWorld); color = ll.rgb * ll.a; }
  float a = abs(vAcross);
  // the line is the ribbon's inner part, the rest is its halo
  float line = 1.0 - smoothstep(${(.72 / W).toFixed(3)}, ${(1.15 / W).toFixed(3)}, a);
  float halo = uHalo * exp(-a * a * 7.0) * (1.0 - smoothstep(0.8, 1.0, a));
  // the cycles: one lane each way, a head where s / slot is a whole number, the tail behind it
  float lane = vAcross >= 0.0 ? 1.0 : -1.0;
  // With uTaper (the flights) each line has its own slot (0.6 .. 1.4) and
  // speed (0.8 .. 1.2), so no two lines share a rhythm; the slots on or off stay the random draw (uneven gaps)
  float org = uTaper > 0.0 ? 1.0 : 0.0;
  float slot = model.x * uLength * mix(1.0, 0.6 + 0.8 * fract(sin(vSeed * 91.7) * 43758.5453), org);
  float spd = model.z * mix(1.0, 0.8 + 0.4 * fract(sin(vSeed * 37.3) * 24634.6345), org);
  // The pattern runs toward growing s, so the tail (s just under
  // the head's) stays BEHIND the head on both lanes; it ran the other way before, the tail in front
  float s = vD * lane - uTime * spd + vSeed * slot * 7.3;
  float n = floor(s / slot), f = fract(s / slot);
  float on = step(slotDraw(n, vSeed, lane), clamp(model.y * uDensity, 0.0, 1.0)) * (1.0 - uByLoad);
  // one slow pulse round a point (core/cyber-city.ts soloOn): one lane, a pulse every uSolo.w slots, no draw
  if (uByLoad < 0.5 && uSolo.z > 0.0 && distance(vWorld, uSolo.xy) < uSolo.z) on = lane > 0.0 && mod(n, max(1.0, uSolo.w)) < 0.5 ? 1.0 : 0.0;
  float tailShare = clamp(uTail * uLength / slot, 0.02, 0.95);
  float tail = on * pow(smoothstep(1.0 - tailShare, 1.0, f), 2.0);
  float head = on * smoothstep(1.0 - tailShare * 0.12, 1.0, f);
  // Metres only: each way in its own lane off the axis, the head a
  // round soft dot as wide as the line (pow(1 - d / r, k): 1:1 on the ground), a short soft tail behind it
  // (core/cyber-city.ts laneCentre, pulseHead, pulseTailAt); the overview (pixels) keeps the single line above
  vec3 tint = color;
  // With uTaper > 0 the tail narrows from the head's width to
  // uTaper of it at its end (pixels mode); 0 = the tail as wide as the line, as before
  float tProg = smoothstep(1.0 - tailShare, 1.0, f);
  float tW = uTaper > 0.0 ? mix(uTaper, 1.0, tProg) : 1.0;
  float tLine = 1.0 - smoothstep(tW * ${(.72 / 3.2).toFixed(3)}, tW * ${(1.15 / 3.2).toFixed(3)}, a);
  float ffHead = 0.0;
  if (uTaper > 0.0) {
    float hl = max(1.0, tailShare * 0.12 * slot);
    float d = length(vec2((1.0 - f) * slot / hl, a * ${(3.2 / 1.15).toFixed(3)})) * 0.5;
    // each pulse its own size (+-25 %) and its own breathing period
    float pk = fract(sin(n * 12.9898 + vSeed * 78.233) * 43758.5453);
    ffHead = on * (0.75 + 0.5 * pk) * (pow(max(0.0, 1.0 - d), 10.0) + 0.45 * pow(max(0.0, 1.0 - d), 3.0)) * (1.0 + 0.1 * sin(uTime * (0.9 + 0.9 * pk) + n * 1.7 + vSeed * 6.2832));
    head = 0.0;
  }
  bool metric = uMetres > 0.0;
  if (metric) {
    float r = (k == 0 ? uWidthM.x : k == 1 ? uWidthM.y : uWidthM.z) * uMetres * 0.5;
    float laneOff = uLanes > 1.5 ? (k == 0 ? uLaneOff.x : k == 1 ? uLaneOff.y : uLaneOff.z) * uMetres : 0.0;
    float dx = abs(vAcross) * vHalfM - laneOff;
    float u = f > 0.5 ? -(1.0 - f) * slot : f * slot;
    line = exp(-2.0 * (dx / r) * (dx / r));
    halo = uHalo * exp(-(dx * dx) / (r * r * 6.0));
    head = on * pow(max(0.0, 1.0 - length(vec2(u, dx)) / r), max(0.5, uHeadK));
    tail = on * (u > 0.0 ? 0.0 : pow(clamp(1.0 + u / max(0.5, uPulseTail), 0.0, 1.0), 2.0)) * exp(-(dx * dx) / (r * r * 0.5));
    tint = mix(color, lane > 0.0 ? vec3(1.0, 0.9, 0.7) : vec3(1.0, 0.3, 0.22), clamp(uLaneTint, 0.0, 1.0) * 0.6);
  }
  // the scan ring
  float dist = distance(vWorld, uScan.xy);
  float off = (dist - uScan.z) / max(1.0, uScan.w);
  float ring = uScanOn * exp(-off * off);
  float inside = (1.0 - smoothstep(uScan.z - uScan.w * 0.5, uScan.z + uScan.w * 0.5, dist)) * step(0.5, uScan.z);
  float shown = uScanMode > 0.5 && uScanMode < 1.5 ? inside : 1.0;
  float day = uScanMode > 1.5 && uScanMode < 2.5 ? max(uDay * (1.0 - uScanOn), inside) : uDay;
  // night: light added to the frame
  vec3 night = metric
    ? tint * (uCore * line + tail * (1.3 + halo) + uCore * 0.5 * halo) + mix(tint, vec3(1.0), 0.55) * head * 1.4
    : color * (uCore * line + tail * (1.4 * tLine + halo * tW) + uCore * 0.5 * halo) + vec3(1.0) * head * line * 0.9 + color * ffHead;
  night *= uGain * shown;
  // day: the streets that point at the Sun gleam, the cycles are glints, the class stays as a thin line
  float gleam = pow(abs(dot(normalize(vDir), uSun)), ${6 .toFixed(1)}) * uGleam;
  float glint = head * uGlint;
  float dayA = clamp(line * (uPaint + gleam * 0.75 + glint) + halo * gleam * 0.35, 0.0, 1.0) * shown;
  vec3 dayC = mix(color, uSunColor, clamp((gleam * 0.75 + glint) / max(0.001, uPaint + gleam * 0.75 + glint), 0.0, 1.0));
  // the ring itself: white-hot in the class colour, in both treatments
  vec3 ringC = mix(color, vec3(1.0), 0.65) * ring * (line * 1.6 + halo);
  vec4 nightOut = vec4(night + ringC, 0.0);
  vec4 dayOut = vec4(dayC * dayA + ringC, dayA);
  gl_FragColor = mix(nightOut, dayOut, day) * vCover * vFade;   // A lesser street fades into a crossing
  if (gl_FragColor.r + gl_FragColor.g + gl_FragColor.b + gl_FragColor.a < 0.004) discard;
}`, q = "\nattribute vec2 aSide; attribute float aAcross; attribute float aClass;\nuniform float uReach; uniform float uLift;\nvarying float vAcross; varying float vClass; varying vec2 vWorld;\nvoid main() {\n  vAcross = aAcross; vClass = aClass;\n  vec2 p = position.xy + aSide * uReach * aAcross;\n  vWorld = p;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, position.z + uLift * 0.5, 1.0);\n}", J = `
precision highp float;
uniform vec3 uColors[3]; uniform float uSpill; uniform float uReach; uniform float uFall; uniform float uMist; uniform vec3 uMistColor;
uniform float uDrift; uniform float uMistScale; uniform float uTime; uniform float uDay;
uniform sampler2D uWater; uniform vec4 uWaterBox; // the basemap's water under the light (core/cyber-city.ts waterMask): none falls on it
uniform float uByLoad;
${U}
varying float vAcross; varying float vClass; varying vec2 vWorld;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y); }
void main() {
  int k = int(vClass + 0.5);
  vec3 color = k == 0 ? uColors[0] : k == 1 ? uColors[1] : uColors[2];
  // By the load, the spill and the mist in the color of the load of the street nearest this point of the ground
  vec3 mistC = uMistColor;
  if (uByLoad > 0.5) { vec4 ll = loadLight(vWorld); color = ll.rgb * ll.a; mistC = color; }
  float d = abs(vAcross) * uReach, q = d / max(0.01, uFall);
  float spill = (1.0 - smoothstep(uReach * 0.8, uReach, d)) / (1.0 + q * q);
  vec2 w = vWorld / max(1.0, uMistScale) + vec2(uTime * uDrift / max(1.0, uMistScale), uTime * uDrift * 0.37 / max(1.0, uMistScale));
  float m = noise(w) * 0.65 + noise(w * 2.3 + 7.1) * 0.35;
  float mist = uMist * smoothstep(0.25, 0.85, m) * (1.0 - abs(vAcross) * abs(vAcross));
  vec2 wq = (vWorld - uWaterBox.xy) / max(vec2(1e-3), uWaterBox.zw - uWaterBox.xy);
  float wet = all(greaterThanEqual(wq, vec2(0.0))) && all(lessThanEqual(wq, vec2(1.0))) ? texture2D(uWater, wq).r : 0.0;
  vec3 c = (color * uSpill * spill + mistC * mist) * (1.0 - uDay) * (1.0 - wet);
  if (c.r + c.g + c.b < 0.002) discard;
  gl_FragColor = vec4(c, 0.0);
}`, Y = "void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }", X = "precision highp float; uniform vec3 uFloor; void main() { gl_FragColor = vec4(uFloor, 1.0); }", Z = (e, t) => e.setStyle(t, C), Q = {
	off: 0,
	boot: 1,
	dawn: 2,
	pulse: 3
}, $ = 1024, ee = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new S();
	camera = new F();
	origin = new L();
	mesh;
	toLocal;
	uniforms = {
		uScale: { value: 1 },
		uWidth: { value: 1 },
		uLift: { value: .8 },
		uTime: { value: 0 },
		uMotion: { value: 1 },
		uGain: { value: 1 },
		uCore: { value: .38 },
		uHalo: { value: .5 },
		uDensity: { value: 1 },
		uLength: { value: 1 },
		uTail: { value: 90 },
		uColors: { value: [
			new x(),
			new x(),
			new x()
		] },
		uModel: { value: [
			new j(),
			new j(),
			new j()
		] },
		uDay: { value: 0 },
		uSun: { value: new N(0, 1) },
		uSunColor: { value: new x() },
		uGleam: { value: .9 },
		uGlint: { value: 1 },
		uPaint: { value: .3 },
		uScan: { value: new M(0, 0, 0, 300) },
		uScanMode: { value: 0 },
		uScanOn: { value: 0 },
		uViewport: { value: new N(1, 1) },
		uMinPx: { value: 1.5 },
		uLanes: { value: 2 },
		uLaneOff: { value: new j(2, 1.5, 1) },
		uLaneTint: { value: 0 },
		uHeadK: { value: 8 },
		uPulseTail: { value: 6 },
		uTaper: { value: 0 },
		uMetres: { value: 0 },
		uWidthM: { value: new j(p.main.widthM, p.connecting.widthM, p.local.widthM) },
		uSolo: { value: new M(0, 0, 0, 3) }
	};
	load = {
		uByLoad: { value: 0 },
		uLoadMap: { value: null },
		uLoadTex: { value: null },
		uLoadBox: { value: new M(0, 0, 1, 1) },
		uLoadDim: { value: new N(1, 1) },
		uLoadCols: { value: [
			new x(),
			new x(),
			new x(),
			new x()
		] },
		uLoadOn: { value: 0 }
	};
	loadField;
	loadColors;
	ground = {
		...this.load,
		uColors: this.uniforms.uColors,
		uTime: this.uniforms.uTime,
		uDay: this.uniforms.uDay,
		uLift: this.uniforms.uLift,
		uWater: { value: null },
		uWaterBox: { value: new M(0, 0, 0, 0) },
		uSpill: { value: 0 },
		uReach: { value: 14 },
		uFall: { value: 4 },
		uMist: { value: 0 },
		uMistColor: { value: new x() },
		uDrift: { value: .3 },
		uMistScale: { value: 34 }
	};
	groundMaterial = new w({
		vertexShader: q,
		fragmentShader: J,
		uniforms: this.ground,
		transparent: !0,
		depthTest: !0,
		depthWrite: !1,
		side: 2,
		blending: 5,
		blendSrc: 201,
		blendDst: 201
	});
	groundMesh;
	floorUniforms = { uFloor: { value: new x() } };
	floorMesh = new O(new P(2, 2), new w({
		vertexShader: Y,
		fragmentShader: X,
		uniforms: this.floorUniforms,
		transparent: !0,
		depthTest: !1,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 203
	}));
	material = new w({
		vertexShader: G,
		fragmentShader: K,
		uniforms: {
			...this.uniforms,
			...this.load
		},
		transparent: !0,
		depthTest: !0,
		depthWrite: !1,
		side: 2,
		blending: 5,
		blendSrc: 201,
		blendDst: 205
	});
	still = h();
	tiles = 0;
	builtKey = "";
	scanStart = 0;
	scanKey = "";
	sunKey = "";
	metres = {
		main: 0,
		connecting: 0,
		local: 0
	};
	source;
	look;
	sunOf;
	constructor(e, t, n, r, i = "three:cyber-city") {
		this.id = i, this.source = e, this.look = n, this.sunOf = r, this.toLocal = R(t, this.origin), this.floorMesh.frustumCulled = !1, this.floorMesh.renderOrder = 10, this.floorMesh.visible = !1, this.scene.add(this.floorMesh), this.apply(!0);
	}
	setLook(e) {
		this.look = e, this.apply(!1), this.map?.triggerRepaint();
	}
	setSource(e) {
		e !== this.source && (this.source = e, this.builtKey = "", this.build());
	}
	apply(e) {
		let t = this.uniforms, n = this.look, r = s(n);
		this.load.uByLoad.value = +(n.colorBy === "load"), t.uWidth.value = n.width, t.uGain.value = n.gain * r, t.uCore.value = n.core, t.uHalo.value = n.halo, t.uDensity.value = n.density, t.uLength.value = Math.max(.05, n.lengthScale), t.uTail.value = n.tail, t.uMinPx.value = Math.max(0, n.minPx ?? 1.5), t.uMetres.value = Math.max(0, n.metres ?? 0), t.uLanes.value = Math.round(n.lanes ?? 2), t.uLaneOff.value.set(n.laneOffset?.main ?? 2, n.laneOffset?.connecting ?? 1.5, n.laneOffset?.local ?? 1), t.uLaneTint.value = Math.max(0, n.laneTint ?? 0), t.uHeadK.value = n.headK ?? 8, t.uPulseTail.value = Math.max(0, n.pulseTail ?? 6), t.uTaper.value = Math.max(0, Math.min(1, n.taper ?? 0));
		let i = n.solo, a = i?.centre?.length === 2 ? this.toLocal(i.centre[0], i.centre[1]) : null;
		t.uSolo.value.set(a ? a[0] : 0, a ? a[1] : 0, a ? Math.max(0, i.radius) : 0, Math.max(1, Math.round(i?.every ?? 3)));
		let o = this.ground;
		o.uSpill.value = Math.max(0, n.spill ?? 0) * r, o.uReach.value = Math.max(1, n.spillReach ?? 14), o.uFall.value = Math.max(.01, n.spillFall ?? 4), o.uMist.value = Math.max(0, n.mist ?? 0) * r, Z(o.uMistColor.value, n.mistColor || "#7d8798"), o.uDrift.value = this.still ? 0 : n.mistDrift ?? .3, o.uMistScale.value = n.mistScale ?? 34, this.groundMesh && (this.groundMesh.visible = o.uSpill.value > 0 || o.uMist.value > 0), (o.uSpill.value > 0 || o.uMist.value > 0) && !this.water && this.mesh && this.buildWater(this.mesh.geometry.getAttribute("position").array);
		let c = Math.min(.3, Math.max(0, n.floor ?? 0));
		Z(this.floorUniforms.uFloor.value, n.floorColor || "#1a2230");
		let f = Math.max(.001, this.floorUniforms.uFloor.value.r, this.floorUniforms.uFloor.value.g, this.floorUniforms.uFloor.value.b);
		this.floorUniforms.uFloor.value.multiplyScalar(c / f), this.floorMesh.visible = c > 0, t.uGleam.value = n.dayGleam, t.uGlint.value = n.dayGlint, t.uPaint.value = n.dayPaint, t.uMotion.value = +!this.still, u(n).forEach((e, n) => Z(t.uColors.value[n], e)), l.forEach((e, r) => {
			let i = p[e];
			t.uModel.value[r].set(i.slot, i.fill, i.speed * n.timeScale);
		}), Z(t.uSunColor.value, d);
		let m = n.scan, h = m.centre?.length === 2 ? this.toLocal(m.centre[0], m.centre[1]) : [0, 0];
		t.uScan.value.set(h[0], h[1], 0, Math.max(1, m.width)), t.uScanMode.value = Q[m.mode] ?? 0;
		let _ = `${m.mode}|${m.at}|${m.seconds}|${m.radius}|${m.centre?.join(",")}`;
		(e || _ !== this.scanKey) && (this.scanKey = _, this.scanStart = g()), this.sunKey = "";
	}
	onAdd(e, t) {
		this.map = e, this.renderer = B(e, t), this.scanStart = g(), this.onMove(), this.build(), e.on("move", this.onMove), e.on("idle", this.build), e.on("sourcedata", this.onTile);
	}
	onRemove() {
		this.map?.off("move", this.onMove), this.map?.off("idle", this.build), this.map?.off("sourcedata", this.onTile), this.dropMesh(), this.material.dispose(), this.groundMaterial.dispose(), this.water?.dispose(), this.water = void 0, this.floorMesh.geometry.dispose(), this.floorMesh.material.dispose(), V(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	onMove = () => {
		let e = this.map;
		e && (this.uniforms.uScale.value = m(e.getZoom(), e.getCenter().lat));
	};
	onTile = (e) => {
		e.tile && e.sourceId === this.source && this.tiles++;
	};
	dropMesh() {
		this.groundMesh &&= (this.scene.remove(this.groundMesh), void 0), this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0), this.builtKey = "";
	}
	build = () => {
		let e = this.map;
		if (!e || !e.getStyle() || !e.getSource(this.source)) return;
		let t = e.getCenter(), r = e.getTerrain(), i = `${t.lng.toFixed(2)},${t.lat.toFixed(2)},${Math.floor(e.getZoom())},${this.tiles},${r ? `${r.source}:${r.exaggeration}` : "flat"},${this.look.max}`;
		if (i === this.builtKey && this.mesh) return;
		let a = [], s = /* @__PURE__ */ new Set(), c = !!this.look.feed, l = c ? e.querySourceFeatures(this.source).filter((e) => !this.look.feedOnly || !!e.properties?.[this.look.feedOnly]) : b(e, this.source, "transportation"), u = (e) => {
			let t = v(e.geometry), n = t[0]?.[0], r = t[t.length - 1]?.[t[t.length - 1].length - 1];
			return n && r ? `${Math.round(n[0] * 50)},${Math.round(n[1] * 50)}|${Math.round(r[0] * 50)},${Math.round(r[1] * 50)}` : "";
		}, d = /* @__PURE__ */ new Map();
		if (c) for (let e of l) {
			let t = u(e);
			d.set(t, (d.get(t) ?? 0) + 1);
		}
		for (let i of l) {
			let o = c ? "main" : n(String(i.properties?.class ?? ""));
			if (o && i.properties?.brunnel !== "tunnel") for (let n of v(i.geometry)) {
				let l = n[0];
				if (!l || n.length < 2) continue;
				let f = `${l[0].toFixed(6)},${l[1].toFixed(6)},${n.length}`;
				if (s.has(f) || (s.add(f), c && this.look.feedShare < 1 && (d.get(u(i)) ?? 1) > 1 && _(f) >= this.look.feedShare)) continue;
				let p = r ? n.map(([t, n]) => e.queryTerrainElevation([t, n]) ?? 0) : void 0;
				a.push({
					coords: n.map(([e, t]) => this.toLocal(e, t)),
					cls: o,
					seed: _(f),
					z: p,
					near: Math.hypot(l[0] - t.lng, (l[1] - t.lat) * 1.46)
				});
			}
		}
		a.sort((e, t) => e.near - t.near || e.seed - t.seed);
		let f = o(a.slice(0, Math.max(0, this.look.max)));
		if (this.dropMesh(), this.metres = f.metres, !f.segments) return;
		let p = new k();
		p.setAttribute("position", new I(f.position, 3)), p.setAttribute("aSide", new I(f.side, 2)), p.setAttribute("aAcross", new I(f.across, 1)), p.setAttribute("aD", new I(f.d, 1)), p.setAttribute("aSeed", new I(f.seed, 1)), p.setAttribute("aClass", new I(f.cls, 1)), p.setAttribute("aW", new I(f.width, 1)), p.setAttribute("aFade", new I(f.fade, 1)), p.setIndex(new I(f.index, 1)), (this.ground.uSpill.value > 0 || this.ground.uMist.value > 0) && this.buildWater(f.position), this.groundMesh = new O(p, this.groundMaterial), this.groundMesh.frustumCulled = !1, this.groundMesh.renderOrder = 0, this.groundMesh.visible = this.ground.uSpill.value > 0 || this.ground.uMist.value > 0, this.scene.add(this.groundMesh), this.mesh = new O(p, this.material), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 1, this.scene.add(this.mesh), this.builtKey = i, e.triggerRepaint();
	};
	water;
	buildWater(e) {
		let t = this.map;
		if (!t || !e.length) return;
		let n = Infinity, r = Infinity, i = -Infinity, o = -Infinity;
		for (let t = 0; t < e.length; t += 3) n = Math.min(n, e[t]), i = Math.max(i, e[t]), r = Math.min(r, e[t + 1]), o = Math.max(o, e[t + 1]);
		let s = this.ground.uReach.value + 2, c = [
			n - s,
			r - s,
			i + s,
			o + s
		], l = [];
		for (let e of b(t, this.source, "water")) for (let t of y(e.geometry)) l.push(t.map((e) => e.map(([e, t]) => this.toLocal(e, t))));
		let u = a(l, c, $);
		this.water?.dispose(), this.water = new T(u, $, $, D, E), this.water.magFilter = A, this.water.minFilter = A, this.water.needsUpdate = !0, this.ground.uWater.value = this.water, this.ground.uWaterBox.value.set(...c);
	}
	applyLoadField() {
		let e = this.load, t = e.uByLoad.value > .5 ? H(this.map) : void 0;
		if (e.uLoadOn.value = +!!t?.live, t) {
			if (t !== this.loadField) {
				this.loadField = t;
				let n = this.toLocal(t.box[0], t.box[1]), r = this.toLocal(t.box[2], t.box[3]);
				e.uLoadBox.value.set(n[0], n[1], r[0], r[1]), e.uLoadMap.value = t.map, e.uLoadTex.value = t.classes, e.uLoadDim.value.set(t.dim[0], t.dim[1]);
			}
			t.colors !== this.loadColors && (this.loadColors = t.colors, t.colors.forEach((t, n) => e.uLoadCols.value[n]?.set(t)));
		}
	}
	render(n, a) {
		if (!this.renderer || !this.mesh || (this.uniforms.uViewport.value.set(n.drawingBufferWidth, n.drawingBufferHeight), a.defaultProjectionData.projectionTransition > .01)) return;
		let o = this.uniforms, s = g();
		o.uTime.value = this.still ? 0 : s;
		let l = this.sunOf(), u = `${l.altitude.toFixed(2)},${l.azimuth.toFixed(1)}`;
		if (u !== this.sunKey) {
			this.sunKey = u, o.uDay.value = f(this.look, l.altitude);
			let e = c(l.azimuth);
			o.uSun.value.set(e[0], e[1]);
		}
		let d = i(this.look.scan, e() ?? t(this.map)?.tau, this.still) ?? r(this.look.scan, Math.max(0, s - this.scanStart), this.still);
		this.applyLoadField(), o.uScan.value.z = d.radius, o.uScanOn.value = +!!d.active;
		let p = this.look.scan.mode;
		o.uScanMode.value = p === "boot" ? d.k >= 1 ? 0 : Q.boot : p === "dawn" ? d.active ? Q.dawn : 0 : Q[p] ?? 0, p === "dawn" && d.k >= 1 && this.look.mode !== "night" && (o.uDay.value = 1), z(this.renderer, this.scene, this.camera, a, this.origin), this.still || this.map?.triggerRepaint();
	}
};
export { ee as CyberCityLayer };
