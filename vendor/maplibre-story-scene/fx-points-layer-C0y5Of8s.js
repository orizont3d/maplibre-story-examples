import { a as e } from "./park-grow-ylLz9SUk.js";
import { t } from "./motion-jNm3kfKg.js";
import { t as n } from "./anim-clock-CYCznRoQ.js";
import { Dn as r, H as i, On as a, b as o, fn as s, x as c, y as l, zt as u } from "./three.module-DNVJTf8V.js";
import { r as d, t as f } from "./layer-camera-Bt6SLn8n.js";
import { n as p, r as m } from "./renderers-B4sAkyYO.js";
import { t as h } from "./frame-cap-iHRzfy7X.js";
import { d as g } from "./park-fx-common-CteX0g7K.js";
var _ = {
	glow: 0,
	dot: 1,
	leaf: 2,
	bird: 3,
	drop: 4,
	glyph: 5
}, v = class {
	type = "custom";
	renderingMode = "3d";
	id;
	map;
	renderer;
	scene = new r();
	camera = new c();
	origin = new u();
	geo = new o();
	points;
	out;
	toLocal;
	vh = { value: 1e3 };
	ground = { value: 0 };
	still = t();
	fill;
	anchor;
	absolute;
	constructor(e, t, n, r, o, c = {}) {
		let u = !!c.additive;
		this.id = e, this.anchor = t, this.fill = o, this.absolute = !!c.absolute, this.out = {
			pos: new Float32Array(n * 3),
			size: new Float32Array(n),
			spin: new Float32Array(n),
			col: new Float32Array(n * 4)
		}, this.geo.setAttribute("position", new l(this.out.pos, 3).setUsage(i)), this.geo.setAttribute("size", new l(this.out.size, 1).setUsage(i)), this.geo.setAttribute("spin", new l(this.out.spin, 1).setUsage(i)), this.geo.setAttribute("col", new l(this.out.col, 4).setUsage(i)), this.geo.setDrawRange(0, 0);
		let d = new a({
			transparent: !0,
			depthWrite: !1,
			depthTest: !0,
			blending: u ? 2 : 1,
			uniforms: {
				uVh: this.vh,
				uGround: this.ground,
				uShape: { value: _[r] }
			},
			vertexShader: "\n        attribute float size; attribute float spin; attribute vec4 col; uniform float uVh; uniform float uGround;\n        varying vec4 vC; varying float vSpin;\n        vec2 ndc(vec3 p) { vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.0); return c.xy / c.w; }\n        void main() {\n          vec3 p = vec3(position.xy, uGround + position.z);\n          vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n          vec2 o = c.xy / c.w;\n          float l = max(max(length(ndc(p + vec3(size, 0.0, 0.0)) - o), length(ndc(p + vec3(0.0, size, 0.0)) - o)), length(ndc(p + vec3(0.0, 0.0, size)) - o));\n          gl_PointSize = clamp(l * 0.5 * uVh, 1.0, 64.0);\n          gl_Position = c; vC = col; vSpin = spin;\n        }",
			fragmentShader: "\n        uniform int uShape; varying vec4 vC; varying float vSpin;\n        void main() {\n          vec2 q = gl_PointCoord * 2.0 - 1.0;\n          float cs = cos(vSpin), sn = sin(vSpin);\n          vec2 r = vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y);\n          float a;\n          if (uShape == 0) { float d = length(q); a = pow(max(0.0, 1.0 - d), 2.2); }\n          else if (uShape == 1) { a = 1.0 - smoothstep(0.75, 1.0, length(q)); }\n          else if (uShape == 2) { a = 1.0 - smoothstep(0.85, 1.0, length(vec2(r.x * 0.55, r.y * 1.25))); }\n          else if (uShape == 3) { float y = r.y + 0.35 - abs(r.x) * 0.7; a = (1.0 - smoothstep(0.08, 0.2, abs(y))) * step(abs(r.x), 0.95); }\n          else if (uShape == 4) { a = 1.0 - smoothstep(0.8, 1.0, length(vec2(r.x * 1.6, r.y * 0.8))); }\n          // A technical glyph: a ring when spin < 3, a cross otherwise (spin - 3 turns it).\n          else if (vSpin < 3.0) { float d = length(q); a = 1.0 - smoothstep(0.06, 0.14, abs(d - 0.7)); }\n          else { float cc = cos(vSpin - 3.0), ss = sin(vSpin - 3.0); vec2 w = vec2(cc * q.x - ss * q.y, ss * q.x + cc * q.y); a = (1.0 - smoothstep(0.06, 0.14, min(abs(w.x), abs(w.y)))) * step(max(abs(w.x), abs(w.y)), 0.8); }\n          if (a < 0.02) discard;\n          gl_FragColor = vec4(vC.rgb, vC.a * a);\n        }"
		});
		this.points = new s(this.geo, d), this.points.frustumCulled = !1, this.scene.add(this.points);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = p(e, t), this.toLocal = d({
			lng: this.anchor[0],
			lat: this.anchor[1]
		}, this.origin);
	}
	onRemove() {
		this.geo.dispose(), this.points.material.dispose(), m(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	render(t, r) {
		if (!this.renderer || !this.toLocal || r.defaultProjectionData.projectionTransition > .01) return;
		let i = this.fill(this.still ? 0 : n(), g(e()), this.out, this.toLocal);
		if (!(i <= 0)) {
			this.still || h(this.map), this.geo.setDrawRange(0, i);
			for (let e of [
				"position",
				"size",
				"spin",
				"col"
			]) this.geo.getAttribute(e).needsUpdate = !0;
			this.vh.value = t.drawingBufferHeight, this.ground.value = this.absolute ? 0 : this.map?.queryTerrainElevation?.(this.anchor) ?? 0, f(this.renderer, this.scene, this.camera, r, this.origin);
		}
	}
};
export { v as FxPointsLayer };
