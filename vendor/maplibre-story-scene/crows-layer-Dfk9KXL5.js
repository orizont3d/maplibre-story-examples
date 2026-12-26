import { a as e, n as t, o as n } from "./crows-uDfYpaZZ.js";
import { t as r } from "./motion-jNm3kfKg.js";
import { n as i, t as a } from "./anim-clock-CcNz7O9S.js";
import { D as o, Dn as s, On as c, Z as l, b as u, ct as d, dt as f, rn as p, x as m, zt as h } from "./three.module-DNVJTf8V.js";
import { r as g, t as _ } from "./layer-camera-C9k3Ox_L.js";
import { n as v, r as y } from "./renderers-BXDaajMb.js";
import { t as b } from "./gpu-timer-Dr3LW5TU.js";
var x = "\nattribute float aWing;\nattribute float aPhase;\nuniform float uTime;\nuniform float uHz;\nvoid main() {\n  vec3 p = position;\n  // The wing tips (aWing = 1) rise and fall; the body (0) does not.\n  float beat = sin(6.28318530718 * (uHz * uTime + aPhase));\n  // the tips rise and fall, and fold in a little at the top of the beat\n  p.y += aWing * 0.35 * beat;\n  p.x *= 1.0 - 0.12 * aWing * max(beat, 0.0);\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);\n}", S = "\nuniform vec3 uColor;\nvoid main() { gl_FragColor = vec4(uColor, 1.0); }";
function C() {
	let e = [], t = [], n = (n, r, i) => {
		for (let a of [
			n,
			r,
			i
		]) e.push(a[0], a[1], a[2]), t.push(a[3]);
	};
	for (let e of [-1, 1]) {
		let t = [
			0,
			0,
			.14,
			0
		], r = [
			0,
			0,
			-.2,
			0
		], i = [
			e * .2,
			0,
			.12,
			.45
		], a = [
			e * .22,
			0,
			-.2,
			.45
		], o = [
			e * .5,
			0,
			0,
			1
		], s = [
			e * .46,
			0,
			-.2,
			1
		];
		n(t, i, r), n(r, i, a), n(i, o, a), n(a, o, s);
	}
	let r = [
		0,
		.03,
		.44,
		0
	], i = [
		-.05,
		.02,
		.26,
		0
	], a = [
		.05,
		.02,
		.26,
		0
	], o = [
		-.08,
		0,
		0,
		0
	], s = [
		.08,
		0,
		0,
		0
	], c = [
		-.06,
		0,
		-.22,
		0
	], l = [
		.06,
		0,
		-.22,
		0
	], u = [
		-.1,
		0,
		-.42,
		.1
	];
	return n(r, i, a), n(i, o, a), n(a, o, s), n(o, c, s), n(s, c, l), n(c, u, l), n(l, u, [
		.1,
		0,
		-.42,
		.1
	]), {
		v: e,
		wing: t
	};
}
function w() {
	let { v: e, wing: t } = C(), n = new u();
	return n.setAttribute("position", new l(e, 3)), n.setAttribute("aWing", new l(t, 1)), n;
}
var T = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new s();
	camera = new m();
	origin = new h();
	mesh;
	flock = null;
	ground = 0;
	toLocal;
	predator = null;
	start = a();
	still = r();
	paused = !1;
	dummy = new p();
	uniforms = {
		uTime: { value: 0 },
		uHz: { value: 3.2 },
		uColor: { value: new o("#14161b") }
	};
	material = new c({
		vertexShader: x,
		fragmentShader: S,
		uniforms: this.uniforms,
		side: 2
	});
	look;
	anchors;
	home;
	onMove = (e) => {
		this.toLocal && (this.predator = this.toLocal(e.lngLat.lng, e.lngLat.lat));
	};
	onOut = () => {
		this.predator = null;
	};
	constructor(e, t, n, r = "three:crows") {
		this.home = e, this.anchors = t, this.look = n, this.id = r;
	}
	setLook(e, t) {
		let n = e.count !== this.look.count || e.seed !== this.look.seed || e.size !== this.look.size || !!t;
		this.look = e, t && (this.anchors = t), this.uniforms.uColor.value.set(e.color), this.uniforms.uHz.value = e.flapHz, n ? this.build() : this.map?.triggerRepaint();
	}
	setPaused(e) {
		e !== this.paused && (e ? this.pausedAt = a() : this.start += a() - this.pausedAt, this.paused = e, this.map?.triggerRepaint());
	}
	get isPaused() {
		return this.paused;
	}
	pausedAt = 0;
	onAdd(e, t) {
		this.map = e, this.renderer = v(e, t), e.on("mousemove", this.onMove), e.on("mouseout", this.onOut), this.build();
	}
	onRemove() {
		this.map?.off("mousemove", this.onMove), this.map?.off("mouseout", this.onOut), this.mesh?.geometry.dispose(), this.material.dispose(), y(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	build() {
		let e = this.map;
		if (!e) return;
		this.mesh && (this.scene.remove(this.mesh), this.mesh.geometry.dispose()), this.toLocal = g({
			lng: this.home[0],
			lat: this.home[1]
		}, this.origin), this.ground = e.queryTerrainElevation?.(this.home) ?? 0, this.flock = t(this.look, this.anchors);
		let r = w(), i = n(this.look.seed + 7), a = new Float32Array(this.flock.n).map(() => i());
		r.setAttribute("aPhase", new d(a, 1)), this.mesh = new f(r, this.material, Math.max(1, this.flock.n)), this.mesh.count = this.flock.n, this.mesh.frustumCulled = !1, this.uniforms.uColor.value.set(this.look.color), this.uniforms.uHz.value = this.look.flapHz, this.scene.add(this.mesh), this.place(), e.triggerRepaint();
	}
	place() {
		let e = this.flock, t = this.mesh;
		if (!e || !t) return;
		let n = this.dummy, r = this.look.size;
		for (let i = 0; i < e.n; i++) {
			let a = e.pos[i * 3], o = e.pos[i * 3 + 1], s = e.pos[i * 3 + 2] + this.ground;
			n.position.set(a, o, s), n.up.set(0, 0, 1), n.lookAt(a + e.vel[i * 3], o + e.vel[i * 3 + 1], s + e.vel[i * 3 + 2]), n.scale.set(r, r, r), n.updateMatrix(), t.setMatrixAt(i, n.matrix);
		}
		t.instanceMatrix.needsUpdate = !0;
	}
	moving() {
		return !this.paused && (!this.still || i());
	}
	render(t, n) {
		let r = this.map;
		if (!(!this.renderer || !this.mesh || !r || r.getZoom() < this.look.minZoom) && !(n.defaultProjectionData.projectionTransition > .01)) {
			if (this.moving()) {
				let t = i() ? a() : a() - this.start, n = !i() && this.look.predator ? this.predator : null;
				this.flock = e(this.look, this.anchors, t, this.flock, n), this.place(), this.uniforms.uTime.value = t;
			}
			b(this.renderer.getContext(), this.id, () => _(this.renderer, this.scene, this.camera, n, this.origin)), this.moving() && r.triggerRepaint();
		}
	}
};
export { T as CrowsLayer, C as birdTriangles };
