import { a as e, c as t, f as n, l as r, n as i, o as a, r as o, s, t as c, u as l } from "./sky-labels-BBTqHpPB.js";
import { c as u, l as d, r as f, s as p } from "./globe-math-Cbq0OgZm.js";
import { t as m } from "./motion-jNm3kfKg.js";
import { t as h } from "./anim-clock-CYCznRoQ.js";
import { D as g, Dn as _, On as v, Ot as y, S as b, Vt as x, Z as S, b as C, fn as w, kt as T, tr as E, x as D, zt as O } from "./three.module-DNVJTf8V.js";
import { r as k, t as A } from "./layer-camera-Bt6SLn8n.js";
import { n as j, r as M, t as N } from "./renderers-B4sAkyYO.js";
import { t as P } from "./frame-cap-iHRzfy7X.js";
import { t as F } from "./gpu-timer-4IA-aSEY.js";
import { t as I } from "./star-catalog-CvEGtX6i.js";
var L = "\nattribute vec2 aCorner;\nattribute vec2 aUv;\nuniform vec2 uViewport;\nuniform float uLabelRatio;\nvarying vec2 vUv;\nvoid main() {\n  vec4 clip = projectionMatrix * vec4(position, 1.0);\n  clip.z = clip.w * 0.999995;\n  clip.xy += aCorner * uLabelRatio * 2.0 / uViewport * clip.w;\n  gl_Position = clip;\n  vUv = aUv;\n}", R = "\nuniform sampler2D uMap;\nuniform float uFade;\nvarying vec2 vUv;\nvoid main() {\n  vec4 t = texture2D(uMap, vUv);\n  float a = t.a * uFade;\n  gl_FragColor = vec4(t.rgb * a, a);\n}", z = 2;
function B(e, t, n) {
	if (!e.length || typeof document > "u") return null;
	let r = document.createElement("canvas"), a = r.getContext("2d");
	if (!a) return null;
	let s = (e) => `${e.kind === "star" ? 600 : 500} ${(e.kind === "star" ? o.star : o.constellation) * z}px Inter, system-ui, sans-serif`, l = (e) => e.kind === "star" ? e.name : e.name.toUpperCase(), u = (e) => {
		a.letterSpacing = e.kind === "star" ? "0px" : `${1.5 * z}px`;
	}, d = (Math.max(o.star, o.constellation) + 8) * z, f = e.map((e) => (a.font = s(e), u(e), Math.ceil(a.measureText(l(e)).width) + 16));
	r.width = Math.max(...f), r.height = d * e.length, a.textBaseline = "middle", a.lineJoin = "round";
	let p = [], m = [], h = [], g = [];
	e.forEach((e, n) => {
		let _ = n * d, v = f[n];
		a.font = s(e), u(e), a.strokeStyle = c, a.lineWidth = 6, a.strokeText(l(e), 8, _ + d / 2), a.fillStyle = i, a.fillText(l(e), 8, _ + d / 2);
		let y = v / z, b = d / z, x = e.kind === "star" ? o.gap : -y / 2, S = t(e.v), C = v / r.width, w = 1 - _ / r.height, T = 1 - (_ + d) / r.height, E = n * 4;
		for (let [e, t, n, r] of [
			[
				x,
				-b / 2,
				0,
				T
			],
			[
				x + y,
				-b / 2,
				C,
				T
			],
			[
				x + y,
				b / 2,
				C,
				w
			],
			[
				x,
				b / 2,
				0,
				w
			]
		]) p.push(S[0], S[1], S[2]), m.push(e, t), h.push(n, r);
		g.push(E, E + 1, E + 2, E, E + 2, E + 3);
	});
	let _ = new b(r);
	_.generateMipmaps = !1, _.minFilter = T, _.magFilter = T;
	let y = new C();
	y.setAttribute("position", new S(p, 3)), y.setAttribute("aCorner", new S(m, 2)), y.setAttribute("aUv", new S(h, 2)), y.setIndex(g);
	let w = new x(y, new v({
		vertexShader: L,
		fragmentShader: R,
		uniforms: {
			...n,
			uMap: { value: _ }
		},
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		side: 2,
		blending: 5,
		blendSrc: 201,
		blendDst: 205
	}));
	return w.frustumCulled = !1, w.renderOrder = 2, w;
}
function V(e) {
	if (!e) return;
	e.geometry.dispose();
	let t = e.material;
	(t.uniforms.uMap?.value)?.dispose(), t.dispose();
}
var H = "/", U = 5e4, W = "\nattribute float aAlpha;\nattribute float aSize;\nattribute vec3 aColor;\nattribute float aPhase;\nattribute float aLow;\nattribute float aSpike;\nuniform float uPixelRatio;\nuniform float uBoost;\nuniform float uStyle;\nuniform float uTime;\nuniform float uTwinkle;\nvarying float vAlpha;\nvarying vec3 vColor;\nvarying float vSpike;\nvarying float vLow;\nvarying float vSize;\nvarying float vScint;\nvoid main() {\n  vec4 clip = projectionMatrix * vec4(position, 1.0);\n  clip.z = clip.w * 0.999995;\n  gl_Position = clip;\n  // Bigger and brighter by boost, a soft halo needs room (x2.2); the twinkle\n  // on brightness alone, +- uTwinkle, stronger near the horizon (aLow), its phase the star's own; no move\n  // Each star its own period too (0.6 .. 2.4 rad/s from its phase), not one beat\n  float tw = 1.0 + uTwinkle * (0.5 + 0.5 * aLow) * sin(uTime * (0.6 + 1.8 * fract(aPhase * 3.7)) + aPhase);\n  // UStyle 2: a star is a sharp point (the PSF needs ~3 px of room), sized and\n  // lit by its magnitude (aSize, aAlpha), scintillating fast and slightly (more near the horizon), no big soft balls\n  float scint = 1.0 + uTwinkle * (0.4 + 0.6 * aLow) * sin(uTime * (7.0 + 9.0 * fract(aPhase * 5.3)) + aPhase * 3.0);\n  gl_PointSize = uStyle > 1.5 ? (aSpike > 0.5 ? clamp(aSize * 3.0, 16.0, 40.0) : 12.0) * uPixelRatio : aSize * uPixelRatio * (uStyle > 0.5 ? uBoost * 2.6 : 1.0);\n  vAlpha = uStyle > 1.5 ? min(1.0, aAlpha * 2.5) * min(1.5, uBoost) * scint : aAlpha * (uStyle > 0.5 ? min(2.2, uBoost) * tw : 1.0);\n  vLow = aLow;\n  vSize = gl_PointSize / uPixelRatio;\n  vScint = scint;\n  vColor = aColor;\n  vSpike = aSpike;\n}", G = "\nuniform float uFade;\nuniform float uStyle;\nvarying float vAlpha;\nvarying vec3 vColor;\nvarying float vSpike;\nvarying float vLow;\nvarying float vSize;\nvarying float vScint;\nvoid main() {\n  vec2 q = gl_PointCoord - 0.5;\n  float r = length(q);\n  float a;\n  if (uStyle > 1.5) {\n    // A real star on a screen: a tiny, near-white core (1-2 px) and a narrow\n    // faint halo, in pixels: exp(-r^2 / 0.6) + 0.15 exp(-r / 2.5); fine 1 px cross spikes on the brightest, their\n    // length by magnitude (the point's size); the twinkle on brightness with a trace of colour\n    vec2 qp = q * vSize;\n    float rp = length(qp);\n    float core = exp(-rp * rp / 0.6) + 0.15 * exp(-rp / 2.5);\n    float arm = vSpike * (exp(-abs(qp.x) * 2.0) * exp(-abs(qp.y) / (vSize * 0.18)) + exp(-abs(qp.y) * 2.0) * exp(-abs(qp.x) / (vSize * 0.18))) * 0.45;\n    a = (core + arm) * vAlpha * uFade * (1.0 - 0.15 * vLow);\n    vec3 c = mix(vec3(1.0), vColor, 0.35) * vec3(1.0 + 0.08 * (vScint - 1.0) * 4.0, 1.0, 1.0 - 0.08 * (vScint - 1.0) * 4.0);\n    c = mix(c, c * vec3(1.0, 0.85, 0.65), 0.6 * vLow);\n    gl_FragColor = vec4(c * a, a);\n    return;\n  }\n  if (uStyle > 0.5) {\n    // A bright core and a soft halo, pow(1 - d, k); fine cross spikes on the brightest\n    float core = pow(max(0.0, 1.0 - r * 2.0), 10.0);\n    // The halo grows with the star's brightness (vAlpha: the bright ones\n    // a visible halo, the faint ones almost points)\n    float halo = pow(max(0.0, 1.0 - r * 2.0), 1.6) * (0.35 + 0.7 * clamp(vAlpha, 0.0, 1.0));\n    float spikes = vSpike * (exp(-abs(q.x) * 90.0) + exp(-abs(q.y) * 90.0)) * smoothstep(0.5, 0.0, r) * 0.35;\n    a = (core + halo + spikes) * vAlpha * uFade;\n  } else {\n    float core = smoothstep(0.5, 0.05, r);\n    a = core * vAlpha * uFade;\n  }\n  gl_FragColor = vec4(vColor * a, a);\n}", K = "\nvoid main() {\n  vec4 clip = projectionMatrix * vec4(position, 1.0);\n  clip.z = clip.w * 0.999995;\n  gl_Position = clip;\n}", q = "\nuniform vec3 uColor;\nuniform float uFade;\nvoid main() { gl_FragColor = vec4(uColor * 0.45 * uFade, 0.45 * uFade); }", J = class {
	moonDisc = !0;
	setMoonDisc(e) {
		e !== this.moonDisc && (this.moonDisc = e, this.build());
	}
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new _();
	camera = new D();
	origin = new O();
	points;
	figures;
	catalogue = null;
	figureData = null;
	uniforms = {
		uPixelRatio: { value: 1 },
		uFade: { value: 1 },
		uBoost: { value: 1 },
		uStyle: { value: 0 },
		uTime: { value: 0 },
		uTwinkle: { value: 0 }
	};
	glint = {
		on: !1,
		boost: 1,
		twinkle: .15
	};
	setGlint(e, t, n, r = !1) {
		this.glint = {
			on: e,
			boost: t,
			twinkle: n
		}, this.uniforms.uStyle.value = r ? 2 : +!!e, this.uniforms.uBoost.value = t, this.uniforms.uTwinkle.value = e ? n : 0, this.map?.triggerRepaint();
	}
	lineUniforms = {
		uColor: { value: new g("#39a9ff") },
		uFade: this.uniforms.uFade
	};
	state = {
		when: /* @__PURE__ */ new Date(),
		lng: 0,
		lat: 0,
		glow: null,
		figures: !1
	};
	limit = 5.5;
	visible = 0;
	labelLook = null;
	labelMesh;
	labelUniforms = {
		uViewport: { value: new E(1, 1) },
		uLabelRatio: { value: 1 },
		uFade: this.uniforms.uFade
	};
	labels = [];
	constructor(e, t = "three:ground-sky") {
		this.id = t, this.lineUniforms.uColor.value.set(e), I(H).then((e) => {
			this.catalogue = e, this.build();
		}), fetch(`${H}space/constellations.json`).then((e) => e.ok ? e.json() : null).then((e) => {
			this.figureData = e, this.build();
		}).catch(() => {});
	}
	setMoment(e, t, n, r) {
		this.state = {
			...this.state,
			when: e,
			lng: t,
			lat: n,
			glow: r
		}, this.build();
	}
	setFigures(e) {
		this.state.figures = e, this.figures && (this.figures.visible = e), this.map?.triggerRepaint();
	}
	setLabels(e) {
		let t = e?.enabled ? e : null;
		JSON.stringify(t) !== JSON.stringify(this.labelLook) && (this.labelLook = t, this.build());
	}
	onAdd(e, t) {
		this.map = e, this.renderer = j(e, t), this.build();
	}
	onRemove() {
		N(this.scene), M(this.renderer), this.renderer = void 0;
	}
	build() {
		let { when: i, lng: o, lat: c, glow: m, figures: h } = this.state;
		if (!this.map) return;
		k([o, c], this.origin);
		let _ = r(i, o), b = (e) => [
			e[0] * U,
			-e[2] * U,
			e[1] * U
		];
		this.limit = t(m);
		let x = this.labelLook && this.labelLook.starCap > 0 ? Math.min(this.limit, this.labelLook.starCap) : this.limit, T = [], E = [], D = [], O = [], A = [], j = [], M = [], N = (e, t) => {
			A.push(n(e)), j.push(1 - Math.min(1, Math.max(0, a(e) / 45))), M.push(+(t < 2.5));
		}, P = new g(), F = 0;
		if (this.catalogue) {
			let e = this.catalogue;
			for (let t = 0; t < e.count; t++) {
				let n = s(e.ra[t], e.dec[t], _, c), r = l(e.mag[t], a(n));
				if (r > x + .4) continue;
				T.push(...b(n)), E.push(Math.max(0, Math.min(1, (x + .4 - r) / 1.6))), D.push(1.4 + Math.max(0, 3.8 - r) * 1.25), N(n, r);
				let i = Math.max(0, Math.min(1, (e.ci[t] + .3) / 1.8));
				P.setRGB(.75 + .25 * i, .85, 1 - .4 * i), O.push(P.r, P.g, P.b), r <= x && F++;
			}
		}
		let I = f(i), L = s(I.ra, I.dec, _, c);
		L[1] > 0 && this.moonDisc && (T.push(...b(L)), E.push(1), D.push(26), O.push(1, .97, .9), A.push(0), j.push(0), M.push(0));
		for (let e of u) {
			let t = d(e, i), r = s(t.ra, t.dec, _, c);
			r[1] <= 0 || (P.set(p[e].color), T.push(...b(r)), E.push(1), D.push(p[e].size * 1.6), O.push(P.r, P.g, P.b), A.push(n(r)), j.push(0), M.push(0));
		}
		this.visible = F;
		let R = new C();
		if (R.setAttribute("position", new S(T, 3)), R.setAttribute("aAlpha", new S(E, 1)), R.setAttribute("aSize", new S(D, 1)), R.setAttribute("aColor", new S(O, 3)), R.setAttribute("aPhase", new S(A, 1)), R.setAttribute("aLow", new S(j, 1)), R.setAttribute("aSpike", new S(M, 1)), this.points ? (this.points.geometry.dispose(), this.points.geometry = R) : (this.points = new w(R, new v({
			vertexShader: W,
			fragmentShader: G,
			uniforms: this.uniforms,
			transparent: !0,
			depthWrite: !1,
			depthTest: !0,
			blending: 5,
			blendSrc: 201,
			blendDst: 201
		})), this.points.frustumCulled = !1, this.scene.add(this.points)), this.figureData) {
			let e = [];
			for (let t of this.figureData) for (let n of t.lines) for (let t = 0; t < n.length - 1; t++) {
				let r = s(n[t][0], n[t][1], _, c), i = s(n[t + 1][0], n[t + 1][1], _, c);
				r[1] < -.02 && i[1] < -.02 || e.push(...b(r), ...b(i));
			}
			let t = new C();
			t.setAttribute("position", new S(e, 3)), this.figures ? (this.figures.geometry.dispose(), this.figures.geometry = t) : (this.figures = new y(t, new v({
				vertexShader: K,
				fragmentShader: q,
				uniforms: this.lineUniforms,
				transparent: !0,
				depthWrite: !1,
				depthTest: !0,
				blending: 2
			})), this.figures.frustumCulled = !1, this.scene.add(this.figures)), this.figures.visible = h;
		}
		this.labelMesh &&= (this.scene.remove(this.labelMesh), V(this.labelMesh), void 0), this.labels = this.labelLook ? e(this.catalogue, this.figureData, {
			when: i,
			lng: o,
			lat: c,
			glow: m
		}, this.labelLook) : [];
		let z = B(this.labels, b, this.labelUniforms);
		z && (this.labelMesh = z, this.scene.add(z)), this.map.triggerRepaint();
	}
	dusk = null;
	setDusk(e) {
		e !== this.dusk && (this.dusk = e, this.map?.triggerRepaint());
	}
	render(e, t) {
		if (!this.renderer || !this.points || t.defaultProjectionData.projectionTransition > .01) return;
		let n = this.map?.getPitch() ?? 0;
		if (this.uniforms.uFade.value = this.dusk === null ? Math.max(0, Math.min(1, (n - 70) / 15)) : this.dusk * Math.max(0, Math.min(1, (n - 45) / 20)), !(this.uniforms.uFade.value <= 0)) {
			if (this.uniforms.uPixelRatio.value = window.devicePixelRatio || 1, (this.glint.on || this.uniforms.uStyle.value > 1.5) && this.glint.twinkle > 0 && !m() ? (this.uniforms.uTime.value = h(), P(this.map)) : this.uniforms.uTime.value = 0, this.labelMesh) {
				let t = this.map?.getCanvas();
				this.labelMesh.visible = this.dusk === null || this.labelLook !== null, this.labelUniforms.uViewport.value.set(e.drawingBufferWidth, e.drawingBufferHeight), this.labelUniforms.uLabelRatio.value = t && t.clientWidth > 0 ? t.width / t.clientWidth : window.devicePixelRatio || 1;
			}
			F(this.renderer.getContext(), this.id, () => A(this.renderer, this.scene, this.camera, t, this.origin));
		}
	}
};
export { J as GroundSkyLayer };
