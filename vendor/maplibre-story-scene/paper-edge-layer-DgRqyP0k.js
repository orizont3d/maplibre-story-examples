import { n as e } from "./color-DryP4Bxa.js";
import { r as t, t as n } from "./paper-edge-DXLcH91r.js";
import { Cn as r, Dn as i, On as a, P as o, Vt as s, kt as c, nr as l, sn as u, tr as d, un as f, vn as p } from "./three.module-DNVJTf8V.js";
import { n as m, r as h } from "./renderers-B4sAkyYO.js";
import { n as g, s as _ } from "./paper-D2zh2vdh.js";
var v = [
	245,
	238,
	224
], y = "void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }", b = `
precision highp float; precision highp int;
uniform vec2 uFrame; uniform vec2 uCentre; uniform float uRadius; uniform float uSheet; uniform float uOpacity;
uniform uint uSeed; uniform sampler2D uPaper; uniform vec3 uTint; uniform float uTile;
${n}
void main() {
  vec2 p = gl_FragCoord.xy - uFrame * 0.5;
  float cover = (1.0 - peEdge(p)) * uOpacity;
  if (cover <= 0.001) discard;
  // The canvas is sRGB and the tile holds sRGB bytes: written as they are (no colour conversion on this quad).
  vec3 paper = texture2D(uPaper, gl_FragCoord.xy / uTile).rgb * uTint;
  gl_FragColor = vec4(paper, cover);
}`, x = class {
	id = "three:paper-edge";
	type = "custom";
	renderingMode = "2d";
	map;
	renderer;
	scene = new i();
	camera = new u(-1, 1, 1, -1, 0, 1);
	paper;
	seed = "";
	tile = 0;
	uniforms = {
		uFrame: { value: new d(1, 1) },
		uCentre: { value: new d(.5, .5) },
		uRadius: { value: .8 },
		uSheet: { value: 0 },
		uOpacity: { value: 1 },
		uSeed: { value: 0 },
		uPaper: { value: null },
		uTint: { value: new l(1, 1, 1) },
		uTile: { value: 512 }
	};
	constructor(e) {
		let t = new s(new f(2, 2), new a({
			vertexShader: y,
			fragmentShader: b,
			uniforms: this.uniforms,
			transparent: !0,
			depthTest: !1,
			depthWrite: !1
		}));
		t.frustumCulled = !1, this.scene.add(t), this.set(e);
	}
	set(t) {
		let n = this.uniforms;
		n.uCentre.value.set(t.cx, 1 - t.cy), n.uRadius.value = t.radius, n.uSheet.value = +(t.shape === "sheet"), n.uOpacity.value = t.opacity;
		let r = t.color ? e(t.color) : null;
		n.uTint.value.set(r ? r[0] / v[0] : 1, r ? r[1] / v[1] : 1, r ? r[2] / v[2] : 1), t.seed !== this.seed && (this.seed = t.seed, n.uSeed.value = _(t.seed) >>> 0, this.tile = 0), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = m(e, t);
	}
	onRemove() {
		this.paper?.dispose(), this.paper = void 0, this.tile = 0, h(this.renderer), this.renderer = void 0;
	}
	render(e, n) {
		let i = this.map, a = this.renderer;
		if (!i || !a || this.uniforms.uOpacity.value <= 0 || n.defaultProjectionData.projectionTransition > .01) return;
		let s = i.getCanvas();
		this.uniforms.uFrame.value.set(s.width, s.height);
		let l = t(s.width);
		l !== this.tile && (this.tile = l, this.paper?.dispose(), this.paper = new o(new Uint8Array(g(this.uniforms.uSeed.value, l).buffer), l, l, p), this.paper.wrapS = this.paper.wrapT = r, this.paper.magFilter = this.paper.minFilter = c, this.paper.needsUpdate = !0, this.uniforms.uPaper.value = this.paper, this.uniforms.uTile.value = l), a.resetState(), a.setViewport(0, 0, s.width, s.height), a.render(this.scene, this.camera);
	}
};
export { x as PaperEdgeLayer };
