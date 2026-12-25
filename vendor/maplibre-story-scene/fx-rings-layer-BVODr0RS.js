import { a as e } from "./park-grow-ylLz9SUk.js";
import { t } from "./motion-jNm3kfKg.js";
import { t as n } from "./anim-clock-CYCznRoQ.js";
import { Dn as r, H as i, On as a, Vt as o, Z as s, ct as c, lt as l, x as u, zt as d } from "./three.module-DNVJTf8V.js";
import { r as f, t as p } from "./layer-camera-Bt6SLn8n.js";
import { n as m, r as h } from "./renderers-B4sAkyYO.js";
import { t as g } from "./frame-cap-iHRzfy7X.js";
import { d as _ } from "./park-fx-common-CteX0g7K.js";
var v = 72, y = class {
	type = "custom";
	renderingMode = "3d";
	id;
	map;
	renderer;
	scene = new r();
	camera = new u();
	origin = new d();
	mesh;
	geo;
	out;
	toLocal;
	z = { value: 0 };
	still = t();
	fill;
	anchor;
	absolute;
	constructor(e, t, n, r, u = {}) {
		let d = u.additive ?? !0;
		this.id = e, this.anchor = t, this.fill = r, this.absolute = !!u.absolute;
		let f = new l(), p = [], m = [], h = [], g = [];
		for (let e = 0; e <= v; e++) for (let t of [0, 1]) p.push(0, 0, 0), m.push(e / v * Math.PI * 2), h.push(t);
		for (let e = 0; e < v; e++) {
			let t = e * 2;
			g.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
		}
		f.setAttribute("position", new s(p, 3)), f.setAttribute("ang", new s(m, 1)), f.setAttribute("side", new s(h, 1)), f.setIndex(g), this.out = {
			ring: new Float32Array(n * 4),
			col: new Float32Array(n * 4),
			z: new Float32Array(n)
		}, f.setAttribute("ring", new c(this.out.ring, 4).setUsage(i)), f.setAttribute("col", new c(this.out.col, 4).setUsage(i)), f.setAttribute("rz", new c(this.out.z, 1).setUsage(i)), f.instanceCount = 0, this.geo = f;
		let _ = new a({
			transparent: !0,
			depthWrite: !1,
			depthTest: !0,
			side: 2,
			blending: d ? 2 : 1,
			uniforms: { uZ: this.z },
			vertexShader: "\n        attribute float ang; attribute float side; attribute vec4 ring; attribute vec4 col; attribute float rz; uniform float uZ;\n        varying vec4 vC; varying float vS;\n        void main() {\n          float r = max(0.0, ring.z + (side - 0.5) * ring.w);\n          vec3 p = vec3(ring.xy + vec2(cos(ang), sin(ang)) * r, uZ + rz + 0.6);\n          vC = col; vS = side;\n          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n        }",
			fragmentShader: "\n        varying vec4 vC; varying float vS;\n        void main() { float e = 1.0 - abs(vS - 0.5) * 2.0; gl_FragColor = vec4(vC.rgb, vC.a * (0.35 + 0.65 * e)); }"
		});
		this.mesh = new o(f, _), this.mesh.frustumCulled = !1, this.scene.add(this.mesh);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = m(e, t), this.toLocal = f({
			lng: this.anchor[0],
			lat: this.anchor[1]
		}, this.origin);
	}
	onRemove() {
		this.geo.dispose(), this.mesh.material.dispose(), h(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	render(t, r) {
		if (!this.renderer || !this.toLocal || r.defaultProjectionData.projectionTransition > .01) return;
		let i = this.fill(this.still ? 0 : n(), _(e()), this.out, this.toLocal);
		i <= 0 || (this.still || g(this.map), this.geo.instanceCount = i, this.geo.getAttribute("ring").needsUpdate = !0, this.geo.getAttribute("col").needsUpdate = !0, this.geo.getAttribute("rz").needsUpdate = !0, this.z.value = this.absolute ? 0 : this.map?.queryTerrainElevation?.(this.anchor) ?? this.z.value, p(this.renderer, this.scene, this.camera, r, this.origin));
	}
};
export { y as FxRingsLayer };
