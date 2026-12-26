import { i as e, l as t, s as n } from "./noise-volume-CUMoot2-.js";
import { t as r } from "./motion-jNm3kfKg.js";
import { t as i } from "./anim-clock-CcNz7O9S.js";
import { D as a, Dn as o, Et as s, I as c, On as l, Ot as u, P as d, Vt as f, Z as p, b as m, it as h, kt as g, nr as _, rr as v, v as y, x as b, yn as x, zt as S } from "./three.module-DNVJTf8V.js";
import { i as C, r as w, t as T } from "./layer-camera-C9k3Ox_L.js";
import { n as E, r as D } from "./renderers-BXDaajMb.js";
import { onVolumeRange as O, volumeRange as k } from "./noise-volume-data-BnzjD_Sr.js";
import { seaRasters as A } from "./sound-sea-layer-B4EGwDit.js";
var j = "\nvarying vec3 vWorld;\nvoid main() { vWorld = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", M = "\nprecision highp float;\nuniform sampler2D uDb; uniform vec3 uBoxMin; uniform vec3 uBoxMax; uniform vec3 uEye;\nuniform float uBase; uniform float uPerDb; uniform float uShift; uniform float uTime; uniform float uDensity; uniform float uSteps; uniform float uKnee; uniform float uPeakX;\nuniform float uMin; uniform float uMax; uniform float uMaxAlpha; uniform float uStopDb[6]; uniform vec3 uStopRgb[6];\nvarying vec3 vWorld;\nfloat h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\nfloat vnoise(vec3 x) {\n  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),\n             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z);\n}\nfloat fbm(vec3 p) { return 0.55 * vnoise(p) + 0.3 * vnoise(p * 2.1) + 0.15 * vnoise(p * 4.3); }\nvec3 ramp(float db) {\n  vec3 c = uStopRgb[0];\n  for (int i = 1; i < 6; i++) c = mix(c, uStopRgb[i], clamp((db - uStopDb[i - 1]) / (uStopDb[i] - uStopDb[i - 1]), 0.0, 1.0));\n  return c;\n}\nfloat dbAt(vec2 xy) {\n  vec2 uv = (xy - uBoxMin.xy) / (uBoxMax.xy - uBoxMin.xy);\n  vec2 rd = texture2D(uDb, uv).rg;\n  return 10.0 * log(pow(10.0, (rd.r + uShift) / 10.0) + pow(10.0, rd.g / 10.0)) / log(10.0);\n}\nvoid main() {\n  vec3 dir = normalize(vWorld - uEye);\n  // The ray inside the box: from the box's front face (this fragment, or the eye if inside) to where it leaves.\n  vec3 inv = 1.0 / dir;\n  vec3 t0 = (uBoxMin - uEye) * inv, t1 = (uBoxMax - uEye) * inv;\n  vec3 tmin = min(t0, t1), tmax = max(t0, t1);\n  float tin = max(max(max(tmin.x, tmin.y), tmin.z), 0.0), tout = min(min(tmax.x, tmax.y), tmax.z);\n  if (tout <= tin) discard;\n  int n = int(uSteps);\n  float dt = (tout - tin) / uSteps;\n  float jitter = h3(vWorld * 0.37 + uTime * 0.0) * dt;\n  float T = 1.0; vec3 col = vec3(0.0); float prevDens = 0.0;\n  for (int i = 0; i < 96; i++) {\n    if (i >= n || T < 0.02) break;\n    vec3 p = uEye + dir * (tin + jitter + float(i) * dt);\n    float db = dbAt(p.xy);\n    if (db < uMin || db > uMax) continue;\n    // Nonlinear above the knee: the loudest crossings rise as towers.\n    float h = db <= uKnee ? max(0.0, db - uBase) * uPerDb : (uKnee - uBase) * uPerDb + (db - uKnee) * uPerDb * uPeakX;\n    if (h <= 1.0) { prevDens = 0.0; continue; }\n    float wisp = fbm(p * vec3(0.012, 0.012, 0.02) + vec3(0.0, 0.0, -uTime * 0.03));\n    float top = h * (0.75 + 0.5 * wisp);\n    float y = p.z / top;\n    if (y >= 1.0) { prevDens = 0.0; continue; }\n    // Densest at the roofs (about 10-40 m), thinning to the ground and frayed towards the crest; nearly nothing at\n    // 50 dB, full from about 65 dB: the quiet stays clear, the loud fills.\n    float loud = smoothstep(0.0, 20.0, db - uBase);\n    float shape = smoothstep(0.0, 10.0, p.z) * (1.0 - smoothstep(max(40.0, 0.35 * top), top, p.z));\n    float dens = uDensity * loud * loud * shape * (0.45 + 0.9 * wisp);\n    if (dens <= 0.0) { prevDens = 0.0; continue; }\n    // Light from above through what lies over this point in the column (a cheap self-shadow): a dark base, bright crests.\n    float above = dens * max(0.0, top - p.z) * 0.6;\n    float light = 0.2 + 0.75 * exp(-above) + 0.75 * y;\n    float a = 1.0 - exp(-dens * dt);\n    // Where the ray enters the cloud (its iso-density surface): a bright rim, so the volume's skin reads in height.\n    float rim = (prevDens < uDensity * 0.15 && dens >= uDensity * 0.15) ? 0.6 : 0.0;\n    col += T * (a * ramp(db) * light + rim * 0.35 * ramp(db) * (0.5 + y));\n    T *= 1.0 - a;\n    prevDens = dens;\n  }\n  float alpha = 1.0 - T;\n  if (alpha < 0.01) discard;\n  // Translucent everywhere: the densest core is a deeper tint, never a wall.\n  gl_FragColor = vec4(col / max(alpha, 1e-4), alpha * uMaxAlpha);\n}", N = class {
	id = "three:noise-volume";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new o();
	camera = new b();
	origin = new S();
	mesh;
	tex;
	ruler;
	rulerMat = new s({
		color: "#ffffff",
		transparent: !0,
		opacity: .4,
		depthWrite: !1
	});
	off;
	reduced = r();
	eyeInv = new S();
	eye4 = new v();
	uniforms = {
		uDb: { value: null },
		uBoxMin: { value: new _() },
		uBoxMax: { value: new _() },
		uEye: { value: new _() },
		uBase: { value: 45 },
		uPerDb: { value: 10 },
		uShift: { value: 0 },
		uTime: { value: 0 },
		uDensity: { value: .02 },
		uSteps: { value: 80 },
		uKnee: { value: 70 },
		uPeakX: { value: 3.5 },
		uMin: { value: 45 },
		uMax: { value: 95 },
		uMaxAlpha: { value: .55 },
		uStopDb: { value: e.map(([e]) => e) },
		uStopRgb: { value: e.map(([, e]) => new a(e)) }
	};
	mat = new l({
		vertexShader: j,
		fragmentShader: M,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		side: 0
	});
	grid;
	centre;
	hourOf;
	look;
	constructor(e, t, n, r, i) {
		this.grid = e, this.centre = t, this.hourOf = i, this.look = n, this.setLook(n);
	}
	setLook(e, t) {
		let n = this.look.cloudPerDb !== e.cloudPerDb || this.look.cloudPeakFrom !== e.cloudPeakFrom || this.look.cloudPeakX !== e.cloudPeakX;
		this.look = e, this.uniforms.uBase.value = 45, this.uniforms.uPerDb.value = e.cloudPerDb, this.uniforms.uDensity.value = e.cloudDensity, this.uniforms.uSteps.value = e.cloudSteps, this.uniforms.uMaxAlpha.value = e.cloudMaxAlpha, this.uniforms.uKnee.value = e.cloudPeakFrom, this.uniforms.uPeakX.value = e.cloudPeakX, this.mat.blending = 1, n && this.map && this.build(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = E(e, t), this.build();
		let n = (t) => {
			this.uniforms.uMin.value = t[0], this.uniforms.uMax.value = t[1], e.triggerRepaint();
		};
		n(k()), this.off = O(n);
	}
	onRemove() {
		this.off?.(), this.mesh?.geometry.dispose(), this.ruler?.geometry.dispose(), this.tex?.dispose(), this.mat.dispose(), this.rulerMat.dispose(), D(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = this.grid, t = 0, r = 0;
		for (let n = 0; n < e.count; n++) t = Math.max(t, e.i[n] + 1), r = Math.max(r, e.j[n] + 1);
		let { road: i, other: a } = A(e, t, r, 39), o = new Uint16Array(t * r * 2);
		for (let e = 0; e < t * r; e++) o[2 * e] = c.toHalfFloat(i[e]), o[2 * e + 1] = c.toHalfFloat(Math.max(-60, a[e]));
		this.tex?.dispose(), this.tex = new d(o, t, r, x, h), this.tex.minFilter = g, this.tex.magFilter = g, this.tex.needsUpdate = !0, this.uniforms.uDb.value = this.tex;
		let s = w({
			lng: this.centre[0],
			lat: this.centre[1]
		}, this.origin), [l, _] = s(e.origin[0], e.origin[1]), [v, b] = s(e.origin[0] + t * e.cell / e.kx, e.origin[1] + r * e.cell / e.ky), S = n(88, this.look) * 1.3;
		this.uniforms.uBoxMin.value.set(Math.min(l, v), Math.min(_, b), 0), this.uniforms.uBoxMax.value.set(Math.max(l, v), Math.max(_, b), S), this.mesh && (this.scene.remove(this.mesh), this.mesh.geometry.dispose());
		let C = new y(Math.abs(v - l), Math.abs(b - _), S);
		C.translate((l + v) / 2, (_ + b) / 2, S / 2), this.mesh = new f(C, this.mat), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 10, this.scene.add(this.mesh), this.ruler && (this.scene.remove(this.ruler), this.ruler.geometry.dispose());
		let T = [
			0,
			0,
			0,
			0,
			0,
			n(90, this.look)
		];
		for (let e = 50; e <= 90; e += 10) {
			let t = n(e, this.look);
			T.push(-20, 0, t, 20, 0, t);
		}
		let E = new m();
		E.setAttribute("position", new p(T, 3)), this.ruler = new u(E, this.rulerMat), this.ruler.frustumCulled = !1, this.scene.add(this.ruler);
	}
	render(e, n) {
		if (!this.renderer || !this.mesh || n.defaultProjectionData.projectionTransition > .01) return;
		let r = this.hourOf();
		this.uniforms.uShift.value = r === null ? 0 : t(r), this.reduced || (this.uniforms.uTime.value = i()), C(this.camera, n, this.origin), this.eyeInv.copy(this.camera.projectionMatrix).invert(), this.eye4.set(0, 0, 1, 0).applyMatrix4(this.eyeInv), Math.abs(this.eye4.w) > 1e-12 && this.uniforms.uEye.value.set(this.eye4.x / this.eye4.w, this.eye4.y / this.eye4.w, this.eye4.z / this.eye4.w);
		let a = this.uniforms.uEye.value, o = this.uniforms.uBoxMin.value, s = this.uniforms.uBoxMax.value, c = a.x > o.x && a.x < s.x && a.y > o.y && a.y < s.y && a.z > o.z && a.z < s.z, l = +!!c;
		this.mat.side !== l && (this.mat.side = l, this.mat.depthTest = !c, this.mat.needsUpdate = !0), T(this.renderer, this.scene, this.camera, n, this.origin), this.reduced || this.map?.triggerRepaint();
	}
};
export { N as SoundCloudLayer };
