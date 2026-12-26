import { n as e } from "./flags--gwdGs9O.js";
import { t } from "./motion-jNm3kfKg.js";
import { n, t as r } from "./anim-clock-CcNz7O9S.js";
import { D as i, Dn as a, On as o, b as s, fn as c, tr as l, x as u, y as d, zt as f } from "./three.module-DNVJTf8V.js";
import { r as p, t as m } from "./layer-camera-C9k3Ox_L.js";
import { n as h, r as g } from "./renderers-BXDaajMb.js";
var _ = "\nattribute float aPhase;\nuniform float uTime;\nuniform float uLife;\nuniform float uMs;        // wind, m/s\nuniform vec2 uDown;       // the way the wind blows to, local frame\nuniform vec2 uViewport;\nvarying float vAlpha;\nvoid main() {\n  float a = fract(aPhase + uTime / uLife);\n  float rise = 14.0 * (1.0 - exp(-3.0 * a)) / (1.0 + uMs * 0.15);\n  float drift = uMs * uLife * a * 0.8;\n  float size = 2.0 + 10.0 * a;\n  // A little spread across the wind, by puff, so the plume is not a single line.\n  float side = (fract(aPhase * 7.31) - 0.5) * size * 0.6;\n  vec3 p = position + vec3(uDown * drift + vec2(-uDown.y, uDown.x) * side, rise);\n  vAlpha = min(1.0, a * 8.0) * (1.0 - a) * (1.0 - a);\n  vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n  vec4 t = projectionMatrix * modelViewMatrix * vec4(p + vec3(0.0, 0.0, size), 1.0);\n  float px = c.w > 0.0 && t.w > 0.0 ? length((t.xy / t.w - c.xy / c.w) * 0.5 * uViewport) : 0.0;\n  gl_PointSize = clamp(px, 1.0, 256.0);\n  gl_Position = c;\n}", v = "\nuniform vec3 uColor;\nuniform float uOpacity;\nvarying float vAlpha;\nvoid main() {\n  float r = length(gl_PointCoord - 0.5) * 2.0;\n  float a = uOpacity * vAlpha * (1.0 - smoothstep(0.3, 1.0, r));\n  if (a < 0.004) discard;\n  gl_FragColor = vec4(uColor, a);\n  #include <colorspace_fragment>\n}", y = class {
	id = "three:smoke";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new a();
	camera = new u();
	origin = new f();
	points;
	uniforms = {
		uTime: { value: 0 },
		uLife: { value: 9 },
		uMs: { value: 0 },
		uDown: { value: new l(1, 0) },
		uViewport: { value: new l(1, 1) },
		uColor: { value: new i("#d9d4cc") },
		uOpacity: { value: .55 }
	};
	material = new o({
		vertexShader: _,
		fragmentShader: v,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1
	});
	list;
	look;
	constructor(e, t) {
		this.list = e, this.look = t, this.apply();
	}
	setWind(t) {
		this.uniforms.uMs.value = Math.max(0, t?.kmh ?? 0) / 3.6;
		let n = t ? e(t.from) : 0;
		this.uniforms.uDown.value.set(Math.cos(n), Math.sin(n)), this.map?.triggerRepaint();
	}
	setLook(e) {
		let t = e.puffs !== this.look.puffs || e.height !== this.look.height;
		this.look = e, this.apply(), t && this.build(), this.map?.triggerRepaint();
	}
	apply() {
		this.uniforms.uLife.value = Math.max(1, this.look.life), this.uniforms.uColor.value.set(this.look.color || "#d9d4cc");
	}
	onAdd(e, t) {
		this.map = e, this.renderer = h(e, t), this.build();
	}
	onRemove() {
		this.points?.geometry.dispose(), this.material.dispose(), g(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = this.map;
		if (!e || !this.list.length) return;
		this.points && (this.scene.remove(this.points), this.points.geometry.dispose());
		let t = this.list[0], n = p({
			lng: t.lng,
			lat: t.lat
		}, this.origin), r = Math.max(1, Math.round(this.look.puffs)), i = this.list.length * r, a = new Float32Array(i * 3), o = new Float32Array(i);
		this.list.forEach((t, i) => {
			let [s, c] = n(t.lng, t.lat), l = (e.queryTerrainElevation?.([t.lng, t.lat]) ?? 0) + (t.h ?? this.look.height), u = i * .618034 % 1;
			for (let e = 0; e < r; e++) {
				let t = i * r + e;
				a.set([
					s,
					c,
					l
				], t * 3), o[t] = (u + e / r) % 1;
			}
		});
		let l = new s();
		l.setAttribute("position", new d(a, 3)), l.setAttribute("aPhase", new d(o, 1)), this.points = new c(l, this.material), this.points.frustumCulled = !1, this.scene.add(this.points), e.triggerRepaint();
	}
	still = t();
	frozen() {
		return this.still && !n();
	}
	render(e, t) {
		!this.renderer || !this.points || !this.map || this.map.getZoom() < 14 || t.defaultProjectionData.projectionTransition > .01 || (this.uniforms.uTime.value = this.frozen() ? 0 : r(), this.uniforms.uViewport.value.set(e.drawingBufferWidth, e.drawingBufferHeight), m(this.renderer, this.scene, this.camera, t, this.origin), this.frozen() || this.map.triggerRepaint());
	}
};
export { y as SmokeLayer };
