import { m as e } from "./follow-DlhcwZEv.js";
import { t } from "./globe-math-Cbq0OgZm.js";
import { a as n, d as r, f as i, n as a, o, p as s, t as c, u as l } from "./cirrus-pose-CYAIlWkK.js";
import { t as u } from "./motion-jNm3kfKg.js";
import { t as d } from "./anim-clock-CYCznRoQ.js";
import { i as f, n as p, r as m } from "./ride-bike-COqMSObB.js";
import { B as h, C as g, D as _, Dn as v, En as y, Fn as b, Hn as ee, Ht as x, Kn as te, Lt as ne, On as S, S as C, T as re, Tn as ie, Ut as w, Vt as T, Y as ae, Z as E, at as oe, b as D, hn as O, j as se, kn as ce, nr as k, qt as A, rt as j, tr as le, un as M, v as N, w as P, x as ue, y as F, zt as de } from "./three.module-DNVJTf8V.js";
import { i as I, r as fe, t as pe } from "./layer-camera-Bt6SLn8n.js";
import { n as me, r as he, t as ge } from "./renderers-B4sAkyYO.js";
import { n as L } from "./BufferGeometryUtils-CAH3mnWo.js";
import { bloomSources as _e } from "./bloom-layer-B7wWGm-r.js";
function R(e, t, n, r) {
	let i = new k(...e), a = new k(...t), o = i.distanceTo(a), s = new T(new se(n, n, o, 5, 1, !0), r);
	return s.position.copy(i).add(a).multiplyScalar(.5), s.quaternion.setFromUnitVectors(new k(0, 1, 0), a.sub(i).normalize()), s;
}
var z = .34;
function B(e, t) {
	let n = new j(), r = new T(new ee(z, .022, 4, 18), e);
	r.rotation.y = Math.PI / 2, n.add(r);
	for (let t of [0, Math.PI / 2]) {
		let r = new T(new N(.008, 2 * z, .008), e);
		r.rotation.x = t, n.add(r);
	}
	return n.position.set(0, t, .36200000000000004), n;
}
function ve(e, t) {
	let n = new j(), r = new w({ color: new _(e) }), i = new w({ color: new _("#1c2024") }), a = new w({ color: new _(t) }), o = [B(i, -.52), B(i, .52)];
	for (let e of o) n.add(e);
	let s = [
		0,
		-.52,
		z
	], c = [
		0,
		.52,
		z
	], l = [
		0,
		-.02,
		.3
	], u = [
		0,
		-.2,
		.86
	], d = [
		0,
		.42,
		.88
	];
	for (let [e, t] of [
		[u, l],
		[l, [
			0,
			.46,
			.72
		]],
		[u, d],
		[l, s],
		[u, s],
		[d, c]
	]) n.add(R(e, t, .018, r));
	n.add(R(d, [
		0,
		.38,
		.98
	], .015, i), R([
		-.24,
		.38,
		.98
	], [
		.24,
		.38,
		.98
	], .014, i));
	let f = new T(new N(.13, .26, .05), i);
	f.position.set(0, -.22, .9), n.add(f);
	let p = new j();
	p.position.set(0, l[1], l[2]);
	for (let e of [-1, 1]) {
		let t = new T(new N(.02, .03, .17), i);
		t.position.set(e * .08, 0, e * .085);
		let n = new T(new N(.1, .06, .02), i);
		n.position.set(e * .12, 0, e * .17), p.add(t, n);
	}
	n.add(p);
	let m = new j(), h = new T(new g(.15, .42, 2, 6), a);
	h.position.set(0, -.08, 1.22), h.rotation.x = -.75;
	let v = new T(new b(.11, 8, 5), a);
	v.position.set(0, .2, 1.55), m.add(h, v);
	for (let e of [-1, 1]) m.add(R([
		e * .17,
		.08,
		1.38
	], [
		e * .22,
		.38,
		.99
	], .04, a)), m.add(R([
		e * .1,
		-.2,
		.95
	], [
		e * .1,
		0,
		.62
	], .055, a)), m.add(R([
		e * .1,
		0,
		.62
	], [
		e * .12,
		-.02,
		.32
	], .045, a));
	return n.add(m), {
		group: n,
		wheels: o,
		cranks: p,
		rider: m
	};
}
function ye(e, t) {
	let n = new j(), r = new w({ color: new _(e) }), i = new w({ color: new _("#15181c") }), a = new w({ color: new _("#8a9099") }), o = new w({ color: new _(t) }), s = new x({ color: new _("#fff4d6") }), c = .32, l = [-.72, .72].map((e) => {
		let t = new j(), r = new T(new ee(.27, .065, 6, 20), i);
		r.rotation.y = Math.PI / 2, t.add(r);
		let o = new T(new se(.12, .12, .1, 10), a);
		o.rotation.z = Math.PI / 2, t.add(o);
		for (let e of [
			0,
			Math.PI / 3,
			2 * Math.PI / 3
		]) {
			let n = new T(new N(.03, .48, .03), a);
			n.rotation.x = e, t.add(n);
		}
		return t.position.set(0, e, c), n.add(t), t;
	}), u = (e, t, r, i, a, o, s, c = 0) => {
		let l = new T(new N(e, t, r), s);
		return l.position.set(i, a, o), l.rotation.x = c, n.add(l), l;
	};
	u(.3, .55, .34, 0, 0, .52, a), u(.32, .5, .22, 0, .22, .86, r, -.12), u(.28, .62, .09, 0, -.32, .86, i, .05), u(.26, .5, .16, 0, -.66, .74, r, .35), u(.36, .22, .34, 0, .62, .98, r, -.5), n.add(R([
		0,
		.72,
		c
	], [
		0,
		.55,
		1
	], .035, a)), n.add(R([
		0,
		-.72,
		c
	], [
		0,
		-.1,
		.5
	], .035, a)), n.add(R([
		-.3,
		.5,
		1.08
	], [
		.3,
		.5,
		1.08
	], .02, i));
	let d = new T(new b(.08, 8, 6), s);
	d.position.set(0, .76, .9), n.add(d);
	let f = new j();
	f.position.set(0, -.1, .5);
	let p = new T(new se(.09, .09, .04, 10), a);
	p.rotation.z = Math.PI / 2, f.add(p), n.add(f);
	let m = new j(), h = new T(new g(.17, .42, 2, 6), o);
	h.position.set(0, -.05, 1.2), h.rotation.x = -1, m.add(h);
	let v = new T(new b(.16, 10, 7), i);
	v.position.set(0, .3, 1.42), m.add(v);
	for (let e of [-1, 1]) m.add(R([
		e * .18,
		.12,
		1.32
	], [
		e * .28,
		.5,
		1.08
	], .05, o)), m.add(R([
		e * .16,
		-.32,
		.95
	], [
		e * .2,
		.05,
		.72
	], .07, o)), m.add(R([
		e * .2,
		.05,
		.72
	], [
		e * .2,
		-.18,
		.38
	], .06, o));
	return n.add(m), {
		group: n,
		wheels: l,
		cranks: f,
		rider: m
	};
}
var V = o;
function be(e, t, n = 0) {
	return new x({
		color: new _(e).multiplyScalar(t),
		toneMapped: !1,
		side: n
	});
}
var H = (e) => (e.layers.enable(1), e), xe = "varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Se = "attribute float aSolid; varying vec2 vU; varying float vSolid; void main() { vU = uv; vSolid = aSolid; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Ce = "uniform vec3 uColor; uniform float uTicks; uniform float uDim; varying vec2 vU; varying float vSolid;\nvoid main() {\n  float tick = max(smoothstep(-0.8, -0.6, cos(6.28318530718 * uTicks * vU.x)), vSolid);\n  gl_FragColor = vec4(uColor * mix(uDim, 1.0, tick), 1.0);\n  #include <colorspace_fragment>\n}", we = "uniform vec3 uColor; uniform float uTicks; uniform float uR; uniform float uR0; varying vec2 vP;\nvoid main() {\n  float r = length(vP), a = atan(vP.y, vP.x);\n  float d = r - uR;\n  float ring = exp(-d * d / (2.0 * 0.018 * 0.018));\n  float inward = (1.0 - smoothstep(uR0, uR, r)) * 0.35 * smoothstep(uR0 - 0.02, uR0 + 0.03, r);\n  float tick = smoothstep(-0.3, 0.3, cos(uTicks * a));\n  float k = (ring + inward) * mix(0.45, 1.0, tick);\n  gl_FragColor = vec4(uColor * k, 1.0);\n  #include <colorspace_fragment>\n}", Te = "varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Ee = "varying vec2 vP; void main() { vP = position.yz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", De = "uniform vec3 uColor; uniform float uLow; uniform float uTime; uniform float uPeriod; uniform float uPulse; varying vec2 vU;\nvoid main() {\n  float wave = 0.5 + 0.5 * cos(6.28318530718 * (vU.x - uTime / uPeriod));\n  float k = mix(uLow, 1.0, mix(1.0, wave, uPulse));\n  gl_FragColor = vec4(uColor * k, 1.0);\n  #include <colorspace_fragment>\n}", Oe = "uniform vec3 uCyan; uniform vec3 uWarm; uniform float uNight; uniform vec2 uWheelY; uniform vec2 uPoolR; uniform float uNose; uniform float uLen; uniform vec2 uHalf; uniform float uLit; uniform float uShadow; uniform vec2 uShadowHalf; uniform float uShadowR; varying vec2 vP;\nfloat sdRoundBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }\nvoid main() {\n  float d = sdRoundBox(vP, uShadowHalf, uShadowR);\n  vec2 c0 = vec2(vP.x / 0.09, (vP.y - uWheelY.x) / 0.2), c1 = vec2(vP.x / 0.08, (vP.y - uWheelY.y) / 0.18);\n  float sh = 0.7 * (1.0 - smoothstep(-0.1, 0.3, d)) + 0.5 * (exp(-dot(c0, c0)) + exp(-dot(c1, c1)));\n  vec2 q0 = vec2(vP.x / uPoolR.x, (vP.y - uWheelY.x) / uPoolR.y), q1 = vec2(vP.x / uPoolR.x, (vP.y - uWheelY.y) / uPoolR.y);\n  float pools = exp(-0.5 * dot(q0, q0)) + exp(-0.5 * dot(q1, q1));\n  float t = clamp((vP.y - uNose) / uLen, 0.0, 1.0);\n  float s = vP.x / mix(uHalf.x, uHalf.y, t);\n  float beam = (1.0 - t) * (1.0 - t) * exp(-3.0 * s * s) * smoothstep(0.0, 0.06, t) * step(vP.y, uNose + uLen);\n  gl_FragColor = vec4(uCyan * (pools * uLit) + uWarm * (beam * uNight), clamp(uShadow * sh, 0.0, 0.85));\n  #include <colorspace_fragment>\n}", ke = "attribute vec3 aColor; varying vec2 vU; varying vec3 vC; void main() { vU = uv; vC = aColor; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Ae = "uniform float uLit; varying vec2 vU; varying vec3 vC;\nvoid main() {\n  vec2 q = (vU - 0.5) * vec2(2.2, 3.2);\n  float k = exp(-dot(q, q));\n  gl_FragColor = vec4(vC * (k * uLit), 1.0);\n  #include <colorspace_fragment>\n}", je = "attribute float aAlong; attribute float aSide; uniform float uH; uniform float uTop; varying float vA; varying float vS;\nvoid main() {\n  vA = aAlong; vS = aSide;\n  vec3 p = position;\n  p.z = aSide > 0.0 ? position.z + uTop : position.z - uH + 0.01;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", U = "uniform vec3 uColor; uniform float uOpacity; uniform float uFade; uniform float uLit; varying float vA; varying float vS;\nvoid main() {\n  float v = 0.5 + 0.5 * vS;\n  float edge = exp(-pow((1.0 - v) / 0.07, 2.0));\n  float k = pow(vA, uFade) * (0.3 + 0.7 * edge) * smoothstep(0.0, 0.1, v) * uOpacity * uLit;\n  gl_FragColor = vec4(uColor * k, 1.0);\n  #include <colorspace_fragment>\n}", Me = {
	transparent: !0,
	depthWrite: !1,
	blending: 2,
	side: 2
}, Ne = "uniform vec3 uCam; uniform vec3 uRimColor; uniform float uRim; uniform float uRimPower;\nuniform vec3 uSkyZ; uniform vec3 uSkyH; uniform vec3 uSkyG; uniform vec3 uSun; uniform float uDay;\nuniform float uCoat; uniform float uEnv; uniform float uMatteR; uniform float uTread;\nvarying vec3 vWorld; varying vec3 vObj;\n#ifdef CIRRUS_GLOSS\nvarying float vGloss;\n#endif\nvec3 cirrusSky(vec3 d) { return d.z >= 0.0 ? mix(uSkyH, uSkyZ, smoothstep(0.0, 0.6, d.z)) : mix(uSkyH, uSkyG, smoothstep(0.0, 0.2, -d.z)); }\n", Pe = "#include <roughnessmap_fragment>\n  float cGloss = 1.0;\n  #ifdef CIRRUS_GLOSS\n  cGloss = vGloss;\n  roughnessFactor = mix(uMatteR, roughnessFactor, cGloss);\n  #endif\n  #ifdef CIRRUS_SEAMS\n  {\n    float dy = min(min(abs(vObj.y + 0.62), abs(vObj.y + 0.02)), abs(vObj.y - 0.55));\n    float dz = abs(vObj.z - 0.62) + step(abs(vObj.x), 0.1);\n    diffuseColor.rgb *= mix(0.3, 1.0, smoothstep(0.003, 0.009, min(dy, dz)));\n  }\n  #endif\n  #ifdef CIRRUS_TREAD\n  {\n    float r = length(vObj.yz), ang = atan(vObj.z, vObj.y);\n    float on = smoothstep(uTread - 0.03, uTread - 0.015, r);\n    float cell = fract(ang * 5.7295779 + (vObj.x > 0.0 ? 0.5 : 0.0));\n    float groove = max(step(cell, 0.28), step(abs(vObj.x), 0.012)) * on;\n    diffuseColor.rgb *= mix(1.0, 0.4, groove);\n    roughnessFactor = mix(roughnessFactor, 1.0, groove);\n  }\n  #endif", Fe = "#include <emissivemap_fragment>\n  float rimF = pow(1.0 - saturate(dot(normalize(uCam - vWorld), normal)), uRimPower);\n  totalEmissiveRadiance += uRimColor * (uRim * rimF);", Ie = "{\n    vec3 V = normalize(uCam - vWorld);\n    vec3 env = cirrusSky(reflect(-V, normal));\n    vec3 envBlur = mix(env, mix(uSkyH, uSkyZ, 0.4), roughnessFactor);\n    float Fc = 0.04 + 0.96 * pow(1.0 - saturate(dot(normal, V)), 5.0);\n    vec3 spec = mix(vec3(Fc) * (1.0 - roughnessFactor), diffuseColor.rgb, metalnessFactor);\n    float coat = uCoat * cGloss;\n    outgoingLight = outgoingLight * (1.0 - coat * Fc) + envBlur * spec * uEnv + env * (coat * Fc);\n    outgoingLight += vec3(1.0, 0.96, 0.9) * (coat * uDay * 1.5 * pow(saturate(dot(normal, normalize(uSun + V))), 300.0));\n  }\n  #include <opaque_fragment>";
function W(e, t, n) {
	return e.onBeforeCompile = (e) => {
		Object.assign(e.uniforms, t, {
			uCoat: { value: n.coat },
			uEnv: { value: V.sky.env },
			uMatteR: { value: n.matteRoughness ?? .75 },
			uTread: { value: n.tread ?? 0 }
		});
		let r = (n.gloss ? "#define CIRRUS_GLOSS\n" : "") + (n.seams ? "#define CIRRUS_SEAMS\n" : "") + (n.tread ? "#define CIRRUS_TREAD\n" : "");
		e.vertexShader = r + "varying vec3 vWorld; varying vec3 vObj;\n#ifdef CIRRUS_GLOSS\nattribute float aGloss; varying float vGloss;\n#endif\n" + e.vertexShader.replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\n  vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz; vObj = transformed;\n  #ifdef CIRRUS_GLOSS\n  vGloss = aGloss;\n  #endif"), e.fragmentShader = r + Ne + e.fragmentShader.replace("#include <roughnessmap_fragment>", Pe).replace("#include <emissivemap_fragment>", Fe).replace("#include <opaque_fragment>", Ie);
	}, e.customProgramCacheKey = () => `cirrus-paint-${n.key}`, e;
}
var G = [
	[
		-1.24,
		.7,
		.7,
		0
	],
	[
		-1.18,
		.79,
		.56,
		.08
	],
	[
		-1.02,
		.84,
		.5,
		.13
	],
	[
		-.73,
		.85,
		.52,
		.15
	],
	[
		-.45,
		.81,
		.4,
		.155
	],
	[
		-.2,
		.85,
		.24,
		.17
	],
	[
		.15,
		.98,
		.2,
		.2
	],
	[
		.45,
		.96,
		.36,
		.18
	],
	[
		.73,
		.86,
		.52,
		.155
	],
	[
		.98,
		.76,
		.52,
		.12
	],
	[
		1.12,
		.67,
		.55,
		.06
	],
	[
		1.17,
		.61,
		.61,
		0
	]
], Le = [
	[1.04, .3],
	[.75, .05],
	[.4, -.35],
	[.05, -.7],
	[-.25, -.55],
	[-.5, -.1],
	[-.8, .12],
	[-1.1, .25]
], K = 2.8, Re = (e) => Math.sign(e) * Math.abs(e) ** (2 / K), ze = new P(G.map(([e, t, n]) => new k(e, t, n))), q = new P(G.map(([e, , , t]) => new k(e, t, 0)));
function J(e) {
	let t = ze.getPoint(e), n = q.getPoint(e);
	return {
		y: t.x,
		top: t.y,
		bot: Math.min(t.z, t.y),
		hw: Math.max(0, n.y)
	};
}
var Y = Array.from({ length: 401 }, (e, t) => J(t / 400));
function Be(e) {
	let t = Y;
	if (e <= t[0].y) return t[0];
	for (let n = 1; n < t.length; n++) if (t[n].y >= e) {
		let r = t[n - 1], i = t[n], a = (e - r.y) / (i.y - r.y || 1);
		return {
			y: e,
			top: r.top + (i.top - r.top) * a,
			bot: r.bot + (i.bot - r.bot) * a,
			hw: r.hw + (i.hw - r.hw) * a
		};
	}
	return t[t.length - 1];
}
function Ve(e, t, n = 0, r = 1) {
	let i = (e.top + e.bot) / 2, a = (e.top - e.bot) / 2;
	return new k(r * (e.hw + n) * Re(Math.cos(t)), e.y, i + (a + n) * Re(Math.sin(t)));
}
function He() {
	let e = [], t = [], n = [];
	for (let n = 0; n < 32; n++) {
		let r = J(n / 31);
		for (let n = 0; n < 20; n++) {
			let i = -Math.PI / 2 + 2 * Math.PI * n / 20, a = Ve(r, i);
			e.push(a.x, a.y, a.z), t.push(ne.smoothstep(Math.sin(i), .15, .5));
		}
	}
	for (let e = 0; e < 31; e++) for (let t = 0; t < 20; t++) {
		let r = e * 20 + t, i = e * 20 + (t + 1) % 20, a = (e + 1) * 20 + (t + 1) % 20, o = (e + 1) * 20 + t;
		n.push(r, i, a, r, a, o);
	}
	let r = new D();
	if (r.setAttribute("position", new E(e, 3)), r.setAttribute("aGloss", new E(t, 1)), r.setIndex(n), r.computeVertexNormals(), r.attributes.normal.getZ(330) < 0) {
		for (let e = 0; e < n.length; e += 3) [n[e + 1], n[e + 2]] = [n[e + 2], n[e + 1]];
		r.setIndex(n), r.computeVertexNormals();
	}
	return r.computeBoundingBox(), r;
}
function X(e, t) {
	let n = [], r = [], i = new D(), a = 0;
	for (let o of e) {
		let e = r.length;
		for (let [e, r] of o.pts) for (let i = 0; i < t; i++) {
			let a = 2 * Math.PI * i / t;
			n.push(r, e * Math.cos(a), e * Math.sin(a));
		}
		for (let e = 0; e < o.pts.length - 1; e++) for (let n = 0; n < t; n++) {
			let i = a + e * t + n, o = a + e * t + (n + 1) % t, s = a + (e + 1) * t + (n + 1) % t, c = a + (e + 1) * t + n;
			r.push(i, o, s, i, s, c);
		}
		i.addGroup(e, r.length - e, o.g), a += o.pts.length * t;
	}
	return i.setAttribute("position", new E(n, 3)), i.setIndex(r), i.computeVertexNormals(), i;
}
function Ue(e, t) {
	let n = V.R, r = n - t - V.rimLip, a = e * .62;
	return X([
		{
			g: 0,
			pts: i(e, t, n)
		},
		{
			g: 1,
			pts: [[r, -a], [n - t, -e * .8]]
		},
		{
			g: 1,
			pts: [[n - t, e * .8], [r, a]]
		},
		{
			g: 2,
			pts: [[.06, -a], [r, -a]]
		},
		{
			g: 2,
			pts: [[r, a], [.06, a]]
		},
		{
			g: 1,
			pts: [[0, -a - .012], [.06, -a]]
		},
		{
			g: 1,
			pts: [[.06, a], [0, a + .012]]
		}
	], 32);
}
function We(e, t, n, r, i = 40) {
	let a = new ee(e, t, 3, i).rotateY(Math.PI / 2).translate(n, 0, 0);
	return a.setAttribute("aSolid", new E(Array(a.attributes.position.count).fill(r), 1)), a;
}
function Ge(e, t, n, r) {
	let i = new ce();
	i.moveTo(e[0][0], e[0][1]);
	for (let t of e.slice(1)) i.lineTo(t[0], t[1]);
	let a = new ae(i, {
		depth: t,
		bevelEnabled: !1
	}), o = a.attributes.position;
	for (let e = 0; e < o.count; e++) o.setXYZ(e, o.getZ(e) - t / 2 + n, o.getX(e), o.getY(e));
	return a.computeVertexNormals(), new T(a, r);
}
function Ke(e, t, n) {
	let r = new k(...e), i = new k(...t), a = new g(n, r.distanceTo(i), 2, 8);
	return a.applyQuaternion(new O().setFromUnitVectors(new k(0, 1, 0), i.clone().sub(r).normalize())), a.translate((e[0] + t[0]) / 2, (e[1] + t[1]) / 2, (e[2] + t[2]) / 2);
}
function qe() {
	let e = new j(), t = { value: new k(0, -30, 10) }, n = { value: 1 }, r = {
		uCam: t,
		uSkyZ: { value: new _(V.sky.dayZ) },
		uSkyH: { value: new _(V.sky.dayH) },
		uSkyG: { value: new _(V.sky.dayG) },
		uSun: { value: new k(30, 20, 60).normalize() },
		uDay: { value: 1 },
		uRimColor: { value: new _(V.rim.color) },
		uRim: { value: V.rim.strength },
		uRimPower: { value: V.rim.power }
	}, i = W(new A({
		color: V.color.body,
		roughness: .28,
		metalness: .15
	}), r, {
		key: "shell",
		coat: V.sky.coat,
		gloss: !0,
		seams: !0,
		matteRoughness: .72
	}), a = W(new A({
		color: V.color.body,
		roughness: .6,
		metalness: .2,
		side: 2
	}), r, {
		key: "cover",
		coat: .25
	}), o = W(new A({
		color: V.color.body,
		roughness: .25,
		metalness: .1
	}), r, {
		key: "helmet",
		coat: 1
	}), c = W(new A({
		color: V.color.rider,
		roughness: .7,
		metalness: .05
	}), r, {
		key: "suit",
		coat: .12
	}), u = W(new A({
		color: V.color.tyre,
		roughness: .92,
		metalness: 0,
		side: 2
	}), r, {
		key: "tyre",
		coat: 0,
		tread: V.R
	}), d = W(new A({
		color: V.color.metal,
		roughness: .3,
		metalness: 1,
		side: 2
	}), r, {
		key: "metal",
		coat: 0
	}), f = W(new A({
		color: V.color.glass,
		roughness: .05,
		metalness: 0,
		transparent: !0,
		opacity: .88,
		side: 2
	}), r, {
		key: "glass",
		coat: 1
	}), p = [], m = [], h = new _(V.color.cyan), g = new _(V.color.orange), v = new _(V.color.eye), y = He(), ee = new T(y, i);
	e.add(ee);
	let x = y.boundingBox, C = V.wheelbase / 2, w = new S({
		vertexShader: Se,
		fragmentShader: Ce,
		uniforms: {
			uColor: { value: h.clone().multiplyScalar(V.emissive.ring) },
			uTicks: { value: V.ticks },
			uDim: { value: V.emissive.ringDim }
		}
	}), ae = new S({
		vertexShader: Ee,
		fragmentShader: we,
		uniforms: {
			uColor: { value: h.clone().multiplyScalar(V.emissive.glow) },
			uTicks: { value: V.ticks },
			uR: { value: V.ringR },
			uR0: { value: V.glowR0 }
		},
		...Me
	}), oe = (e) => (e === 0 ? V.tyreWR : V.tyreWF) * .62, D = [-C, C].map((t, n) => {
		let r = n === 0 ? V.tyreR : V.tyreF, i = n === 0 ? V.tyreWR : V.tyreWF, o = oe(n), s = new j();
		s.add(new T(Ue(i, r), [
			u,
			d,
			a
		]));
		let c = L([
			We(V.ringR, V.ringT, -o - .004, 0),
			We(V.ringR, V.ringT, o + .004, 0),
			We(V.R - r * .5, .004, -i - .001, 1, 48),
			We(V.R - r * .5, .004, i + .001, 1, 48)
		]), l = H(new T(c, w));
		p.push(l), s.add(l);
		let f = (e) => new ie(V.glowR0, V.glowR1, 40, 1).rotateY(Math.PI / 2).translate(e, 0, 0), h = new T(L([f(-o - .006), f(o + .006)]), ae);
		return h.renderOrder = 2, m.push(h), s.add(h), s.position.set(0, t, V.R), e.add(s), s;
	});
	e.add(Ge([
		[-.3, .46],
		[-.5, .5],
		[-C - .03, V.R + .035],
		[-C + .05, V.R - .03],
		[-.25, .34]
	], .02, -(V.tyreWR + .014), d)), e.add(Ge([
		[.5, .42],
		[.62, .52],
		[C + .03, V.R + .035],
		[C - .05, V.R - .03],
		[.62, .36]
	], .02, V.tyreWF + .014, d));
	let O = new j();
	O.position.set(0, -C, V.R);
	for (let e = 0; e < 3; e++) {
		let t = new T(new N(.008, .016, .08), d);
		t.position.set(-oe(0) - .006, 0, .1);
		let n = new j();
		n.rotation.x = e * 2 * Math.PI / 3, n.add(t), O.add(n);
	}
	e.add(O);
	let se = [
		.98,
		.7,
		.4,
		.1,
		-.2,
		-.5,
		-.8,
		-1.1
	].map((e) => new k(0, e, Be(e).top + .008)), ce = new P(Le.map(([e, t]) => new k(e, t, 0))), ue = (e) => new P(Array.from({ length: 24 }, (t, n) => {
		let r = ce.getPoint(n / 23);
		return Ve(Be(r.x), r.y, .006, e);
	})), F = L([
		new te(new P(se), 36, .009, 3),
		new te(ue(-1), 48, .007, 3),
		new te(ue(1), 48, .007, 3)
	]), I = new S({
		vertexShader: xe,
		fragmentShader: De,
		uniforms: {
			uColor: { value: h.clone().multiplyScalar(V.emissive.spine) },
			uLow: { value: V.pulse.low / V.emissive.spine },
			uTime: { value: 0 },
			uPeriod: { value: V.pulse.period },
			uPulse: { value: 0 }
		}
	}), fe = H(new T(F, I));
	e.add(fe), p.push(fe);
	let pe = be(V.color.eye, V.emissive.eye, 2);
	[-1, 1].map((t) => {
		let n = Ve(Be(1.02), .25, .004, t), r = H(new T(new re(.03, 12), pe));
		return r.scale.set(1.5, .8, 1), r.position.copy(n), r.lookAt(n.clone().add(new k(t * .5, 1, .1))), e.add(r), p.push(r), r;
	});
	let me = be(V.color.orange, V.emissive.tail), he = H(new T(new N(.16, .02, .025), me));
	he.position.set(0, x.min.y + .012, .71), e.add(he), p.push(he);
	let ge = (e, t, n, r) => {
		let i = new M(e, t).applyMatrix4(n);
		return i.setAttribute("aColor", new E(Array.from({ length: 4 }, () => [
			r.r,
			r.g,
			r.b
		]).flat(), 3)), i;
	}, _e = new de().makeRotationX(Math.PI / 2), R = L([ge(.6, .3, new de().makeTranslation(0, x.min.y - .012, .71).multiply(_e), g.clone().multiplyScalar(V.emissive.halo)), ge(.6, .26, new de().makeTranslation(0, x.max.y + .02, .63).multiply(_e), v.clone().multiplyScalar(V.emissive.eyeHalo))]), z = new S({
		vertexShader: ke,
		fragmentShader: Ae,
		uniforms: { uLit: n },
		...Me
	}), B = new T(R, z);
	B.renderOrder = 2, e.add(B), m.push(B);
	let ve = -C - .9, ye = x.max.y + V.beam.length, je = new M(2 * V.beam.half1 + .4, ye - ve).translate(0, (ve + ye) / 2, 0), U = new T(je, new S({
		vertexShader: Te,
		fragmentShader: Oe,
		uniforms: {
			uCyan: { value: h.clone().multiplyScalar(V.emissive.pool) },
			uWarm: { value: new _(V.color.beam).multiplyScalar(V.emissive.beam) },
			uNight: { value: 0 },
			uWheelY: { value: new le(-C, C) },
			uPoolR: { value: new le(V.pool.rx, V.pool.ry) },
			uNose: { value: x.max.y },
			uLen: { value: V.beam.length },
			uHalf: { value: new le(V.beam.half0, V.beam.half1) },
			uLit: n,
			uShadow: { value: V.shadow.day },
			uShadowHalf: { value: new le(V.shadow.half[0], V.shadow.half[1]) },
			uShadowR: { value: V.shadow.r }
		},
		transparent: !0,
		depthWrite: !1,
		side: 2,
		blending: 5,
		blendEquation: 100,
		blendSrc: 201,
		blendDst: 205,
		blendSrcAlpha: 200,
		blendDstAlpha: 201
	}));
	U.position.z = .03, U.renderOrder = 1, e.add(U), m.push(U);
	let Ne = new M(.24, .18, 6, 1), Pe = Ne.attributes.position;
	for (let e = 0; e < Pe.count; e++) Pe.setZ(e, -1.6 * Pe.getX(e) ** 2);
	Ne.computeVertexNormals();
	let Fe = new T(Ne, f);
	Fe.rotation.x = 2.5, Fe.position.set(0, .6, Be(.6).top + .05), e.add(Fe);
	let Ie = new j(), G = [
		0,
		-.5,
		.92
	], K = [
		0,
		.06,
		1.1
	], Re = [Ke(G, K, .15)];
	for (let e of [-1, 1]) Re.push(Ke([
		e * .17,
		.04,
		1.08
	], [
		e * .21,
		.3,
		.99
	], .045), Ke([
		e * .21,
		.3,
		.99
	], [
		e * .19,
		.56,
		.96
	], .04), Ke([
		e * .11,
		-.48,
		.9
	], [
		e * .21,
		-.1,
		.68
	], .075), Ke([
		e * .21,
		-.1,
		.68
	], [
		e * .19,
		-.44,
		.42
	], .06));
	let ze = new T(L(Re), c), q = new T(new b(.135, 14, 10), o);
	q.scale.set(1, 1.15, .95), q.position.set(0, .22, 1.14);
	let J = new T(new b(.139, 12, 4, Math.PI / 6, 2 * Math.PI / 3, Math.PI / 2 - .2, .42), f);
	J.rotation.x = -Math.PI / 2, J.scale.set(1, .95, 1.15), J.position.copy(q.position);
	let Y = new k(...K).sub(new k(...G)), X = H(new T(new N(.022, Y.length() * .8, .01), be(V.color.orange, V.emissive.dorsal)));
	X.quaternion.setFromUnitVectors(new k(0, 1, 0), Y.clone().normalize()), X.position.set(0, (G[1] + K[1]) / 2, (G[2] + K[2]) / 2).add(new k(0, -Y.z, Y.y).normalize().multiplyScalar(.15)), p.push(X), Ie.add(ze, q, J, X), e.add(Ie);
	let qe = (e) => {
		let t = s(e);
		for (let e of D) e.rotation.x = -t;
		O.rotation.x = -l(e);
	}, Ye = (e, n, r) => {
		t.value.set(e, n, r);
	}, Xe = (e, t) => {
		I.uniforms.uTime.value = e, I.uniforms.uPulse.value = t;
	}, Ze = (e) => {
		U.rotation.y = -e;
	}, Qe = U.material.uniforms, Z = {
		dayZ: new _(V.sky.dayZ),
		nightZ: new _(V.sky.nightZ),
		dayH: new _(V.sky.dayH),
		goldH: new _(V.sky.goldH),
		nightH: new _(V.sky.nightH),
		dayG: new _(V.sky.dayG),
		nightG: new _(V.sky.nightG)
	}, Q = (e) => {
		let t = ne.clamp(e, 0, 1), i = Je(t);
		Qe.uNight.value = e, Qe.uShadow.value = ne.lerp(V.shadow.day, V.shadow.night, t), n.value = i, w.uniforms.uColor.value.copy(h).multiplyScalar(V.emissive.ring * i), ae.uniforms.uColor.value.copy(h).multiplyScalar(V.emissive.glow * i), I.uniforms.uColor.value.copy(h).multiplyScalar(V.emissive.spine * i), pe.color.copy(v).multiplyScalar(V.emissive.eye * i), me.color.copy(g).multiplyScalar(V.emissive.tail * i), X.material.color.copy(g).multiplyScalar(V.emissive.dorsal * i), r.uSkyZ.value.lerpColors(Z.dayZ, Z.nightZ, t), t < .5 ? r.uSkyH.value.lerpColors(Z.dayH, Z.goldH, t * 2) : r.uSkyH.value.lerpColors(Z.goldH, Z.nightH, t * 2 - 1), r.uSkyG.value.lerpColors(Z.dayG, Z.nightG, t), r.uDay.value = 1 - t;
	};
	return Q(0), {
		group: e,
		wheels: D,
		cranks: O,
		rider: Ie,
		lights: p,
		glows: m,
		setDistance: qe,
		setCamera: Ye,
		setTime: Xe,
		setLean: Ze,
		setNight: Q,
		camera: t,
		lit: n
	};
}
var Je = (e) => V.lit.day + (1 - V.lit.day) * ne.clamp(e, 0, 1);
function Ye(e = { value: new k(0, -30, 10) }, t = { value: 1 }) {
	let n = new S({
		vertexShader: je,
		fragmentShader: U,
		uniforms: {
			uColor: { value: new _(V.color.orange).multiplyScalar(V.emissive.trail) },
			uOpacity: { value: V.trail.opacity },
			uFade: { value: V.trail.fade },
			uH: { value: V.trail.height },
			uTop: { value: V.trail.top },
			uLit: t,
			uCam: e
		},
		...Me
	}), r = new T(new D(), n);
	return r.frustumCulled = !1, r.renderOrder = 1, r;
}
function Xe(e, t) {
	let r = n(t, a.width, V.trail.taper), i = e.geometry;
	i.setAttribute("position", new F(r.positions, 3)), i.setAttribute("aAlong", new F(r.along, 1)), i.setAttribute("aSide", new F(r.side, 1)), i.setAttribute("aWidth", new F(r.width, 1)), i.setAttribute("aDir", new F(r.dir, 3)), i.attributes.position.needsUpdate = !0, e.visible = r.positions.length > 0;
}
var Ze = "#e8f1f2", Qe = "attribute float aAlpha; varying float vAlpha; void main() { vAlpha = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", Z = "uniform vec3 uColor; uniform float uOpacity; varying float vAlpha; void main() { float a = vAlpha * vAlpha * uOpacity; gl_FragColor = vec4(uColor * a, a); }";
function Q(e, t) {
	let n = new S({
		vertexShader: Qe,
		fragmentShader: Z,
		uniforms: {
			uColor: { value: new _(e) },
			uOpacity: { value: t }
		},
		transparent: !0,
		depthWrite: !1,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		side: 2
	}), r = new T(new D(), n);
	return r.frustumCulled = !1, r.layers.enable(1), r;
}
function $e(t, n, r, i, a = (e) => e) {
	let o = e(n.map(a), r, i), s = t.geometry;
	s.setAttribute("position", new F(o.positions, 3)), s.setAttribute("aAlpha", new F(o.alphas, 1)), s.attributes.position.needsUpdate = !0, t.visible = o.positions.length > 0;
}
function et() {
	let e = document.createElement("canvas");
	e.width = 64, e.height = 128;
	let t = e.getContext("2d"), n = t.createLinearGradient(0, 128, 0, 0);
	n.addColorStop(0, "rgba(255,255,255,0.9)"), n.addColorStop(.5, "rgba(255,255,255,0.35)"), n.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = n, t.fillRect(0, 0, 64, 128), t.globalCompositeOperation = "destination-in", t.beginPath(), t.moveTo(20, 128), t.lineTo(44, 128), t.lineTo(64, 0), t.lineTo(0, 0), t.closePath(), t.fill();
	let r = new C(e);
	return r.colorSpace = y, r;
}
function tt(e) {
	let t = new j(), n = e.car ?? "generic", r = e.body !== Ze || n === "generic" ? e.body : n === "dacia-1300" ? "#ece4cf" : "#f6b800", i = new w({ color: new _(r) }), a = new w({ color: new _(e.glass) }), o = new w({ color: new _("#15191c") });
	if (n === "dacia-1300") {
		let e = new T(new N(1.65, 4.35, .62), i);
		e.position.z = .72, t.add(e);
		let n = new T(new N(1.46, 1.75, .6), a);
		n.position.set(0, -.2, 1.33), t.add(n);
		let r = new T(new N(1.42, 1.55, .06), i);
		r.position.set(0, -.22, 1.66), t.add(r);
		let s = new T(new N(1.4, .04, .2), o);
		s.position.set(0, 2.18, .82), t.add(s);
		let c = new T(new N(1.7, .08, .1), o);
		c.position.set(0, 2.2, .5), t.add(c);
		let l = new T(new N(1.7, .08, .1), o);
		l.position.set(0, -2.2, .5), t.add(l);
	} else {
		let e = new T(new N(1.8, 4.4, .7), i);
		e.position.z = .75, t.add(e);
		let r = new T(new N(1.6, 2.2, .62), a);
		r.position.set(0, -.3, 1.41), t.add(r);
		let s = new T(new N(1.5, 1.6, .06), i);
		if (s.position.set(0, -.35, 1.75), t.add(s), n === "taxi-ny") {
			let e = new T(new N(.8, .3, .26), new x({ color: new _("#fff3b8") }));
			e.position.set(0, -.3, 1.91), t.add(e);
			for (let e of [-.905, .905]) {
				let n = new T(new N(.02, 3.6, .1), o);
				n.position.set(e, 0, .78), t.add(n);
			}
		}
	}
	let s = [], c = new se(.33, .33, .24, 14);
	for (let [e, n] of [
		[-.85, 1.4],
		[.85, 1.4],
		[-.85, -1.4],
		[.85, -1.4]
	]) {
		let r = new T(c, o);
		r.rotation.z = Math.PI / 2, r.position.set(e, n, .33), t.add(r), s.push(r);
	}
	let l = new _(e.warm), u = new x({ color: l }), d = new x({ color: new _(e.tail) });
	for (let e of [-.6, .6]) {
		let n = new T(new N(.34, .08, .2), u);
		n.position.set(e, 2.21, .8), t.add(n);
		let r = new T(new N(.4, .08, .16), d);
		r.position.set(e, -2.21, .85), t.add(r);
	}
	let f = new x({
		map: et(),
		color: l,
		transparent: !0,
		opacity: e.beamOpacity,
		depthWrite: !1,
		blending: 2,
		side: 2
	}), p = new T(new M(e.beamWidth, e.beamLength), f);
	p.position.set(0, 2.2 + e.beamLength / 2, .06), t.add(p);
	let m = new x({
		color: new _(e.tail),
		transparent: !0,
		opacity: .35,
		depthWrite: !1,
		blending: 2,
		side: 2
	}), h = new T(new M(2.4, 2.2), m);
	h.position.set(0, -3.2, .05), t.add(h);
	let g = new T(new M(2.4, 5), new x({
		color: 0,
		transparent: !0,
		opacity: .35,
		depthWrite: !1
	}));
	return g.position.z = .03, t.add(g), t.traverse((e) => {
		let t = e;
		[
			f,
			m,
			u,
			d
		].includes(t.material) && t.layers.enable(1);
	}), {
		group: t,
		wheels: s,
		lights: [
			f,
			m,
			u,
			d
		]
	};
}
function nt(e) {
	let t = new j(), n = new w({ color: new _(e.body) }), r = new w({ color: new _(e.glass) }), i = new T(new g(.9, 8, 6, 12), n);
	i.position.z = 1.6, t.add(i);
	let a = new T(new N(12, 1.8, .16), n);
	a.position.set(0, .4, 1.3), t.add(a);
	let o = new T(new N(4.2, 1.1, .12), n);
	o.position.set(0, -4.4, 1.7), t.add(o);
	let s = new T(new N(.14, 1.6, 1.9), n);
	s.position.set(0, -4.3, 2.6), t.add(s);
	let c = new T(new N(.9, 1.6, .5), r);
	c.position.set(0, 1.6, 2.4), t.add(c);
	let l = new x({ color: new _("#ff3b30") }), u = new x({ color: new _("#2fe36b") }), d = new x({ color: new _("#ffffff") }), f = new T(new b(.16, 8, 6), l);
	f.position.set(-6, .4, 1.3), t.add(f);
	let p = new T(new b(.16, 8, 6), u);
	p.position.set(6, .4, 1.3), t.add(p);
	let m = new T(new b(.2, 8, 6), d);
	return m.position.set(0, -4.3, 3.6), t.add(m), t.traverse((e) => {
		let t = e;
		[
			d,
			l,
			u
		].includes(t.material) && t.layers.enable(1);
	}), {
		group: t,
		strobe: d,
		lights: [l, u]
	};
}
function rt(e = 256) {
	let t = document.createElement("canvas");
	t.width = e, t.height = e;
	let n = t.getContext("2d"), r = e / 2, i = r, a = r;
	n.strokeStyle = "#ffffff", n.fillStyle = "#ffffff", n.lineWidth = e * .012, n.beginPath(), n.arc(i, a, r * .86, 0, Math.PI * 2), n.stroke();
	for (let e = 0; e < 8; e++) {
		let t = e / 8 * Math.PI * 2, o = e % 2 ? .06 : .11;
		n.beginPath(), n.moveTo(i + Math.sin(t) * r * .86, a - Math.cos(t) * r * .86), n.lineTo(i + Math.sin(t) * r * (.86 - o), a - Math.cos(t) * r * (.86 - o)), n.stroke();
	}
	n.font = `bold ${Math.round(e * .16)}px Inter, system-ui, sans-serif`, n.textAlign = "center", n.textBaseline = "middle";
	for (let [e, t, o] of [
		[
			"N",
			0,
			-1
		],
		[
			"E",
			1,
			0
		],
		[
			"S",
			0,
			1
		],
		[
			"W",
			-1,
			0
		]
	]) n.fillText(e, i + t * r * .6, a + o * r * .6);
	n.beginPath(), n.moveTo(i, a - r * .45), n.lineTo(i - r * .06, a - r * .2), n.lineTo(i + r * .06, a - r * .2), n.closePath(), n.fill();
	let o = new C(t);
	return o.colorSpace = y, o.anisotropy = 4, o;
}
var it = {
	body: "#e8f1f2",
	glass: "#1a2a33",
	warm: "#ffd166",
	tail: "#ff3b30",
	beamLength: 18,
	beamWidth: 7,
	beamOpacity: .55,
	trailSeconds: 6,
	contrailWidth: 2.2,
	contrailOpacity: .55,
	tailTrailWidth: .35,
	tailTrailOpacity: .7,
	compass: !0,
	compassSize: 9,
	compassOpacity: .6,
	halo: 0,
	haloSize: 14,
	haloColor: "",
	accent: ""
}, $ = Math.PI / 180, at = class {
	id = "three:vehicle";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new v();
	camera = new ue();
	origin = new de();
	car;
	plane;
	bike;
	look;
	night = 1;
	wheelTurn = 0;
	contrail;
	tailTrails;
	compass;
	sign;
	halo;
	signKey = "";
	constructor(e = {}) {
		this.look = {
			...it,
			...e
		}, this.scene.add(new oe(14674431, 2763312, 1.1));
		let t = new h(16777215, 1.2);
		t.position.set(30, 20, 60), this.scene.add(t);
	}
	setLook(e) {
		this.look = {
			...it,
			...e
		};
		for (let e of [
			this.car?.group,
			this.plane?.group,
			this.bike?.group,
			this.contrail,
			this.cirrusTrail,
			...this.tailTrails ?? []
		]) e && (this.scene.remove(e), e.traverse((e) => {
			let t = e;
			t.geometry?.dispose();
			let n = t.material;
			Array.isArray(n) ? n.forEach((e) => e.dispose()) : n?.dispose();
		}));
		this.car = void 0, this.plane = void 0, this.bike = void 0, this.cirrusTrail = void 0, this.contrail = void 0, this.tailTrails = void 0, this.map?.triggerRepaint();
	}
	setNight(e) {
		this.night = e;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = me(e, t), this.bloomSource = {
			scene: this.scene,
			origin: this.origin
		}, _e.add(this.bloomSource);
	}
	bloomSource;
	onRemove() {
		this.bloomSource && _e.delete(this.bloomSource), ge(this.scene), he(this.renderer), this.renderer = void 0;
	}
	bikeMoto = !1;
	bikeModel = "";
	cirrusTrail;
	set(e, t, n, i, a = {
		roll: 0,
		pitch: 0
	}, o = [], s = !1) {
		let l = (e) => e.traverse((e) => {
			e.frustumCulled = !1;
		});
		if (fe(t, this.origin), e === "bike") {
			let e = m() ? f() : "bicycle";
			this.bike && (this.bikeMoto !== m() || this.bikeModel !== e) && (this.scene.remove(this.bike.group), this.bike = void 0), this.bike || (this.bikeMoto = m(), this.bikeModel = e, this.bike = e === "cirrus" ? qe() : (this.bikeMoto ? ye : ve)(this.look.body, this.look.accent || this.look.warm), l(this.bike.group), this.scene.add(this.bike.group));
			for (let e of [
				this.car?.group,
				this.plane?.group,
				this.contrail,
				this.compass,
				this.halo,
				...this.tailTrails ?? []
			]) e && (e.visible = !1);
			let t = this.bike.group;
			if (t.visible = !s, t.position.set(n.x, n.y, n.alt + (e === "cirrus" ? r(a.roll) : 0)), t.rotation.set(0, a.roll * $, -n.heading * $, "ZXY"), this.bikeModel === "cirrus") {
				let e = this.bike;
				e.rider.rotation.set(0, a.roll * $ * c, 0), e.setLean(a.roll * $), e.setNight(this.night), e.setTime(d(), +!u()), this.cirrusTrail || (this.cirrusTrail = Ye(e.camera, e.lit), this.scene.add(this.cirrusTrail)), Xe(this.cirrusTrail, o.map((e) => ({
					x: e.x,
					y: e.y,
					z: e.alt - n.alt
				}))), this.cirrusTrail.position.z = n.alt, this.cirrusTrail.visible = this.cirrusTrail.visible && !s;
			} else this.cirrusTrail && (this.cirrusTrail.visible = !1);
			let h = p();
			if (this.bike.setDistance && h !== null) this.bike.setDistance(h);
			else {
				this.wheelTurn += n.speed * i / .36;
				for (let e of this.bike.wheels) e.rotation.x = -this.wheelTurn;
				this.bike.cranks.rotation.x = -this.wheelTurn / 2.6;
			}
			this.map?.triggerRepaint();
		} else {
			if (this.bike && (this.bike.group.visible = !1), this.cirrusTrail && (this.cirrusTrail.visible = !1), e === "car") {
				this.car || (this.car = tt(this.look), l(this.car.group), this.scene.add(this.car.group)), this.plane && (this.plane.group.visible = !1);
				let e = this.car.group;
				if (e.visible = !0, e.position.set(n.x, n.y, n.alt), e.rotation.set(a.pitch * $, a.roll * $, -n.heading * $, "ZXY"), this.wheelTurn += n.speed * i / .33, !this.tailTrails) {
					this.tailTrails = [Q(this.look.tail, this.look.tailTrailOpacity), Q(this.look.tail, this.look.tailTrailOpacity)];
					for (let e of this.tailTrails) this.scene.add(e);
				}
				let t = this.night > .05;
				if (this.tailTrails.forEach((e, n) => {
					let r = n ? .6 : -.6;
					$e(e, t ? o : [], this.look.tailTrailWidth, .85, (e) => ({
						...e,
						x: e.x + Math.cos(e.heading * $) * r - Math.sin(e.heading * $) * 2.2,
						y: e.y - Math.sin(e.heading * $) * r - Math.cos(e.heading * $) * 2.2
					}));
				}), this.contrail && (this.contrail.visible = !1), this.compass || (this.compass = new T(new M(1, 1), new x({
					map: rt(),
					transparent: !0,
					depthWrite: !1,
					opacity: this.look.compassOpacity
				})), this.compass.frustumCulled = !1, this.compass.renderOrder = -1, this.scene.add(this.compass)), this.compass.visible = this.look.compass, this.compass.position.set(n.x, n.y, n.alt + .06), this.compass.scale.set(this.look.compassSize, this.look.compassSize, 1), this.compass.material.opacity = this.look.compassOpacity * (.75 + .25 * this.night), this.look.halo > 0) {
					this.halo || (this.halo = new T(new M(1, 1), new x({
						map: st(),
						transparent: !0,
						depthWrite: !1,
						blending: 2
					})), this.halo.frustumCulled = !1, this.halo.renderOrder = -2, this.scene.add(this.halo));
					let e = this.halo.material;
					e.color.set(this.look.haloColor || this.look.warm), e.opacity = this.look.halo * (.35 + .65 * this.night), this.halo.visible = !0, this.halo.position.set(n.x, n.y, n.alt + .04), this.halo.scale.set(this.look.haloSize, this.look.haloSize, 1);
				} else this.halo && (this.halo.visible = !1);
				for (let e of this.car.wheels) e.rotation.x = this.wheelTurn;
				let r = Math.max(.15, this.night);
				for (let e of this.car.lights) e.opacity = e === this.car.lights[0] ? this.look.beamOpacity * this.night : e === this.car.lights[1] ? .35 * this.night : 1;
				this.car.lights[0].visible = this.night > .05, this.car.lights[1].visible = this.night > .05, this.car.lights[2].color.set(this.look.warm).multiplyScalar(r);
			} else {
				this.plane || (this.plane = nt(this.look), l(this.plane.group), this.scene.add(this.plane.group)), this.car && (this.car.group.visible = !1);
				let e = this.plane.group;
				if (e.visible = !0, e.position.set(n.x, n.y, n.alt), e.rotation.set(a.pitch * $, a.roll * $, -n.heading * $, "ZXY"), this.contrail || (this.contrail = Q("#ffffff", this.look.contrailOpacity), this.scene.add(this.contrail)), $e(this.contrail, o.filter((e) => e.speed > 20), this.look.contrailWidth, 1.6, (e) => ({
					...e,
					x: e.x - Math.sin(e.heading * $) * 5,
					y: e.y - Math.cos(e.heading * $) * 5
				})), this.tailTrails) for (let e of this.tailTrails) e.visible = !1;
				this.compass && (this.compass.visible = !1), this.halo && (this.halo.visible = !1);
				let t = d();
				this.plane.strobe.visible = t % 1 < .12;
			}
			this.map?.triggerRepaint();
		}
	}
	setSign(e, t) {
		if (!e) {
			this.sign && (this.sign.visible = !1);
			return;
		}
		let n = JSON.stringify(e);
		if (this.sign || (this.sign = new T(new M(1, .5), new x({
			transparent: !0,
			depthWrite: !1,
			side: 2
		})), this.sign.frustumCulled = !1, this.sign.renderOrder = 5, this.scene.add(this.sign)), n !== this.signKey) {
			this.signKey = n;
			let t = this.sign.material;
			t.map?.dispose(), t.map = ot(e.limit, e.lanes), t.needsUpdate = !0;
			let r = e.lanes?.length ?? 0;
			this.sign.scale.set(4 + r * 2, 4, 1);
		}
		let r = t.heading * $;
		this.sign.visible = !0, this.sign.position.set(t.x + Math.sin(r) * 25, t.y + Math.cos(r) * 25, t.alt + 5.5), this.sign.rotation.set(Math.PI / 2, 0, 0), this.sign.rotateOnWorldAxis(new k(0, 0, 1), -r);
	}
	render(e, n) {
		this.renderer && (this.car || this.plane || this.bike) && (n.defaultProjectionData.projectionTransition > .01 || (this.bikeModel === "cirrus" && this.bike && "setCamera" in this.bike && (I(this.camera, n, this.origin), this.bike.setCamera(...t(this.camera.projectionMatrixInverse.elements))), pe(this.renderer, this.scene, this.camera, n, this.origin)));
	}
};
function ot(e, t) {
	let n = 256 + (t?.length ?? 0) * 128, r = document.createElement("canvas");
	r.width = n, r.height = 256;
	let i = r.getContext("2d");
	i.fillStyle = "rgba(10, 18, 26, 0.86)", i.beginPath(), i.roundRect(4, 4, n - 8, 248, 28), i.fill(), i.strokeStyle = "rgba(255,255,255,0.35)", i.lineWidth = 4, i.stroke(), i.fillStyle = "#ffffff", i.beginPath(), i.arc(128, 128, 96, 0, Math.PI * 2), i.fill(), i.strokeStyle = e === null ? "#9aa3ab" : "#d7262e", i.lineWidth = 22, i.beginPath(), i.arc(128, 128, 85, 0, Math.PI * 2), i.stroke(), i.fillStyle = "#111111", i.textAlign = "center", i.textBaseline = "middle", i.font = `700 ${e !== null && e >= 100 ? 70 : 88}px Inter, system-ui, sans-serif`, i.fillText(e === null ? "?" : String(e), 128, 134), t?.forEach((e, t) => {
		let n = 256 + t * 128;
		i.strokeStyle = "rgba(255,255,255,0.5)", i.lineWidth = 3, i.strokeRect(n + 10, 40, 108, 176), i.fillStyle = "#ffffff", i.font = `700 ${e.length > 1 ? 64 : 92}px Inter, system-ui, sans-serif`;
		let r = e.filter(Boolean).join("");
		i.fillText(r || "·", n + 64, 130);
	});
	let a = new C(r);
	return a.colorSpace = y, a;
}
function st() {
	let e = document.createElement("canvas");
	e.width = e.height = 128;
	let t = e.getContext("2d"), n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
	return n.addColorStop(0, "rgba(255,255,255,1)"), n.addColorStop(.45, "rgba(255,255,255,0.35)"), n.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = n, t.fillRect(0, 0, 128, 128), new C(e);
}
export { at as VehicleLayer };
