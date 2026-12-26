import { n as e, r as t } from "./flight-fireflies-BlBIcEwg.js";
import { t as n } from "./motion-jNm3kfKg.js";
import { t as r } from "./anim-clock-CcNz7O9S.js";
import { o as i } from "./car-lanes-Bi9-HDQn.js";
import { D as a, Dn as o, On as s, b as c, fn as l, x as u, y as d, zt as f } from "./three.module-DNVJTf8V.js";
import { r as p, t as m } from "./layer-camera-C9k3Ox_L.js";
import { n as h, r as g } from "./renderers-BXDaajMb.js";
import { t as _ } from "./frame-cap-CHsbSzOC.js";
var v = "\nuniform float uTime; uniform float uSize; uniform float uPixelRatio;\nattribute float aScale; attribute float aPhase; attribute float aAlpha;\nvarying float vGlow;\nvoid main() {\n  gl_Position = projectionMatrix * vec4(position, 1.0);\n  gl_PointSize = uSize * aScale * uPixelRatio;\n  vGlow = aAlpha * (1.0 + 0.1 * sin(uTime * (0.9 + 0.3 * aScale) + aPhase));\n}", y = "\nuniform vec3 uColor; uniform float uAlpha; varying float vGlow;\nvoid main() {\n  float d = distance(gl_PointCoord, vec2(0.5)) * 2.0;\n  float strength = pow(max(0.0, 1.0 - d), 4.0) + 0.9 * pow(max(0.0, 1.0 - d), 1.5);\n  gl_FragColor = vec4(uColor * strength * vGlow * uAlpha, strength * vGlow * uAlpha);\n}", b = class {
	id = "three:flight-fireflies";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new o();
	camera = new u();
	origin = new f();
	points;
	tracks = [];
	still = n();
	uniforms = {
		uTime: { value: 0 },
		uSize: { value: 16 },
		uPixelRatio: { value: 1 },
		uColor: { value: new a() },
		uAlpha: { value: .8 }
	};
	mat = new s({
		vertexShader: v,
		fragmentShader: y,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		depthTest: !1,
		blending: 2
	});
	look;
	source;
	timer = 0;
	constructor(e, t) {
		this.source = e, this.look = t;
		let n = new c();
		n.setAttribute("position", new d(new Float32Array(t.max * 3), 3)), n.setAttribute("aScale", new d(new Float32Array(t.max), 1)), n.setAttribute("aPhase", new d(new Float32Array(t.max), 1)), n.setAttribute("aAlpha", new d(new Float32Array(t.max), 1)), n.setDrawRange(0, 0), this.points = new l(n, this.mat), this.points.frustumCulled = !1, this.scene.add(this.points), this.setLook(t);
	}
	setLook(e) {
		this.look = e, this.uniforms.uSize.value = e.size, this.uniforms.uColor.value.set(e.color), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = h(e, t), e.on("moveend", this.build), e.on("sourcedata", this.soon), this.build();
	}
	onRemove() {
		this.map?.off("moveend", this.build), this.map?.off("sourcedata", this.soon), clearTimeout(this.timer), this.points.geometry.dispose(), this.mat.dispose(), g(this.renderer), this.renderer = void 0;
	}
	soon = (e) => {
		e.sourceId === this.source && (clearTimeout(this.timer), this.timer = window.setTimeout(this.build, 250));
	};
	build = () => {
		this.buildAsync();
	};
	async buildAsync() {
		let e = this.map;
		if (!e || !e.getSource(this.source)) return;
		let n = e.getSource(this.source), r = [];
		try {
			let e = n.getData ? await n.getData() : null;
			e?.features?.length && (r = e.features);
		} catch {}
		let a = !r.length;
		if (a && (r = e.querySourceFeatures(this.source)), !this.map) return;
		let o = p(e.getCenter(), this.origin), s = /* @__PURE__ */ new Map();
		r.forEach((e, t) => {
			let n = e.geometry;
			(n.type === "LineString" ? [n.coordinates] : n.type === "MultiLineString" ? n.coordinates : []).forEach((n, r) => {
				if (n.length < 2) return;
				let i = String(e.properties?.id ?? `${t}:${r}`), o = s.get(i);
				(!o || a && n.length > o.length) && s.set(i, n);
			});
		}), this.tracks = [...s.entries()].map(([e, n]) => t(n.map(([e, t]) => o(e, t)), i(e))), e.triggerRepaint();
	}
	render(t, n) {
		let i = this.map;
		if (!this.renderer || !i || !this.tracks.length || n.defaultProjectionData.projectionTransition > .01) return;
		let a = this.still ? 0 : r(), o = 40075016.686 * Math.cos(i.getCenter().lat * Math.PI / 180) / (512 * 2 ** i.getZoom()), s = e(this.tracks, a, this.look, {
			n: 10,
			step: 2.5 * o
		}), c = this.points.geometry, l = c.getAttribute("position"), u = c.getAttribute("aScale"), d = c.getAttribute("aPhase"), f = c.getAttribute("aAlpha"), p = Math.min(s.length, l.count);
		for (let e = 0; e < p; e++) l.setXYZ(e, s[e].x, s[e].y, 30), u.setX(e, s[e].scale), d.setX(e, s[e].phase), f.setX(e, s[e].alpha);
		l.needsUpdate = !0, u.needsUpdate = !0, d.needsUpdate = !0, f.needsUpdate = !0, c.setDrawRange(0, p), this.uniforms.uTime.value = a, this.uniforms.uPixelRatio.value = i.getPixelRatio(), this.still || _(i), m(this.renderer, this.scene, this.camera, n, this.origin);
	}
};
export { b as FlightFirefliesLayer };
