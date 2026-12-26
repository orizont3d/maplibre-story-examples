import { c as e, i as t, n, o as r, r as i } from "./season-wind-CFl5JX6b.js";
import { t as a } from "./motion-jNm3kfKg.js";
import { n as o, t as s } from "./anim-clock-CcNz7O9S.js";
import { i as c } from "./quality-D_gPlJE4.js";
import { D as l, Dn as u, On as d, Vt as f, b as p, x as m, y as h, zt as g } from "./three.module-DNVJTf8V.js";
import { r as _, t as v } from "./layer-camera-C9k3Ox_L.js";
import { n as y, r as b } from "./renderers-BXDaajMb.js";
var x = 10, S = "\nattribute vec4 aPart;   // offset (m), phase, height (m), speed factor\nattribute vec2 aRib;    // along the trail (0 head .. 1 tail), side (-1 .. 1)\nuniform float uR, uDist, uDir, uTrail, uWidth;\nvarying float vAlong;\nvarying float vSide;\nvarying float vFade;\nvoid main() {\n  float off = aPart.x;\n  float half_ = sqrt(max(0.0, uR * uR - off * off));\n  float period = 2.0 * half_ + 0.25 * uR;\n  float q = mod(aPart.y * period + uDist * aPart.w, period);\n  float s = q - half_;\n  float alive = q <= 2.0 * half_ ? 1.0 : 0.0;\n  float a = clamp(s - uTrail * aRib.x, -half_, half_);\n  // born and dying softly at the rim (25 m), shorter chords fainter at the edge of the disc\n  float rim = smoothstep(0.0, 25.0, s + half_) * smoothstep(0.0, 25.0, half_ - s);\n  vFade = alive * rim * smoothstep(0.0, 30.0, half_);\n  vec2 f = vec2(sin(uDir), cos(uDir));\n  vec2 r = vec2(cos(uDir), -sin(uDir));\n  float w = uWidth * mix(1.0, 0.35, aRib.x);\n  vec2 xy = f * a + r * (off + aRib.y * w);\n  vAlong = aRib.x;\n  vSide = aRib.y;\n  gl_Position = projectionMatrix * vec4(xy, aPart.z, 1.0);\n}", C = "\nuniform vec3 uHead, uTail;\nuniform float uOpacity;\nvarying float vAlong;\nvarying float vSide;\nvarying float vFade;\nvoid main() {\n  float core = exp(-vSide * vSide * 6.0);          // bright core, soft glow at the ribbon's sides\n  float tail = pow(1.0 - vAlong, 1.6);             // the trail fades behind the head\n  float a = uOpacity * vFade * core * tail;\n  if (a < 0.004) discard;\n  gl_FragColor = vec4(mix(uHead, uTail, vAlong) * a, a);\n}", w = class {
	id = "three:season-wind";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new u();
	camera = new m();
	origin = new g();
	mesh;
	mat = new d({
		vertexShader: S,
		fragmentShader: C,
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		blending: 5,
		blendSrc: 201,
		blendDst: 201,
		side: 2,
		uniforms: {
			uR: { value: 0 },
			uDist: { value: 0 },
			uDir: { value: 0 },
			uTrail: { value: 0 },
			uWidth: { value: 0 },
			uHead: { value: new l() },
			uTail: { value: new l() },
			uOpacity: { value: 0 }
		}
	});
	change = null;
	level = -1;
	frozenAt = null;
	look;
	disc;
	constructor(e, t) {
		this.look = e, this.disc = t;
	}
	setState(e, t, r) {
		let i = e.count !== this.look.count || e.seed !== this.look.seed || e.minHeight !== this.look.minHeight || e.maxHeight !== this.look.maxHeight || t.radius !== this.disc.radius || t.centre[0] !== this.disc.centre[0] || t.centre[1] !== this.disc.centre[1];
		this.look = e, this.disc = t, this.change = n(this.change, r, s(), e.blend), i && this.map && this.build(), this.map?.triggerRepaint();
	}
	setFirst(e) {
		this.change = n(null, e, s(), 0);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = y(e, t), this.build();
	}
	onRemove() {
		this.clear(), this.mat.dispose(), b(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	clear() {
		this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0);
	}
	build() {
		this.clear(), _(this.disc.centre, this.origin), this.level = c(this.map);
		let e = this.radius(), t = r(i(this.look.count, this.level), e, this.look), n = new Float32Array(t.length * 22 * 4), a = new Float32Array(t.length * 22 * 2), o = [];
		t.forEach((e, t) => {
			for (let r = 0; r <= x; r++) for (let i = 0; i < 2; i++) {
				let o = t * 22 + r * 2 + i;
				n.set([
					e.offset,
					e.phase,
					e.height,
					e.speed
				], o * 4), a.set([r / x, i ? 1 : -1], o * 2);
			}
			for (let e = 0; e < x; e++) {
				let n = t * 22 + e * 2;
				o.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
			}
		});
		let s = new p();
		s.setAttribute("position", new h(new Float32Array(t.length * 22 * 3), 3)), s.setAttribute("aPart", new h(n, 4)), s.setAttribute("aRib", new h(a, 2)), s.setIndex(o), this.mesh = new f(s, this.mat), this.mesh.frustumCulled = !1, this.scene.add(this.mesh);
	}
	radius() {
		return this.disc.radius * (1 - this.look.inset);
	}
	render(n, r) {
		if (!this.renderer || !this.mesh || !this.change || !this.map) return;
		!o() && c(this.map) !== this.level && this.build();
		let i = s();
		!o() && a() ? (this.frozenAt ??= i, i = this.frozenAt) : this.frozenAt = null;
		let l = e(this.change, i), u = i < this.change.at + this.change.blend;
		if (l.opacity <= .001) {
			u && this.map.triggerRepaint();
			return;
		}
		let d = this.mat.uniforms;
		d.uR.value = this.radius(), d.uDist.value = t(this.change, i), d.uDir.value = l.toDeg * Math.PI / 180, d.uTrail.value = this.look.trail, d.uWidth.value = this.look.width, d.uHead.value.setRGB(l.head[0], l.head[1], l.head[2]), d.uTail.value.setRGB(l.tail[0], l.tail[1], l.tail[2]), d.uOpacity.value = l.opacity, v(this.renderer, this.scene, this.camera, r, this.origin), this.frozenAt === null && this.map.triggerRepaint();
	}
};
export { w as SeasonWindLayer };
