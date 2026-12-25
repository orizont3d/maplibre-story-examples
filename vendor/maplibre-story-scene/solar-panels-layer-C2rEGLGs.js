import { _ as e, b as t, c as n, d as r, f as i, l as a, m as o, u as s, v as c, w as l } from "./facade-real-CgiHfEZ2.js";
import { t as u } from "./motion-jNm3kfKg.js";
import { n as d, t as f } from "./anim-clock-CYCznRoQ.js";
import { D as p, Dn as m, On as h, Vt as g, Z as _, ct as v, lt as y, nr as b, rr as x, tr as S, x as C, zt as w } from "./three.module-DNVJTf8V.js";
import { i as T, r as E, t as D } from "./layer-camera-Bt6SLn8n.js";
import { n as O, r as k } from "./renderers-B4sAkyYO.js";
var A = "three:solar-panels", j = 0, M = 1, N = 2, P = 3;
function F(e) {
	let { w: t, l: n, thickness: r } = i, a = e * Math.PI / 180, o = Math.cos(a), c = Math.sin(a), l = n * o, u = s.clearance, d = [], f = [], p = [], m = [], h = (e, t, n) => [
		e,
		t * o - n * c - l / 2,
		t * c + n * o + u
	], g = (e, t, n, r) => {
		for (let i of [
			0,
			1,
			2,
			0,
			2,
			3
		]) d.push(...e[i]), f.push(...t), p.push(...n[i]), m.push(r);
	}, _ = [
		[0, 0],
		[0, 0],
		[0, 0],
		[0, 0]
	], v = t / 2;
	g([
		h(-v, 0, r),
		h(v, 0, r),
		h(v, n, r),
		h(-v, n, r)
	], [
		0,
		-c,
		o
	], [
		[0, 0],
		[t, 0],
		[t, n],
		[0, n]
	], j), g([
		h(-v, 0, 0),
		h(-v, n, 0),
		h(v, n, 0),
		h(v, 0, 0)
	], [
		0,
		c,
		-o
	], _, M), g([
		h(-v, 0, 0),
		h(v, 0, 0),
		h(v, 0, r),
		h(-v, 0, r)
	], [
		0,
		-o,
		-c
	], _, M), g([
		h(v, n, 0),
		h(-v, n, 0),
		h(-v, n, r),
		h(v, n, r)
	], [
		0,
		o,
		c
	], _, M), g([
		h(-v, n, 0),
		h(-v, 0, 0),
		h(-v, 0, r),
		h(-v, n, r)
	], [
		-1,
		0,
		0
	], _, M), g([
		h(v, 0, 0),
		h(v, n, 0),
		h(v, n, r),
		h(v, 0, r)
	], [
		1,
		0,
		0
	], _, M);
	let y = (e, t, n, r, i, a, o) => {
		g([
			[
				e,
				n,
				a
			],
			[
				t,
				n,
				a
			],
			[
				t,
				r,
				a
			],
			[
				e,
				r,
				a
			]
		], [
			0,
			0,
			1
		], _, o), g([
			[
				e,
				n,
				i
			],
			[
				t,
				n,
				i
			],
			[
				t,
				n,
				a
			],
			[
				e,
				n,
				a
			]
		], [
			0,
			-1,
			0
		], _, o), g([
			[
				t,
				r,
				i
			],
			[
				e,
				r,
				i
			],
			[
				e,
				r,
				a
			],
			[
				t,
				r,
				a
			]
		], [
			0,
			1,
			0
		], _, o), g([
			[
				e,
				r,
				i
			],
			[
				e,
				n,
				i
			],
			[
				e,
				n,
				a
			],
			[
				e,
				r,
				a
			]
		], [
			-1,
			0,
			0
		], _, o), g([
			[
				t,
				n,
				i
			],
			[
				t,
				r,
				i
			],
			[
				t,
				r,
				a
			],
			[
				t,
				n,
				a
			]
		], [
			1,
			0,
			0
		], _, o);
	}, b = .02, x = n * c;
	for (let e of [-.3 * t, .3 * t]) y(e - b, e + b, -l / 2 - .05, l / 2 + .05, 0, .04, N), y(e - b, e + b, -l / 2 + .03, -l / 2 + .07, .04, u + .05 * c, N), y(e - b, e + b, l / 2 - .09, l / 2 - .05, .04, u + x - .07 * c, N), y(e - .2, e + .2, -.1, .1, .04, .1, P);
	return {
		position: d,
		normal: f,
		uv: p,
		part: m
	};
}
var I = `
attribute vec3 iAt;        // the module's centre on the roof (m) and its row's order (0 the first .. 1 the last)
attribute vec2 iRot;       // the way it faces: the turn from the south, as (cos, sin)
attribute float aPart;
uniform float uK; uniform float uBase;
varying vec2 vUv; varying vec3 vN; varying vec3 vWorld; varying float vPart; varying vec2 vTone;
void main() {
  // the row's entrance (core/solar-panels.ts rowAppear)
  float p = 1.0;
  if (uK < 1.0) { float x = clamp((uK - iAt.z * ${(1 - a).toFixed(3)}) / ${a.toFixed(3)}, 0.0, 1.0); p = 1.0 - (1.0 - x) * (1.0 - x) * (1.0 - x); }
  if (p <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  // it settles onto the roof from a little above, growing to its size
  vec3 q = position * mix(0.55, 1.0, p);
  q.xy = vec2(iRot.x * q.x - iRot.y * q.y, iRot.y * q.x + iRot.x * q.y);
  q.z += (1.0 - p) * 2.5;
  vec3 w = vec3(iAt.xy + q.xy, uBase + q.z);
  vec3 nrm = vec3(iRot.x * normal.x - iRot.y * normal.y, iRot.y * normal.x + iRot.x * normal.y, normal.z);
  // no two modules are mounted to the same tenth of a degree: the highlight breaks up from one to the next
  vec2 h2 = fract(sin(vec2(dot(iAt.xy, vec2(12.9898, 78.233)), dot(iAt.xy, vec2(39.346, 11.135)))) * 43758.5453) - 0.5;
  nrm.xy += 0.006 * h2 * step(aPart, 0.5);
  vUv = uv; vN = nrm; vWorld = w; vPart = aPart; vTone = iAt.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.0);
}`, L = "\nuniform float uAlpha; uniform float uTime;\nfloat hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), u.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x), u.y); }\nuniform vec3 uSun; uniform vec3 uSunColor; uniform vec3 uSkyZenith; uniform vec3 uSkyHorizon; uniform vec3 uEye;\nuniform float uReflect; uniform float uGlint; uniform float uDay; uniform vec2 uSize; uniform float uFrame; uniform vec2 uCells;\nvarying vec2 vUv; varying vec3 vN; varying vec3 vWorld; varying float vPart; varying vec2 vTone;\n// The share of a pixel (fw metres wide) covered by lines 'width' wide, every 'period' metres: a box filter, so the\n// grid neither shimmers nor brightens when the cells are smaller than a pixel.\nfloat lineInt(float t, float period, float width) {\n  float k = floor(t / period + 0.5);\n  return width * k + clamp(t - period * k, -0.5 * width, 0.5 * width) + 0.5 * width;\n}\nfloat lines(float x, float period, float width, float fw) {\n  float w = max(fw, 1e-5);\n  return clamp((lineInt(x + 0.5 * w, period, width) - lineInt(x - 0.5 * w, period, width)) / w, 0.0, 1.0);\n}\nvoid main() {\n  vec3 n = normalize(vN);\n  vec3 v = normalize(uEye - vWorld);\n  if (dot(n, v) < 0.0) n = -n;\n  float sunUp = smoothstep(-0.01, 0.03, uSun.z);\n  // the light: the sky's own (neutral), and the sun where it is up\n  float amb = 0.3 + 0.35 * uDay;\n  vec3 light = vec3(amb) + 0.6 * uSunColor * sunUp * max(dot(n, uSun), 0.0);\n  vec3 col;\n  if (vPart < 0.5) {\n    // the glass face: the frame's lip, then the cells with the backsheet between them and the fine busbars on them\n    vec2 fw = fwidth(vUv);\n    vec2 edge = min(vUv, uSize - vUv);\n    float d = min(edge.x, edge.y), aa = max(fw.x, fw.y);\n    float frame = 1.0 - smoothstep(uFrame - 0.5 * aa, uFrame + 0.5 * aa, d);\n    vec2 inner = vUv - vec2(uFrame + 0.012);\n    vec2 period = (uSize - 2.0 * (uFrame + 0.012)) / uCells;\n    float gap = max(lines(inner.x, period.x, 0.005, fw.x), lines(inner.y, period.y, 0.005, fw.y));\n    float bus = lines(inner.y, period.y / 10.0, 0.0012, fw.y);\n    float mtone = (fract(sin(dot(vTone, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.25;\n    vec3 face = vec3(0.022, 0.032, 0.068) * (1.0 + mtone) + vec3(0.03, 0.035, 0.05) * 0.5 * bus;\n    face = mix(face, vec3(0.3, 0.32, 0.36), gap) * (0.6 + 0.4 * min(light, vec3(1.3)));\n    // The glass over them, as there: the sky read along the reflection's direction, a Fresnel weight (after\n    // fake-glow-material, MIT), the night's sky dim. Held lower here and cooled, so a low sun's yellow\n    // horizon does not paint every row: a module's glass is anti-reflective, it is not a mirror.\n    vec3 r = reflect(-v, n);\n    // 14:15: the sky of the moment as the map draws it (its horizon and zenith from the real Sun, not cooled),\n    // drifting clouds read along the reflection (a value noise on the clip's clock: the same frame on every export),\n    // the Sun's halo; still anti-reflective glass, the reflection weighted by Fresnel. 16:00 (the glass came out black\n    // in the afternoon): uDay is the full day's weight, near 0 with a low Sun; the sky in the glass follows the Sun\n    // being up instead (full from a few degrees over the horizon, dim at night)\n    float dayK = max(uDay, smoothstep(-0.05, 0.08, uSun.z));\n    vec3 sky = mix(uSkyHorizon, uSkyZenith, smoothstep(0.0, 0.6, r.z));\n    sky = mix(uSkyZenith * 0.15, sky, max(dayK, 0.08));\n    vec2 cp = r.xy / max(r.z, 0.08) * 1.6 + vec2(uTime * 0.012, uTime * 0.004);\n    float cl = smoothstep(0.55, 0.85, vnoise(cp) * 0.65 + vnoise(cp * 2.3) * 0.35) * smoothstep(0.02, 0.2, r.z);\n    vec3 cloud = mix(uSkyHorizon * 0.6, vec3(0.92, 0.93, 0.95), dayK);\n    sky = mix(sky, cloud, cl * 0.75);\n    float halo = pow(max(dot(r, uSun), 0.0), 24.0) * sunUp;\n    sky += uSunColor * halo * 0.8 * (1.0 - cl);\n    float fres = 0.04 + 0.96 * pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 5.0);\n    // 15:30: by day a clear reflection whatever the angle, the night's held low\n    float refl = min(0.8, (0.35 + 0.65 * fres) * uReflect * mix(0.4, 1.0, dayK));\n    // The sun's glint, the same two lobes (300 and 24 there: a whole block lit up).:\n    // 1200 / 300 were a pinpoint that flickered at 1080p; 400 / 80 keep a small steady patch moving over the rows.\n    float rs = max(dot(r, uSun), 0.0);\n    vec3 glint = uSunColor * sunUp * uGlint * (6.0 * pow(rs, 400.0) + 0.6 * pow(rs, 80.0)) * (0.3 + 0.7 * fres);\n    vec3 glass = mix(face, sky, refl) + glint;\n    vec3 alu = vec3(0.62, 0.64, 0.67) * light;\n    col = mix(glass, alu, frame);\n  } else if (vPart < 2.5) {\n    col = vec3(0.56, 0.58, 0.61) * light;\n  } else {\n    col = vec3(0.5, 0.49, 0.47) * light;\n  }\n  gl_FragColor = vec4(min(col, vec3(1.0)), uAlpha);\n}", R = class {
	id = A;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new m();
	camera = new C();
	origin = new w();
	mesh;
	layout;
	t0 = f();
	eye4 = new x();
	inv = new w();
	uniforms = {
		uK: { value: 1 },
		uBase: { value: 0 },
		uAlpha: { value: 1 },
		uTime: { value: 0 },
		uSun: { value: new b(.3, -.5, .8).normalize() },
		uSunColor: { value: new p(1, .97, .92) },
		uSkyZenith: { value: new p("#5b8fd6") },
		uSkyHorizon: { value: new p("#cfe0f2") },
		uEye: { value: new b(0, 0, 1e5) },
		uReflect: { value: .6 },
		uGlint: { value: 1 },
		uDay: { value: 1 },
		uSize: { value: new S(i.w, i.l) },
		uFrame: { value: i.frame },
		uCells: { value: new S(i.cellsAcross, i.cellsUp) }
	};
	mat = new h({
		uniforms: this.uniforms,
		vertexShader: I,
		fragmentShader: L,
		side: 2,
		transparent: !0
	});
	roof;
	look;
	constructor(t, n, r) {
		this.roof = t, this.look = n, E(t.center, this.origin), this.layout = e(t, c(n)), this.uniforms.uReflect.value = n.reflection, this.uniforms.uGlint.value = n.glint, r !== void 0 && (this.t0 = r);
	}
	get count() {
		return this.layout.modules.length;
	}
	get drawn() {
		return this.layout;
	}
	setLook(t) {
		let n = t.tilt !== this.look.tilt || t.spacing !== this.look.spacing || t.orientation !== this.look.orientation;
		this.look = t, this.uniforms.uReflect.value = t.reflection, this.uniforms.uGlint.value = t.glint, n && (this.layout = e(this.roof, c(t)), this.renderer && (this.clear(), this.build())), this.map?.triggerRepaint();
	}
	setSun(e, t, r) {
		this.uniforms.uSun.value.set(e[0], e[1], e[2]).normalize();
		let i = n(t);
		this.uniforms.uSunColor.value.setRGB(i.color[0] * i.strength, i.color[1] * i.strength, i.color[2] * i.strength), this.uniforms.uDay.value = Math.min(1, Math.max(0, r)), this.map?.triggerRepaint();
	}
	setSky(e, t) {
		this.uniforms.uSkyHorizon.value.set(e), this.uniforms.uSkyZenith.value.set(t), this.map?.triggerRepaint();
	}
	onFrame = null;
	restart(e) {
		this.t0 = e ?? f(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = O(e, t), this.build();
	}
	clear() {
		this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0);
	}
	onRemove() {
		this.clear(), k(this.renderer), this.renderer = void 0;
	}
	dispose() {
		this.mat.dispose();
	}
	build() {
		let { modules: e, rows: t } = this.layout;
		if (!e.length) return;
		let n = F(this.layout.tilt), r = new y();
		r.setAttribute("position", new _(n.position, 3)), r.setAttribute("normal", new _(n.normal, 3)), r.setAttribute("uv", new _(n.uv, 2)), r.setAttribute("aPart", new _(n.part, 1));
		let i = new Float32Array(e.length * 3), a = -(this.layout.rotation ?? 0), o = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180);
		e.forEach((e, n) => {
			let r = e.x + e.w / 2, a = e.y + e.d / 2;
			i[n * 3] = r * o - a * s, i[n * 3 + 1] = r * s + a * o, i[n * 3 + 2] = t > 1 ? e.row / (t - 1) : 0;
		}), r.setAttribute("iAt", new v(i, 3));
		let c = new Float32Array(e.length * 2);
		e.forEach((e, t) => {
			let n = (e.face === "E" ? 90 : e.face === "W" ? -90 : 0) + a;
			c[t * 2] = Math.cos(n * Math.PI / 180), c[t * 2 + 1] = Math.sin(n * Math.PI / 180);
		}), r.setAttribute("iRot", new v(c, 2)), r.instanceCount = e.length;
		let l = new g(r, this.mat);
		l.frustumCulled = !1, this.scene.add(l), this.mesh = l;
	}
	render(e, n) {
		let i = this.map;
		if (!this.renderer || !this.mesh || !i || n.defaultProjectionData.projectionTransition > .01) return;
		let a = u() && !d(), s = l(), c = o(s ?? f() - this.t0, this.look, a), p = this.uniforms;
		this.onFrame?.(), p.uK.value = c, p.uTime.value = a ? 0 : f(), p.uAlpha.value = t(i.getZoom()), !(p.uAlpha.value <= .001) && (p.uBase.value = (i.queryTerrainElevation?.(this.roof.center) ?? 0) + (this.roof.h ?? 9) + r, this.inv.copy(T(this.camera, n, this.origin)).invert(), this.eye4.set(0, 0, 1, 0).applyMatrix4(this.inv), Math.abs(this.eye4.w) > 1e-12 && p.uEye.value.set(this.eye4.x / this.eye4.w, this.eye4.y / this.eye4.w, this.eye4.z / this.eye4.w), D(this.renderer, this.scene, this.camera, n, this.origin), c < 1 && s === null && !d() && i.triggerRepaint());
	}
};
export { A as SOLAR_PANELS_LAYER, R as SolarPanelsLayer, F as moduleGeometry };
