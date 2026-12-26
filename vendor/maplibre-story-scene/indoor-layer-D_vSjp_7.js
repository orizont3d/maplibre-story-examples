import { a as e, n as t, o as n, r, t as i } from "./floor-explode-JAC13TuU.js";
import { Dn as a, Et as o, Ht as s, Ot as c, Vt as l, Z as u, b as d, k as f, rt as p, x as m, zt as h } from "./three.module-DNVJTf8V.js";
import { r as g, t as _ } from "./layer-camera-C9k3Ox_L.js";
import { n as v, r as y, t as b } from "./renderers-BXDaajMb.js";
var x = (e) => e * 5 + .5;
function S(e) {
	let t = /* @__PURE__ */ new Map(), n = (e) => {
		let t = e.coordinates;
		return e.type === "LineString" ? [t] : e.type === "MultiLineString" || e.type === "Polygon" ? t : e.type === "MultiPolygon" ? t.flat() : [];
	};
	for (let r of e) {
		let e = n(r.geometry);
		if (e.length) for (let n of r.properties.levels ?? []) {
			let r = t.get(n) ?? [];
			r.push(...e), t.set(n, r);
		}
	}
	return t;
}
var C = class {
	id = "three:indoor";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new a();
	camera = new m();
	origin = new h();
	floors = /* @__PURE__ */ new Map();
	groups = /* @__PURE__ */ new Map();
	off = null;
	group(e) {
		let t = this.groups.get(e);
		return t || (t = new p(), this.groups.set(e, t), this.scene.add(t)), t;
	}
	constructor(e, t, n) {
		let r = g(e, this.origin);
		for (let e of i(t)) {
			let [t, n] = r(e.at[0], e.at[1]), i = x(e.level), a = new l(new f(.6, 3, 12), new s({
				color: "#e0242b",
				transparent: !0,
				opacity: .95,
				depthWrite: !1
			}));
			a.rotation.x = -Math.PI / 2, a.position.set(t, n, i + 1.5), a.frustumCulled = !1, this.group(e.level).add(a);
		}
		for (let [e, i] of S(t)) {
			let t = [], a = x(e);
			for (let e of i) for (let n = 1; n < e.length; n++) {
				let [i, o] = r(e[n - 1][0], e[n - 1][1]), [s, c] = r(e[n][0], e[n][1]);
				t.push(i, o, a, s, c, a);
			}
			let s = new d();
			s.setAttribute("position", new u(t, 3));
			let l = new c(s, new o({
				color: n,
				transparent: !0,
				opacity: .8,
				depthWrite: !1
			}));
			l.frustumCulled = !1, this.floors.set(e, l), this.group(e).add(l);
		}
	}
	setFloor(e) {
		for (let [t, n] of this.floors) n.material.opacity = e === null ? .8 : t === e ? 1 : .12;
		this.map?.triggerRepaint();
	}
	setColor(e) {
		for (let t of this.floors.values()) t.material.color.set(e);
		this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = v(e, t), this.off = n(() => e.triggerRepaint());
	}
	onRemove() {
		this.off?.(), this.off = null, b(this.scene), y(this.renderer), this.renderer = void 0;
	}
	render(n, i) {
		if (!this.renderer || !this.floors.size || i.defaultProjectionData.projectionTransition > .01) return;
		let a = r();
		for (let [e, n] of this.groups) n.position.z = t(e, a);
		_(this.renderer, this.scene, this.camera, i, this.origin), e() && this.map?.triggerRepaint();
	}
};
export { C as IndoorLayer };
