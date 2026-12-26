import { r as e } from "./precip-BwSbYO2U.js";
import { t } from "./motion-jNm3kfKg.js";
import { t as n } from "./anim-clock-CcNz7O9S.js";
import { t as r } from "./quality-D_gPlJE4.js";
import { D as i, Dn as a, On as o, Vt as s, b as c, tr as l, x as u, y as d } from "./three.module-DNVJTf8V.js";
import { n as f, r as p } from "./renderers-BXDaajMb.js";
var m = "\nattribute vec3 aSeed;\nattribute vec2 aCorner;\nuniform vec2 uResolution;\nuniform float uTime;\nuniform float uSpeed;\nuniform float uWind;\nuniform float uSize;\nuniform float uSnow;\nvarying vec2 vCorner;\nvarying float vDepth;\nvoid main() {\n  float z = aSeed.z;\n  float v = uSpeed * mix(1.0, 0.2, uSnow) * (0.4 + 0.6 * z);\n  float fall = aSeed.y + uTime * v;\n  float sway = uSnow * 0.012 * sin(uTime * 1.3 + aSeed.x * 40.0);\n  vec2 at = vec2(fract(aSeed.x + fall * uWind + sway), fract(fall));\n  vec2 ndc = vec2(at.x * 2.0 - 1.0, 1.0 - at.y * 2.0);\n  // Rain: a streak along its fall (down and with the wind); snow: a round flake.\n  // A unit of fall moves the drop wind x the frame's width across and the whole height down (y up in clip space).\n  vec2 dir = normalize(vec2(uWind * uResolution.x, -uResolution.y));\n  float len = uSize * (0.35 + 0.65 * z);\n  vec2 along = uSnow > 0.5 ? vec2(0.0, 1.0) : dir;\n  vec2 across = vec2(-along.y, along.x);\n  vec2 px = uSnow > 0.5 ? aCorner * len * 0.5 : along * aCorner.y * len * 0.5 + across * aCorner.x * max(1.0, 1.2 * z);\n  gl_Position = vec4(ndc + px * 2.0 / uResolution, 0.0, 1.0);\n  vCorner = aCorner;\n  vDepth = z;\n}", h = "\nuniform vec3 uColor;\nuniform float uOpacity;\nuniform float uSnow;\nvarying vec2 vCorner;\nvarying float vDepth;\nvoid main() {\n  float a;\n  if (uSnow > 0.5) a = smoothstep(1.0, 0.35, length(vCorner));\n  else a = (1.0 - abs(vCorner.x)) * smoothstep(-1.0, 0.6, vCorner.y);   // brighter at the head, fading up the tail\n  a *= uOpacity * (0.35 + 0.65 * vDepth);\n  if (a < 0.004) discard;\n  gl_FragColor = vec4(uColor * a, a);\n}", g = class {
	id = "three:precip";
	type = "custom";
	renderingMode = "2d";
	map;
	renderer;
	scene = new a();
	camera = new u();
	mesh;
	count = 0;
	look;
	uniforms = {
		uResolution: { value: new l(1920, 1080) },
		uTime: { value: 0 },
		uSpeed: { value: 1 },
		uWind: { value: 0 },
		uSize: { value: 18 },
		uSnow: { value: 0 },
		uColor: { value: new i("#ffffff") },
		uOpacity: { value: .5 }
	};
	material = new o({
		vertexShader: m,
		fragmentShader: h,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		depthTest: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 205
	});
	still = t();
	constructor(e) {
		this.look = e, this.apply();
	}
	setLook(e) {
		this.look = e, this.apply(), this.map?.triggerRepaint();
	}
	apply() {
		let e = this.look;
		this.uniforms.uSpeed.value = e.speed, this.uniforms.uWind.value = e.wind, this.uniforms.uSize.value = e.size, this.uniforms.uSnow.value = +(e.kind === "snow"), this.uniforms.uOpacity.value = e.opacity, this.uniforms.uColor.value.set(e.color || (e.kind === "snow" ? "#ffffff" : "#cfe3ff"));
		let t = Math.round(Math.min(20, Math.max(0, e.density)) * 1e3);
		t !== this.count && this.build(t);
	}
	build(t) {
		this.count = t;
		let n = [
			[-1, -1],
			[1, -1],
			[1, 1],
			[-1, -1],
			[1, 1],
			[-1, 1]
		], r = new Float32Array(t * 6 * 3), i = new Float32Array(t * 6 * 2);
		for (let a = 0; a < t; a++) {
			let t = e(a);
			for (let e = 0; e < 6; e++) r.set(t, (a * 6 + e) * 3), i.set(n[e], (a * 6 + e) * 2);
		}
		let a = new c();
		a.setAttribute("position", new d(new Float32Array(t * 6 * 3), 3)), a.setAttribute("aSeed", new d(r, 3)), a.setAttribute("aCorner", new d(i, 2)), this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = a) : (this.mesh = new s(a, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh));
	}
	onAdd(e, t) {
		this.map = e, this.renderer = f(e, t);
	}
	onRemove() {
		this.mesh?.geometry.dispose(), this.material.dispose(), p(this.renderer), this.renderer = void 0;
	}
	render() {
		this.renderer && this.mesh && this.count && this.look.kind !== "none" && !r(this.map, 3) && (this.uniforms.uResolution.value.set(this.renderer.domElement.width, this.renderer.domElement.height), this.uniforms.uTime.value = this.still ? 0 : n(), this.renderer.resetState(), this.renderer.render(this.scene, this.camera), this.still || this.map?.triggerRepaint());
	}
};
export { g as PrecipLayer };
