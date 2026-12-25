import { n as e } from "./sensor-spheres-BOoxSQFv.js";
import { B as t, Dn as n, Fn as r, Ut as i, dt as a, f as o, x as s, zt as c } from "./three.module-DNVJTf8V.js";
import { r as l, t as u } from "./layer-camera-Bt6SLn8n.js";
import { n as d, r as f } from "./renderers-B4sAkyYO.js";
var p = class {
	id = "three:sensor-spheres";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new n();
	camera = new s();
	origin = new c();
	balls;
	mat = new i({
		color: "#ffffff",
		transparent: !0,
		opacity: .42,
		depthWrite: !1
	});
	sensors;
	look;
	constructor(e, n) {
		this.sensors = e, this.look = n;
		let r = new t("#ffffff", 1.2);
		r.position.set(-.4, -.5, 1), this.scene.add(r, new o("#ffffff", 1));
	}
	setLook(e) {
		this.look = e, this.build();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = d(e, t), e.on("moveend", this.build), this.build();
	}
	onRemove() {
		this.map?.off("moveend", this.build), this.balls?.geometry.dispose(), this.mat.dispose(), f(this.renderer), this.renderer = void 0;
	}
	build = () => {
		let t = this.map;
		if (!t) return;
		this.balls &&= (this.scene.remove(this.balls), this.balls.geometry.dispose(), void 0), this.mat.opacity = this.look.opacity;
		let n = this.sensors.map((t) => ({
			s: t,
			r: e(t.pm25, this.look)
		})).filter((e) => e.r !== null);
		if (!n.length) return;
		let i = l(t.getCenter(), this.origin);
		this.balls = new a(new r(1, 24, 16), this.mat, n.length);
		let o = new c();
		n.forEach(({ s: e, r: n }, r) => {
			let [a, s] = i(e.lng, e.lat), l = t.queryTerrainElevation?.([e.lng, e.lat]) ?? 0;
			this.balls.setMatrixAt(r, o.makeTranslation(a, s, l + 4 + n).multiply(new c().makeScale(n, n, n)));
		}), this.balls.frustumCulled = !1, this.scene.add(this.balls), t.triggerRepaint();
	};
	render(e, t) {
		this.renderer && this.balls && (t.defaultProjectionData.projectionTransition > .01 || u(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { p as SensorSpheresLayer };
