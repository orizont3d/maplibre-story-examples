import { t as e } from "./data-B5gVUXGp.js";
import { r as t } from "./fx-BVC9kUCe.js";
import { o as n, t as r } from "./globe-math-Cbq0OgZm.js";
import { D as i, Dn as a, Et as o, Fn as s, On as c, Ot as l, Vt as u, b as d, fn as f, nr as p, x as m, y as h, zt as g } from "./three.module-DNVJTf8V.js";
import { i as _, n as v, r as y } from "./renderers-B4sAkyYO.js";
var b = 6371;
function x(e, t = 1) {
	let r = new Float32Array(e.length * 3), i = new Float32Array(e.length), a = new Float32Array(e.length);
	return e.forEach(([e, o, s, c], l) => {
		let u = Math.max(.5, 1 - s * t / b), [d, f, p] = n(e, o);
		r.set([
			d * u,
			f * u,
			p * u
		], l * 3), i[l] = c, a[l] = s;
	}), {
		positions: r,
		mags: i,
		depths: a
	};
}
var S = "\nuniform float uVeil; uniform vec3 uCamera; varying vec3 vNormal;\nvoid main() {\n  float facing = smoothstep(-0.05, 0.25, dot(normalize(vNormal), normalize(uCamera)));\n  gl_FragColor = vec4(0.01, 0.02, 0.05, uVeil * facing);\n}", C = "\nattribute float aMag; attribute float aDepth;\nuniform float uPixelRatio; uniform float uSize; uniform vec3 uCamera; uniform vec3 uShallow; uniform vec3 uDeep;\nvarying vec3 vColor; varying float vAlpha;\nvoid main() {\n  gl_Position = projectionMatrix * vec4(position, 1.0);\n  // Hidden on the far side (the camera is outside the sphere; the surface point above the quake faces it or not).\n  float facing = dot(normalize(position), normalize(uCamera));\n  vAlpha = smoothstep(-0.02, 0.2, facing);\n  vColor = mix(uShallow, uDeep, clamp((aDepth - 60.0) / 140.0, 0.0, 1.0));\n  // The size follows the magnitude (energy-like, M4 small, M7.5 wide) and the globe's size on screen.\n  float px = uSize * pow(1.9, aMag - 4.0) * uPixelRatio;\n  gl_PointSize = clamp(px * gl_Position.w / gl_Position.w, 1.5 * uPixelRatio, 64.0 * uPixelRatio);\n}", w = "\nvarying vec3 vColor; varying float vAlpha;\nvoid main() {\n  float d = length(gl_PointCoord - 0.5) * 2.0;\n  float a = (1.0 - smoothstep(0.35, 1.0, d)) * 0.85 + (1.0 - smoothstep(0.0, 0.3, d)) * 0.5;\n  gl_FragColor = vec4(vColor * a, a * vAlpha);\n}", T = class {
	id = "three:quake-nest";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new a();
	camera = new m();
	inverse = new g();
	uCamera = { value: new p(0, 0, 3) };
	veil;
	points;
	stalks;
	look;
	events;
	pixelRatio = { value: 1 };
	constructor(e, t) {
		this.look = e, this.events = t, this.veil = new u(new s(1.0008, 96, 64), new c({
			vertexShader: "varying vec3 vNormal; void main() { vNormal = position; gl_Position = projectionMatrix * vec4(position, 1.0); }",
			fragmentShader: S,
			uniforms: {
				uVeil: { value: e.veil },
				uCamera: this.uCamera
			},
			transparent: !0,
			depthTest: !1,
			depthWrite: !1,
			side: 0
		})), this.veil.renderOrder = 0, this.scene.add(this.veil), this.build();
	}
	setLook(e) {
		this.look = e, this.veil.material.uniforms.uVeil.value = e.veil, this.build(), this.map?.triggerRepaint();
	}
	build() {
		for (let e of [this.points, this.stalks]) e && (this.scene.remove(e), e.geometry.dispose(), e.material.dispose());
		let { positions: e, mags: t, depths: r } = x(this.events, this.look.depthScale), a = new d();
		a.setAttribute("position", new h(e, 3)), a.setAttribute("aMag", new h(t, 1)), a.setAttribute("aDepth", new h(r, 1)), this.points = new f(a, new c({
			vertexShader: C,
			fragmentShader: w,
			transparent: !0,
			depthTest: !1,
			depthWrite: !1,
			blending: 2,
			uniforms: {
				uPixelRatio: this.pixelRatio,
				uSize: { value: this.look.size },
				uCamera: this.uCamera,
				uShallow: { value: new i(this.look.shallow) },
				uDeep: { value: new i(this.look.deep) }
			}
		})), this.points.frustumCulled = !1, this.points.renderOrder = 2;
		let s = [...this.events].sort((e, t) => t[3] - e[3]).slice(0, 3), u = new Float32Array(s.length * 6);
		s.forEach(([e, t, r], i) => {
			let [a, o, s] = n(e, t), c = 1 - r * this.look.depthScale / 6371;
			u.set([
				a * c,
				o * c,
				s * c,
				a * 1.001,
				o * 1.001,
				s * 1.001
			], i * 6);
		});
		let p = new d();
		p.setAttribute("position", new h(u, 3)), this.stalks = new l(p, new o({
			color: this.look.shallow,
			transparent: !0,
			opacity: .55,
			depthTest: !1,
			depthWrite: !1
		})), this.stalks.frustumCulled = !1, this.stalks.renderOrder = 1, this.scene.add(this.stalks, this.points);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = v(e, t);
	}
	onRemove() {
		for (let e of [
			this.points,
			this.stalks,
			this.veil
		]) e && (e.geometry.dispose(), e.material.dispose());
		y(this.renderer), this.renderer = void 0;
	}
	render(e, t) {
		let n = t.defaultProjectionData;
		if (!this.renderer || n.projectionTransition <= .01) return;
		this.camera.projectionMatrix.fromArray(Array.from(n.mainMatrix)), this.inverse.copy(this.camera.projectionMatrix).invert(), this.camera.projectionMatrixInverse.copy(this.inverse), this.uCamera.value.fromArray(r(this.inverse.elements)), this.pixelRatio.value = this.map?.getPixelRatio() ?? 1, this.renderer.resetState();
		let i = this.renderer;
		_(i, { sortObjects: !0 }, () => i.render(this.scene, this.camera));
	}
}, E = "three:quake-nest", D = /* @__PURE__ */ new Map();
async function O(n, r, i) {
	let a = t(i).xray;
	n.getLayer(E) && n.removeLayer(E);
	let o = r.sources.vrancea;
	if (!a.enabled || !o) return;
	let s = e(o.url);
	D.has(s) || D.set(s, fetch(s).then((e) => e.ok ? e.json() : { events: [] }).then((e) => e.events).catch(() => []));
	let c = await D.get(s);
	c.length && n.getStyle() && t(i).xray.enabled && !n.getLayer(E) && n.addLayer(new T({
		...a,
		shallow: a.shallow || i.ui?.sun || "#ff952f",
		deep: a.deep || i.ui?.["accent-secondary"] || i.palette.accent
	}, c));
}
export { O as setXray };
