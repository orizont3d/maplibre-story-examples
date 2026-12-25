import { r as e } from "./fx-BVC9kUCe.js";
import { i as t } from "./maplibre-gl-DSJk2B9l.js";
import { t as n } from "./motion-jNm3kfKg.js";
import { t as r } from "./map-transform-CQ3vNFPB.js";
import { B as i, D as a, Dn as o, at as s, dt as c, hn as l, nr as u, v as d, x as f, zt as p } from "./three.module-DNVJTf8V.js";
import { t as m } from "./layer-camera-Bt6SLn8n.js";
import { t as h } from "./frame-cap-iHRzfy7X.js";
import { n as g, t as _ } from "./shared-renderer-DnoR1BII.js";
import { C as v, S as y, _ as b, a as x, b as S, c as C, d as w, g as T, h as E, l as D, o as O, t as k, u as A, w as j, x as M } from "./foliage-cards-CddKS5hq.js";
var N = {
	minZoom: 17,
	radius: 250,
	cap: 6e3,
	near: 90
}, P = "three:facade-plants", F = new a("#5fa84a"), I = new a("#a8d862"), L = k.map((e) => new a(e));
function R(e) {
	return [
		e.wall,
		Math.round(e.along * 100),
		Math.round(e.z * 100)
	];
}
var z = (e) => b(E(...R(e)), e.role), B = class {
	id = P;
	type = "custom";
	renderingMode = "3d";
	map;
	gl;
	renderer;
	scene = new o();
	camera = new f();
	origin = new p();
	built;
	key = "";
	pots;
	leaves = [];
	potGeom = new d(2, 2, 2);
	leafGeoms = /* @__PURE__ */ new Map();
	still = n();
	leafU = D(1, .35);
	potMat = w();
	leafMat = C(this.leafU);
	sun = new i("#fff6e8", 1.6);
	sky = new s("#dfeaff", "#5b5141", 1.1);
	hook = (e) => {
		e.map === this.map && (this.built = e, this.origin.copy(e.origin), this.key = "", this.map?.triggerRepaint());
	};
	stats = {
		planters: 0,
		leaves: 0,
		draws: 0
	};
	constructor() {
		this.scene.add(this.sun, this.sun.target, this.sky);
	}
	onAdd(e, t) {
		this.map = e, this.gl = t, this.renderer = g(e, t), S.add(this.hook);
		let n = M.get(e);
		n && this.hook(n);
	}
	onRemove() {
		S.delete(this.hook), this.clear(), this.potGeom.dispose();
		for (let e of this.leafGeoms.values()) e.dispose();
		this.leafGeoms.clear(), this.potMat.dispose(), this.leafMat.dispose(), _(this.gl), this.renderer = void 0, this.gl = void 0, this.map = void 0;
	}
	clear() {
		for (let e of [this.pots, ...this.leaves]) e && (this.scene.remove(e), e.dispose());
		this.pots = void 0, this.leaves = [], this.stats = {
			planters: 0,
			leaves: 0,
			draws: 0
		};
	}
	leafGeom(e, t) {
		let n = `${e}|${t}`, r = this.leafGeoms.get(n);
		return r || (r = T(e, t), this.leafGeoms.set(n, r)), r;
	}
	build(e, n) {
		this.clear();
		let i = n.uniforms, a = v(n.walls, {
			cellW: i.uCell.value.x,
			cellH: i.uCell.value.y,
			share: i.uPlants.value,
			glassFromH: i.uGlassFromH.value
		});
		if (!a.length) return;
		let o = this.origin.clone().invert(), s = (e) => {
			let t = new u(e.x, e.y, 0).applyMatrix4(o);
			return [t.x, t.y];
		}, c = s(t.fromLngLat(e.getCenter(), 0)), l = c;
		try {
			let n = r(e).getCameraLngLat();
			n && (l = s(t.fromLngLat(n, 0)));
		} catch {}
		let { planters: d, leaves: f } = j(n.walls, a, l, c, N.radius, N.cap);
		this.pots = this.instanced(this.potGeom, this.potMat, n, d, !1, (e, t) => t.copy(L[Math.min(L.length - 1, Math.floor(e * L.length))]));
		let p = /* @__PURE__ */ new Map();
		for (let e of f) {
			let [t, r] = y(n.walls, e), i = Math.hypot(t - c[0], r - c[1]) <= N.near ? "near" : "far", a = `${z(e)}|${i}`, o = p.get(a);
			o ? o.push(e) : p.set(a, [e]);
		}
		for (let e of x) for (let t of ["near", "far"]) {
			let r = p.get(`${e}|${t}`), i = r && this.instanced(this.leafGeom(e, t), this.leafMat, n, r, !0, (e, t, n) => t.copy(F).lerp(I, .45 + .55 * (.6 * e + .4 * n)));
			i && this.leaves.push(i);
		}
		this.stats = {
			planters: d.length,
			leaves: f.length,
			draws: +!!d.length + this.leaves.length
		};
	}
	instanced(e, t, n, r, i, o) {
		if (!r.length) return;
		let s = new c(e, t, r.length), d = new p(), f = new l(), m = new u(), h = new u(), g = new u(0, 0, 1), _ = new a();
		return r.forEach((e, t) => {
			let [r, a, c, l] = y(n.walls, e), u = i ? A(...R(e)) : {
				turn: 0,
				scale: 1,
				tint: 0
			}, p = i ? (u.turn > Math.PI ? Math.PI : 0) + (u.turn / Math.PI - Math.floor(u.turn / Math.PI) - .5) * .5 : 0;
			s.setMatrixAt(t, d.compose(m.set(r, a, c + (i ? (e.role === "trail" ? -1 : 1) * e.sz * (u.scale - 1) : 0)), f.setFromAxisAngle(g, l + p), h.set(e.sx * u.scale, e.sy * Math.min(1, u.scale), e.sz * u.scale))), o(e.tone, _, u.tint), s.setColorAt(t, _);
		}), s.frustumCulled = !1, this.scene.add(s), s;
	}
	render(e, t) {
		let n = this.map, r = this.built;
		if (!this.renderer || !n || !r || n.getZoom() < N.minZoom || t.defaultProjectionData.projectionTransition > .01) return;
		let i = r.uniforms, a = `${i.uCell.value.x},${i.uCell.value.y},${i.uPlants.value},${i.uGlassFromH.value}`;
		if (a !== this.key && (this.key = a, this.build(n, r)), !this.pots && !this.leaves.length) return;
		this.leafU.uTime.value = O(this.still), this.leafU.uWind.value = +!this.still;
		let o = i.uSun.value, s = Math.min(Math.max(o.z * 6, 0), 1);
		this.sun.position.copy(o).multiplyScalar(100), this.sun.intensity = 1.6 * s, this.sky.intensity = .25 + .85 * s, m(this.renderer, this.scene, this.camera, t, this.origin), !this.still && this.leaves.length && h(n);
	}
}, V = /* @__PURE__ */ new WeakMap();
async function H(t, n, r) {
	let i = e(n), a = i.facadePlants.enabled && i.facadePlants.real3d && i.extrusion.shader, o = V.get(t);
	if (!a) {
		o && t.getLayer(P) && t.removeLayer(P), V.delete(t);
		return;
	}
	if (o) {
		!t.getLayer(P) && t.getStyle() && t.addLayer(o, r);
		return;
	}
	if (!t.getStyle()) return;
	let s = new B();
	t.addLayer(s, r), V.set(t, s);
}
export { H as setFacadePlants };
