import { o as e, s as t } from "./wind-flow-aXV8KyGN.js";
import { t as n } from "./motion-jNm3kfKg.js";
import { n as r, t as i } from "./anim-clock-CYCznRoQ.js";
import { i as a } from "./quality-D_gPlJE4.js";
import { l as o } from "./disc-clip-D4EBz-uL.js";
import { Dn as s, H as c, On as l, Vt as u, b as d, nr as f, tr as p, x as m, y as h, zt as g } from "./three.module-DNVJTf8V.js";
import { r as _, t as v } from "./layer-camera-Bt6SLn8n.js";
import { n as y, r as b } from "./renderers-B4sAkyYO.js";
import { t as x } from "./frame-cap-iHRzfy7X.js";
import { a as S, c as C, n as w, o as T, s as E, t as D } from "./wind-flow-grid-CwX1Y6pD.js";
import { r as O } from "./wind-grid-C4VfqK3t.js";
var k = "\nattribute vec2 aTan;\nattribute vec4 aExt;\nattribute vec2 aMisc;\nattribute vec4 aCol;\nuniform vec2 uViewport;\nuniform float uPx;\nuniform float uGrow;\nuniform float uStep;\nvarying vec4 vCol;\nvarying vec2 vCorner;\nvarying vec3 vShape;\nvarying vec2 vMisc;\nvarying vec2 vXY;\nvoid main() {\n  vXY = position.xy;\n  vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n  vec4 c2 = projectionMatrix * modelViewMatrix * vec4(position + vec3(aTan * uStep, 0.0), 1.0);\n  vec2 d = (c2.xy / max(c2.w, 0.000001) - c.xy / max(c.w, 0.000001)) * uViewport;\n  float l = length(d);\n  vec2 t = l > 0.000001 ? d / l : vec2(1.0, 0.0);\n  vec2 n = vec2(-t.y, t.x);\n  float isDot = step(0.5, abs(aExt.y));\n  float grown = aExt.z + uGrow + 0.75;\n  vec2 off = mix(n * (aExt.x * grown + aExt.w), aExt.xy * grown, isDot) * uPx;\n  c.xy += off * 2.0 / uViewport * c.w;\n  vCol = aCol;\n  vCorner = aExt.xy;\n  vShape = vec3(aExt.z, grown, isDot);\n  vMisc = aMisc;\n  gl_Position = c;\n}", A = "\nuniform float uHalo;\nuniform vec3 uHaloColor;\nuniform float uGrow;\nuniform vec2 uDiscC;\nuniform float uDiscR;\nuniform float uFade;\nvarying vec4 vCol;\nvarying vec2 vCorner;\nvarying vec3 vShape;\nvarying vec2 vMisc;\nvarying vec2 vXY;\nvoid main() {\n  // No trail beyond the disc's radius (local metres, 0 = no disc)\n  if (uDiscR > 0.0 && length(vXY - uDiscC) > uDiscR) discard;\n  // The distance from the stroke's axis (or the dot's center), in px.\n  float dist = (vShape.z > 0.5 ? length(vCorner) : abs(vCorner.x)) * vShape.y;\n  float a = vCol.a;\n  vec3 color = vCol.rgb;\n  if (uHalo > 0.0) {\n    a *= uHalo * (1.0 - smoothstep(vShape.x * 0.5, vShape.x + uGrow + 0.5, dist));\n    color = uHaloColor;\n  } else {\n    a *= clamp(vShape.x + 0.5 - dist, 0.0, 1.0);\n  }\n  if (vMisc.y > 0.5) a *= step(fract(vMisc.x * (vMisc.y - 0.5)), 0.66);\n  a *= uFade;\n  if (a < 0.004) discard;\n  gl_FragColor = vec4(color * a, a);\n}", j = (e) => new l({
	vertexShader: k,
	fragmentShader: A,
	uniforms: e,
	transparent: !0,
	depthWrite: !1,
	depthTest: !1,
	blending: 5,
	blendSrc: 201,
	blendDst: 205,
	side: 2
}), M = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new s();
	camera = new m();
	origin = new g();
	toLocal;
	shared = {
		uViewport: { value: new p(1, 1) },
		uPx: { value: 1 },
		uStep: { value: 1 },
		uDiscC: { value: new p() },
		uDiscR: { value: 0 },
		uFade: { value: 1 }
	};
	inkUniforms = {
		...this.shared,
		uHalo: { value: 0 },
		uHaloColor: { value: new f() },
		uGrow: { value: 0 }
	};
	haloUniforms = {
		...this.shared,
		uHalo: { value: .7 },
		uHaloColor: { value: new f(1, 1, 1) },
		uGrow: { value: 2 }
	};
	ink = j(this.inkUniforms);
	halo = j(this.haloUniforms);
	inkMesh;
	haloMesh;
	look;
	data;
	home;
	themeInk;
	setup;
	field = null;
	level = 0;
	points = 0;
	ribbons = 1;
	capacity = 0;
	scratch = T(2);
	start = i();
	still = n();
	written = 0;
	constructor(e, t, n, r, i = "three:wind-flow") {
		this.home = e, this.data = t, this.look = n, this.themeInk = r, this.id = i;
	}
	pending = null;
	fadeOutAt = -1;
	fadeInAt = -1;
	setLook(e, t, n, r, a = !1) {
		if (this.look && JSON.stringify(this.look) !== JSON.stringify(e) && this.map && this.inkMesh) {
			let o = this.pending;
			this.pending = [
				e,
				t,
				n,
				r ?? o?.[3],
				a || !!o?.[4]
			], o || (this.fadeOutAt = i()), this.map.triggerRepaint();
		} else if (this.pending) {
			let i = this.pending;
			this.pending = null, this.applyLook(e, t, n, r ?? i[3], a || i[4]);
		} else this.applyLook(e, t, n, r, a);
	}
	fadeNow() {
		let e = i(), t = (e) => {
			let t = Math.min(1, Math.max(0, e));
			return t * t * (3 - 2 * t);
		};
		if (this.pending) {
			let n = (e - this.fadeOutAt) / .5;
			if (n < 1) return 1 - t(n);
			let [r, i, a, o, s] = this.pending;
			return this.pending = null, this.applyLook(r, i, a, o, s), this.fadeInAt = e, 0;
		}
		return this.fadeInAt < 0 ? 1 : t((e - this.fadeInAt) / .5);
	}
	applyLook(e, t, n, r, a = !1) {
		this.look = e, this.home = t, this.themeInk = n, r && (this.data = r), a && (this.start = i()), this.build();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = y(e, t), this.build();
	}
	onRemove() {
		this.inkMesh?.geometry.dispose(), this.ink.dispose(), this.halo.dispose(), b(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	arrows() {
		return this.look.mode === "arrows" || this.still && !r() && this.look.reducedMotion === "arrows";
	}
	hidden() {
		return this.look.mode !== "arrows" && this.still && !r() && this.look.reducedMotion === "hide";
	}
	moving() {
		return !this.arrows() && !this.hidden() && (!this.still || r());
	}
	build() {
		let t = this.map;
		if (!t) return;
		this.level = e(this.look.quality, a(t)), this.toLocal = _({
			lng: this.home[0],
			lat: this.home[1]
		}, this.origin);
		let n = this.look.center;
		this.setup = C(this.look, this.data.hours, this.data.dominant, {
			level: this.level,
			tint: this.data.tint,
			ink: this.themeInk,
			box: n ? this.toLocal(n[0], n[1]) : [0, 0]
		}), this.field = this.data.grid && this.look.grid && this.look.mode !== "still" ? O(this.data.grid, this.toLocal) : null;
		let r = this.setup, i = Math.max(r.segments, 3) + 1, o = r.look.style === "manga" && r.tint ? 2 : 1;
		(!this.inkMesh || i !== this.points || o !== this.ribbons || r.cap !== this.capacity) && this.allocate(i, o, r.cap), this.haloUniforms.uHalo.value = Math.min(1, Math.max(0, r.look.halo)), this.haloUniforms.uHaloColor.value.set(r.halo[0], r.halo[1], r.halo[2]), this.haloUniforms.uGrow.value = Math.max(1, r.look.width * .7), this.haloMesh && (this.haloMesh.visible = r.look.halo > 0), t.triggerRepaint();
	}
	stride() {
		return this.ribbons * this.points * 2 + 4;
	}
	allocate(e, t, n) {
		this.inkMesh && (this.scene.remove(this.inkMesh), this.inkMesh.geometry.dispose()), this.haloMesh && this.scene.remove(this.haloMesh), this.points = e, this.ribbons = t, this.capacity = n, this.written = 0, this.scratch = T(e);
		let r = this.stride(), i = n * r, a = new d(), o = (e, t, n, r = !1) => {
			let i = new h(t, n, r);
			i.setUsage(c), a.setAttribute(e, i);
		};
		o("position", new Float32Array(i * 3), 3), o("aTan", new Float32Array(i * 2), 2), o("aExt", new Float32Array(i * 4), 4), o("aMisc", new Float32Array(i * 2), 2), o("aCol", new Uint8Array(i * 4), 4, !0);
		let s = t * (e - 1) + 1, l = new Uint32Array(n * s * 6), f = 0, p = (e, t, n, r) => {
			l[f++] = e, l[f++] = t, l[f++] = n, l[f++] = t, l[f++] = r, l[f++] = n;
		};
		for (let i = 0; i < n; i++) {
			let n = i * r;
			for (let r = 0; r < t; r++) for (let t = 0; t < e - 1; t++) {
				let i = n + (r * e + t) * 2;
				p(i, i + 1, i + 2, i + 3);
			}
			let a = n + t * e * 2;
			p(a, a + 1, a + 2, a + 3);
		}
		a.setIndex(new h(l, 1)), this.haloMesh = new u(a, this.halo), this.inkMesh = new u(a, this.ink);
		for (let e of [this.haloMesh, this.inkMesh]) e.frustumCulled = !1, this.scene.add(e);
		this.haloMesh.renderOrder = 0, this.inkMesh.renderOrder = 1;
	}
	view(e) {
		let n = e.getCanvas(), r = e.getCenter(), i = e.project(r), a = this.toLocal(r.lng, r.lat);
		return {
			width: n.clientWidth || n.width,
			height: n.clientHeight || n.height,
			cx: i.x,
			cy: i.y,
			pitch: e.getPitch(),
			bearing: e.getBearing(),
			fov: e.getVerticalFieldOfView() * Math.PI / 180,
			mpp: t(this.home[1], e.getZoom()),
			ox: a[0],
			oy: a[1]
		};
	}
	write(e, t, n) {
		let r = this.inkMesh.geometry, i = r.getAttribute("position").array, a = r.getAttribute("aTan").array, o = r.getAttribute("aExt").array, s = r.getAttribute("aMisc").array, c = r.getAttribute("aCol").array, l = this.points, u = t.n - 1, d = e * this.stride(), f = (e, t, r, l, u, d, f, p, m, h, g, _, v, y, b) => {
			i[e * 3] = t, i[e * 3 + 1] = r, i[e * 3 + 2] = n, a[e * 2] = l, a[e * 2 + 1] = u, o[e * 4] = d, o[e * 4 + 1] = f, o[e * 4 + 2] = p, o[e * 4 + 3] = m, s[e * 2] = h, s[e * 2 + 1] = g, c[e * 4] = Math.round(_ * 255), c[e * 4 + 1] = Math.round(v * 255), c[e * 4 + 2] = Math.round(y * 255), c[e * 4 + 3] = Math.round(Math.min(1, Math.max(0, b)) * 255);
		};
		for (let e = 0; e < this.ribbons; e++) {
			let n = e === 1, r = !n || t.side > 0;
			for (let i = 0; i < l; i++) {
				let a = Math.min(i, u), o = Math.max(0, a - 1), s = Math.min(u, a + 1), c = t.x[o] - t.x[s], p = t.y[o] - t.y[s], m = Math.hypot(c, p);
				m > 1e-6 ? (c /= m, p /= m) : (c = t.dx, p = t.dy);
				let h = r ? t.hw[a] * (n ? t.side : 1) : 0, g = r ? t.a[a] * (n ? t.sideAlpha : t.inkShare) : 0, _ = d + (e * l + i) * 2, v = a / u, y = n ? t.tr : t.r, b = n ? t.tg : t.g, x = n ? t.tb : t.b, S = n ? t.sideShift : 0;
				f(_, t.x[a], t.y[a], c, p, 1, 0, h, S, v, t.dashes, y, b, x, g), f(_ + 1, t.x[a], t.y[a], c, p, -1, 0, h, S, v, t.dashes, y, b, x, g);
			}
		}
		let p = d + this.ribbons * l * 2, m = t.dot > 0 ? t.dotAlpha : 0, h = 1 - t.inkShare;
		for (let e = 0; e < 4; e++) f(p + e, t.x[0], t.y[0], t.dx, t.dy, e & 1 ? 1 : -1, e & 2 ? 1 : -1, t.dot, 0, 0, 0, t.r + (t.tr - t.r) * h, t.g + (t.tg - t.g) * h, t.b + (t.tb - t.b) * h, m);
	}
	render(t, n) {
		let s = this.map, c = this.inkMesh, l = this.setup;
		if (!this.renderer || !c || !s || !l || !this.toLocal || s.getZoom() < this.look.minZoom || this.hidden() || (this.shared.uFade.value = this.fadeNow(), this.shared.uFade.value < 1 && s.triggerRepaint(), n.defaultProjectionData.projectionTransition > .01)) return;
		if (this.look.quality === "auto" && e("auto", a(s)) !== this.level) {
			this.build();
			return;
		}
		let u = this.view(s);
		if (!(u.width > 0) || !(u.height > 0)) return;
		let d = r() ? i() : i() - this.start, f = this.still && !r() ? 0 : d - this.look.startAt, p = (s.queryTerrainElevation?.(s.getCenter()) ?? 0) + this.look.height, m = 0, h = (e) => {
			m < this.capacity && this.write(m++, e, p);
		}, g = this.field, _ = !!this.look.grid && this.look.mode !== "still";
		g ? this.arrows() ? D(l, g, u, f, h, this.scratch) : w(l, g, u, f, h, this.scratch) : _ || (this.arrows() ? S(l, u, h, this.scratch) : E(l, u, f, h, this.scratch));
		let y = this.stride(), b = this.ribbons * (this.points - 1) + 1;
		for (let e of [
			"position",
			"aTan",
			"aExt",
			"aMisc",
			"aCol"
		]) {
			let t = c.geometry.getAttribute(e);
			t.clearUpdateRanges(), t.addUpdateRange(0, Math.max(m, 1) * y * t.itemSize), t.needsUpdate = !0;
		}
		c.geometry.setDrawRange(0, m * b * 6), this.written = m, this.shared.uViewport.value.set(t.drawingBufferWidth, t.drawingBufferHeight), this.shared.uPx.value = t.drawingBufferWidth / u.width, this.shared.uStep.value = Math.max(.01, u.mpp * 8);
		{
			let e = o(s);
			if (e) {
				let [t, n] = this.toLocal(e.centre[0], e.centre[1]);
				this.shared.uDiscC.value.set(t, n), this.shared.uDiscR.value = e.radius;
			} else this.shared.uDiscR.value = 0;
		}
		m > 0 && v(this.renderer, this.scene, this.camera, n, this.origin), this.moving() && x(s);
	}
	get drawn() {
		return this.written;
	}
};
export { M as WindFlowLayer };
