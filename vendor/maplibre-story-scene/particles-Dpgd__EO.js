import { t as e } from "./motion-jNm3kfKg.js";
import { n as t, t as n } from "./anim-clock-CYCznRoQ.js";
import { D as r, H as i, On as a, b as o, fn as s, tr as c, y as l } from "./three.module-DNVJTf8V.js";
import { n as u } from "./particles-89FU2UZR.js";
var d = "\nattribute float aIndex;\nattribute vec3 aOrigin;\nuniform float uTime; uniform float uLife; uniform float uSize0; uniform float uSize1; uniform float uRise; uniform vec2 uDrift;\nuniform float uSpread; uniform float uKind; uniform float uPixelRatio; uniform float uCount;\nvarying float vAlpha;\nfloat ph(float i, float salt) { return fract(sin(i * 127.1 + salt * 311.7) * 43758.5453); }\nvoid main() {\n  if (aIndex >= uCount) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; vAlpha = 0.0; return; }\n  float seed = ph(aIndex, 1.0), jx = ph(aIndex, 2.0) - 0.5, jy = ph(aIndex, 3.0) - 0.5, jz = ph(aIndex, 4.0);\n  float age = fract(seed + uTime / uLife);\n  float s = age * uLife;\n  float sway = uKind == 2.0 ? sin(s * 2.1 + seed * 6.28) * 0.6 : 0.0;\n  vec3 p = aOrigin + vec3(jx * uSpread + uDrift.x * s + sway, jy * uSpread + uDrift.y * s, max(0.0, jz * uSpread * 0.3 + uRise * s));\n  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n  float size = mix(uSize0, uSize1, age);\n  // metres to pixels: the size over the clip's w (the layer camera is a full projection), kept in 1..64 px\n  gl_PointSize = clamp(size * 900.0 * uPixelRatio / max(clip.w, 1.0), 1.0, 64.0);\n  float hold = (uKind == 2.0 || uKind == 3.0) ? 1.0 : 1.0 - age;\n  vAlpha = hold * min(1.0, age * 8.0);\n  gl_Position = clip;\n}", f = "\nuniform vec3 uColor; uniform float uOpacity;\nvarying float vAlpha;\nvoid main() {\n  float r = length(gl_PointCoord - 0.5);\n  float a = smoothstep(0.5, 0.1, r) * vAlpha * uOpacity;\n  if (a < 0.003) discard;\n  gl_FragColor = vec4(uColor, a);\n}", p = {
	exhaust: 0,
	dust: 1,
	leaf: 2,
	rain: 3
}, m = class {
	points;
	spec;
	origin;
	uniforms;
	still = e();
	level = 0;
	live = 0;
	constructor(e) {
		this.spec = e;
		let t = new o(), n = new Float32Array(e.max);
		for (let t = 0; t < e.max; t++) n[t] = t;
		t.setAttribute("position", new l(new Float32Array(e.max * 3), 3)), t.setAttribute("aIndex", new l(n, 1)), this.origin = new l(new Float32Array(e.max * 3), 3), this.origin.setUsage(i), t.setAttribute("aOrigin", this.origin), this.uniforms = {
			uTime: { value: 0 },
			uCount: { value: 0 },
			uPixelRatio: { value: 1 },
			uLife: { value: e.life },
			uSize0: { value: e.size0 },
			uSize1: { value: e.size1 },
			uRise: { value: e.rise },
			uDrift: { value: new c(e.drift[0], e.drift[1]) },
			uSpread: { value: e.spread },
			uKind: { value: p[e.kind] },
			uColor: { value: new r(e.color) },
			uOpacity: { value: e.opacity }
		};
		let u = new a({
			uniforms: this.uniforms,
			vertexShader: d,
			fragmentShader: f,
			transparent: !0,
			depthWrite: !1,
			depthTest: !0,
			blending: (e.kind === "exhaust" || e.kind, 1)
		});
		this.points = new s(t, u), this.points.frustumCulled = !1;
	}
	setLevel(e) {
		this.level = e, this.apply();
	}
	setEmitters(e, t) {
		let n = this.origin.array, r = this.spec.max;
		if (this.live = Math.min(t, r), this.live <= 0) this.apply();
		else {
			for (let t = 0; t < r; t++) {
				let r = t % this.live * 3;
				n[t * 3] = e[r], n[t * 3 + 1] = e[r + 1], n[t * 3 + 2] = e[r + 2];
			}
			this.origin.needsUpdate = !0, this.apply();
		}
	}
	apply() {
		let e = this.live > 0 ? u(this.spec.max, this.level) : 0;
		this.uniforms.uCount.value = e, this.points.visible = e > 0;
	}
	tick(e = window.devicePixelRatio || 1) {
		this.uniforms.uTime.value = this.still && !t() ? 0 : n(), this.uniforms.uPixelRatio.value = e;
	}
	dispose() {
		this.points.geometry.dispose(), this.points.material.dispose();
	}
};
export { m as ParticleSystem };
