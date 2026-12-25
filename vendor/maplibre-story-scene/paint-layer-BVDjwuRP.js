import { n as e } from "./paint-look-DcMZjfr7.js";
import { t } from "./quality-D_gPlJE4.js";
var n = "#version 300 es\nin vec2 aPos;\nout vec2 vUv;\nvoid main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }", r = "#version 300 es\nprecision highp float;\nuniform sampler2D uTex;\nuniform vec2 uTexel;\nuniform int uR;\nuniform float uMix;\nin vec2 vUv;\nout vec4 outColor;\nvoid main() {\n  vec3 m[4]; vec3 s[4];\n  for (int k = 0; k < 4; k++) { m[k] = vec3(0.0); s[k] = vec3(0.0); }\n  float n = float((uR + 1) * (uR + 1));\n  for (int j = 0; j <= 10; j++) {\n    if (j > uR) break;\n    for (int i = 0; i <= 10; i++) {\n      if (i > uR) break;\n      vec3 c0 = texture(uTex, vUv + vec2(-i, -j) * uTexel).rgb;\n      vec3 c1 = texture(uTex, vUv + vec2( i, -j) * uTexel).rgb;\n      vec3 c2 = texture(uTex, vUv + vec2(-i,  j) * uTexel).rgb;\n      vec3 c3 = texture(uTex, vUv + vec2( i,  j) * uTexel).rgb;\n      m[0] += c0; s[0] += c0 * c0; m[1] += c1; s[1] += c1 * c1;\n      m[2] += c2; s[2] += c2 * c2; m[3] += c3; s[3] += c3 * c3;\n    }\n  }\n  float best = 1e9; vec3 col = vec3(0.0);\n  for (int k = 0; k < 4; k++) {\n    vec3 mean = m[k] / n;\n    vec3 v = abs(s[k] / n - mean * mean);\n    float sigma = v.r + v.g + v.b;\n    if (sigma < best) { best = sigma; col = mean; }\n  }\n  vec4 orig = texture(uTex, vUv);\n  outColor = vec4(mix(orig.rgb, col, uMix), orig.a);\n}", i = class {
	id = "three:paint";
	type = "custom";
	renderingMode = "2d";
	map;
	gl;
	prog;
	buf;
	tex;
	look;
	constructor(e) {
		this.look = e;
	}
	setLook(e) {
		this.look = e, this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		if (this.map = e, !("texStorage2D" in t)) return;
		this.gl = t;
		let i = (e, n) => {
			let r = t.createShader(e);
			return t.shaderSource(r, n), t.compileShader(r), r;
		}, a = t.createProgram();
		t.attachShader(a, i(t.VERTEX_SHADER, n)), t.attachShader(a, i(t.FRAGMENT_SHADER, r)), t.bindAttribLocation(a, 0, "aPos"), t.linkProgram(a), t.getProgramParameter(a, t.LINK_STATUS) ? (this.prog = a, this.buf = t.createBuffer(), t.bindBuffer(t.ARRAY_BUFFER, this.buf), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			1,
			1
		]), t.STATIC_DRAW), this.tex = t.createTexture()) : console.warn("paint layer:", t.getProgramInfoLog(a));
	}
	onRemove() {
		let e = this.gl;
		e && (this.prog && e.deleteProgram(this.prog), this.buf && e.deleteBuffer(this.buf), this.tex && e.deleteTexture(this.tex), this.gl = void 0);
	}
	render() {
		let n = this.gl;
		if (!n || !this.prog || !this.tex || !this.buf || !this.look.enabled || t(this.map, 2)) return;
		let r = n.drawingBufferWidth, i = n.drawingBufferHeight;
		n.activeTexture(n.TEXTURE0), n.bindTexture(n.TEXTURE_2D, this.tex), n.copyTexImage2D(n.TEXTURE_2D, 0, n.RGBA, 0, 0, r, i, 0), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.NEAREST), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), n.viewport(0, 0, r, i), n.disable(n.DEPTH_TEST), n.disable(n.STENCIL_TEST), n.disable(n.BLEND), n.disable(n.CULL_FACE), n.useProgram(this.prog), n.uniform1i(n.getUniformLocation(this.prog, "uTex"), 0), n.uniform2f(n.getUniformLocation(this.prog, "uTexel"), 1 / r, 1 / i), n.uniform1i(n.getUniformLocation(this.prog, "uR"), e(this.look, r / (this.map?.getCanvas().clientWidth || r))), n.uniform1f(n.getUniformLocation(this.prog, "uMix"), this.look.mix), n.bindVertexArray(null), n.bindBuffer(n.ARRAY_BUFFER, this.buf), n.enableVertexAttribArray(0), n.vertexAttribPointer(0, 2, n.FLOAT, !1, 0, 0), n.drawArrays(n.TRIANGLE_STRIP, 0, 4);
	}
};
export { i as PaintLayer };
