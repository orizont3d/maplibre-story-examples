import { c as e, l as t } from "./noise-volume-C3cuZMv5.js";
import { a as n, c as r, d as i, f as a, l as o, o as s, r as c, s as l, t as u } from "./sound-particles-Dc7zUq7h.js";
import { t as d } from "./motion-jNm3kfKg.js";
import { t as f } from "./anim-clock-CYCznRoQ.js";
import { D as p, Dn as m, Et as h, On as g, Ot as _, Vt as v, Z as y, b, ct as x, lt as S, nr as C, rr as w, tr as T, x as E, y as D, zt as O } from "./three.module-DNVJTf8V.js";
import { i as k, r as A, t as j } from "./layer-camera-Bt6SLn8n.js";
import { n as M, r as N } from "./renderers-B4sAkyYO.js";
import { onVolumeRange as P, volumeRange as F } from "./noise-volume-data-4W5K54zb.js";
import { a as I, i as L, n as R, o as z, r as B, t as V } from "./sound-blanket-BuJElSeK.js";
import { seaRasters as H } from "./sound-sea-layer-DYqjz8Ob.js";
var U = 13e4, W = 50 .toFixed(1), G = (e, t) => `10.0 * log(pow(10.0, (${e} + uShift) / 10.0) + pow(10.0, ${t} / 10.0)) / log(10.0)`, K = `
attribute float aRoad; attribute float aOther;
uniform float uBase; uniform float uPerDb; uniform float uShift; uniform float uTime; uniform float uSwell;
varying float vDb; varying vec3 vWorld;
void main() {
  float db = ${G("aRoad", "aOther")};
  float h = max(0.0, db - uBase) * uPerDb;
  vec3 p = position;
  float lvl = clamp((db - uBase) / 30.0, 0.0, 1.0);
  float swell = uSwell * (0.3 + 0.7 * lvl) * (0.6 * sin(0.011 * p.x + 0.013 * p.y + uTime * 0.5) + 0.4 * sin(0.023 * p.x - 0.017 * p.y - uTime * 0.31));
  p.z = h > 0.0 ? max(0.0, h + swell) : 0.0;
  vDb = db; vWorld = p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`, q = `
uniform float uOpacity; uniform float uBase; uniform float uMin; uniform float uMax; uniform vec3 uEye;
varying float vDb; varying vec3 vWorld;
${V}
void main() {
  float shown = smoothstep(uBase, uBase + 3.0, vDb) * step(uMin, vDb) * step(vDb, uMax);
  if (shown <= 0.001 || uOpacity <= 0.0) discard;
  vec4 band = bBand(vDb);
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  float fres = 1.0 - abs(dot(n, normalize(uEye - vWorld)));
  // Isophones every 5 dB, on the band edges: a thin line, the same width on screen at any distance.
  float k = vDb / 5.0, f = fract(k), w = fwidth(k) * 1.2;
  float iso = 1.0 - smoothstep(0.0, w, min(f, 1.0 - f));
  float dense = clamp((vDb - uBase) / 26.0, 0.2, 1.0);
  float a = uOpacity * shown * (band.a * dense * (0.55 + 0.6 * fres * fres) + 0.55 * iso);
  gl_FragColor = vec4(band.rgb * (1.0 + 0.5 * iso + 0.3 * fres), clamp(a, 0.0, 0.9));
}`, J = `
attribute vec3 iPos; attribute vec3 iLevel; attribute vec2 iMeta;
uniform float uShift; uniform float uTime; uniform float uDrift; uniform float uSize; uniform float uCover;
uniform float uMin; uniform float uMax; uniform float uOpacity; uniform vec2 uK; uniform float uHalfWidth; uniform float uTopPerDb; uniform float uRise;
varying vec2 vQ; varying vec4 vColour;
${u}
${V}
void main() {
  vQ = position.xy;
  float db = ${G("iLevel.x", "iLevel.y")};
  float rank = iMeta.x, u = iPos.z;
  float share = clamp((db - ${W}) / max(iLevel.z - ${W}, 0.001), 0.0, 1.0);
  float vis = smoothstep(uMin - ${c.toFixed(2)}, uMin, db) * step(db, uMax) * (rank <= 0.0 ? 1.0 : smoothstep(rank - ${n}, rank + ${n}, share));
  if (vis <= 0.002 || uOpacity <= 0.0) { vColour = vec4(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float lvl = clamp((db - ${W}) / 30.0, 0.0, 1.0);
  vec3 move = sMotion(iPos.xy, u, db, uTime, uDrift);
  // With uTopPerDb the top follows the relief's rule (metres per
  // dB above 50), grown on the clip clock (uRise)
  float top = uTopPerDb > 0.0 ? ${3 .toFixed(1)} + uRise * uTopPerDb * max(db - 50.0, 0.0) : ${3 .toFixed(1)} + ${22 .toFixed(1)} * lvl;
  vec4 c = projectionMatrix * modelViewMatrix * vec4(iPos.xy + move.xy, 1.0 + u * top * move.z, 1.0);
  float size = rank <= 0.0 ? uCover : uSize * (0.6 + 0.4 * lvl) * (1.0 - 0.45 * u);
  float px = size * uK.x * uHalfWidth / max(c.w, 0.000001);
  // A sprite near the eye is
  // shrunk to about a third of the width rather than faded out, so the coloured haze stays continuous at street level
  float shrink = min(1.0, 0.35 * uHalfWidth / max(px, 0.0001));
  size *= shrink; px *= shrink;
  float grow = max(1.0, 2.0 / max(px, 0.0001));
  c.xy += position.xy * 0.5 * size * grow * uK;
  gl_Position = c;
  vec4 band = bBand(db);
  // A sprite near the eye is as wide as the screen and washed the frame in one
  // colour; it fades out as it grows past a sixth of the width (the street's fog stays, seen a little farther off).
  float nearFade = 1.0 - smoothstep(0.35 * uHalfWidth, 0.8 * uHalfWidth, px);
  vColour = vec4(band.rgb, nearFade * uOpacity * band.a * vis * (0.45 + 0.45 * lvl) * (1.0 - 0.35 * u) / (grow * grow));
}`, Y = "\nuniform float uSoft;\nvarying vec2 vQ; varying vec4 vColour;\nvoid main() {\n  float r2 = dot(vQ, vQ);\n  if (r2 >= 1.0 || vColour.a <= 0.0) discard;\n  float rim = exp(-uSoft);\n  float f = (exp(-r2 * uSoft) - rim) / (1.0 - rim) * (1.0 - r2);\n  gl_FragColor = vec4(vColour.rgb, vColour.a * f);\n}", X = `
attribute vec3 iPos; attribute vec3 iData;
uniform float uShift; uniform float uTime; uniform float uStill; uniform float uMin; uniform float uMax; uniform float uOpacity;
uniform vec2 uPx; uniform float uDpr; uniform float uWhite; uniform float uSparkScale; uniform float uTopPerDb; uniform float uRise; uniform float uZoomK; uniform float uGlow; uniform float uGlowSize;
varying vec2 vQ; varying vec4 vColour;
${V}
${B}
void main() {
  vQ = position.xy;
  float db = ${G("iData.x", "iData.y")};
  float vis = smoothstep(uMin - ${c.toFixed(2)}, uMin, db) * step(db, uMax);
  if (vis <= 0.002 || uOpacity <= 0.0) { vColour = vec4(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float lvl = clamp((db - ${W}) / 30.0, 0.0, 1.0);
  // With uTopPerDb the top follows the relief's rule (metres per
  // dB above 50), grown on the clip clock (uRise)
  float top = uTopPerDb > 0.0 ? ${3 .toFixed(1)} + uRise * uTopPerDb * max(db - 50.0, 0.0) : ${3 .toFixed(1)} + ${22 .toFixed(1)} * lvl;
  vec4 c = projectionMatrix * modelViewMatrix * vec4(iPos.xy, 1.5 + iPos.z * top, 1.0);
  // 4 to 8 px across by the level; the quad is 1.5 times
  // that, for the soft rim.
  // Smaller and fainter the farther the camera (uZoomK)
  float size = (4.0 + 4.0 * lvl) * uSparkScale * uZoomK * uDpr * 1.5 * mix(1.0, uGlowSize, uGlow);
  c.xy += position.xy * size * uPx * c.w;
  gl_Position = c;
  float tw = bTwinkle(iData.z, uTime, uStill);
  vColour = vec4(mix(bBand(db).rgb, vec3(1.0), uWhite * (0.5 + 0.5 * tw)), min(1.0, 0.75 * uOpacity * vis * tw * (0.7 + 0.3 * lvl) * mix(0.35, 1.0, uZoomK)));
}`, Z = "\nuniform float uGlow;\nvarying vec2 vQ; varying vec4 vColour;\nvoid main() {\n  float r = length(vQ);\n  if (r >= 1.0 || vColour.a <= 0.0) discard;\n  // With uGlow the point has no\n  // core, only a soft gaussian of light, wider and fainter, on the haze around it\n  float point = 1.0 - smoothstep(0.45, 1.0, r);\n  float glow = exp(-5.0 * r * r) * (1.0 - r) * 0.35;\n  gl_FragColor = vec4(vColour.rgb, vColour.a * mix(point, glow, uGlow));\n}", Q = () => new D(new Float32Array([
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
]), 3), $ = class {
	id = "three:noise-volume";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new m();
	camera = new E();
	origin = new O();
	wave;
	fog;
	sparks;
	ruler;
	off;
	reduced = d();
	eyeInv = new O();
	eye4 = new w();
	shared = {
		uShift: { value: 0 },
		uTime: { value: 0 },
		uMin: { value: 50 },
		uMax: { value: 95 },
		uTopPerDb: { value: 0 },
		uRise: { value: 1 },
		uBandRgb: { value: R.map((e) => new p(e)) }
	};
	waveU = {
		...this.shared,
		uBase: { value: 48 },
		uPerDb: { value: 3 },
		uSwell: { value: 0 },
		uOpacity: { value: 0 },
		uEye: { value: new C() }
	};
	fogU = {
		...this.shared,
		uDrift: { value: 1 },
		uSize: { value: 64 },
		uCover: { value: 80 },
		uK: { value: new T(1, 1) },
		uHalfWidth: { value: 640 },
		uOpacity: { value: 0 },
		uSoft: { value: 3.2 }
	};
	sparkU = {
		...this.shared,
		uStill: { value: 0 },
		uOpacity: { value: 0 },
		uPx: { value: new T(1, 1) },
		uDpr: { value: 1 },
		uWhite: { value: .8 },
		uSparkScale: { value: .5 },
		uZoomK: { value: 1 },
		uGlow: { value: 0 },
		uGlowSize: { value: 6 }
	};
	waveMat = new g({
		vertexShader: K,
		fragmentShader: q,
		uniforms: this.waveU,
		transparent: !0,
		depthWrite: !1,
		side: 2
	});
	fogMat = new g({
		vertexShader: J,
		fragmentShader: Y,
		uniforms: this.fogU,
		transparent: !0,
		depthWrite: !1,
		side: 2
	});
	sparkMat = new g({
		vertexShader: X,
		fragmentShader: Z,
		uniforms: this.sparkU,
		transparent: !0,
		depthWrite: !1,
		side: 2
	});
	rulerMat = new h({
		color: "#ffffff",
		transparent: !0,
		opacity: .4,
		depthWrite: !1
	});
	grid;
	centre;
	hourOf;
	look;
	toLocal;
	parts;
	local;
	orders = /* @__PURE__ */ new Map();
	bucket = null;
	anim = null;
	animKey = "";
	animStart = 0;
	riseKey = "";
	riseStart = 0;
	constructor(e, t, n, r, i) {
		this.grid = e, this.centre = t, this.hourOf = i, this.look = n, this.setLook(n, r);
	}
	setLook(e, t) {
		let n = this.look.perDb !== e.perDb, r = this.look.base !== e.base || this.look.metresPerDb !== e.metresPerDb;
		this.look = e, this.waveU.uBase.value = e.base, this.waveU.uPerDb.value = e.metresPerDb, this.waveU.uSwell.value = this.reduced ? 0 : 4, this.fogU.uSize.value = e.size, this.fogU.uSoft.value = Math.max(.5, e.softness), this.fogU.uCover.value = Math.max(e.size * 1.25, this.grid.cell * 3), this.fogU.uDrift.value = +!this.reduced, this.sparkU.uStill.value = +!!this.reduced, this.sparkMat.blending = t ? 2 : 1, this.sparkU.uWhite.value = t ? .4 : .25, this.sparkU.uSparkScale.value = e.sparkleScale ?? .5, this.sparkU.uGlow.value = +!!e.sparkleGlow, this.sparkU.uGlowSize.value = e.sparkleGlowSize ?? 6, this.sparkMat.needsUpdate = !0, this.shared.uTopPerDb.value = e.fogPerDb ?? 0;
		let i = `${e.fogPerDb ?? 0}|${e.riseSeconds ?? 0}`;
		i !== this.riseKey && (this.riseKey = i, this.riseStart = f());
		let a = e.anim ?? null, o = a ? `${a.from}|${a.to}|${a.seconds}` : "";
		o !== this.animKey && (this.animKey = o, this.animStart = f()), this.anim = a, this.map && (n && this.buildFog(), r && this.buildRuler()), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = M(e, t), this.toLocal = A({
			lng: this.centre[0],
			lat: this.centre[1]
		}, this.origin), this.buildWave(), this.buildFog(), this.buildSparkles(), this.buildRuler();
		let n = (t) => {
			this.shared.uMin.value = t[0], this.shared.uMax.value = t[1], e.triggerRepaint();
		};
		n(F()), this.off = P(n);
	}
	onRemove() {
		this.off?.();
		for (let e of [
			this.wave,
			this.fog,
			this.sparks,
			this.ruler
		]) e && (this.scene.remove(e), e.geometry.dispose());
		this.wave = this.fog = this.sparks = void 0, this.ruler = void 0, this.waveMat.dispose(), this.fogMat.dispose(), this.sparkMat.dispose(), this.rulerMat.dispose(), N(this.renderer), this.renderer = void 0;
	}
	buildWave() {
		let e = this.grid, t = this.toLocal, n = 0, r = 0;
		for (let t = 0; t < e.count; t++) n = Math.max(n, e.i[t] + 1), r = Math.max(r, e.j[t] + 1);
		if (n < 2 || r < 2) return;
		let { road: i, other: a } = H(e, n, r, this.look.base - 6), o = new Float32Array(n * r * 3);
		for (let i = 0; i < r; i++) for (let r = 0; r < n; r++) {
			let [a, s] = t(e.origin[0] + (r + .5) * e.cell / e.kx, e.origin[1] + (i + .5) * e.cell / e.ky), c = (i * n + r) * 3;
			o[c] = a, o[c + 1] = s;
		}
		let s = new Uint32Array((n - 1) * (r - 1) * 6), c = 0;
		for (let e = 0; e < r - 1; e++) for (let t = 0; t < n - 1; t++) {
			let r = e * n + t, i = r + 1, a = r + n, o = a + 1;
			s[c++] = r, s[c++] = i, s[c++] = o, s[c++] = r, s[c++] = o, s[c++] = a;
		}
		let l = new b();
		l.setAttribute("position", new D(o, 3)), l.setAttribute("aRoad", new D(i, 1)), l.setAttribute("aOther", new D(a, 1)), l.setIndex(new D(s, 1)), this.wave = new v(l, this.waveMat), this.wave.frustumCulled = !1, this.wave.renderOrder = 10, this.scene.add(this.wave);
	}
	buildFog() {
		let e = this.grid, t = this.toLocal;
		this.fog &&= (this.scene.remove(this.fog), this.fog.geometry.dispose(), void 0);
		let n = r(e, a(e, this.look, U)), i = n.count, o = new Float32Array(i * 2);
		for (let r = 0; r < i; r++) {
			let [i, a] = t(e.origin[0] + n.x[r] / e.kx, e.origin[1] + n.y[r] / e.ky);
			o[r * 2] = i, o[r * 2 + 1] = a;
		}
		this.parts = n, this.local = o, this.orders.clear(), this.bucket = null;
		let s = new S();
		s.setAttribute("position", Q()), s.setIndex([
			0,
			1,
			2,
			0,
			2,
			3
		]), s.setAttribute("iPos", new x(new Float32Array(i * 3), 3)), s.setAttribute("iLevel", new x(new Float32Array(i * 3), 3)), s.setAttribute("iMeta", new x(new Float32Array(i * 2), 2)), s.instanceCount = i, this.fog = new v(s, this.fogMat), this.fog.frustumCulled = !1, this.fog.renderOrder = 11, this.scene.add(this.fog);
	}
	buildSparkles() {
		let e = this.grid, t = this.toLocal, n = I(e), r = n.count, i = new Float32Array(r * 3), a = new Float32Array(r * 3);
		for (let o = 0; o < r; o++) {
			let [r, s] = t(e.origin[0] + n.x[o] / e.kx, e.origin[1] + n.y[o] / e.ky);
			i[o * 3] = r, i[o * 3 + 1] = s, i[o * 3 + 2] = n.u[o], a[o * 3] = n.road[o], a[o * 3 + 1] = n.other[o], a[o * 3 + 2] = n.seed[o];
		}
		let o = new S();
		o.setAttribute("position", Q()), o.setIndex([
			0,
			1,
			2,
			0,
			2,
			3
		]), o.setAttribute("iPos", new x(i, 3)), o.setAttribute("iData", new x(a, 3)), o.instanceCount = r, this.sparks = new v(o, this.sparkMat), this.sparks.frustumCulled = !1, this.sparks.renderOrder = 12, this.scene.add(this.sparks);
	}
	buildRuler() {
		this.ruler && (this.scene.remove(this.ruler), this.ruler.geometry.dispose());
		let t = [
			0,
			0,
			0,
			0,
			0,
			e(90, this.look)
		];
		for (let n = Math.ceil(this.look.base / 10) * 10; n <= 90; n += 10) {
			let r = e(n, this.look);
			t.push(-15, 0, r, 15, 0, r);
		}
		let n = new b();
		n.setAttribute("position", new y(t, 3)), this.ruler = new _(n, this.rulerMat), this.ruler.frustumCulled = !1, this.ruler.renderOrder = 10, this.scene.add(this.ruler);
	}
	sortFor(e) {
		let t = this.parts, n = this.local, r = this.fog?.geometry;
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
		if (!this.renderer || !this.map || n.defaultProjectionData.projectionTransition > .01) return;
		let r = f();
		if (this.anim) this.shared.uShift.value = l(this.anim, s(r - this.animStart, this.anim.seconds, this.reduced));
		else {
			let e = this.hourOf();
			this.shared.uShift.value = e === null ? 0 : t(e);
		}
		this.shared.uTime.value = this.reduced ? 0 : r;
		let i = this.look.riseSeconds ?? 0, a = i > 0 && !this.reduced ? Math.min(1, Math.max(0, (r - this.riseStart) / i)) : 1;
		this.shared.uRise.value = a * a * (3 - 2 * a), this.sparkU.uZoomK.value = z(this.map.getZoom());
		let o = this.look.fogOnly ? {
			fog: 1,
			wave: 0
		} : L(this.map.getZoom()), c = this.look.opacity, u = o.fog > .002, d = o.wave > .002;
		this.waveU.uOpacity.value = c * o.wave, this.fogU.uOpacity.value = c * o.fog, this.sparkU.uOpacity.value = o.fog, this.rulerMat.opacity = .4 * o.wave, this.wave && (this.wave.visible = d), this.ruler && (this.ruler.visible = d), this.fog && (this.fog.visible = u), this.sparks && (this.sparks.visible = u);
		let p = k(this.camera, n, this.origin).elements, m = e.drawingBufferWidth, h = Math.max(1, e.drawingBufferHeight);
		if (u) {
			this.sortFor(this.map.getBearing());
			let e = Math.hypot(p[3], p[7], p[11]) || 1, t = (p[0] * p[3] + p[4] * p[7] + p[8] * p[11]) / e, n = Math.hypot(p[0] - t * p[3] / e, p[4] - t * p[7] / e, p[8] - t * p[11] / e);
			this.fogU.uK.value.set(n, n * m / h), this.fogU.uHalfWidth.value = m / 2, this.sparkU.uPx.value.set(1 / m, 1 / h), this.sparkU.uDpr.value = m / Math.max(1, this.map.getCanvas().clientWidth || m);
		}
		d && (this.eyeInv.copy(this.camera.projectionMatrix).invert(), this.eye4.set(0, 0, 1, 0).applyMatrix4(this.eyeInv), Math.abs(this.eye4.w) > 1e-12 && this.waveU.uEye.value.set(this.eye4.x / this.eye4.w, this.eye4.y / this.eye4.w, this.eye4.z / this.eye4.w)), j(this.renderer, this.scene, this.camera, n, this.origin), this.reduced || this.map.triggerRepaint();
	}
};
export { U as BLANKET_FOG_CAP, $ as SoundBlanketLayer };
