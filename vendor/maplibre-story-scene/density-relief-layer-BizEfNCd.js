import { D as e, Dn as t, On as n, Vt as r, b as i, nr as a, x as o, y as s, zt as c } from "./three.module-DNVJTf8V.js";
import { r as l, t as u } from "./layer-camera-C9k3Ox_L.js";
import { n as d, r as f } from "./renderers-BXDaajMb.js";
var p = "\nattribute float aV;\nuniform float uMax; uniform float uHeight; uniform float uFront; uniform float uBand;\nvarying float vV; varying float vUp; varying vec3 vWorld;\nvoid main() {\n  float d = length(position.xy);\n  float t = clamp((d - uFront + uBand) / uBand, 0.0, 1.0);\n  float up = 1.0 - t * t * (3.0 - 2.0 * t);\n  vec3 p = position;\n  p.z = up * uHeight * aV / uMax;\n  vV = aV; vUp = up; vWorld = p;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", m = "\nuniform float uMax; uniform float uOpacity; uniform float uLines; uniform vec3 uLevels;\nuniform vec3 uLow; uniform vec3 uMid; uniform vec3 uHigh; uniform vec3 uLine; uniform vec3 uSun;\nvarying float vV; varying float vUp; varying vec3 vWorld;\nfloat iso(float v, float l) { float w = fwidth(v) * 1.1; return 1.0 - smoothstep(0.0, w, abs(v - l)); }\nvoid main() {\n  if (vV <= 0.5) discard;\n  float k = sqrt(clamp(vV / uMax, 0.0, 1.0));\n  vec3 c = k < 0.5 ? mix(uLow, uMid, k / 0.5) : mix(uMid, uHigh, (k - 0.5) / 0.5);\n  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));\n  float lit = 0.62 + 0.5 * max(0.0, dot(n, uSun));\n  // Flat (not yet risen) ground: faint, so the rise is what lights the city.\n  float a = uOpacity * mix(0.18, 1.0, vUp) * smoothstep(0.0, 0.08, k);\n  float line = uLines * max(iso(vV, uLevels.x), max(iso(vV, uLevels.y), iso(vV, uLevels.z)));\n  vec3 col = mix(c * lit, uLine, 0.85 * line);\n  gl_FragColor = vec4(col, clamp(max(a, line * uOpacity), 0.0, 1.0));\n}", h = class {
	id = "three:density-relief";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new t();
	camera = new o();
	origin = new c();
	mesh;
	uniforms = {
		uMax: { value: 1 },
		uHeight: { value: 600 },
		uFront: { value: 0 },
		uBand: { value: 1500 },
		uOpacity: { value: .9 },
		uLines: { value: 0 },
		uLevels: { value: new a() },
		uLow: { value: new e("#1d3a6e") },
		uMid: { value: new e("#ffd166") },
		uHigh: { value: new e("#d2fa23") },
		uLine: { value: new e("#ffffff") },
		uSun: { value: new a(-.5, .5, .707).normalize() }
	};
	mat = new n({
		vertexShader: p,
		fragmentShader: m,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !0,
		side: 2
	});
	grid;
	warned = !1;
	constructor(e, t, n) {
		this.grid = e, this.uniforms.uMax.value = e.max, this.uniforms.uLevels.value.set(e.levels[25] ?? -1, e.levels[50] ?? -1, e.levels[75] ?? -1), n?.low && this.uniforms.uLow.value.set(n.low), n?.mid && this.uniforms.uMid.value.set(n.mid), n?.high && this.uniforms.uHigh.value.set(n.high), n?.line && this.uniforms.uLine.value.set(n.line), this.setLook(t);
	}
	setLook(e) {
		this.uniforms.uHeight.value = e.height, this.uniforms.uBand.value = e.band, this.uniforms.uOpacity.value = e.opacity, this.map?.triggerRepaint();
	}
	set(e) {
		this.uniforms.uFront.value = e.front, this.uniforms.uLines.value = e.lines, this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = d(e, t), this.build();
	}
	onRemove() {
		this.mesh?.geometry.dispose(), this.mat.dispose(), f(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = this.grid, { cols: t, rows: n } = e, a = l({
			lng: e.peak[0],
			lat: e.peak[1]
		}, this.origin), o = new Float32Array(t * n * 3), c = new Float32Array(t * n);
		for (let r = 0; r < n; r++) for (let n = 0; n < t; n++) {
			let [i, s] = a(e.origin[0] + n * e.cell / e.kx, e.origin[1] + r * e.cell / e.ky), l = r * t + n;
			o[l * 3] = i, o[l * 3 + 1] = s, c[l] = e.v[l];
		}
		let u = [];
		for (let e = 0; e < n - 1; e++) for (let n = 0; n < t - 1; n++) {
			let r = e * t + n, i = r + 1, a = r + t, o = a + 1;
			(c[r] || c[i] || c[a] || c[o]) && u.push(r, i, o, r, o, a);
		}
		let d = new i();
		d.setAttribute("position", new s(o, 3)), d.setAttribute("aV", new s(c, 1)), d.setIndex(u), this.mesh = new r(d, this.mat), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 10, this.scene.add(this.mesh);
	}
	render(e, t) {
		this.renderer && this.mesh && (t.defaultProjectionData.projectionTransition > .01 ? this.warned || (this.warned = !0, console.info(`density relief: not drawn, the globe projection is on (transition ${t.defaultProjectionData.projectionTransition.toFixed(2)})`)) : u(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { h as DensityReliefLayer };
