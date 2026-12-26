import { t as e } from "./data-12-ixFeH.js";
import { a as t } from "./park-grow-R130bl57.js";
import { a as n, i as r, o as i, r as a, s as o, t as s } from "./grass-B1NRhkwp.js";
import { t as c } from "./motion-jNm3kfKg.js";
import { t as l } from "./anim-clock-CcNz7O9S.js";
import { r as u } from "./tree-lod-B7-bAm81.js";
import { D as d, Dn as f, En as p, Ht as m, On as h, Vt as g, Z as _, b as v, ct as y, jn as b, lt as x, nr as S, tr as C, x as w, y as T, zt as E } from "./three.module-DNVJTf8V.js";
import { i as D, r as O, t as k } from "./layer-camera-C9k3Ox_L.js";
import { t as A } from "./frame-cap-CHsbSzOC.js";
import { t as j } from "./gpu-timer-Dr3LW5TU.js";
import { n as M, t as N } from "./shared-renderer-Dbk1LU8Q.js";
var P = 4, F = (e) => e >= 160, I = (e, t, n, r) => t.r <= 0 || u(e, 0, 0, t.z, t.r, n, r).inView;
function L() {
	let e = new x(), t = [], n = [], r = [], i = [];
	for (let e = 0; e <= P; e++) for (let i of [-1, 1]) t.push(0, 0, 0), n.push(e / P), r.push(i);
	for (let e = 0; e < P; e++) {
		let t = e * 2;
		i.push(t, t + 1, t + 2, t + 1, t + 3, t + 2);
	}
	return e.setAttribute("position", new _(t, 3)), e.setAttribute("hp", new _(n, 1)), e.setAttribute("side", new _(r, 1)), e.setIndex(i), e;
}
function R(e, t, n, r, i) {
	return new h({
		side: 2,
		depthTest: !0,
		depthWrite: !0,
		uniforms: {
			uTime: t,
			uGrow: n,
			uH: { value: e.height },
			uW: { value: e.width },
			uWind: { value: e.wind },
			uBase: { value: new d(e.base) },
			uTip: { value: new d(e.tip) },
			uAo: { value: e.ao ?? 0 },
			uBack: { value: e.backscatter ?? 0 },
			uSun: r,
			uLowSun: i
		},
		vertexShader: "\n      attribute float hp; attribute float side; attribute vec3 foot; attribute vec4 rnd; attribute float room;\n      uniform float uTime; uniform float uGrow; uniform float uH; uniform float uW; uniform float uWind;\n      uniform vec3 uSun;\n      varying float vH; varying float vShade; varying float vAcross;\n      float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n      float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);\n        return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), u.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), u.x), u.y); }\n      void main() {\n        float height = uH * mix(0.7, 1.3, rnd.y) * uGrow;\n        float width = uW * mix(0.8, 1.2, rnd.w) * (1.0 - hp * 0.9);\n        float a = rnd.x * 6.2831853;\n        vec2 across = vec2(cos(a), sin(a)) * side * width * 0.5;\n        // The wind: its direction drifts slowly over the park, its strength gusts along it; a blade bends with the\n        // square of its height share (the foot stays put), plus its own slight lean.\n        float dir = 0.6 + (vnoise(foot.xy * 0.01 + uTime * 0.03) - 0.5) * 1.2;\n        float gust = vnoise(foot.xy * 0.08 - vec2(cos(dir), sin(dir)) * uTime * 1.6);\n        float bend = (uWind * (0.15 + 0.85 * gust) + rnd.z * 0.25) * hp * hp;\n        vec2 lean = vec2(cos(dir), sin(dir)) * bend * height * 0.55;\n        // The tip stays inside the outline (core/grass.ts\n        // bladeReach): the lean no longer than the foot's room minus half the blade's width\n        float reach = max(0.0, room - 0.05 - width * 0.5), L = length(lean);\n        if (L > reach) lean *= reach / max(L, 1e-4);\n        vec3 p = vec3(foot.xy + across + lean, foot.z + hp * height * (1.0 - 0.25 * bend));\n        vH = hp; vShade = 0.8 + 0.4 * rnd.w - 0.15 * gust * hp;\n        // how much the blade stands across the Sun's light (its face towards the Sun): 1 facing, 0 edge-on\n        vAcross = abs(dot(normalize(vec2(cos(a), sin(a))), normalize(uSun.xy + vec2(1e-4, 0.0))));\n        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n      }",
		fragmentShader: "\n      uniform vec3 uBase; uniform vec3 uTip; uniform float uAo; uniform float uBack; uniform float uLowSun;\n      varying float vH; varying float vShade; varying float vAcross;\n      void main() {\n        vec3 col = mix(uBase, uTip, vH) * vShade;\n        // Quick_Grass (MIT): ambient occlusion by height, dark at the foot of a dense lawn, none at the tip\n        float ao = mix(mix(1.0, 0.25, uAo), 1.0, vH * vH);\n        // the low Sun through the blades (translucence): a warm gain at the tips, more on the blades across the light\n        float back = uBack * uLowSun * vH * vH * (0.4 + 0.6 * vAcross);\n        col = col * ao + uTip * vec3(1.0, 0.85, 0.55) * back * 0.9;\n        gl_FragColor = vec4(col, 1.0);\n      }"
	});
}
var z = class {
	id = "three:grass";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	gl;
	scene = new f();
	camera = new w();
	origin = new E();
	mesh;
	lawn;
	kerb;
	time = { value: 0 };
	grow = { value: 0 };
	sun = { value: new S(0, 0, 1) };
	lowSun = { value: 0 };
	still = c();
	look;
	built = "";
	sphere = {
		r: 0,
		z: 0
	};
	constructor(e) {
		this.look = e;
	}
	setSun(e, t) {
		this.sun.value.set(e[0], e[1], e[2]), this.lowSun.value = t, this.map?.triggerRepaint();
	}
	setLook(e) {
		let t = JSON.stringify(e) !== JSON.stringify(this.look);
		this.look = e, t && (this.built = "", this.build());
	}
	onAdd(e, t) {
		this.map = e, this.gl = t, this.renderer = M(e, t), this.build();
	}
	onRemove() {
		for (let e of [
			this.mesh,
			this.lawn,
			this.kerb
		]) e && (this.scene.remove(e), e.geometry.dispose(), e.material.dispose());
		N(this.gl), this.mesh = void 0, this.lawn = void 0, this.kerb = void 0, this.renderer = void 0, this.gl = void 0, this.map = void 0, this.built = "";
	}
	async build() {
		let t = this.map, c = this.look;
		if (!t || !c.src || this.built === c.src) return;
		this.built = c.src;
		let l = await fetch(e(c.src)).then((e) => e.ok ? e.json() : null).catch(() => null);
		if (!l || this.map !== t || this.look.src !== c.src) return;
		let u = (l.features ?? []).map((e) => e.geometry).filter(Boolean).flatMap((e) => e.type === "Polygon" ? [e.coordinates] : e.type === "MultiPolygon" ? e.coordinates : []);
		if (!u.length) return;
		let f = u[0][0], h = f.reduce((e, t) => [e[0] + t[0] / f.length, e[1] + t[1] / f.length], [0, 0]), _ = O({
			lng: h[0],
			lat: h[1]
		}, this.origin), x = u.map((e) => e.map((e) => e.map(([e, t]) => _(e, t)))), S = r(x, c.spacing, c.max, s), w = t.queryTerrainElevation?.([h[0], h[1]]) ?? 0, E = 111320 * Math.cos(h[1] * Math.PI / 180), D = /* @__PURE__ */ new Map(), k = (e, n) => {
			let r = Math.round(e / 4), i = Math.round(n / 4), a = `${r},${i}`, o = D.get(a);
			return o === void 0 && (o = t.queryTerrainElevation?.([h[0] + r * 4 / E, h[1] + i * 4 / 110540]) ?? w, D.set(a, o)), o;
		};
		this.sphere = {
			r: S.reduce((e, [t, n]) => Math.max(e, Math.hypot(t, n)), 0) + c.height,
			z: w + c.height / 2
		};
		let A = L(), j = new Float32Array(S.length * 3), M = new Float32Array(S.length * 4), N = new Float32Array(S.length);
		S.forEach(([e, t, r], i) => {
			j.set([
				e,
				t,
				k(e, t)
			], i * 3), N[i] = r;
			let a = Math.round(e * 10), o = Math.round(t * 10);
			M.set([
				n(a, o),
				n(o + 11, a),
				n(a + 23, o + 5),
				n(o + 37, a + 3)
			], i * 4);
		}), A.setAttribute("foot", new y(j, 3)), A.setAttribute("rnd", new y(M, 4)), A.setAttribute("room", new y(N, 1)), A.instanceCount = S.length, this.mesh && (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), this.mesh.material.dispose()), this.mesh = new g(A, R(c, this.time, this.grow, this.sun, this.lowSun)), this.mesh.frustumCulled = !1, this.scene.add(this.mesh), this.lawn && (this.scene.remove(this.lawn), this.lawn.geometry.dispose(), this.lawn.material.dispose()), this.kerb && (this.scene.remove(this.kerb), this.kerb.geometry.dispose(), this.kerb.material.dispose());
		let P = [], F = (e, t, n = 0) => [
			e,
			t,
			k(e, t) + .12 + n
		];
		for (let e of x) {
			let { quads: t, edges: n } = o(e, 2);
			for (let [e, n] of t) {
				let t = F(e, n), r = F(e + 2, n), i = F(e + 2, n + 2), a = F(e, n + 2);
				P.push(...t, ...r, ...i, ...t, ...i, ...a);
			}
			for (let e of n) {
				let t = [];
				try {
					t = b.triangulateShape(e.map(([e, t]) => new C(e, t)), []);
				} catch {
					t = [];
				}
				for (let n of t) for (let t of n) P.push(...F(e[t][0], e[t][1]));
			}
		}
		let I = new v();
		I.setAttribute("position", new T(new Float32Array(P), 3)), this.lawn = new g(I, new m({
			color: new d().setStyle(c.base, p),
			side: 2,
			transparent: !0,
			opacity: 1
		})), this.lawn.frustumCulled = !1, this.lawn.renderOrder = -1, this.scene.add(this.lawn);
		let z = [];
		for (let e of x) for (let [t, n, r, a] of i(e)) {
			let e = F(t[0], t[1], .03), i = F(n[0], n[1], .03), o = F(r[0], r[1], .03), s = F(a[0], a[1], .03);
			z.push(...e, ...i, ...o, ...e, ...o, ...s);
		}
		let B = new v();
		B.setAttribute("position", new T(new Float32Array(z), 3)), this.kerb = new g(B, new m({
			color: new d().setStyle(a.color, p),
			side: 2,
			transparent: !0,
			opacity: 1
		})), this.kerb.frustumCulled = !1, this.scene.add(this.kerb), t.triggerRepaint();
	}
	render(e, n) {
		if (!this.renderer || !this.mesh || n.defaultProjectionData.projectionTransition > .01 || (this.grow.value = t()?.hero ?? 0, this.lawn && (this.lawn.material.opacity = Math.min(1, this.grow.value)), this.kerb && (this.kerb.material.opacity = Math.min(1, this.grow.value)), this.grow.value <= .001)) return;
		let r = this.renderer, i = D(this.camera, n, this.origin).elements, a = r.domElement, o = a.clientWidth || a.width, s = a.clientHeight || a.height;
		if (!I(i, this.sphere, o, s)) return;
		let c = this.sphere.r <= 0 || F(u(i, 0, 0, this.sphere.z, this.sphere.r, o, s).px);
		this.mesh.visible = c, this.time.value = this.still ? 0 : l(), !this.still && c && A(this.map), j(this.gl, this.id, () => k(r, this.scene, this.camera, n, this.origin));
	}
};
export { z as GrassLayer };
