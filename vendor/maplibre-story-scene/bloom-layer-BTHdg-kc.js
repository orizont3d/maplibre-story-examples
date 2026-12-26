import { n as e, r as t } from "./bloom-DeJPLvVw.js";
import { t as n } from "./quality-D_gPlJE4.js";
import { Dn as r, On as i, Vt as a, it as o, kt as s, or as c, sn as l, tr as u, un as d, x as f, zt as p } from "./three.module-DNVJTf8V.js";
import { n as m, r as h } from "./renderers-BXDaajMb.js";
var g = /* @__PURE__ */ new Set(), _ = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", v = "uniform sampler2D tex; uniform float uThreshold; varying vec2 vUv;\nvoid main() { vec4 c = texture2D(tex, vUv); float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722)); float k = smoothstep(uThreshold, uThreshold + 0.25, l); gl_FragColor = vec4(c.rgb * k, 1.0); }", y = (e) => `uniform sampler2D tex; uniform vec2 uDir; uniform float uWeights[${e}]; varying vec2 vUv;
void main() { vec3 c = texture2D(tex, vUv).rgb * uWeights[0];
  for (int i = 1; i < ${e}; i++) { vec2 o = uDir * float(i); c += (texture2D(tex, vUv + o).rgb + texture2D(tex, vUv - o).rgb) * uWeights[i]; }
  gl_FragColor = vec4(c, 1.0); }`, b = "uniform sampler2D tex; uniform vec2 uTexel; varying vec2 vUv;\nvoid main() { vec2 h = uTexel * 0.5;\n  vec3 c = texture2D(tex, vUv).rgb * 4.0 + texture2D(tex, vUv - h).rgb + texture2D(tex, vUv + h).rgb + texture2D(tex, vUv + vec2(h.x, -h.y)).rgb + texture2D(tex, vUv - vec2(h.x, -h.y)).rgb;\n  gl_FragColor = vec4(c / 8.0, 1.0); }", x = "uniform sampler2D tex; uniform vec2 uTexel; varying vec2 vUv;\nvoid main() { vec2 h = uTexel * 0.5;\n  vec3 c = texture2D(tex, vUv + vec2(-h.x * 2.0, 0.0)).rgb + texture2D(tex, vUv + vec2(h.x * 2.0, 0.0)).rgb + texture2D(tex, vUv + vec2(0.0, -h.y * 2.0)).rgb + texture2D(tex, vUv + vec2(0.0, h.y * 2.0)).rgb\n    + (texture2D(tex, vUv + vec2(-h.x, h.y)).rgb + texture2D(tex, vUv + vec2(h.x, h.y)).rgb + texture2D(tex, vUv + vec2(h.x, -h.y)).rgb + texture2D(tex, vUv + vec2(-h.x, -h.y)).rgb) * 2.0;\n  gl_FragColor = vec4(c / 12.0, 1.0); }", S = "uniform sampler2D tex; uniform float uStrength; varying vec2 vUv; void main() { vec3 c = texture2D(tex, vUv).rgb * uStrength; gl_FragColor = vec4(c, 0.0); }", C = class {
	id = "three:bloom";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	camera = new f();
	quadScene = new r();
	quadCamera = new l(-1, 1, 1, -1, 0, 1);
	quad;
	lights;
	pingA;
	pingB;
	bright;
	blur;
	add;
	kDown = new i({
		vertexShader: _,
		fragmentShader: b,
		uniforms: {
			tex: { value: null },
			uTexel: { value: new u() }
		},
		depthTest: !1,
		depthWrite: !1
	});
	kUp = new i({
		vertexShader: _,
		fragmentShader: x,
		uniforms: {
			tex: { value: null },
			uTexel: { value: new u() }
		},
		depthTest: !1,
		depthWrite: !1
	});
	chain = [];
	taps = 5;
	look;
	constructor(e) {
		this.look = e, this.camera.layers.set(1), this.bright = new i({
			vertexShader: _,
			fragmentShader: v,
			uniforms: {
				tex: { value: null },
				uThreshold: { value: e.threshold }
			},
			depthTest: !1,
			depthWrite: !1
		}), this.blur = new i({
			vertexShader: _,
			fragmentShader: y(this.taps),
			uniforms: {
				tex: { value: null },
				uDir: { value: new u() },
				uWeights: { value: t(this.taps * 2 - 1) }
			},
			depthTest: !1,
			depthWrite: !1
		}), this.add = new i({
			vertexShader: _,
			fragmentShader: S,
			uniforms: {
				tex: { value: null },
				uStrength: { value: e.strength }
			},
			depthTest: !1,
			depthWrite: !1,
			transparent: !0,
			blending: 5,
			blendSrc: 201,
			blendDst: 201
		}), this.quad = new a(new d(2, 2), this.bright), this.quad.frustumCulled = !1, this.quadScene.add(this.quad);
	}
	setLook(e) {
		this.look = e, this.bright.uniforms.uThreshold.value = e.threshold, this.add.uniforms.uStrength.value = e.strength, this.targets(!0), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = m(e, t, !1);
	}
	onRemove() {
		for (let e of [
			this.lights,
			this.pingA,
			this.pingB,
			...this.chain
		]) e?.dispose();
		this.lights = this.pingA = this.pingB = void 0, this.chain = [], this.bright.dispose(), this.blur.dispose(), this.add.dispose(), this.kDown.dispose(), this.kUp.dispose(), this.quad.geometry.dispose(), h(this.renderer), this.renderer = void 0;
	}
	targets(e = !1) {
		let t = this.renderer;
		if (!t) return;
		let n = Math.max(1, Math.round(t.domElement.width * this.look.resolution)), r = Math.max(1, Math.round(t.domElement.height * this.look.resolution));
		if (!e && this.lights && this.lights.width === n && this.lights.height === r) return;
		for (let e of [
			this.lights,
			this.pingA,
			this.pingB,
			...this.chain
		]) e?.dispose();
		let i = {
			minFilter: s,
			magFilter: s,
			depthBuffer: !1,
			type: o
		};
		this.lights = new c(n, r, {
			...i,
			depthBuffer: !0
		}), this.pingA = new c(n, r, i), this.pingB = new c(n, r, i), this.chain = [
			2,
			4,
			8
		].map((e) => new c(Math.max(1, Math.round(n / e)), Math.max(1, Math.round(r / e)), i));
	}
	pass(e, t, n) {
		let r = this.renderer;
		if (e.uniforms.tex.value = t.texture, this.quad.material = e, !n) {
			let e = r.getPixelRatio();
			r.setViewport(0, 0, r.domElement.width / e, r.domElement.height / e);
		}
		r.setRenderTarget(n), n && r.clear(!0, !1, !1), r.render(this.quadScene, this.quadCamera);
	}
	prerender(t, r) {
		let i = this.renderer;
		if (!i || !this.look.enabled || !g.size || n(this.map, 3) || r.defaultProjectionData.projectionTransition > .01) return;
		this.targets();
		let a = this.lights, o = this.pingA, s = this.pingB;
		i.resetState();
		let c = new p().fromArray(Array.from(r.defaultProjectionData.mainMatrix));
		i.setRenderTarget(a), i.setClearColor(0, 0), i.clear(!0, !0, !1);
		for (let e of g) this.camera.projectionMatrix.copy(c.clone().multiply(e.origin)), this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(), i.render(e.scene, this.camera);
		if (this.pass(this.bright, a, o), n(this.map, 1)) {
			let e = o;
			for (let t of this.chain) this.kDown.uniforms.uTexel.value.set(1 / e.width, 1 / e.height), this.pass(this.kDown, e, t), e = t;
			for (let t of [...this.chain.slice(0, -1).reverse(), o]) this.kUp.uniforms.uTexel.value.set(1 / e.width, 1 / e.height), this.pass(this.kUp, e, t), e = t;
			i.setRenderTarget(null);
			return;
		}
		let l = e(this.look.radius, a.width);
		this.blur.uniforms.uDir.value.set(l, 0), this.pass(this.blur, o, s), this.blur.uniforms.uDir.value.set(0, l * (a.width / a.height)), this.pass(this.blur, s, o), i.setRenderTarget(null);
	}
	render(e, t) {
		let r = this.renderer;
		r && this.look.enabled && this.pingA && g.size && !n(this.map, 3) && (t.defaultProjectionData.projectionTransition > .01 || (r.resetState(), this.pass(this.add, this.pingA, null)));
	}
};
export { C as BloomLayer, g as bloomSources };
