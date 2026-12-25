import { i as e, n as t, r as n } from "./arcs-BRMSq2vz.js";
import { t as r } from "./motion-jNm3kfKg.js";
import { t as i } from "./anim-clock-CYCznRoQ.js";
import { D as a, Dn as o, On as s, Vt as c, b as l, tr as u, x as d, y as f, zt as p } from "./three.module-DNVJTf8V.js";
import { r as m, t as h } from "./layer-camera-Bt6SLn8n.js";
import { n as g, r as _ } from "./renderers-B4sAkyYO.js";
var v = "\nattribute vec3 aOther;\nattribute float aSide;\nattribute float aT;        // 0..1 along the arc\nattribute float aWidth;    // px\nattribute float aDur;      // seconds per crossing\nattribute float aPhase;\nuniform vec2 uResolution;\nuniform float uTime;\nvarying float vT;\nvarying float vHead;\nvarying float vSide;\nvoid main() {\n  vec4 p0 = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n  vec4 p1 = projectionMatrix * modelViewMatrix * vec4(aOther, 1.0);\n  vec2 dir = (p1.xy / p1.w - p0.xy / p0.w) * uResolution;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 n = vec2(-dir.y, dir.x);\n  p0.xy += n * aSide * (aWidth / uResolution) * p0.w;\n  vT = aT; vSide = aSide;\n  vHead = fract(uTime / aDur + aPhase);\n  gl_Position = p0;\n}", y = "\nuniform float uTail;\nuniform float uBase;\nuniform vec3 uColor;\nuniform vec3 uHead;\nvarying float vT;\nvarying float vHead;\nvarying float vSide;\nvoid main() {\n  float behind = vHead - vT;                     // >0 behind the head\n  float tail = behind >= 0.0 && behind <= uTail ? pow(1.0 - behind / uTail, 2.0) : 0.0;\n  float edge = 1.0 - smoothstep(0.5, 1.0, abs(vSide));\n  float a = clamp(uBase + tail, 0.0, 1.0) * edge;\n  if (a < 0.01) discard;\n  vec3 c = mix(uColor, uHead, tail);\n  gl_FragColor = vec4(c * a, a);\n}", b = class {
	id = "three:arcs";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new o();
	camera = new d();
	mesh;
	origin = new p();
	centre;
	routes = [];
	look;
	uniforms = {
		uResolution: { value: new u(1920, 1080) },
		uTime: { value: 0 },
		uTail: { value: .18 },
		uBase: { value: .35 },
		uColor: { value: new a() },
		uHead: { value: new a() }
	};
	material = new s({
		vertexShader: v,
		fragmentShader: y,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		side: 2
	});
	colors;
	still = r();
	constructor(e, t, n) {
		this.centre = e, this.look = t, this.colors = n, this.apply();
	}
	setRoutes(e) {
		this.routes = e, this.build();
	}
	setLook(e, t) {
		let n = e.height !== this.look.height || e.width !== this.look.width || e.period !== this.look.period;
		this.look = e, this.colors = t, this.apply(), n && this.build(), this.map?.triggerRepaint();
	}
	apply() {
		this.uniforms.uTail.value = this.look.tail, this.uniforms.uBase.value = this.look.base, this.uniforms.uColor.value.set(this.look.color || this.colors.arc), this.uniforms.uHead.value.set(this.look.headColor || this.colors.head);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = g(e, t), this.build();
	}
	onRemove() {
		this.mesh?.geometry.dispose(), this.material.dispose(), _(this.renderer), this.renderer = void 0;
	}
	build() {
		let r = m(this.centre, this.origin), i = Math.max(1, ...this.routes.map((e) => e.passengers ?? 0)), a = [], o = [], s = [], u = [], d = [], p = [], h = [];
		for (let c of this.routes) {
			let l = c.coords.length;
			if (l < 2) continue;
			let f = c.coords.map(([e, n], i) => {
				let [a, o] = r(e, n);
				return {
					x: a,
					y: o,
					z: t(i / (l - 1), c.km, this.look.height),
					t: i / (l - 1)
				};
			}), m = n(c.passengers, i, this.look.width), g = Math.max(.5, this.look.period * Math.max(.2, c.km / 1e3)), _ = e(c.id);
			for (let e = 0; e < l - 1; e++) {
				let t = f[e], n = f[e + 1], r = [
					[
						t,
						n,
						-1
					],
					[
						t,
						n,
						1
					],
					[
						n,
						t,
						1
					],
					[
						t,
						n,
						-1
					],
					[
						n,
						t,
						1
					],
					[
						n,
						t,
						-1
					]
				];
				for (let [e, n, i] of r) a.push(e.x, e.y, e.z), o.push(n.x, n.y, n.z), s.push(e === t ? i : -i), u.push(e.t), d.push(m), p.push(g), h.push(_);
			}
		}
		let g = new l();
		g.setAttribute("position", new f(new Float32Array(a), 3)), g.setAttribute("aOther", new f(new Float32Array(o), 3)), g.setAttribute("aSide", new f(new Float32Array(s), 1)), g.setAttribute("aT", new f(new Float32Array(u), 1)), g.setAttribute("aWidth", new f(new Float32Array(d), 1)), g.setAttribute("aDur", new f(new Float32Array(p), 1)), g.setAttribute("aPhase", new f(new Float32Array(h), 1)), this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = g) : (this.mesh = new c(g, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh)), this.map?.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.mesh && this.routes.length && (t.defaultProjectionData.projectionTransition > .01 || (this.uniforms.uResolution.value.set(this.renderer.domElement.width, this.renderer.domElement.height), this.uniforms.uTime.value = this.still ? 0 : i(), h(this.renderer, this.scene, this.camera, t, this.origin), this.still || this.map?.triggerRepaint()));
	}
};
export { b as ArcsLayer };
