import { t as e } from "./globe-math-DRWM7NY1.js";
import { m as t } from "./streets-COKJua5V.js";
import { n, t as r } from "./tiles-CBZffu1U.js";
import { D as i, Dn as a, On as o, Vt as s, b as c, nr as l, tr as u, un as d, v as f, x as p, y as m, zt as h } from "./three.module-C7XI1S4k.js";
import { a as g, c as _ } from "./park-ramp-CBweSM2h.js";
import { i as v, r as y, t as b } from "./layer-camera-Cjscubrl.js";
import { n as x } from "./BufferGeometryUtils-B4jGnrma.js";
import { n as S, t as C } from "./shared-renderer-G8R0rTtK.js";
var w = {
	floor: "#70757b",
	mark: "#eef1f4",
	wall: "#a8a49c",
	cap: "#c9c5bc",
	mouth: "#0c0f12",
	grass: "#5c9a4c",
	sign: "#1f5fbf"
};
function T(e, t, n, r, a) {
	let o = e.index ? e.toNonIndexed() : e;
	o.deleteAttribute("uv");
	let s = o.getAttribute("position");
	if (n) for (let e = 0; e < s.count; e++) s.setZ(e, s.getZ(e) - Math.max(0, Math.min(a, s.getX(e))) * r);
	o.computeVertexNormals();
	let c = new i(t), l = new Float32Array(s.count * 3);
	for (let e = 0; e < s.count; e++) l[e * 3] = c.r, l[e * 3 + 1] = c.g, l[e * 3 + 2] = c.b;
	return o.setAttribute("color", new m(l, 3)), o;
}
var E = (e, t, n, r, i, a) => new f(r - e, i - t, a - n).translate((e + r) / 2, (t + i) / 2, (n + a) / 2);
function D(e) {
	let t = w, n = e.width / 2, r = e.wall, i = e.length, a = i * e.slope, o = e.tunnel, s = 2.5, l = (t, n) => T(t, n, 1, e.slope, i), u = (t, n) => T(t, n, 0, e.slope, i), f = new d(i + o, 2 * n, 24, 1).translate((i + o) / 2, 0, 0), p = (e, n, r) => {
		let i = new d(2.2, .18).translate(-.6, 0, 0), a = new c().setAttribute("position", new m(new Float32Array([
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
		return a.setAttribute("normal", new m(new Float32Array([
			0,
			0,
			1,
			0,
			0,
			1,
			0,
			0,
			1
		]), 3)), a.setAttribute("uv", new m(/* @__PURE__ */ new Float32Array(6), 2)), [i, a].map((i) => l(i.rotateZ(r === 1 ? 0 : Math.PI).translate(e, n, .025), t.mark));
	}, h = [
		l(f, t.floor),
		l(new d(i - 1, .15, 12, 1).translate(i / 2 + .5, 0, .02), t.mark),
		...[-1, 1].map((e) => l(new d(i, .12, 12, 1).translate(i / 2, e * (n - .25), .02), t.mark)),
		...p(i * .3, -n / 2, 1),
		...p(i * .72, -n / 2, 1),
		...p(i * .3, n / 2, -1),
		...p(i * .72, n / 2, -1),
		...[-1, 1].map((o) => u(E(0, o * n, -a - .3, i + .3, o * (n + r), e.parapet), t.wall)),
		...[-1, 1].map((a) => u(E(-.05, a * (n - .05), e.parapet, i + .3, a * (n + r + .05), e.parapet + .08), t.cap)),
		u(E(i, -n - r, -a + s, i + .45, n + r, .35), t.wall),
		u(E(i + .45, -n, -a - .1, i + .5, n, -a + s), t.mouth),
		u(E(i + .45, -n - r - .4, 0, i + o, n + r + .4, .3), t.wall),
		u(E(i + .6, -n - r - .3, .3, i + o, n + r + .3, .42), t.grass),
		u(E(-1.6, -n - r - 1.05, 0, -1.48, -n - r - .93, 2.2), t.cap),
		u(E(-1.66, -n - r - 1.4, 2, -1.6, -n - r - .6, 2.8), t.sign),
		u(E(-1.7, -n - r - 1.18, 2.15, -1.66, -n - r - 1.06, 2.65), t.mark),
		u(E(-1.7, -n - r - 1.06, 2.55, -1.66, -n - r - .84, 2.65), t.mark),
		u(E(-1.7, -n - r - 1.06, 2.36, -1.66, -n - r - .84, 2.46), t.mark),
		u(E(-1.7, -n - r - .88, 2.46, -1.66, -n - r - .8, 2.55), t.mark)
	];
	return x(h.map((e) => (e.getAttribute("normal") || e.computeVertexNormals(), e)));
}
var O = "varying vec3 vC; varying vec3 vN; varying vec3 vW;\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vC = color; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }", k = "uniform vec3 uCam; uniform vec3 uSun; uniform vec3 uO; uniform vec2 uDir; uniform vec2 uHole;\nvarying vec3 vC; varying vec3 vN; varying vec3 vW;\nvoid main() {\n  // under the ground: only through the open trench (x in [0, length], |y| <= half width with the walls)\n  if (vW.z < uO.z - 0.02) {\n    float k = (uCam.z - uO.z) / max(uCam.z - vW.z, 1e-4);\n    vec2 q = uCam.xy + (vW.xy - uCam.xy) * k - uO.xy;\n    vec2 r = vec2(dot(q, uDir), dot(q, vec2(-uDir.y, uDir.x)));\n    if (r.x < -0.05 || r.x > uHole.x || abs(r.y) > uHole.y) discard;\n  }\n  vec3 N = normalize(vN);\n  float deep = clamp((uO.z - vW.z) / 4.0, 0.0, 1.0);\n  vec3 col = vC * (0.95 * max(dot(N, uSun), 0.0) * (1.0 - 0.6 * deep) + mix(0.55, 0.3, deep));\n  gl_FragColor = vec4(col, 1.0);\n  #include <colorspace_fragment>\n}", A = class {
	id = "three:park-ramp";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	gl;
	scene = new a();
	camera = new p();
	origin = new h();
	mesh;
	plan = null;
	mat = new o({
		vertexShader: O,
		fragmentShader: k,
		vertexColors: !0,
		uniforms: {
			uCam: { value: new l(0, -60, 40) },
			uSun: { value: new l(.3, -.4, .86).normalize() },
			uO: { value: new l() },
			uDir: { value: new u(1, 0) },
			uHole: { value: new u(1, 1) }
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
		this.map?.off("idle", this.find), _(null), this.mesh?.geometry.dispose(), this.mat.dispose(), C(this.gl), this.renderer = void 0, this.gl = void 0;
	}
	find = () => {
		let e = this.map;
		if (!e) return;
		let i = t(e);
		if (!i) return;
		let a = [];
		for (let t of r(e, i, "transportation")) {
			let e = String(t.properties?.class ?? "");
			if (t.properties?.brunnel !== "tunnel") for (let r of n(t.geometry)) r.length >= 2 && a.push({
				cls: e,
				coords: r
			});
		}
		let o = g(this.polys, a, this.look);
		o && o.key !== this.plan?.key && (this.plan = o, this.mesh && (this.scene.remove(this.mesh), this.mesh.geometry.dispose()), this.mesh = new s(D(o), this.mat), this.mesh.frustumCulled = !1, this.mesh.rotation.set(0, 0, o.angle), this.scene.add(this.mesh), y(o.at, this.origin), this.mat.uniforms.uDir.value.set(Math.cos(o.angle), Math.sin(o.angle)), this.mat.uniforms.uHole.value.set(o.length, o.width / 2 + o.wall), _(o), e.triggerRepaint());
	};
	render(t, n) {
		let r = this.map, i = this.plan;
		if (!this.renderer || !r || !i || !this.mesh || n.defaultProjectionData.projectionTransition > .01) return;
		let a = r.queryTerrainElevation?.(i.at) ?? 0;
		this.mesh.position.set(0, 0, a), this.mesh.updateMatrixWorld(!0), this.mat.uniforms.uO.value.set(0, 0, a), v(this.camera, n, this.origin), this.mat.uniforms.uCam.value.set(...e(this.camera.projectionMatrixInverse.elements)), b(this.renderer, this.scene, this.camera, n, this.origin);
	}
};
export { A as ParkRampLayer, w as RAMP_COLORS, D as rampStructure };
