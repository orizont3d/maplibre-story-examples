import { c as e, i as t, n, o as r, r as i } from "./river-pulses-Gz020ZY8.js";
import { t as a } from "./motion-jNm3kfKg.js";
import { t as o } from "./anim-clock-CcNz7O9S.js";
import { D as s, Dn as c, Mt as l, On as u, Vt as d, b as f, rr as p, x as m, y as h, zt as g } from "./three.module-DNVJTf8V.js";
import { r as _, t as v } from "./layer-camera-C9k3Ox_L.js";
import { n as y, r as b } from "./renderers-BXDaajMb.js";
var x = "\nattribute vec3 aSphere; attribute vec2 aSide; attribute float aAcross; attribute float aD; attribute float aW; attribute float aBasin;\nuniform float uScale; uniform float uExag; uniform float uGlobe; uniform mat4 uFlatMatrix; uniform mat4 uGlobeMatrix; uniform vec4 uHorizon;\nvarying float vAcross; varying float vD; varying float vBasin; varying float vHidden;\nconst float EARTH_M = 6371008.8;\nvoid main() {\n  vAcross = aAcross; vD = aD; vBasin = aBasin; vHidden = 0.0;\n  // the ribbon a pixel wider each side than its line: the edge is smoothed inside it\n  float halfM = (aW * 0.5 + 1.0) * uScale * aAcross;\n  float lift = position.z * uExag;\n  // the flat map: local metres round the place (x east, y north)\n  vec4 onMap = uFlatMatrix * vec4(position.xy + aSide * halfM, lift, 1.0);\n  if (uGlobe <= 0.01) { gl_Position = onMap; return; }\n  // the globe: the same point on the unit sphere, moved along its east and north by the same metres, lifted by its height\n  vec3 east = normalize(vec3(aSphere.z, 0.0, -aSphere.x));\n  vec3 north = cross(aSphere, east);\n  vec3 p = (aSphere + (east * aSide.x + north * aSide.y) * (halfM / EARTH_M)) * (1.0 + lift / EARTH_M);\n  vec4 onGlobe = uGlobeMatrix * vec4(p, 1.0);\n  // behind the planet's horizon: not drawn\n  vHidden = dot(p, uHorizon.xyz) + uHorizon.w < 0.0 ? 1.0 : 0.0;\n  // between the two (MapLibre turns the globe into the flat map from zoom 11 to 12): mixed in clip space, as its own layers\n  gl_Position = vec4(mix(onMap.xy, onGlobe.xy, uGlobe), 0.0, mix(onMap.w, onGlobe.w, uGlobe));\n}", S = "\nprecision highp float;\nuniform float uTime; uniform float uSpacing; uniform float uSpeed; uniform float uPulse; uniform float uMotion;\nuniform float uRivers; uniform float uBasin; uniform float uDash; uniform float uGap;\nuniform vec3 uColor; uniform vec3 uPulseColor; uniform vec3 uBasinColor;\nvarying float vAcross; varying float vD; varying float vBasin; varying float vHidden;\nvoid main() {\n  if (vHidden > 0.5) discard;\n  float core = 1.0 - smoothstep(0.55, 1.0, abs(vAcross));\n  vec3 col; float a;\n  if (vBasin > 0.5) {\n    float f = fract(vD / (uDash + uGap));\n    float edge = 0.04;\n    float on = smoothstep(0.0, edge, f) * (1.0 - smoothstep(uDash / (uDash + uGap) - edge, uDash / (uDash + uGap), f));\n    col = uBasinColor; a = core * on * uBasin;\n  } else {\n    // one pulse every uSpacing metres, moving towards a smaller distance to the outlet: downstream\n    float f = fract((vD + uTime * uSpeed) / uSpacing);\n    float pulse = uMotion * smoothstep(0.78, 0.97, f) * (1.0 - smoothstep(0.97, 1.0, f));\n    col = mix(uColor, uPulseColor, uPulse * pulse);\n    a = core * uRivers * (0.62 + 0.38 * (uMotion > 0.5 ? pulse : 1.0));\n  }\n  if (a < 0.003) discard;\n  gl_FragColor = vec4(col, a);\n}", C = (e, t) => e.setStyle(t, l), w = class {
	id = "three:river-pulses";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new c();
	camera = new m();
	origin = new g();
	mesh;
	uniforms = {
		uScale: { value: 1 },
		uExag: { value: 0 },
		uGlobe: { value: 0 },
		uFlatMatrix: { value: new g() },
		uGlobeMatrix: { value: new g() },
		uHorizon: { value: new p() },
		uTime: { value: 0 },
		uSpacing: { value: 6e3 },
		uSpeed: { value: 2600 },
		uPulse: { value: .8 },
		uMotion: { value: 1 },
		uRivers: { value: 0 },
		uBasin: { value: 0 },
		uDash: { value: 1400 },
		uGap: { value: 1e3 },
		uColor: { value: new s() },
		uPulseColor: { value: new s() },
		uBasinColor: { value: new s() }
	};
	material = new u({
		vertexShader: x,
		fragmentShader: S,
		uniforms: this.uniforms,
		transparent: !0,
		depthTest: !1,
		depthWrite: !1,
		side: 2
	});
	started = 0;
	still = a();
	built = "";
	data;
	centre;
	look;
	constructor(e, t, n) {
		this.data = e, this.centre = t, this.look = n;
	}
	setLook(e) {
		this.look = e, this.build(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = y(e, t), this.started = o(), this.build(), this.onMove(), this.onTerrain(), e.on("move", this.onMove), e.on("terrain", this.onTerrain);
	}
	onRemove() {
		this.map?.off("move", this.onMove), this.map?.off("terrain", this.onTerrain), this.dropMesh(), this.material.dispose(), b(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	onMove = () => {
		let e = this.map;
		e && (this.uniforms.uScale.value = t(e.getZoom(), e.getCenter().lat));
	};
	onTerrain = () => {
		this.uniforms.uExag.value = this.map?.getTerrain()?.exaggeration ?? 0, this.map?.triggerRepaint();
	};
	dropMesh() {
		this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0), this.built = "";
	}
	build() {
		let e = this.look, t = this.uniforms;
		t.uSpacing.value = e.spacing > 0 ? e.spacing : 1, t.uSpeed.value = e.speed, t.uPulse.value = e.pulse, t.uMotion.value = this.still || e.spacing <= 0 ? 0 : 1, t.uDash.value = Math.max(1, e.basinDash), t.uGap.value = Math.max(0, e.basinGap), C(t.uColor.value, e.color), C(t.uPulseColor.value, e.pulseColor), C(t.uBasinColor.value, e.basinColor);
		let n = [
			e.spacing,
			e.tributariesOnly,
			e.basin,
			e.basinWidth,
			e.widthMain,
			e.widthRiver,
			e.widthCanal,
			e.widthStream
		].join("|");
		if (n === this.built && this.mesh) return;
		this.dropMesh();
		let r = i(this.data, e, _(this.centre, this.origin));
		if (!r.segments) return;
		let a = new f();
		a.setAttribute("position", new h(r.position, 3)), a.setAttribute("aSphere", new h(r.sphere, 3)), a.setAttribute("aSide", new h(r.side, 2)), a.setAttribute("aAcross", new h(r.across, 1)), a.setAttribute("aD", new h(r.d, 1)), a.setAttribute("aW", new h(r.width, 1)), a.setAttribute("aBasin", new h(r.basin, 1)), a.setIndex(new h(r.index, 1)), this.mesh = new d(a, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh), this.built = n;
	}
	render(t, i) {
		if (!this.renderer || !this.mesh) return;
		let a = this.still ? 0 : r() ?? Math.max(0, o() - this.started), s = this.uniforms, c = i.defaultProjectionData, l = c.projectionTransition;
		s.uGlobe.value = l, s.uFlatMatrix.value.fromArray(l > .01 ? c.fallbackMatrix : c.mainMatrix).multiply(this.origin), l > .01 && (s.uGlobeMatrix.value.fromArray(c.mainMatrix), s.uHorizon.value.fromArray(c.clippingPlane)), s.uTime.value = a, s.uRivers.value = this.look.opacity * e(a, this.look, this.still), s.uBasin.value = n(a, this.look, this.still), v(this.renderer, this.scene, this.camera, i, this.origin), this.still || this.map?.triggerRepaint();
	}
};
export { w as RiverPulsesLayer };
