import { n as e } from "./sun-disc-L02UO6Jz.js";
import { Dn as t, On as n, Vt as r, b as i, nr as a, x as o, y as s, zt as c } from "./three.module-DNVJTf8V.js";
import { t as l } from "./layer-camera-C9k3Ox_L.js";
import { n as u, r as d, t as f } from "./renderers-BXDaajMb.js";
var p = "three:sun-disc", m = "\nvarying vec2 vAt;\nvarying float vUp;\nvoid main() {\n  vAt = uv * 2.0 - 1.0;\n  vUp = position.z;\n  // A direction, not a point: w = 0 puts it at infinity along the view. z just inside the far plane, behind every building.\n  vec4 c = projectionMatrix * vec4(position, 0.0);\n  gl_Position = vec4(c.xy, c.w * 0.99995, c.w);\n}", h = "\nuniform vec3 uColor;\nvarying vec2 vAt;\nvarying float vUp;\nvoid main() {\n  if (vUp < 0.0) discard;                       // under the flat horizon\n  float r = length(vAt), w = fwidth(r) * 1.5;\n  float a = 1.0 - smoothstep(1.0 - w, 1.0, r);  // the rim, one pixel and a half soft\n  if (a <= 0.0) discard;\n  gl_FragColor = vec4(uColor, a);\n}", g = (e) => {
	let t = parseInt(/^#[0-9a-f]{6}$/i.test(e) ? e.slice(1) : "ffefc2", 16);
	return new a((t >> 16 & 255) / 255, (t >> 8 & 255) / 255, (t & 255) / 255);
}, _ = class {
	id = p;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new t();
	camera = new o();
	origin = new c().makeScale(1, -1, 1);
	material = new n({
		vertexShader: m,
		fragmentShader: h,
		uniforms: { uColor: { value: g("") } },
		transparent: !0,
		depthTest: !0,
		depthWrite: !1,
		side: 2
	});
	mesh;
	constructor(e) {
		let t = new i();
		t.setAttribute("position", new s(/* @__PURE__ */ new Float32Array(12), 3)), t.setAttribute("uv", new s(new Float32Array([
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			1
		]), 2)), t.setIndex([
			0,
			1,
			2,
			0,
			2,
			3
		]), this.mesh = new r(t, this.material), this.mesh.frustumCulled = !1, this.mesh.visible = !1, this.scene.add(this.mesh), this.setColor(e);
	}
	setColor(e) {
		this.material.uniforms.uColor.value = g(e), this.map?.triggerRepaint();
	}
	setSun(t) {
		if (this.mesh.visible = !!t && t.visible, t && t.visible) {
			let n = this.mesh.geometry.getAttribute("position");
			e(t.azimuth, t.altitude).forEach((e, t) => n.setXYZ(t, e[0], e[1], e[2])), n.needsUpdate = !0;
		}
		this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = u(e, t);
	}
	onRemove() {
		f(this.scene), d(this.renderer), this.renderer = void 0;
	}
	render(e, t) {
		this.renderer && this.map && this.mesh.visible && (t.defaultProjectionData.projectionTransition > .01 || l(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { _ as SunDiscLayer };
