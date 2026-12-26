import { t as e } from "./roads-CyBpTQ7C.js";
import { o as t, u as n } from "./street-surface-_iAoRsM2.js";
import { i as r, n as i, r as a, t as o } from "./renewal-d6gamoMz.js";
import { a as s } from "./walls-RuxT2s4J.js";
import { n as c, r as l, t as u } from "./tiles-CBZffu1U.js";
import { D as d, Dn as f, Mt as p, On as m, Vt as h, b as g, nr as _, x as v, y, zt as b } from "./three.module-DNVJTf8V.js";
import { i as x, r as S, t as C } from "./layer-camera-C9k3Ox_L.js";
import { n as w, r as T } from "./renderers-BXDaajMb.js";
import { o as E } from "./aerial-ex2N2WLI.js";
function D(e, t) {
	return e.setStyle(t, p);
}
var O = "\nattribute vec4 aMat;\nvarying vec4 vMat;\nvarying vec3 vPos;\nvarying vec3 vN;\nvoid main() {\n  vMat = aMat; vPos = position; vN = normal;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}", k = "\nuniform vec3 uEye;\nuniform vec3 uSun;\nuniform vec3 uSunCol;\nuniform vec3 uSky;\nuniform float uNight;\nuniform float uRange;\nuniform float uFade;\nuniform float uTall;\nuniform vec3 uGrass;\nuniform vec3 uStone;\nuniform vec3 uBlade;\nuniform vec3 uBed;\nuniform vec3 uGravel;\nvarying vec4 vMat;\nvarying vec3 vPos;\nvarying vec3 vN;\nfloat h21(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }\nfloat vnoise(vec2 p) {\n  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);\n}\nfloat octave(vec2 p, float f, float px) { return (vnoise(p * f) - 0.5) * (1.0 - smoothstep(0.15, 0.4, px * f)); }\nvec3 shade(vec3 c, vec3 n, float ao) {\n  vec3 L = normalize(uSun);\n  float day = 1.0 - uNight;\n  float ndl = max(dot(n, L), 0.0) * step(0.0, uSun.z);\n  vec3 amb = mix(vec3(0.16, 0.17, 0.2), mix(vec3(0.78), uSky, 0.25), day) * ao;\n  return c * (amb + uSunCol * ndl * 0.7);\n}\nvoid main() {\n  float kind = vMat.x, u = vMat.y, w = vMat.z, seed = vMat.w;\n  vec2 p = vec2(u, w) + seed * 517.0;\n  float px = max(fwidth(u), fwidth(w));\n  vec3 n = normalize(vN);\n  vec3 c; float a = 1.0, ao = 1.0;\n  if (kind < 0.5) {\n    // Grass: tufts, a few dry patches of November.\n    float g = octave(p, 14.0, px) * 0.8 + octave(p, 3.0, px) * 0.6 + octave(p, 0.5, px) * 0.5;\n    c = uGrass * (1.0 + 0.35 * g);\n    c = mix(c, vec3(0.55, 0.5, 0.33), 0.35 * smoothstep(0.6, 0.8, vnoise(p * 0.3 + 7.0)));\n  } else if (kind < 1.5) {\n    // Stone: blocks of 1.2 x 0.3 m with antialiased joints.\n    vec2 q = vec2(u / 1.2 + floor(w / 0.3) * 0.5, w / 0.3);\n    vec2 f = abs(fract(q) - 0.5);\n    float j = 1.0 - smoothstep(0.47, 0.5, max(f.x * (1.2 / 0.3) / (1.2 / 0.3), f.y));\n    float tone = (h21(floor(q) + seed) - 0.5) * 0.12;\n    c = uStone * (1.0 + tone + 0.2 * octave(p, 20.0, px)) * mix(0.7, 1.0, j * (1.0 - smoothstep(0.02, 0.1, px)) + smoothstep(0.02, 0.1, px));\n  } else if (kind < 2.5) {\n    // Blades: thin, of uneven height, cut with an antialiased edge; darker at the foot.\n    float cols = u * 22.0;\n    float id = floor(cols);\n    float top = mix(0.45, 1.0, h21(vec2(id, seed))) * uTall;\n    float lean = (h21(vec2(id, 3.0)) - 0.5) * 0.6 * (w / max(uTall, 0.01));\n    float x = abs(fract(cols + lean) - 0.5);\n    float wid = 0.38 * (1.0 - w / max(top, 0.01));\n    float pxx = fwidth(cols);\n    a = clamp((wid - x) / max(pxx, 1e-3) + 0.5, 0.0, 1.0) * step(w, top);\n    // Far away the blades blend into a band (their mean coverage).\n    a = mix(a, 0.45 * step(w, uTall * 0.7), smoothstep(0.3, 0.8, pxx));\n    if (a < 0.02) discard;\n    c = uBlade * mix(0.55, 1.1, w / max(uTall, 0.01)) * (0.9 + 0.2 * h21(vec2(id, 9.0)));\n    n = normalize(vec3(n.xy * 0.4, 1.0));\n  } else {\n    // The garden's bed: gravel with clumps of plants.\n    float clump = smoothstep(0.45, 0.6, vnoise(p * 1.6));\n    vec3 grav = uGravel * (1.0 + 0.3 * octave(p, 30.0, px));\n    vec3 pl = uBed * (1.0 + 0.4 * octave(p, 9.0, px));\n    c = mix(grav, pl, clump);\n    ao = 1.0 - 0.25 * clump * octave(p, 9.0, px);\n  }\n  vec3 col = shade(c, n, ao);\n  float d = length(vPos.xy - uEye.xy);\n  float f = uFade * (1.0 - smoothstep(uRange * 0.7, uRange, d)) * a;\n  gl_FragColor = vec4(col * f, f);\n}", A = [
	[
		"positions",
		"position",
		3
	],
	[
		"normals",
		"normal",
		3
	],
	[
		"mat",
		"aMat",
		4
	]
], j = class {
	id = "three:renewal";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new f();
	camera = new v();
	origin = new b();
	banksLook = { ...i };
	gardensLook = { ...o };
	common = {
		uEye: { value: new _(0, 0, 1e4) },
		uSun: { value: new _(.3, -.5, .8).normalize() },
		uSunCol: { value: new d(1, .96, .9) },
		uSky: { value: D(new d(), "#c9d6e3") },
		uNight: { value: 0 }
	};
	blend = {
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		side: 2
	};
	bankUniforms = {
		...this.common,
		uRange: { value: 380 },
		uFade: { value: 1 },
		uTall: { value: 1.3 },
		uGrass: { value: new d() },
		uStone: { value: new d() },
		uBlade: { value: new d() },
		uBed: { value: new d() },
		uGravel: { value: new d() }
	};
	gardenUniforms = {
		...this.common,
		uRange: { value: 320 },
		uFade: { value: 0 },
		uTall: { value: .55 },
		uGrass: { value: new d() },
		uStone: { value: new d() },
		uBlade: { value: new d() },
		uBed: { value: new d() },
		uGravel: { value: new d() }
	};
	bankMaterial = new m({
		vertexShader: O,
		fragmentShader: k,
		uniforms: this.bankUniforms,
		...this.blend
	});
	gardenMaterial = new m({
		vertexShader: O,
		fragmentShader: k,
		uniforms: this.gardenUniforms,
		...this.blend
	});
	banks;
	gardens;
	built = null;
	source;
	constructor(e, t, n) {
		this.source = e, this.setLook(t, n);
	}
	setLook(e, t) {
		let n = (e, t) => JSON.stringify([
			e.enabled,
			e.range,
			e.classes,
			e.steps,
			e.tread,
			e.rise,
			e.slope,
			e.reeds,
			e.reedShare,
			t.enabled,
			t.range,
			t.classes,
			t.width,
			t.height,
			t.plants,
			t.period,
			t.length,
			t.share
		]), r = n(e, t) !== n(this.banksLook, this.gardensLook);
		this.banksLook = e, this.gardensLook = t;
		let i = this.bankUniforms, a = this.gardenUniforms;
		i.uRange.value = e.range, i.uTall.value = Math.max(.01, e.reeds), D(i.uGrass.value, e.grass), D(i.uStone.value, e.stone), D(i.uBlade.value, e.reed), a.uRange.value = t.range, a.uTall.value = Math.max(.01, t.plants), D(a.uStone.value, t.gravel), D(a.uBlade.value, t.plant), D(a.uBed.value, t.bed), D(a.uGravel.value, t.gravel), D(a.uGrass.value, t.plant), r && (this.built = null), this.map?.triggerRepaint();
	}
	setSun(e, t, n) {
		this.common.uSun.value.set(e[0], e[1], e[2]).normalize();
		let r = Math.asin(Math.max(-1, Math.min(1, e[2]))) * 180 / Math.PI, i = Math.max(0, Math.min(1, (r + 1) / 6)), a = Math.max(0, Math.min(1, (r - 2) / 30));
		D(this.common.uSunCol.value, "#ff9d55").lerp(D(new d(), "#fff2dc"), a).multiplyScalar(1.5 * i), this.common.uNight.value = Math.max(0, Math.min(1, t)), n && D(this.common.uSky.value, n), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = w(e, t), e.on("idle", this.onIdle);
	}
	onRemove() {
		this.map?.off("idle", this.onIdle);
		for (let e of [this.banks, this.gardens]) e?.geometry.dispose();
		this.bankMaterial.dispose(), this.gardenMaterial.dispose(), T(this.renderer), this.renderer = void 0;
	}
	minZoom() {
		return Math.min(this.banksLook.enabled ? 15 : 99, this.gardensLook.enabled ? this.gardensLook.fromZoom - .5 : 99);
	}
	onIdle = () => {
		this.map && this.map.getZoom() >= this.minZoom() && (this.built = null, this.build(), this.map.triggerRepaint());
	};
	needsBuild(e) {
		if (!this.built) return !0;
		let t = e.getCenter(), n = (t.lat - this.built.lat) * 111320, r = (t.lng - this.built.lng) * 111320 * Math.cos(t.lat * Math.PI / 180);
		return Math.hypot(r, n) > Math.min(this.banksLook.range, this.gardensLook.range) / 3;
	}
	build() {
		let i = this.map;
		if (!i || !i.getSource(this.source)) return;
		let o = i.getCenter(), d = `${o.lng.toFixed(5)},${o.lat.toFixed(5)}`;
		if (this.built?.key === d) return;
		let f = !!i.getTerrain(), p = S(o, this.origin), m = (e) => f ? e.map((e) => i.queryTerrainElevation(e) ?? 0) : void 0, h = {
			positions: /* @__PURE__ */ new Float32Array(),
			normals: /* @__PURE__ */ new Float32Array(),
			mat: /* @__PURE__ */ new Float32Array(),
			count: 0
		}, g = h, _ = h;
		if (this.banksLook.enabled) {
			let e = this.banksLook.range, t = [], r = (e, t, n) => {
				let r = 2 ** n, i = t * Math.PI / 180;
				return [Math.floor((e + 180) / 360 * r), Math.floor((1 - Math.log(Math.tan(i) + 1 / Math.cos(i)) / Math.PI) / 2 * r)];
			};
			for (let a of u(i, this.source, "water")) {
				if (!this.banksLook.classes.includes(String(a.properties?.class ?? ""))) continue;
				let i = a;
				for (let o of l(a.geometry)) o.forEach((a, o) => {
					let c = a.slice(0, a.length > 1 && a[0][0] === a[a.length - 1][0] && a[0][1] === a[a.length - 1][1] ? -1 : void 0), l = n([...c, c[0]], 6 / 111320).slice(0, -1);
					if (l.length < 3) return;
					let u = l.map(([e, t]) => p(e, t)), d = l.map((t, n) => {
						let a = l[(n + 1) % l.length], o = u[n], s = u[(n + 1) % u.length], c = (o[0] + s[0]) / 2, d = (o[1] + s[1]) / 2;
						if (c * c + d * d > e * e) return !1;
						if (i._z === void 0) return !0;
						let [f, p] = r((t[0] + a[0]) / 2, (t[1] + a[1]) / 2, i._z);
						return f === i._x && p === i._y;
					});
					d.some(Boolean) && t.push({
						coords: u,
						z: m(l),
						hole: o > 0,
						keep: d,
						seed: s(`${i._z}/${i._x}/${i._y}/${o}/${l.length}`)
					});
				});
			}
			g = a(t, this.banksLook);
		}
		if (this.gardensLook.enabled) {
			let a = this.gardensLook.range, o = a * a, l = [], d = /* @__PURE__ */ new Set();
			for (let t of u(i, this.source, "transportation")) {
				let r = String(t.properties?.class ?? ""), i = e[r];
				if (i && this.gardensLook.classes.includes(r) && t.properties?.brunnel !== "tunnel" && t.properties?.brunnel !== "bridge") {
					for (let e of c(t.geometry)) {
						let t = e[0];
						if (!t) continue;
						let r = `${t[0].toFixed(6)},${t[1].toFixed(6)},${e.length}`;
						if (d.has(r)) continue;
						d.add(r);
						let a = e.map(([e, t]) => ({
							ll: [e, t],
							xy: p(e, t)
						})), c = a.map(({ xy: e }) => e[0] * e[0] + e[1] * e[1] < o), u = c.indexOf(!0), f = c.lastIndexOf(!0);
						if (u < 0) continue;
						let h = a.slice(Math.max(0, u - 1), Math.min(a.length, f + 2)), g = n(h.map((e) => e.ll), 6 / 111320);
						l.push({
							coords: g.map(([e, t]) => p(e, t)),
							z: m(g),
							width: i,
							seed: s(r)
						});
					}
					if (l.length > 600) break;
				}
			}
			_ = r(l, this.gardensLook, t);
		}
		this.banks = this.mesh(this.banks, g, this.bankMaterial, 0), this.gardens = this.mesh(this.gardens, _, this.gardenMaterial, 1), this.built = {
			lng: o.lng,
			lat: o.lat,
			key: d
		};
	}
	mesh(e, t, n, r) {
		let i = new g();
		for (let [e, n, r] of A) i.setAttribute(n, new y(t[e], r));
		if (e) return e.geometry.dispose(), e.geometry = i, e;
		let a = new h(i, n);
		return a.frustumCulled = !1, a.renderOrder = r, this.scene.add(a), a;
	}
	render(e, t) {
		let n = this.map;
		if (!this.renderer || !n || t.defaultProjectionData.projectionTransition > .01) return;
		let r = n.getZoom();
		if (r < this.minZoom() || (this.needsBuild(n) && this.build(), !this.banks && !this.gardens)) return;
		let i = this.gardensLook.fromZoom, a = Math.max(0, Math.min(1, (r - (i - .5)) / .5));
		this.gardenUniforms.uFade.value = a * a * (3 - 2 * a), this.bankUniforms.uFade.value = Math.max(0, Math.min(1, r - 15)), x(this.camera, t, this.origin), E(this.bankUniforms, this.camera), E(this.gardenUniforms, this.camera), C(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { j as RenewalLayer };
