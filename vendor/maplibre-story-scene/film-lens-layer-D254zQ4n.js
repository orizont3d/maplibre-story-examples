import { n as e } from "./film-lens-CF3idSo9.js";
import { t } from "./motion-jNm3kfKg.js";
import { t as n } from "./anim-clock-CcNz7O9S.js";
import { $ as r, Dn as i, On as a, Vt as o, sn as s, tr as c, un as l } from "./three.module-DNVJTf8V.js";
import { n as u, r as d } from "./renderers-BXDaajMb.js";
var f = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", p = "uniform sampler2D tex; uniform float uFringe; uniform float uGrain; uniform float uSeed; varying vec2 vUv;\nfloat hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }\nvoid main() {\n  vec2 d = vUv - 0.5; float r2 = dot(d, d) / 0.5;\n  vec2 o = d * uFringe * r2 * 2.0;\n  vec3 c = vec3(texture2D(tex, vUv + o).r, texture2D(tex, vUv).g, texture2D(tex, vUv - o).b);\n  float n = hash(gl_FragCoord.xy + uSeed * 17.0) - 0.5;\n  // Grain stronger in the mid-tones, as film's.\n  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));\n  c += n * uGrain * (0.35 + 0.65 * 4.0 * l * (1.0 - l));\n  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);\n}", m = class {
	id = "look:film-lens";
	type = "custom";
	renderingMode = "2d";
	map;
	renderer;
	scene = new i();
	camera = new s(-1, 1, 1, -1, 0, 1);
	tex;
	uniforms = {
		tex: { value: null },
		uFringe: { value: .004 },
		uGrain: { value: .06 },
		uSeed: { value: 0 }
	};
	look;
	still = t();
	zero = new c(0, 0);
	drawCalls = 1;
	constructor(e) {
		this.look = e;
		let t = new o(new l(2, 2), new a({
			vertexShader: f,
			fragmentShader: p,
			uniforms: this.uniforms,
			depthTest: !1,
			depthWrite: !1,
			blending: 0
		}));
		t.frustumCulled = !1, this.scene.add(t), this.setLook(e);
	}
	setLook(e) {
		this.look = e, this.uniforms.uFringe.value = e.fringe, this.uniforms.uGrain.value = e.grain, this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = u(e, t);
	}
	onRemove() {
		this.tex?.dispose(), this.tex = void 0, d(this.renderer), this.renderer = void 0;
	}
	render() {
		let t = this.map, i = this.renderer;
		if (!t || !i) return;
		let a = t.getCanvas();
		(!this.tex || this.tex.image.width !== a.width || this.tex.image.height !== a.height) && (this.tex?.dispose(), this.tex = new r(a.width, a.height), this.uniforms.tex.value = this.tex), i.resetState(), i.copyFramebufferToTexture(this.tex, this.zero), this.uniforms.uSeed.value = e(this.look, n(), this.still) % 997, i.render(this.scene, this.camera), !this.still && this.look.grain > 0 && t.triggerRepaint();
	}
};
export { m as FilmLensLayer };
