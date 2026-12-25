import { n as e } from "./lens-drops-CXaqjXl1.js";
import { t } from "./motion-jNm3kfKg.js";
import { t as n } from "./anim-clock-CYCznRoQ.js";
import { Dn as r, On as i, Vt as a, sn as o, tr as s, un as c } from "./three.module-DNVJTf8V.js";
import { n as l, r as u } from "./renderers-B4sAkyYO.js";
import { t as d } from "./frame-cap-iHRzfy7X.js";
var f = "void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }", p = "\nuniform float uTime; uniform float uWet; uniform float uCell; uniform vec2 uSize;\nfloat hash(float seed, float k) { return fract(sin(seed * 12.9898 + k * 78.233) * 43758.5453); }\nvoid main() {\n  vec2 p = gl_FragCoord.xy / uCell;\n  vec2 cell = floor(p);\n  float a = 0.0; float light = 0.0;\n  // This cell and the one above (a trickling drop crosses the border).\n  for (int j = 0; j < 2; j++) {\n    vec2 c = cell + vec2(0.0, float(j));\n    float seed = c.x * 131.0 + c.y * 7.0 + 1.0;\n    // Only as many cells carry a drop as the glass is wet.\n    if (hash(seed, 0.0) > uWet) continue;\n    bool moving = hash(seed, 3.0) < 0.34;\n    float speed = 0.02 + hash(seed, 4.0) * 0.05;\n    float y = moving ? fract(hash(seed, 2.0) + uTime * speed) : hash(seed, 2.0);\n    vec2 centre = c + vec2(0.2 + hash(seed, 1.0) * 0.6, 1.0 - y);\n    float r = 0.08 + hash(seed, 5.0) * 0.16;\n    float d = distance(p, centre) / r;\n    // A thin bright rim, a darker heart, a point of light up and to the left.\n    float rim = smoothstep(1.0, 0.86, d) * smoothstep(0.62, 0.86, d);\n    float heart = smoothstep(0.75, 0.0, d) * 0.35;\n    float spec = smoothstep(0.32, 0.0, distance(p, centre + vec2(-0.3, 0.3) * r) / r);\n    a += rim * 0.55 + heart * 0.6;\n    light += rim * 0.75 + spec * 0.9;\n    // The trickle's trail: a faint wet streak above a moving drop.\n    if (moving) { float trail = smoothstep(r * 0.5, 0.0, abs(p.x - centre.x)) * step(centre.y, p.y) * smoothstep(1.0, 0.0, (p.y - centre.y) / (r * 6.0)); a += trail * 0.12; }\n  }\n  a = min(a, 0.85) * step(0.001, uWet);\n  gl_FragColor = vec4(vec3(0.02, 0.03, 0.05) * a + vec3(0.9, 0.95, 1.0) * light * 0.55 * step(0.001, uWet), a);\n}", m = class {
	id = "three:lens-drops";
	type = "custom";
	renderingMode = "2d";
	map;
	renderer;
	scene = new r();
	camera = new o(-1, 1, 1, -1, 0, 1);
	uniforms = {
		uTime: { value: 0 },
		uWet: { value: 0 },
		uCell: { value: 90 },
		uSize: { value: new s() }
	};
	still = t();
	quad;
	constructor(e, t) {
		let n = new a(new c(2, 2), new i({
			vertexShader: f,
			fragmentShader: p,
			uniforms: this.uniforms,
			transparent: !0,
			depthTest: !1,
			depthWrite: !1
		}));
		n.frustumCulled = !1, this.quad = n, this.scene.add(n), this.set(e, t);
	}
	set(e, t) {
		this.uniforms.uWet.value = e, this.uniforms.uCell.value = 90 * t, this.map?.triggerRepaint();
	}
	get wet() {
		return this.uniforms.uWet.value;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = l(e, t);
	}
	onRemove() {
		this.quad.geometry.dispose(), this.quad.material.dispose(), u(this.renderer), this.renderer = void 0;
	}
	render(e, t) {
		let r = this.map, i = this.renderer;
		if (!r || !i || this.uniforms.uWet.value <= 0) return;
		let a = r.getCanvas();
		this.uniforms.uSize.value.set(a.width, a.height), this.uniforms.uTime.value = this.still ? 0 : n(), i.resetState(), i.setViewport(0, 0, a.width, a.height), i.render(this.scene, this.camera), this.still || d(r);
	}
}, h = "three:lens-drops", g = /* @__PURE__ */ new WeakMap();
function _(t, n, r) {
	let i = e(n, r), a = g.get(t);
	if (i <= 0) {
		a && t.getLayer(h) && t.removeLayer(h), g.delete(t);
		return;
	}
	if (a) {
		a.set(i, n.size), t.getLayer(h) || t.addLayer(a);
		return;
	}
	let o = new m(i, n.size);
	t.addLayer(o), g.set(t, o);
}
export { _ as setLensDrops };
