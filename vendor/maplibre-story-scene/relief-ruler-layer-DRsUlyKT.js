import { Dn as e, Et as t, Ot as n, Z as r, b as i, x as a, zt as o } from "./three.module-DNVJTf8V.js";
import { r as s, t as c } from "./layer-camera-Bt6SLn8n.js";
import { n as l, r as u } from "./renderers-B4sAkyYO.js";
function d(e, t, n = 500, r = 100) {
	let i = [
		0,
		0,
		t,
		0,
		0,
		t + n * e
	];
	for (let a = 0; a <= n; a += r) {
		let r = t + a * e, o = a === 0 || a === n ? 60 : 30;
		i.push(-o, 0, r, o, 0, r);
	}
	return i;
}
var f = class {
	id = "three:relief-ruler";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new e();
	camera = new a();
	origin = new o();
	line;
	mat = new t({
		color: "#ffffff",
		transparent: !0,
		opacity: .55,
		depthWrite: !1
	});
	onAdd(e, t) {
		this.map = e, this.renderer = l(e, t), e.on("moveend", this.build), e.on("terrain", this.build), this.build();
	}
	onRemove() {
		this.map?.off("moveend", this.build), this.map?.off("terrain", this.build), this.line?.geometry.dispose(), this.mat.dispose(), u(this.renderer), this.renderer = void 0;
	}
	build = () => {
		let e = this.map;
		if (!e) return;
		this.line &&= (this.scene.remove(this.line), this.line.geometry.dispose(), void 0);
		let t = e.getTerrain();
		if (!t) return;
		let a = e.getCenter();
		s(a, this.origin);
		let o = new i();
		o.setAttribute("position", new r(d(t.exaggeration ?? 1, e.queryTerrainElevation?.(a) ?? 0), 3)), this.line = new n(o, this.mat), this.line.frustumCulled = !1, this.scene.add(this.line), e.triggerRepaint();
	};
	render(e, t) {
		this.renderer && this.line && (t.defaultProjectionData.projectionTransition > .01 || c(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { f as ReliefRulerLayer };
