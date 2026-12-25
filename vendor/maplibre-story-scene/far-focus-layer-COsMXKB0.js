import { t as e } from "./step-clock-BtuANLSi.js";
import { $ as t, Dn as n, On as r, Vt as i, sn as a, tr as o, un as s } from "./three.module-DNVJTf8V.js";
import { n as c, r as l } from "./renderers-B4sAkyYO.js";
var u = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", d = "uniform sampler2D tex; uniform float uFocusY; uniform float uBlur; uniform float uAspect; varying vec2 vUv;\nvoid main() {\n  float t = clamp((vUv.y - uFocusY) / max(0.05, 1.0 - uFocusY), 0.0, 1.0);\n  float r = uBlur * t * t * (3.0 - 2.0 * t);\n  if (r < 0.0004) { gl_FragColor = vec4(texture2D(tex, vUv).rgb, 1.0); return; }\n  vec3 acc = vec3(0.0);\n  // A golden-angle spiral of 16 taps over the disc (radius in units of the frame's height).\n  for (int i = 0; i < 16; i++) {\n    float fi = float(i) + 0.5;\n    float a = fi * 2.39996;\n    float d = sqrt(fi / 16.0) * r;\n    acc += texture2D(tex, vUv + vec2(cos(a) * d / uAspect, sin(a) * d)).rgb;\n  }\n  gl_FragColor = vec4(acc / 16.0, 1.0);\n}", f = class {
	id = "look:far-focus";
	type = "custom";
	renderingMode = "2d";
	map;
	renderer;
	scene = new n();
	camera = new a(-1, 1, 1, -1, 0, 1);
	tex;
	uniforms = {
		tex: { value: null },
		uFocusY: { value: .55 },
		uBlur: { value: 0 },
		uAspect: { value: 1 }
	};
	look;
	zero = new o(0, 0);
	drawCalls = 1;
	constructor(e) {
		this.look = e;
		let t = new i(new s(2, 2), new r({
			vertexShader: u,
			fragmentShader: d,
			uniforms: this.uniforms,
			depthTest: !1,
			depthWrite: !1,
			blending: 0
		}));
		t.frustumCulled = !1, this.scene.add(t);
	}
	setLook(e) {
		this.look = e, this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = c(e, t);
	}
	onRemove() {
		this.tex?.dispose(), this.tex = void 0, l(this.renderer), this.renderer = void 0;
	}
	render() {
		let n = this.map, r = this.renderer;
		if (!n || !r) return;
		let i = e((n.getPitch() - this.look.fromPitch) / Math.max(1, this.look.toPitch - this.look.fromPitch));
		if (i <= 0) return;
		let a = n.getCanvas();
		(!this.tex || this.tex.image.width !== a.width || this.tex.image.height !== a.height) && (this.tex?.dispose(), this.tex = new t(a.width, a.height), this.uniforms.tex.value = this.tex), this.uniforms.uFocusY.value = this.look.focusY, this.uniforms.uBlur.value = this.look.blur * i, this.uniforms.uAspect.value = a.width / a.height, r.resetState(), r.copyFramebufferToTexture(this.tex, this.zero), r.render(this.scene, this.camera);
	}
};
export { f as FarFocusLayer };
