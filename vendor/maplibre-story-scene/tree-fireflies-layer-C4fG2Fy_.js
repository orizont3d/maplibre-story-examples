import { n as e } from "./tree-fireflies-DKFUsYYg.js";
import { t } from "./motion-jNm3kfKg.js";
import { t as n } from "./anim-clock-CcNz7O9S.js";
import { D as r, Dn as i, On as a, b as o, fn as s, x as c, y as l, zt as u } from "./three.module-DNVJTf8V.js";
import { i as d, r as f, t as p } from "./layer-camera-C9k3Ox_L.js";
import { n as m, r as h } from "./renderers-BXDaajMb.js";
import { t as g } from "./frame-cap-CHsbSzOC.js";
var _ = 15, v = "\nuniform float uTime; uniform float uSize; uniform float uPxPerM; uniform float uW0; uniform float uPulse; uniform float uPeriod; uniform float uMinPx; uniform float uMinPxModel; uniform float uPixelRatio;\nattribute float aScale; attribute float aGlow; attribute float aPhase;\nvarying float vGlow; varying float vWave;\nvoid main() {\n  // still: only the glow breathes, core/tree-fireflies.ts pulseAt\n  gl_Position = projectionMatrix * vec4(position, 1.0);\n  // the diameter in metres (about a crown), never under a floor in pixels: uMinPx a mapped tree, 5 px a model treetop\n  float floorPx = (aGlow > 0.99 ? uMinPx : uMinPxModel) * uPixelRatio;\n  gl_PointSize = max(floorPx, uSize * aScale * uPxPerM * (uW0 / max(gl_Position.w, 1e-6)));\n  // the wave alone goes to the fragment: the halo breathes by uPulse, the core by uPulseCore\n  vGlow = aGlow;\n  vWave = sin(6.2831853 * uTime / max(uPeriod, 0.5) + aPhase);\n}", y = "\nuniform vec3 uColor; uniform float uCore; uniform float uHalo; uniform float uPulse; uniform float uPulseCore; varying float vGlow; varying float vWave;\nvoid main() {\n  float d = distance(gl_PointCoord, vec2(0.5)) * 2.0;\n  float strength = uCore * (1.0 + uPulseCore * vWave) * pow(max(0.0, 1.0 - d), 10.0) + uHalo * (1.0 + uPulse * vWave) * pow(max(0.0, 1.0 - d), 3.0);\n  gl_FragColor = vec4(uColor * vGlow, strength * vGlow);\n}", b = class {
	id = "three:tree-fireflies";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new i();
	camera = new c();
	origin = new u();
	points;
	still = t();
	uniforms = {
		uTime: { value: 0 },
		uPulse: { value: .18 },
		uPeriod: { value: 4 },
		uMinPx: { value: 12 },
		uPixelRatio: { value: 1 },
		uCore: { value: 1 },
		uHalo: { value: .45 },
		uPulseCore: { value: .18 },
		uMinPxModel: { value: 5 },
		uSize: { value: 3 },
		uPxPerM: { value: 1 },
		uW0: { value: 1 },
		uColor: { value: new r() }
	};
	mat = new a({
		vertexShader: v,
		fragmentShader: y,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		blending: 2
	});
	timer = 0;
	sources;
	look;
	constructor(e, t) {
		this.sources = e, this.look = t, this.setLook(t);
	}
	setLook(e) {
		this.look = e, this.uniforms.uSize.value = e.size, this.uniforms.uPulse.value = e.pulse, this.uniforms.uPeriod.value = e.period, this.uniforms.uMinPx.value = e.minPx ?? 12, this.uniforms.uCore.value = e.core ?? 1, this.uniforms.uHalo.value = e.halo ?? .45, this.uniforms.uPulseCore.value = e.pulseCore ?? e.pulse, this.uniforms.uMinPxModel.value = e.minPxModel ?? 5, this.uniforms.uColor.value.set(e.color), this.build();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = m(e, t), e.on("moveend", this.build), e.on("sourcedata", this.soon), this.build();
	}
	onRemove() {
		this.map?.off("moveend", this.build), this.map?.off("sourcedata", this.soon), clearTimeout(this.timer), this.points?.geometry.dispose(), this.mat.dispose(), h(this.renderer), this.renderer = void 0;
	}
	soon = (e) => {
		e.sourceId && (e.sourceId === this.sources.osm || e.sourceId === this.sources.canopy) && (clearTimeout(this.timer), this.timer = window.setTimeout(this.build, 250));
	};
	build = () => {
		let t = this.map;
		if (!t) return;
		if (this.points &&= (this.scene.remove(this.points), this.points.geometry.dispose(), void 0), t.getZoom() < _) {
			t.triggerRepaint();
			return;
		}
		let n = f(t.getCenter(), this.origin), r = t.getBounds(), i = [], a = /* @__PURE__ */ new Set(), c = (e, o) => {
			if (e && t.getSource(e)) for (let s of t.querySourceFeatures(e, { sourceLayer: "trees" })) {
				if (s.geometry.type !== "Point") continue;
				let [e, c] = s.geometry.coordinates;
				if (!r.contains([e, c])) continue;
				let l = `${e.toFixed(6)},${c.toFixed(6)}`;
				if (a.has(l)) continue;
				a.add(l);
				let [u, d] = n(e, c), f = Number(s.properties?.h);
				i.push({
					x: u,
					y: d,
					z: t.queryTerrainElevation?.([e, c]) ?? 0,
					h: Number.isFinite(f) && f > 0 ? f : null,
					mapped: o
				});
			}
		};
		c(this.sources.osm, !0), c(this.sources.canopy, !1);
		let u = e(i, this.look);
		if (!u.length) {
			t.triggerRepaint();
			return;
		}
		let d = new o();
		d.setAttribute("position", new l(new Float32Array(u.flatMap((e) => [
			e.x,
			e.y,
			e.z
		])), 3)), d.setAttribute("aScale", new l(new Float32Array(u.map((e) => e.scale)), 1)), d.setAttribute("aGlow", new l(new Float32Array(u.map((e) => e.glow)), 1)), d.setAttribute("aPhase", new l(new Float32Array(u.map((e) => e.phase)), 1)), this.points = new s(d, this.mat), this.points.frustumCulled = !1, this.scene.add(this.points), t.triggerRepaint();
	};
	render(e, t) {
		let r = this.map;
		if (!this.renderer || !this.points || !r || t.defaultProjectionData.projectionTransition > .01) return;
		let i = d(this.camera, t, this.origin).elements;
		this.uniforms.uW0.value = i[15];
		let a = r.getCenter().lat;
		this.uniforms.uPxPerM.value = 512 * 2 ** r.getZoom() / (40075016.686 * Math.cos(a * Math.PI / 180)) * r.getPixelRatio(), this.uniforms.uPixelRatio.value = r.getPixelRatio(), this.uniforms.uTime.value = this.still ? 0 : n(), this.still || g(r), p(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { b as TreeFirefliesLayer };
