import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { a as t, i as n, r } from "./height-fog-BIJ4oPeH.js";
import { t as i } from "./anim-clock-CcNz7O9S.js";
import { t as a } from "./quality-D_gPlJE4.js";
import { l as o } from "./disc-clip-CGte5u5q.js";
import { D as s, Dn as c, On as l, T as u, Vt as d, nr as f, rr as p, rt as m, un as h, x as g, zt as _ } from "./three.module-DNVJTf8V.js";
import { r as v, t as y } from "./layer-camera-C9k3Ox_L.js";
import { n as b, r as x } from "./renderers-BXDaajMb.js";
import { t as S } from "./gpu-timer-Dr3LW5TU.js";
import { a as C, i as w, l as T, o as E } from "./realism-light-glsl-CEbqNL0e.js";
var D = "varying vec2 vLocal; varying vec3 vWorld; void main() { vLocal = position.xy; vWorld = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", O = `uniform vec3 uColor; uniform vec3 uGlow; uniform float uAlpha; uniform float uRadius; uniform float uAerial; uniform vec3 uCam; uniform vec3 uSunDir;
uniform float uSunGlow; uniform vec3 uSunGlowColor; uniform float uSunGlowPower; uniform float uClear; uniform float uDisc; varying vec2 vLocal; varying vec3 vWorld;
${C}
${w}
void main() {
  float a = uAlpha;
  vec3 v = vWorld - uCam; float d = max(length(v), 1e-3); vec3 vd = v / d;
  if (uAerial > 0.5) a = min(0.95, 1.0 - pow(1.0 - min(0.95, uAlpha), 1.0 / clamp(abs(vd.z), 0.03, 1.0)));
  // The slices are the disc's cylinder, cut at its radius (nothing drawn outside the globe), a 3 m soft rim;
  // otherwise the square's soft fade towards its edge.
  float rr = length(vLocal);
  if (uDisc > 0.5) { if (rr > uRadius) discard; a *= smoothstep(uRadius, uRadius - 3.0, rr); }
  else a *= smoothstep(uRadius, uRadius * 0.6, rr);
  if (uClear > 0.0) a *= smoothstep(uClear * 0.4, uClear, d);
  if (a < 0.002) discard;
  vec3 col = uColor + uGlow;
  // The veil takes the baked sky's colour just
  // above the horizon in the view's direction (the Sun's glow in it is the sky's own), not one flat colour
  if (uRl > 0.5 && uAerial > 0.5) col = rlHaze(vd) + uGlow;
  else if (uSunGlow > 0.0) { float c = max(dot(vd, uSunDir), 0.0); col += uSunGlowColor * uSunGlow * (0.65 * pow(c, uSunGlowPower) + 0.35 * pow(c, max(1.0, uSunGlowPower * 0.25))); }
  gl_FragColor = vec4(col * a, a); }`, k = (e, n, r) => {
	let i = new s(n), a = t(e, r);
	return a > 0 ? i.lerp(new s(e.groundColor), a) : i;
}, A = (e, t) => {
	let n = r(e, t);
	return n > 0 ? new s(e.glow).multiplyScalar(n) : new s(0, 0, 0);
};
function j(e, t, r, i, a = 0, o, c = !1) {
	let p = new m(), g = c ? new u(r, 128) : new h(r * 2, r * 2), _ = [], v = [], y = [], b = new f(0, 0, 1e6), x = new f(0, 0, 1), S = T();
	for (let u of n(e)) {
		let n = k(e, t, u.height), f = A(e, u.height), m = o ? o({
			uColor: n,
			uGlow: f,
			uAlpha: u.alpha,
			uRadius: r
		}) : new l({
			vertexShader: D,
			fragmentShader: O,
			uniforms: {
				...S,
				uColor: { value: n },
				uGlow: { value: f },
				uAlpha: { value: u.alpha },
				uRadius: { value: r },
				uAerial: { value: i === "z" && e.aerial ? 1 : 0 },
				uCam: { value: b },
				uSunDir: { value: x },
				uSunGlow: { value: i === "z" ? e.sunGlow ?? 0 : 0 },
				uSunGlowColor: { value: new s(e.sunGlowColor || "#ffc98f") },
				uSunGlowPower: { value: e.sunGlowPower ?? 6 },
				uClear: { value: i === "z" ? e.clearNear ?? 0 : 0 },
				uDisc: { value: +!!c }
			},
			transparent: !0,
			depthWrite: !1,
			depthTest: !0,
			side: 2,
			blending: 5,
			blendSrc: 201,
			blendDst: 205
		});
		_.push(m), v.push(n), y.push(u.height);
		let h = new d(g, m);
		h.frustumCulled = !1, h.renderOrder = 10, i === "z" ? h.position.z = a + u.height : (h.rotation.x = -Math.PI / 2, h.position.y = a + u.height), p.add(h);
	}
	return {
		group: p,
		setColor: (t) => {
			v.forEach((n, r) => n.copy(k(e, t, y[r])));
		},
		dispose: () => {
			g.dispose();
			for (let e of _) e.dispose();
		},
		setView: (e, t) => {
			b.copy(e), x.copy(t);
		},
		adopt: (e) => {
			for (let t of _) t instanceof l && E(t.uniforms, e);
		}
	};
}
var M = /* @__PURE__ */ e({
	HeightFogLayer: () => I,
	eyeOf: () => F
}), N = 12e3, P = new p();
function F(e, t, n = new _()) {
	return n.fromArray(e).multiply(t).invert(), P.set(0, 0, 1, 0).applyMatrix4(n), Math.abs(P.w) < 1e-12 ? null : new f(P.x / P.w, P.y / P.w, P.z / P.w);
}
var I = class {
	id = "three:height-fog";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new c();
	camera = new g();
	origin = new _();
	centre = [0, 0];
	stack;
	fog;
	color;
	floor = 0;
	floorKnown = !0;
	probe;
	probedAt;
	sunDir = new f(0, 0, 1);
	cam = new f();
	inv = new _();
	disc = null;
	constructor(e, t, n) {
		this.fog = e, this.color = t, this.probe = n;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = b(e, t), this.recentre(), e.on("moveend", this.onMove);
	}
	onRemove() {
		this.map?.off("moveend", this.onMove), this.stack?.dispose(), x(this.renderer), this.renderer = void 0;
	}
	dens = {
		from: -1,
		to: 0,
		at: -1,
		built: -1
	};
	densityNow() {
		let e = this.dens;
		if (e.at < 0 || e.from < 0) return e.to;
		let t = Math.min(1, Math.max(0, (i() - e.at) / 1.5)), n = t * t * (3 - 2 * t);
		return e.from + (e.to - e.from) * n;
	}
	setLook(e, t) {
		let n = e.enabled ? e.density : 0;
		n !== this.dens.to && (this.dens = {
			from: this.dens.from < 0 ? n : this.densityNow(),
			to: n,
			at: this.dens.from < 0 ? -1 : i(),
			built: this.dens.built
		}), this.fog = e, this.color = t, this.discChanged() ? this.recentre() : this.rebuild();
	}
	setColor(e) {
		this.color = e, this.fog.color || this.stack?.setColor(e), this.map?.triggerRepaint();
	}
	setSun(e, t) {
		let n = e * Math.PI / 180, r = t * Math.PI / 180;
		this.sunDir.set(Math.sin(n) * Math.cos(r), Math.cos(n) * Math.cos(r), Math.sin(r)).normalize(), this.map?.triggerRepaint();
	}
	setFloor(e) {
		this.floorKnown = !0, !(Math.abs(e - this.floor) < 1) && (this.floor = e, this.rebuild());
	}
	viewFloor(e) {
		this.disc ? this.measureDisc() : e === null ? this.floorUnknown() : this.setFloor(e);
	}
	floorUnknown() {
		this.floorKnown = !1, this.map?.triggerRepaint();
	}
	get ready() {
		return this.fog.base >= 0 || this.floorKnown;
	}
	discFloor() {
		let e = this.map, t = this.disc;
		return !e || !t ? null : e.getTerrain() ? e.queryTerrainElevation(t.centre) ?? null : 0;
	}
	discChanged() {
		let e = this.map ? o(this.map) : null, t = this.disc;
		return !!e != !!t || !!e && !!t && (e.centre[0] !== t.centre[0] || e.centre[1] !== t.centre[1] || e.radius !== t.radius);
	}
	measureDisc() {
		if (this.fog.base >= 0) return;
		let e = this.discFloor();
		e === null ? this.floorUnknown() : this.setFloor(e);
	}
	onMove = () => {
		let e = this.map;
		if (!e) return;
		if (this.disc) {
			this.discChanged() && this.recentre();
			return;
		}
		let t = e.getCenter();
		if (this.fog.base < 0 && this.probe && (!this.probedAt || t.distanceTo({
			lng: this.probedAt[0],
			lat: this.probedAt[1]
		}) > 200)) {
			this.probedAt = [t.lng, t.lat];
			let e = this.probe();
			e === null ? this.floorUnknown() : this.setFloor(e);
		}
		let n = e.getCenter(), [r, i] = this.centre;
		n.distanceTo({
			lng: r,
			lat: i
		}) > N * .25 && this.recentre();
	};
	recentre() {
		let e = this.map;
		if (!e) return;
		this.disc = o(e);
		let t = this.disc ? {
			lng: this.disc.centre[0],
			lat: this.disc.centre[1]
		} : e.getCenter();
		this.centre = [t.lng, t.lat], v(t, this.origin), this.disc && this.measureDisc(), this.rebuild();
	}
	rebuild() {
		this.stack &&= (this.scene.remove(this.stack.group), this.stack.dispose(), void 0), this.dens.from < 0 && (this.dens = {
			from: this.fog.enabled ? this.fog.density : 0,
			to: this.fog.enabled ? this.fog.density : 0,
			at: -1,
			built: -1
		});
		let e = this.densityNow();
		if (this.dens.built = e, !this.fog.enabled || !(e > 1e-5)) {
			this.map?.triggerRepaint();
			return;
		}
		let t = this.fog.base >= 0 ? this.fog.base : this.floor;
		this.stack = j({
			...this.fog,
			density: e
		}, this.fog.color || this.color, this.disc ? this.disc.radius : N, "z", t, void 0, !!this.disc), this.map && this.stack.adopt(this.map), this.scene.add(this.stack.group), this.map?.triggerRepaint();
	}
	render(e, t) {
		if (this.dens.at >= 0 && Math.abs(this.densityNow() - this.dens.built) > 1e-5 && (this.rebuild(), this.map?.triggerRepaint()), this.renderer && this.stack && !a(this.map, 3)) {
			if (!this.ready && this.disc) {
				let e = this.discFloor();
				e !== null && this.setFloor(e);
			} else if (!this.ready && this.probe) {
				let e = this.probe();
				e !== null && this.setFloor(e);
			}
			if (!this.ready) this.map?.triggerRepaint();
			else if (!(t.defaultProjectionData.projectionTransition > .01)) {
				if (this.fog.aerial || this.fog.sunGlow || this.fog.clearNear) {
					let e = F(t.defaultProjectionData.mainMatrix, this.origin, this.inv);
					e && this.cam.copy(e), this.stack.setView(this.cam, this.sunDir);
				}
				S(this.renderer.getContext(), this.id, () => y(this.renderer, this.scene, this.camera, t, this.origin));
			}
		}
	}
};
export { M as n, F as t };
