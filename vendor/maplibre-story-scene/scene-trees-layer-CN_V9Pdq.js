import { s as e } from "./wind-flow-aXV8KyGN.js";
import { t } from "./motion-jNm3kfKg.js";
import { n, t as r } from "./anim-clock-CYCznRoQ.js";
import { s as i, t as a } from "./scene-trees-BzU4MH__.js";
import { a as o, c as s, i as c, n as l, r as u, t as d } from "./terrain-ground-B2ztM7jl.js";
import { D as f, Dn as p, Ht as m, Mt as h, On as g, dt as _, hn as v, j as y, nr as b, ot as x, x as S, zt as C } from "./three.module-DNVJTf8V.js";
import { r as w, t as T } from "./layer-camera-Bt6SLn8n.js";
import { n as E, r as D } from "./renderers-B4sAkyYO.js";
var O = "\nvarying vec3 vNormal;\nvarying vec3 vColor;\nvoid main() {\n  vec3 c = vec3(1.0);\n  #ifdef USE_INSTANCING_COLOR\n  c = instanceColor;\n  #endif\n  vColor = c;\n  mat4 im = mat4(1.0);\n  #ifdef USE_INSTANCING\n  im = instanceMatrix;\n  #endif\n  vNormal = normalize(mat3(im) * normal);\n  gl_Position = projectionMatrix * modelViewMatrix * im * vec4(position, 1.0);\n}", k = "\nuniform vec3 uLight;\nuniform vec3 uInk;\nuniform float uShade;\nuniform float uCell;\nvarying vec3 vNormal;\nvarying vec3 vColor;\nvoid main() {\n  float lit = step(-0.12, dot(normalize(vNormal), uLight));\n  vec3 col = vColor * mix(uShade, 1.0, lit);\n  if (uCell > 0.5 && lit < 0.5) {\n    vec2 g = fract(gl_FragCoord.xy / uCell) - 0.5;\n    col = mix(col, uInk, step(length(g), 0.26));\n  }\n  gl_FragColor = vec4(col, 1.0);\n}", A = (e, t) => e.setStyle(t, h), j = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new p();
	camera = new S();
	origin = new C();
	crowns;
	hulls;
	trunks;
	uniforms = {
		uLight: { value: new b(-.5, -.4, .77).normalize() },
		uInk: { value: new f() },
		uShade: { value: .82 },
		uCell: { value: 0 }
	};
	crownMat = new g({
		vertexShader: O,
		fragmentShader: k,
		uniforms: this.uniforms
	});
	hullMat = new m({
		color: "#161616",
		side: 1
	});
	trunkMat = new m({ color: "#161616" });
	look;
	trees;
	local = [];
	terrainRev = new d();
	groundsAt = -1;
	groundUser = { ready: () => this.groundsReady() };
	start = r();
	still = t();
	written = {
		mpp: NaN,
		done: !1
	};
	mtx = new C();
	pos = new b();
	scl = new b();
	q = new v();
	constructor(e, t, n) {
		this.id = e, this.trees = t, this.look = n, this.tint();
	}
	tint() {
		A(this.uniforms.uInk.value, this.look.ink), this.uniforms.uShade.value = Math.min(1, Math.max(0, this.look.shade)), this.uniforms.uCell.value = Math.max(0, this.look.tonePx) * (typeof window < "u" && window.devicePixelRatio || 1), this.hullMat.color.set(this.look.ink), this.trunkMat.color.set(this.look.ink);
	}
	set(e, t, n = !1) {
		this.trees = e, this.look = t, n && (this.start = r()), this.tint(), this.rebuild();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = E(e, t), this.start = r(), e.on("idle", this.settle), this.terrainRev.watch(e), o(e, this.groundUser), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.settle), this.terrainRev.unwatch(), this.map && u(this.map, this.groundUser), this.clear(), this.crownMat.dispose(), this.hullMat.dispose(), this.trunkMat.dispose(), D(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	clear() {
		for (let e of [
			this.hulls,
			this.trunks,
			this.crowns
		]) e && (this.scene.remove(e), e.geometry.dispose());
		this.crowns = this.hulls = this.trunks = void 0;
	}
	settle = () => this.readGroundsIfDue(!0);
	readGroundsIfDue(e = !1) {
		let t = this.map;
		if (!t || !this.local.length) return;
		let n = e || this.groundsAt !== this.terrainRev.value;
		(n || !this.local.every((e) => e.ground !== null)) && (this.groundsAt = this.terrainRev.value, s(t, this.local, n) && (this.written.mpp = NaN, t.triggerRepaint()));
	}
	groundsReady() {
		let e = this.map;
		if (!e || !this.crowns || e.getZoom() < this.look.minZoom || e.getLayoutProperty(this.id, "visibility") === "none") return !0;
		this.readGroundsIfDue();
		let t = e.getBounds();
		return c(this.local, (e, n) => t.contains([e, n]));
	}
	rebuild() {
		let e = this.map;
		if (!e) return;
		if (this.clear(), this.local = [], !this.trees.length) {
			e.triggerRepaint();
			return;
		}
		let t = {
			lng: this.trees.reduce((e, t) => e + t.lng, 0) / this.trees.length,
			lat: this.trees.reduce((e, t) => e + t.lat, 0) / this.trees.length
		}, n = w(t, this.origin);
		this.groundsAt = this.terrainRev.value, this.local = this.trees.map((t) => {
			let [r, i] = n(t.lng, t.lat);
			return {
				lng: t.lng,
				lat: t.lat,
				x: r,
				y: i,
				ground: l(e, t.lng, t.lat)
			};
		});
		let r = this.trees.length, i = new x(1, 1);
		this.crowns = new _(i, this.crownMat, r), this.hulls = new _(i.clone(), this.hullMat, r), this.trunks = new _(new y(1, 1, 1, 6).rotateX(Math.PI / 2), this.trunkMat, r);
		let a = new f();
		this.trees.forEach((e, t) => this.crowns.setColorAt(t, A(a, this.look.groups[e.group]?.crown ?? "#ffffff"))), this.crowns.instanceColor && (this.crowns.instanceColor.needsUpdate = !0);
		for (let e of [
			this.hulls,
			this.trunks,
			this.crowns
		]) e.frustumCulled = !1, this.scene.add(e);
		this.written.mpp = NaN, e.triggerRepaint();
	}
	write(e, t, n) {
		let { mtx: r, pos: o, scl: s, q: c, look: l } = this, u = Math.max(0, l.outlinePx) * e, d = Math.min(1, Math.max(0, ((this.map?.getZoom() ?? l.minZoom + 1) - l.minZoom) / .5)), f = d * d * (3 - 2 * d), p = !0;
		this.trees.forEach((d, m) => {
			let h = this.local[m], g = n || t < 0 ? 1 : a(t, d.seed, l);
			g < 1 && (p = !1);
			let _ = i(d.crown, l.minPx, e) * Math.max(1e-4, g * f), v = d.crown * _, y = d.trunk * _, b = Math.max(.09 * v, .75 * e * Math.min(1, g * f * 4));
			if (h.ground === null) {
				r.makeScale(0, 0, 0), this.trunks.setMatrixAt(m, r), this.crowns.setMatrixAt(m, r), this.hulls.setMatrixAt(m, r);
				return;
			}
			let x = h.ground + y + v * .8;
			this.trunks.setMatrixAt(m, r.compose(o.set(h.x, h.y, h.ground + y / 2), c, s.set(b, b, y))), this.crowns.setMatrixAt(m, r.compose(o.set(h.x, h.y, x), c, s.set(v, v, v)));
			let S = u > 0 ? v + u * Math.min(1, g * f * 4) : 1e-4;
			this.hulls.setMatrixAt(m, r.compose(o.set(h.x, h.y, x), c, s.set(S, S, S)));
		});
		for (let e of [
			this.crowns,
			this.hulls,
			this.trunks
		]) e.instanceMatrix.needsUpdate = !0;
		this.written = {
			mpp: e,
			done: p
		};
	}
	render(t, i) {
		let a = this.map;
		if (!this.renderer || !a || !this.crowns || i.defaultProjectionData.projectionTransition > .01 || a.getZoom() < this.look.minZoom) return;
		let o = this.still && !n(), s = n() ? r() - this.look.startAt : r() - this.start, c = e(a.getCenter().lat, a.getZoom());
		this.readGroundsIfDue(), (n() || !this.written.done || !(Math.abs(c - this.written.mpp) <= c * .002)) && this.write(c, s, o), T(this.renderer, this.scene, this.camera, i, this.origin), !this.written.done && !o && a.triggerRepaint();
	}
};
export { j as SceneTreesLayer };
