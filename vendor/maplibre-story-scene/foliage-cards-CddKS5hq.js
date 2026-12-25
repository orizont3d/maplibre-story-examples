import { t as e } from "./anim-clock-CYCznRoQ.js";
import { D as t, P as n, Ut as r, Z as i, b as a, j as o } from "./three.module-DNVJTf8V.js";
import { i as s } from "./ez-trees-layer-qRQZj4Mk.js";
var c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new WeakMap();
function u(e) {
	l.set(e.map, e);
	for (let t of c) t(e);
}
var d = Math.fround, f = (e) => d(e - Math.floor(e));
function p(e, t) {
	e = d(e), t = d(t);
	let n = f(d(e * d(.1031))), r = f(d(t * d(.1031))), i = f(d(e * d(.1031))), a = d(33.33), o = d(d(d(n * d(r + a)) + d(r * d(i + a))) + d(i * d(n + a)));
	return n = d(n + o), r = d(r + o), i = d(i + o), f(d(d(n + r) * i));
}
function m(e, t, n) {
	let r = d(d(d(n) * 17) + 11);
	return p(d(d(d(e) * d(2.3)) + r), d(d(d(t) * d(2.3)) + r));
}
function h(e, t) {
	let n = [];
	return !(t.share > .001) || !(t.cellW > 0) || !(t.cellH > 0) || e.forEach((e, r) => {
		if (e.pier < 0 || e.kind === 3 || t.glassFromH > 0 && e.top >= t.glassFromH) return;
		let i = Math.hypot(e.x1 - e.x0, e.y1 - e.y0), a = Math.min(Math.max(e.pier, 0), i * .2), o = i - 2 * a;
		if (o < 1.2) return;
		let s = Math.max(Math.floor(o / t.cellW + .5), 1), c = o / s;
		for (let i = 1; (i + .25) * t.cellH <= e.litDay && i * t.cellH < e.top; i++) for (let o = 0; o < s; o++) {
			let s = o + e.index * 31;
			m(s, i, e.seed) <= t.share && n.push({
				wall: r,
				along: a + (o + .5) * c,
				h: i * t.cellH,
				bayW: c,
				cellX: s,
				row: i
			});
		}
	}), n;
}
var g = {
	depth: .26,
	height: .26,
	gap: .01
}, _ = 1.2;
function v(e, t, n) {
	let r = Math.imul(e | 0, 374761393) ^ Math.imul(t | 0, 668265263) ^ Math.imul(n | 0, 2147483647);
	return r = Math.imul(r ^ r >>> 13, 1274126177), ((r ^ r >>> 16) >>> 0) / 4294967296;
}
function y(e, t) {
	let n = e[t.wall], r = Math.floor(n.seed * 1e5), i = (e) => v(t.cellX * 7 + e, t.row * 13 + e * 3, r), a = Math.min(t.bayW * .4, 1.1), o = g.depth, s = g.height, c = {
		wall: t.wall,
		along: t.along,
		out: o / 2 + g.gap,
		z: n.ground + t.h + s / 2 - .04,
		sx: a,
		sy: o / 2,
		sz: s / 2,
		tone: i(1)
	}, l = n.ground + t.h + s - .04, u = [], d = 3 + Math.floor(i(2) * 4);
	for (let e = 0; e < d; e++) {
		let n = .38 + .24 * i(10 + e), r = t.along + (-a * .85 + 2 * a * .85 * ((e + .5) / d) + (i(20 + e) - .5) * .15), o = Math.min(.2 + .2 * i(30 + e), _ - n), s = n * (1.1 + .4 * i(40 + e));
		u.push({
			wall: t.wall,
			along: r,
			out: o,
			z: l + s * .55,
			sx: n,
			sy: n,
			sz: s,
			tone: .55 + .45 * i(50 + e),
			role: "bush"
		});
	}
	if (i(3) < .6) {
		let e = 1 + Math.floor(i(4) * 3);
		for (let n = 0; n < e; n++) {
			let e = .36 + .16 * i(60 + n);
			u.push({
				wall: t.wall,
				along: t.along + (i(70 + n) - .5) * 1.6 * a,
				out: o + .04,
				z: l - .02 - .9 * e,
				sx: .2,
				sy: .15,
				sz: e,
				tone: .35 + .3 * i(80 + n),
				role: "trail"
			});
		}
	}
	if (i(5) < .2) {
		let e = Math.min(2.2, n.ground + n.top - .3 - l);
		if (e > .6) {
			let n = Math.min(.5 + .5 * i(90), e / 2);
			u.push({
				wall: t.wall,
				along: t.along + (i(91) < .5 ? -1 : 1) * a * .9,
				out: .08,
				z: l + n,
				sx: .12,
				sy: .07,
				sz: n,
				tone: .35 + .3 * i(92),
				role: "climber"
			});
		}
	}
	return {
		planter: c,
		leaves: u
	};
}
function b(e, t, n, r, i, a) {
	let [o, s] = n, c = r[0] - o, l = r[1] - s, u = c * c + l * l, d = [];
	for (let n of t) {
		let t = e[n.wall], r = Math.hypot(t.x1 - t.x0, t.y1 - t.y0) || 1, a = t.x0 + (t.x1 - t.x0) * (n.along / r) - o, f = t.y0 + (t.y1 - t.y0) * (n.along / r) - s, p = u > 0 ? Math.min(1, Math.max(0, (a * c + f * l) / u)) : 0, m = Math.hypot(a - p * c, f - p * l);
		m <= i && d.push({
			s: n,
			d: m
		});
	}
	d.sort((e, t) => e.d - t.d);
	let f = [], p = [];
	for (let { s: t } of d) {
		let n = y(e, t);
		if (f.length + p.length + 1 + n.leaves.length > a) break;
		f.push(n.planter), p.push(...n.leaves);
	}
	return {
		planters: f,
		leaves: p
	};
}
function x(e, t) {
	let n = e[t.wall], r = n.x1 - n.x0, i = n.y1 - n.y0, a = Math.hypot(r, i) || 1, o = r / a, s = i / a, c = s, l = -o;
	return [
		n.x0 + o * t.along + c * t.out,
		n.y0 + s * t.along + l * t.out,
		t.z,
		Math.atan2(i, r)
	];
}
var S = [
	"box",
	"grass",
	"creeper",
	"flowering"
], C = [
	"round",
	"columnar",
	"spreading"
], w = "#9ccf5a", T = "#f2b8cf";
function E(e) {
	let t = e >>> 0;
	return () => {
		t = t + 1831565813 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function D(e, t, n) {
	let r = Math.imul(e | 0, 374761393) ^ Math.imul(t | 0, 668265263) ^ Math.imul(n | 0, 1440662683);
	return r = Math.imul(r ^ r >>> 13, 1274126177), ((r ^ r >>> 16) >>> 0) / 4294967296;
}
function O(e, t = "bush") {
	if (t !== "bush") return "creeper";
	let n = (e % 1 + 1) % 1;
	return n < .45 ? "box" : n < .75 ? "flowering" : "grass";
}
function k(e) {
	let t = (e % 1 + 1) % 1;
	return t < .45 ? "round" : t < .75 ? "spreading" : "columnar";
}
function A(e, t, n) {
	return {
		turn: D(e, t, n + 1) * Math.PI * 2,
		scale: .75 + .5 * D(e, t, n + 2),
		tint: D(e, t, n + 3)
	};
}
function j(e, t, n, r) {
	let i = new M();
	for (let a of e) {
		let e = t(a.c);
		for (let t of [0, Math.PI / 2]) {
			let o = a.yaw + t, s = Math.cos(o), c = Math.sin(o), l = Math.cos(a.tilt), u = Math.sin(a.tilt), d = u * c, f = -u * s, p = l, m = [
				c * l,
				-s * l,
				-u
			], h = (e, t) => [
				a.c[0] + s * e * a.w / 2 + d * t * a.h / 2,
				a.c[1] + c * e * a.w / 2 + f * t * a.h / 2,
				a.c[2] + p * t * a.h / 2
			], g = [
				h(-1, -1),
				h(1, -1),
				h(1, 1),
				h(-1, 1)
			], _ = [
				[0, 0],
				[1, 0],
				[1, 1],
				[0, 1]
			], v = i.count;
			g.forEach((t, o) => {
				let s = [
					t[0] - e[0],
					t[1] - e[1],
					t[2] - e[2] + .15
				], c = Math.hypot(s[0], s[1], s[2]) || 1, l = [
					s[0] / c * .8 + m[0] * .2,
					s[1] / c * .8 + m[1] * .2,
					s[2] / c * .8 + m[2] * .2 + .1
				], u = Math.hypot(l[0], l[1], l[2]) || 1;
				i.push(t, [
					l[0] / u,
					l[1] / u,
					l[2] / u
				], _[o], n(t[2]), r(t[2]), 1, a.flower);
			}), i.idx.push(v, v + 1, v + 2, v, v + 2, v + 3);
		}
	}
	return i;
}
var M = class {
	pos = [];
	nrm = [];
	uv = [];
	ao = [];
	bend = [];
	part = [];
	flower = [];
	idx = [];
	get count() {
		return this.pos.length / 3;
	}
	push(e, t, n, r, i, a, o) {
		this.pos.push(...e), this.nrm.push(...t), this.uv.push(...n), this.ao.push(r), this.bend.push(i), this.part.push(a), this.flower.push(o);
	}
	add(e) {
		let t = this.count;
		for (let t of [
			"pos",
			"nrm",
			"uv",
			"ao",
			"bend",
			"part",
			"flower"
		]) this[t].push(...e[t]);
		return this.idx.push(...e.idx.map((e) => e + t)), this;
	}
	build() {
		let e = new a();
		return e.setAttribute("position", new i(this.pos, 3)), e.setAttribute("normal", new i(this.nrm, 3)), e.setAttribute("uv", new i(this.uv, 2)), e.setAttribute("aAo", new i(this.ao, 1)), e.setAttribute("aBend", new i(this.bend, 1)), e.setAttribute("aPart", new i(this.part, 1)), e.setAttribute("aFlower", new i(this.flower, 1)), e.setIndex(this.idx), e.computeBoundingSphere(), e;
	}
}, N = (e) => Math.max(0, Math.min(1, e)), P = (e, t, n, r) => {
	for (;;) {
		let i = e() * 2 - 1, a = e() * 2 - 1, o = e() * 2 - 1;
		if (i * i + a * a + o * o <= 1) return [
			i * t,
			a * n,
			o * r
		];
	}
};
function F(e, t = "near") {
	return I(L(e, t));
}
function I(e) {
	e.computeBoundingBox();
	let t = e.boundingBox, n = (e, t) => Math.min(1, 1 / Math.max(Math.abs(e), Math.abs(t), 1e-6));
	return e.scale(n(t.min.x, t.max.x), n(t.min.y, t.max.y), n(t.min.z, t.max.z)), e.computeBoundingBox(), e.computeBoundingSphere(), e;
}
function L(e, t) {
	let n = E(S.indexOf(e) * 7919 + 17), r = t === "far", i = [], a = (e) => N((e + 1) / 2);
	if (e === "box" || e === "flowering") {
		let t = r ? 5 : 14;
		for (let a = 0; a < t; a++) i.push({
			c: P(n, .55, .55, .5),
			yaw: n() * Math.PI,
			tilt: (n() - .5) * .9,
			w: r ? 1.1 : .85,
			h: r ? 1.1 : .85,
			flower: +(e === "flowering" && n() < .35)
		});
		return j(i, () => [
			0,
			0,
			-.2
		], (e) => .5 + .5 * a(e), (e) => a(e) ** 2).build();
	}
	if (e === "grass") {
		let e = r ? 4 : 11;
		for (let t = 0; t < e; t++) {
			let e = 1.3 + .6 * n();
			i.push({
				c: [
					(n() - .5) * .9,
					(n() - .5) * .6,
					-1 + e / 2
				],
				yaw: n() * Math.PI,
				tilt: (n() - .5) * .5,
				w: .32 + .15 * n(),
				h: e,
				flower: 0
			});
		}
		return j(i, (e) => [
			e[0] * .5,
			e[1] * .5,
			-1
		], (e) => .45 + .55 * a(e), (e) => a(e) ** 2 * 1.6).build();
	}
	let o = r ? 5 : 13;
	for (let e = 0; e < o; e++) {
		let t = .9 - 1.8 * (e / Math.max(1, o - 1)) + (n() - .5) * .2, s = .55 + .45 * a(t);
		i.push({
			c: [
				(n() - .5) * .6,
				(n() - .5) * .5,
				t
			],
			yaw: n() * Math.PI,
			tilt: (n() - .5) * .6,
			w: s * (r ? 1.3 : 1),
			h: r ? .75 : .5,
			flower: 0
		});
	}
	return j(i, (e) => [
		0,
		0,
		e[2] + .4
	], (e) => .55 + .45 * a(e), (e) => (1 - a(e)) ** 2 * 1.4).build();
}
function R(e, t = "near") {
	let n = E(C.indexOf(e) * 104729 + 31), r = t === "far", i = e === "columnar" ? .3 : .42, a = new o(.03, .045, i, 5, 1, !0).rotateX(Math.PI / 2).translate(0, 0, i / 2).toNonIndexed(), s = new M(), c = a.getAttribute("position"), l = a.getAttribute("normal");
	for (let e = 0; e < c.count; e++) s.push([
		c.getX(e),
		c.getY(e),
		c.getZ(e)
	], [
		l.getX(e),
		l.getY(e),
		l.getZ(e)
	], [.5, .5], .6 + .4 * c.getZ(e) / i, (c.getZ(e) / 1) ** 2, 0, 0), s.idx.push(e);
	a.dispose();
	let u = e === "columnar" ? {
		sx: .18,
		sz: .36,
		cz: .62,
		w: .22
	} : e === "spreading" ? {
		sx: .36,
		sz: .2,
		cz: .7,
		w: .26
	} : {
		sx: .27,
		sz: .27,
		cz: .66,
		w: .25
	}, d = [], f = r ? 6 : 18;
	for (let e = 0; e < f; e++) d.push({
		c: (([e, t, n]) => [
			e,
			t,
			n + u.cz
		])(P(n, u.sx, u.sx, u.sz)),
		yaw: n() * Math.PI,
		tilt: (n() - .5) * .8,
		w: u.w * (r ? 1.4 : 1),
		h: u.w * (r ? 1.4 : 1),
		flower: 0
	});
	let p = u.cz - u.sz, m = u.cz + u.sz;
	return s.add(j(d, () => [
		0,
		0,
		u.cz - .05
	], (e) => .5 + .5 * N((e - p) / (m - p)), (e) => e * e)), s.build();
}
var z = (t) => t ? 0 : e(), B = "\nvec3 foliageSway(vec3 p, float bend, float ph, float t, float wind) {\n  float s = wind * bend;\n  vec3 q = p;\n  q.x += s * 0.03 * sin(t * 1.1 + ph);\n  q.y += s * 0.02 * cos(t * 0.9 + ph * 1.3);\n  q.x += s * 0.007 * sin(t * 4.3 + p.z * 23.0 + ph);\n  q.y += s * 0.007 * cos(t * 3.9 + p.x * 29.0 + ph);\n  return q;\n}", V = null;
function H() {
	return V || (typeof document < "u" ? V = s() : (V = new n(new Uint8Array([
		255,
		255,
		255,
		255
	]), 1, 1), V.needsUpdate = !0), V.name = "ez-tree-leaf"), V;
}
var U = (e = 1, n = .35) => ({
	uTime: { value: 0 },
	uWind: { value: e },
	uLift: { value: n },
	uBlossom: { value: new t(T) },
	uFresh: { value: new t(w) }
});
function W(e) {
	let t = new r({
		color: "#ffffff",
		map: H(),
		alphaTest: .5,
		side: 2
	});
	return t.onBeforeCompile = (t) => {
		Object.assign(t.uniforms, e), t.vertexShader = `uniform float uTime;\nuniform float uWind;\nattribute float aAo;\nattribute float aBend;\nattribute float aFlower;\nvarying float vAo;\nvarying float vFlower;\n${B}\n` + t.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n      vec2 ip = vec2(0.0);\n      #ifdef USE_INSTANCING\n        ip = instanceMatrix[3].xy;\n      #endif\n      transformed = foliageSway(transformed, aBend, dot(ip, vec2(0.13, 0.09)), uTime, uWind);\n      vAo = aAo; vFlower = aFlower;"), t.fragmentShader = "uniform float uLift;\nuniform vec3 uBlossom;\nuniform vec3 uFresh;\nvarying float vAo;\nvarying float vFlower;\n" + t.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n      diffuseColor.rgb = mix(diffuseColor.rgb, uFresh, 0.25 * uLift);\n      diffuseColor.rgb = mix(diffuseColor.rgb, uBlossom, vFlower);\n      diffuseColor.rgb *= vAo + (1.0 - vAo) * 0.5 * uLift;").replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n      reflectedLight.indirectDiffuse += diffuseColor.rgb * 0.35 * uLift * vAo;");
	}, t.customProgramCacheKey = () => "foliage-cards-r1", t;
}
var G = [
	"#77797b",
	"#8c8e8f",
	"#5f6264"
];
function K() {
	let e = new r({ color: "#ffffff" });
	return e.onBeforeCompile = (e) => {
		e.vertexShader = "varying float vZ;\n" + e.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vZ = position.z;"), e.fragmentShader = "varying float vZ;\n" + e.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n      // the unit box's z from -1 (foot) to 1 (rim): the foot and the soil line darker\n      diffuseColor.rgb *= mix(0.62, 1.0, smoothstep(-1.0, 0.2, vZ)) * mix(1.0, 0.7, step(0.98, vZ));");
	}, e.customProgramCacheKey = () => "foliage-planter-ao-r1", e;
}
var q = `
attribute float aPart; attribute float aAo; attribute float aBend;
uniform float uTime; uniform float uWind;
varying vec3 vN; varying vec3 vC; varying float vPart; varying float vAo; varying vec2 vUv;
${B}
void main() {
  vN = normalize(mat3(instanceMatrix) * normal);
  vC = instanceColor; vPart = aPart; vAo = aAo; vUv = uv;
  vec3 p = foliageSway(position, aBend, dot(instanceMatrix[3].xy, vec2(0.13, 0.09)), uTime, uWind);
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
}`, J = "\nuniform vec3 uSun; uniform vec3 uSunColor; uniform vec3 uSkyZenith; uniform vec3 uSkyHorizon; uniform vec3 uNightFloor;\nuniform sampler2D uLeaf; uniform float uAlphaTest;\nvarying vec3 vN; varying vec3 vC; varying float vPart; varying float vAo; varying vec2 vUv;\nvoid main() {\n  if (vPart > 0.5 && texture2D(uLeaf, vUv).a < uAlphaTest) discard;\n  vec3 n = normalize(vN);\n  vec3 leaf = mix(vC, vec3(0.61, 0.81, 0.35), 0.15) * (vAo + (1.0 - vAo) * 0.5); // A lighter inner crown\n  vec3 base = mix(vec3(0.30, 0.25, 0.20) * vAo, leaf, vPart);\n  vec3 amb = mix(uSkyHorizon, uSkyZenith, 0.5 + 0.5 * n.z) * 0.8 + uNightFloor;\n  float lit = vPart > 0.5 ? 0.35 + 0.65 * max(dot(n, uSun), 0.0) : max(dot(n, uSun), 0.0);\n  gl_FragColor = vec4(base * (uSunColor * lit * 0.65 + amb), 1.0);\n}";
function Y() {
	return F("box", "far").translate(0, 0, 1).scale(.5, .5, .5);
}
function X() {
	return I(j([{
		c: [
			0,
			0,
			.45
		],
		yaw: .3,
		tilt: .5,
		w: .9,
		h: .9,
		flower: 0
	}, {
		c: [
			.05,
			-.05,
			.2
		],
		yaw: 1.9,
		tilt: 1.3,
		w: 1,
		h: 1,
		flower: 0
	}], () => [
		0,
		0,
		-.3
	], (e) => .55 + .45 * N(e), (e) => N(e) ** 2).build().translate(0, 0, -.5).scale(2, 2, 2)).translate(0, 0, 1).scale(.5, .5, .5);
}
export { h as C, x as S, O as _, S as a, c as b, W as c, K as d, Y as f, F as g, D as h, q as i, U as l, k as m, J as n, z as o, R as p, C as r, H as s, G as t, A as u, X as v, b as w, l as x, u as y };
