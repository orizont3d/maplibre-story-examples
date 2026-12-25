import { c as e, d as t, f as n, i as r, m as i, n as a, p as o, t as s } from "./tree-bloom-DNdn394A.js";
import { n as c } from "./anim-clock-CYCznRoQ.js";
import { D as l, Dn as u, Mt as d, On as f, Vt as p, ct as m, lt as h, tr as g, x as _, y as v, zt as y } from "./three.module-DNVJTf8V.js";
import { i as b, r as x, t as S } from "./layer-camera-Bt6SLn8n.js";
import { n as C, r as w } from "./renderers-B4sAkyYO.js";
var T = 250, E = 7, D = 1.3, O = `
attribute vec3 aPos;
attribute float aBirth;
attribute vec2 aDot;   // the dots' density factor and trunk factor (dbh / 12)
attribute float aGain;
attribute vec3 aVar;   // the tree's own rosette (treeVariety): its size, its turn, its leaves
attribute float aSlow; // how many times longer than the others this tree takes to leaf out (the radial order's first)
attribute float aIndex; // the tree's place in the buffer: an export draws the trees in windows of it (uWindow), live all at once
uniform float uK, uSpan, uCamDist, uA, uB, uPeakFloor, uMaxBirth, uPeak, uKeep;
uniform vec2 uWindow;
uniform vec2 uView;
varying vec2 vP;
varying float vLife, vGain, vPx, vPeak;
varying vec3 vVar;
void main() {
  float life = (uK - aBirth * (1.0 - uSpan)) / (uSpan * aSlow);
  // Kept leaves (uKeep) stay open once out.
  if (uKeep > 0.5) life = min(life, 1.0);
  vLife = life; vGain = aGain; vVar = aVar;
  if (life <= 0.0 || (life >= 1.0 && uKeep < 0.5) || aBirth > uMaxBirth || aIndex < uWindow.x || aIndex >= uWindow.y) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec4 c = projectionMatrix * modelViewMatrix * vec4(aPos, 1.0);
  if (c.w <= 0.0 || c.z / c.w > 1.0 || c.z / c.w < -1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float dotPx = max(0.5, ${D.toFixed(1)} * aDot.x * (uA + uB * aDot.y));
  vPeak = aVar.x * max(uPeak, uPeakFloor / dotPx);
  float extent = vPeak + 1.6;
  // A quad wholly outside the viewport is skipped
  // (core/tree-bloom-cull.ts quadCulled); one touching it is drawn whole, whatever its width: the size never changes.
  vec2 halfNdc = abs(extent * dotPx * (2.0 / uView) * uCamDist / c.w);
  vec2 ctr = c.xy / c.w;
  if (abs(ctr.x) - halfNdc.x > 1.0 || abs(ctr.y) - halfNdc.y > 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vP = position.xy * extent;
  vPx = 1.0 / dotPx;
  // As MapLibre's circles with pitch-scale map: a constant offset in clip space times the camera's distance to the centre.
  c.xy += position.xy * extent * dotPx * (2.0 / uView) * uCamDist;
  gl_Position = c;
}`, k = `
uniform vec3 uBud, uLeaf, uRing, uCore;
uniform float uSpan, uKeep;
varying vec2 vP;
varying float vLife, vGain, vPx, vPeak;
varying vec3 vVar;
float sm(float a, float b, float x) { return smoothstep(a, b, x); }
// A vesica (two arcs) along y, half length b, half width w: its signed distance.
float vesica(vec2 p, float b, float w) {
  float r = (b * b + w * w) / (2.0 * w), d = r - w;
  p = abs(p);
  return ((p.y - b) * d > p.x * b) ? length(p - vec2(0.0, b)) : length(p - vec2(-d, 0.0)) - r;
}
void main() {
  float L = vLife;
  float bud = sm(0.0, ${s.bud}, L), open = sm(${s.bud}, ${s.open}, L), fold = sm(${s.foldFrom}, 1.0, L), settle = fold * (1.0 - uKeep);
  float ring = sm(${s.bud}, ${s.ringEnd}, L);
  float radius = (0.5 + 0.5 * bud) + (vPeak - 1.0) * open * (1.0 - settle);
  float leaves = open * (1.0 - settle);
  float turn = vVar.y + 0.35 * sm(${s.bud}, 1.0, L);
  float ringR = 1.0 + (vPeak + 0.9) * ring;
  float ringA = (L > ${s.bud} && L < ${s.ringEnd}) ? sm(${s.bud}, ${s.bud + .05}, L) * (1.0 - ring) : 0.0;
  float glow = bud * (1.0 - mix(settle, ${(1 - a).toFixed(2)} * fold, uKeep));
  float aa = 1.2 * vPx;
  float band = max(1.1 * vPx, 0.08);
  // A texel past the leaves and the ring is transparent (core/tree-bloom-cull.ts texelReach), as is every texel
  // of a tree with no light and no ring: out before the leaf loop, the same pixels as before.
  float rr = length(vP);
  if (vGain <= 0.0 || (glow <= 0.0 && ringA <= 0.0)) discard;
  if (rr > max(radius + aa, ringA > 0.0 ? ringR + band : 0.0)) discard;
  // The tree's 3 to 5 leaves, folded together at first, spreading into an even rosette as they open, folding back
  // together as they settle.
  float n = vVar.z;
  float half_ = 0.5 * radius, width = 0.5 * half_;
  float dLeaf = 1e3, rib = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    if (fi >= n) break;
    float a = turn + fi * 6.2831853 / n * mix(0.25, 1.0, leaves) + 0.18 * sin(vVar.y * 7.0 + fi * 2.3);
    vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * vP;
    q.y -= half_;
    float dl = vesica(q, half_, width);
    dLeaf = min(dLeaf, dl);
    // The midrib: a thin line along the leaf's axis, inside it.
    rib = max(rib, (1.0 - smoothstep(0.0, max(0.5 * vPx, 0.04 * width), abs(q.x))) * (1.0 - smoothstep(-aa, aa, dl)) * (1.0 - sm(0.55 * half_, half_, abs(q.y))));
  }
  // Only where a leaf is a few pixels wide: on a smaller one the rib would split it in two.
  rib *= sm(3.0, 8.0, width / vPx);
  // A round bud and a round dot at the ends, the leaves between.
  float d = mix(rr - radius, dLeaf, leaves);
  float shape = 1.0 - smoothstep(-aa, aa, d);
  vec3 col = mix(uBud, uLeaf, leaves);
  col = mix(col, uCore, settle);
  vec3 light = col * shape * (1.0 - 0.6 * rib * leaves);
  // One thin, faint ring, expanding and fading.
  float shock = 1.0 - smoothstep(0.0, band, abs(rr - ringR));
  vec3 rgb = (light * glow + uRing * shock * ringA * 0.35) * vGain;
  rgb = min(rgb, vec3(0.9));
  float al = max(rgb.r, max(rgb.g, rgb.b));
  if (al < 0.004) discard;
  gl_FragColor = vec4(rgb, al);
}`, A = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new u();
	camera = new _();
	origin = new y();
	toLocal;
	mesh;
	mat;
	source;
	ids;
	birthMap;
	known = -1;
	dirty = !0;
	scheduled = 0;
	frames = 0;
	said = !1;
	readyDone = !1;
	readyResolve = () => {};
	ready = new Promise((e) => {
		this.readyResolve = e;
	});
	gainZoom = -1;
	termsZoom = NaN;
	centre = {
		lng: NaN,
		lat: NaN,
		x: 0,
		y: 0
	};
	xs = /* @__PURE__ */ new Float32Array();
	ys = /* @__PURE__ */ new Float32Array();
	births = /* @__PURE__ */ new Float32Array();
	bornAt = /* @__PURE__ */ new Map();
	lat = 0;
	hero;
	radial;
	ring = null;
	reach = [];
	ok = !0;
	keep;
	firstSlow;
	constructor(e, t, n, r = (e) => e, i, a, o = {}) {
		this.id = o.id ?? "three:tree-bloom", this.source = e, this.ids = t, this.birthMap = r, this.hero = i, this.radial = a, this.keep = !!o.keep, this.firstSlow = Math.max(1, o.firstSlow ?? 1);
		let c = (e) => new l().setStyle(e, d);
		this.mat = new f({
			vertexShader: O,
			fragmentShader: k,
			transparent: !0,
			depthWrite: !1,
			toneMapped: !1,
			blending: 5,
			blendEquation: 100,
			blendSrc: 201,
			blendDst: 201,
			blendSrcAlpha: 201,
			blendDstAlpha: 201,
			uniforms: {
				uK: { value: 0 },
				uSpan: { value: s.span },
				uCamDist: { value: 1 },
				uA: { value: 1 },
				uB: { value: 0 },
				uPeakFloor: { value: E },
				uMaxBirth: { value: 2 },
				uPeak: { value: s.peak },
				uKeep: { value: +!!o.keep },
				uWindow: { value: new g(0, 1e9) },
				uView: { value: new g(1, 1) },
				uBud: { value: c(n.bud) },
				uLeaf: { value: c(n.leaf) },
				uRing: { value: c(n.ring) },
				uCore: { value: c(n.core) }
			}
		});
	}
	setSpan(e, t = 2) {
		let n = this.mat.uniforms;
		(n.uSpan.value !== e || n.uMaxBirth.value !== t) && (n.uSpan.value = e, n.uMaxBirth.value = t, this.map?.triggerRepaint());
	}
	radiusUpTo(e) {
		let t = this.ring;
		if (!t) return null;
		let n = 0, r = t.ranks.length;
		for (; n < r;) {
			let i = n + r >> 1;
			t.ranks[i] <= e ? n = i + 1 : r = i;
		}
		return {
			lng: t.lng,
			lat: t.lat,
			metres: n ? t.dist[n - 1] : -1
		};
	}
	idUpTo(e) {
		if (!this.reach.length) return null;
		let t = 0, n = this.reach.length;
		for (; t < n;) {
			let r = t + n >> 1;
			this.reach[r][0] <= e ? t = r + 1 : n = r;
		}
		return t ? this.reach[t - 1][1] : -Infinity;
	}
	setProgress(e) {
		let t = this.mat.uniforms.uK;
		t.value !== e && (t.value = e, this.map?.triggerRepaint());
	}
	onAdd(e, t) {
		this.map = e;
		try {
			this.renderer = C(e, t);
		} catch {
			this.ok = !1, this.settle();
			return;
		}
		e.on("sourcedata", this.onData), e.on("terrain", this.onTerrain), this.scheduleBuild();
	}
	onRemove() {
		this.map?.off("sourcedata", this.onData), this.map?.off("terrain", this.onTerrain), this.scheduled &&= (window.clearTimeout(this.scheduled), 0), this.settle(), this.mesh?.geometry.dispose(), this.mat.dispose(), w(this.renderer), this.renderer = void 0;
	}
	settle() {
		this.readyDone || (this.readyDone = !0, this.readyResolve());
	}
	onData = (e) => {
		let t = this.map?.getTerrain()?.source;
		(e.sourceId === this.source || t && e.sourceId === t) && (this.dirty = !0, this.scheduleBuild());
	};
	onTerrain = () => {
		this.dirty = !0, this.scheduleBuild();
	};
	scheduleBuild() {
		!this.scheduled && this.map && (this.scheduled = window.setTimeout(() => {
			if (this.scheduled = 0, !this.map) this.settle();
			else {
				try {
					(this.dirty || this.known < 0) && this.build();
				} catch (e) {
					this.ok = !1, console.error("tree bloom: off, the plain dots stay", e);
				}
				this.settle(), this.map?.triggerRepaint();
			}
		}, c() ? 0 : T));
	}
	build() {
		let e = this.map;
		if (!e) return;
		this.dirty = !1;
		let r = /* @__PURE__ */ new Map();
		for (let t of e.querySourceFeatures(this.source, { sourceLayer: "trees" })) {
			if (t.geometry.type !== "Point") continue;
			let e = t.properties, n = e.id ?? `${t.geometry.coordinates[0]},${t.geometry.coordinates[1]}`;
			if (r.has(n)) continue;
			let i = Number(String(e.id ?? "").slice(2));
			r.set(n, {
				lng: t.geometry.coordinates[0],
				lat: t.geometry.coordinates[1],
				node: Number.isFinite(i) ? i : 0,
				density: e.src === "nyc" ? .6 : 1,
				dbh: typeof e.dbh == "number" ? e.dbh : 16.8
			});
		}
		let a = [...r.values()], s = this.hero;
		if (s) {
			if (s.node < 0 && s.near && a.length) {
				let e = Math.cos(s.near[1] * Math.PI / 180), t = (t) => Math.hypot((t.lng - s.near[0]) * e, t.lat - s.near[1]);
				s.node = a.reduce((e, n) => t(n) < t(e) ? n : e).node;
			}
			a = a.filter((e) => e.node === s.node);
		}
		if (a.length === this.known && this.mesh && !e.getTerrain() || (this.known = a.length, this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0), !a.length)) return;
		if (!this.toLocal) {
			let e = a.reduce((e, t) => e + t.lng, 0) / a.length, t = a.reduce((e, t) => e + t.lat, 0) / a.length;
			this.toLocal = x([e, t], this.origin), this.lat = t;
		}
		let c = a.length, l = new Float32Array(c * 3), u = new Float32Array(c), d = new Float32Array(c).fill(1), f = new Float32Array(c * 2), g = new Float32Array(c * 3);
		this.xs = new Float32Array(c), this.ys = new Float32Array(c);
		let _;
		if (this.radial) {
			let e = a.map((e) => this.toLocal(e.lng, e.lat)), [n, r] = this.toLocal(this.radial.lng, this.radial.lat), i = t(e.map((e) => e[0]), e.map((e) => e[1]), a.map((e) => e.node), n, r, this.radial.total);
			_ = i.ranks;
			let o = a[i.order[0]];
			d[i.order[0]] = this.firstSlow, this.ring = {
				lng: o.lng,
				lat: o.lat,
				ranks: i.order.map((e) => _[e]),
				dist: i.order.map((e) => i.dist[e])
			}, this.reach = [];
		} else _ = n(a.map((e) => e.node), this.ids), this.reach = a.map((e, t) => [_[t], e.node]).sort((e, t) => e[0] - t[0]);
		a.forEach((t, n) => {
			let [r, a] = this.toLocal(t.lng, t.lat);
			l.set([
				r,
				a,
				(e.queryTerrainElevation?.([t.lng, t.lat]) ?? 0) + 2
			], n * 3), this.xs[n] = r, this.ys[n] = a, u[n] = o(this.bornAt.get(t.node), this.birthMap(_[n]), this.mat.uniforms.uK.value, this.mat.uniforms.uSpan.value), this.bornAt.set(t.node, u[n]);
			let s = i(t.node);
			g.set([
				s.size,
				s.turn,
				s.leaves
			], n * 3), f.set([t.density, t.dbh / 12], n * 2);
		}), this.births = u;
		let y = new h();
		y.setAttribute("position", new v(new Float32Array([
			-1,
			-1,
			0,
			1,
			-1,
			0,
			1,
			1,
			0,
			-1,
			1,
			0
		]), 3)), y.setIndex([
			0,
			1,
			2,
			0,
			2,
			3
		]), y.setAttribute("aPos", new m(l, 3)), y.setAttribute("aBirth", new m(u, 1)), y.setAttribute("aSlow", new m(d, 1)), y.setAttribute("aIndex", new m(Float32Array.from({ length: c }, (e, t) => t), 1)), y.setAttribute("aVar", new m(g, 3)), y.setAttribute("aDot", new m(f, 2)), y.setAttribute("aGain", new m(new Float32Array(c).fill(1), 1)), y.instanceCount = c, this.mesh = new p(y, this.mat), this.mesh.frustumCulled = !1, this.scene.add(this.mesh), this.gainZoom = -1;
	}
	gains(e, t) {
		if (!this.mesh || Math.abs(e - this.gainZoom) < .25) return;
		this.gainZoom = e;
		let n = 40075016.686 * Math.cos(this.lat * Math.PI / 180) / (512 * 2 ** e), i = r(this.xs, this.ys, this.births, t * n), a = this.mesh.geometry.getAttribute("aGain");
		a.array.set(i), a.needsUpdate = !0;
	}
	render(t, n) {
		let r = this.map;
		if (!this.renderer || !r || !this.ok || n.defaultProjectionData.projectionTransition > .01) return;
		let a = this.mat.uniforms.uK.value;
		if (!(a <= 0 || !this.keep && a >= 1 + (this.radial ? this.mat.uniforms.uSpan.value * this.firstSlow : 0))) {
			if (!this.mesh) (this.dirty || this.known < 0) && this.scheduleBuild();
			else try {
				let a = r.getZoom(), o = this.mat.uniforms;
				if (a !== this.termsZoom) {
					let [t, n] = e(a);
					o.uA.value = t, o.uB.value = n, this.termsZoom = a;
				}
				let l = o.uA.value, u = o.uB.value, d = r.getPixelRatio();
				o.uView.value.set(t.drawingBufferWidth / d, t.drawingBufferHeight / d), this.hero && (o.uPeakFloor.value = this.hero.peak ? 0 : this.hero.crown * t.drawingBufferHeight / d / 2 / i(this.hero.node).size), this.hero?.peak && (o.uPeak.value = this.hero.peak / i(this.hero.node).size), this.gains(a, Math.max(s.peak * D * (l + u * 1.4), E));
				let f = b(this.camera, n, this.origin), p = r.getCenter(), m = this.centre;
				(p.lng !== m.lng || p.lat !== m.lat) && ([m.x, m.y] = this.toLocal(p.lng, p.lat), m.lng = p.lng, m.lat = p.lat);
				let h = m.x, g = m.y, _ = r.getCenterElevation?.() ?? 0, v = f.elements;
				o.uCamDist.value = Math.max(1e-6, v[3] * h + v[7] * g + v[11] * _ + v[15]);
				let y = o.uView.value;
				if (![
					o.uCamDist.value,
					o.uK.value,
					o.uSpan.value,
					l,
					u,
					y.x,
					y.y
				].every((e) => Number.isFinite(e)) || y.x <= 0 || y.y <= 0) {
					this.said || (this.said = !0, console.error("tree bloom: a frame skipped, its inputs not finite", {
						camDist: o.uCamDist.value,
						k: o.uK.value,
						span: o.uSpan.value,
						a: l,
						b: u,
						view: [y.x, y.y]
					}));
					return;
				}
				let x = this.mesh.geometry.instanceCount, C = c() ? 24 : x, w = o.uWindow.value;
				c() && this.frames < 3 && (this.frames++, console.info(`export: tree bloom frame: ${x} trees in windows of ${C}, k ${o.uK.value.toFixed(3)}, span ${o.uSpan.value.toFixed(4)}, zoom ${a.toFixed(2)}, dot terms ${l.toFixed(2)} ${u.toFixed(2)}, camDist ${o.uCamDist.value.toFixed(1)}, view ${y.x}x${y.y}, buffer ${t.drawingBufferWidth}x${t.drawingBufferHeight}`));
				for (let e = 0; e < x; e += C) w.set(e, e + C), S(this.renderer, this.scene, this.camera, n, this.origin), C < x && t.finish();
				w.set(0, 1e9);
			} catch (e) {
				this.ok = !1, console.error("tree bloom: off, the plain dots stay", e);
			}
		}
	}
};
export { A as TreeBloomLayer };
