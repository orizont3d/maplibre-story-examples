import { a as e, d as t, f as n, i as r, o as i, p as a, u as o } from "./building-look-DAJu8qf3.js";
import { E as s, P as c, S as l, d as u, g as d, x as f } from "./simulator-look-C-Z8jizG.js";
import { s as p } from "./facade-shader-DvLCVrdq.js";
import { n as m } from "./anim-clock-CcNz7O9S.js";
import { i as h } from "./coverage-tiles-JXYA3jEX.js";
import { n as g } from "./disc-clip-CGte5u5q.js";
import { a as _, n as v } from "./walls-RuxT2s4J.js";
import { n as y, s as b } from "./perf-nhry_G8k.js";
import { c as x, o as ee, s as S, u as C } from "./drape-DnGDuEfo.js";
import { r as w, t as T } from "./tiles-CBZffu1U.js";
import { a as E, n as D } from "./snow-ramp-C8cNhEEd.js";
import { D as O, Dn as k, Et as A, Mt as j, On as M, Ot as N, Vt as P, b as F, nr as I, tr as L, x as R, y as z, zt as B } from "./three.module-DNVJTf8V.js";
import { r as V, t as H } from "./layer-camera-C9k3Ox_L.js";
import { n as U, r as W } from "./renderers-BXDaajMb.js";
import { t as te } from "./tile-cut-CtJ77FzQ.js";
import { t as G } from "./pattern-glsl-DuSPDEXV.js";
import { a as K, i as q, l as J, o as Y } from "./realism-light-glsl-CEbqNL0e.js";
import { t as X } from "./rebuild-CRkRoPKG.js";
import { n as ne, t as Z } from "./roofs-Dv1C0j5S.js";
import { registerRlCaster as Q, setRlCsm as re } from "./realism-light-layer-B_4ju0xP.js";
import { t as ie } from "./slope-buildings-flag-BwWIsLef.js";
var ae = "#8e9295", oe = .72, se = .5, ce = [
	.84,
	.9,
	1
], le = .6;
function ue(e, t, n, r) {
	if (n.tagColours && typeof e.roof_colour == "string" && e.roof_colour.trim()) return e.roof_colour.trim();
	if (!n.roofColor) return null;
	let i = r ? ae : n.roofColor;
	return n.vary ? l(i, t, n.vary) : n.plaster === "decorative" ? f(i, t) : i;
}
var de = `
float roofLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 roofLight(vec3 shade, vec3 up) {
  float l = roofLuma(shade);
  return max(vec3(${oe.toFixed(3)} * roofLuma(up)), vec3(l) + (shade - vec3(l)) * ${se.toFixed(3)});
}
vec3 snowLight(vec3 shade, vec3 up, float sun) {
  float l = roofLuma(shade), u = roofLuma(up), lit = smoothstep(0.05, 0.35, sun);
  float inShade = max(l, ${le.toFixed(3)} * u), inSun = max(l, u);
  vec3 tint = vec3(${ce.map((e) => e.toFixed(3)).join(", ")});
  return mix(inShade * tint, vec3(inSun), lit);
}`, $ = "\nuniform float uScanOn;\nuniform vec2 uScanCentre;\nuniform float uScanFront;\nuniform float uScanRadius;\nuniform float uScanEdge;\nuniform float uScanSweep;\nuniform float uScanFrom;\nuniform vec3 uScanColor;\nfloat smoothPos(float x) { float t = clamp(x, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }\nfloat scanned(vec2 p) {\n  if (uScanOn < 0.5) return 0.0;\n  vec2 d = p - uScanCentre;\n  float km = length(d) / 1000.0;\n  if (km > uScanRadius) return 0.0;\n  if (uScanSweep > 0.5) {\n    float bearing = degrees(atan(d.x, d.y));\n    float a = mod(bearing - uScanFrom + 720.0, 360.0) / 360.0;\n    float e = max(1e-6, uScanEdge);\n    return 1.0 - smoothPos((a - uScanFront * (1.0 + e) + e) / e);\n  }\n  float e = max(1e-6, uScanEdge * uScanRadius);\n  float r = uScanFront * (uScanRadius + e);\n  return 1.0 - smoothPos((km - r + e) / e);\n}", fe = "\nvarying vec3 vLocal;\nvoid main() { vLocal = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", pe = `
varying vec3 vLocal;
${$}
void main() {
  float k = scanned(vLocal.xy);
  if (k < 0.01) discard;
  // The glass: the colour at its edge towards the top (the vertical gradient of the map's own walls kept).
  gl_FragColor = vec4(uScanColor, 0.92 * k);
}`, me = "\nattribute vec3 aColor;\nattribute vec2 aUv;\nattribute float aMat;\nattribute float aScan;\nvarying vec3 vLocal;\nvarying vec3 vColor;\nvarying vec2 vUv;\nvarying float vMat;\nvarying float vScan;\nvoid main() {\n  vLocal = position; vColor = aColor; vUv = aUv; vMat = aMat; vScan = aScan;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}", he = `
uniform vec3 uSun;
uniform float uScale;
uniform float uStrength;
uniform float uSnow;
uniform vec3 uSnowColor;
${K}
${q}
varying vec3 vLocal;
varying vec3 vColor;
varying vec2 vUv;
varying float vMat;
varying float vScan;
${G}
${$}
${de}
// The roof:material patterns: x along the eave, y down the slope (m on the surface); 0 = plain.
vec3 roofPattern(vec3 c, vec2 uv, int k, float s) {
  if (k == 1 || k == 2 || k == 8) {   // tiles (33 x 20 cm), slate (20 x 25 cm), wood shingles (15 x 15 cm): rows along the eave
    float row = k == 1 ? 0.33 * s : k == 2 ? 0.2 * s : 0.15 * s;
    float wid = k == 1 ? 0.2 * s : k == 2 ? 0.25 * s : 0.15 * s;
    float r = floor(uv.y / row);
    float x = uv.x + mod(r, 2.0) * wid * 0.5;
    // Each row darkens towards its lower edge, where it overlaps the next: the shadow line of a tiled roof.
    float lap = mix(0.9, 0.78 + 0.3 * fract(uv.y / row), cells(row, uv));
    float tone = (hash(vec2(floor(x / wid), r)) - 0.5) * 0.14 * cells(row, uv);
    return mix(c * lap * (1.0 + tone), c * 0.7, joints(x, wid, 0.012 * s));
  }
  if (k == 3 || k == 4) {              // metal, copper: standing seams down the slope every 50 cm
    float seam = joints(uv.x, 0.5 * s, 0.03 * s);
    return mix(c * 0.95, c * 1.25 + 0.04, seam);
  }
  if (k == 5) {                        // glass: frames of 1.5 m, the sky in the panes
    float frame = max(joints(uv.x, 1.5, 0.08), joints(uv.y, 1.5, 0.08));
    return mix(mix(c * 0.55, vec3(0.62, 0.74, 0.84), 0.55), c * 0.45, frame);
  }
  if (k == 6) {                        // concrete / membrane: joints every 2 m, a tone per sheet
    float joint = max(joints(uv.x, 2.0, 0.04), joints(uv.y, 2.0, 0.04));
    float tone = (hash(floor(uv / 2.0)) - 0.5) * 0.08 * cells(2.0, uv);
    return mix(c * (1.0 + tone), c * 0.75, joint);
  }
  if (k == 7) {                        // grass: green, in patches of 1-2 m
    float patchy = (hash(floor(uv / 1.5)) - 0.5) * 0.25 * cells(1.5, uv);
    return mix(c, vec3(0.36, 0.52, 0.28), 0.6) * (1.0 + patchy);
  }
  return c;
}
void main() {
  vec3 n = normalize(cross(dFdx(vLocal), dFdy(vLocal)));
  if (n.z < 0.0) n = -n;
  vec3 c = mix(vColor, roofPattern(vColor, vUv, int(vMat + 0.5), uScale), uStrength);
  // A building the scan has reached takes the scan's colour (its top a shade lighter, as glass).
  if (vScan > 0.5) c = mix(c, min(vec3(1.0), uScanColor * 1.18), scanned(vLocal.xy));
  // Snow lies on what is not too steep; the walls under the slopes stay bare.
  float snowK = uSnow * smoothstep(0.45, 0.75, n.z);
  // The sun kept above the horizon for the shading, so a roof keeps its form at night.
  vec3 s = normalize(vec3(uSun.xy, max(uSun.z, 0.35)));
  // A high ambient, the sun a sixth of the tone.
  vec3 shade = vec3(0.84 + 0.16 * max(0.0, dot(n, s)));
  vec3 snowShade = shade;
  // The map's one light and the Sun's shadow cascades on the roofs' slopes (the real Sun, each slope by its own share
  // of it); the roof never darker than ROOF_SHADE_FLOOR of an up-turned face, the snow neutral in the Sun, cool in
  // shade.
  if (uRl > 0.5) {
    vec3 upN = vec3(0.0, 0.0, 1.0);
    float sunOn = max(0.0, dot(n, uRlSun)) * rlShadow(vLocal, n, 1.0);
    vec3 lit = rlLight(n, max(0.0, dot(n, uRlSun)), rlShadow(vLocal, n, 1.0), 1.0);
    vec3 up = rlLight(upN, max(0.0, uRlSun.z), 1.0, 1.0);
    shade = roofLight(lit, up);
    snowShade = snowLight(lit, up, sunOn);
  }
  gl_FragColor = vec4(mix(c * shade, uSnowColor * snowShade, snowK), 1.0);
}`, ge = class {
	id = "three:roofs";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new k();
	camera = new R();
	mesh;
	edges;
	edgeMaterial = new A({
		transparent: !0,
		opacity: .85,
		depthWrite: !1
	});
	origin = new B();
	scanUniforms = {
		uScanOn: { value: 0 },
		uScanCentre: { value: new L() },
		uScanFront: { value: 0 },
		uScanRadius: { value: 1 },
		uScanEdge: { value: .06 },
		uScanSweep: { value: 0 },
		uScanFrom: { value: 0 },
		uScanColor: { value: new O("#24699a") }
	};
	casterVersion = 0;
	uniforms = {
		...J(),
		uSun: { value: new I(.3, .3, .9).normalize() },
		uScale: { value: 2 },
		uStrength: { value: .8 },
		uSnow: { value: 0 },
		uSnowColor: { value: new O("#f2f5f9") },
		...this.scanUniforms
	};
	skin;
	skinMaterial = new M({
		vertexShader: fe,
		fragmentShader: pe,
		uniforms: this.scanUniforms,
		transparent: !0,
		depthWrite: !1,
		side: 2,
		polygonOffset: !0,
		polygonOffsetFactor: -1,
		polygonOffsetUnits: -1
	});
	toLocalNow;
	material = new M({
		vertexShader: me,
		fragmentShader: he,
		uniforms: this.uniforms,
		side: 2
	});
	lastKey = "";
	stillKey = "";
	stillFrames = 0;
	builtTerrain = null;
	tiles = 0;
	lastBuild = 0;
	pending = 0;
	rebuild = () => {
		let e = X - (performance.now() - this.lastBuild);
		m() || e <= 0 ? (this.lastBuild = performance.now(), this.build()) : this.pending ||= setTimeout(() => {
			this.pending = 0, this.lastBuild = performance.now(), this.build();
		}, e);
	};
	onTile = (e) => {
		e.tile && (e.sourceId === this.buildings || e.sourceId === this.parts) && this.tiles++;
	};
	buildings;
	parts;
	look;
	hidden = [];
	setHidden(e) {
		JSON.stringify(e) !== JSON.stringify(this.hidden) && (this.hidden = e, this.lastKey = "", this.build());
	}
	constructor(e, t, n) {
		this.buildings = e, this.parts = t, this.look = n, this.apply();
	}
	setLook(e) {
		JSON.stringify(e) !== JSON.stringify(this.look) && (this.look = e, this.apply(), this.lastKey = "", this.build());
	}
	apply() {
		this.uniforms.uScale.value = this.look.textureScale, this.uniforms.uStrength.value = this.look.textures ? this.look.textureStrength : 0, this.uniforms.uSnowColor.value.setStyle(this.look.snowColor, j);
	}
	snowBase = 0;
	setSnow(e) {
		let t = this.snowBase > 0;
		this.snowBase = e, this.uniforms.uSnow.value = e, t !== e > 0 && (this.lastKey = "", this.build()), this.map?.triggerRepaint();
	}
	setSun(e) {
		this.uniforms.uSun.value.set(e[0], e[1], e[2]).normalize(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = U(e, t), Y(this.uniforms, e), Q(e, this.id, () => this.mesh?.visible && this.mesh.geometry.getAttribute("position")?.count ? {
			geometry: this.mesh.geometry,
			origin: this.origin,
			version: this.casterVersion
		} : null), e.on("idle", this.rebuild), e.on("sourcedata", this.onTile), this.build();
	}
	onRemove() {
		this.pending &&= (clearTimeout(this.pending), 0), this.map && Q(this.map, this.id, null), this.map?.off("idle", this.rebuild), this.map?.off("sourcedata", this.onTile), this.mesh?.geometry.dispose(), this.edges?.geometry.dispose(), this.skin?.geometry.dispose(), this.material.dispose(), this.edgeMaterial.dispose(), this.skinMaterial.dispose(), this.renderer && b(this.renderer, !1), W(this.renderer), this.renderer = void 0;
	}
	wallColour(e, n) {
		if (this.look.target && this.look.targetColor && e.id === this.look.target) return this.look.targetColor;
		if (this.look.seenKey && e[this.look.seenKey] === 1 && this.look.accent) return this.look.accent;
		if (this.look.tagColours && typeof e.colour == "string") return e.colour;
		let r = this.look.plaster ? d(e, _(String(e.id)), this.look.plaster) : null;
		return r ? r.color : (this.look.sim && this.look.facadeShader ? u({
			material: o(e.material),
			worship: s(typeof e.kind == "string" ? e.kind : null) === "worship",
			height: n,
			seed: _(String(e.id))
		}, this.look.sim) : null) || (this.look.facadeShader ? p({
			material: o(e.material),
			worship: s(typeof e.kind == "string" ? e.kind : null) === "worship",
			year: typeof e.year == "number" ? e.year : null,
			seed: _(String(e.id))
		}, this.look.facadeShader) : null) || (this.look.ramp ? t(this.look.ramp, n) : this.look.mono);
	}
	build() {
		y("roofs", () => this.buildNow());
	}
	buildNow() {
		let t = this.map;
		if (!t || !t.getSource(this.buildings) || t.getZoom() < this.look.minZoom) {
			this.mesh && (this.mesh.visible = !1), this.edges && (this.edges.visible = !1), this.skin && (this.skin.visible = !1);
			return;
		}
		let o = t.getCenter(), s = `${o.lng.toFixed(3)},${o.lat.toFixed(3)},${Math.floor(t.getZoom())},${this.tiles}`;
		if (this.builtTerrain = !!t.getTerrain(), s === this.lastKey && this.mesh) {
			this.mesh.visible = !0, this.edges && (this.edges.visible = !0), this.skin && (this.skin.visible = !0);
			return;
		}
		this.lastKey = s;
		let c = V(o, this.origin);
		this.toLocalNow = c;
		let l = t.getBounds(), u = (l.getEast() - l.getWest()) * .15, d = (l.getNorth() - l.getSouth()) * .15, f = (e, t) => e > l.getWest() - u && e < l.getEast() + u && t > l.getSouth() - d && t < l.getNorth() + d, p = [...T(t, this.buildings, "buildings").filter((e) => !(this.look.parts && e.properties?.parts === 1)), ...this.look.parts && t.getSource(this.parts) ? T(t, this.parts, "parts") : []];
		if (this.look.disc) {
			let e = this.look.disc, t = /* @__PURE__ */ new Set();
			for (let n of p) g(e, w(n.geometry)) || t.add(String(n.properties?.id ?? n.id));
			for (let e = p.length - 1; e >= 0; e--) t.has(String(p[e].properties?.id ?? p[e].id)) && p.splice(e, 1);
		}
		let m = {
			positions: [],
			kinds: [],
			uvs: []
		}, y = [], b = [], E = new O(), D = [], k = !!(this.look.edgeColor && this.look.seenKey), A = [], M = !!this.look.scanKey, I = [], L = 0, R = /* @__PURE__ */ new Set(), B = !!t.getTerrain();
		for (let o of p) {
			let s = o.properties ?? {}, l = typeof s.h == "number" || e(s.roof) && s.roof_src === "inferred" ? r(s) : null, u = i(s), d = this.look.pitched && e(s.roof) && u > 0, p = !d && !!this.look.guessPitched && this.look.pitched && s.roof !== "flat" && typeof s.h == "number" && s.h >= 5 && s.h <= 24, g = this.look.textures && this.look.pitched ? n(s.roof_material) : 0, v = this.uniforms.uSnow.value > 0 || this.snowBase > 0, T = this.look.pitched && !!this.look.roofColor;
			if (!l || !d && !p && !g && !v && !T) continue;
			let O = w(o.geometry), N = O[0]?.[0]?.[0] ?? null;
			if (!N || !f(N[0], N[1])) continue;
			if (this.hidden.length) {
				let e = O[0]?.[0] ?? [], t = e.reduce((e, t) => e + t[0], 0) / Math.max(1, e.length), n = e.reduce((e, t) => e + t[1], 0) / Math.max(1, e.length);
				if (this.hidden.some((r) => h([t, n], r) || e.some((e) => h(e, r)))) continue;
			}
			let P = `${s.id}@${N[0].toFixed(6)},${N[1].toFixed(6)}`;
			if (R.has(P)) continue;
			R.add(P);
			let F;
			if (typeof s.rf_x == "number" && typeof s.rf_y == "number" && typeof s.rf_a == "number" && typeof s.rf_l == "number" && typeof s.rf_w == "number") {
				let [e, t] = c(s.rf_x, s.rf_y), n = s.rf_a * Math.PI / 180;
				F = {
					cx: e,
					cy: t,
					ux: Math.cos(n),
					uy: Math.sin(n),
					L: s.rf_l,
					W: s.rf_w
				};
			}
			let z = typeof s.base == "number" ? s.base : 0, V = Math.max(z, l - u), H = l - V, U, W, G;
			if (ie.enabled) {
				let e = O[0]?.[0] ?? [], n = B ? this.look.slopeSeat ? C(S(x(e).map((e) => t.queryTerrainElevation(e))) ?? {
					lo: 0,
					hi: 0
				}, V, z) : (() => {
					let n = ee(e), r = (n && t.queryTerrainElevation(n)) ?? 0;
					return {
						foot: z + r,
						roof: V + r,
						ground: r
					};
				})() : C(null, V, z);
				U = n.roof - V, W = n.foot, G = n.roof;
			} else {
				let e = B ? t.queryTerrainElevation([N[0], N[1]]) ?? 0 : 0;
				U = e, W = z + e, G = V + e;
			}
			let K = this.wallColour(s, l), q = !!this.look.seenKey && s[this.look.seenKey] === 1, J = M && Number(s[this.look.scanKey]) > 0;
			J && L++;
			let Y = q || !!this.look.target && s.id === this.look.target, X = !d && !p && Y ? null : ue(s, _(String(s.id)), this.look, !d && !p);
			for (let e of O) {
				let t = e[0], n = t.map(([e, t]) => c(e, t));
				if (J && I.push({
					ring: n,
					height: l + U,
					lit: 0,
					seed: 0,
					base: W
				}), k && q) {
					let e = o, r = W, i = G;
					for (let a = 0; a < n.length - 1; a++) {
						if (e._z !== void 0 && te(t[a], t[a + 1], e._z, e._x, e._y)) continue;
						let [o, s] = n[a], [c, l] = n[a + 1];
						D.push(o, s, r, o, s, i, o, s, i, c, l, i);
					}
				}
				let r = m.kinds.length, i = p ? Math.abs(n.reduce((e, [t, r], i) => {
					let [a, o] = n[(i + 1) % n.length];
					return e + t * o - a * r;
				}, 0)) / 2 : 0;
				d ? Z(n, G, H, a(s.roof), m, F) : p && e.length === 1 && i > 30 && i < 2500 ? Z(n, l + U, Math.min(6, Math.max(2, Math.sqrt(i) * .18)), "hipped", m, F) : ne(n, l + U, m);
				for (let e = r; e < m.kinds.length; e++) m.kinds[e] === 1 || !X ? (E.setStyle(K, j), m.kinds[e] === 0 && !X && (q ? (E.multiplyScalar(1.18), E.r = Math.min(1, E.r), E.g = Math.min(1, E.g), E.b = Math.min(1, E.b)) : E.multiplyScalar(.96))) : E.setStyle(X, j), y.push(E.r, E.g, E.b), b.push(m.kinds[e] === 0 ? g : 0), A.push(+!!J);
			}
		}
		let H = new F();
		H.setAttribute("position", new z(new Float32Array(m.positions), 3)), H.setAttribute("aColor", new z(new Float32Array(y), 3)), H.setAttribute("aUv", new z(new Float32Array(m.uvs), 2)), H.setAttribute("aMat", new z(new Float32Array(b), 1)), H.setAttribute("aScan", new z(new Float32Array(A), 1)), this.casterVersion++, this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = H, this.mesh.visible = !0) : (this.mesh = new P(H, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh));
		let U = new F();
		U.setAttribute("position", new z(new Float32Array(D), 3)), this.look.edgeColor && this.edgeMaterial.color.set(this.look.edgeColor);
		let W = new F(), G = v(I);
		W.setAttribute("position", new z(G.positions, 3)), this.look.scanColor && this.scanUniforms.uScanColor.value.set(this.look.scanColor), this.skin ? (this.skin.geometry.dispose(), this.skin.geometry = W, this.skin.visible = I.length > 0) : (this.skin = new P(W, this.skinMaterial), this.skin.frustumCulled = !1, this.skin.visible = I.length > 0, this.scene.add(this.skin)), M && console.info(`scan: ${L} buildings flagged ${this.look.scanKey} in view, ${G.positions.length / 9} wall triangles`), this.edges ? (this.edges.geometry.dispose(), this.edges.geometry = U, this.edges.visible = D.length > 0) : (this.edges = new N(U, this.edgeMaterial), this.edges.frustumCulled = !1, this.edges.visible = D.length > 0, this.scene.add(this.edges)), t.triggerRepaint();
	}
	render(e, t) {
		let n = this.map, r = E();
		if (this.uniforms.uSnow.value = r === null ? this.snowBase : this.snowBase * D(r), n) {
			let e = n.getCenter(), t = `${e.lng.toFixed(3)},${e.lat.toFixed(3)},${Math.floor(n.getZoom())},${this.tiles}`;
			t === this.stillKey ? this.stillFrames++ : (this.stillKey = t, this.stillFrames = 0);
			let r = !!n.getTerrain();
			this.builtTerrain !== null && r !== this.builtTerrain && n.getZoom() >= this.look.minZoom ? (this.lastKey = "", this.lastBuild = performance.now(), this.build()) : this.stillFrames === 8 && t !== this.lastKey && this.rebuild();
		}
		if (!this.renderer || !this.mesh?.visible || !this.mesh.geometry.getAttribute("position")?.count && !this.edges?.visible && !this.skin?.visible || t.defaultProjectionData.projectionTransition > .01) return;
		let i = this.look.scanKey ? c() : null, a = this.scanUniforms;
		if (i && this.toLocalNow) {
			let [e, t] = this.toLocalNow(i.lng, i.lat);
			a.uScanOn.value = 1, a.uScanCentre.value.set(e, t), a.uScanFront.value = i.front, a.uScanRadius.value = i.look.radiusKm, a.uScanEdge.value = i.look.edge, a.uScanSweep.value = +(i.look.mode === "sweep"), a.uScanFrom.value = i.look.fromBearing;
		} else a.uScanOn.value = 0;
		re(this.map, this.origin, this.uniforms), H(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { ge as RoofLayer };
