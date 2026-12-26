import { a as e, i as t, o as n, r } from "./clouds-BaX7fVb_.js";
import { t as i } from "./motion-jNm3kfKg.js";
import { t as a } from "./anim-clock-CcNz7O9S.js";
import { a as o, l as s, o as c, t as l } from "./quality-D_gPlJE4.js";
import { l as u } from "./disc-clip-CGte5u5q.js";
import { B as d, D as f, Dn as p, H as m, Ht as h, Ut as g, Vt as _, at as v, cn as y, ct as b, dt as x, hn as S, j as C, nr as w, rt as T, sn as E, tr as D, un as O, zt as k } from "./three.module-DNVJTf8V.js";
import { r as A } from "./layer-camera-C9k3Ox_L.js";
import { n as j, r as M } from "./renderers-BXDaajMb.js";
import { n as N, t as P } from "./cloud-sprites-SEbjZbYr.js";
var F = (e, t = .28) => e * (.5 + t), I = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
};
function L(e, n, r, i, a, o = 0) {
	if (a.mode === "off" || !(a.coverage > 0) || !(a.opacity > 0) || !(r > 0)) return [];
	let s = Math.max(1, Math.round(a.discCount ?? 12)), c = Math.max(1, Math.min(s, Math.round(a.coverage * s))), l = (a.discSize ?? r * .3) * ((a.size || 1500) / 1500), u = a.discAltitude ?? 140, d = a.discDrift ?? 6, f = a.wind * Math.PI / 180, p = Math.sin(f), m = Math.cos(f), h = m, g = -p, _ = [];
	for (let s = 0; s < c; s++) {
		let c = l * (.7 + .6 * t(s, 28, 5)), f = r - F(c, a.puff);
		if (f <= 1) continue;
		let v = (t(s, 28, 2) * 2 - 1) * f * .85, y = Math.sqrt(f * f - v * v), b = 2 * y, x = ((t(s, 28, 3) * b + d * i) % b + b) % b - y, S = 1 - I(.65 * y, y, Math.abs(x));
		S <= .001 || _.push({
			x: e + p * x + h * v,
			y: n + m * x + g * v,
			alt: o + u * (.85 + .3 * t(s, 28, 4)),
			size: c,
			opacity: a.opacity * (.7 + .3 * t(s, 28, 6)) * S,
			rotation: t(s, 28, 7) * Math.PI * 2,
			seed: s + Math.round(c) * 100 + .5
		});
	}
	return _;
}
var R = (e, t) => {
	"updateRanges" in e ? e.updateRanges[0] = t : e.updateRange = t;
}, z = /* @__PURE__ */ new k(), B = /* @__PURE__ */ new w(), V = /* @__PURE__ */ new S(), H = /* @__PURE__ */ new w(), U = /* @__PURE__ */ new S(), W = /* @__PURE__ */ new w(), G = (e) => class extends e {
	constructor() {
		super();
		let e = parseInt("186".replace(/\D+/g, "")) >= 154 ? "opaque_fragment" : "output_fragment";
		this.onBeforeCompile = (t) => {
			t.vertexShader = "attribute float cloudOpacity;\n               varying float vOpacity;\n              " + t.vertexShader.replace("#include <fog_vertex>", "#include <fog_vertex>\n                 vOpacity = cloudOpacity;\n                "), t.fragmentShader = "varying float vOpacity;\n              " + t.fragmentShader.replace(`#include <${e}>`, `#include <${e}>
                 gl_FragColor = vec4(outgoingLight, diffuseColor.a * vOpacity);
                `);
		};
	}
}, K = class extends T {
	constructor({ limit: e = 200, range: t, material: n = g, texture: r, frustumCulled: i = !0 } = {}) {
		super(), this.name = "Clouds", this.ref = this;
		let a = this, o = new O(1, 1), s = new Float32Array(Array.from({ length: e }, () => 1)), c = new Float32Array(Array.from({ length: e }, () => [
			1,
			1,
			1
		]).flat()), l = new b(s, 1);
		l.setUsage(m), o.setAttribute("cloudOpacity", l);
		let u = new (G(n))();
		u.map = r, u.transparent = !0, u.depthWrite = !1, u.needsUpdate = !0, this.cloudMaterial = u, this.instance = new x(o, u, e);
		let d = this.instance;
		d.matrixAutoUpdate = !1, d.frustumCulled = i, d.instanceColor = new b(c, 3), d.instanceColor.setUsage(m), a.add(d);
		let f = [], p = () => {
			let e = f.length, t = 0;
			for (let e = 0; e < this.ref.children.length; e++) {
				let n = this.ref.children[e];
				n.cloudStateArray && (t += n.cloudStateArray.length);
			}
			if (e === t) return f;
			f.length = 0;
			for (let e = 0; e < this.ref.children.length; e++) {
				let t = this.ref.children[e];
				t.cloudStateArray && f.push(...t.cloudStateArray);
			}
			return h(), f;
		}, h = () => {
			let n = Math.min(e, t === void 0 ? e : t, f.length);
			d.count = n, R(d.instanceMatrix, {
				offset: 0,
				count: n * 16
			}), d.instanceColor && R(d.instanceColor, {
				offset: 0,
				count: n * 3
			}), R(d.geometry.attributes.cloudOpacity, {
				offset: 0,
				count: n
			});
		}, _ = 0, v = 0, y, C = new S(), T = new w(0, 0, 1), E = new w();
		this.update = (e, t, n) => {
			_ = t, z.copy(d.matrixWorld).invert(), e.matrixWorld.decompose(H, U, W);
			let r = p();
			for (v = 0; v < r.length; v++) y = r[v], y.ref.matrixWorld.decompose(B, V, W), B.add(E.copy(y.position).applyQuaternion(V).multiply(W)), V.copy(U).multiply(C.setFromAxisAngle(T, y.rotation += n * y.rotationFactor)), W.multiplyScalar(y.volume + (1 + Math.sin(_ * y.density * y.speed)) / 2 * y.growth), y.matrix.compose(B, V, W).premultiply(z), y.dist = B.distanceTo(H);
			for (r.sort((e, t) => t.dist - e.dist), v = 0; v < r.length; v++) y = r[v], s[v] = y.opacity * (y.dist < y.fade - 1 ? y.dist / y.fade : 1), d.setMatrixAt(v, y.matrix), d.setColorAt(v, y.color);
			d.geometry.attributes.cloudOpacity.needsUpdate = !0, d.instanceMatrix.needsUpdate = !0, d.instanceColor && (d.instanceColor.needsUpdate = !0);
		};
	}
}, q = 0, J = class extends T {
	constructor({ opacity: e = 1, speed: t = 0, bounds: n = new w().fromArray([
		5,
		1,
		1
	]), segments: r = 20, color: i = new f("#ffffff"), fade: a = 10, volume: o = 6, smallestVolume: s = .25, distribute: c = null, growth: l = 4, concentrate: u = "inside", seed: d = Math.random() } = {}) {
		super(), this.name = "cloud_" + q++, this.seed = d, this.segments = r, this.bounds = n, this.concentrate = u, this.volume = o, this.smallestVolume = s, this.distribute = c, this.growth = l, this.speed = t, this.fade = a, this.opacity = e, this.color = i, this.ref = this, this.cloudStateArray = [], this.updateCloud();
	}
	updateCloudStateArray() {
		if (this.cloudStateArray.length === this.segments) return;
		let { segments: e, uuid: t } = this;
		if (this.cloudStateArray.length > this.segments) this.cloudStateArray.splice(0, this.cloudStateArray.length - this.segments);
		else for (let n = this.cloudStateArray.length; n < e; n++) this.cloudStateArray.push({
			segments: e,
			bounds: new w(1, 1, 1),
			position: new w(),
			uuid: t,
			index: n,
			ref: this,
			dist: 0,
			matrix: new k(),
			volume: 0,
			length: 0,
			speed: 0,
			growth: 0,
			opacity: 1,
			fade: 0,
			density: 0,
			rotation: Math.PI / e * n,
			rotationFactor: 0,
			color: new f()
		});
	}
	updateCloud() {
		let { volume: e, color: t, speed: n, growth: r, opacity: i, fade: a, bounds: o, seed: s, cloudStateArray: c, distribute: l, segments: u, concentrate: d, smallestVolume: f } = this;
		this.updateCloudStateArray();
		let p = 0;
		function m() {
			let e = Math.sin(s + p) * 1e4;
			return p++, e - Math.floor(e);
		}
		c.forEach((s, c) => {
			s.segments = u, s.volume = e, s.color = t, s.speed = n, s.growth = r, s.opacity = i, s.fade = a, s.bounds.copy(o), s.density = Math.max(.5, m()), s.rotationFactor = Math.max(.2, .5 * m()) * n;
			let p = l?.(s, c);
			(p || u > 1) && s.position.copy(s.bounds).multiply(p?.point ?? {
				x: m() * 2 - 1,
				y: m() * 2 - 1,
				z: m() * 2 - 1
			});
			let h = Math.abs(s.position.x), g = Math.abs(s.position.y), _ = Math.abs(s.position.z), v = Math.max(h, g, _);
			s.length = 1, h === v && (s.length -= h / s.bounds.x), g === v && (s.length -= g / s.bounds.y), _ === v && (s.length -= _ / s.bounds.z), s.volume = (p?.volume === void 0 ? Math.max(Math.max(0, f), d === "random" ? m() : d === "inside" ? s.length : 1 - s.length) : p.volume) * e;
		});
	}
};
function Y(e, t = 1600, n = !1, r) {
	let i = new K({
		texture: e,
		limit: t,
		frustumCulled: !1,
		...r ? { material: r } : {}
	});
	i.instance.frustumCulled = !1, n && (i.instance.castShadow = !0, i.cloudMaterial.alphaTest = .3);
	let a = /* @__PURE__ */ new Map();
	return {
		group: i,
		sync(e, t, n, r) {
			let o = /* @__PURE__ */ new Set();
			for (let s of e) {
				o.add(s.seed);
				let e = a.get(s.seed);
				if (e || (e = new J({
					seed: s.seed * 1e3,
					segments: Math.round(n.segments),
					concentrate: "outside",
					volume: s.size * n.puff,
					smallestVolume: .3,
					growth: s.size * .03,
					speed: .15,
					fade: 0,
					opacity: s.opacity,
					color: new f(r)
				}), e.bounds.set(s.size * .5, t === "z" ? s.size * .35 : s.size * .12, t === "z" ? s.size * .12 : s.size * .35), e.updateCloud(), a.set(s.seed, e), i.add(e)), e.color.set(r), Math.abs(e.opacity - s.opacity) > .001) {
					e.opacity = s.opacity;
					for (let t of e.cloudStateArray) t.opacity = s.opacity;
				}
				t === "z" ? e.position.set(s.x, s.y, s.alt) : e.position.set(s.x, s.alt, -s.y), e.rotation.set(0, 0, 0), e.updateMatrixWorld();
			}
			for (let [e, t] of a) o.has(e) || (i.remove(t), a.delete(e));
		},
		update: (e, t) => i.update(e, t, 0),
		dispose: () => {
			i.instance.geometry.dispose(), i.cloudMaterial.dispose(), e.dispose();
		}
	};
}
var X = (e, t) => {
	let n = Math.sin(e * 9301.13 + t * 49.297) * 233280.7;
	return n - Math.floor(n);
};
function Z(e) {
	let t = 2 + Math.floor(X(e, 0) * 2), n = [];
	for (let r = 0; r < t; r++) {
		let t = .55 + .4 * X(e, r + 1) - r * .12, i = new C(t, t * 1.08, .12, 7, 1);
		i.rotateX(Math.PI / 2);
		let a = i.attributes.position;
		for (let t = 0; t < a.count; t++) {
			let n = a.getX(t), r = a.getY(t), i = Math.atan2(r, n);
			if (Math.hypot(n, r) < 1e-6) continue;
			let o = .85 + .3 * X(e, 10 + Math.round((i + Math.PI) / (2 * Math.PI) * 7));
			a.setXY(t, n * o, r * o);
		}
		i.translate((X(e, r + 20) - .5) * .5, (X(e, r + 30) - .5) * .35, r * .11), i.computeVertexNormals(), n.push(i);
	}
	return n;
}
function Q() {
	let e = new T(), t = new g({
		color: "#ffffff",
		flatShading: !0,
		transparent: !0,
		opacity: .95
	}), n = /* @__PURE__ */ new Map();
	return {
		group: e,
		sync(r, i, a, o) {
			t.color.set(o), t.opacity = Math.min(1, a.opacity * 1.8);
			let s = /* @__PURE__ */ new Set();
			for (let a of r) {
				s.add(a.seed);
				let r = n.get(a.seed);
				if (!r) {
					r = new T();
					for (let e of Z(a.seed)) {
						let n = new _(e, t);
						n.frustumCulled = !1, r.add(n);
					}
					n.set(a.seed, r), e.add(r);
				}
				let o = a.size * .5;
				i === "z" ? (r.position.set(a.x, a.y, a.alt), r.rotation.set(0, 0, a.rotation), r.scale.set(o, o, o * 1.6)) : (r.position.set(a.x, a.alt, -a.y), r.rotation.set(-Math.PI / 2, 0, a.rotation), r.scale.set(o, o, o * 1.6)), r.updateMatrixWorld();
			}
			for (let [t, r] of n) s.has(t) || (e.remove(r), r.traverse((e) => e.geometry?.dispose()), n.delete(t));
		},
		dispose: () => {
			e.traverse((e) => e.geometry?.dispose()), t.dispose();
		}
	};
}
function ee(e, t, n, r) {
	if (r <= 0 || n <= 0) return 0;
	let i = n / 2, a = Math.max(80, n * .2), o = Math.abs(e - t), s = Math.min(1, Math.max(0, (i + a - o) / a)), c = s * s * (3 - 2 * s);
	return Math.min(.9, c * (.25 + .65 * Math.min(1, r)));
}
var $ = 14e3, te = .6435011087932844, ne = class {
	id = "three:clouds";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new p();
	camera = new y();
	origin = new k();
	centre = [0, 0];
	quads;
	puffs;
	slabs;
	look;
	color;
	sun = {
		azimuth: 180,
		altitude: -10
	};
	ground = 0;
	sunLight;
	reducedMotion = i();
	veilScene = new p();
	veilCamera = new E(-1, 1, 1, -1, 0, 1);
	veilMat = new h({
		color: "#ffffff",
		transparent: !0,
		opacity: 0,
		depthTest: !1,
		depthWrite: !1
	});
	rimU = {
		uRim: { value: 0 },
		uRimColor: { value: new f("#ffb866") },
		uSunView: { value: new w(0, 0, 1) }
	};
	sunWorld = new w(0, 0, 1);
	clip = {
		uDiscC: { value: new D() },
		uDiscR: { value: 0 }
	};
	constructor(e, t) {
		this.look = e, this.color = t;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = j(e, t), this.quads = P(N(), this.look.color || this.color, 80, this.clip), this.scene.add(this.quads.group), this.puffs = Y(N(), 2e3), re(this.puffs.group.cloudMaterial, this.rimU), this.scene.add(this.puffs.group), this.slabs = Q(), this.scene.add(this.slabs.group), this.scene.add(new v("#ffffff", "#8a97a8", 1.6)), this.sunLight = new d("#fff4e0", 1.2), this.sunLight.position.set(0, -1, 1), this.scene.add(this.sunLight), this.veilScene.add(new _(new O(2, 2), this.veilMat)), this.recentre(), e.on("moveend", this.onMove);
	}
	onRemove() {
		this.map?.off("moveend", this.onMove), this.quads?.dispose(), this.puffs?.dispose(), this.slabs?.dispose(), this.veilMat.dispose(), M(this.renderer), this.renderer = void 0;
	}
	setLook(t, n) {
		this.look = t, this.color = n, this.rimU.uRim.value = this.sun.altitude > -1 ? t.rim ?? 0 : 0, this.rimU.uRimColor.value.set(e(this.sun.altitude, t.rimColor)), this.quads?.setColor(t.color || n), this.map?.triggerRepaint();
	}
	setSun(t, n, r) {
		this.sun = {
			azimuth: t,
			altitude: n
		}, this.color = r;
		{
			let e = t * Math.PI / 180, r = n * Math.PI / 180;
			this.sunWorld.set(Math.sin(e) * Math.cos(r), Math.cos(e) * Math.cos(r), Math.sin(r)).normalize();
		}
		this.rimU.uRimColor.value.set(e(n, this.look.rimColor)), this.rimU.uRim.value = n > -1 ? this.look.rim ?? 0 : 0, this.look.color || this.quads?.setColor(r);
		let i = t * Math.PI / 180, a = Math.max(5, n) * Math.PI / 180;
		this.sunLight?.position.set(Math.sin(i) * Math.cos(a), Math.cos(i) * Math.cos(a), Math.sin(a)), this.sunLight && (this.sunLight.intensity = n > 0 ? 1.2 : .15), this.map?.triggerRepaint();
	}
	setGround(e) {
		this.ground = e;
	}
	centreLngLat() {
		return this.centre;
	}
	onMove = () => {
		let e = this.map;
		if (!e) return;
		let t = e.getCenter(), [n, r] = this.centre;
		t.distanceTo({
			lng: n,
			lat: r
		}) > $ * .3 && this.recentre();
	};
	recentre() {
		let e = this.map;
		if (!e) return;
		let t = e.getCenter();
		this.centre = [t.lng, t.lat], A(t, this.origin);
	}
	render(e, t) {
		if (!this.renderer || !this.quads || this.look.mode === "off" || l(this.map, 3) || !this.puffs || t.defaultProjectionData.projectionTransition > .01) return;
		let i = this.map, d = i.getCenter(), [f, p] = A(this.centre)(d.lng, d.lat), m = this.reducedMotion ? 0 : a(), h = u(i), g, _ = this.look.altitude - this.ground;
		if (h) {
			let [e, t] = A(this.centre)(h.centre[0], h.centre[1]), n = this.look;
			g = L(e, t, h.radius, m, n, this.ground), _ = n.discAltitude ?? 140, this.clip.uDiscC.value.set(e, t), this.clip.uDiscR.value = h.radius;
		} else g = s(r(f, p, $, m, this.look), c(o(i))), this.clip.uDiscR.value = 0;
		let v = this.look.color || this.color;
		this.quads.set(g, n(this.sun.azimuth, this.sun.altitude, _), "z", this.ground, o(i) >= 2 ? 0 : this.look.shadows, !1);
		let y = this.look.style === "slabs";
		this.puffs?.sync(y ? [] : g, "z", this.look, v), this.slabs?.sync(y ? g : [], "z", this.look, v);
		let b = i.getContainer().clientHeight || 1080, x = 78271.51696 * Math.cos(d.lat * Math.PI / 180) / 2 ** i.getZoom(), S = .5 * b / Math.tan(te / 2) * x, C = i.getPitch() * Math.PI / 180, w = i.getBearing() * Math.PI / 180;
		this.camera.position.set(f - Math.sin(w) * S * Math.sin(C), p - Math.cos(w) * S * Math.sin(C), this.ground + S * Math.cos(C)), this.camera.up.set(0, 0, 1), this.camera.lookAt(f, p, this.ground), this.camera.updateMatrixWorld(!0), this.rimU.uSunView.value.copy(this.sunWorld).transformDirection(this.camera.matrixWorldInverse);
		try {
			this.puffs?.update(this.camera, m);
		} catch (e) {
			console.warn("clouds: puffs off", e), this.puffs?.dispose(), this.scene.remove(this.puffs.group), this.puffs = void 0;
		}
		let T = new k().fromArray(Array.from(t.defaultProjectionData.mainMatrix));
		this.camera.projectionMatrix.copy(T.multiply(this.origin).multiply(this.camera.matrixWorld)), this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(), this.renderer.resetState(), this.renderer.render(this.scene, this.camera);
		let E = h ? 0 : ee(this.camera.position.z, this.look.altitude, this.look.thickness, this.look.coverage) * this.look.opacity * 1.6;
		E > .01 && (this.veilMat.color.set(v), this.veilMat.opacity = Math.min(.9, E), this.renderer.render(this.veilScene, this.veilCamera)), this.look.drift > 0 && !this.reducedMotion && i.triggerRepaint();
	}
};
function re(e, t) {
	let n = e.onBeforeCompile.bind(e);
	e.onBeforeCompile = (e, r) => {
		n(e, r), Object.assign(e.uniforms, t), e.fragmentShader = "uniform float uRim; uniform vec3 uRimColor; uniform vec3 uSunView;\n" + e.fragmentShader.replace("gl_FragColor = vec4(outgoingLight, diffuseColor.a * vOpacity);", "gl_FragColor = vec4(outgoingLight, diffuseColor.a * vOpacity);\n       if (uRim > 0.0) { float c = max(dot(normalize(-vViewPosition), normalize(uSunView)), 0.0);\n         float g = uRim * (pow(c, 6.0) * 0.8 + pow(c, 2.0) * 0.2) * (0.35 + 0.65 * (1.0 - clamp(gl_FragColor.a, 0.0, 1.0)));\n         gl_FragColor.rgb += uRimColor * g; }");
	}, e.customProgramCacheKey = () => "od-cloud-lining", e.needsUpdate = !0;
}
export { ne as CloudLayer };
