import { i as e } from "./title-pass-Bcdeef-f.js";
import { Dn as t, On as n, S as r, Vt as i, sn as a, un as o } from "./three.module-DNVJTf8V.js";
import { n as s, r as c } from "./renderers-B4sAkyYO.js";
var l = "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", u = "uniform sampler2D tex; uniform float uOpacity; varying vec2 vUv; void main() { vec4 c = texture2D(tex, vUv); gl_FragColor = vec4(c.rgb, c.a) * uOpacity; }";
function d(e, t, n, r) {
	e.clearRect(0, 0, t, n);
	let i = Math.round(r.size * n / .72);
	e.font = `700 ${i}px Fraunces, 'EB Garamond', Georgia, serif`, e.letterSpacing = `${(r.spacing * i).toFixed(1)}px`, e.textAlign = "center", e.textBaseline = "middle";
	let a = i * 1.9;
	e.fillStyle = "rgba(6, 10, 16, 0.62)", e.fillRect(0, n / 2 - a / 2, t, a), e.fillStyle = "#ffffff", e.fillText(r.text.toUpperCase(), t / 2, n / 2 + i * .04, t * .94);
}
var f = class {
	id = "look:title-pass";
	type = "custom";
	renderingMode = "2d";
	map;
	renderer;
	scene = new t();
	camera = new a(-1, 1, 1, -1, 0, 1);
	canvas = document.createElement("canvas");
	tex = new r(this.canvas);
	uniforms = {
		tex: { value: this.tex },
		uOpacity: { value: 0 }
	};
	key = "";
	drawCalls = 1;
	constructor() {
		this.tex.colorSpace = "", this.tex.premultiplyAlpha = !0;
		let e = new i(new o(2, 2), new n({
			vertexShader: l,
			fragmentShader: u,
			uniforms: this.uniforms,
			transparent: !0,
			depthTest: !1,
			depthWrite: !1,
			blending: 5,
			blendSrc: 201,
			blendDst: 205
		}));
		e.frustumCulled = !1, this.scene.add(e);
	}
	onAdd(e, t) {
		this.map = e, this.renderer = s(e, t);
	}
	onRemove() {
		this.tex.dispose(), c(this.renderer), this.renderer = void 0;
	}
	render() {
		let t = this.map, n = this.renderer, r = e();
		if (!t || !n || !r) return;
		let i = t.getCanvas(), a = `${r.text}|${i.width}x${i.height}|${r.size}|${Math.round(r.spacing * 200)}`;
		if (a !== this.key) {
			this.key = a, (this.canvas.width !== i.width || this.canvas.height !== i.height) && (this.canvas.width = i.width, this.canvas.height = i.height);
			let e = this.canvas.getContext("2d");
			e && d(e, i.width, i.height, r), this.tex.needsUpdate = !0;
		}
		this.uniforms.uOpacity.value = r.opacity, n.resetState(), n.render(this.scene, this.camera);
	}
};
export { f as TitlePassLayer };
