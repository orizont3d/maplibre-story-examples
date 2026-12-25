import { t as e } from "./motion-jNm3kfKg.js";
import { t } from "./anim-clock-CYCznRoQ.js";
import { B as n, D as r, Dn as i, Hn as a, On as o, Ut as s, b as c, dt as l, f as u, fn as d, hn as f, j as p, nr as m, rt as h, tr as g, x as _, xt as v, y, zt as b } from "./three.module-DNVJTf8V.js";
import { r as x, t as S } from "./layer-camera-Bt6SLn8n.js";
import { t as C } from "./frame-cap-iHRzfy7X.js";
import { r as w, t as T } from "./supertrees-tvBDK01u.js";
import { n as E } from "./BufferGeometryUtils-CAH3mnWo.js";
import { t as D } from "./gpu-timer-4IA-aSEY.js";
import { n as O, t as k } from "./shared-renderer-DnoR1BII.js";
var A = 12;
function j(e, t) {
	let n = e.index ? e.toNonIndexed() : e, i = new r(t), a = n.getAttribute("position").count, o = new Float32Array(a * 3);
	for (let e = 0; e < a; e++) o[e * 3] = i.r, o[e * 3 + 1] = i.g, o[e * 3 + 2] = i.b;
	return n.setAttribute("color", new y(o, 3)), n.deleteAttribute("uv"), n;
}
var M = (e) => e.rotateX(Math.PI / 2);
function N(e, t, n, r) {
	let i = new m().subVectors(t, e), a = i.length(), o = new p(n, n, a, 4, 1, !0);
	return o.applyQuaternion(new f().setFromUnitVectors(new m(0, 1, 0), i.normalize())), j(o.translate((e.x + t.x) / 2, (e.y + t.y) / 2, (e.z + t.z) / 2), r);
}
var P = .68 * 40, F = .36 * 40;
function I() {
	let e = [];
	for (let t = 0; t < 24; t++) {
		let n = t / 24 * Math.PI * 2;
		e.push(new m(Math.cos(n) * F, Math.sin(n) * F, 40.3));
	}
	let t = 8.91;
	for (let n = 0; n < A; n++) {
		let r = (n + .5) / A * Math.PI * 2;
		e.push(new m(Math.cos(r) * t, Math.sin(r) * t, 34.24));
	}
	return e;
}
function L(e) {
	let t = [
		[5, 0],
		[4.2, 2],
		[2.8, 12],
		[2.4, 20],
		[3.2, P]
	].map(([e, t]) => new g(e, t)), n = [j(M(new v(t, 10)), e.planting)];
	for (let r = 0; r < 6; r++) {
		let i = r / 6 * Math.PI * 2, a = Math.cos(i), o = Math.sin(i);
		for (let r = 0; r < t.length - 1; r++) {
			let i = t[r], s = t[r + 1];
			n.push(N(new m(a * (i.x + .15), o * (i.x + .15), i.y), new m(a * (s.x + .15), o * (s.x + .15), s.y), .26, e.trunk));
		}
	}
	for (let t = 0; t < A; t++) {
		let r = t / A * Math.PI * 2, i = Math.cos(r), a = Math.sin(r);
		n.push(N(new m(i * 2.2, a * 2.2, P), new m(i * F, a * F, 40), .4, e.canopy));
	}
	n.push(j(M(new a(F, .55, 4, 24)).rotateX(-Math.PI / 2).translate(0, 0, 40), e.canopy)), n.push(j(M(new a(8.91, .35, 4, 24)).rotateX(-Math.PI / 2).translate(0, 0, 34.24), e.canopy));
	let r = M(new p(F * .97, 2.2, 12.799999999999997, 24, 1, !0)).translate(0, 0, 67.2 / 2);
	return n.push(j(r, e.planting)), E(n);
}
var R = "\nattribute float aPhase; attribute float aWhich;\nuniform float uTime; uniform float uTwinkle; uniform float uSize; uniform vec3 uA; uniform vec3 uB;\nvarying vec3 vC;\nvoid main() {\n  float k = 1.0 - uTwinkle * (0.5 + 0.5 * sin(uTime * 1.7 + aPhase));\n  vC = mix(uA, uB, aWhich) * k;\n  vec4 mv = modelViewMatrix * vec4(position, 1.0);\n  gl_Position = projectionMatrix * mv;\n  gl_PointSize = clamp(uSize * 900.0 / max(1.0, gl_Position.w), 2.0, 22.0);\n}", z = "\nvarying vec3 vC;\nvoid main() {\n  vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0;\n  float a = smoothstep(1.0, 0.0, r);\n  gl_FragColor = vec4(vC * a, a);\n}", B = class {
	id = "three:supertrees";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	gl;
	scene = new i();
	camera = new _();
	origin = new b();
	still = e();
	look;
	group = new h();
	trees;
	lights;
	solid = new s({ vertexColors: !0 });
	lightMat = new o({
		vertexShader: R,
		fragmentShader: z,
		transparent: !0,
		depthWrite: !1,
		blending: 2,
		uniforms: {
			uTime: { value: 0 },
			uTwinkle: { value: 0 },
			uSize: { value: 1.6 },
			uA: { value: new r() },
			uB: { value: new r() }
		}
	});
	constructor(e) {
		this.look = e;
		let t = new n("#ffffff", 1);
		t.position.set(-.4, -.5, 1), this.scene.add(t, new u("#d8d0ff", .85), this.group), this.build();
	}
	setLook(e) {
		let t = JSON.stringify(e) === JSON.stringify(this.look);
		this.look = e, t || this.build(), this.map?.triggerRepaint();
	}
	build() {
		let e = this.look;
		this.trees && (this.group.remove(this.trees), this.trees.geometry.dispose()), this.lights && (this.group.remove(this.lights), this.lights.geometry.dispose()), x(e.centre, this.origin);
		let t = w(e), n = I();
		this.trees = new l(L(e), this.solid, t.length);
		let r = new b(), i = new f(), a = new m(), o = new m(), s = new m(0, 0, 1), u = new Float32Array(t.length * n.length * 3), p = new Float32Array(t.length * n.length), h = new Float32Array(t.length * n.length);
		t.forEach((e, t) => {
			let c = e.h / 40;
			r.compose(o.set(e.x, e.y, 0), i.setFromAxisAngle(s, t * .7), a.set(c, c, c)), this.trees.setMatrixAt(t, r), n.forEach((e, i) => {
				let a = e.clone().applyMatrix4(r), o = t * n.length + i;
				u.set([
					a.x,
					a.y,
					a.z
				], o * 3), p[o] = T(t, i), h[o] = i % 2;
			});
		}), this.trees.frustumCulled = !1;
		let g = new c();
		g.setAttribute("position", new y(u, 3)), g.setAttribute("aPhase", new y(p, 1)), g.setAttribute("aWhich", new y(h, 1)), this.lights = new d(g, this.lightMat), this.lights.frustumCulled = !1, this.lights.renderOrder = 2, this.group.add(this.trees, this.lights), this.lightMat.uniforms.uA.value.set(e.lights[0]), this.lightMat.uniforms.uB.value.set(e.lights[1]), this.lightMat.uniforms.uTwinkle.value = e.twinkle;
	}
	stats() {
		let e = this.trees.geometry, t = (e.index ? e.index.count : e.getAttribute("position").count) / 3;
		return {
			draws: 2,
			triangles: t * this.trees.count,
			trianglesPerTree: t,
			lights: this.lights.geometry.getAttribute("position").count
		};
	}
	onAdd(e, t) {
		this.map = e, this.gl = t, this.renderer = O(e, t);
	}
	onRemove() {
		this.trees?.geometry.dispose(), this.lights?.geometry.dispose(), this.solid.dispose(), this.lightMat.dispose(), k(this.gl), this.renderer = void 0, this.gl = void 0;
	}
	render(e, n) {
		let r = this.map;
		if (!this.renderer || !r || !this.trees || n.defaultProjectionData.projectionTransition > .01) return;
		this.group.position.z = r.queryTerrainElevation?.(this.look.centre) ?? 0, this.group.updateMatrixWorld(!0), this.lightMat.uniforms.uTime.value = this.still ? 0 : t(), this.lightMat.uniforms.uTwinkle.value = this.still ? 0 : this.look.twinkle;
		let i = this.renderer;
		D(this.gl, this.id, () => S(i, this.scene, this.camera, n, this.origin)), !this.still && this.look.twinkle > 0 && C(r);
	}
};
export { B as SupertreesLayer };
