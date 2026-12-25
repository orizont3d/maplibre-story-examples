import { a as e, i as t, n } from "./flying-cars--uq6U9g2.js";
import { D as r, H as i, On as a, Z as o, b as s, ct as c, dt as l, nr as u, rr as d, un as f } from "./three.module-DNVJTf8V.js";
import "./bloom-layer-B7wWGm-r.js";
var p = 2.6;
function m() {
	let r = e(), i = n.ring, a = 2 / p, c = [], l = [], u = [];
	for (let e of r) {
		let { w: r, top: o, bottom: s } = t(e), u = (o + s) / 2, d = (o - s) / 2, f = Math.sin(Math.PI * Math.min(1, Math.max(0, (e - .2) / .55)));
		for (let t = 0; t <= i; t++) {
			let o = t / i, s = 2 * Math.PI * o - Math.PI / 2, p = Math.cos(s), m = Math.sin(s), h = Math.sign(p) * Math.abs(p) ** a, g = Math.sign(m) * Math.abs(m) ** a, _ = 1 - .36 * Math.max(g, 0) ** 1.5 * f;
			c.push(n.length / 2 - e * n.length, -r * h * _, u + d * g), l.push(e, o);
		}
	}
	let d = i + 1;
	for (let e = 0; e < r.length - 1; e++) for (let t = 0; t < i; t++) {
		let n = e * d + t, r = n + 1, i = n + d, a = i + 1;
		u.push(n, r, i, r, a, i);
	}
	let f = r.length - 1, m = t(r[f]), h = c.length / 3;
	c.push(n.length / 2 - n.length, 0, (m.top + m.bottom) / 2), l.push(1, .5);
	for (let e = 0; e < i; e++) u.push(f * d + e, f * d + e + 1, h);
	let g = new s();
	return g.setAttribute("position", new o(c, 3)), g.setAttribute("uv", new o(l, 2)), g.setIndex(u), g.computeVertexNormals(), g.computeBoundingSphere(), g;
}
var h = "\nvec3 skyCol(vec3 d) {\n  vec3 up = mix(uHorizon, uZenith, pow(clamp(d.z, 0.0, 1.0), 0.6));\n  return d.z >= 0.0 ? up : mix(uHorizon * 0.6, uGround, smoothstep(0.0, 0.25, -d.z));\n}", g = "varying vec3 vN; varying vec3 vW; varying vec2 vUv;\nvoid main() {\n  vUv = uv;\n  mat4 m = modelMatrix * instanceMatrix;\n  vec4 w = m * vec4(position, 1.0);\n  vW = w.xyz;\n  vN = normalize(mat3(m) * normal);\n  gl_Position = projectionMatrix * viewMatrix * w;\n}", _ = `uniform vec3 uCam; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uGround;
uniform vec3 uPaint; uniform vec3 uPearl; uniform vec3 uGlass; uniform vec3 uCyan; uniform vec3 uOrange;
uniform float uBand; uniform float uTail; uniform float uUnder; uniform float uLightsOnly;
uniform vec4 uHole; uniform float uHoleOn;
varying vec3 vN; varying vec3 vW; varying vec2 vUv;
${h}
float line(float v, float c, float hw) { return 1.0 - smoothstep(hw * 0.5, hw, abs(v - c)); }
void main() {
  // W5b (car lift): below the ground plane uHole.w the hull shows only where the eye sees it through the shaft's
  // opening (centre uHole.xy, radius uHole.z): the ray from the eye to the fragment crosses the plane inside it.
  if (uHoleOn > 0.5 && vW.z < uHole.w) {
    float k = (uCam.z - uHole.w) / max(uCam.z - vW.z, 1e-4);
    if (length(uCam.xy + (vW.xy - uCam.xy) * k - uHole.xy) > uHole.z) discard;
  }
  float u = vUv.x, v = vUv.y;
  // The lights from the hull's uv: the waist line on both sides (meeting round the nose), the tail across the upper
  // rear, the hover pads along the belly.
  float waist = (line(v, 0.27, 0.014) + line(v, 0.73, 0.014)) * smoothstep(0.004, 0.012, u) * (1.0 - smoothstep(0.93, 0.95, u));
  float tail = smoothstep(0.985, 0.995, u) * line(v, 0.5, 0.2);
  float under = (line(v, 0.0, 0.05) + line(v, 1.0, 0.05)) * smoothstep(0.18, 0.22, u) * (1.0 - smoothstep(0.78, 0.82, u));
  vec3 emis = uCyan * (waist * uBand + under * uUnder) + uOrange * (tail * uTail);
  float lm = clamp(waist + tail + under, 0.0, 1.0);
  if (uLightsOnly > 0.5) {
    gl_FragColor = vec4(emis * lm, 1.0);
    #include <colorspace_fragment>
    return;
  }
  vec3 N = normalize(vN);
  vec3 V = normalize(uCam - vW);
  float nv = max(dot(N, V), 0.0), nl = max(dot(N, uSun), 0.0);
  vec3 R = reflect(-V, N);
  float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
  float rl = max(dot(R, uSun), 0.0);
  float spec = pow(rl, 220.0) * 6.0 + pow(rl, 24.0) * 0.25;
  vec3 env = skyCol(R);
  // Pearl silver: a cool shift where the surface turns from the eye; darker under the belly (the sky does not reach).
  vec3 paint = mix(uPaint, uPearl, pow(1.0 - nv, 1.5) * 0.6);
  float ao = mix(0.45, 1.0, smoothstep(-0.7, 0.3, N.z));
  vec3 col = paint * (uSunCol * nl + skyCol(N) * 0.65) * ao;
  col = mix(col, env, clamp(F * 0.9 + 0.12, 0.0, 1.0)) + uSunCol * spec;
  // The canopy: smoked glass, mostly the sky's reflection.
  float glass = 1.0 - smoothstep(0.8, 1.0, length(vec2((u - 0.42) / 0.2, (v - 0.5) / 0.13)));
  vec3 gcol = uGlass * (skyCol(N) * 0.25 + 0.04);
  gcol = mix(gcol, env, 0.25 + 0.7 * F) + uSunCol * spec * 1.2;
  col = mix(col, gcol, glass);
  // The hover pads' light bounced on the belly.
  col += uCyan * (uUnder * 0.25 * max(-N.z, 0.0));
  col = mix(col, emis, lm);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`, v = "attribute float aHover; varying vec2 vRel; varying vec2 vAxis; varying float vK; varying float vH;\nvoid main() {\n  mat4 m = modelMatrix * instanceMatrix;\n  vec4 w = m * vec4(position, 1.0);\n  vRel = w.xy - m[3].xy;\n  vK = length(m[0].xyz);\n  vAxis = m[0].xy / max(vK, 1e-5);\n  vH = aHover;\n  gl_Position = projectionMatrix * viewMatrix * w;\n}", y = "uniform vec3 uSun; uniform vec3 uCyan; uniform float uGlow; uniform float uShadow;\nuniform float uRadius; uniform float uGlowHalf; uniform float uShadowHalf; uniform float uReach;\nvarying vec2 vRel; varying vec2 vAxis; varying float vK; varying float vH;\nfloat sdRound(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }\nvec2 inCar(vec2 p) { return vec2(dot(p, vAxis), dot(p, vec2(-vAxis.y, vAxis.x))) / vK; }\nvoid main() {\n  float h = max(vH, 0.0);\n  // The hover glow: an ellipse along the car, wider and fainter with the height.\n  float r0 = uRadius * (1.0 + 0.6 * h / uGlowHalf);\n  vec2 q = inCar(vRel) * vK / vec2(r0 * 1.5, r0); // metres: the display scale does not spread the glow\n  float g = uGlow / (1.0 + (h / uGlowHalf) * (h / uGlowHalf)) * max(exp(-1.2 * dot(q, q)) - 0.02, 0.0) / 0.98; // to 0 at its edge, no step\n  // The shadow: along the Sun from under the car (no further than uReach), softer and fainter with the height.\n  vec2 off = -h * uSun.xy / max(uSun.z, 0.2);\n  float lo = length(off);\n  if (lo > uReach) off *= uReach / lo;\n  float soft = 0.6 + 0.07 * h;\n  float d = sdRound(inCar(vRel - off), vec2(2.1, 0.85), 0.7);\n  float a = uShadow / (1.0 + h / uShadowHalf) * (1.0 - smoothstep(-soft, soft, d));\n  if (g <= 0.0 && a < 0.004) discard;\n  gl_FragColor = vec4(uCyan * g, a);\n  #include <colorspace_fragment>\n}";
function b(e) {
	let t = (e, t = 1) => new r(e).multiplyScalar(t), o = { value: new u(.3, -.4, .86).normalize() }, s = new a({
		vertexShader: g,
		fragmentShader: _,
		uniforms: {
			uCam: { value: new u(0, -30, 10) },
			uSun: o,
			uSunCol: { value: t("#fff6e8", .9) },
			uHorizon: { value: t("#8ea3c6") },
			uZenith: { value: t("#3d5878") },
			uGround: { value: t("#2b3038") },
			uPaint: { value: t(n.color.paint) },
			uPearl: { value: t(n.color.pearl) },
			uGlass: { value: t(n.color.glass) },
			uCyan: { value: t(n.color.cyan) },
			uOrange: { value: t(n.color.orange) },
			uBand: { value: n.emissive.band[0] },
			uTail: { value: n.emissive.tail[0] },
			uUnder: { value: n.emissive.under[0] },
			uLightsOnly: { value: 0 },
			uHole: { value: new d() },
			uHoleOn: { value: 0 }
		}
	}), p = m(), h = new l(p, s, e);
	h.count = 0, h.frustumCulled = !1, h.layers.enable(1), h.onBeforeRender = (e, t, n) => {
		s.uniforms.uLightsOnly.value = +!n.layers.isEnabled(0);
	};
	let b = n.groundHalf * 2, x = new f(b, b), S = new c(new Float32Array(e), 1);
	S.setUsage(i), x.setAttribute("aHover", S);
	let C = new a({
		vertexShader: v,
		fragmentShader: y,
		uniforms: {
			uSun: o,
			uCyan: { value: t(n.color.cyan) },
			uGlow: { value: n.glow.peak[0] },
			uShadow: { value: n.shadow.strength },
			uRadius: { value: n.glow.radius },
			uGlowHalf: { value: n.glow.halfAt },
			uShadowHalf: { value: n.shadow.halfAt },
			uReach: { value: n.shadow.reach }
		},
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -2
	}), w = new l(x, C, e);
	return w.count = 0, w.frustumCulled = !1, w.renderOrder = -1, {
		body: h,
		ground: w,
		hover: S,
		setMoment(e) {
			o.value.set(e.sun[0], e.sun[1], Math.max(e.sun[2], .05)).normalize(), s.uniforms.uSunCol.value.set(e.sunColor).multiplyScalar(e.sunK), s.uniforms.uHorizon.value.set(e.horizon), s.uniforms.uZenith.value.set(e.zenith), s.uniforms.uGround.value.set(e.ground);
			let t = (t) => t[0] + (t[1] - t[0]) * e.lit;
			s.uniforms.uBand.value = t(n.emissive.band), s.uniforms.uTail.value = t(n.emissive.tail), s.uniforms.uUnder.value = t(n.emissive.under), C.uniforms.uGlow.value = t(n.glow.peak), C.uniforms.uShadow.value = n.shadow.strength * e.sunK, w.visible = !0;
		},
		setCamera(e, t, n) {
			s.uniforms.uCam.value.set(e, t, n);
		},
		setHole(e) {
			s.uniforms.uHoleOn.value = +!!e, e && s.uniforms.uHole.value.set(e.x, e.y, e.r, e.z);
		},
		dispose() {
			p.dispose(), s.dispose(), x.dispose(), C.dispose();
		}
	};
}
export { b as t };
