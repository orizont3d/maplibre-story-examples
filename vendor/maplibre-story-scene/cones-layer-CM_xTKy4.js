import { Sr as e, br as t, xr as n, yr as r } from "./fx-BVC9kUCe.js";
import { m as i } from "./streets-CRbaab_m.js";
import { r as a, t as o } from "./tiles-bIZonZFb.js";
import { D as s, Dn as c, Ht as l, On as u, T as d, ct as f, dt as p, j as m, k as h, ot as g, x as _, zt as v } from "./three.module-DNVJTf8V.js";
import { r as y, t as b } from "./layer-camera-Bt6SLn8n.js";
import { n as x, r as S } from "./renderers-B4sAkyYO.js";
import { n as C } from "./BufferGeometryUtils-CAH3mnWo.js";
var w = "\nattribute float aShade;\nvarying float vLight;\nvoid main() {\n  vec3 n = normalize(mat3(instanceMatrix) * normal);\n  // A soft light from high in the south-west, no outlines: the cone reads by its two halves.\n  vLight = (0.78 + 0.22 * max(dot(n, normalize(vec3(-0.5, -0.6, 0.65))), 0.0)) * aShade;\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);\n}", T = "\nuniform vec3 uColor;\nvarying float vLight;\nvoid main() { gl_FragColor = vec4(uColor * vLight, 1.0); }", E = /* @__PURE__ */ new Set(["wood", "forest"]), D = 13;
function O() {
	let e = new g(.45, 1), t = e.getAttribute("position");
	for (let e = 0; e < t.count; e++) {
		let n = t.getX(e), r = t.getY(e), i = t.getZ(e), a = 1 + .12 * Math.sin(n * 9.1 + r * 5.3) * Math.cos(i * 7.7);
		t.setXYZ(e, n * a, r * a, i * a * 1.1);
	}
	e.translate(0, 0, .55), e.computeVertexNormals();
	let n = new m(.05, .07, .25, 5).rotateX(Math.PI / 2).translate(0, 0, .12);
	return C([e.toNonIndexed(), n.toNonIndexed()]);
}
var k = class {
	id = "three:cones";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new c();
	camera = new _();
	origin = new v();
	cones;
	shadows;
	list = [];
	uniforms = { uColor: { value: new s(r.color) } };
	coneMat = new u({
		vertexShader: w,
		fragmentShader: T,
		uniforms: this.uniforms
	});
	shadowMat = new l({
		color: "#1d2416",
		transparent: !0,
		opacity: 0,
		depthWrite: !1
	});
	look;
	sun = {
		azimuth: 180,
		altitude: 30
	};
	lastKey = "";
	constructor(e) {
		this.look = e;
	}
	setLook(e) {
		let t = e.spacing !== this.look.spacing || e.max !== this.look.max || e.height !== this.look.height || e.radius !== this.look.radius || e.shape !== this.look.shape || e.maxAltitude !== this.look.maxAltitude || e.maxSlope !== this.look.maxSlope;
		this.look = e, this.uniforms.uColor.value.set(e.color), t ? (this.lastKey = "", this.rebuild()) : this.placeShadows(), this.map?.triggerRepaint();
	}
	setSun(e, t) {
		this.sun = {
			azimuth: e,
			altitude: t
		}, this.placeShadows(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = x(e, t), this.uniforms.uColor.value.set(this.look.color), e.on("idle", this.rebuild), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.rebuild);
		for (let e of [this.cones, this.shadows]) e?.geometry.dispose();
		this.coneMat.dispose(), this.shadowMat.dispose(), S(this.renderer), this.renderer = void 0;
	}
	rebuild = () => {
		let n = this.map;
		if (!n) return;
		let r = i(n);
		if (!r || n.getZoom() < D) {
			this.cones && (this.cones.visible = !1), this.shadows && (this.shadows.visible = !1);
			return;
		}
		let s = n.getCenter(), c = `${s.lng.toFixed(3)},${s.lat.toFixed(3)},${Math.floor(n.getZoom())}`;
		if (c === this.lastKey && this.cones) {
			this.cones.visible = !0, this.shadows && (this.shadows.visible = !0);
			return;
		}
		this.lastKey = c;
		let l = n.getBounds(), u = (l.getEast() - l.getWest()) * .15, d = (l.getNorth() - l.getSouth()) * .15, f = (e, t) => e > l.getWest() - u && e < l.getEast() + u && t > l.getSouth() - d && t < l.getNorth() + d, p = [];
		for (let e of ["landcover", "landuse"]) for (let t of o(n, r, e)) E.has(String(t.properties?.class ?? "")) && p.push(...a(t.geometry));
		let m = this.look, h = (e, t) => n.queryTerrainElevation?.([e, t]) ?? 0, g = 111320 * Math.cos(s.lat * Math.PI / 180), _ = m.maxAltitude > 0 || m.maxSlope > 0 ? (t, n) => f(t, n) && e(h(t, n), h(t + 10 / g, n), h(t, n + 10 / 110540), 10, m) : f, v = t(p, this.look.spacing, s.lat, _), b = (e) => (e.lng - s.lng) ** 2 + (e.lat - s.lat) ** 2;
		v.sort((e, t) => b(e) - b(t));
		let x = y(s, this.origin);
		this.list = v.slice(0, this.look.max).map((e) => {
			let [t, r] = x(e.lng, e.lat);
			return {
				...e,
				x: t,
				y: r,
				z: n.queryTerrainElevation?.([e.lng, e.lat]) ?? 0
			};
		}), this.build();
	};
	build() {
		for (let e of [this.cones, this.shadows]) e && (this.scene.remove(e), e.geometry.dispose());
		let e = this.list.length;
		if (!e) {
			this.cones = this.shadows = void 0, this.map?.triggerRepaint();
			return;
		}
		let t = this.look.shape === "round" ? O() : new h(1, 1, 7, 1).rotateX(Math.PI / 2).translate(0, 0, .5), n = new Float32Array(e);
		this.cones = new p(t, this.coneMat, e), this.shadows = new p(new d(1, 14), this.shadowMat, e);
		let r = new v(), { radius: i, height: a } = this.look;
		this.list.forEach((e, t) => {
			this.cones.setMatrixAt(t, r.makeTranslation(e.x, e.y, e.z).multiply(new v().makeScale(i * e.scale, i * e.scale, a * e.scale))), n[t] = .86 + .28 * ((e.scale - .7) / .6);
		}), t.setAttribute("aShade", new f(n, 1));
		for (let e of [this.cones, this.shadows]) e.frustumCulled = !1, e.instanceMatrix.needsUpdate = !0, this.scene.add(e);
		this.placeShadows();
	}
	placeShadows() {
		if (!this.shadows) return;
		let { radius: e, shadowLength: t, shadow: r } = this.look, i = n(this.sun.azimuth, this.sun.altitude, 1);
		this.shadowMat.opacity = r * i.strength, this.shadows.visible = this.shadowMat.opacity > .01;
		let a = Math.atan2(i.dy, i.dx), o = new v();
		this.list.forEach((n, r) => {
			let s = e * n.scale * t / 2;
			this.shadows.setMatrixAt(r, o.makeTranslation(n.x + i.dx * s, n.y + i.dy * s, n.z + .4).multiply(new v().makeRotationZ(a)).multiply(new v().makeScale(s + e * n.scale * .3, e * n.scale * .75, 1)));
		}), this.shadows.instanceMatrix.needsUpdate = !0;
	}
	render(e, t) {
		!this.renderer || !this.cones || !this.map || this.map.getZoom() < D || t.defaultProjectionData.projectionTransition > .01 || b(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { k as ConesLayer };
