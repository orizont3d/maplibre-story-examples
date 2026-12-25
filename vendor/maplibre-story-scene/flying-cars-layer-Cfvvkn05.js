import { t as e } from "./globe-math-Cbq0OgZm.js";
import { Dn as t, hn as n, nr as r, x as i, zt as a } from "./three.module-DNVJTf8V.js";
import { i as o, r as s, t as c } from "./layer-camera-Bt6SLn8n.js";
import { n as l, r as u } from "./renderers-B4sAkyYO.js";
import { bloomSources as d } from "./bloom-layer-B7wWGm-r.js";
import { t as f } from "./flying-car-model-CdjWo56T.js";
var p = 24, m = class {
	id = "three:flying-cars";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new t();
	camera = new i();
	origin = new a();
	parts;
	cars = [];
	mtx = new a();
	q = new n();
	pos = new r();
	one = new r(1, 1, 1);
	zAxis = new r(0, 0, 1);
	bloomSource;
	lastMoment = "";
	moment;
	constructor(e = () => null) {
		this.moment = e, this.parts = f(p), this.scene.add(this.parts.ground, this.parts.body);
	}
	set(e) {
		this.cars = e.slice(0, p), this.place(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = l(e, t), this.bloomSource = {
			scene: this.scene,
			origin: this.origin
		}, d.add(this.bloomSource);
	}
	onRemove() {
		this.bloomSource && d.delete(this.bloomSource), this.parts.dispose(), u(this.renderer), this.renderer = void 0;
	}
	place() {
		let e = this.map, { body: t, ground: n, hover: r } = this.parts;
		if (!e) return;
		let i = s(e.getCenter(), this.origin);
		this.cars.forEach((a, o) => {
			let [s, c] = i(a.lng, a.lat), l = e.queryTerrainElevation?.([a.lng, a.lat]) ?? 0;
			this.q.setFromAxisAngle(this.zAxis, Math.PI / 2 - a.bearing * Math.PI / 180);
			let u = a.scale ?? 1;
			this.one.set(u, u, u), t.setMatrixAt(o, this.mtx.compose(this.pos.set(s, c, l + a.alt), this.q, this.one)), n.setMatrixAt(o, this.mtx.compose(this.pos.set(s, c, l + .08), this.q, this.one)), r.setX(o, Math.max(0, a.alt));
		}), t.count = n.count = this.cars.length, t.instanceMatrix.needsUpdate = n.instanceMatrix.needsUpdate = !0, r.needsUpdate = !0;
		let a = this.moment();
		a && a.key !== this.lastMoment && (this.lastMoment = a.key, this.parts.setMoment(a));
	}
	render(t, n) {
		this.renderer && this.map && this.cars.length && (n.defaultProjectionData.projectionTransition > .01 || (this.place(), o(this.camera, n, this.origin), this.parts.setCamera(...e(this.camera.projectionMatrixInverse.elements)), c(this.renderer, this.scene, this.camera, n, this.origin)));
	}
};
export { m as FlyingCarsLayer };
