import { t as e } from "./motion-jNm3kfKg.js";
import { n as t, t as n } from "./anim-clock-CcNz7O9S.js";
import { Dn as r, On as i, Vt as a, ct as o, lt as s, v as c, x as l, zt as u } from "./three.module-DNVJTf8V.js";
import { r as d, t as f } from "./layer-camera-C9k3Ox_L.js";
import { n as p, r as m } from "./renderers-BXDaajMb.js";
import { a as h, i as g, n as _, r as v, t as y } from "./sound-city-Dy5qjFNj.js";
var b = "\nattribute vec2 aXY;\nattribute float aBase;\nattribute float aRise;\nattribute float aPhase;\nattribute float aDepth;\nattribute vec3 aColor;\nuniform float uSize;\nuniform float uTime;\nuniform float uBeat;\nuniform float uHz;\nvarying vec3 vColor;\nvarying float vShade;\nvoid main() {\n  float k = 1.0 + uBeat * aDepth * sin(6.28318530718 * (uHz * uTime + aPhase));\n  float h = max(0.0, aRise * k);\n  vec3 p = vec3(aXY + position.xy * uSize, aBase + position.z * h);\n  vColor = aColor;\n  vShade = normal.z > 0.5 ? 1.0 : (abs(normal.x) > 0.5 ? 0.78 : 0.66);\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", x = "\nuniform float uOpacity;\nvarying vec3 vColor;\nvarying float vShade;\nvoid main() { gl_FragColor = vec4(vColor * vShade, uOpacity); }", S = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new r();
	camera = new l();
	origin = new u();
	mesh;
	geom;
	cells = [];
	builtAt = null;
	hour = NaN;
	uniforms = {
		uSize: { value: 19.5 },
		uTime: { value: 0 },
		uBeat: { value: 0 },
		uHz: { value: .5 },
		uOpacity: { value: .88 }
	};
	material = new i({
		vertexShader: b,
		fragmentShader: x,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !0
	});
	still = e();
	onMove = () => this.maybeRebuild();
	grid;
	look;
	hourOf;
	constructor(e, t, n, r = "three:sound-city") {
		this.grid = e, this.look = t, this.hourOf = n, this.id = r;
	}
	setLook(e) {
		let t = e.radius !== this.look.radius || e.ground !== this.look.ground || e.footprint !== this.look.footprint;
		this.look = e, this.hour = NaN, t ? this.build() : this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = p(e, t), e.on("moveend", this.onMove), this.build();
	}
	onRemove() {
		this.map?.off("moveend", this.onMove), this.geom?.dispose(), this.material.dispose(), m(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	maybeRebuild() {
		let e = this.map;
		if (!e || !this.builtAt) {
			this.build();
			return;
		}
		let t = e.getCenter(), [n, r] = g(this.grid, t.lng, t.lat);
		(Math.hypot(n - this.builtAt[0], r - this.builtAt[1]) > this.look.radius / 3 || e.getTerrain()) && this.build();
	}
	build() {
		let e = this.map, t = this.grid;
		if (!e) return;
		this.mesh &&= (this.scene.remove(this.mesh), this.geom?.dispose(), void 0);
		let n = e.getCenter(), [r, i] = g(t, n.lng, n.lat);
		if (this.builtAt = [r, i], this.cells = h(t, this.look, r, i), this.hour = NaN, !this.cells.length) {
			e.triggerRepaint();
			return;
		}
		let l = d(n, this.origin), u = this.cells.length, f = new Float32Array(u * 2), p = new Float32Array(u), m = new Float32Array(u);
		this.cells.forEach((n, r) => {
			let i = t.origin[0] + (t.i[n] + .5) * t.cell / t.kx, a = t.origin[1] + (t.j[n] + .5) * t.cell / t.ky, [o, s] = l(i, a);
			f[r * 2] = o, f[r * 2 + 1] = s, p[r] = (e.queryTerrainElevation?.([i, a]) ?? 0) + Math.max(0, t.roof[n]), m[r] = v(t.i[n], t.j[n]);
		});
		let _ = new c(1, 1, 1);
		_.translate(0, 0, .5);
		let y = new s();
		y.index = _.index, y.setAttribute("position", _.getAttribute("position")), y.setAttribute("normal", _.getAttribute("normal")), y.setAttribute("aXY", new o(f, 2)), y.setAttribute("aBase", new o(p, 1)), y.setAttribute("aPhase", new o(m, 1)), y.setAttribute("aRise", new o(new Float32Array(u), 1)), y.setAttribute("aDepth", new o(new Float32Array(u), 1)), y.setAttribute("aColor", new o(new Float32Array(u * 3), 3)), y.instanceCount = u, this.geom = y, this.mesh = new a(y, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh), e.triggerRepaint();
	}
	levels(e) {
		if (!this.geom || e === this.hour) return;
		this.hour = e;
		let { db: t, rise: n, rgb: r } = _(this.grid, this.cells, e, this.look), i = this.geom.getAttribute("aDepth");
		i.array.set(t.map((e) => y(e, this.look.floorDb)));
		let a = this.geom.getAttribute("aRise"), o = this.geom.getAttribute("aColor");
		a.array.set(n), o.array.set(r), i.needsUpdate = !0, a.needsUpdate = !0, o.needsUpdate = !0;
	}
	render(e, r) {
		let i = this.map;
		if (!this.renderer || !this.mesh || !i || i.getZoom() < this.look.minZoom || r.defaultProjectionData.projectionTransition > .01) return;
		this.levels(this.hourOf());
		let a = this.look.beat > 0 && (!this.still || t());
		this.uniforms.uSize.value = this.grid.cell * this.look.footprint, this.uniforms.uBeat.value = a ? this.look.beat : 0, this.uniforms.uHz.value = this.look.beatHz, this.uniforms.uTime.value = a ? n() : 0, this.uniforms.uOpacity.value = this.look.opacity, this.material.transparent = this.look.opacity < 1, f(this.renderer, this.scene, this.camera, r, this.origin), a && i.triggerRepaint();
	}
};
export { S as SoundCityLayer };
