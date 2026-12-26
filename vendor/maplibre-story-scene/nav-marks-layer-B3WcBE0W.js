import { n as e, t } from "./tiles-CBZffu1U.js";
import { D as n, Dn as r, On as i, Vt as a, b as o, tr as s, x as c, y as l, zt as u } from "./three.module-DNVJTf8V.js";
import { r as d, t as f } from "./layer-camera-C9k3Ox_L.js";
import { n as p, r as m } from "./renderers-BXDaajMb.js";
import { n as h } from "./pattern-glsl-DuSPDEXV.js";
var g = () => ({
	pos: [],
	side: [],
	paint: []
}), _ = 3.2, v = Math.PI / 180, y = (e, [t, n, r, i, a], o, s) => {
	e.pos.push(t, n), e.side.push(r, i), e.paint.push(a, o, s);
}, b = (e, t, n, r, i, a = 0, o = 1) => {
	for (let s of [
		t,
		n,
		r,
		t,
		r,
		i
	]) y(e, s, a, o);
}, x = (e, t, n, r, i) => b(e, [
	...t,
	0,
	0,
	0
], [
	...n,
	0,
	0,
	0
], [
	...r,
	0,
	0,
	0
], [
	...i,
	0,
	0,
	0
]);
function S(e, t) {
	if (!t) return e.slice();
	let n = (e, t) => {
		let n = t[0] - e[0], r = t[1] - e[1], i = Math.hypot(n, r) || 1;
		return [r / i, -n / i];
	};
	return e.map((r, i) => {
		let a = i > 0 ? n(e[i - 1], r) : n(r, e[i + 1]), o = i < e.length - 1 ? n(r, e[i + 1]) : a, s = a[0] + o[0], c = a[1] + o[1], l = Math.hypot(s, c) || 1;
		s /= l, c /= l;
		let u = Math.min(2, 1 / Math.max(.5, s * a[0] + c * a[1]));
		return [r[0] + s * t * u, r[1] + c * t * u];
	});
}
function C(e, t, n, r, i = g()) {
	let a = r > 0 ? n + r : 0, o = r > 0 ? n / a : 1, s = 0;
	for (let n = 0; n < e.length - 1; n++) {
		let [r, c] = e[n], [l, u] = e[n + 1], d = Math.hypot(l - r, u - c);
		if (d < 1e-6) continue;
		let f = (l - r) / d, p = (u - c) / d * t / 2, m = -f * t / 2;
		b(i, [
			r - p,
			c - m,
			-p,
			-m,
			s
		], [
			l - p,
			u - m,
			-p,
			-m,
			s + d
		], [
			l + p,
			u + m,
			p,
			m,
			s + d
		], [
			r + p,
			c + m,
			p,
			m,
			s
		], a, o), s += d;
	}
	return i;
}
function w(e, t, n, r = g()) {
	for (let i = 1; i < t; i++) {
		let a = (i - t / 2) * _, o = !n && Math.abs(a) < 1e-6;
		C(S(e, a), .15, o ? 0 : 3, o ? 0 : 6, r);
	}
	return r;
}
function T(e, t, n, r, i, a = g()) {
	let o = Math.hypot(n, r) || 1, s = n / o, c = r / o, l = c, u = -s;
	for (let n = -i / 2 + .25; n <= i / 2 - .25; n += 1) {
		let r = e + l * n, i = t + u * n;
		x(a, [r - s * 1.5 - l * .25, i - c * 1.5 - u * .25], [r + s * 1.5 - l * .25, i + c * 1.5 - u * .25], [r + s * 1.5 + l * .25, i + c * 1.5 + u * .25], [r - s * 1.5 + l * .25, i - c * 1.5 + u * .25]);
	}
	return a;
}
var E = {
	through: 0,
	slight_left: 35,
	left: 80,
	sharp_left: 125,
	slight_right: -35,
	right: -80,
	sharp_right: -125,
	merge_to_left: 20,
	merge_to_right: -20
};
function D(e, t, n, r, i, a = g()) {
	let o = .22;
	C([[e, t], [e + n * 2.5, t + r * 2.5]], o, 1e9, 0, a);
	let s = i * v, c = n * Math.cos(s) - r * Math.sin(s), l = n * Math.sin(s) + r * Math.cos(s), u = e + n * 2.5, d = t + r * 2.5, f = u + c * 1.6, p = d + l * 1.6;
	i && C([[u, d], [f, p]], o, 1e9, 0, a);
	let m = i ? f : u, h = i ? p : d, _ = l, b = -c;
	for (let e of [
		[m + _ * .55, h + b * .55],
		[m + c * 1.1, h + l * 1.1],
		[m - _ * .55, h - b * .55]
	]) y(a, [
		e[0],
		e[1],
		0,
		0,
		0
	], 0, 1);
	return a;
}
function O(e, t, n, r = !1, i = g()) {
	let a = r ? e.slice().reverse() : e;
	if (a.length < 2) return i;
	let o = a[a.length - 1], s = a[a.length - 2], c = Math.hypot(o[0] - s[0], o[1] - s[1]);
	if (c < 20) return i;
	let l = (o[0] - s[0]) / c, u = (o[1] - s[1]) / c, d = u, f = -l, p = t.split("|");
	return p.forEach((e, t) => {
		let r = n ? (t + .5 - p.length / 2) * _ : (t + .5) * _, a = o[0] - l * 15 + d * r, s = o[1] - u * 15 + f * r;
		for (let t of e.split(";")) {
			let e = E[t.trim()];
			e !== void 0 && D(a, s, l, u, e, i);
		}
	}), i;
}
var k = "\nattribute vec2 aSide;\nattribute vec3 aPaint;\nuniform vec2 uViewport;\nvarying vec3 vPaint;\nvarying float vFade;\nvoid main() {\n  vec3 c = position - vec3(aSide, 0.0);\n  float k = 1.0;\n  if (dot(aSide, aSide) > 0.0) {\n    vec4 pc = projectionMatrix * modelViewMatrix * vec4(c, 1.0);\n    vec4 ps = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n    if (pc.w > 0.0 && ps.w > 0.0) {\n      float halfPx = length((ps.xy / ps.w - pc.xy / pc.w) * 0.5 * uViewport);\n      k = clamp(0.75 / max(halfPx, 1e-4), 1.0, 16.0);\n    }\n  }\n  vFade = 1.0 / k;\n  vPaint = aPaint;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(c + vec3(aSide * k, 0.0), 1.0);\n}", A = `
uniform vec3 uColor;
uniform float uOpacity;
varying vec3 vPaint;
varying float vFade;
${h}
void main() {
  float paint = 1.0;
  if (vPaint.y > 0.0) { float t = vPaint.x / vPaint.y; paint = filteredPulse(t, 0.0, vPaint.z, fwidth(t)); }
  float a = uOpacity * vFade * paint;
  if (a < 0.003) discard;
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
}`, j = {
	motorway: 11,
	trunk: 10,
	primary: 10,
	secondary: 9,
	tertiary: 8,
	residential: 6,
	unclassified: 6,
	living_street: 5,
	service: 4
}, M = class {
	id = "three:nav-marks";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new r();
	camera = new c();
	mesh;
	origin = new u();
	uniforms = {
		uColor: { value: new n() },
		uOpacity: { value: 1 },
		uViewport: { value: new s(1, 1) }
	};
	material = new i({
		vertexShader: k,
		fragmentShader: A,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		side: 2,
		polygonOffset: !0,
		polygonOffsetFactor: -4,
		polygonOffsetUnits: -4
	});
	lastKey = "";
	tiles = 0;
	rebuild = () => this.build();
	onTile = (e) => {
		e.tile && e.sourceId === this.source && this.tiles++;
	};
	source;
	look;
	constructor(e, t) {
		this.source = e, this.look = t, this.apply();
	}
	setLook(e) {
		let t = e.lanes !== this.look.lanes || e.zebras !== this.look.zebras || e.arrows !== this.look.arrows;
		this.look = e, this.apply(), t && (this.lastKey = "", this.build()), this.map?.triggerRepaint();
	}
	apply() {
		this.uniforms.uColor.value.set(this.look.color), this.uniforms.uOpacity.value = this.look.opacity;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = p(e, t), e.on("idle", this.rebuild), e.on("sourcedata", this.onTile), this.build();
	}
	onRemove() {
		this.map?.off("idle", this.rebuild), this.map?.off("sourcedata", this.onTile), this.mesh?.geometry.dispose(), this.material.dispose(), m(this.renderer), this.renderer = void 0;
	}
	build() {
		let n = this.map;
		if (!n || !n.getSource(this.source) || n.getZoom() < this.look.minZoom) {
			this.mesh && (this.mesh.visible = !1);
			return;
		}
		let r = n.getCenter(), i = `${r.lng.toFixed(4)},${r.lat.toFixed(4)},${Math.floor(n.getZoom())},${this.tiles}`;
		if (i === this.lastKey && this.mesh) {
			this.mesh.visible = !0;
			return;
		}
		this.lastKey = i;
		let s = d(r, this.origin), c = n.getBounds(), u = (e, t) => e > c.getWest() && e < c.getEast() && t > c.getSouth() && t < c.getNorth(), f = g(), p = [], m = !!n.getTerrain(), h = (e, t, r) => {
			let i = (m ? n.queryTerrainElevation([t, r]) ?? 0 : 0) + .05;
			for (let t = e; t < f.pos.length / 2; t++) p.push(i);
		}, v = [], y = /* @__PURE__ */ new Set();
		for (let r of t(n, this.source, "ways")) {
			let t = r.properties ?? {};
			for (let n of e(r.geometry)) {
				let e = n[0];
				if (!n.some((e) => u(e[0], e[1]))) continue;
				let r = `${t.id}@${e[0].toFixed(6)}`;
				if (y.has(r)) continue;
				y.add(r);
				let i = n.map(([e, t]) => s(e, t)), a = typeof t.lanes == "number" ? t.lanes : null, o = a ? a * _ : j[String(t.class)] ?? 6;
				for (let e = 0; e < i.length - 1; e++) v.push({
					a: i[e],
					b: i[e + 1],
					w: o
				});
				let c = f.pos.length / 2;
				this.look.lanes && a && a >= 2 && t.lane_markings !== 0 && w(i, a, t.oneway === 1, f), this.look.arrows && typeof t.turn_lanes == "string" && O(i, t.turn_lanes, t.oneway === 1, t.reverse === 1, f), h(c, e[0], e[1]);
			}
		}
		if (this.look.zebras) for (let e of t(n, this.source, "crossings")) {
			if (e.properties?.zebra !== 1 || e.geometry.type !== "Point") continue;
			let [t, n] = e.geometry.coordinates;
			if (!u(t, n)) continue;
			let [r, i] = s(t, n), a = null;
			for (let e of v) {
				let t = e.b[0] - e.a[0], n = e.b[1] - e.a[1], o = t * t + n * n || 1, s = Math.max(0, Math.min(1, ((r - e.a[0]) * t + (i - e.a[1]) * n) / o)), c = Math.hypot(e.a[0] + t * s - r, e.a[1] + n * s - i);
				c < 6 && (!a || c < a.d) && (a = {
					d: c,
					s: e
				});
			}
			if (!a) continue;
			let o = f.pos.length / 2;
			T(r, i, a.s.b[0] - a.s.a[0], a.s.b[1] - a.s.a[1], a.s.w, f), h(o, t, n);
		}
		let b = f.pos.length / 2, x = new Float32Array(b * 3);
		for (let e = 0; e < b; e++) x[e * 3] = f.pos[e * 2], x[e * 3 + 1] = f.pos[e * 2 + 1], x[e * 3 + 2] = p[e] ?? .05;
		let S = new o();
		S.setAttribute("position", new l(x, 3)), S.setAttribute("aSide", new l(new Float32Array(f.side), 2)), S.setAttribute("aPaint", new l(new Float32Array(f.paint), 3)), this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = S, this.mesh.visible = !0) : (this.mesh = new a(S, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh)), n.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.mesh?.visible && (this.uniforms.uViewport.value.set(e.drawingBufferWidth, e.drawingBufferHeight), !(t.defaultProjectionData.projectionTransition > .01) && f(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { M as NavMarksLayer };
