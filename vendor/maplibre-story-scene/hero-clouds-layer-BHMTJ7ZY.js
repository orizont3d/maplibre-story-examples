import { i as e } from "./ez-trees-B1N_HW6N.js";
import { t } from "./anim-clock-CYCznRoQ.js";
import { D as n, Dn as r, Ht as i, Vt as a, nr as o, rt as s, un as c, x as l, zt as u } from "./three.module-DNVJTf8V.js";
import { r as d, t as f } from "./layer-camera-Bt6SLn8n.js";
import { n as p, r as m } from "./renderers-B4sAkyYO.js";
import { n as h } from "./cloud-sprites-CNPRP-h3.js";
var g = 250, _ = {
	count: 12,
	near: 1200,
	far: 3e3,
	low: 60,
	high: 160,
	size: [260, 560],
	spread: 70,
	drift: 10,
	opacity: .45
};
function v(t, n = _) {
	let r = [];
	for (let i = 0; i < n.count; i++) {
		let a = (t + (e(i, 1, 12) - .5) * 2 * n.spread) * Math.PI / 180, o = n.near + (n.far - n.near) * e(i, 2, 12), s = n.size[0] + (n.size[1] - n.size[0]) * e(i, 3, 12);
		r.push({
			x: Math.sin(a) * o,
			y: Math.cos(a) * o,
			z: n.low + (n.high - n.low) * e(i, 4, 12),
			w: s,
			h: s * (.35 + .2 * e(i, 5, 12)),
			phase: e(i, 6, 12)
		});
	}
	return r;
}
var y = class {
	id = "three:hero-clouds";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new r();
	camera = new l();
	origin = new u();
	group = new s();
	mat = new i({
		transparent: !0,
		depthWrite: !1,
		side: 2,
		opacity: _.opacity,
		color: "#ffffff"
	});
	places = [];
	meshes = [];
	centre;
	bearing;
	look;
	constructor(e, t, n = _) {
		this.centre = e, this.bearing = t, this.look = n, this.scene.add(this.group);
	}
	setTint(e, t) {
		this.mat.color.set(e).lerp(new n("#ffffff"), .4 + .5 * Math.max(0, Math.min(1, t))), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = p(e, t), d(this.centre, this.origin), this.mat.map = h(256, 12), this.mat.needsUpdate = !0, this.places = v(this.bearing, this.look);
		let n = new c(1, 1), r = -this.bearing * Math.PI / 180;
		for (let e of this.places) {
			let t = new a(n, this.mat);
			t.rotation.set(Math.PI / 2, 0, 0), t.rotateOnWorldAxis(new o(0, 0, 1), r), t.scale.set(e.w, e.h, 1), t.position.set(e.x, e.y, e.z), t.frustumCulled = !1, this.group.add(t), this.meshes.push(t);
		}
	}
	onRemove() {
		this.meshes.forEach((e) => this.group.remove(e)), this.mat.map?.dispose(), this.mat.dispose(), m(this.renderer), this.renderer = void 0;
	}
	render(e, n) {
		if (!this.renderer || !this.mat.map || n.defaultProjectionData.projectionTransition > .01) return;
		let r = t(), i = this.bearing * Math.PI / 180, a = Math.cos(i), o = -Math.sin(i), s = 2 * this.look.spread * 30;
		this.meshes.forEach((e, t) => {
			let n = this.places[t], i = ((n.phase * s + r * this.look.drift) % s + s) % s - s / 2;
			e.position.set(n.x + a * i, n.y + o * i, n.z);
		}), f(this.renderer, this.scene, this.camera, n, this.origin);
	}
};
export { g as HERO_CLOUDS_BEARING, y as HeroCloudsLayer };
