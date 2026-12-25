import { D as e, Dn as t, En as n, Ht as r, Vt as i, b as a, x as o, y as s, zt as c } from "./three.module-DNVJTf8V.js";
import { r as l, t as u } from "./layer-camera-Bt6SLn8n.js";
import { n as d, r as f } from "./renderers-B4sAkyYO.js";
function p(e, t, n) {
	let r = [], i = e.length;
	for (let a = 0; a < i - 1; a++) {
		let [i, o] = e[a], [s, c] = e[a + 1], l = Math.hypot(s - i, c - o) || 1, u = -(c - o) / l * (n / 2), d = (s - i) / l * (n / 2), f = [
			i - u,
			o - d,
			t[a]
		], p = [
			i + u,
			o + d,
			t[a]
		], m = [
			s + u,
			c + d,
			t[a + 1]
		], h = [
			s - u,
			c - d,
			t[a + 1]
		];
		r.push(...f, ...p, ...m, ...f, ...m, ...h);
	}
	return new Float32Array(r);
}
var m = class {
	id = "three:zone-ring";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new t();
	camera = new o();
	origin = new c();
	front;
	back;
	ring = [];
	color = "#7dff5c";
	width = 6;
	xray = 0;
	alpha = .55;
	grounded = !1;
	set(e, t, n, r, i = .55) {
		this.ring = e, this.color = t, this.width = n, this.xray = r, this.alpha = i, this.build();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = d(e, t), e.on("idle", this.onIdle), this.build();
	}
	onRemove() {
		this.map?.off("idle", this.onIdle), this.dispose(), f(this.renderer), this.renderer = void 0;
	}
	onIdle = () => {
		this.grounded || this.build();
	};
	dispose() {
		for (let e of [this.front, this.back]) e && (this.scene.remove(e), e.material.dispose());
		this.front?.geometry.dispose(), this.front = this.back = void 0;
	}
	build() {
		let t = this.map;
		if (!t || this.ring.length < 3) {
			this.dispose();
			return;
		}
		this.dispose();
		let o = this.ring.length, c = this.ring.reduce((e, t) => e + t[0], 0) / o, u = this.ring.reduce((e, t) => e + t[1], 0) / o;
		l({
			lng: c,
			lat: u
		}, this.origin);
		let d = 111320 * Math.cos(u * Math.PI / 180), f = this.ring.map(([e, t]) => [(e - c) * d, (t - u) * 110540]), m = !0, h = this.ring.map((e) => {
			let n = t.queryTerrainElevation?.(e);
			return n ?? (m = !1), (n ?? 0) + .6;
		});
		this.grounded = m || !t.getTerrain();
		let g = new a();
		g.setAttribute("position", new s(p(f, h, this.width), 3));
		let _ = new e().setStyle(this.color, n);
		this.front = new i(g, new r({
			color: _,
			transparent: !0,
			opacity: this.alpha,
			depthWrite: !1,
			side: 2
		})), this.back = new i(g, new r({
			color: _,
			transparent: !0,
			opacity: this.alpha * this.xray,
			depthTest: !1,
			depthWrite: !1,
			side: 2
		})), this.back.renderOrder = 1;
		for (let e of this.xray > 0 ? [this.back, this.front] : [this.front]) e.frustumCulled = !1, this.scene.add(e);
		t.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.front && (t.defaultProjectionData.projectionTransition > .01 || u(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { m as ZoneRingLayer };
