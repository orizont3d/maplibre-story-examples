import { Dn as e, Et as t, Ot as n, Z as r, b as i, x as a, zt as o } from "./three.module-DNVJTf8V.js";
import { r as s, t as c } from "./layer-camera-C9k3Ox_L.js";
import { n as l, r as u } from "./renderers-BXDaajMb.js";
import { n as d } from "./grid-cage-BB218Evx.js";
var f = class {
	id = "three:grid-cage";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new e();
	camera = new a();
	origin = new o();
	lines;
	mat = new t({
		transparent: !0,
		depthWrite: !1
	});
	look;
	constructor(e) {
		this.look = e, this.mat.color.set(e.color), this.mat.opacity = e.opacity;
	}
	setLook(e) {
		this.look = e, this.mat.color.set(e.color), this.mat.opacity = e.opacity, this.build();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = l(e, t), e.on("moveend", this.build), e.on("terrain", this.build), this.build();
	}
	onRemove() {
		this.map?.off("moveend", this.build), this.map?.off("terrain", this.build), this.lines?.geometry.dispose(), this.mat.dispose(), u(this.renderer), this.renderer = void 0;
	}
	build = () => {
		let e = this.map;
		if (!e) return;
		this.lines &&= (this.scene.remove(this.lines), this.lines.geometry.dispose(), void 0);
		let t = e.getCenter();
		s(t, this.origin);
		let a = e.queryTerrainElevation?.(t) ?? 0, o = new i();
		o.setAttribute("position", new r(d(this.look, a), 3)), this.lines = new n(o, this.mat), this.lines.frustumCulled = !1, this.scene.add(this.lines), e.triggerRepaint();
	};
	render(e, t) {
		this.renderer && this.lines && (t.defaultProjectionData.projectionTransition > .01 || c(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { f as GridCageLayer };
