import { n as e, r as t } from "./flags--gwdGs9O.js";
import { t as n } from "./motion-jNm3kfKg.js";
import { n as r, t as i } from "./anim-clock-CcNz7O9S.js";
import { D as a, Dn as o, Ht as s, On as c, ct as l, dt as u, j as d, un as f, x as p, zt as m } from "./three.module-DNVJTf8V.js";
import { r as h, t as g } from "./layer-camera-C9k3Ox_L.js";
import { n as _, r as v } from "./renderers-BXDaajMb.js";
var y = "\nattribute float aPhase;\nuniform float uTime;\nuniform float uStand;\nuniform float uRipple;\nuniform float uSpeed;\nvarying float vShade;\nvoid main() {\n  vec3 p = position;\n  float u = p.x;\n  float wave = sin(u * 9.0 - uTime * uSpeed * 6.2832 + aPhase) * uRipple * u;\n  float hang = 1.0 - uStand;\n  vec3 q = vec3(u * (1.0 - 0.75 * hang), wave * 0.35, p.z - hang * u * 0.9);\n  vShade = 0.75 + 0.25 * cos(u * 9.0 - uTime * uSpeed * 6.2832 + aPhase);\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(q, 1.0);\n}", b = "\nuniform vec3 uColor;\nvarying float vShade;\nvoid main() { gl_FragColor = vec4(uColor * vShade, 1.0); }", x = class {
	id = "three:flags";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new o();
	camera = new p();
	origin = new m();
	poles;
	cloths;
	uniforms = {
		uTime: { value: 0 },
		uStand: { value: 0 },
		uRipple: { value: 0 },
		uSpeed: { value: 0 },
		uColor: { value: new a("#d6453d") }
	};
	clothMat = new c({
		vertexShader: y,
		fragmentShader: b,
		uniforms: this.uniforms,
		side: 2
	});
	poleMat = new s({ color: "#8a8f98" });
	list;
	look;
	color;
	angle = 0;
	constructor(e, t, n) {
		this.list = e, this.look = t, this.color = n;
	}
	setWind(n) {
		let r = t(n?.kmh ?? null);
		this.uniforms.uStand.value = r.stand, this.uniforms.uRipple.value = r.ripple, this.uniforms.uSpeed.value = r.speed;
		let i = n ? e(n.from) : 0;
		i !== this.angle && (this.angle = i, this.build()), this.map?.triggerRepaint();
	}
	setLook(e, t) {
		let n = e.size !== this.look.size || e.pole !== this.look.pole;
		this.look = e, this.color = t, this.uniforms.uColor.value.set(t), n && this.build(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = _(e, t), this.uniforms.uColor.value.set(this.color), this.build();
	}
	onRemove() {
		for (let e of [this.poles, this.cloths]) e?.geometry.dispose();
		this.clothMat.dispose(), this.poleMat.dispose(), v(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = this.map;
		if (!e || !this.list.length) return;
		for (let e of [this.poles, this.cloths]) e && (this.scene.remove(e), e.geometry.dispose());
		let t = this.list[0], n = h({
			lng: t.lng,
			lat: t.lat
		}, this.origin), r = this.look.size, i = this.list.length, a = 1.5 * r, o = 1 * r, s = new d(.06 * r, .08 * r, 1, 6).rotateX(Math.PI / 2).translate(0, 0, .5), c = new f(1, 1, 16, 4).rotateX(Math.PI / 2).translate(.5, 0, -.5), p = new Float32Array(i);
		this.poles = new u(s, this.poleMat, i), this.cloths = new u(c, this.clothMat, i);
		let g = new m();
		this.list.forEach((t, r) => {
			let [i, s] = n(t.lng, t.lat), c = e.queryTerrainElevation?.([t.lng, t.lat]) ?? 0, l = t.h ?? this.look.pole;
			this.poles.setMatrixAt(r, g.makeTranslation(i, s, c).multiply(new m().makeScale(1, 1, l))), this.cloths.setMatrixAt(r, g.makeTranslation(i, s, c + l).multiply(new m().makeRotationZ(this.angle)).multiply(new m().makeScale(a, a, o))), p[r] = r * 2.399 % 6.283;
		}), c.setAttribute("aPhase", new l(p, 1));
		for (let e of [this.poles, this.cloths]) e.frustumCulled = !1, e.instanceMatrix.needsUpdate = !0, this.scene.add(e);
		e.triggerRepaint();
	}
	still = n();
	frozen() {
		return this.still && !r();
	}
	render(e, t) {
		!this.renderer || !this.cloths || !this.map || this.map.getZoom() < 14 || t.defaultProjectionData.projectionTransition > .01 || (this.uniforms.uTime.value = this.frozen() ? 0 : i(), g(this.renderer, this.scene, this.camera, t, this.origin), this.uniforms.uSpeed.value > 0 && !this.frozen() && this.map.triggerRepaint());
	}
};
export { x as FlagsLayer };
