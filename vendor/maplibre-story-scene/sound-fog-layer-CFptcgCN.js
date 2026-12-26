import { i as e, l as t } from "./noise-volume-CUMoot2-.js";
import { a as n, c as r, d as i, f as a, l as o, o as s, r as c, s as l, t as u } from "./sound-particles-D8DKDngf.js";
import { t as d } from "./motion-jNm3kfKg.js";
import { t as f } from "./anim-clock-CcNz7O9S.js";
import { D as p, Dn as m, On as h, Vt as g, ct as _, lt as v, tr as y, x as b, y as x, zt as S } from "./three.module-DNVJTf8V.js";
import { i as C, r as w, t as T } from "./layer-camera-C9k3Ox_L.js";
import { n as E, r as D } from "./renderers-BXDaajMb.js";
import { onVolumeRange as O, volumeRange as k } from "./noise-volume-data-BnzjD_Sr.js";
var A = `
attribute vec3 iPos; attribute vec3 iLevel; attribute vec2 iMeta;
uniform float uBase; uniform float uPerDb; uniform float uShift; uniform float uTime; uniform float uDrift; uniform float uSize; uniform float uCover;
uniform float uMin; uniform float uMax; uniform float uOpacity; uniform vec2 uK; uniform float uHalfWidth;
uniform float uStopDb[6]; uniform vec3 uStopRgb[6];
varying vec2 vQ; varying vec4 vColour;
${u}
void main() {
  vQ = position.xy;
  float db = 10.0 * log(pow(10.0, (iLevel.x + uShift) / 10.0) + pow(10.0, iLevel.y / 10.0)) / log(10.0);
  float rank = iMeta.x, u = iPos.z;
  float share = clamp((db - ${50 .toFixed(1)}) / max(iLevel.z - ${50 .toFixed(1)}, 0.001), 0.0, 1.0);
  float vis = smoothstep(uMin - ${c.toFixed(2)}, uMin, db) * step(db, uMax) * (rank <= 0.0 ? 1.0 : smoothstep(rank - ${n}, rank + ${n}, share));
  if (vis <= 0.002) { vColour = vec4(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float lvl = clamp((db - ${50 .toFixed(1)}) / 30.0, 0.0, 1.0);
  vec3 move = sMotion(iPos.xy, u, db, uTime, uDrift);
  // The height is the level alone: uPerDb metres per dB over uBase, the particle at its share u of it.
  float h = max(0.0, db - uBase) * uPerDb;
  vec4 c = projectionMatrix * modelViewMatrix * vec4(iPos.xy + move.xy, 2.0 + u * h * move.z, 1.0);
  // Metres across: the covering particle wide enough to melt into its neighbours, the stacked ones larger where
  // louder and smaller near the top (wisps). In clip space a metre is uK whatever the depth, so the size on screen
  // falls with the distance by the projection itself.
  float size = rank <= 0.0 ? uCover : uSize * (0.6 + 0.4 * lvl) * (1.0 - 0.45 * u);
  float px = size * uK.x * uHalfWidth / max(c.w, 0.000001);
  float grow = max(1.0, 2.0 / max(px, 0.0001));
  c.xy += position.xy * 0.5 * size * grow * uK;
  gl_Position = c;
  vec3 col = uStopRgb[0];
  for (int i = 1; i < 6; i++) col = mix(col, uStopRgb[i], clamp((db - uStopDb[i - 1]) / (uStopDb[i] - uStopDb[i - 1]), 0.0, 1.0));
  vColour = vec4(col, uOpacity * vis * (0.35 + 0.65 * lvl) * (1.0 - 0.35 * u) / (grow * grow));
}`, j = "\nuniform float uSoft;\nvarying vec2 vQ; varying vec4 vColour;\nvoid main() {\n  float r2 = dot(vQ, vQ);\n  if (r2 >= 1.0 || vColour.a <= 0.0) discard;\n  // A gaussian that reaches zero at the rim (no ring where sprites pile up), eased once more by (1 - r2).\n  float rim = exp(-uSoft);\n  float f = (exp(-r2 * uSoft) - rim) / (1.0 - rim) * (1.0 - r2);\n  gl_FragColor = vec4(vColour.rgb, vColour.a * f);\n}";
function M(e) {
	let t = (e | 0) ^ 2654435769;
	return t = Math.imul(t ^ t >>> 16, 2246822507), t = Math.imul(t ^ t >>> 13, 3266489909), t ^= t >>> 16, (t >>> 0) / 4294967296;
}
var N = class {
	id = "three:noise-volume";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new m();
	camera = new b();
	origin = new S();
	mesh;
	off;
	reduced = d();
	uniforms = {
		uBase: { value: 48 },
		uPerDb: { value: 3 },
		uShift: { value: 0 },
		uTime: { value: 0 },
		uDrift: { value: 1 },
		uSize: { value: 64 },
		uCover: { value: 80 },
		uK: { value: new y(1, 1) },
		uHalfWidth: { value: 640 },
		uMin: { value: 50 },
		uMax: { value: 95 },
		uOpacity: { value: .2 },
		uSoft: { value: 3.2 },
		uStopDb: { value: e.map(([e]) => e) },
		uStopRgb: { value: e.map(([, e]) => new p(e)) }
	};
	mat = new h({
		vertexShader: A,
		fragmentShader: j,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		side: 2,
		blending: 1
	});
	grid;
	centre;
	hourOf;
	look;
	parts;
	local;
	orders = /* @__PURE__ */ new Map();
	bucket = null;
	anim = null;
	animKey = "";
	animStart = 0;
	constructor(e, t, n, r, i) {
		this.grid = e, this.centre = t, this.hourOf = i, this.look = n, this.setLook(n, r);
	}
	setLook(e, t) {
		let n = this.look.perDb !== e.perDb;
		this.look = e, this.uniforms.uBase.value = e.base, this.uniforms.uPerDb.value = e.metresPerDb, this.uniforms.uOpacity.value = e.opacity, this.uniforms.uSize.value = e.size, this.uniforms.uSoft.value = Math.max(.5, e.softness), this.uniforms.uCover.value = Math.max(e.size * 1.25, this.grid.cell * 3), this.uniforms.uDrift.value = +!this.reduced;
		let r = e.anim ?? null, i = r ? `${r.from}|${r.to}|${r.seconds}` : "";
		i !== this.animKey && (this.animKey = i, this.animStart = f()), this.anim = r, n && this.map && this.build(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = E(e, t), this.build();
		let n = (t) => {
			this.uniforms.uMin.value = t[0], this.uniforms.uMax.value = t[1], e.triggerRepaint();
		};
		n(k()), this.off = O(n);
	}
	onRemove() {
		this.off?.(), this.mesh?.geometry.dispose(), this.mat.dispose(), D(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = this.grid;
		this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0);
		let t = w({
			lng: this.centre[0],
			lat: this.centre[1]
		}, this.origin), n = r(e, a(e, this.look)), i = n.count, o = new Float32Array(i * 2);
		for (let r = 0; r < i; r++) {
			let [i, a] = t(e.origin[0] + n.x[r] / e.kx, e.origin[1] + n.y[r] / e.ky);
			o[r * 2] = i, o[r * 2 + 1] = a;
		}
		this.parts = n, this.local = o, this.orders.clear(), this.bucket = null;
		let s = new v();
		s.setAttribute("position", new x(new Float32Array([
			-1,
			-1,
			0,
			1,
			-1,
			0,
			1,
			1,
			0,
			-1,
			1,
			0
		]), 3)), s.setIndex([
			0,
			1,
			2,
			0,
			2,
			3
		]), s.setAttribute("iPos", new _(new Float32Array(i * 3), 3)), s.setAttribute("iLevel", new _(new Float32Array(i * 3), 3)), s.setAttribute("iMeta", new _(new Float32Array(i * 2), 2)), s.instanceCount = i, this.mesh = new g(s, this.mat), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 10, this.scene.add(this.mesh);
	}
	sortFor(e) {
		let t = this.parts, n = this.local, r = this.mesh?.geometry;
		if (!t || !n || !r) return;
		let a = i(e, this.bucket);
		if (a === this.bucket) return;
		this.bucket = a;
		let s = this.orders.get(a);
		s || (s = o(t, a, this.grid.cell), this.orders.set(a, s));
		let c = r.getAttribute("iPos"), l = r.getAttribute("iLevel"), u = r.getAttribute("iMeta"), d = c.array, f = l.array, p = u.array;
		for (let e = 0; e < s.length; e++) {
			let r = s[e];
			d[e * 3] = n[r * 2], d[e * 3 + 1] = n[r * 2 + 1], d[e * 3 + 2] = t.u[r], f[e * 3] = t.road[r], f[e * 3 + 1] = t.other[r], f[e * 3 + 2] = t.top[r], p[e * 2] = t.rank[r], p[e * 2 + 1] = t.seed[r];
		}
		c.needsUpdate = !0, l.needsUpdate = !0, u.needsUpdate = !0;
	}
	render(e, n) {
		if (!this.renderer || !this.mesh || !this.map || n.defaultProjectionData.projectionTransition > .01) return;
		let r = f();
		if (this.anim) this.uniforms.uShift.value = l(this.anim, s(r - this.animStart, this.anim.seconds, this.reduced));
		else {
			let e = this.hourOf();
			this.uniforms.uShift.value = e === null ? 0 : t(e);
		}
		this.uniforms.uTime.value = this.reduced ? 0 : r, this.sortFor(this.map.getBearing());
		let i = C(this.camera, n, this.origin).elements, a = Math.hypot(i[3], i[7], i[11]) || 1, o = (i[0] * i[3] + i[4] * i[7] + i[8] * i[11]) / a, c = Math.hypot(i[0] - o * i[3] / a, i[4] - o * i[7] / a, i[8] - o * i[11] / a);
		this.uniforms.uK.value.set(c, c * e.drawingBufferWidth / Math.max(1, e.drawingBufferHeight)), this.uniforms.uHalfWidth.value = e.drawingBufferWidth / 2, T(this.renderer, this.scene, this.camera, n, this.origin), this.reduced || this.map.triggerRepaint();
	}
};
export { N as SoundFogLayer, M as hash01 };
