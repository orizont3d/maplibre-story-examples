import { t as e } from "./motion-jNm3kfKg.js";
import { n as t, t as n } from "./anim-clock-CcNz7O9S.js";
import { t as r } from "./quality-D_gPlJE4.js";
import { l as i } from "./disc-clip-CGte5u5q.js";
import { D as a, Dn as o, On as s, T as c, Vt as l, ct as u, lt as d, nr as f, tr as p, x as m, y as h, zt as g } from "./three.module-DNVJTf8V.js";
import { r as _, t as v } from "./layer-camera-C9k3Ox_L.js";
import { n as y, r as b } from "./renderers-BXDaajMb.js";
import { n as x, r as S } from "./disc-rain-CNttoXfp.js";
import { t as C } from "./height-fog-layer-BXdW8d9j.js";
var w = "\nuniform float uTime; uniform float uH; uniform float uSpeed; uniform float uR; uniform vec2 uWind; uniform float uFloor;\nattribute vec3 aSeed;\nfloat h2(float s, float c) { return fract(sin(s * 100.0 * 12.9898 + c * 78.233) * 43758.5453); }\n// core/disc-rain.ts dropAt: the drop's place in fall c after age seconds of it\nvec2 placeOf(float c, float age) {\n  float r = uR * sqrt(h2(aSeed.x, c)), a = 6.2831853 * h2(aSeed.y, c);\n  return vec2(r * cos(a), r * sin(a)) + uWind * age;\n}", T = `${w}
uniform float uLen; uniform float uWidth; uniform vec2 uRes;
attribute vec2 aCorner;
varying vec3 vP; varying vec2 vC;
void main() {
  float fallT = uH / max(0.1, uSpeed);
  float s = aSeed.z + uTime / fallT; float c = floor(s); float ph = s - c;
  vec3 head = vec3(placeOf(c, ph * fallT), uFloor + uH * (1.0 - ph));
  vec3 tail = head - normalize(vec3(uWind, -uSpeed)) * uLen;
  vec4 c0 = projectionMatrix * modelViewMatrix * vec4(tail, 1.0);
  vec4 c1 = projectionMatrix * modelViewMatrix * vec4(head, 1.0);
  vec2 d = (c1.xy / c1.w - c0.xy / c0.w) * uRes;
  vec2 n = normalize(vec2(-d.y, d.x) + vec2(1e-5, 0.0));
  vec4 cp = mix(c0, c1, aCorner.y);
  cp.xy += n * aCorner.x * uWidth / uRes * cp.w;
  gl_Position = cp;
  vP = mix(tail, head, aCorner.y); vP.z -= uFloor; vC = aCorner;
}`, E = "\nuniform float uR; uniform float uH; uniform vec3 uColor; uniform float uOpacity;\nvarying vec3 vP; varying vec2 vC;\nvoid main() {\n  if (dot(vP.xy, vP.xy) > uR * uR || vP.z < 0.0 || vP.z > uH) discard;\n  float a = uOpacity * (1.0 - abs(vC.x)) * (0.25 + 0.75 * vC.y) * smoothstep(uH, uH * 0.75, vP.z);\n  if (a < 0.003) discard;\n  gl_FragColor = vec4(uColor * a, a);\n}", D = `${w}
attribute vec2 aCorner;
varying vec2 vC; varying vec2 vXY; varying float vA;
void main() {
  float fallT = uH / max(0.1, uSpeed);
  float s = aSeed.z + uTime / fallT; float c = floor(s); float ph = s - c;
  // core/disc-rain.ts splashAt: the last fall's landing, growing and fading over the first 12% of the next
  float k = ph / 0.12;
  float size = 0.3 + 0.9 * clamp(k, 0.0, 1.0);
  vA = k < 1.0 ? (1.0 - k) * (1.0 - k) : 0.0;
  vXY = placeOf(c - 1.0, fallT) + aCorner * size;
  vC = aCorner;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vXY, uFloor + 0.35, 1.0);
}`, O = "\nuniform float uR; uniform vec3 uColor; uniform float uOpacity;\nvarying vec2 vC; varying vec2 vXY; varying float vA;\nvoid main() {\n  if (vA <= 0.0 || dot(vXY, vXY) > uR * uR) discard;\n  float d = length(vC);\n  float a = uOpacity * vA * smoothstep(0.55, 0.8, d) * smoothstep(1.0, 0.85, d);\n  if (a < 0.003) discard;\n  gl_FragColor = vec4(uColor * a, a);\n}", k = "uniform float uFloor; varying vec3 vW;\nvoid main() { vW = position + vec3(0.0, 0.0, uFloor + 0.3); gl_Position = projectionMatrix * modelViewMatrix * vec4(vW, 1.0); }", A = "\nuniform float uR; uniform float uWet; uniform float uGloss; uniform vec3 uDark; uniform vec3 uSky; uniform vec3 uCam; uniform float uTime;\nvarying vec3 vW;\nfloat hh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }\nvoid main() {\n  if (dot(vW.xy, vW.xy) > uR * uR) discard;\n  // puddles: two octaves of value noise, the low spots of the paving\n  float n = 0.65 * vnoise(vW.xy / 7.0) + 0.35 * vnoise(vW.xy / 2.3);\n  float puddle = smoothstep(0.52, 0.66, n);\n  vec3 v = normalize(vW - uCam);\n  float c = clamp(abs(v.z), 0.0, 1.0);\n  float F = 0.02 + 0.98 * pow(1.0 - c, 5.0);          // core/disc-rain.ts fresnel\n  float dark = uWet * (0.38 + 0.22 * puddle);\n  vec3 col = uDark * dark + uSky * uWet * uGloss * F * (0.55 + 1.6 * puddle);\n  gl_FragColor = vec4(col, dark);\n}", j = class {
	id = "three:disc-rain";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new o();
	camera = new m();
	origin = new g();
	inv = new g();
	look;
	disc = null;
	count = -1;
	still = e();
	drops = {
		uTime: { value: 0 },
		uH: { value: 120 },
		uSpeed: { value: 9 },
		uR: { value: 300 },
		uWind: { value: new p() },
		uFloor: { value: 0 }
	};
	streakU = {
		...this.drops,
		uLen: { value: 2.6 },
		uWidth: { value: 1.3 },
		uRes: { value: new p(1920, 1080) },
		uColor: { value: new a() },
		uOpacity: { value: .6 }
	};
	splashU = {
		...this.drops,
		uColor: this.streakU.uColor,
		uOpacity: { value: .5 }
	};
	wetU = {
		uFloor: this.drops.uFloor,
		uR: this.drops.uR,
		uTime: this.drops.uTime,
		uWet: { value: 0 },
		uGloss: { value: .8 },
		uDark: { value: new a() },
		uSky: { value: new a() },
		uCam: { value: new f(0, 0, 1e4) }
	};
	premul = {
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		blending: 5,
		blendSrc: 201,
		blendDst: 205
	};
	streakMat = new s({
		vertexShader: T,
		fragmentShader: E,
		uniforms: this.streakU,
		...this.premul
	});
	splashMat = new s({
		vertexShader: D,
		fragmentShader: O,
		uniforms: this.splashU,
		...this.premul
	});
	wetMat = new s({
		vertexShader: k,
		fragmentShader: A,
		uniforms: this.wetU,
		...this.premul,
		side: 2
	});
	streaks;
	splashes;
	wet;
	constructor(e) {
		this.look = e;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = y(e, t), this.apply();
	}
	onRemove() {
		for (let e of [
			this.streaks,
			this.splashes,
			this.wet
		]) e?.geometry.dispose();
		this.streakMat.dispose(), this.splashMat.dispose(), this.wetMat.dispose(), b(this.renderer), this.renderer = void 0;
	}
	ease = {
		rainFrom: -1,
		rainTo: 0,
		wetFrom: 0,
		wetTo: 0,
		at: -1
	};
	eased() {
		let e = this.ease;
		if (e.at < 0 || e.rainFrom < 0) return {
			rain: e.rainTo,
			wet: e.wetTo
		};
		let t = Math.min(1, Math.max(0, (n() - e.at) / 1.5)), r = t * t * (3 - 2 * t);
		return {
			rain: e.rainFrom + (e.rainTo - e.rainFrom) * r,
			wet: e.wetFrom + (e.wetTo - e.wetFrom) * r
		};
	}
	setLook(e) {
		let t = this.eased(), r = e.enabled ? Math.max(0, Math.min(1, e.rain)) : 0, i = e.enabled ? Math.max(0, Math.min(1, e.wet)) : 0;
		(r !== this.ease.rainTo || i !== this.ease.wetTo) && (this.ease = {
			rainFrom: this.ease.rainFrom < 0 ? r : t.rain,
			rainTo: r,
			wetFrom: this.ease.rainFrom < 0 ? i : t.wet,
			wetTo: i,
			at: n()
		}), this.look = e, this.apply(), this.map?.triggerRepaint();
	}
	apply() {
		let e = this.look, t = this.map, n = t ? i(t) : null;
		n && (!this.disc || n.centre[0] !== this.disc.centre[0] || n.centre[1] !== this.disc.centre[1] || n.radius !== this.disc.radius) && (this.disc = n, _({
			lng: n.centre[0],
			lat: n.centre[1]
		}, this.origin), this.wet && (this.scene.remove(this.wet), this.wet.geometry.dispose()), this.wet = new l(new c(n.radius, 128), this.wetMat), this.wet.frustumCulled = !1, this.wet.renderOrder = 1, this.scene.add(this.wet)), n || (this.disc = null), this.drops.uH.value = Math.max(5, e.height), this.drops.uSpeed.value = Math.max(.1, e.speed), this.drops.uR.value = this.disc?.radius ?? 0, this.drops.uWind.value.set(e.wind[0], e.wind[1]), this.streakU.uLen.value = e.length, this.streakU.uWidth.value = e.width, this.streakU.uOpacity.value = e.opacity, this.streakU.uColor.value.set(e.color), this.splashU.uOpacity.value = e.opacity * Math.max(0, Math.min(1, e.splash)), this.wetU.uWet.value = e.enabled ? Math.max(0, Math.min(1, e.wet)) : 0, this.wetU.uGloss.value = Math.max(0, Math.min(1.5, e.gloss)), this.wetU.uDark.value.set(e.wetColor), this.wetU.uSky.value.set(e.skyColor);
		let r = Math.max(0, Math.min(4e4, Math.round(e.count)));
		r !== this.count && this.build(r);
		let a = x(e);
		this.streaks && (this.streaks.geometry.instanceCount = a), this.splashes && (this.splashes.geometry.instanceCount = e.splash > 0 ? a : 0);
	}
	build(e) {
		this.count = e;
		let t = new Float32Array(e * 3);
		for (let n = 0; n < e; n++) t.set(S(n), n * 3);
		let n = (e) => {
			let n = new d();
			return n.setAttribute("position", new h(/* @__PURE__ */ new Float32Array(12), 3)), n.setAttribute("aCorner", new h(new Float32Array(e), 2)), n.setIndex([
				0,
				1,
				2,
				0,
				2,
				3
			]), n.setAttribute("aSeed", new u(t, 3)), n.instanceCount = 0, n;
		};
		for (let e of [this.streaks, this.splashes]) e && (this.scene.remove(e), e.geometry.dispose());
		this.streaks = new l(n([
			-1,
			0,
			1,
			0,
			1,
			1,
			-1,
			1
		]), this.streakMat), this.splashes = new l(n([
			-1,
			-1,
			1,
			-1,
			1,
			1,
			-1,
			1
		]), this.splashMat), this.splashes.renderOrder = 2, this.streaks.renderOrder = 3;
		for (let e of [this.splashes, this.streaks]) e.frustumCulled = !1, this.scene.add(e);
	}
	render(e, i) {
		if (!this.renderer || !this.map || r(this.map, 3) || !this.disc && (this.apply(), !this.disc)) return;
		this.ease.rainFrom < 0 && (this.ease = {
			rainFrom: 0,
			rainTo: this.look.enabled ? this.look.rain : 0,
			wetFrom: 0,
			wetTo: this.look.enabled ? this.look.wet : 0,
			at: -1
		});
		let a = this.eased(), o = x({
			...this.look,
			rain: 1
		});
		this.streaks && (this.streaks.geometry.instanceCount = Math.round(o * a.rain)), this.splashes && (this.splashes.geometry.instanceCount = this.look.splash > 0 ? Math.round(o * a.rain) : 0), this.wetU.uWet.value = a.wet, (a.rain !== this.ease.rainTo || a.wet !== this.ease.wetTo) && this.map.triggerRepaint();
		let s = this.streaks?.geometry.instanceCount ?? 0, c = this.wetU.uWet.value;
		if (!s && c <= 0 || i.defaultProjectionData.projectionTransition > .01) return;
		let l = 0;
		if (this.map.getTerrain()) {
			let e = this.map.queryTerrainElevation(this.disc.centre);
			if (e == null) {
				this.map.triggerRepaint();
				return;
			}
			l = e;
		}
		this.drops.uFloor.value = l, this.drops.uTime.value = this.still && !t() ? 0 : n(), this.streakU.uRes.value.set(this.renderer.domElement.width, this.renderer.domElement.height);
		let u = C(i.defaultProjectionData.mainMatrix, this.origin, this.inv);
		u && this.wetU.uCam.value.copy(u), this.wet && (this.wet.visible = c > 0), v(this.renderer, this.scene, this.camera, i, this.origin), s && !this.still && this.map.triggerRepaint();
	}
};
export { j as DiscRainLayer };
