import { n as e, r as t } from "./lifts-DcjnihKO.js";
import { t as n } from "./motion-jNm3kfKg.js";
import { n as r, t as i } from "./anim-clock-CcNz7O9S.js";
import { Dn as a, Et as o, Ht as s, Ot as c, Z as l, b as u, dt as d, nr as f, v as p, x as m, zt as h } from "./three.module-DNVJTf8V.js";
import { r as g, t as _ } from "./layer-camera-C9k3Ox_L.js";
import { n as v, r as y } from "./renderers-BXDaajMb.js";
var b = 11, x = 5, S = class {
	id = "three:lifts";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new a();
	camera = new m();
	origin = new h();
	cables;
	cabins;
	built = [];
	cabinMat = new s({ color: "#c62f36" });
	cableMat = new o({
		color: "#3b3b36",
		transparent: !0,
		opacity: .7
	});
	lines;
	look;
	lastKey = "";
	constructor(e, t, n) {
		this.lines = e, this.look = t, this.cabinMat.color.set(n);
	}
	setLook(e, t) {
		let n = e.clearance !== this.look.clearance;
		this.look = e, this.cabinMat.color.set(t), n && (this.lastKey = "", this.rebuild()), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = v(e, t), e.on("idle", this.rebuild), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.rebuild), this.cables?.geometry.dispose(), this.cabins?.geometry.dispose(), this.cabinMat.dispose(), this.cableMat.dispose(), y(this.renderer), this.renderer = void 0;
	}
	rebuild = () => {
		let e = this.map;
		if (!e || e.getZoom() < b) return;
		let t = e.getCenter(), n = e.getBounds(), r = `${t.lng.toFixed(3)},${t.lat.toFixed(3)},${Math.floor(e.getZoom())}`;
		if (r === this.lastKey) return;
		this.lastKey = r;
		let i = (n.getEast() - n.getWest()) * .3, a = (n.getNorth() - n.getSouth()) * .3, o = (e) => e.coords.some(([e, t]) => e > n.getWest() - i && e < n.getEast() + i && t > n.getSouth() - a && t < n.getNorth() + a), s = g(t, this.origin);
		this.built = this.lines.filter(o).map((t) => {
			let n = t.coords.map(([t, n]) => {
				let [r, i] = s(t, n);
				return new f(r, i, (e.queryTerrainElevation?.([t, n]) ?? 0) + this.look.clearance);
			}), r = [0];
			for (let e = 1; e < n.length; e++) r.push(r[e - 1] + Math.hypot(n[e].x - n[e - 1].x, n[e].y - n[e - 1].y));
			let i = n.slice(1).map((e, t) => new f(e.y - n[t].y, -(e.x - n[t].x), 0).normalize().multiplyScalar(x / 2));
			return {
				kind: t.kind,
				pts: n,
				at: r,
				length: r[r.length - 1],
				side: i
			};
		}), this.build();
	};
	build() {
		this.cables && (this.scene.remove(this.cables), this.cables.geometry.dispose()), this.cabins && (this.scene.remove(this.cabins), this.cabins.geometry.dispose());
		let e = [];
		for (let t of this.built) for (let n = 1; n < t.pts.length; n++) for (let r of [1, -1]) {
			let i = t.pts[n - 1].clone().addScaledVector(t.side[n - 1], r), a = t.pts[n].clone().addScaledVector(t.side[n - 1], r);
			e.push(i.x, i.y, i.z, a.x, a.y, a.z);
		}
		this.cables = new c(new u().setAttribute("position", new l(e, 3)), this.cableMat);
		let n = this.built.reduce((e, n) => e + t(n.kind, n.length, 0).length, 0);
		this.cabins = new d(new p(1, 1, 1).translate(0, 0, -.5), this.cabinMat, Math.max(1, n)), this.cabins.count = n;
		for (let e of [this.cables, this.cabins]) e.frustumCulled = !1, this.scene.add(e);
		this.map?.triggerRepaint();
	}
	place(n) {
		if (!this.cabins) return;
		let r = new h(), i = new f(), a = 0;
		for (let o of this.built) {
			let s = e[o.kind].size;
			for (let e of t(o.kind, o.length, n, this.look.speed)) {
				let t = 1;
				for (; t < o.at.length - 1 && o.at[t] < e.s;) t++;
				let n = (e.s - o.at[t - 1]) / Math.max(1e-6, o.at[t] - o.at[t - 1]);
				i.lerpVectors(o.pts[t - 1], o.pts[t], Math.min(1, Math.max(0, n))).addScaledVector(o.side[t - 1], e.side), this.cabins.setMatrixAt(a++, r.makeTranslation(i.x, i.y, i.z - .8).multiply(new h().makeScale(s, s, s * .9)));
			}
		}
		this.cabins.instanceMatrix.needsUpdate = !0;
	}
	still = n();
	frozen() {
		return this.still && !r();
	}
	render(e, t) {
		!this.renderer || !this.cabins || !this.map || this.map.getZoom() < b || !this.built.length || t.defaultProjectionData.projectionTransition > .01 || (this.place(this.frozen() ? 0 : i()), _(this.renderer, this.scene, this.camera, t, this.origin), this.frozen() || this.map.triggerRepaint());
	}
};
export { S as LiftsLayer };
