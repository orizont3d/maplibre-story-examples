import { l as e } from "./noise-volume-C3cuZMv5.js";
import { t } from "./sound-legend-0Z3c8YPo.js";
import { c as n, i as r, l as i, m as a, n as o, o as s, p as c, r as l, t as u, u as d } from "./sound-relief-BAhGp6cn.js";
import { o as f, s as p } from "./sound-particles-Dc7zUq7h.js";
import { t as m } from "./motion-jNm3kfKg.js";
import { s as h } from "./sound-clip-BG9mS1rN.js";
import { n as g, t as _ } from "./anim-clock-CYCznRoQ.js";
import { D as v, Dn as y, On as b, Vt as x, b as S, fn as C, nr as w, x as T, y as E, zt as D } from "./three.module-DNVJTf8V.js";
import { r as O, t as k } from "./layer-camera-Bt6SLn8n.js";
import { n as A, r as j } from "./renderers-B4sAkyYO.js";
import { n as M } from "./sound-blanket-BuJElSeK.js";
var N = "\nattribute float aRoad; attribute float aOther;\nuniform float uShift; uniform float uFloor; uniform float uTop; uniform float uCap; uniform float uHeight; uniform float uRise;\nuniform float uTime; uniform float uWave; uniform float uWaveK; uniform float uWaveW;\nvarying float vDb; varying vec3 vWorld;\nvoid main() {\n  float db = 10.0 * log(pow(10.0, (aRoad + uShift) / 10.0) + pow(10.0, aOther / 10.0)) / log(10.0);\n  float d = min(db, uCap);\n  float h = d <= uFloor ? 0.0 : uRise * uHeight * (d - uFloor) / max(0.001, uTop - uFloor);\n  vec3 p = position;\n  float s = (sin(uWaveK * (0.8 * p.x + 0.6 * p.y) + uWaveW * uTime) + 0.5 * sin(1.7 * uWaveK * (0.6 * p.y - 0.8 * p.x) - 1.3 * uWaveW * uTime)) / 1.5;\n  p.z = h + uWave * smoothstep(0.0, 40.0, h) * s;\n  vDb = db; vWorld = p;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", P = "\nuniform float uOpacity; uniform float uLines; uniform float uRise; uniform float uFloor;\nuniform float uBandDb[7]; uniform vec3 uBandRgb[7]; uniform vec3 uLine; uniform vec3 uSun; uniform float uSoftBands; uniform float uSoftLight;\nvarying float vDb; varying vec3 vWorld;\nvoid main() {\n  float shown = smoothstep(uBandDb[0], uBandDb[0] + 2.0, vDb);\n  if (shown <= 0.001) discard;\n  // The legend's bands, their edges one pixel soft.\n  float e = max(max(fwidth(vDb) * 0.75, 0.02), uSoftBands * 0.5);\n  vec3 c = uBandRgb[0];\n  for (int i = 1; i < 7; i++) c = mix(c, uBandRgb[i], smoothstep(-e, e, vDb - uBandDb[i]));\n  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));\n  float lit = mix(0.62 + 0.5 * max(0.0, dot(n, uSun)), 0.85 + 0.2 * max(0.0, dot(n, uSun)), uSoftLight);\n  // A line on every 5 dB from the floor up.\n  float k = vDb / 5.0, f = fract(k), w = fwidth(k) * 1.2;\n  float line = uLines * (1.0 - smoothstep(0.0, w, min(f, 1.0 - f))) * step(uFloor - 2.5, vDb);\n  // The flat sheet before the rise and the fringe under the floor: faint, so the rise is what fills the city.\n  float a = uOpacity * shown * mix(0.3, 1.0, uRise) * mix(0.45, 1.0, smoothstep(uFloor - 1.0, uFloor + 2.0, vDb));\n  vec3 col = mix(c * lit, uLine, 0.8 * line);\n  // The surface may be see-through, its 5 dB lines stay solid\n  gl_FragColor = vec4(col, clamp(max(a, line * shown), 0.0, 1.0));\n}", F = "\nattribute float aRoad; attribute float aOther;\nuniform float uShift; uniform float uFloor; uniform float uTop; uniform float uCap; uniform float uHeight; uniform float uRise;\nuniform float uTime; uniform float uWave; uniform float uWaveK; uniform float uWaveW; uniform float uSheetScale; uniform float uSheetLift;\nvarying float vDb; varying vec3 vWorld; varying float vTall;\nvoid main() {\n  float db = 10.0 * log(pow(10.0, (aRoad + uShift) / 10.0) + pow(10.0, aOther / 10.0)) / log(10.0);\n  float d = min(db, uCap);\n  float h = d <= uFloor ? 0.0 : uRise * uHeight * (d - uFloor) / max(0.001, uTop - uFloor);\n  vec3 p = position;\n  float s = (sin(uWaveK * (0.8 * p.x + 0.6 * p.y) + uWaveW * uTime) + 0.5 * sin(1.7 * uWaveK * (0.6 * p.y - 0.8 * p.x) - 1.3 * uWaveW * uTime)) / 1.5;\n  float on = smoothstep(0.0, 40.0, h);\n  p.z = h * uSheetScale + (uWave * s + uSheetLift) * on + 1.0;\n  vDb = db; vWorld = p; vTall = h / max(1.0, uHeight);\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", I = "\nuniform float uOpacity; uniform float uLines; uniform float uRise; uniform float uFloor; uniform float uTime;\nuniform float uHazeDensity; uniform float uHazeNoise; uniform float uSheetAlpha; uniform float uSheetSeed;\nuniform vec3 uHazeRgb[8];\nvarying float vDb; varying vec3 vWorld; varying float vTall;\nfloat hHash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }\nfloat hNoise(vec2 p) {\n  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hHash(i), hHash(i + vec2(1.0, 0.0)), f.x), mix(hHash(i + vec2(0.0, 1.0)), hHash(i + vec2(1.0, 1.0)), f.x), f.y);\n}\nvoid main() {\n  // A slow noise in the ground's metres (three octaves, 260 m the largest), drifting east on the clock; each sheet its own.\n  vec2 q = (vWorld.xy + vec2(6.0 * uTime, 2.5 * uTime)) / 260.0 + uSheetSeed;\n  float n = 0.5 * hNoise(q) + 0.3 * hNoise(q * 2.3 + 7.1) + 0.2 * hNoise(q * 5.1 + 3.7);\n  // The bands' edges wander with it (up to a dB and a half) and are 3 dB soft: colours of the haze, no terraces.\n  float db = vDb + uHazeNoise * 3.0 * (n - 0.5);\n  vec3 c = uHazeRgb[0];\n  for (int i = 1; i < 8; i++) c = mix(c, uHazeRgb[i], smoothstep(-1.5, 1.5, db - (45.0 + 5.0 * float(i))));\n  // How much haze: none where the level nears the floor from below, thin at the floor, full 20 dB over it.\n  float edge = smoothstep(uFloor - 3.0, uFloor + 2.0, vDb);\n  float body = edge * (0.25 + 0.75 * smoothstep(uFloor, uFloor + 20.0, vDb));\n  // No sun: only a faint lift toward the top, and a sheet seen along its slope a little thinner (no walls).\n  vec3 nrm = normalize(cross(dFdx(vWorld), dFdy(vWorld)));\n  c *= 0.86 + 0.24 * clamp(vTall, 0.0, 1.0);\n  float a = uOpacity * uHazeDensity * uSheetAlpha * body * mix(0.3, 1.0, uRise) * mix(0.72, 1.0, abs(nrm.z)) * (1.0 - uHazeNoise * 0.75 * (1.0 - smoothstep(0.25, 0.75, n)));\n  // The 5 dB lines, if asked: faint and soft, in the haze's own colour.\n  float k = vDb / 5.0, f = fract(k), w = fwidth(k) * 2.5;\n  float line = uLines * (1.0 - smoothstep(0.0, w, min(f, 1.0 - f))) * step(uFloor - 2.5, vDb) * edge;\n  if (a + line <= 0.003) discard;\n  gl_FragColor = vec4(mix(c, min(c * 1.3, vec3(1.0)), line), clamp(a + 0.22 * line * uOpacity * uSheetAlpha, 0.0, 1.0));\n}", L = `
attribute vec3 iData;
uniform float uShift; uniform float uFloor; uniform float uTop; uniform float uCap; uniform float uHeight; uniform float uRise;
uniform float uTime; uniform float uWave; uniform float uWaveK; uniform float uWaveW;
uniform float uOpacity; uniform float uLines; uniform float uPx; uniform float uRide; uniform float uGrain;
uniform float uBandDb[7]; uniform vec3 uBandRgb[7];
varying vec4 vColour;
void main() {
  float db = 10.0 * log(pow(10.0, (iData.x + uShift) / 10.0) + pow(10.0, iData.y / 10.0)) / log(10.0);
  // Diffuse edges: nothing under the first band, thin up to the floor.
  float shown = smoothstep(uBandDb[0], uFloor + 2.0, db);
  if (shown <= 0.002 || uOpacity <= 0.0) { vColour = vec4(0.0); gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  // A dot of a 5 dB line: one grain in ${Math.round(1 / l)} of those within ${o} dB of the line, on the surface at the line's own height
  // (they fade in with the lines; until then those grains are part of the body).
  float near = floor(db / 5.0 + 0.5) * 5.0;
  float dotted = step(0.001, uLines) * step(abs(db - near), ${o.toFixed(2)}) * step(uFloor - 0.5, near) * step(fract(iData.z * 7.31), ${l.toFixed(2)}) * (1.0 - uRide);
  float lvl = mix(db, near, dotted);
  float d = min(lvl, uCap);
  float h = d <= uFloor ? 0.0 : uRise * uHeight * (d - uFloor) / max(0.001, uTop - uFloor);
  // (the haze's grains ride its top sheet: uRide)
  float rank = mix(position.z, 0.0, max(dotted, uRide));
  float s = (sin(uWaveK * (0.8 * position.x + 0.6 * position.y) + uWaveW * uTime) + 0.5 * sin(1.7 * uWaveK * (0.6 * position.y - 0.8 * position.x) - 1.3 * uWaveW * uTime)) / 1.5;
  // Each grain bobs a little on its own phase (with the swell: none when it is off, still when the clock is).
  float bob = 0.5 * sin(0.7 * uWaveW * uTime + 6.2831853 * iData.z);
  float z = h * (1.0 - ${r.toFixed(2)} * rank * rank) + uWave * smoothstep(0.0, 40.0, h) * (s + bob);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, max(z, 1.0), 1.0);
  // The quad is 1.6 times the grain, for the gaussian's foot; grains differ a little in size.
  gl_PointSize = max(1.0, uPx * 1.6 * (0.8 + 0.4 * iData.z) * mix(1.0, 1.3, dotted));
  vec3 col = uBandRgb[0];
  for (int i = 1; i < 7; i++) col = mix(col, uBandRgb[i], smoothstep(-1.5, 1.5, db - uBandDb[i]));
  // The body deep under the surface a little darker, so the top reads as lit; a line's dot is its band's colour, brighter.
  col *= 1.0 - 0.25 * rank;
  col = mix(col, min(col * 1.35, vec3(1.0)), dotted);
  // One grain is faint; together they are a fog in the relief's shape.
  float a = uOpacity * shown * mix(0.3, 1.0, uRise) * uGrain;
  vColour = vec4(col, mix(a, min(1.0, 2.0 * a) * uLines, dotted));
}`, R = "\nvarying vec4 vColour;\nvoid main() {\n  vec2 q = gl_PointCoord * 2.0 - 1.0;\n  float r2 = dot(q, q);\n  if (r2 >= 1.0 || vColour.a <= 0.0) discard;\n  gl_FragColor = vec4(vColour.rgb, vColour.a * exp(-3.0 * r2) * (1.0 - r2));\n}", z = class {
	id = "three:sound-relief";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new y();
	camera = new T();
	origin = new D();
	meshes = [];
	uniforms = {
		uShift: { value: 0 },
		uFloor: { value: 50 },
		uTop: { value: 75 },
		uCap: { value: 85 },
		uHeight: { value: 500 },
		uRise: { value: 0 },
		uTime: { value: 0 },
		uWave: { value: 0 },
		uWaveK: { value: .012 },
		uWaveW: { value: 1.25 },
		uOpacity: { value: .94 },
		uLines: { value: 0 },
		uBandDb: { value: t.map(([e]) => e) },
		uBandRgb: { value: t.map(([, e]) => new v(e)) },
		uSoftBands: { value: 0 },
		uSoftLight: { value: 0 },
		uLine: { value: new v("#ffffff") },
		uSun: { value: new w(-.5, .5, .707).normalize() }
	};
	mat = new b({
		vertexShader: N,
		fragmentShader: P,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !0,
		side: 2
	});
	partU = {
		...this.uniforms,
		uPx: { value: 2 },
		uRide: { value: 0 },
		uGrain: { value: .5 }
	};
	partMat = new b({
		vertexShader: L,
		fragmentShader: R,
		uniforms: this.partU,
		transparent: !0,
		depthWrite: !1,
		side: 2,
		blending: 1
	});
	hazeU = {
		...this.uniforms,
		uHazeDensity: { value: .55 },
		uHazeNoise: { value: .5 },
		uHazeRgb: { value: M.map((e) => new v(e)) }
	};
	hazeMats = u.map((e, t) => new b({
		vertexShader: F,
		fragmentShader: I,
		uniforms: {
			...this.hazeU,
			uSheetScale: { value: e.scale },
			uSheetLift: { value: e.lift },
			uSheetAlpha: { value: e.alpha },
			uSheetSeed: { value: 17.3 * t }
		},
		transparent: !0,
		depthWrite: !1,
		side: 2,
		blending: 1
	}));
	grid;
	centre;
	look;
	anim = null;
	hourOf;
	t0 = _();
	warned = !1;
	constructor(e, t, n, r, i, a) {
		this.grid = e, this.centre = t, this.look = n, this.hourOf = a, this.setLook(n, r, i);
	}
	setLook(e, t, n) {
		let r = e.blur !== this.look.blur || e.form !== this.look.form || e.particleDensity !== this.look.particleDensity || e.hazeSparkles !== this.look.hazeSparkles;
		(JSON.stringify(n) !== JSON.stringify(this.anim) || e.delay !== this.look.delay || e.seconds !== this.look.seconds) && (this.t0 = _()), this.look = e, this.anim = n;
		let i = this.uniforms;
		i.uFloor.value = e.floorDb, i.uTop.value = e.topDb, i.uCap.value = e.capDb, i.uHeight.value = e.height, i.uOpacity.value = e.opacity, i.uSoftBands.value = e.softBands, i.uSoftLight.value = e.softLight, i.uWave.value = e.wave, i.uWaveK.value = 2 * Math.PI / Math.max(1, e.waveLength), i.uWaveW.value = 2 * Math.PI / Math.max(.1, e.wavePeriod), i.uLine.value.set(t ? "#ffffff" : "#1b2430"), this.hazeU.uHazeDensity.value = e.hazeDensity, this.hazeU.uHazeNoise.value = Math.min(1, Math.max(0, e.hazeNoise));
		let a = e.form === "haze";
		this.partU.uRide.value = +!!a, this.partU.uGrain.value = a ? .45 : .5, r && this.meshes.length && (this.clear(), this.build()), this.map?.triggerRepaint();
	}
	restart() {
		this.t0 = _(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = A(e, t), this.build();
	}
	clear() {
		for (let e of this.meshes) this.scene.remove(e), e.geometry.dispose();
		this.meshes = [];
	}
	onRemove() {
		this.clear(), this.mat.dispose(), this.partMat.dispose(), this.hazeMats.forEach((e) => e.dispose()), j(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = this.grid, { cols: t, rows: r } = s(e);
		if (t < 2 || r < 2) return;
		let { road: a, other: o, held: c } = d(e, t, r, this.look.blur), l = O({
			lng: this.centre[0],
			lat: this.centre[1]
		}, this.origin), u = (e, t) => {
			e.frustumCulled = !1, e.renderOrder = t, this.scene.add(e), this.meshes.push(e);
		}, f = this.look.form === "haze", p = f ? this.look.hazeSparkles : this.look.form === "particles" ? this.look.particleDensity : 0;
		if (p > 0) {
			let n = i({
				road: a,
				other: o,
				held: c
			}, t, r, e.cell, p), s = n.count, d = new Float32Array(s * 3), m = new Float32Array(s * 3);
			for (let t = 0; t < s; t++) {
				let [r, i] = l(e.origin[0] + n.x[t] / e.kx, e.origin[1] + n.y[t] / e.ky);
				d[t * 3] = r, d[t * 3 + 1] = i, d[t * 3 + 2] = n.rank[t], m[t * 3] = n.road[t], m[t * 3 + 1] = n.other[t], m[t * 3 + 2] = n.seed[t];
			}
			let h = new S();
			h.setAttribute("position", new E(d, 3)), h.setAttribute("iData", new E(m, 3)), console.info(`sound relief: ${s} ${f ? "grains on the haze" : `particles of ${this.look.particleSize} px (density ${this.look.particleDensity})`}, ${(s * 24 / 1048576).toFixed(1)} MB of vertices`), u(new C(h, this.partMat), 14);
		}
		if (this.look.form === "particles") return;
		let m = new Float32Array(t * r * 3);
		for (let n = 0; n < r; n++) for (let r = 0; r < t; r++) {
			let [i, a] = l(e.origin[0] + (r + .5) * e.cell / e.kx, e.origin[1] + (n + .5) * e.cell / e.ky), o = (n * t + r) * 3;
			m[o] = i, m[o + 1] = a;
		}
		let h = new S();
		h.setAttribute("position", new E(m, 3)), h.setAttribute("aRoad", new E(a, 1)), h.setAttribute("aOther", new E(o, 1)), h.setIndex(new E(n(c, t, r), 1)), f ? this.hazeMats.forEach((e, t) => u(new x(h, e), 10 + t)) : u(new x(h, this.mat), 10);
	}
	render(t, n) {
		if (!this.renderer || !this.meshes.length) return;
		if (n.defaultProjectionData.projectionTransition > .01) {
			this.warned || (this.warned = !0, console.info(`sound relief: not drawn, the globe projection is on (transition ${n.defaultProjectionData.projectionTransition.toFixed(2)})`));
			return;
		}
		let r = m() && !g(), i = c(), o = _() - this.t0, s = a(i ?? o, this.look, r), l = this.uniforms;
		if (l.uRise.value = s.rise, l.uLines.value = s.lines, l.uTime.value = s.time, this.anim) l.uShift.value = p(this.anim, h()?.cloudK ?? f(o, this.anim.seconds, r));
		else {
			let t = this.hourOf();
			l.uShift.value = t === null ? 0 : e(t);
		}
		if (this.look.form !== "surface") {
			let e = t.drawingBufferWidth;
			this.partU.uPx.value = (this.look.form === "haze" ? 1 : this.look.particleSize) * (e / Math.max(1, this.map?.getCanvas().clientWidth || e));
		}
		k(this.renderer, this.scene, this.camera, n, this.origin), i === null && !r && !g() && this.map?.triggerRepaint();
	}
};
export { z as SoundReliefLayer };
