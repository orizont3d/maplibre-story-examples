import { n as e } from "./gloss-spheres-B0h1UgJj.js";
import { B as t, Dn as n, Fn as r, Kt as i, Ut as a, Vt as o, at as s, dn as c, dt as l, qt as u, rn as d, t as f, v as p, x as m, zt as h } from "./three.module-DNVJTf8V.js";
import { r as g, t as _ } from "./layer-camera-C9k3Ox_L.js";
import { n as v, r as y } from "./renderers-BXDaajMb.js";
var b = class extends n {
	constructor() {
		super(), this.name = "RoomEnvironment", this.position.y = -3.5;
		let e = new p();
		e.deleteAttribute("uv");
		let t = new u({ side: 1 }), n = new u(), r = new c(16777215, 900, 28, 2);
		r.position.set(.418, 16.199, .3), this.add(r);
		let i = new o(e, t);
		i.position.set(-.757, 13.219, .717), i.scale.set(31.713, 28.305, 28.591), this.add(i);
		let a = new l(e, n, 6), s = new d();
		s.position.set(-10.906, 2.009, 1.846), s.rotation.set(0, -.195, 0), s.scale.set(2.328, 7.905, 4.651), s.updateMatrix(), a.setMatrixAt(0, s.matrix), s.position.set(-5.607, -.754, -.758), s.rotation.set(0, .994, 0), s.scale.set(1.97, 1.534, 3.955), s.updateMatrix(), a.setMatrixAt(1, s.matrix), s.position.set(6.167, .857, 7.803), s.rotation.set(0, .561, 0), s.scale.set(3.927, 6.285, 3.687), s.updateMatrix(), a.setMatrixAt(2, s.matrix), s.position.set(-2.017, .018, 6.124), s.rotation.set(0, .333, 0), s.scale.set(2.002, 4.566, 2.064), s.updateMatrix(), a.setMatrixAt(3, s.matrix), s.position.set(2.291, -.756, -2.621), s.rotation.set(0, -.286, 0), s.scale.set(1.546, 1.552, 1.496), s.updateMatrix(), a.setMatrixAt(4, s.matrix), s.position.set(-2.193, -.369, -5.547), s.rotation.set(0, .516, 0), s.scale.set(3.875, 3.487, 2.986), s.updateMatrix(), a.setMatrixAt(5, s.matrix), this.add(a);
		let f = new o(e, x(50));
		f.position.set(-16.116, 14.37, 8.208), f.scale.set(.1, 2.428, 2.739), this.add(f);
		let m = new o(e, x(50));
		m.position.set(-16.109, 18.021, -8.207), m.scale.set(.1, 2.425, 2.751), this.add(m);
		let h = new o(e, x(17));
		h.position.set(14.904, 12.198, -1.832), h.scale.set(.15, 4.265, 6.331), this.add(h);
		let g = new o(e, x(43));
		g.position.set(-.462, 8.89, 14.52), g.scale.set(4.38, 5.441, .088), this.add(g);
		let _ = new o(e, x(20));
		_.position.set(3.235, 11.486, -12.541), _.scale.set(2.5, 2, .1), this.add(_);
		let v = new o(e, x(100));
		v.position.set(0, 20, 0), v.scale.set(1, .1, 1), this.add(v);
	}
	dispose() {
		let e = /* @__PURE__ */ new Set();
		this.traverse((t) => {
			t.isMesh && (e.add(t.geometry), e.add(t.material));
		});
		for (let t of e) t.dispose();
	}
};
function x(e) {
	return new a({
		color: 0,
		emissive: 16777215,
		emissiveIntensity: e
	});
}
var S = class {
	id = "three:gloss";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new n();
	camera = new m();
	origin = new h();
	balls;
	mat = new i({
		color: "#ff5fa8",
		roughness: .18,
		metalness: 0,
		clearcoat: 1,
		clearcoatRoughness: .06
	});
	look;
	layers;
	constructor(e, n, r) {
		this.look = e, this.layers = r, this.mat.color.set(n);
		let i = new t("#ffffff", 2.2);
		i.position.set(-.6, -.4, 1), this.scene.add(i, new s("#ffffff", "#555566", .6));
	}
	setLook(e, t) {
		this.look = e, this.mat.color.set(t), this.rebuild();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = v(e, t);
		let n = new f(this.renderer);
		this.scene.environment = n.fromScene(new b(), .04).texture, n.dispose(), e.on("idle", this.rebuild), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.rebuild), this.balls?.geometry.dispose(), this.mat.dispose(), this.scene.environment?.dispose(), y(this.renderer), this.renderer = void 0;
	}
	rebuild = () => {
		let t = this.map;
		if (!t) return;
		let n = this.layers().filter((e) => t.getLayer(e)), i = [];
		for (let e of n.length ? t.queryRenderedFeatures({ layers: n }) : []) e.geometry.type === "Point" && i.push(e.geometry.coordinates);
		let a = e(i, this.look.max);
		if (this.balls &&= (this.scene.remove(this.balls), this.balls.geometry.dispose(), void 0), !a.length) {
			t.triggerRepaint();
			return;
		}
		let o = g(t.getCenter(), this.origin), s = this.look.radius;
		this.balls = new l(new r(1, 32, 16), this.mat, a.length);
		let c = new h();
		a.forEach(([e, n], r) => {
			let [i, a] = o(e, n), l = (t.queryTerrainElevation?.([e, n]) ?? 0) + s * 1.15;
			this.balls.setMatrixAt(r, c.makeTranslation(i, a, l).multiply(new h().makeScale(s, s, s)));
		}), this.balls.frustumCulled = !1, this.scene.add(this.balls), t.triggerRepaint();
	};
	render(e, t) {
		this.renderer && this.balls && (t.defaultProjectionData.projectionTransition > .01 || _(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { S as GlossLayer };
