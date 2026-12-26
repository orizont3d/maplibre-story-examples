import { t as e } from "./globe-math-DRWM7NY1.js";
import { m as t } from "./streets-8PL3bRzj.js";
import { n, t as r } from "./tiles-CBZffu1U.js";
import { a as i, c as a } from "./park-ramp-CBweSM2h.js";
import { D as o, Dn as s, On as c, Vt as l, b as u, nr as d, tr as f, un as p, v as m, x as h, y as g, zt as _ } from "./three.module-DNVJTf8V.js";
import { i as v, r as y, t as b } from "./layer-camera-C9k3Ox_L.js";
import { n as x } from "./BufferGeometryUtils-CAH3mnWo.js";
import { n as S, t as C } from "./shared-renderer-Dbk1LU8Q.js";
var w = {
	floor: "#70757b",
	mark: "#eef1f4",
	wall: "#a8a49c",
	cap: "#c9c5bc",
	mouth: "#0c0f12",
	grass: "#5c9a4c",
	sign: "#1f5fbf"
};
function T(e, t, n, r, i) {
	let a = e.index ? e.toNonIndexed() : e;
	a.deleteAttribute("uv");
	let s = a.getAttribute("position");
	if (n) for (let e = 0; e < s.count; e++) s.setZ(e, s.getZ(e) - Math.max(0, Math.min(i, s.getX(e))) * r);
	a.computeVertexNormals();
	let c = new o(t), l = new Float32Array(s.count * 3);
	for (let e = 0; e < s.count; e++) l[e * 3] = c.r, l[e * 3 + 1] = c.g, l[e * 3 + 2] = c.b;
	return a.setAttribute("color", new g(l, 3)), a;
}
var E = (e, t, n, r, i, a) => new m(r - e, i - t, a - n).translate((e + r) / 2, (t + i) / 2, (n + a) / 2);
function D(e) {
	let t = w, n = e.width / 2, r = e.wall, i = e.length, a = i * e.slope, o = e.tunnel, s = 2.5, c = (t, n) => T(t, n, 1, e.slope, i), l = (t, n) => T(t, n, 0, e.slope, i), d = new p(i + o, 2 * n, 24, 1).translate((i + o) / 2, 0, 0), f = (e, n, r) => {
		let i = new p(2.2, .18).translate(-.6, 0, 0), a = new u().setAttribute("position", new g(new Float32Array([
			.5,
			-.45,
			0,
			1.4,
			0,
			0,
			.5,
			.45,
			0
		]), 3));
		return a.setAttribute("normal", new g(new Float32Array([
			0,
			0,
			1,
			0,
			0,
			1,
			0,
			0,
			1
		]), 3)), a.setAttribute("uv", new g(/* @__PURE__ */ new Float32Array(6), 2)), [i, a].map((i) => c(i.rotateZ(r === 1 ? 0 : Math.PI).translate(e, n, .025), t.mark));
	}, m = [
		c(d, t.floor),
		c(new p(i - 1, .15, 12, 1).translate(i / 2 + .5, 0, .02), t.mark),
		...[-1, 1].map((e) => c(new p(i, .12, 12, 1).translate(i / 2, e * (n - .25), .02), t.mark)),
		...f(i * .3, -n / 2, 1),
		...f(i * .72, -n / 2, 1),
		...f(i * .3, n / 2, -1),
		...f(i * .72, n / 2, -1),
		...[-1, 1].map((o) => l(E(0, o * n, -a - .3, i + .3, o * (n + r), e.parapet), t.wall)),
		...[-1, 1].map((a) => l(E(-.05, a * (n - .05), e.parapet, i + .3, a * (n + r + .05), e.parapet + .08), t.cap)),
		l(E(i, -n - r, -a + s, i + .45, n + r, .35), t.wall),
		l(E(i + .45, -n, -a - .1, i + .5, n, -a + s), t.mouth),
		l(E(i + .45, -n - r - .4, 0, i + o, n + r + .4, .3), t.wall),
		l(E(i + .6, -n - r - .3, .3, i + o, n + r + .3, .42), t.grass),
		l(E(-1.6, -n - r - 1.05, 0, -1.48, -n - r - .93, 2.2), t.cap),
		l(E(-1.66, -n - r - 1.4, 2, -1.6, -n - r - .6, 2.8), t.sign),
		l(E(-1.7, -n - r - 1.18, 2.15, -1.66, -n - r - 1.06, 2.65), t.mark),
		l(E(-1.7, -n - r - 1.06, 2.55, -1.66, -n - r - .84, 2.65), t.mark),
		l(E(-1.7, -n - r - 1.06, 2.36, -1.66, -n - r - .84, 2.46), t.mark),
		l(E(-1.7, -n - r - .88, 2.46, -1.66, -n - r - .8, 2.55), t.mark)
	];
	return x(m.map((e) => (e.getAttribute("normal") || e.computeVertexNormals(), e)));
}
var O = "varying vec3 vC; varying vec3 vN; varying vec3 vW;\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vC = color; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }", k = "uniform vec3 uCam; uniform vec3 uSun; uniform vec3 uO; uniform vec2 uDir; uniform vec2 uHole;\nvarying vec3 vC; varying vec3 vN; varying vec3 vW;\nvoid main() {\n  // under the ground: only through the open trench (x in [0, length], |y| <= half width with the walls)\n  if (vW.z < uO.z - 0.02) {\n    float k = (uCam.z - uO.z) / max(uCam.z - vW.z, 1e-4);\n    vec2 q = uCam.xy + (vW.xy - uCam.xy) * k - uO.xy;\n    vec2 r = vec2(dot(q, uDir), dot(q, vec2(-uDir.y, uDir.x)));\n    if (r.x < -0.05 || r.x > uHole.x || abs(r.y) > uHole.y) discard;\n  }\n  vec3 N = normalize(vN);\n  float deep = clamp((uO.z - vW.z) / 4.0, 0.0, 1.0);\n  vec3 col = vC * (0.95 * max(dot(N, uSun), 0.0) * (1.0 - 0.6 * deep) + mix(0.55, 0.3, deep));\n  gl_FragColor = vec4(col, 1.0);\n  #include <colorspace_fragment>\n}", A = class {
	id = "three:park-ramp";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	gl;
	scene = new s();
	camera = new h();
	origin = new _();
	mesh;
	plan = null;
	mat = new c({
		vertexShader: O,
		fragmentShader: k,
		vertexColors: !0,
		uniforms: {
			uCam: { value: new d(0, -60, 40) },
			uSun: { value: new d(.3, -.4, .86).normalize() },
			uO: { value: new d() },
			uDir: { value: new f(1, 0) },
			uHole: { value: new f(1, 1) }
		}
	});
	look;
	polys;
	constructor(e, t) {
		this.look = e, this.polys = t;
	}
	setLook(e) {
		this.look = e, this.find();
	}
	onAdd(e, t) {
		this.map = e, this.gl = t, this.renderer = S(e, t), e.on("idle", this.find), this.find();
	}
	onRemove() {
		this.map?.off("idle", this.find), a(null), this.mesh?.geometry.dispose(), this.mat.dispose(), C(this.gl), this.renderer = void 0, this.gl = void 0;
	}
	find = () => {
		let e = this.map;
		if (!e) return;
		let o = t(e);
		if (!o) return;
		let s = [];
		for (let t of r(e, o, "transportation")) {
			let e = String(t.properties?.class ?? "");
			if (t.properties?.brunnel !== "tunnel") for (let r of n(t.geometry)) r.length >= 2 && s.push({
				cls: e,
				coords: r
			});
		}
		let c = i(this.polys, s, this.look);
		c && c.key !== this.plan?.key && (this.plan = c, this.mesh && (this.scene.remove(this.mesh), this.mesh.geometry.dispose()), this.mesh = new l(D(c), this.mat), this.mesh.frustumCulled = !1, this.mesh.rotation.set(0, 0, c.angle), this.scene.add(this.mesh), y(c.at, this.origin), this.mat.uniforms.uDir.value.set(Math.cos(c.angle), Math.sin(c.angle)), this.mat.uniforms.uHole.value.set(c.length, c.width / 2 + c.wall), a(c), e.triggerRepaint());
	};
	render(t, n) {
		let r = this.map, i = this.plan;
		if (!this.renderer || !r || !i || !this.mesh || n.defaultProjectionData.projectionTransition > .01) return;
		let a = r.queryTerrainElevation?.(i.at) ?? 0;
		this.mesh.position.set(0, 0, a), this.mesh.updateMatrixWorld(!0), this.mat.uniforms.uO.value.set(0, 0, a), v(this.camera, n, this.origin), this.mat.uniforms.uCam.value.set(...e(this.camera.projectionMatrixInverse.elements)), b(this.renderer, this.scene, this.camera, n, this.origin);
	}
};
export { A as ParkRampLayer, w as RAMP_COLORS, D as rampStructure };
