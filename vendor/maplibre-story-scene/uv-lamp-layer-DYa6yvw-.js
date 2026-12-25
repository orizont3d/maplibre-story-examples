import { n as e } from "./uv-lamp-aU2BZf-3.js";
import { t } from "./motion-jNm3kfKg.js";
import { n, t as r } from "./anim-clock-CYCznRoQ.js";
import { D as i, Dn as a, On as o, Vt as s, sn as c, tr as l, un as u } from "./three.module-DNVJTf8V.js";
import { n as d, r as f } from "./renderers-B4sAkyYO.js";
import { t as p } from "./frame-cap-iHRzfy7X.js";
var m = "void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }", h = "\nuniform vec2 uLamp; uniform float uRadius; uniform float uDark; uniform vec3 uTint;\nvoid main() {\n  float d = distance(gl_FragCoord.xy, uLamp);\n  // Inside: a violet veil that leaves the lines readable; the edge softens over the last third; outside: dark.\n  float inside = 1.0 - smoothstep(uRadius * 0.66, uRadius, d);\n  vec3 colour = mix(vec3(0.0), uTint, inside);\n  float alpha = mix(uDark, 0.22, inside);\n  gl_FragColor = vec4(colour * alpha, alpha);\n}", g = class {
	id = "three:uv-lamp";
	type = "custom";
	renderingMode = "2d";
	map;
	renderer;
	scene = new a();
	camera = new c(-1, 1, 1, -1, 0, 1);
	uniforms = {
		uLamp: { value: new l() },
		uRadius: { value: 220 },
		uDark: { value: .82 },
		uTint: { value: new i("#7c4dff") }
	};
	look;
	pointer = null;
	still = t();
	quad;
	constructor(e) {
		this.look = e;
		let t = new s(new u(2, 2), new o({
			vertexShader: m,
			fragmentShader: h,
			uniforms: this.uniforms,
			transparent: !0,
			depthTest: !1,
			depthWrite: !1
		}));
		t.frustumCulled = !1, this.quad = t, this.scene.add(t), this.setLook(e);
	}
	setLook(e) {
		this.look = e, this.uniforms.uDark.value = e.dark, this.uniforms.uTint.value.set(e.tint), this.map?.triggerRepaint();
	}
	move = (e) => {
		this.pointer = [e.point.x, e.point.y], this.map?.triggerRepaint();
	};
	leave = () => {
		this.pointer = null, this.map?.triggerRepaint();
	};
	onAdd(e, t) {
		this.map = e, this.renderer = d(e, t), e.on("mousemove", this.move), e.getCanvas().addEventListener("mouseleave", this.leave);
	}
	onRemove() {
		this.map?.off("mousemove", this.move), this.map?.getCanvas().removeEventListener("mouseleave", this.leave), this.quad.geometry.dispose(), this.quad.material.dispose(), f(this.renderer), this.renderer = void 0;
	}
	render(t, i) {
		let a = this.map, o = this.renderer;
		if (!a || !o) return;
		let s = a.getPixelRatio(), c = a.getCanvas(), l = c.width, u = c.height, d = this.pointer && !n() ? this.pointer : [c.clientWidth / 2, c.clientHeight / 2];
		this.uniforms.uLamp.value.set(d[0] * s, u - d[1] * s);
		let f = this.still ? 0 : r();
		this.uniforms.uRadius.value = e(f, this.look) * s, o.resetState(), o.setViewport(0, 0, l, u), o.render(this.scene, this.camera), !this.still && this.look.breath > 0 && p(a);
	}
};
export { g as UvLampLayer };
