import { a as e, i as t, n, r } from "./noise-waves-ums3iJoi.js";
import { t as i } from "./motion-jNm3kfKg.js";
import { t as a } from "./anim-clock-CcNz7O9S.js";
import { n as o, t as s } from "./tiles-CBZffu1U.js";
import { D as c, Dn as l, On as u, Vt as d, b as f, nr as p, rr as m, x as h, y as g, zt as _ } from "./three.module-DNVJTf8V.js";
import { i as v, r as y, t as b } from "./layer-camera-C9k3Ox_L.js";
import { n as x, r as S } from "./renderers-BXDaajMb.js";
var C = "\nattribute float aTop; attribute float aAlong; attribute vec2 aNormal; attribute float aDb; attribute float aTraffic;\nuniform float uBase; uniform float uPerDb; uniform float uShift;\nvarying float vTop; varying float vDb; varying vec3 vWorld; varying vec2 vNormal; varying float vH;\nvoid main() {\n  float db = aTraffic > 0.5 ? max(uBase, min(aDb, aDb + uShift)) : aDb;\n  float h = max(0.0, db - uBase) * uPerDb;\n  vec3 p = position; p.z += aTop * h;\n  vTop = aTop; vDb = db; vWorld = p; vNormal = aNormal; vH = h;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", w = "\nuniform vec3 uEye; uniform float uTime; uniform float uOpacity; uniform float uScan;\nuniform float uStopDb[6]; uniform vec3 uStopRgb[6];\nvarying float vTop; varying float vDb; varying vec3 vWorld; varying vec2 vNormal; varying float vH;\nvec3 ramp(float db) {\n  vec3 c = uStopRgb[0];\n  for (int i = 1; i < 6; i++) c = mix(c, uStopRgb[i], clamp((db - uStopDb[i - 1]) / (uStopDb[i] - uStopDb[i - 1]), 0.0, 1.0));\n  return c;\n}\nvoid main() {\n  if (vH <= 0.0) discard;\n  vec3 v = normalize(uEye - vWorld);\n  float fres = 1.0 - abs(dot(vec3(vNormal, 0.0), v));\n  float crest = smoothstep(0.9, 1.0, vTop);\n  // Thin lines every 3 m of height, rising with the clock.\n  float s = fract(vWorld.z / 3.0 - uTime * uScan);\n  float scan = smoothstep(0.88, 0.94, s) * (1.0 - smoothstep(0.94, 1.0, s));\n  float a = uOpacity * (0.14 + 0.45 * fres * fres + 0.75 * crest + 0.45 * scan) * (0.55 + 0.45 * vTop);\n  gl_FragColor = vec4(ramp(vDb) * (1.0 + 0.6 * crest), clamp(a, 0.0, 0.95));\n}", T = class {
	id = "three:noise-waves";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new l();
	camera = new h();
	origin = new _();
	mesh;
	reduced = i();
	eyeInv = new _();
	eye4 = new m();
	uniforms = {
		uBase: { value: 40 },
		uPerDb: { value: 2.5 },
		uShift: { value: 0 },
		uOpacity: { value: .55 },
		uScan: { value: .12 },
		uTime: { value: 0 },
		uEye: { value: new p() },
		uStopDb: { value: r.map(([e]) => e) },
		uStopRgb: { value: r.map(([, e]) => new c(e)) }
	};
	mat = new u({
		vertexShader: C,
		fragmentShader: w,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		side: 2
	});
	source;
	hourOf;
	look;
	constructor(e, t, n, r) {
		this.source = e, this.hourOf = r, this.look = t, this.setLook(t, n);
	}
	setLook(e, t) {
		this.look = e, this.uniforms.uBase.value = e.base, this.uniforms.uPerDb.value = e.metresPerDb, this.uniforms.uOpacity.value = e.opacity, this.uniforms.uScan.value = e.scanSpeed, this.mat.blending = t ? 2 : 1, this.mat.needsUpdate = !0, this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = x(e, t), e.on("idle", this.build), this.build();
	}
	onRemove() {
		this.map?.off("idle", this.build), this.mesh?.geometry.dispose(), this.mat.dispose(), S(this.renderer), this.renderer = void 0;
	}
	lastKey = "";
	build = () => {
		let e = this.map;
		if (!e || !e.getSource(this.source)) return;
		let r = e.getCenter(), i = `${r.lng.toFixed(4)},${r.lat.toFixed(4)},${e.getZoom().toFixed(2)}`;
		if (i === this.lastKey) return;
		this.lastKey = i;
		let a = y(r, this.origin), c = [];
		for (let t of s(e, this.source, "noise")) {
			let e = Number(t.properties?.db), r = String(t.properties?.cls ?? "");
			if (Number.isFinite(e)) for (let i of o(t.geometry)) c.push({
				coords: i.map(([e, t]) => a(e, t)),
				db: e,
				traffic: n.includes(r)
			});
		}
		let l = t(c), u = new f();
		u.setAttribute("position", new g(l.positions, 3)), u.setAttribute("aTop", new g(l.top, 1)), u.setAttribute("aAlong", new g(l.along, 1)), u.setAttribute("aNormal", new g(l.normals, 2)), u.setAttribute("aDb", new g(l.db, 1)), u.setAttribute("aTraffic", new g(l.traffic, 1)), this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = u) : (this.mesh = new d(u, this.mat), this.mesh.frustumCulled = !1, this.scene.add(this.mesh)), e.triggerRepaint();
	};
	render(t, n) {
		if (!this.renderer || !this.mesh || n.defaultProjectionData.projectionTransition > .01) return;
		let r = this.hourOf();
		this.uniforms.uShift.value = this.look.night && r !== null ? e(r) : 0, this.reduced || (this.uniforms.uTime.value = a()), v(this.camera, n, this.origin), this.eyeInv.copy(this.camera.projectionMatrix).invert(), this.eye4.set(0, 0, 1, 0).applyMatrix4(this.eyeInv), Math.abs(this.eye4.w) > 1e-12 && this.uniforms.uEye.value.set(this.eye4.x / this.eye4.w, this.eye4.y / this.eye4.w, this.eye4.z / this.eye4.w), b(this.renderer, this.scene, this.camera, n, this.origin), this.reduced || this.map?.triggerRepaint();
	}
};
export { T as NoiseWavesLayer };
