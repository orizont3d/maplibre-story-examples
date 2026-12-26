import { a as e, i as t, n, o as r, r as i } from "./fireflies-TMfSgI5N.js";
import { t as a } from "./motion-jNm3kfKg.js";
import { t as o } from "./anim-clock-CcNz7O9S.js";
import { D as s, Dn as c, En as l, S as u, b as d, fn as f, pn as p, x as m, y as h, zt as g } from "./three.module-DNVJTf8V.js";
import { r as _, t as v } from "./layer-camera-C9k3Ox_L.js";
import { n as y, r as b } from "./renderers-BXDaajMb.js";
import { t as x } from "./frame-cap-CHsbSzOC.js";
var S = 14;
function C() {
	let e = document.createElement("canvas");
	e.width = e.height = 64;
	let t = e.getContext("2d"), n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
	n.addColorStop(0, "rgba(255,255,255,1)"), n.addColorStop(.25, "rgba(255,255,255,0.55)"), n.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = n, t.fillRect(0, 0, 64, 64);
	let r = new u(e);
	return r.colorSpace = l, r;
}
var w = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new c();
	camera = new m();
	origin = new g();
	points;
	at = [];
	mat;
	look;
	wind;
	colour = new s();
	still = a();
	sensors;
	greens;
	constructor(e, t, n, r = {}) {
		this.sensors = e, this.look = t, this.wind = n, this.id = r.id ?? "three:fireflies", this.greens = r.greens, this.mat = new p({
			size: t.size,
			sizeAttenuation: !0,
			map: C(),
			transparent: !0,
			depthWrite: !1,
			blending: 2,
			vertexColors: !0
		}), this.colour.set(t.color || "#d2fa23");
	}
	setGreens(e) {
		this.greens = e, this.build();
	}
	setLook(e, t) {
		this.look = e, this.wind = t, this.mat.size = e.size, this.colour.set(e.color || "#d2fa23"), this.build();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = y(e, t), e.on("moveend", this.build), this.build();
	}
	onRemove() {
		this.map?.off("moveend", this.build), this.points?.geometry.dispose(), this.mat.map?.dispose(), this.mat.dispose(), b(this.renderer), this.renderer = void 0;
	}
	build = () => {
		let t = this.map;
		if (!t) return;
		if (this.points &&= (this.scene.remove(this.points), this.points.geometry.dispose(), void 0), this.at = [], t.getZoom() < S) {
			t.triggerRepaint();
			return;
		}
		let r = t.getBounds(), i = _(t.getCenter(), this.origin);
		if (this.greens) {
			let n = this.greens.filter((e) => e[0]?.some(([e, t]) => r.contains([e, t]))), a = n.map((e) => e.map((e) => e.map(([e, t]) => i(e, t)))), o = n.map((e) => t.queryTerrainElevation?.(e[0][0]) ?? 0);
			for (let t of e(a, this.look.perHa ?? 30, this.look.max ?? 240)) this.at.push({
				x: t.x,
				y: t.y,
				z: o[Math.floor((t.seed - 1) / 1009)] ?? 0,
				seed: t.seed
			});
		} else this.sensors.forEach((e, a) => {
			if (!r.contains([e.lng, e.lat])) return;
			let [o, s] = i(e.lng, e.lat), c = t.queryTerrainElevation?.([e.lng, e.lat]) ?? 0, l = n(e.pm25, this.look);
			for (let e = 0; e < l; e++) this.at.push({
				x: o,
				y: s,
				z: c,
				seed: a * 97 + e + 1
			});
		});
		if (!this.at.length) {
			t.triggerRepaint();
			return;
		}
		let a = new d();
		a.setAttribute("position", new h(new Float32Array(this.at.length * 3), 3)), a.setAttribute("color", new h(new Float32Array(this.at.length * 3), 3)), this.points = new f(a, this.mat), this.points.frustumCulled = !1, this.scene.add(this.points), this.place(this.still ? 0 : o()), t.triggerRepaint();
	};
	place(e) {
		if (!this.points) return;
		let n = this.points.geometry.getAttribute("position"), a = this.points.geometry.getAttribute("color");
		this.at.forEach((o, s) => {
			let c = this.greens ? t(o.seed, e + r(o.seed, 0) * 100, this.look) : i(o.seed, e + r(o.seed, 0) * 100, this.wind, this.look);
			n.setXYZ(s, o.x + c.x, o.y + c.y, o.z + c.z), a.setXYZ(s, this.colour.r * c.glow, this.colour.g * c.glow, this.colour.b * c.glow);
		}), n.needsUpdate = !0, a.needsUpdate = !0;
	}
	render(e, t) {
		this.renderer && this.points && (t.defaultProjectionData.projectionTransition > .01 || (this.still || (this.place(o()), x(this.map)), v(this.renderer, this.scene, this.camera, t, this.origin)));
	}
};
export { w as FirefliesLayer };
