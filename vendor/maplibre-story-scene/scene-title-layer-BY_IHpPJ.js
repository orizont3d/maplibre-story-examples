import { n as e } from "./scene-title-BEKOWFC9.js";
import { Dn as t, En as n, Ht as r, S as i, Vt as a, un as o, x as s, zt as c } from "./three.module-DNVJTf8V.js";
import { r as l, t as u } from "./layer-camera-C9k3Ox_L.js";
import { n as d, r as f } from "./renderers-BXDaajMb.js";
var p = class {
	id = "three:scene-title";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new t();
	camera = new s();
	origin = new c();
	mesh;
	text;
	look;
	color;
	constructor(e, t, n) {
		this.text = e, this.look = t, this.color = n;
	}
	set(e, t, n) {
		this.text = e, this.look = t, this.color = n, this.build();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = d(e, t), this.build();
	}
	onRemove() {
		this.dispose(), f(this.renderer), this.renderer = void 0;
	}
	dispose() {
		if (!this.mesh) return;
		this.scene.remove(this.mesh), this.mesh.geometry.dispose();
		let e = this.mesh.material;
		e.map?.dispose(), e.dispose(), this.mesh = void 0;
	}
	build() {
		let t = this.map;
		if (!t) return;
		this.dispose();
		let s = "900 461px \"Arial Narrow\", \"Roboto Condensed\", Inter, system-ui, sans-serif", c = document.createElement("canvas").getContext("2d");
		c.font = s;
		let u = Math.max(64, Math.ceil(c.measureText(this.text).width * this.look.condense) + 40), d = document.createElement("canvas");
		d.width = u, d.height = 512;
		let f = d.getContext("2d");
		f.font = s, f.fillStyle = this.color, f.textBaseline = "alphabetic", f.setTransform(this.look.condense, 0, 0, 1, 20, 0), this.look.halo && (f.strokeStyle = this.look.halo, f.lineWidth = 35.84, f.lineJoin = "round", f.strokeText(this.text, 0, 440.32)), f.fillText(this.text, 0, 440.32);
		let p = new i(d);
		p.colorSpace = n;
		let m = this.look.height, h = m * u / 512, g = new o(h, m).translate(0, m / 2, 0).rotateX(Math.PI / 2);
		this.mesh = new a(g, new r({
			map: p,
			transparent: !0,
			opacity: this.look.opacity,
			depthWrite: !1,
			side: 2
		}));
		let _ = t.getCenter();
		l(_, this.origin);
		let v = e(t.getBearing(), this.look.distance), y = t.queryTerrainElevation?.(((e, t) => [_.lng + e / (111320 * Math.cos(_.lat * Math.PI / 180)), _.lat + t / 111320])(v.x, v.y)) ?? 0;
		this.mesh.position.set(v.x, v.y, y), this.mesh.rotation.z = v.rot, this.mesh.frustumCulled = !1, this.scene.add(this.mesh), t.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.mesh && (t.defaultProjectionData.projectionTransition > .01 || u(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { p as SceneTitleLayer };
