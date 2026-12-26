import { t as e } from "./globe-math-DRWM7NY1.js";
import { a as t, r as n } from "./car-lift-ea_0ExPc.js";
import { t as r } from "./motion-jNm3kfKg.js";
import { t as i } from "./anim-clock-CcNz7O9S.js";
import { D as a, Dn as o, On as s, T as c, Tn as l, Vt as u, hn as d, j as f, nr as p, rr as m, un as h, v as g, x as _, y as v, zt as y } from "./three.module-DNVJTf8V.js";
import { i as b, r as x, t as S } from "./layer-camera-C9k3Ox_L.js";
import { t as C } from "./frame-cap-CHsbSzOC.js";
import { n as w } from "./BufferGeometryUtils-CAH3mnWo.js";
import { bloomSources as T } from "./bloom-layer-BTHdg-kc.js";
import { t as E } from "./gpu-timer-Dr3LW5TU.js";
import { t as D } from "./flying-car-model-CFrT4M-a.js";
import { n as O, t as k } from "./shared-renderer-Dbk1LU8Q.js";
var A = {
	pad: "#8c949d",
	mark: "#e9eef3",
	collar: "#5d656e",
	wall: "#3a4048",
	floor: "#14181d",
	grass: "#5c9a4c",
	light: "#22D3EE"
}, j = {
	guide: [.9, 1.45],
	shaft: [.7, 1.2]
};
function M(e, t, n, r = 0, i = !1) {
	let o = e.index ? e.toNonIndexed() : e;
	o.deleteAttribute("uv");
	let s = o.getAttribute("position"), c = o.getAttribute("normal");
	if (i) {
		for (let e = 0; e < s.count; e += 3) for (let t of [s, c]) {
			let n = t.getX(e + 1), r = t.getY(e + 1), i = t.getZ(e + 1);
			t.setXYZ(e + 1, t.getX(e + 2), t.getY(e + 2), t.getZ(e + 2)), t.setXYZ(e + 2, n, r, i);
		}
		for (let e = 0; e < c.count; e++) c.setXYZ(e, -c.getX(e), -c.getY(e), -c.getZ(e));
	}
	let l = s.count, u = new a(t), d = new Float32Array(l * 3);
	for (let e = 0; e < l; e++) d[e * 3] = u.r, d[e * 3 + 1] = u.g, d[e * 3 + 2] = u.b;
	return o.setAttribute("color", new v(d, 3)), o.setAttribute("aPart", new v(new Float32Array(l).fill(n), 1)), o.setAttribute("aGlow", new v(new Float32Array(l).fill(r), 1)), o;
}
var N = (e) => e.rotateX(Math.PI / 2);
function P(e, t) {
	let n = e + .3, r = A, i = n + .6, a = [
		M(N(new f(n, n, t + 1, 40, 1, !0)).translate(0, 0, -(t + 1) / 2), r.wall, 0, 0, !0),
		...[
			.25,
			.55,
			.85
		].map((e) => M(N(new f(n - .02, n - .02, .18, 40, 1, !0)).translate(0, 0, -e * t), r.light, 0, 2, !0)),
		M(new c(n, 40).translate(0, 0, -t - 1), r.floor, 0),
		M(new l(n, n + .6, 48, 1).translate(0, 0, .06), r.collar, 0),
		M(N(new f(e, e, .4, 48)).translate(0, 0, -.2), r.pad, 1),
		M(new l(e * .62, e * .7, 48, 1).translate(0, 0, .01), r.mark, 1),
		M(new h(.35, e * .7).translate(-e * .22, 0, .012), r.mark, 1),
		M(new h(.35, e * .7).translate(e * .22, 0, .012), r.mark, 1),
		M(new h(e * .44, .3).translate(0, 0, .012), r.mark, 1),
		...Array.from({ length: 12 }, (t, n) => {
			let i = n / 12 * Math.PI * 2;
			return M(new g(.35, .35, .08).translate(Math.cos(i) * (e - .35), Math.sin(i) * (e - .35), .04), r.light, 1, 1);
		}),
		M(new g(i, 2 * i, .25).translate(-i / 2, 0, .13), r.grass, 2),
		M(new g(i, 2 * i, .25).translate(i / 2, 0, .13), r.grass, 3)
	];
	return w(a);
}
var F = "attribute float aPart; attribute float aGlow; uniform float uPad; uniform float uLid;\nvarying vec3 vC; varying vec3 vN; varying vec3 vW; varying float vGlow; varying float vPart; varying vec2 vLocal;\nvoid main() {\n  vec3 p = position;\n  if (aPart > 0.5 && aPart < 1.5) p.z += uPad;\n  else if (aPart > 1.5 && aPart < 2.5) p.x -= uLid;\n  else if (aPart > 2.5) p.x += uLid;\n  vec4 w = modelMatrix * vec4(p, 1.0);\n  vW = w.xyz; vC = color; vGlow = aGlow; vPart = aPart; vLocal = position.xy;\n  vN = normalize(mat3(modelMatrix) * normal);\n  gl_Position = projectionMatrix * viewMatrix * w;\n}", I = "uniform vec3 uCam; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uSky; uniform vec4 uHole; uniform float uLightsOnly;\nuniform float uGuide; uniform float uShaft; uniform vec3 uCyan; uniform float uOver; uniform float uHoverGlow;\nvarying vec3 vC; varying vec3 vN; varying vec3 vW; varying float vGlow; varying float vPart; varying vec2 vLocal;\nvoid main() {\n  // under the ground: only through the opening\n  if (vW.z < uHole.w - 0.02) {\n    float k = (uCam.z - uHole.w) / max(uCam.z - vW.z, 1e-4);\n    if (length(uCam.xy + (vW.xy - uCam.xy) * k - uHole.xy) > uHole.z) discard;\n  }\n  float g1 = step(0.5, vGlow) * step(vGlow, 1.5), g2 = step(1.5, vGlow);\n  vec3 emis = vC * (g1 * uGuide + g2 * uShaft);\n  float lm = g1 + g2;\n  if (uLightsOnly > 0.5) {\n    gl_FragColor = vec4(emis * lm, 1.0);\n    #include <colorspace_fragment>\n    return;\n  }\n  vec3 N = normalize(vN);\n  // the shaft's walls in their own shade: less sky the deeper they are\n  float deep = clamp(-(vW.z - uHole.w) / 10.0, 0.0, 1.0);\n  vec3 col = vC * (uSunCol * max(dot(N, uSun), 0.0) * (1.0 - deep) + uSky * mix(0.6, 0.15, deep));\n  // the car's hover light on the pad's top, stronger the lower it is\n  if (vPart > 0.5 && vPart < 1.5 && N.z > 0.5) col += uCyan * uHoverGlow * exp(-dot(vLocal, vLocal) / 9.0) / (1.0 + uOver * uOver / 36.0);\n  col = mix(col, emis, lm);\n  gl_FragColor = vec4(col, 1.0);\n  #include <colorspace_fragment>\n}", L = class {
	id = "three:car-lift";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	gl;
	scene = new o();
	camera = new _();
	origin = new y();
	still = r();
	look;
	structure;
	mat;
	car;
	mtx = new y();
	q = new d();
	zAxis = new p(0, 0, 1);
	bloomSource;
	moment;
	lastMoment = "";
	constructor(e, t = () => null) {
		this.look = e, this.moment = t;
		let n = (e) => new a(e);
		this.mat = new s({
			vertexShader: F,
			fragmentShader: I,
			vertexColors: !0,
			uniforms: {
				uPad: { value: .3 },
				uLid: { value: 0 },
				uCam: { value: new p(0, -60, 40) },
				uSun: { value: new p(.3, -.4, .86).normalize() },
				uSunCol: { value: n("#fff6e8").multiplyScalar(.9) },
				uSky: { value: n("#8ea3c6") },
				uHole: { value: new m(0, 0, e.pad + .3, 0) },
				uLightsOnly: { value: 0 },
				uGuide: { value: j.guide[0] },
				uShaft: { value: j.shaft[0] },
				uCyan: { value: n(A.light) },
				uOver: { value: 99 },
				uHoverGlow: { value: .25 }
			}
		}), this.structure = new u(P(e.pad, e.depth), this.mat), this.structure.frustumCulled = !1, this.structure.layers.enable(1), this.structure.onBeforeRender = (e, t, n) => {
			this.mat.uniforms.uLightsOnly.value = +!n.layers.isEnabled(0);
		}, this.car = D(1), this.car.ground.geometry.dispose(), this.car.ground.material.dispose(), this.scene.add(this.structure, this.car.body), this.setLook(e);
	}
	setLook(e) {
		let t = e.pad !== this.look.pad || e.depth !== this.look.depth;
		this.look = e, x(e.at, this.origin), t && (this.structure.geometry.dispose(), this.structure.geometry = P(e.pad, e.depth)), this.map?.triggerRepaint();
	}
	stats() {
		let e = (e) => (e.index ? e.index.count : e.getAttribute("position").count) / 3;
		return {
			draws: 2,
			triangles: e(this.structure.geometry) + e(this.car.body.geometry)
		};
	}
	onAdd(e, t) {
		this.map = e, this.gl = t, this.renderer = O(e, t), this.bloomSource = {
			scene: this.scene,
			origin: this.origin
		}, T.add(this.bloomSource);
	}
	onRemove() {
		this.bloomSource && T.delete(this.bloomSource), this.structure.geometry.dispose(), this.mat.dispose(), this.car.dispose(), k(this.gl), this.renderer = void 0, this.gl = void 0;
	}
	frame() {
		let e = n();
		if (e) return e;
		let r = this.look.seconds ?? 6;
		return t(i() % (r + 2), {
			...this.look,
			seconds: r
		}, this.still);
	}
	place(e) {
		let t = this.map, n = this.look;
		if (!t) return;
		let r = t.queryTerrainElevation?.(n.at) ?? 0;
		this.structure.position.set(0, 0, r), this.structure.rotation.set(0, 0, n.angle ?? 0), this.structure.updateMatrixWorld(!0);
		let i = n.pad + .3;
		this.mat.uniforms.uPad.value = e.pad, this.mat.uniforms.uLid.value = (1 - e.lid) * (i + .6), this.mat.uniforms.uOver.value = e.over, this.mat.uniforms.uHole.value.set(0, 0, i, r);
		let a = n.scale;
		this.q.setFromAxisAngle(this.zAxis, e.car.yaw), this.car.body.setMatrixAt(0, this.mtx.compose(new p(e.car.x, e.car.y, r + e.car.z), this.q, new p(a, a, a))), this.car.body.count = +!!e.car.shown, this.car.body.instanceMatrix.needsUpdate = !0, this.car.setHole({
			x: 0,
			y: 0,
			r: i,
			z: r
		});
		let o = this.moment();
		if (o && o.key !== this.lastMoment) {
			this.lastMoment = o.key, this.car.setMoment(o);
			let e = (e) => e[0] + (e[1] - e[0]) * o.lit;
			this.mat.uniforms.uSun.value.set(o.sun[0], o.sun[1], Math.max(o.sun[2], .05)).normalize(), this.mat.uniforms.uSunCol.value.set(o.sunColor).multiplyScalar(o.sunK), this.mat.uniforms.uSky.value.set(o.horizon), this.mat.uniforms.uGuide.value = e(j.guide), this.mat.uniforms.uShaft.value = e(j.shaft), this.mat.uniforms.uHoverGlow.value = .12 + .3 * o.lit;
		}
	}
	render(t, r) {
		let i = this.map;
		if (!this.renderer || !i || r.defaultProjectionData.projectionTransition > .01) return;
		this.place(this.frame()), b(this.camera, r, this.origin);
		let a = e(this.camera.projectionMatrixInverse.elements);
		this.mat.uniforms.uCam.value.set(...a), this.car.setCamera(...a);
		let o = this.renderer;
		E(this.gl, this.id, () => S(o, this.scene, this.camera, r, this.origin)), !this.still && !n() && C(i);
	}
};
export { L as CarLiftLayer };
