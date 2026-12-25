import { a as e, n as t } from "./shape-reveal-DFsrslca.js";
import { Dn as n, Ht as r, Vt as i, b as a, jn as o, tr as s, x as c, y as l, zt as u } from "./three.module-DNVJTf8V.js";
import { r as d, t as f } from "./layer-camera-Bt6SLn8n.js";
import { n as p, r as m } from "./renderers-B4sAkyYO.js";
var h = 2e4, g = class {
	id = "look:shape-reveal";
	type = "custom";
	renderingMode = "3d";
	renderer;
	scene = new n();
	camera = new c();
	origin = new u();
	material = new r({
		color: "#05070b",
		transparent: !0,
		opacity: 0,
		depthTest: !1,
		depthWrite: !1,
		side: 2
	});
	mesh = new i(new a(), this.material);
	ring = [];
	ground = 0;
	scale = -1;
	drawCalls = 1;
	ringLngLat;
	constructor(e) {
		this.ringLngLat = e, this.mesh.frustumCulled = !1, this.mesh.renderOrder = 999, this.scene.add(this.mesh);
	}
	onAdd(e, t) {
		this.renderer = p(e, t);
		let n = this.ringLngLat.length, r = [this.ringLngLat.reduce((e, t) => e + t[0], 0) / n, this.ringLngLat.reduce((e, t) => e + t[1], 0) / n], i = d(r, this.origin);
		this.ring = this.ringLngLat.map(([e, t]) => i(e, t)), this.ground = e.queryTerrainElevation?.(r) ?? 0;
	}
	onRemove() {
		this.mesh.geometry.dispose(), this.material.dispose(), m(this.renderer), this.renderer = void 0;
	}
	build(e) {
		let n = t(this.ring, e).map(([e, t]) => new s(e, t));
		n.length > 1 && n[0].equals(n[n.length - 1]) && n.pop();
		let r = [
			new s(-2e4, -2e4),
			new s(h, -2e4),
			new s(h, h),
			new s(-2e4, h)
		], i = o.triangulateShape(r, [n]), c = [...r, ...n], u = new Float32Array(c.length * 3);
		c.forEach((e, t) => u.set([
			e.x,
			e.y,
			this.ground
		], t * 3));
		let d = new a();
		d.setAttribute("position", new l(u, 3)), d.setIndex(i.flat()), this.mesh.geometry.dispose(), this.mesh.geometry = d;
	}
	render(t, n) {
		let r = e();
		if (!this.renderer || !r || r.opacity <= .002 || this.ring.length < 3 || n.defaultProjectionData.projectionTransition > .01) return;
		let i = Math.round(r.scale * 100) / 100;
		i !== this.scale && (this.scale = i, this.build(i)), this.material.color.set(r.color), this.material.opacity = r.opacity, f(this.renderer, this.scene, this.camera, n, this.origin);
	}
};
export { g as ShapeRevealLayer };
