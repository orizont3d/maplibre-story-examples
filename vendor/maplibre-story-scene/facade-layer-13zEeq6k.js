import { a as e, d as t, u as n } from "./building-look-DAJu8qf3.js";
import { n as r } from "./anim-clock-CcNz7O9S.js";
import { c as i, l as a, n as o } from "./disc-clip-CGte5u5q.js";
import { n as s } from "./walls-RuxT2s4J.js";
import { n as c, s as l } from "./perf-nhry_G8k.js";
import { r as u, t as d } from "./tiles-CBZffu1U.js";
import { D as f, Dn as p, On as m, Vt as h, b as g, nr as _, x as v, y, zt as b } from "./three.module-DNVJTf8V.js";
import { i as x, r as S, t as C } from "./layer-camera-C9k3Ox_L.js";
import { n as w, r as T } from "./renderers-BXDaajMb.js";
import { t as E } from "./pattern-glsl-DuSPDEXV.js";
import { a as D, i as O, n as k, o as A, r as j, t as M } from "./aerial-ex2N2WLI.js";
import { t as N } from "./rebuild-CRkRoPKG.js";
var P = /* @__PURE__ */ new Set([
	"house",
	"detached",
	"semidetached_house",
	"terrace",
	"bungalow",
	"farm",
	"villa"
]), F = /* @__PURE__ */ new Set([
	"retail",
	"commercial",
	"supermarket",
	"kiosk",
	"shop"
]), I = /* @__PURE__ */ new Set([
	"apartments",
	"residential",
	"dormitory",
	"hotel",
	"office",
	"public",
	"school",
	"university",
	"hospital",
	"government"
]);
function L(e, t) {
	let n = typeof e.kind == "string" ? e.kind : "", r = typeof e.levels == "number" ? e.levels : null;
	return t >= 45 || r !== null && r >= 14 ? 8 : F.has(n) && t <= 12 ? 11 : P.has(n) && t <= 15 || (e.historic || typeof e.year == "number" && e.year < 1920) && t <= 25 ? 9 : I.has(n) || t >= 10 ? 10 : 0;
}
var R = "\nattribute vec2 aNormal;\nattribute vec3 aColor;\nattribute float aKind;\nattribute float aStorey;\nvarying float vStorey;\nvarying vec2 vUv;\nvarying vec2 vNormal;\nvarying vec3 vColor;\nvarying float vKind;\nvarying vec3 vWorld;\nvoid main() {\n  vUv = uv; vNormal = aNormal; vColor = aColor; vKind = aKind; vStorey = aStorey; vWorld = position;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}", z = `
uniform vec3 uSun;
uniform float uScale;
uniform float uGlint;
uniform vec3 uSkyHorizon;
uniform vec3 uSkyZenith;
uniform float uContact;
uniform float uStrength;
varying vec2 vUv;
varying vec2 vNormal;
varying vec3 vColor;
varying float vKind;
varying float vStorey;
varying vec3 vWorld;
${k}

${E}
${M}

void main() {
  vec2 uv = vUv;
  // The storey from the building's real levels (building:levels), else the usual 3.2 m.
  float st = vStorey > 2.2 ? vStorey : 3.2;
  vec3 c = vColor;
  int k = int(vKind + 0.5);
  float s = uScale;
  if (k == 1) {            // brick: courses of 7.5 cm, stretchers of 22.5 cm, every other course offset by half
    float course = 0.075 * s, len = 0.225 * s;
    float row = floor(uv.y / course);
    float u = uv.x + mod(row, 2.0) * len * 0.5;
    float mortar = max(joints(uv.y, course, 0.012 * s), joints(u, len, 0.012 * s));
    float tone = (hash(vec2(floor(u / len), row)) - 0.5) * 0.18 * cells(course, uv);
    c = mix(c * (1.0 + tone), c * 1.35 + 0.08, mortar);
  } else if (k == 2) {     // concrete: panels 3 m by a storey, dark joints, a slight tone per panel
    float joint = max(joints(uv.x, 3.0, 0.05), joints(uv.y, st, 0.05));
    float tone = (hash(floor(uv / vec2(3.0, st))) - 0.5) * 0.08 * cells(3.0, uv);
    c = mix(c * (1.0 + tone), c * 0.6, joint);
  } else if (k == 3) {     // glass: a curtain wall, storeys of 3.2 m with a spandrel, mullions every 1.5 m, the sky in it
    float f = fract(uv.y / st);
    float frame = max(joints(uv.x, 1.5, 0.08), joints(uv.y, st, 0.08));
    // The glass shows the sky of the moment (the computed sky, horizon below and zenith above). Each pane bows a
    // little (after the pillowed panes of slop-newyork, MIT): its own tilt and a curve across it shift the sky it
    // shows, so a curtain wall is not one flat mirror; gone once the panes are under a few pixels.
    vec2 pane = vec2(floor(uv.x / 1.5), floor(uv.y / st));
    vec2 q = vec2(fract(uv.x / 1.5), f) - 0.5;
    float bow = ((hash(pane) - 0.5) * 0.3 + dot(q, q) * 0.4) * cells(1.5, uv);
    vec3 sky = mix(uSkyHorizon, uSkyZenith, clamp(f + bow, 0.0, 1.0));
    vec3 glass = mix(c * 0.55, sky, 0.55) * (0.8 + 0.35 * f);
    float spandrel = step(f, 0.22) * cells(st, uv);
    c = mix(mix(glass, c * 0.9, spandrel), c * 0.45, frame);
  } else if (k == 4) {     // stone: blocks of 60 by 30 cm, offset, thin joints, a tone per block
    float course = 0.3 * s, len = 0.6 * s;
    float row = floor(uv.y / course);
    float u = uv.x + mod(row, 2.0) * len * 0.5;
    float joint = max(joints(uv.y, course, 0.01 * s), joints(u, len, 0.01 * s));
    float tone = (hash(vec2(floor(u / len), row)) - 0.5) * 0.12 * cells(course, uv);
    c = mix(c * (1.0 + tone), c * 0.75, joint);
    // A rusticated base on stone buildings, the ground storey (first 4.2 m) in big blocks, 1.2 m by 0.6 m, with
    // deep, wide joints in shadow.
    if (uv.y < 4.2) {
      float bc = 0.6 * s, bl = 1.2 * s, brow = floor(uv.y / bc);
      float bu = uv.x + mod(brow, 2.0) * bl * 0.5;
      float deep = max(joints(uv.y, bc, 0.05 * s), joints(bu, bl, 0.04 * s));
      float btone = (hash(vec2(floor(bu / bl), brow + 17.0)) - 0.5) * 0.1 * cells(bc, uv);
      c = mix(vColor * (0.92 + btone), vColor * 0.42, deep);
    }
  } else if (k == 5) {     // metal: vertical ribs every 30 cm
    float p = 0.3 * s;
    float rib = 0.5 + 0.5 * cos(6.2832 * uv.x / p);
    c *= mix(0.92, 0.82 + 0.2 * rib, cells(p, uv));
  } else if (k == 6) {     // wood: vertical planks of 15 cm, a tone per plank
    float p = 0.15 * s;
    float joint = joints(uv.x, p, 0.01 * s);
    float tone = (hash(vec2(floor(uv.x / p), 7.0)) - 0.5) * 0.2 * cells(p, uv);
    c = mix(c * (1.0 + tone), c * 0.6, joint);
  } else if (k == 8) {     // F20 tower: a curtain wall in horizontal bands, a glass band and a spandrel per storey
    float f = fract(uv.y / st);
    vec3 sky = mix(uSkyHorizon, uSkyZenith, f);
    vec3 glass = mix(c * 0.5, sky, 0.6) * (0.85 + 0.25 * f);
    float band = smoothstep(0.26, 0.3, f) * cells(st, uv);
    c = mix(c * 0.92, glass, band);
    c = mix(c, c * 0.55, joints(uv.y, st, 0.06));
  } else if (k == 9 || k == 10) { // F20 house (rows of tall windows, cornices) or block (a plain grid of square ones)
    bool house = k == 9;
    float bay = house ? 3.4 : 3.0, w = house ? 1.1 : 1.4, hgt = house ? 1.7 : 1.35, sill = house ? 0.8 : 0.9;
    vec2 g = vec2(uv.x / bay, uv.y / st);
    vec2 f = fract(g);
    float x0 = 0.5 - 0.5 * w / bay, x1 = 0.5 + 0.5 * w / bay, y0 = sill / st, y1 = (sill + hgt) / st;
    float win = step(x0, f.x) * step(f.x, x1) * step(y0, f.y) * step(f.y, y1) * cells(bay, uv);
    vec3 pane = mix(c * 0.3, mix(uSkyHorizon, uSkyZenith, f.y), 0.25);
    c = mix(c, pane, win);
    if (house) c = mix(c, c * 0.78, joints(uv.y, st, 0.14));
    else c = mix(c, c * 0.82, max(joints(uv.x, bay * 2.0, 0.03), joints(uv.y, st, 0.03)) * cells(bay, uv));
  } else if (k == 11) {    // F20 pavilion: the ground storey glazed, mullions every 2 m, a fascia above it
    if (uv.y < 3.8) {
      vec3 shop = mix(c * 0.35, mix(uSkyHorizon, uSkyZenith, uv.y / 3.8), 0.45);
      c = mix(shop, c * 0.5, max(joints(uv.x, 2.0, 0.06), step(3.55, uv.y)) * cells(2.0, uv));
    } else c = mix(c, c * 0.85, step(uv.y, 4.6));
  } else if (k == 7 || k == 0) { // plaster (and the generic look): a cornice line at each storey
    c = mix(c, c * 0.8, joints(uv.y, st, 0.12));
  }
  c = mix(vColor, c, uStrength);
  vec3 sun = normalize(vec3(uSun.xy, max(uSun.z, 0.35)));
  float shade = 0.6 + 0.4 * max(0.0, dot(normalize(vNormal), sun.xy) + 0.25 * sun.z);
  vec3 lit = c * shade;
  // A contact shadow at the foot of every wall, the first ~2.5 m darker, so the building meets the pavement without a
  // hard seam (cheap: one smoothstep on the height above the wall's base).
  lit *= mix(1.0 - uContact, 1.0, smoothstep(0.0, 2.5, vUv.y));
  // Only the walls OSM says are glass catch the sun as a glint, strongest when the sun is low and the facade
  // faces it; every other material stays matte.
  if (k == 3 && uSun.z > 0.0) {
    // The pane's own tilt turns its normal a few degrees, so the glint catches some panes and not their neighbours.
    vec2 nn = normalize(vNormal);
    float tilt = (hash(vec2(floor(uv.x / 1.5), floor(uv.y / st)) + 7.3) - 0.5) * 0.12 * cells(1.5, uv);
    nn = normalize(nn + vec2(-nn.y, nn.x) * tilt);
    float face = max(0.0, dot(nn, normalize(uSun.xy + vec2(1e-5))));
    lit += vec3(1.0, 0.94, 0.82) * pow(face, 18.0) * (1.0 - smoothstep(0.15, 0.7, uSun.z)) * 0.55 * uGlint;
  }
  gl_FragColor = vec4(aerial(lit, vWorld), 1.0);
}`, B = class {
	id = "three:facades";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new p();
	camera = new v();
	mesh;
	origin = new b();
	uniforms = {
		uSun: { value: new _(.3, .3, .9).normalize() },
		uScale: { value: 2 },
		uStrength: { value: .8 },
		uGlint: { value: 1 },
		uSkyHorizon: { value: new f(.62, .74, .84) },
		uSkyZenith: { value: new f(.55, .68, .82) },
		uContact: { value: .35 },
		...j()
	};
	material = new m({
		vertexShader: R,
		fragmentShader: z,
		uniforms: this.uniforms,
		side: 2
	});
	lastKey = "";
	hidden = /* @__PURE__ */ new Set();
	setHidden(e) {
		let t = new Set(e);
		t.size === this.hidden.size && e.every((e) => this.hidden.has(e)) || (this.hidden = t, this.lastKey = "", this.build());
	}
	tiles = 0;
	lastBuild = 0;
	pending = 0;
	rebuild = () => {
		let e = N - (performance.now() - this.lastBuild);
		r() || e <= 0 ? (this.lastBuild = performance.now(), this.build()) : this.pending ||= setTimeout(() => {
			this.pending = 0, this.lastBuild = performance.now(), this.build();
		}, e);
	};
	onTile = (e) => {
		e.tile && (e.sourceId === this.buildings || e.sourceId === this.parts) && this.tiles++;
	};
	buildings;
	parts;
	look;
	constructor(e, t, n) {
		this.buildings = e, this.parts = t, this.look = n, this.apply();
	}
	setLook(e) {
		let t = JSON.stringify(e) === JSON.stringify(this.look);
		this.look = e, this.apply(), t || (this.lastKey = "", this.build()), this.map?.triggerRepaint();
	}
	setAerialSun(e) {
		D(this.uniforms, e), this.map?.triggerRepaint();
	}
	setSky(e, t, n) {
		this.uniforms.uSkyHorizon.value.set(e), this.uniforms.uSkyZenith.value.set(t), n && this.uniforms.uFogColor.value.set(n), this.map?.triggerRepaint();
	}
	setSun(e) {
		this.uniforms.uSun.value.set(e[0], e[1], e[2]).normalize(), this.map?.triggerRepaint();
	}
	apply() {
		this.uniforms.uScale.value = this.look.scale, this.uniforms.uStrength.value = this.look.strength, this.look.aerial && O(this.uniforms, this.look.aerial);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = w(e, t), e.on("idle", this.rebuild), e.on("sourcedata", this.onTile), this.build();
	}
	onRemove() {
		this.pending &&= (clearTimeout(this.pending), 0), this.map?.off("idle", this.rebuild), this.map?.off("sourcedata", this.onTile), this.mesh?.geometry.dispose(), this.material.dispose(), this.renderer && l(this.renderer, !1), T(this.renderer), this.renderer = void 0;
	}
	build() {
		c("facades", () => this.buildNow());
	}
	buildNow() {
		let r = this.map;
		if (!r || !r.getSource(this.buildings) || r.getZoom() < this.look.minZoom) {
			this.mesh && (this.mesh.visible = !1);
			return;
		}
		let c = r.getCenter(), l = `${c.lng.toFixed(3)},${c.lat.toFixed(3)},${Math.floor(r.getZoom())},${this.tiles},${i(a(r))}`;
		if (l === this.lastKey && this.mesh) {
			this.mesh.visible = !0;
			return;
		}
		this.lastKey = l;
		let p = S(c, this.origin), m = r.getBounds(), _ = (m.getEast() - m.getWest()) * .15, v = (m.getNorth() - m.getSouth()) * .15, b = (e, t) => e > m.getWest() - _ && e < m.getEast() + _ && t > m.getSouth() - v && t < m.getNorth() + v, x = this.look.roofs === "parts", C = [...d(r, this.buildings, "buildings").filter((e) => !(x && e.properties?.parts === 1)), ...x && r.getSource(this.parts) ? d(r, this.parts, "parts") : []], w = a(r);
		if (w) for (let e = C.length - 1; e >= 0; e--) o(w, u(C[e].geometry)) || C.splice(e, 1);
		let T = /* @__PURE__ */ new Set(), E = [];
		for (let r of C) {
			let i = r.properties ?? {};
			if (this.hidden.has(String(i.id))) continue;
			let a = n(i.material), o = typeof i.h == "number" ? i.h : null;
			if (!o) continue;
			let s = a || (this.look.types ? L(i, o) : 0);
			if (!s && !this.look.generic) continue;
			let c = u(r.geometry), l = c[0]?.[0]?.[0] ?? null;
			if (!l || !b(l[0], l[1])) continue;
			let d = `${i.id}@${l[0].toFixed(6)},${l[1].toFixed(6)}`;
			if (T.has(d)) continue;
			T.add(d);
			let f = this.look.roofs !== "off" && e(i.roof) && typeof i.roof_h == "number" ? i.roof_h : 0, m = typeof i.base == "number" ? i.base : 0, h = Math.max(m, o - f);
			if (h - m < .5) continue;
			let g = this.look.tagColours && typeof i.colour == "string" ? i.colour : this.look.ramp ? t(this.look.ramp, o) : this.look.mono;
			for (let e of c) {
				let t = e[0].map(([e, t]) => p(e, t));
				E.push({
					ring: t,
					height: h,
					base: m,
					kind: s,
					colour: g,
					d: Math.hypot(t[0][0], t[0][1]),
					storey: typeof i.levels == "number" && i.levels > 0 ? (h - m) / i.levels : 0
				});
			}
		}
		let D = E.sort((e, t) => e.d - t.d).slice(0, 6e3), O = s(D.map((e) => ({
			ring: e.ring,
			height: e.height,
			base: e.base,
			lit: 0,
			seed: 0
		})), .12), k = [], A = [], j = [], M = new f();
		for (let e of D) {
			let t = e.ring;
			if (!(t.length < 4)) {
				M.set(e.colour);
				for (let n = 0; n < t.length - 1; n++) if (!(Math.hypot(t[n + 1][0] - t[n][0], t[n + 1][1] - t[n][1]) < .5)) for (let t = 0; t < 6; t++) k.push(e.kind), A.push(M.r, M.g, M.b), j.push(e.storey);
			}
		}
		let N = new g();
		N.setAttribute("position", new y(O.positions, 3)), N.setAttribute("uv", new y(O.uvs, 2)), N.setAttribute("aNormal", new y(O.normals, 2)), N.setAttribute("aKind", new y(new Float32Array(k), 1)), N.setAttribute("aColor", new y(new Float32Array(A), 3)), N.setAttribute("aStorey", new y(new Float32Array(j), 1)), this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = N, this.mesh.visible = !0) : (this.mesh = new h(N, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh)), r.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.mesh?.visible && this.mesh.geometry.getAttribute("position")?.count && (t.defaultProjectionData.projectionTransition > .01 || (x(this.camera, t, this.origin), A(this.uniforms, this.camera), C(this.renderer, this.scene, this.camera, t, this.origin)));
	}
};
export { B as FacadeLayer };
