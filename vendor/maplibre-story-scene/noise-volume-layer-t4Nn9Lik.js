import { a as e, c as t, i as n, l as r, o as i } from "./noise-volume-C3cuZMv5.js";
import { D as a, Dn as o, Et as s, On as c, Ot as l, Vt as u, Z as d, b as f, ct as p, lt as m, v as h, x as g, zt as _ } from "./three.module-DNVJTf8V.js";
import { r as v, t as y } from "./layer-camera-Bt6SLn8n.js";
import { n as b, r as x } from "./renderers-B4sAkyYO.js";
import { onVolumeRange as S, volumeRange as C } from "./noise-volume-data-4W5K54zb.js";
var w = "\nattribute vec2 iXY; attribute float iRoof; attribute float iRoad; attribute float iOther;\nuniform float uBase; uniform float uPerDb; uniform float uShift; uniform float uCell; uniform float uMin; uniform float uMax;\nvarying float vDb; varying float vZ; varying float vKeep;\nvoid main() {\n  float db = 10.0 * log(pow(10.0, (iRoad + uShift) / 10.0) + pow(10.0, iOther / 10.0)) / log(10.0);\n  float h = max(0.0, db - uBase) * uPerDb;\n  vKeep = (db >= uMin && db <= uMax && h > 0.0) ? 1.0 : 0.0;\n  vec3 p = vec3(iXY + position.xy * uCell * 0.94, iRoof + position.z * h);\n  vDb = db; vZ = position.z * h;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", T = "\nuniform float uOpacity; uniform float uBase; uniform float uSlice;\nuniform float uStopDb[6]; uniform vec3 uStopRgb[6];\nvarying float vDb; varying float vZ; varying float vKeep;\nvoid main() {\n  if (vKeep < 0.5) discard;\n  vec3 c = uStopRgb[0];\n  for (int i = 1; i < 6; i++) c = mix(c, uStopRgb[i], clamp((vDb - uStopDb[i - 1]) / (uStopDb[i] - uStopDb[i - 1]), 0.0, 1.0));\n  // Horizontal slices every uSlice metres: a thin gap between voxels.\n  float s = fract(vZ / uSlice);\n  float gap = smoothstep(0.0, 0.08, s) * (1.0 - smoothstep(0.92, 1.0, s));\n  float dense = clamp((vDb - uBase) / 24.0, 0.12, 1.0);\n  gl_FragColor = vec4(c, uOpacity * dense * (0.35 + 0.65 * gap));\n}", E = class {
	id = "three:noise-volume";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new o();
	camera = new g();
	origin = new _();
	mesh;
	ruler;
	off;
	uniforms = {
		uBase: { value: 48 },
		uPerDb: { value: 3 },
		uShift: { value: 0 },
		uCell: { value: 25 },
		uMin: { value: 50 },
		uMax: { value: 95 },
		uOpacity: { value: .32 },
		uSlice: { value: 8 },
		uStopDb: { value: n.map(([e]) => e) },
		uStopRgb: { value: n.map(([, e]) => new a(e)) }
	};
	mat = new c({
		vertexShader: w,
		fragmentShader: T,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1
	});
	rulerMat = new s({
		color: "#ffffff",
		transparent: !0,
		opacity: .4,
		depthWrite: !1
	});
	grid;
	centre;
	hourOf;
	look;
	constructor(e, t, n, r, i) {
		this.grid = e, this.centre = t, this.hourOf = i, this.look = n, this.setLook(n, r);
	}
	setLook(e, t) {
		let n = this.look.base !== e.base || this.look.metresPerDb !== e.metresPerDb;
		this.look = e, this.uniforms.uBase.value = e.base, this.uniforms.uPerDb.value = e.metresPerDb, this.uniforms.uOpacity.value = e.opacity, this.uniforms.uSlice.value = e.slice, this.mat.blending = t ? 2 : 1, this.mat.needsUpdate = !0, n && this.map && this.buildRuler(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = b(e, t), this.build();
		let n = (t) => {
			this.uniforms.uMin.value = t[0], this.uniforms.uMax.value = t[1], e.triggerRepaint();
		};
		n(C()), this.off = S(n);
	}
	onRemove() {
		this.off?.(), this.mesh?.geometry.dispose(), this.ruler?.geometry.dispose(), this.mat.dispose(), this.rulerMat.dispose(), x(this.renderer), this.renderer = void 0;
	}
	build() {
		let t = this.grid, n = v({
			lng: this.centre[0],
			lat: this.centre[1]
		}, this.origin), r = new Float32Array(t.count * 2);
		for (let i = 0; i < t.count; i++) {
			let [a, o] = n(...e(t, i));
			r[2 * i] = a, r[2 * i + 1] = o;
		}
		let i = new h(1, 1, 1);
		i.translate(0, 0, .5);
		let a = new m();
		a.index = i.index, a.setAttribute("position", i.getAttribute("position")), a.instanceCount = t.count, a.setAttribute("iXY", new p(r, 2)), a.setAttribute("iRoof", new p(new Float32Array(t.count), 1)), a.setAttribute("iRoad", new p(t.road, 1)), a.setAttribute("iOther", new p(t.other, 1)), this.uniforms.uCell.value = t.cell, this.mesh = new u(a, this.mat), this.mesh.frustumCulled = !1, this.scene.add(this.mesh), this.buildRuler();
	}
	buildRuler() {
		let n = this.grid, r = v({
			lng: this.centre[0],
			lat: this.centre[1]
		}, this.origin), a = -1, o = -Infinity;
		for (let t = 0; t < n.count; t++) {
			let [s, c] = r(...e(n, t));
			if (Math.hypot(s, c) > 1e3) continue;
			let l = i(n.road[t], n.other[t], 0);
			l > o && (o = l, a = t);
		}
		if (this.ruler &&= (this.scene.remove(this.ruler), this.ruler.geometry.dispose(), void 0), a < 0) return;
		let [s, c] = r(...e(n, a)), u = [
			s,
			c,
			0,
			s,
			c,
			0 + t(90, this.look)
		];
		for (let e = Math.ceil(this.look.base / 10) * 10; e <= 90; e += 10) {
			let n = 0 + t(e, this.look);
			u.push(s - 12, c, n, s + 12, c, n);
		}
		let p = new f();
		p.setAttribute("position", new d(u, 3)), this.ruler = new l(p, this.rulerMat), this.ruler.frustumCulled = !1, this.scene.add(this.ruler);
	}
	render(e, t) {
		if (!this.renderer || !this.mesh || t.defaultProjectionData.projectionTransition > .01) return;
		let n = this.hourOf();
		this.uniforms.uShift.value = n === null ? 0 : r(n), y(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { E as NoiseVolumeLayer };
