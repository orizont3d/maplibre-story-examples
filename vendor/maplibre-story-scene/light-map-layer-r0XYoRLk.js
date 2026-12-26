import { r as e } from "./street-lamps-DQpFnGTe.js";
import { D as t, Dn as n, On as r, ct as i, dt as a, hn as o, nr as s, un as c, x as l, zt as u } from "./three.module-DNVJTf8V.js";
import { r as d, t as f } from "./layer-camera-C9k3Ox_L.js";
import { n as p, r as m } from "./renderers-BXDaajMb.js";
var h = "attribute vec3 aColor; varying vec2 vC; varying vec3 vCol;\nvoid main() { vC = position.xy; vCol = aColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }", g = "uniform float uGain; uniform float uNight; varying vec2 vC; varying vec3 vCol;\nvoid main() { float r2 = dot(vC, vC); if (r2 > 1.0) discard; float k = uGain * uNight * exp(-4.0 * r2); if (k < 0.004) discard; gl_FragColor = vec4(vCol * k, 1.0); }", _ = class {
	id = "look:light-map";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new n();
	camera = new l();
	origin = new u();
	uniforms = {
		uGain: { value: .55 },
		uNight: { value: 1 }
	};
	material = new r({
		vertexShader: h,
		fragmentShader: g,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		blending: 5,
		blendEquation: 104,
		blendSrc: 201,
		blendDst: 201
	});
	mesh;
	lamps;
	look;
	fallback;
	lastKey = "";
	drawCalls = 0;
	constructor(e, t, n) {
		this.lamps = e, this.look = t, this.fallback = n;
	}
	setLook(e, t, n) {
		let r = e.radius !== this.look.radius || t !== this.fallback;
		this.look = e, this.fallback = t, this.uniforms.uGain.value = e.gain, this.uniforms.uNight.value = n, r && (this.lastKey = "", this.build()), this.map?.triggerRepaint();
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
		let r = n.getCenter(), l = `${r.lng.toFixed(3)},${r.lat.toFixed(3)},${n.getTerrain() ? "t" : "f"}`;
		if (l === this.lastKey) return;
		this.lastKey = l;
		let f = d(r, this.origin), p = this.lamps.filter((e) => Math.abs(e.lng - r.lng) < .06 && Math.abs(e.lat - r.lat) < .04).slice(0, 2e4);
		if (this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0), this.drawCalls = 0, !p.length) return;
		let m = new c(2, 2), h = new Float32Array(p.length * 3), g = new a(m, this.material, p.length), _ = this.look.radius;
		p.forEach((r, i) => {
			let [a, c] = f(r.lng, r.lat), l = (n.queryTerrainElevation?.([r.lng, r.lat]) ?? 0) + .3;
			g.setMatrixAt(i, new u().compose(new s(a, c, l), new o(), new s(_, _, 1)));
			let d = new t(e(r.light, this.fallback));
			h.set([
				d.r,
				d.g,
				d.b
			], i * 3);
		}), m.setAttribute("aColor", new i(h, 3)), g.frustumCulled = !1, this.mesh = g, this.scene.add(g), this.drawCalls = 1, n.triggerRepaint();
	};
	render(e, t) {
		!this.renderer || !this.mesh || this.uniforms.uNight.value < .02 || t.defaultProjectionData.projectionTransition > .01 || f(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { _ as LightMapLayer };
