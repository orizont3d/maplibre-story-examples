import { d as e } from "./building-look-DAJu8qf3.js";
import { t } from "./anim-clock-CcNz7O9S.js";
import { t as n } from "./road-effects-BYoIifBr.js";
import { D as r, Dn as i, Et as a, Ht as o, Mt as s, On as c, Ot as l, U as u, Vt as d, b as f, nr as p, x as m, y as h, zt as g } from "./three.module-DNVJTf8V.js";
import { r as _, t as v } from "./layer-camera-C9k3Ox_L.js";
import { n as y, r as b } from "./renderers-BXDaajMb.js";
import { a as x, i as S, l as C, o as w } from "./realism-light-glsl-CEbqNL0e.js";
import { r as T } from "./roofs-Dv1C0j5S.js";
import { fitRing as E, maquetteInDisc as D, outlineOf as O, volumeMesh as k, volumeRing as A } from "./maquettes-CrmG7c6u.js";
import { registerRlCaster as j, setRlCsm as M } from "./realism-light-layer-B_4ju0xP.js";
var N = [
	"maquettes.json",
	"field-maquettes.json",
	"osm-maquettes.json"
], P = async (e) => {
	try {
		let t = await fetch(e);
		return !t.ok || (t.headers.get("content-type") ?? "").startsWith("text/html") ? null : await t.json();
	} catch {
		return null;
	}
}, F = (e) => {
	let t = e?.maquettes;
	return Array.isArray(t) ? t : [];
};
async function I(e, t, n) {
	return /^[a-z0-9-]+$/.test(e) ? (await Promise.all(N.map(async (r) => {
		if (t) {
			let n = t[`${e}/${r}`];
			return n ? F(await n()) : [];
		}
		return F(await n(`places/${e}/${r}`));
	}))).flat() : [];
}
function L(e) {
	let t = {};
	for (let n of e) for (let [e, r] of Object.entries(n)) {
		let n = /places\/([a-z0-9-]+)\/([a-z-]+\.json)$/.exec(e);
		n && (t[`${n[1]}/${n[2]}`] = r);
	}
	return Object.keys(t).length ? t : null;
}
var R = L([
	/* #__PURE__ */ Object.assign({}),
	/* #__PURE__ */ Object.assign({}),
	/* #__PURE__ */ Object.assign({})
]), z = (e) => I(e, R, P);
function B(e) {
	let t = n(e).time, r = t ? /T(\d{2}):(\d{2})/.exec(t) : null;
	return r ? Number(r[1]) + Number(r[2]) / 60 : null;
}
var V = "\nattribute vec3 aColor;\nattribute vec2 aUv;\nattribute float aKind;\nattribute vec4 aCrown;\nattribute float aTop;\nattribute float aId;\nattribute float aOwn;\nattribute vec4 aWin;\nvarying vec4 vWin;\nattribute float aBars;\nvarying float vBars;\nattribute vec3 aClock;\nvarying vec3 vClock;\nattribute vec3 aJet;\nuniform float uTime;\nvarying float vId;\nvarying float vOwn;\nvarying vec4 vCrown;\nvarying float vTop;\nvarying vec3 vLocal;\nvarying vec3 vColor;\nvarying vec2 vUv;\nvarying float vKind;\nvoid main() {\n  vec3 p = position;\n  // A fountain jet rises and falls on the clip's clock (aJet: on, phase, base)\n  if (aJet.x > 0.5) p.z = aJet.z + (p.z - aJet.z) * (0.3 + 0.7 * (0.5 + 0.5 * sin(uTime * 2.6 + aJet.y)));\n  vLocal = p; vColor = aColor; vUv = aUv; vKind = aKind; vCrown = aCrown; vTop = aTop; vId = aId; vOwn = aOwn; vWin = aWin; vBars = aBars; vClock = aClock; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", H = `
uniform vec3 uSun;
uniform float uOpacity;
uniform float uFacade;
${x}
${S}
varying vec3 vLocal;
varying vec3 vColor;
varying vec2 vUv;
varying float vKind;
varying vec4 vCrown;
varying float vTop;
varying float vId;
varying float vOwn;
varying float vBars;
varying vec3 vClock;
uniform float uHour;
varying vec4 vWin;
// The stop's building not yet named, hatched: pale paper with
// diagonal ink lines about a metre apart (in metres, so they keep their size), until the quiz is answered (uHatch to 0)
uniform float uHatchId;
uniform float uHatch;
vec3 hatched(vec3 p) {
  float s = (p.x + p.y) * 0.7071 + p.z * 0.5;
  float d = abs(fract(s / 1.1) - 0.5), w = fwidth(s / 1.1);
  float line = 1.0 - smoothstep(0.16 - w, 0.16 + w, d);
  return mix(vec3(0.925, 0.918, 0.894), vec3(0.42, 0.45, 0.50), line);
}
// Its facadeTexture (surrey sv-0, buildings3d.js) drawn
// in metres: one bay 4 m wide x 3.3 m tall, the glass a sky gradient #d3e6f3 to #a9c6dc, a light reflection over the
// left 45 %, the slab edge #e8edf2 the bottom 12 / 106, the mullion #cfd8e0 the right 5 / 128; its roof #d9dee4.
vec3 facade(vec2 uv) {
  vec2 b = fract(vec2(uv.x / 4.0, uv.y / 3.3));
  vec3 c = mix(vec3(0.663, 0.776, 0.863), vec3(0.827, 0.902, 0.953), b.y);
  if (b.x < 0.45) c = mix(c, vec3(1.0), 0.18);
  if (b.y < 12.0 / 106.0) c = vec3(0.910, 0.929, 0.949);
  if (b.x > 1.0 - 5.0 / 128.0) c = vec3(0.812, 0.847, 0.878);
  return c;
}
// White plaster over stone, the
// courses a faint line every 0.6 m, a plinth a shade darker under 0.8 m, the wall a touch darker at its foot; no window
// drawn (their places are not in the data); the roof the theme's darker white.
uniform vec3 uWall;
uniform vec3 uRoof;
vec3 plaster(vec2 uv) {
  float course = 1.0 - 0.035 * (1.0 - smoothstep(0.0, 0.05, abs(fract(uv.y / 0.6) - 0.5) * 0.6 - 0.27));
  vec3 c = uWall * course;
  if (uv.y < 0.8) c *= 0.9;
  return c * (0.88 + 0.12 * smoothstep(0.0, 2.5, uv.y));
}
void main() {
  vec3 n = normalize(cross(dFdx(vLocal), dFdy(vLocal)));
  // On a wall n.z is about 0 and its sign flipped from pixel to pixel
  // (a stipple over the whole maquette): only a roof-like face is turned up; a wall keeps the derivatives' side, the
  // same for every pixel of it.
  if (n.z < -0.3) n = -n;
  vec3 s = normalize(vec3(uSun.xy, max(uSun.z, 0.35)));
  // Lit and see-through as the volumes read
  vec3 base0 = vOwn > 0.5 ? vColor : uFacade > 1.5 ? (vKind > 0.5 ? plaster(vUv) : uRoof) : uFacade > 0.5 ? (vKind > 0.5 ? facade(vUv) : vec3(0.851, 0.871, 0.894)) : vColor;
  // A volume's pointed windows (Volume.windows): a stone surround and dark glass, every vWin.x m along the wall,
  // vWin.y m wide, between vWin.z and vWin.w m up; the pointed head two arcs of the window's width.
  vec3 base = base0;
  // A wrought-iron fence's bars (Volume.bars, after slop-newyork's filteredBar, MIT): the bars and two
  // rails kept, open between them; solid once the bars are under a pixel apart (no shimmer at a distance).
  // A clock face on each side of the shaft (Volume.clock): a cream dial, a dark rim and the hands at uHour
  if (vClock.z > 0.0 && vKind > 0.5) {
    vec2 q = vec2(mod(vUv.x, vClock.z) - 0.5 * vClock.z, vUv.y - vClock.x);
    float d = length(q), r = vClock.y;
    if (d < r) {
      base = d > r * 0.88 ? vec3(0.17, 0.17, 0.16) : vec3(0.91, 0.89, 0.81);
      float ah = 6.2831853 * mod(uHour, 12.0) / 12.0, am = 6.2831853 * fract(uHour);
      vec2 hh = vec2(sin(ah), cos(ah)), mm = vec2(sin(am), cos(am));
      float th = abs(q.x * hh.y - q.y * hh.x), tm = abs(q.x * mm.y - q.y * mm.x);
      if ((th < r * 0.05 && dot(q, hh) > 0.0 && d < r * 0.55) || (tm < r * 0.035 && dot(q, mm) > 0.0 && d < r * 0.8)) base = vec3(0.1, 0.1, 0.1);
    }
  }
  if (vBars > 0.0 && vKind > 0.5) {
    float bx = vUv.x / vBars, fwb = fwidth(bx), e = min(fract(bx), 1.0 - fract(bx));
    float barK = 1.0 - smoothstep(0.08, 0.08 + fwb, e);
    float rail = max(step(vUv.y, 0.1), step(vTop - 0.12, vLocal.z));
    if (fwb < 0.6 && max(barK, rail) < 0.5) discard;
  }
  if (vWin.x > 0.0 && vKind > 0.5) {
    float cx = mod(vUv.x, vWin.x) - 0.5 * vWin.x, hw = 0.5 * vWin.y, y = vUv.y, top = vWin.w, spring = top - hw * 1.2;
    float inArch = y > spring ? step(length(vec2(abs(cx) + hw * 0.6, y - spring)), hw * 1.6) : 1.0;
    float win = step(abs(cx), hw) * step(vWin.z, y) * step(y, top) * inArch;
    float sur = step(abs(cx), hw + 0.22) * step(vWin.z - 0.22, y) * step(y, top + 0.25) * (1.0 - win);
    base = mix(base, base * 1.12, sur);
    base = mix(base, vec3(0.16, 0.18, 0.22) + 0.04 * step(0.5, fract(y * 1.4)), win);
  }
  // The development map's crown, a 1.4 m band in the state's colour at the top of
  // each wall, slightly emissive (its emissiveIntensity 0.35), on the landmarks the story names
  if (uHatch > 0.001 && abs(vId - uHatchId) < 0.5) base = mix(base, hatched(vLocal), uHatch);
  bool crown = vCrown.a > 0.5 && vKind > 0.5 && vLocal.z > vTop - 1.4;
  if (crown) { gl_FragColor = vec4(vCrown.rgb * 1.0 + vCrown.rgb * 0.35, 1.0); return; }
  vec3 lit = vec3(0.8 + 0.3 * max(0.0, dot(n, s)));
  // The map's one light and the Sun's shadow cascades on the
  // maquettes too (the real Sun, not the one kept above the horizon for the shading)
  if (uRl > 0.5) lit = rlLight(n, max(0.0, dot(n, uRlSun)), rlShadow(vLocal, n, 1.0), 1.0);
  gl_FragColor = vec4(base * lit, uFacade > 0.5 ? max(uOpacity, 0.95) : uOpacity * 0.75);
}`, U = class {
	id = "three:maquettes";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new i();
	camera = new m();
	mesh;
	origin = new g();
	uniforms = {
		uSun: { value: new p(.3, .3, .9).normalize() },
		uOpacity: { value: 1 },
		uFacade: { value: 0 },
		uWall: { value: new r("#ffffff") },
		uRoof: { value: new r("#e6e3dd") },
		uHatchId: { value: -1 },
		uHatch: { value: 0 },
		uTime: { value: 0 },
		uHour: { value: 12.5 },
		...C()
	};
	material = new c({
		vertexShader: V,
		fragmentShader: H,
		uniforms: this.uniforms,
		side: 2
	});
	depthMat = new o({
		colorWrite: !1,
		side: 2
	});
	depthMesh;
	edgeLines = [];
	maquettes;
	jets = !1;
	look;
	constructor(e, t) {
		this.maquettes = e, this.look = t;
	}
	setLook(e) {
		JSON.stringify(e) !== JSON.stringify(this.look) && (this.look = e, this.build());
	}
	applyOpacity() {
		let e = this.look.opacity ?? 1, t = e < .999;
		this.uniforms.uOpacity.value = e, this.uniforms.uFacade.value = this.look.plaster ? 2 : +!!this.look.facade, this.uniforms.uWall.value.set(this.look.mono), this.uniforms.uRoof.value.set(this.look.roof || this.look.mono), this.material.transparent = t, this.material.depthWrite = !t, this.material.depthFunc = 3, this.material.needsUpdate = !0, this.depthMesh && (this.depthMesh.visible = t);
	}
	setHatch(e, t) {
		let n = e ? this.maquettes.findIndex((t) => t.id === e) : -1;
		this.uniforms.uHatchId.value === n && Math.abs(this.uniforms.uHatch.value - t) < .001 || (this.uniforms.uHatchId.value = n, this.uniforms.uHatch.value = n >= 0 ? t : 0, this.map?.triggerRepaint());
	}
	setSun(e) {
		this.uniforms.uSun.value.set(e[0], e[1], e[2]).normalize(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = y(e, t), w(this.uniforms, e), j(e, this.id, () => this.mesh && this.mesh.geometry.getAttribute("position")?.count ? {
			geometry: this.mesh.geometry,
			origin: this.origin,
			version: this.casterVersion
		} : null), this.build();
	}
	casterVersion = 0;
	onRemove() {
		this.map && j(this.map, this.id, null), this.mesh?.geometry.dispose(), this.material.dispose(), this.depthMat.dispose(), b(this.renderer), this.renderer = void 0;
	}
	build() {
		let t = this.maquettes[0]?.volumes[0], n = t?.ring?.[0] ?? t?.centre;
		if (!n) return;
		let i = _({
			lng: n[0],
			lat: n[1]
		}, this.origin), o = {
			positions: [],
			kinds: [],
			uvs: []
		}, c = [], p = [], m = [], g = [], v = [], y = [], b = [], x = [], S = (e) => (this.look.show ?? []).some((t) => t.endsWith("*") ? e.startsWith(t.slice(0, -1)) : e === t), C = [], w = [], j = new r(), M = new r();
		for (let t of this.maquettes) {
			if (t.optIn && !S(t.id) || this.look.disc && !D(t, this.look.disc)) continue;
			let n = this.look.crowns?.[t.id], r = o.kinds.length;
			n && M.set(n);
			let a = this.look.fit ? O(t) : null, l = a ? T(a.map(([e, t]) => i(e, t))) : null;
			for (let r of t.volumes) {
				let a = o.kinds.length, u = l ? A(r, i) : null;
				k(r, i, o, u && l ? E(u, l, this.look.fit) : void 0);
				let d = this.look.ramp ? e(this.look.ramp, r.top) : this.look.mono, f = -Infinity;
				for (let e = a; e < o.kinds.length; e++) o.kinds[e] === 1 && (f = Math.max(f, o.positions[e * 3 + 2]));
				for (let e = a; e < o.kinds.length; e++) {
					let i = o.kinds[e] === 0 ? r.roofColor ?? r.color ?? this.look.roofs?.[t.id] : r.color ?? this.look.walls?.[t.id];
					i ? j.setHex(parseInt(i.slice(1), 16), s) : (j.set(d), o.kinds[e] === 0 && j.multiplyScalar(.82)), c.push(j.r, j.g, j.b), g.push(+!!i), y.push(r.bars ?? 0), b.push(r.clock?.height ?? 0, r.clock?.radius ?? 0, r.clock?.side ?? 0), x.push(+!!r.jet, r.jet?.phase ?? 0, r.base);
					let a = r.windows;
					v.push(a ? a.every : 0, a ? a.width : 0, a ? a.from : 0, a ? a.to : 0), p.push(M.r, M.g, M.b, +!!n), m.push(Number.isFinite(f) ? f : 0), w.push(this.maquettes.indexOf(t));
				}
			}
			C.push({
				id: t.id,
				from: r,
				to: o.kinds.length
			});
		}
		let N = new f();
		N.setAttribute("position", new h(new Float32Array(o.positions), 3)), N.setAttribute("aColor", new h(new Float32Array(c), 3)), N.setAttribute("aUv", new h(new Float32Array(o.uvs), 2)), N.setAttribute("aKind", new h(new Float32Array(o.kinds), 1)), N.setAttribute("aCrown", new h(new Float32Array(p), 4)), N.setAttribute("aTop", new h(new Float32Array(m), 1)), N.setAttribute("aId", new h(new Float32Array(w), 1)), N.setAttribute("aOwn", new h(new Float32Array(g), 1)), N.setAttribute("aWin", new h(new Float32Array(v), 4)), N.setAttribute("aBars", new h(new Float32Array(y), 1)), N.setAttribute("aClock", new h(new Float32Array(b), 3)), N.setAttribute("aJet", new h(new Float32Array(x), 3)), this.jets = x.some((e, t) => t % 3 == 0 && e > 0), this.casterVersion++, this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = N, this.depthMesh.geometry = N) : (this.depthMesh = new d(N, this.depthMat), this.depthMesh.frustumCulled = !1, this.depthMesh.renderOrder = 0, this.scene.add(this.depthMesh), this.mesh = new d(N, this.material), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 1, this.scene.add(this.mesh));
		for (let e of this.edgeLines) this.scene.remove(e), e.geometry.dispose(), e.material.dispose();
		this.edgeLines = [];
		for (let e of C) {
			let t = this.look.edges?.[e.id];
			if (!t) continue;
			let n = new f();
			n.setAttribute("position", new h(new Float32Array(o.positions.slice(e.from * 3, e.to * 3)), 3));
			let r = new l(new u(n, 20), new a({
				color: t,
				transparent: !0,
				opacity: .95,
				depthTest: !0
			}));
			n.dispose(), r.frustumCulled = !1, r.renderOrder = 2, this.scene.add(r), this.edgeLines.push(r);
		}
		this.applyOpacity(), this.map?.triggerRepaint();
	}
	render(e, n) {
		if (!this.renderer || !this.mesh || !this.map || this.map.getZoom() < 13 || n.defaultProjectionData.projectionTransition > .01) return;
		M(this.map, this.origin, this.uniforms), this.uniforms.uTime.value = t();
		let r = B(this.map);
		r !== null && (this.uniforms.uHour.value = r), v(this.renderer, this.scene, this.camera, n, this.origin), this.jets && this.map.triggerRepaint();
	}
};
export { U as MaquetteLayer, z as maquettesOf };
