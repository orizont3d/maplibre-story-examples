import { An as e, B as t, Dn as n, Fn as r, Ut as i, Vt as a, f as o, kn as s, rt as c, v as l, x as u, zt as d } from "./three.module-DNVJTf8V.js";
import { r as f, t as p } from "./layer-camera-C9k3Ox_L.js";
import { n as m, r as h } from "./renderers-BXDaajMb.js";
import { t as g } from "./mirror-source-Co0lOo3A.js";
function _(e) {
	let t = .47 * e, n = .33 * e, r = .13 * e, i = e - t - n - r;
	return [
		{
			part: "leg",
			w: .13 * e / 1.7,
			d: .14 * e / 1.7,
			ht: t,
			x: -.09 * e / 1.7,
			z: t / 2
		},
		{
			part: "leg",
			w: .13 * e / 1.7,
			d: .14 * e / 1.7,
			ht: t,
			x: .09 * e / 1.7,
			z: t / 2
		},
		{
			part: "body",
			w: .38 * e / 1.7,
			d: .22 * e / 1.7,
			ht: n,
			x: 0,
			z: t + n / 2
		},
		{
			part: "arm",
			w: .09 * e / 1.7,
			d: .1 * e / 1.7,
			ht: n * .95,
			x: -.25 * e / 1.7,
			z: t + n * .52
		},
		{
			part: "arm",
			w: .09 * e / 1.7,
			d: .1 * e / 1.7,
			ht: n * .95,
			x: .25 * e / 1.7,
			z: t + n * .52
		},
		{
			part: "head",
			w: r * .78,
			d: r * .85,
			ht: r,
			x: 0,
			z: t + n + i + r / 2
		}
	];
}
var v = class {
	id = "three:scale-figure";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new n();
	camera = new u();
	mirrorCamera = new u();
	origin = new d();
	group = new c();
	mat = new i({ color: "#2b2f36" });
	look;
	constructor(e) {
		this.look = e;
		let n = new t("#ffffff", 1.3);
		n.position.set(-.5, -.4, 1), this.scene.add(n, new o("#ffffff", .8), this.group);
	}
	setLook(e) {
		this.look = e, this.build();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = m(e, t), e.on("idle", this.build), this.build();
	}
	onRemove() {
		this.map?.off("idle", this.build), this.group.children.forEach((e) => e.geometry.dispose()), this.mat.dispose(), h(this.renderer), this.renderer = void 0;
	}
	build = () => {
		let t = this.map;
		if (!t) return;
		this.group.children.slice().forEach((e) => {
			this.group.remove(e), e.traverse((e) => e.geometry?.dispose());
		}), this.mat.color.set(this.look.color);
		let [n, i] = this.look.at, [o, u] = f([n, i], this.origin)(n, i), d = t.queryTerrainElevation?.([n, i]) ?? 0;
		if (this.look.shape === "fish") {
			let n = this.look.height, i = new c(), l = new a(new r(.5, 20, 14), this.mat);
			l.scale.set(n * .78, n * .22, n * .26), i.add(l);
			let f = new s();
			f.moveTo(0, 0), f.lineTo(n * .22, n * .16), f.lineTo(n * .22, -n * .16), f.lineTo(0, 0);
			let p = new a(new e(f), this.mat);
			p.rotation.x = Math.PI / 2, p.position.x = n * .36, i.add(p);
			let m = new s();
			m.moveTo(-n * .12, 0), m.lineTo(n * .1, 0), m.lineTo(n * .02, n * .14), m.lineTo(-n * .12, 0);
			let h = new a(new e(m), this.mat);
			h.rotation.x = Math.PI / 2, h.position.z = n * .11, i.add(h), this.mat.side = 2, i.rotation.z = (this.look.heading ?? 0) * Math.PI / 180, i.position.set(o, u, d + n * .05), this.group.add(i), t.triggerRepaint();
		} else {
			for (let e of _(this.look.height)) {
				let t = e.part === "head" ? new r(.5, 12, 10) : new l(1, 1, 1), n = new a(t, this.mat);
				n.scale.set(e.w, e.d, e.ht), n.position.set(o + e.x, u, d + e.z), this.group.add(n);
			}
			t.triggerRepaint();
		}
	};
	drawMirror(e, t) {
		this.group.children.length && g(e, this.scene, this.mirrorCamera, t, this.origin);
	}
	render(e, t) {
		this.renderer && this.group.children.length && (t.defaultProjectionData.projectionTransition > .01 || p(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { v as ScaleFigureLayer };
