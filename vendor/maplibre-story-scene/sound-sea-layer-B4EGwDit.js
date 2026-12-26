import { c as e, i as t, l as n } from "./noise-volume-CUMoot2-.js";
import { t as r } from "./motion-jNm3kfKg.js";
import { t as i } from "./anim-clock-CcNz7O9S.js";
import { D as a, Dn as o, Et as s, On as c, Ot as l, Vt as u, Z as d, b as f, nr as p, rr as m, x as h, y as g, zt as _ } from "./three.module-DNVJTf8V.js";
import { r as v, t as y } from "./layer-camera-C9k3Ox_L.js";
import { n as b, r as x } from "./renderers-BXDaajMb.js";
import { onVolumeRange as S, volumeRange as C } from "./noise-volume-data-BnzjD_Sr.js";
var w = "\nattribute float aRoad; attribute float aOther;\nuniform float uBase; uniform float uPerDb; uniform float uShift; uniform float uTime; uniform float uSwell;\nvarying float vDb; varying vec3 vWorld;\nvoid main() {\n  float db = 10.0 * log(pow(10.0, (aRoad + uShift) / 10.0) + pow(10.0, aOther / 10.0)) / log(10.0);\n  float h = max(0.0, db - uBase) * uPerDb;\n  vec3 p = position;\n  p.z = h + (h > 0.0 ? uSwell * sin(0.011 * p.x + 0.013 * p.y + uTime * 0.5) : 0.0);\n  vDb = db; vWorld = p;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", T = "\nuniform float uOpacity; uniform float uBase; uniform float uMin; uniform float uMax; uniform vec3 uEye;\nuniform float uStopDb[6]; uniform vec3 uStopRgb[6];\nvarying float vDb; varying vec3 vWorld;\nvoid main() {\n  float shown = smoothstep(uBase, uBase + 3.0, vDb) * step(uMin, vDb) * step(vDb, uMax);\n  if (shown <= 0.001) discard;\n  vec3 c = uStopRgb[0];\n  for (int i = 1; i < 6; i++) c = mix(c, uStopRgb[i], clamp((vDb - uStopDb[i - 1]) / (uStopDb[i] - uStopDb[i - 1]), 0.0, 1.0));\n  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));\n  float fres = 1.0 - abs(dot(n, normalize(uEye - vWorld)));\n  // Isophones every 5 dB: a thin line, the same width on screen at any distance.\n  float k = vDb / 5.0, f = fract(k), w = fwidth(k) * 1.2;\n  float iso = 1.0 - smoothstep(0.0, w, min(f, 1.0 - f));\n  float dense = clamp((vDb - uBase) / 26.0, 0.2, 1.0);\n  float a = uOpacity * shown * (dense * (0.55 + 0.6 * fres * fres) + 0.55 * iso);\n  gl_FragColor = vec4(c * (1.0 + 0.5 * iso + 0.3 * fres), clamp(a, 0.0, 0.9));\n}";
function E(e, t, n, r) {
	let i = new Float32Array(t * n).fill(r), a = new Float32Array(t * n).fill(-99);
	for (let n = 0; n < e.count; n++) {
		let r = e.j[n] * t + e.i[n];
		i[r] = e.road[n], a[r] = e.other[n];
	}
	let o = (e) => {
		let r = [
			.25,
			.5,
			.25
		], i = new Float32Array(e.length);
		for (let a = 0; a < n; a++) for (let n = 0; n < t; n++) {
			let o = 0, s = 0;
			for (let i = -1; i <= 1; i++) {
				let c = n + i;
				c < 0 || c >= t || (o += e[a * t + c] * r[i + 1], s += r[i + 1]);
			}
			i[a * t + n] = o / s;
		}
		for (let a = 0; a < n; a++) for (let o = 0; o < t; o++) {
			let s = 0, c = 0;
			for (let e = -1; e <= 1; e++) {
				let l = a + e;
				l < 0 || l >= n || (s += i[l * t + o] * r[e + 1], c += r[e + 1]);
			}
			e[a * t + o] = s / c;
		}
	};
	return o(i), o(a), {
		road: i,
		other: a
	};
}
var D = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new o();
	camera = new h();
	origin = new _();
	mesh;
	ruler;
	off;
	reduced = r();
	eyeInv = new _();
	eye4 = new m();
	uniforms = {
		uBase: { value: 48 },
		uPerDb: { value: 3 },
		uShift: { value: 0 },
		uTime: { value: 0 },
		uSwell: { value: 0 },
		uOpacity: { value: .32 },
		uMin: { value: 50 },
		uMax: { value: 95 },
		uEye: { value: new p() },
		uStopDb: { value: t.map(([e]) => e) },
		uStopRgb: { value: t.map(([, e]) => new a(e)) }
	};
	mat = new c({
		vertexShader: w,
		fragmentShader: T,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		side: 2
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
	constructor(e, t, n, r, i, a = "three:noise-volume") {
		this.id = a, this.grid = e, this.centre = t, this.hourOf = i, this.look = n, this.setLook(n, r);
	}
	setLook(e, t) {
		let n = this.look.base !== e.base || this.look.metresPerDb !== e.metresPerDb;
		this.look = e, this.uniforms.uBase.value = e.base, this.uniforms.uPerDb.value = e.metresPerDb, this.uniforms.uOpacity.value = e.opacity, this.uniforms.uSwell.value = this.reduced ? 0 : 1.5, this.mat.blending = t ? 2 : 1, this.mat.needsUpdate = !0, n && this.map && this.buildRuler(), this.map?.triggerRepaint();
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
		let e = this.grid, t = 0, n = 0;
		for (let r = 0; r < e.count; r++) t = Math.max(t, e.i[r] + 1), n = Math.max(n, e.j[r] + 1);
		let { road: r, other: i } = E(e, t, n, this.look.base - 6), a = v({
			lng: this.centre[0],
			lat: this.centre[1]
		}, this.origin), o = new Float32Array(t * n * 3);
		for (let r = 0; r < n; r++) for (let n = 0; n < t; n++) {
			let [i, s] = a(e.origin[0] + (n + .5) * e.cell / e.kx, e.origin[1] + (r + .5) * e.cell / e.ky), c = (r * t + n) * 3;
			o[c] = i, o[c + 1] = s;
		}
		let s = new Uint32Array((t - 1) * (n - 1) * 6), c = 0;
		for (let e = 0; e < n - 1; e++) for (let n = 0; n < t - 1; n++) {
			let r = e * t + n, i = r + 1, a = r + t, o = a + 1;
			s[c++] = r, s[c++] = i, s[c++] = o, s[c++] = r, s[c++] = o, s[c++] = a;
		}
		let l = new f();
		l.setAttribute("position", new g(o, 3)), l.setAttribute("aRoad", new g(r, 1)), l.setAttribute("aOther", new g(i, 1)), l.setIndex(new g(s, 1)), this.mesh = new u(l, this.mat), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 10, this.scene.add(this.mesh), this.buildRuler();
	}
	buildRuler() {
		this.ruler && (this.scene.remove(this.ruler), this.ruler.geometry.dispose());
		let t = [
			0,
			0,
			0,
			0,
			0,
			e(90, this.look)
		];
		for (let n = Math.ceil(this.look.base / 10) * 10; n <= 90; n += 10) {
			let r = e(n, this.look);
			t.push(-15, 0, r, 15, 0, r);
		}
		let n = new f();
		n.setAttribute("position", new d(t, 3)), this.ruler = new l(n, this.rulerMat), this.ruler.frustumCulled = !1, this.scene.add(this.ruler);
	}
	render(e, t) {
		if (!this.renderer || !this.mesh || t.defaultProjectionData.projectionTransition > .01) return;
		let r = this.hourOf();
		this.uniforms.uShift.value = r === null ? 0 : n(r), this.reduced || (this.uniforms.uTime.value = i()), y(this.renderer, this.scene, this.camera, t, this.origin), this.eyeInv.copy(this.camera.projectionMatrix).invert(), this.eye4.set(0, 0, 1, 0).applyMatrix4(this.eyeInv), Math.abs(this.eye4.w) > 1e-12 && this.uniforms.uEye.value.set(this.eye4.x / this.eye4.w, this.eye4.y / this.eye4.w, this.eye4.z / this.eye4.w), this.reduced || this.map?.triggerRepaint();
	}
};
export { D as SoundSeaLayer, E as seaRasters };
