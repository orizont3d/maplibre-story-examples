import { a as e, c as t, i as n, n as r, o as i, s as a } from "./balloons-DI2TqY6W.js";
import { t as o } from "./motion-jNm3kfKg.js";
import { t as s } from "./anim-clock-CcNz7O9S.js";
import { D as c, Dn as l, On as u, ct as d, dt as f, tr as p, v as m, x as h, xt as g, y as _, zt as v } from "./three.module-DNVJTf8V.js";
import { r as y, t as b } from "./layer-camera-C9k3Ox_L.js";
import { n as x, r as S } from "./renderers-BXDaajMb.js";
import { n as C } from "./BufferGeometryUtils-CAH3mnWo.js";
var w = "\nattribute float aPart;     // 0 the envelope, 1 the basket\nattribute vec3 aColA;\nattribute vec3 aColB;\nattribute float aAlpha;\nvarying vec3 vColA;\nvarying vec3 vColB;\nvarying float vLight;\nvarying float vAlpha;\nvarying vec2 vAround;\nvarying float vPart;\nvoid main() {\n  vec3 n = normalize(mat3(instanceMatrix) * normal);\n  // One soft light from high in the south-west, the same for every balloon (decoration: it does not follow the sun).\n  vLight = 0.62 + 0.38 * max(dot(n, normalize(vec3(-0.5, -0.6, 0.65))), 0.0);\n  vAround = position.xy;   // the angle round the axis is taken per fragment (no seam where it wraps)\n  vPart = aPart; vAlpha = aAlpha; vColA = aColA; vColB = aColB;\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);\n}", T = "\nuniform float uStripes;\nuniform vec3 uBasket;\nvarying vec3 vColA;\nvarying vec3 vColB;\nvarying float vLight;\nvarying float vAlpha;\nvarying vec2 vAround;\nvarying float vPart;\nvoid main() {\n  float gore = floor((atan(vAround.y, vAround.x) / 6.2831853 + 0.5) * uStripes);\n  vec3 c = vPart > 0.5 ? uBasket : (mod(gore, 2.0) < 0.5 ? vColA : vColB);\n  gl_FragColor = vec4(c * vLight * vAlpha, vAlpha);   // premultiplied\n}";
function E() {
	let e = new g(n(24).map(([e, t]) => new p(e, t)), 24).rotateX(Math.PI / 2).toNonIndexed(), t = new m(.11, .11, .09).translate(0, 0, -.16).toNonIndexed(), r = (e, t) => e.setAttribute("aPart", new _(new Float32Array(e.getAttribute("position").count).fill(t), 1));
	return r(e, 0), r(t, 1), C([e, t]);
}
var D = class {
	id = "three:balloons";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new l();
	camera = new h();
	origin = new v();
	toLocal;
	mesh;
	capacity = 0;
	list = [];
	launched = 0;
	released = "";
	uniforms = {
		uStripes: { value: 8 },
		uBasket: { value: new c("#6b4a2b") }
	};
	material = new u({
		vertexShader: w,
		fragmentShader: T,
		uniforms: this.uniforms,
		transparent: !0,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		side: 2
	});
	reducedMotion = o();
	look;
	constructor(e) {
		this.look = e;
	}
	get count() {
		return e(this.list, s(), this.look, this.reducedMotion).length;
	}
	setLook(e) {
		this.look = e, this.uniforms.uStripes.value = Math.max(2, Math.round(e.stripes)), this.mesh && this.capacity < e.max && this.makeMesh(), this.release(), this.map?.triggerRepaint();
	}
	release() {
		let e = this.look.release > 0 ? `${this.look.release}:${this.look.releaseRadius}` : "";
		if (e === this.released || !this.map || !this.toLocal) {
			e || (this.released = "");
			return;
		}
		this.released = e;
		let t = this.map.getCenter(), [n, r] = this.toLocal(t.lng, t.lat), i = this.map.getTerrain() ? this.map.queryTerrainElevation(t) ?? 0 : 0;
		for (let e of a(this.look.release, this.look.releaseRadius, s(), this.reducedMotion)) this.list.push({
			x: n + e.x,
			y: r + e.y,
			z0: i,
			t0: e.t0,
			seed: e.seed
		});
	}
	launch(e) {
		if (!this.map || !this.toLocal) return;
		let n = Array.isArray(e) ? {
			lng: e[0],
			lat: e[1]
		} : e, [r, a] = this.toLocal(n.lng, n.lat), o = this.map.getTerrain() ? this.map.queryTerrainElevation(e) ?? 0 : 0;
		this.list.push({
			x: r,
			y: a,
			z0: o,
			t0: s(),
			seed: t(++this.launched + 100)
		}), this.list = i(this.list, s(), this.look, this.reducedMotion), this.map.triggerRepaint();
	}
	makeMesh() {
		this.mesh && (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), this.mesh.dispose()), this.capacity = Math.max(1, Math.floor(this.look.max));
		let e = E();
		e.setAttribute("aColA", new d(new Float32Array(this.capacity * 3), 3)), e.setAttribute("aColB", new d(new Float32Array(this.capacity * 3), 3)), e.setAttribute("aAlpha", new d(new Float32Array(this.capacity), 1)), this.mesh = new f(e, this.material, this.capacity), this.mesh.count = 0, this.mesh.frustumCulled = !1, this.scene.add(this.mesh);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = x(e, t), this.toLocal = y(e.getCenter(), this.origin), this.uniforms.uStripes.value = Math.max(2, Math.round(this.look.stripes)), this.makeMesh(), this.release();
	}
	onRemove() {
		this.mesh && (this.mesh.geometry.dispose(), this.mesh.dispose()), this.material.dispose(), S(this.renderer), this.renderer = void 0, this.list = [], this.released = "";
	}
	render(t, n) {
		if (!this.renderer || !this.mesh || n.defaultProjectionData.projectionTransition > .01) return;
		let i = s(), a = e(this.list, i, this.look, this.reducedMotion).slice(-this.capacity);
		if (this.mesh.count = a.length, !a.length) {
			this.list.some((e) => e.t0 > i) && this.map?.triggerRepaint();
			return;
		}
		let o = new v(), l = this.mesh.geometry.getAttribute("aColA"), u = this.mesh.geometry.getAttribute("aColB"), d = this.mesh.geometry.getAttribute("aAlpha"), f = new c();
		a.forEach(({ b: e, s: t }, n) => {
			let i = this.look.size * t.scale;
			this.mesh.setMatrixAt(n, o.makeScale(i, i, i).setPosition(t.x, t.y, t.z));
			let [a, s] = r(e.seed, this.look);
			f.set(a), l.setXYZ(n, f.r, f.g, f.b), f.set(s), u.setXYZ(n, f.r, f.g, f.b), d.setX(n, t.alpha);
		}), this.mesh.instanceMatrix.needsUpdate = !0, l.needsUpdate = !0, u.needsUpdate = !0, d.needsUpdate = !0, b(this.renderer, this.scene, this.camera, n, this.origin), this.map?.triggerRepaint();
	}
};
export { D as BalloonsLayer };
