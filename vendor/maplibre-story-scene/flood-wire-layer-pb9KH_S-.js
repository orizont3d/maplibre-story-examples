import { a as e, i as t, m as n } from "./building-look-DAJu8qf3.js";
import { t as r } from "./tiles-CBZffu1U.js";
import { D as i, Dn as a, rt as o, x as s, zt as c } from "./three.module-DNVJTf8V.js";
import { r as l, t as u } from "./layer-camera-C9k3Ox_L.js";
import { n as d, r as f } from "./renderers-BXDaajMb.js";
import { n as p, r as m, t as h } from "./LineSegments2-D_50hIny.js";
var g = "three:flood-wire";
function _(e, t, n) {
	let r = [], i = e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.slice(0, -1) : e;
	for (let e = 0; e < i.length; e++) {
		let [a, o] = i[e], [s, c] = i[(e + 1) % i.length];
		r.push(a, o, n, s, c, n), r.push(a, o, t, s, c, t), r.push(a, o, t, a, o, n);
	}
	return r;
}
function v(e, t, n, r) {
	let i = e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.slice(0, -1) : e;
	if (i.length < 3) return [];
	let a = i.reduce((e, t) => e + t[0], 0) / i.length, o = i.reduce((e, t) => e + t[1], 0) / i.length, s = [];
	if (r === "gabled") {
		let e = 1, r = 0, c = -1;
		for (let t = 0; t < i.length; t++) {
			let [n, a] = i[t], [o, s] = i[(t + 1) % i.length], l = Math.hypot(o - n, s - a);
			l > c && (c = l, e = (o - n) / l, r = (s - a) / l);
		}
		let l = i.map(([t, n]) => (t - a) * e + (n - o) * r), u = Math.min(...l), d = Math.max(...l), f = [[a + e * u, o + r * u], [a + e * d, o + r * d]];
		s.push(f[0][0], f[0][1], n, f[1][0], f[1][1], n), i.forEach(([e, r], i) => {
			let a = l[i] - u < d - l[i] ? f[0] : f[1];
			s.push(e, r, t, a[0], a[1], n);
		});
	} else for (let [e, r] of i) s.push(e, r, t, a, o, n);
	return s;
}
var y = class {
	id = g;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new a();
	camera = new s();
	origin = new c();
	groups = /* @__PURE__ */ new Map();
	mats = [];
	reached = 0;
	centre;
	buildings;
	colors;
	width;
	constructor(e, t, n, r = 2.5) {
		this.centre = e, this.buildings = t, this.colors = n, this.width = r;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = d(e, t), this.build(), e.on("idle", this.rebuildOnce);
	}
	onRemove() {
		this.map?.off("idle", this.rebuildOnce);
		for (let e of this.groups.values()) e.traverse((e) => e.geometry?.dispose());
		for (let e of this.mats) e.dispose();
		f(this.renderer), this.renderer = void 0;
	}
	built = !1;
	matched = -1;
	idles = 0;
	rebuildOnce = () => {
		let e = this.buildings.filter((e) => e.id).length;
		this.built && this.matched >= e ? this.map?.off("idle", this.rebuildOnce) : this.built && this.idles++ % 10 != 0 || (!this.built || this.countMatched() > this.matched) && this.build();
	};
	countMatched() {
		let e = this.map;
		if (!e) return 0;
		let t = Object.keys(e.getStyle()?.sources ?? {}).find((e) => e.endsWith("/buildings"));
		if (!t) return 0;
		let n = new Set(this.buildings.map((e) => e.id)), i = 0;
		for (let a of r(e, t, "buildings")) n.has(String(a.properties?.id ?? "")) && i++;
		return i;
	}
	build() {
		let a = this.map;
		if (!a) return;
		let s = l(this.centre, this.origin), c = /* @__PURE__ */ new Map(), u = Object.keys(a.getStyle()?.sources ?? {}).find((e) => e.endsWith("/buildings"));
		if (u) for (let e of r(a, u, "buildings")) {
			let t = String(e.properties?.id ?? "");
			t && !c.has(t) && c.set(t, e.properties);
		}
		this.matched = this.buildings.filter((e) => e.id && c.has(e.id)).length;
		let d = /* @__PURE__ */ new Map(), f = 0;
		for (let r of this.buildings) {
			let i = null;
			for (let e of r.ring) {
				let t = a.queryTerrainElevation?.(e);
				t != null && (i === null || t < i) && (i = t);
			}
			if (i === null) continue;
			f++;
			let o = r.ring.map(([e, t]) => s(e, t)), l = d.get(r.rp) ?? [], u = r.id ? c.get(r.id) : void 0, p = u ? t(u) : r.h, m = u ? n(u, !0) : r.wall ?? r.h, h = u ? e(u.roof) ? String(u.roof) : "flat" : r.roof ?? "flat", g = h !== "flat" && p - m > .3, y = i + (g ? m : p);
			l.push(..._(o, i, y)), g && l.push(...v(o, y, i + p, h)), d.set(r.rp, l);
		}
		if (f) {
			for (let e of this.groups.values()) this.scene.remove(e), e.traverse((e) => e.geometry?.dispose());
			this.groups.clear();
			for (let [e, t] of d) {
				let n = new m();
				n.setPositions(t);
				let r = new p({
					color: new i(this.colors[String(e)] ?? "#ffffff").getHex(),
					linewidth: this.width,
					transparent: !0,
					opacity: .95,
					depthTest: !0
				});
				this.mats.push(r);
				let a = new p({
					color: 726304,
					linewidth: this.width + 2,
					transparent: !0,
					opacity: .9,
					depthTest: !0
				});
				this.mats.push(a);
				let s = new h(n, a);
				s.renderOrder = 0, s.frustumCulled = !1;
				let c = new h(n, r);
				c.renderOrder = 1, c.frustumCulled = !1;
				let l = new o();
				l.add(s, c), l.visible = e <= this.reached, this.groups.set(e, l), this.scene.add(l);
			}
			this.built = !0, a.triggerRepaint();
		}
	}
	setReached(e) {
		if (e !== this.reached) {
			this.reached = e;
			for (let [t, n] of this.groups) n.visible = t <= e;
			this.map?.triggerRepaint();
		}
	}
	render(e, t) {
		if (!this.renderer || !this.groups.size || t.defaultProjectionData.projectionTransition > .01) return;
		let n = this.renderer.domElement;
		for (let e of this.mats) e.resolution.set(n.width, n.height);
		u(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { y as FloodWireLayer };
