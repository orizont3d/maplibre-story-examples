import { n as e, r as t } from "./pulses-DH60MAuh.js";
import { t as n } from "./motion-jNm3kfKg.js";
import { n as r, t as i } from "./anim-clock-CcNz7O9S.js";
import { D as a, Dn as o, On as s, ct as c, dt as l, un as u, x as d, zt as f } from "./three.module-DNVJTf8V.js";
import { r as p, t as m } from "./layer-camera-C9k3Ox_L.js";
import { n as h, r as g } from "./renderers-BXDaajMb.js";
var _ = "\nattribute float aAge;\nvarying vec2 vUv;\nvarying float vAge;\nvoid main() { vUv = position.xy; vAge = aAge; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }", v = "\nuniform vec3 uColor;\nuniform float uLife;\nvarying vec2 vUv;\nvarying float vAge;\nvoid main() {\n  float d = length(vUv);               // 0 at the station, 1 at the pulse's reach\n  float k = clamp(vAge / uLife, 0.0, 1.0);\n  float r = sqrt(k);                   // fast out, slowing\n  float ring = smoothstep(0.08, 0.0, abs(d - r)) * (1.0 - k) * (1.0 - k);\n  float flash = smoothstep(0.25, 0.0, d) * smoothstep(0.25, 0.0, k);\n  float dot = smoothstep(0.06, 0.03, d) * 0.6;\n  float a = max(max(ring, flash), dot);\n  if (a < 0.01) discard;\n  gl_FragColor = vec4(uColor * a, a);\n}", y = class {
	id = "three:pulses";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new o();
	camera = new d();
	origin = new f();
	mesh;
	ages;
	times;
	uniforms = {
		uColor: { value: new a("#ffd166") },
		uLife: { value: 50 }
	};
	material = new s({
		vertexShader: _,
		fragmentShader: v,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 2,
		side: 2
	});
	data;
	look;
	clock = 0;
	anchor = i();
	constructor(e, n, r) {
		this.data = e, this.look = n, this.times = e.stations.map((e) => t(e.d)), this.uniforms.uColor.value.set(r);
	}
	setClock(e) {
		e !== this.clock && (this.clock = e, this.anchor = i(), this.map?.triggerRepaint());
	}
	setLook(e, t) {
		let n = e.radius !== this.look.radius || e.size !== this.look.size;
		this.look = e, this.uniforms.uColor.value.set(t), this.uniforms.uLife.value = e.life, n && this.build();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = h(e, t), this.uniforms.uLife.value = this.look.life, this.build();
	}
	onRemove() {
		this.mesh?.geometry.dispose(), this.material.dispose(), g(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = this.data.stations;
		if (!this.map || !e.length) return;
		this.mesh && (this.scene.remove(this.mesh), this.mesh.geometry.dispose());
		let t = p({
			lng: e[0].at[0],
			lat: e[0].at[1]
		}, this.origin), n = this.look.radius * this.look.size, r = new u(2, 2);
		this.ages = new c(new Float32Array(e.length).fill(1e6), 1), r.setAttribute("aAge", this.ages), this.mesh = new l(r, this.material, e.length);
		let i = new f();
		e.forEach((e, r) => {
			let [a, o] = t(e.at[0], e.at[1]);
			this.mesh.setMatrixAt(r, i.makeTranslation(a, o, 2).multiply(new f().makeScale(n, n, 1)));
		}), this.mesh.frustumCulled = !1, this.scene.add(this.mesh), this.map.triggerRepaint();
	}
	still = n();
	frozen() {
		return this.still && !r();
	}
	render(t, n) {
		if (!this.renderer || !this.mesh || !this.ages || !this.map || this.map.getZoom() < 11 || n.defaultProjectionData.projectionTransition > .01) return;
		let r = this.frozen() ? this.clock : (this.clock + (i() - this.anchor) * this.look.speed) % 86400, a = this.ages.array;
		for (let t = 0; t < this.times.length; t++) a[t] = e(this.times[t], r);
		this.ages.needsUpdate = !0, m(this.renderer, this.scene, this.camera, n, this.origin), this.frozen() || this.map.triggerRepaint();
	}
};
export { y as PulsesLayer };
