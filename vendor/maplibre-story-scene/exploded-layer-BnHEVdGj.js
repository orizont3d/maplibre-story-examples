import { Cr as e, wr as t } from "./fx-C6A3OkC5.js";
import { d as n } from "./building-look-DAJu8qf3.js";
import { t as r } from "./anim-clock-CcNz7O9S.js";
import { r as i, t as a } from "./tiles-CBZffu1U.js";
import { r as o } from "./view-queries-qiUx_k0O.js";
import { An as s, Dn as c, Dt as l, En as u, Et as d, Ht as f, S as p, Vt as m, b as h, kn as g, nr as _, rt as v, tr as y, un as b, x, y as S, zt as C } from "./three.module-DNVJTf8V.js";
import { r as w, t as T } from "./layer-camera-C9k3Ox_L.js";
import { n as E, r as D } from "./renderers-BXDaajMb.js";
var O = {
	motorway: 14,
	trunk: 12,
	primary: 11,
	secondary: 9,
	tertiary: 7
};
function k(e, t, n, r) {
	let i = document.createElement("canvas");
	i.width = 1024, i.height = 160;
	let a = i.getContext("2d");
	a.fillStyle = n, a.font = "600 64px Inter, system-ui, sans-serif", a.textBaseline = "top", a.fillText(e, 8, 8), a.globalAlpha = .7, a.font = "500 40px \"IBM Plex Mono\", monospace", a.fillText(t, 8, 92);
	let o = new p(i);
	return o.colorSpace = u, o.anisotropy = 4, new m(new b(r, 160 / 1024 * r), new f({
		map: o,
		transparent: !0,
		depthWrite: !1
	}));
}
var A = class {
	id = "three:exploded";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new c();
	camera = new x();
	origin = new C();
	sheets = [];
	fades = [];
	centre = [0, 0];
	look;
	colors;
	placeId;
	moved = () => this.maybeRebuild();
	constructor(e, t, n) {
		this.placeId = e, this.look = t, this.colors = n;
	}
	setLook(e, t) {
		let n = e.size !== this.look.size || e.labels !== this.look.labels || JSON.stringify(t) !== JSON.stringify(this.colors);
		this.look = e, this.colors = t, n ? this.build() : this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = E(e, t), e.on("moveend", this.moved), this.build(), e.once("idle", () => this.build());
	}
	onRemove() {
		this.map?.off("moveend", this.moved), this.clear(), D(this.renderer), this.renderer = void 0;
	}
	maybeRebuild() {
		let e = this.map;
		if (!e) return;
		let t = e.getCenter();
		Math.hypot((t.lng - this.centre[0]) * 111.32 * Math.cos(t.lat * Math.PI / 180), (t.lat - this.centre[1]) * 110.574) > this.look.size / 3 && this.build();
	}
	clear() {
		for (let e of this.sheets) this.scene.remove(e), e.traverse((e) => {
			let t = e;
			t.geometry?.dispose();
			let n = t.material;
			n && (n.map?.dispose(), n.dispose());
		});
		this.sheets = [], this.fades = [];
	}
	build() {
		let e = this.map;
		if (!e || !e.getStyle()) return;
		this.clear();
		let t = e.getCenter();
		this.centre = [t.lng, t.lat];
		let r = this.look.size * 1e3 / 2, s = r / (111320 * Math.cos(t.lat * Math.PI / 180)), c = r / 110574, l = [
			t.lng - s,
			t.lat - c,
			t.lng + s,
			t.lat + c
		], u = w(t, this.origin), d = (e) => e.some(([e, t]) => e >= l[0] && e <= l[2] && t >= l[1] && t <= l[3]), f = (e) => e.map(([e, t]) => u(e, t)), p = o(e, l), m = this.colors, h = this.sheet(1, [this.fill(p.green.filter(d).map(f), m.green, .85), this.fill(p.water.filter(d).map(f), m.water, .9)]), g = this.sheet(2, [this.ribbons(p.roads.filter((e) => d(e.line)).map((e) => ({
			line: f(e.line),
			w: O[e.cls] ?? 5
		})), m.road)]), _ = `${this.placeId}/buildings`, v = /* @__PURE__ */ new Map();
		if (e.getSource(_)) for (let t of a(e, _, "buildings")) {
			let e = typeof t.properties?.h == "number" ? t.properties.h : 6;
			for (let r of i(t.geometry)) {
				if (!d(r[0])) continue;
				let t = m.ramp.length ? n(m.ramp, e) : m.ink;
				v.has(t) || v.set(t, []), v.get(t).push(f(r[0]));
			}
		}
		let y = this.sheet(3, [...v.entries()].map(([e, t]) => this.fill(t, e, .95)));
		for (let e of [
			h,
			g,
			y
		]) this.scene.add(e);
		this.map?.triggerRepaint();
	}
	sheet(t, n) {
		let r = this.look.size * 1e3 / 2, i = this.colors, a = new v(), o = [], s = new m(new b(r * 2, r * 2), new f({
			color: i.plate,
			transparent: !0,
			opacity: this.look.plate,
			depthWrite: !1,
			side: 2
		}));
		s.position.z = -.5;
		let c = new l(new h().setFromPoints([
			new _(-r, -r, 0),
			new _(r, -r, 0),
			new _(r, r, 0),
			new _(-r, r, 0)
		]), new d({
			color: i.ink,
			transparent: !0,
			opacity: .6
		}));
		if (a.add(s, c, ...n), this.look.labels) {
			let n = e[t], o = k(n[i.lang], n.id === "buildings" ? i.buildingsSource : n.src, i.ink, r * .9);
			o.position.set(-r * .53, -r - r * .09, .5), a.add(o);
		}
		return a.traverse((e) => {
			let t = e.material;
			t && (t.transparent = !0, o.push(t), t.userData.base = t.opacity);
		}), a.userData.index = t, this.sheets.push(a), this.fades.push(o), a;
	}
	fill(e, t, n) {
		let r = e.filter((e) => e.length > 2).map((e) => new g(e.map(([e, t]) => new y(e, t)))), i = new m(new s(r), new f({
			color: t,
			transparent: !0,
			opacity: n,
			depthWrite: !1,
			side: 2
		}));
		return i.frustumCulled = !1, i;
	}
	ribbons(e, t) {
		let n = [];
		for (let { line: t, w: r } of e) for (let e = 1; e < t.length; e++) {
			let [i, a] = t[e - 1], [o, s] = t[e], c = Math.hypot(o - i, s - a);
			if (!c) continue;
			let l = -(s - a) / c * (r / 2), u = (o - i) / c * (r / 2);
			n.push(i + l, a + u, 0, o + l, s + u, 0, o - l, s - u, 0, i + l, a + u, 0, o - l, s - u, 0, i - l, a - u, 0);
		}
		let r = new h();
		r.setAttribute("position", new S(new Float32Array(n), 3));
		let i = new m(r, new f({
			color: t,
			transparent: !0,
			opacity: .95,
			depthWrite: !1,
			side: 2
		}));
		return i.frustumCulled = !1, i;
	}
	render(e, n) {
		if (!this.renderer || !this.map || !this.sheets.length || n.defaultProjectionData.projectionTransition > .01) return;
		let i = t(this.look, r()), a = Math.min(1, i / .15);
		this.sheets.forEach((e, t) => {
			e.position.z = (t + 1) * this.look.gap * i, e.visible = a > .001;
			for (let e of this.fades[t]) e.opacity = (e.userData.base ?? 1) * a;
		}), T(this.renderer, this.scene, this.camera, n, this.origin), this.look.cycle > 0 && this.map.triggerRepaint();
	}
};
export { A as ExplodedLayer };
