import { s as e } from "./wind-flow-aXV8KyGN.js";
import { t } from "./motion-jNm3kfKg.js";
import { n, t as r } from "./anim-clock-CYCznRoQ.js";
import { i } from "./quality-D_gPlJE4.js";
import { l as a } from "./disc-clip-D4EBz-uL.js";
import { a as o, r as s, t as c } from "./petal-drift-BmVkq3Jb.js";
import { a as l, i as u, n as d, r as f, t as p } from "./terrain-ground-B2ztM7jl.js";
import { Dn as m, En as h, Ht as g, S as _, dt as v, hn as y, nr as b, un as x, x as S, zt as C } from "./three.module-DNVJTf8V.js";
import { r as w, t as T } from "./layer-camera-Bt6SLn8n.js";
import { n as E, r as D } from "./renderers-B4sAkyYO.js";
function O(e, t, n) {
	return n?.length && !n.includes(t) ? [] : e.filter((e) => !e.months.length || e.months.includes(t));
}
var k = [
	1,
	.7,
	.45,
	.3
], A = 30, j = class {
	id = "three:petals";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new m();
	camera = new S();
	origin = new C();
	mesh;
	material;
	look;
	sources = [];
	placed = [];
	home = [0, 0];
	month = 4;
	hourWind = [0, 0];
	seasonWind = [0, 0];
	start = r();
	terrainRev = new p();
	groundsAt = -1;
	groundUser = { ready: () => this.groundsReady() };
	still = t();
	perTree = 1;
	mtx = new C();
	q = new y();
	qa = new y();
	pos = new b();
	scl = new b();
	zAxis = new b(0, 0, 1);
	xAxis = new b(1, 0, 0);
	constructor(e) {
		this.look = e, this.material = new g({
			map: this.texture(e),
			transparent: !0,
			alphaTest: .5,
			side: 2,
			depthWrite: !1,
			depthTest: !1
		});
	}
	texture(e) {
		let t = document.createElement("canvas");
		t.width = t.height = 64, c(t.getContext("2d"), 64, e.color, e.edge);
		let n = new _(t);
		return n.colorSpace = h, n;
	}
	setLook(e) {
		let t = e.color !== this.look.color || e.edge !== this.look.edge;
		this.look = e, t && (this.material.map?.dispose(), this.material.map = this.texture(e), this.material.needsUpdate = !0), this.rebuild();
	}
	setSources(e) {
		this.sources = e, this.start = r(), this.rebuild();
	}
	setSeasonWind(e) {
		this.seasonWind = e, this.rebuild();
	}
	setMoment(e, t) {
		let n = Number(e.slice(5, 7)) || this.month, r = n !== this.month;
		this.month = n, this.hourWind = t, r ? this.rebuild() : this.map?.triggerRepaint();
	}
	wind() {
		return this.hourWind[0] || this.hourWind[1] ? this.hourWind : this.seasonWind;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = E(e, t), this.start = r(), e.on("idle", this.settle), this.terrainRev.watch(e), l(e, this.groundUser), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.settle), this.terrainRev.unwatch(), this.map && f(this.map, this.groundUser), this.clear(), this.material.map?.dispose(), this.material.dispose(), D(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	clear() {
		this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0);
	}
	settle = () => this.readGroundsIfDue(!0);
	readGroundsIfDue(e = !1) {
		let t = this.map;
		if (!t || !this.placed.length) return;
		let n = e || this.groundsAt !== this.terrainRev.value;
		if (!n && this.placed.every((e) => e.ground !== null)) return;
		this.groundsAt = this.terrainRev.value;
		let r = this.wind(), i = Math.hypot(r[0], r[1]), a = i > 1e-6 ? r[0] / i * A / (111320 * Math.cos(this.home[1] * Math.PI / 180)) : 0, o = i > 1e-6 ? r[1] / i * A / 111320 : 0, s = !1;
		this.placed.forEach((e) => {
			if (!n && e.ground !== null) return;
			let r = d(t, e.lng, e.lat);
			if (r === null) {
				e.ground !== null && (e.ground = null, s = !0);
				return;
			}
			let c = ((i > 1e-6 ? d(t, e.lng + a, e.lat + o) ?? r : r) - r) / A;
			(e.ground === null || Math.abs(r - e.ground) > .05 || Math.abs(c - e.slope) > .002) && (e.ground = r, e.slope = c, s = !0);
		}), s && t.triggerRepaint();
	}
	groundsReady() {
		let e = this.map;
		if (!e || !this.mesh || e.getZoom() < this.look.minZoom || e.getLayoutProperty(this.id, "visibility") === "none") return !0;
		this.readGroundsIfDue();
		let t = e.getBounds();
		return u(this.placed, (e, n) => t.contains([e, n]));
	}
	active() {
		let e = O(this.sources, this.month, this.look.onlyMonths), t = Math.max(1, Math.floor(this.look.max * (k[i(this.map)] ?? 1) / this.perTree));
		if (e.length <= t) return e;
		let n = e.length / t;
		return Array.from({ length: t }, (t, r) => e[Math.floor(r * n)]);
	}
	rebuild = () => {
		let e = this.map;
		if (!e) return;
		this.clear(), this.perTree = Math.max(1, Math.round(this.look.perTree));
		let t = this.active();
		if (!t.length) {
			this.placed = [], e.triggerRepaint();
			return;
		}
		this.home = [t.reduce((e, t) => e + t.lng, 0) / t.length, t.reduce((e, t) => e + t.lat, 0) / t.length];
		let n = w({
			lng: this.home[0],
			lat: this.home[1]
		}, this.origin);
		this.placed = t.map((e) => {
			let [t, r] = n(e.lng, e.lat);
			return {
				lng: e.lng,
				lat: e.lat,
				x: t,
				y: r,
				ground: null,
				slope: 0,
				seed: Math.abs(Math.round(e.lng * 1e5) * 31 + Math.round(e.lat * 1e5)) % 100003
			};
		}), this.mesh = new v(new x(1, 1), this.material, this.placed.length * this.perTree), this.mesh.count = 0, this.mesh.frustumCulled = !1, this.scene.add(this.mesh), this.settle(), e.triggerRepaint();
	};
	place(e, t, n, r, i) {
		let o = this.mesh;
		if (!o) return;
		let { mtx: c, q: l, qa: u, pos: d, scl: f, zAxis: p, xAxis: m } = this, h = e < 0 ? {
			...this.look,
			after: -Infinity
		} : this.look, g = this.wind(), _ = Math.hypot(g[0], g[1]), v = new y().setFromAxisAngle(p, -r * Math.PI / 180).multiply(u.setFromAxisAngle(m, i * Math.PI / 180)), b = this.map ? a(this.map) : null, x = b ? w({
			lng: this.home[0],
			lat: this.home[1]
		})(b.centre[0], b.centre[1]) : null, S = 0;
		for (let r of this.placed) if (r.ground !== null) for (let i = 0; i < this.perTree; i++) {
			let a = s(i, r.seed, e, g, h, t);
			if (!a || a.scale <= .01) continue;
			let y = _ > 1e-6 ? (a.x * g[0] + a.y * g[1]) / _ : 0;
			l.copy(v).multiply(u.setFromAxisAngle(p, a.spin)).multiply(u.setFromAxisAngle(m, a.flutter));
			let C = n * a.scale;
			b && x && Math.hypot(r.x + a.x - x[0], r.y + a.y - x[1]) > b.radius || (c.compose(d.set(r.x + a.x, r.y + a.y, r.ground + r.slope * y + a.z), l, f.set(C * .78, C, C)), o.setMatrixAt(S++, c));
		}
		o.count = S, o.instanceMatrix.needsUpdate = !0;
	}
	render(t, i) {
		let a = this.map;
		if (!this.renderer || !a || !this.mesh || !this.placed.length || i.defaultProjectionData.projectionTransition > .01 || a.getZoom() < this.look.minZoom) return;
		let s = this.still && !n(), c = n() ? r() - this.look.startAt : r() - this.start, l = Math.min(1, Math.max(0, (a.getZoom() - this.look.minZoom) / .5));
		this.readGroundsIfDue();
		let u = o(.46 * this.look.size, this.look.minPx, e(a.getCenter().lat, a.getZoom())) * l * l * (3 - 2 * l);
		this.place(s ? 0 : c, s, u, a.getBearing(), a.getPitch()), T(this.renderer, this.scene, this.camera, i, this.origin), s || a.triggerRepaint();
	}
};
export { j as PetalsDriftLayer, O as inFlowerNow };
