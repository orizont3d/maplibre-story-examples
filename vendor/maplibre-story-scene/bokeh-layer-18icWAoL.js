import { r as e } from "./street-lamps-DQpFnGTe.js";
import { D as t, Dn as n, On as r, ct as i, dt as a, rr as o, tr as s, un as c, x as l, zt as u } from "./three.module-DNVJTf8V.js";
import { i as d, r as f } from "./layer-camera-C9k3Ox_L.js";
import { n as p, r as m } from "./renderers-BXDaajMb.js";
var h = "attribute vec3 aColor; uniform float uFocusW; uniform float uAperture; uniform float uMax; uniform float uMinPx; uniform vec2 uView;\nvarying vec2 vC; varying vec3 vCol; varying float vOn;\nvoid main() {\n  vec4 c = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);\n  float d = min(uMax, uAperture * abs(1.0 - uFocusW / max(c.w, 1e-6))) * uView.y;\n  vOn = (c.w > 0.0 && d >= uMinPx) ? 1.0 : 0.0;\n  vC = position.xy; vCol = aColor;\n  // The quad's corners in pixels around the projected centre (half the diameter), back to clip space.\n  vec2 px = position.xy * 0.5 * d;\n  gl_Position = vec4(c.xy + px / (0.5 * uView) * c.w, 0.0, c.w);\n}", g = "uniform float uGain; uniform float uNight; uniform float uBlades; varying vec2 vC; varying vec3 vCol; varying float vOn;\nvoid main() {\n  if (vOn < 0.5) discard;\n  float h = uBlades > 0.5 ? max(abs(vC.x) * 0.8660254 + abs(vC.y) * 0.5, abs(vC.y)) : length(vC);\n  if (h > 1.0) discard;\n  float body = 1.0 - smoothstep(0.86, 1.0, h);\n  float rim = smoothstep(0.7, 0.93, h) * (1.0 - smoothstep(0.93, 1.0, h));\n  float a = (0.55 * body + 0.6 * rim) * uGain * uNight;\n  gl_FragColor = vec4(vCol * a, 0.0);\n}", _ = class {
	id = "look:bokeh";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new n();
	camera = new l();
	origin = new u();
	uniforms = {
		uFocusW: { value: 1 },
		uAperture: { value: .06 },
		uMax: { value: .09 },
		uMinPx: { value: 6 },
		uView: { value: new s(1, 1) },
		uGain: { value: .35 },
		uNight: { value: 1 },
		uBlades: { value: 6 }
	};
	material = new r({
		vertexShader: h,
		fragmentShader: g,
		uniforms: this.uniforms,
		transparent: !0,
		depthTest: !1,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 201
	});
	mesh;
	lamps;
	fallback;
	lastKey = "";
	v = new o();
	toLocal;
	drawCalls = 0;
	constructor(e, t) {
		this.lamps = e, this.fallback = t;
	}
	setLook(e, t) {
		let n = this.uniforms;
		n.uAperture.value = e.aperture, n.uMax.value = e.max, n.uMinPx.value = e.minPx, n.uGain.value = e.gain, n.uBlades.value = e.blades, n.uNight.value = t, this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = p(e, t), e.on("idle", this.build), this.build();
	}
	onRemove() {
		this.map?.off("idle", this.build), this.mesh?.geometry.dispose(), this.material.dispose(), m(this.renderer), this.renderer = void 0;
	}
	build = () => {
		let n = this.map;
		if (!n) return;
		let r = n.getCenter(), o = `${r.lng.toFixed(3)},${r.lat.toFixed(3)},${n.getTerrain() ? "t" : "f"}`;
		if (o === this.lastKey) return;
		this.lastKey = o;
		let s = f(r, this.origin);
		this.toLocal = s;
		let l = this.lamps.filter((e) => Math.abs(e.lng - r.lng) < .03 && Math.abs(e.lat - r.lat) < .02).slice(0, 4e3);
		if (this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0), this.drawCalls = 0, !l.length) return;
		let d = new c(2, 2), p = new Float32Array(l.length * 3), m = new a(d, this.material, l.length);
		l.forEach((r, i) => {
			let [a, o] = s(r.lng, r.lat), c = (n.queryTerrainElevation?.([r.lng, r.lat]) ?? 0) + r.h;
			m.setMatrixAt(i, new u().makeTranslation(a, o, c));
			let l = new t(e(r.light, this.fallback));
			p.set([
				l.r,
				l.g,
				l.b
			], i * 3);
		}), d.setAttribute("aColor", new i(p, 3)), m.frustumCulled = !1, this.mesh = m, this.scene.add(m), this.drawCalls = 1, n.triggerRepaint();
	};
	render(e, t) {
		let n = this.map, r = this.renderer;
		if (!n || !r || !this.mesh || !this.toLocal || this.uniforms.uNight.value < .02 || t.defaultProjectionData.projectionTransition > .01) return;
		let i = d(this.camera, t, this.origin), a = n.getCenter(), [o, s] = this.toLocal(a.lng, a.lat);
		this.v.set(o, s, n.queryTerrainElevation?.(a) ?? 0, 1).applyMatrix4(i), this.uniforms.uFocusW.value = Math.max(1e-6, this.v.w);
		let c = n.getCanvas();
		this.uniforms.uView.value.set(c.width, c.height), r.resetState(), r.render(this.scene, this.camera);
	}
};
export { _ as BokehLayer };
