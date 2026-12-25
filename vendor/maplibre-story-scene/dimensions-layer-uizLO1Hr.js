import { Dn as e, En as t, Et as n, Ht as r, Ot as i, S as a, Vt as o, Z as s, b as c, rt as l, un as u, x as d, zt as f } from "./three.module-DNVJTf8V.js";
import { r as p, t as m } from "./layer-camera-Bt6SLn8n.js";
import { n as h, r as g, t as _ } from "./renderers-B4sAkyYO.js";
var v = Math.PI / 180;
function y(e, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas"), i = r.getContext("2d");
	if (!i) return null;
	let o = "600 64px system-ui, sans-serif";
	i.font = o;
	let s = Math.ceil(i.measureText(e).width + 3.84 * e.length) + 36;
	r.width = s, r.height = 96, i.font = o, i.fillStyle = "rgba(255, 255, 255, 0.82)", i.fillRect(0, 0, s, 96), i.strokeStyle = n, i.globalAlpha = .35, i.lineWidth = 3, i.strokeRect(1.5, 1.5, s - 3, 93), i.globalAlpha = 1, i.fillStyle = n, i.textBaseline = "middle", i.textAlign = "center", "letterSpacing" in i && (i.letterSpacing = "4px"), i.fillText(e, s / 2, 50);
	let c = new a(r);
	return c.colorSpace = t, c.anisotropy = 4, {
		tex: c,
		aspect: s / 96
	};
}
var b = class {
	id = "three:dimensions";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new e();
	camera = new d();
	origin = new f();
	group = new l();
	constructor() {
		this.scene.add(this.group);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = h(e, t);
	}
	onRemove() {
		_(this.scene), g(this.renderer), this.renderer = void 0;
	}
	set(e, t, a, l) {
		for (let e of [...this.group.children]) this.group.remove(e), e.traverse((e) => {
			let t = e;
			t.geometry?.dispose();
			let n = t.material;
			n?.map?.dispose(), n?.dispose();
		});
		if (!e || !t) {
			this.group.visible = !1, this.map?.triggerRepaint();
			return;
		}
		p([t.lng, t.lat], this.origin), this.group.position.set(0, 0, t.alt), this.group.visible = !0;
		let d = new c();
		d.setAttribute("position", new s(e.segments, 3));
		let f = new i(d, new n({
			color: a,
			transparent: !0,
			opacity: l,
			depthWrite: !1
		}));
		f.frustumCulled = !1, this.group.add(f);
		for (let t of e.labels) {
			let e = y(t.text, a);
			if (!e) continue;
			let n = new o(new u(t.size * e.aspect, t.size), new r({
				map: e.tex,
				transparent: !0,
				depthWrite: !1,
				side: 2
			}));
			n.rotation.x = Math.PI / 2, n.position.set(t.at[0] - (t.right ? t.size * e.aspect / 2 : 0), t.at[1], t.at[2]), n.frustumCulled = !1, this.group.add(n);
		}
		this.map?.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.group.visible && this.group.children.length && (t.defaultProjectionData.projectionTransition > .01 || (this.group.rotation.set(0, 0, -(this.map?.getBearing() ?? 0) * v), m(this.renderer, this.scene, this.camera, t, this.origin)));
	}
};
export { b as DimensionsLayer };
