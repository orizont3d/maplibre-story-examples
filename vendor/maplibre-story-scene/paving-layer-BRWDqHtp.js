import { c as e } from "./closeup-DQmyF-iU.js";
import { i as t } from "./maplibre-gl-DSJk2B9l.js";
import { i as n } from "./disc-clip-CGte5u5q.js";
import { a as r, d as i, f as a } from "./drape-DnGDuEfo.js";
import { t as o } from "./drape-flag-tbQ-hqUp.js";
import { n as s, t as c } from "./terrain-ground-SIkbE7V4.js";
import { D as l, Dn as u, Mt as d, On as f, Vt as p, b as m, jn as h, tr as g, x as _, y as v, zt as y } from "./three.module-DNVJTf8V.js";
import { r as b, t as x } from "./layer-camera-C9k3Ox_L.js";
import { n as S, r as C } from "./renderers-BXDaajMb.js";
import { a as w, i as T, l as E, o as D } from "./realism-light-glsl-CEbqNL0e.js";
import { setRlCsm as O } from "./realism-light-layer-B_4ju0xP.js";
var k = "\nattribute float aKind;\nvarying vec2 vP;\nvarying vec3 vPos;\nvarying float vKind;\nvoid main() { vP = position.xy; vPos = position; vKind = aKind; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", A = `
precision highp float;
varying vec2 vP;
varying float vKind;
uniform vec3 uBase;
uniform vec3 uJoint;
uniform float uFade;
varying vec3 vPos;
${w}
${T}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  bool sett = vKind < 0.5;
  vec2 size = sett ? vec2(0.11, 0.11) : vec2(0.6, 0.4);
  vec2 p = vP / size;
  float row = floor(p.y);
  p.x += mod(row, 2.0) * 0.5;
  vec2 id = floor(p), f = fract(p), w = fwidth(p);
  float jw = sett ? 0.1 : 0.03;
  vec2 e = smoothstep(vec2(0.0), w * 1.2 + jw, min(f, 1.0 - f));
  float joint = 1.0 - e.x * e.y;
  float tone = 0.84 + 0.24 * hash(id) + (sett ? 0.0 : 0.06);
  vec3 stone = uBase * tone;
  vec3 c = mix(stone, uJoint, joint);
  // The pattern goes to its mean before a stone is under ~10 px
  // (moire), gone by ~5 px; it was from 4 px to 1.3 px
  float detail = 1.0 - smoothstep(0.1, 0.2, max(w.x, w.y));
  vec3 mean = mix(uBase, uJoint, sett ? 0.2 : 0.06);
  vec3 col = mix(mean, c, detail);
  // The stones lit by the map's one light (the Sun on a level
  // ground, the hemisphere, the baked sky), under the Sun's shadow cascades; without it the colours as they were
  if (uRl > 0.5) { vec3 up = vec3(0.0, 0.0, 1.0); col *= rlLight(up, max(uRlSun.z, 0.0), rlShadow(vPos, up, 1.0), 1.0); }
  gl_FragColor = vec4(col, uFade);
}`, j = class {
	id = "three:paving";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new u();
	camera = new _();
	mesh;
	origin = new y();
	uniforms = {
		uBase: { value: new l("#8a8680") },
		uJoint: { value: new l("#4a4743") },
		uFade: { value: 0 },
		...E()
	};
	material = new f({
		vertexShader: k,
		fragmentShader: A,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		polygonOffset: !0,
		polygonOffsetFactor: -1,
		polygonOffsetUnits: -4,
		side: 2
	});
	areas;
	look;
	revision = new c();
	builtKey = "";
	constructor(e, t) {
		this.areas = e, this.look = t, this.applyLook();
	}
	setLook(e) {
		this.look = e, this.applyLook();
	}
	applyLook() {
		this.uniforms.uBase.value.setHex(parseInt(this.look.color.slice(1), 16), d), this.uniforms.uJoint.value.setHex(parseInt(this.look.joint.slice(1), 16), d);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = S(e, t), D(this.uniforms, e), o.enabled && (this.revision.watch(e), e.on("idle", this.onIdle)), this.build();
	}
	onIdle = () => {
		this.map && this.keyNow() !== this.builtKey && (this.build(), this.map.triggerRepaint());
	};
	keyNow() {
		let e = this.map?.getTerrain();
		return e ? `${a(e)}:${this.revision.value}` : "flat";
	}
	onRemove() {
		this.map?.off("idle", this.onIdle), this.revision.unwatch(), this.mesh?.geometry.dispose(), this.material.dispose(), C(this.renderer), this.renderer = void 0;
	}
	build() {
		let n = this.areas[0]?.rings[0]?.[0];
		if (!n) return;
		let a = b({
			lng: n[0],
			lat: n[1]
		}, this.origin);
		e([n[0], n[1]]);
		let c = [], l = [], u = this.map, d = o.enabled && !!u?.getTerrain(), f = this.keyNow(), _ = t.fromLngLat({
			lng: n[0],
			lat: n[1]
		}, 0), y = _.meterInMercatorCoordinateUnits(), x = (e, n) => {
			let r = new t(_.x + e * y, _.y - n * y, 0).toLngLat();
			return s(u, r.lng, r.lat);
		};
		for (let e of this.areas) {
			let [t, ...n] = e.rings.map((e) => e.map(([e, t]) => new g(...a(e, t))));
			if (!t || t.length < 4) continue;
			let o = t.slice(0, -1), s = n.map((e) => e.slice(0, -1)), u = [...o, ...s.flat()], f = [];
			for (let e of h.triangulateShape(o, s)) for (let t of e) f.push(u[t].x, u[t].y);
			let p = d ? i(f, 8) : f, m = d ? r(p, x, .08) : null;
			if (d && !m) {
				this.builtKey = "", this.mesh && (this.mesh.visible = !1);
				return;
			}
			for (let t = 0; t < p.length / 2; t++) c.push(p[t * 2], p[t * 2 + 1], m ? m[t] : .03), l.push(e.kind === "sett" ? 0 : 1);
		}
		this.builtKey = f, this.mesh && (this.mesh.visible = !0);
		let S = new m();
		S.setAttribute("position", new v(new Float32Array(c), 3)), S.setAttribute("aKind", new v(new Float32Array(l), 1)), this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = S) : (this.mesh = new p(S, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh));
	}
	render(e, t) {
		if (!this.renderer || !this.mesh || !this.map) return;
		let n = this.map.getZoom(), r = Math.min(1, Math.max(0, (n - (this.look.fromZoom - .5)) / .5));
		r <= 0 || t.defaultProjectionData.projectionTransition > .01 || (this.uniforms.uFade.value = r, O(this.map, this.origin, this.uniforms), x(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
function M(e, t) {
	if (!t) return e;
	let r = [];
	for (let i of e) {
		let e = i.rings[0] ? n(t, i.rings[0]) : null;
		if (!e) continue;
		let a = i.rings.slice(1).map((e) => n(t, e)).filter((e) => !!e);
		r.push({
			kind: i.kind,
			rings: [e, ...a]
		});
	}
	return r;
}
function N(e) {
	let t = [];
	for (let n of e.features) {
		let e = n.properties.kind === "slabs" ? "slabs" : n.properties.kind === "sett" ? "sett" : null;
		if (!e) continue;
		let r = n.geometry.type === "Polygon" ? [n.geometry.coordinates] : n.geometry.type === "MultiPolygon" ? n.geometry.coordinates : [];
		for (let n of r) t.push({
			kind: e,
			rings: n
		});
	}
	return t;
}
export { j as PavingLayer, N as pavedAreas, M as pavedInDisc };
