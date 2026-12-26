import { Dn as e, Et as t, Ot as n, Z as r, b as i, x as a, zt as o } from "./three.module-DNVJTf8V.js";
import { r as s, t as c } from "./layer-camera-C9k3Ox_L.js";
import { n as l, r as u, t as d } from "./renderers-BXDaajMb.js";
function f(e, t, n) {
	let r = Math.floor(e / t), i = [], a = [], o = /* @__PURE__ */ new Map();
	for (let e = -r; e <= r; e++) for (let a = -r; a <= r; a++) {
		let r = n(a * t, e * t);
		r !== null && (o.set(`${a},${e}`, i.length / 3), i.push(a * t, e * t, r));
	}
	for (let [e, t] of o) {
		let [n, r] = e.split(",").map(Number), i = o.get(`${n + 1},${r}`), s = o.get(`${n},${r + 1}`);
		i !== void 0 && a.push(t, i), s !== void 0 && a.push(t, s);
	}
	return {
		pos: i,
		idx: a
	};
}
var p = class {
	id = "three:wireframe";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new e();
	camera = new a();
	origin = new o();
	lines;
	look;
	constructor(e) {
		this.look = e;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = l(e, t), e.on("moveend", this.rebuild), this.rebuild();
	}
	onRemove() {
		this.map?.off("moveend", this.rebuild), d(this.scene), u(this.renderer), this.renderer = void 0;
	}
	setLook(e) {
		this.look = e, this.rebuild();
	}
	rebuild = () => {
		let e = this.map;
		if (!e) return;
		let a = e.getCenter();
		s(a, this.origin);
		let o = 111320 * Math.cos(a.lat * Math.PI / 180), c = (t, n) => e.getTerrain() ? e.queryTerrainElevation([a.lng + t / o, a.lat + n / 111320]) : 0, { pos: l, idx: u } = f(this.look.radius, this.look.spacing, (e, t) => {
			let n = c(e, t);
			return n === null ? null : n + .5;
		});
		this.lines && (this.scene.remove(this.lines), this.lines.geometry.dispose(), this.lines.material.dispose());
		let d = new i();
		d.setAttribute("position", new r(l, 3)), d.setIndex(u), this.lines = new n(d, new t({
			color: this.look.color,
			transparent: !0,
			opacity: .7
		})), this.lines.frustumCulled = !1, this.scene.add(this.lines), e.triggerRepaint();
	};
	render(e, t) {
		this.renderer && this.lines && (t.defaultProjectionData.projectionTransition > .01 || c(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { p as WireframeLayer };
