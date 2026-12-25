import { n as e, r as t } from "./figure-COmXAkFj.js";
import { Dn as n, Fn as r, Ht as i, T as a, Ut as o, Vt as s, at as c, rt as l, v as u, x as d, zt as f } from "./three.module-DNVJTf8V.js";
import { r as p, t as m } from "./layer-camera-Bt6SLn8n.js";
import { n as h, r as g, t as _ } from "./renderers-B4sAkyYO.js";
var v = Math.PI / 180;
function y(e, t, n, r) {
	let i = new l();
	i.position.set(...r);
	let a = new s(new u(e, e, t), n);
	return a.position.z = -t / 2, i.add(a), i;
}
function b(t) {
	let n = e / 1.75, c = new o({ color: t }), d = new o({ color: "#e8cdb5" }), f = new l(), p = new l();
	f.add(p);
	let m = [-.1, .1].map((e) => y(.14 * n, .88 * n, c, [
		e * n,
		0,
		.88 * n
	])), h = new s(new u(.38 * n, .22 * n, .6 * n), c);
	h.position.z = 1.18 * n;
	let g = [-.25, .25].map((e) => y(.1 * n, .6 * n, c, [
		e * n,
		0,
		1.46 * n
	])), _ = new s(new r(.12 * n, 12, 8), d);
	_.position.z = 1.63 * n, p.add(...m, h, ...g, _);
	let v = new s(new a(.45 * n, 24), new i({
		color: "#000000",
		transparent: !0,
		opacity: .28,
		depthWrite: !1
	}));
	return v.position.z = .04, f.add(v), f.traverse((e) => {
		e.frustumCulled = !1;
	}), {
		group: f,
		legs: m,
		arms: g,
		body: p
	};
}
var x = class {
	id = "three:figures";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new n();
	camera = new d();
	origin = new f();
	toLocal;
	people = /* @__PURE__ */ new Map();
	color;
	constructor(e) {
		this.color = e, this.scene.add(new c("#ffffff", "#666666", 2.2));
	}
	onAdd(e, t) {
		this.map = e, this.renderer = h(e, t);
	}
	onRemove() {
		_(this.scene), g(this.renderer), this.renderer = void 0;
	}
	set(e, n) {
		let r = this.people.get(e);
		if (!n) {
			r && (r.group.visible = !1), this.map?.triggerRepaint();
			return;
		}
		this.toLocal ||= p([n.lng, n.lat], this.origin), r || (r = b(this.color), this.people.set(e, r), this.scene.add(r.group));
		let [i, a] = this.toLocal(n.lng, n.lat), o = n.scale ?? 1, s = t(n.distance == null ? null : n.distance / o);
		r.group.visible = !0, r.group.position.set(i, a, n.alt), r.group.scale.setScalar(o), r.group.rotation.set(0, 0, -n.heading * v), r.body.position.z = s.bob, r.legs.forEach((e, t) => {
			e.rotation.x = t ? -s.leg : s.leg;
		}), r.arms.forEach((e, t) => {
			e.rotation.x = t ? -s.arm : s.arm;
		}), this.map?.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.people.size && (t.defaultProjectionData.projectionTransition > .01 || m(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { x as FigureLayer };
