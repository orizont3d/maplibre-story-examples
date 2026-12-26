import { i as e } from "./maplibre-gl-DSJk2B9l.js";
import { t } from "./quality-D_gPlJE4.js";
import { l as n } from "./disc-clip-CGte5u5q.js";
import { $ as r, D as i, Dn as a, On as o, Rt as s, Vt as c, it as l, kt as u, or as d, sn as f, tr as p, un as m } from "./three.module-DNVJTf8V.js";
import { n as h, r as g } from "./renderers-BXDaajMb.js";
import { a as _, c as v, i as y, o as b, r as x, s as S, t as C } from "./god-rays-DslcdjWE.js";
var w = "uniform float uDiscOn; uniform mat3 uHinv;\nfloat discGate(vec2 uv) { if (uDiscOn < 0.5) return 1.0; vec3 g = uHinv * vec3(uv * 2.0 - 1.0, 1.0);\n  if (g.z <= 0.0) return 0.0; return 1.0 - smoothstep(0.97, 1.0, length(g.xy / g.z)); }", T = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", E = `${w}
uniform sampler2D tex; uniform vec2 uSun; uniform float uAspect; uniform float uThreshold; uniform float uRadius; uniform float uCore; uniform float uHorizon; uniform float uLit; varying vec2 vUv;
void main() { vec3 c = texture2D(tex, vUv).rgb; float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  vec2 d = (vUv - uSun) * vec2(uAspect, 1.0); float r = 1.0 - smoothstep(0.0, uRadius, length(d));
  // Only the sky is a source: above the horizon line under the Sun (a bright empty ground at a cut, before
  // its tiles, is not the sky; it washed the frame white).
  float m = smoothstep(uThreshold, 1.0, l) * r * smoothstep(uHorizon - 0.01, uHorizon + 0.02, vUv.y);
  // The 'lit' source: every sunlit surface on frame, wherever the Sun is (the shadows and the crowns stay dark).
  if (uLit > 0.5) m = smoothstep(uThreshold, 1.0, l);
  m *= discGate(vUv);
  // The Sun's core, blocked where the frame is dark (trunks, crowns), open through the gaps (core/god-rays.ts coreMask).
  if (uCore > 0.0) m = max(m, (1.0 - smoothstep(uCore, uCore * 3.0, length(d))) * smoothstep(0.22, 0.5, l));
  gl_FragColor = vec4(vec3(m), 1.0); }`, D = "#define TAPS_PER_PASS 6.0\nuniform sampler2D tex; uniform vec2 uSun; uniform float uStep; varying vec2 vUv;\nvoid main() { vec2 delta = uSun - vUv; float dist = max(length(delta), 1e-5); vec2 stepv = uStep * delta / dist; float iters = dist / uStep;\n  vec2 uv = vUv; float col = 0.0;\n  if (0.0 <= iters && uv.y < 1.0) col += texture2D(tex, uv).r; uv += stepv;\n  if (1.0 <= iters && uv.y < 1.0) col += texture2D(tex, uv).r; uv += stepv;\n  if (2.0 <= iters && uv.y < 1.0) col += texture2D(tex, uv).r; uv += stepv;\n  if (3.0 <= iters && uv.y < 1.0) col += texture2D(tex, uv).r; uv += stepv;\n  if (4.0 <= iters && uv.y < 1.0) col += texture2D(tex, uv).r; uv += stepv;\n  if (5.0 <= iters && uv.y < 1.0) col += texture2D(tex, uv).r;\n  gl_FragColor = vec4(vec3(col / TAPS_PER_PASS), 1.0); }", O = `${w}
uniform sampler2D tex; uniform vec3 uTint; uniform float uStrength; uniform vec2 uSun; uniform float uAspect; uniform float uHalo; varying vec2 vUv;
void main() { float rays = texture2D(tex, vUv).r;
  // The warm glow round the Sun (scattering in the air), a broad exponential, the same tint.
  float d = length((vUv - uSun) * vec2(uAspect, 1.0)); float halo = uHalo * (0.6 * exp(-d * 6.0) + 0.4 * exp(-d * 2.2));
  gl_FragColor = vec4((rays * uStrength + halo) * uTint * discGate(vUv), 0.0); }`, k = class {
	id = "three:god-rays";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	quadScene = new a();
	quadCamera = new f(-1, 1, 1, -1, 0, 1);
	quad;
	frame;
	a;
	b;
	mask;
	gen;
	add;
	look;
	sun;
	lastCentre;
	waitTiles = !0;
	weight = 0;
	discOn = { value: 0 };
	hinv = { value: new s() };
	constructor(e, t) {
		this.look = e, this.sun = t;
		let n = {
			depthTest: !1,
			depthWrite: !1
		};
		this.mask = new o({
			vertexShader: T,
			fragmentShader: E,
			uniforms: {
				tex: { value: null },
				uSun: { value: new p() },
				uAspect: { value: 1 },
				uThreshold: { value: e.threshold },
				uRadius: { value: e.radius },
				uCore: { value: e.core ?? 0 },
				uHorizon: { value: 0 },
				uLit: { value: +(e.source === "lit") },
				uDiscOn: this.discOn,
				uHinv: this.hinv
			},
			...n
		}), this.gen = new o({
			vertexShader: T,
			fragmentShader: D,
			uniforms: {
				tex: { value: null },
				uSun: { value: new p() },
				uStep: { value: .1 }
			},
			...n
		}), this.add = new o({
			vertexShader: T,
			fragmentShader: O,
			uniforms: {
				tex: { value: null },
				uTint: { value: new i(e.color) },
				uStrength: { value: e.intensity },
				uSun: { value: new p() },
				uAspect: { value: 1 },
				uHalo: { value: 0 },
				uDiscOn: this.discOn,
				uHinv: this.hinv
			},
			...n,
			transparent: !0,
			blending: 5,
			blendSrc: 201,
			blendDst: 201
		}), this.quad = new c(new m(2, 2), this.mask), this.quad.frustumCulled = !1, this.quadScene.add(this.quad);
	}
	setLook(e, t) {
		let n = e.resolution !== this.look.resolution;
		this.look = e, this.sun = t, this.mask.uniforms.uLit.value = +(e.source === "lit"), this.mask.uniforms.uThreshold.value = e.threshold, this.mask.uniforms.uRadius.value = e.radius, this.mask.uniforms.uCore.value = e.core ?? 0, this.add.uniforms.uTint.value.set(e.color), n && this.targets(!0), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = h(e, t, !1);
	}
	onRemove() {
		this.frame?.dispose(), this.a?.dispose(), this.b?.dispose(), this.frame = this.a = this.b = void 0, this.mask.dispose(), this.gen.dispose(), this.add.dispose(), this.quad.geometry.dispose(), g(this.renderer), this.renderer = void 0;
	}
	targets(e = !1) {
		let t = this.renderer;
		if (!t) return;
		let n = t.domElement.width, i = t.domElement.height, a = Math.max(1, Math.round(n * this.look.resolution)), o = Math.max(1, Math.round(i * this.look.resolution));
		if (!e && this.frame && this.frame.image.width === n && this.frame.image.height === i && this.a?.width === a && this.a?.height === o) return;
		this.frame?.dispose(), this.a?.dispose(), this.b?.dispose(), this.frame = new r(n, i), this.frame.minFilter = this.frame.magFilter = u;
		let s = {
			minFilter: u,
			magFilter: u,
			depthBuffer: !1,
			type: l
		};
		this.a = new d(a, o, s), this.b = new d(a, o, s);
	}
	pass(e, t, n) {
		let r = this.renderer;
		if (e.uniforms.tex.value = t, this.quad.material = e, !n) {
			let e = r.getPixelRatio();
			r.setViewport(0, 0, r.domElement.width / e, r.domElement.height / e);
		}
		r.setRenderTarget(n), n && r.clear(!0, !1, !1), r.render(this.quadScene, this.quadCamera);
	}
	render(r, i) {
		let a = this.renderer, o = this.map;
		if (!a || !o || !this.look.enabled || !(this.look.intensity > 0) || t(o, 3) || i.defaultProjectionData.projectionTransition > .01) return;
		let s = this.sun(), c = o.getCenter(), l = e.fromLngLat(c, 0), u = i.defaultProjectionData.mainMatrix, d = this.look.source === "lit", f = b([l.x, l.y], l.meterInMercatorCoordinateUnits(), s.azimuth, s.altitude), p = d ? S(u, f) : null, m = d ? p ? {
			...p,
			front: !0
		} : {
			u: .5,
			v: .5,
			front: !1
		} : v(u, f);
		this.weight = d ? p ? y(s.altitude) : 0 : x(s.altitude, m);
		let h = n(o);
		if (this.discOn.value = 0, h) {
			let t = e.fromLngLat({
				lng: h.centre[0],
				lat: h.centre[1]
			}, 0), n = (o.queryTerrainElevation?.({
				lng: h.centre[0],
				lat: h.centre[1]
			}) ?? 0) * t.meterInMercatorCoordinateUnits(), r = C(u, [t.x, t.y], h.radius * t.meterInMercatorCoordinateUnits(), n);
			if (!r) return;
			this.hinv.value.set(r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8]), this.discOn.value = 1;
		}
		if (this.lastCentre && c.distanceTo({
			lng: this.lastCentre[0],
			lat: this.lastCentre[1]
		}) > 300 && (this.waitTiles = !0), this.lastCentre = [c.lng, c.lat], this.waitTiles && o.areTilesLoaded() && (this.waitTiles = !1), this.waitTiles) {
			this.weight = 0, o.triggerRepaint();
			return;
		}
		let g = v(i.defaultProjectionData.mainMatrix, b([l.x, l.y], l.meterInMercatorCoordinateUnits(), s.azimuth, 0));
		if (this.mask.uniforms.uHorizon.value = g.front ? g.v : 0, this.weight <= .001) return;
		this.targets(), a.resetState(), a.setRenderTarget(null), a.copyFramebufferToTexture(this.frame), this.mask.uniforms.uSun.value.set(m.u, m.v), this.mask.uniforms.uAspect.value = a.domElement.width / Math.max(1, a.domElement.height), this.pass(this.mask, this.frame, this.a);
		let [w, T, E] = _(this.look.length);
		this.gen.uniforms.uSun.value.set(m.u, m.v), this.gen.uniforms.uStep.value = w, this.pass(this.gen, this.a.texture, this.b), this.gen.uniforms.uStep.value = T, this.pass(this.gen, this.b.texture, this.a), this.gen.uniforms.uStep.value = E, this.pass(this.gen, this.a.texture, this.b), this.add.uniforms.uStrength.value = this.look.intensity * this.weight, this.add.uniforms.uSun.value.set(m.u, m.v), this.add.uniforms.uAspect.value = this.mask.uniforms.uAspect.value, this.add.uniforms.uHalo.value = d ? 0 : (this.look.halo ?? 0) * this.weight, this.pass(this.add, this.b.texture, null);
	}
};
export { k as GodRaysLayer };
