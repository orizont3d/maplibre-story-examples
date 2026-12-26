import { i as e } from "./maplibre-gl-DSJk2B9l.js";
import { t } from "./anim-clock-CcNz7O9S.js";
var n = "attribute vec2 a_pos; uniform mat4 u_matrix; uniform float u_radius; varying vec2 v_m;\nvoid main() { v_m = a_pos * u_radius; gl_Position = u_matrix * vec4(v_m, 0.0, 1.0); }", r = "precision highp float;\nvarying vec2 v_m;\nuniform vec2 u_dir; uniform float u_pos; uniform float u_width; uniform float u_tail; uniform float u_all; uniform float u_radius;\nuniform vec3 u_warm; uniform vec3 u_lift; uniform float u_time; uniform float u_dust; uniform float u_rays; uniform float u_px;\nfloat hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nvoid main() {\n  float d = u_pos - dot(v_m, u_dir);\n  float edge = smoothstep(-0.5 * u_width, 0.5 * u_width, d);\n  float lit = max(edge, u_all);\n  float crest = edge * exp(-max(d, 0.0) / u_tail);\n  vec3 c = u_lift * lit + u_warm * crest;\n  if (u_rays > 0.0) {\n    // decorative: a fan of soft rays from the Sun's side, 20 km behind the centre\n    vec2 r = v_m + u_dir * 20000.0;\n    float a = atan(r.x * u_dir.y - r.y * u_dir.x, dot(r, u_dir));\n    c += u_warm * (u_rays * 0.6 * lit * pow(0.5 + 0.5 * cos(a * 90.0), 4.0));\n  }\n  if (u_dust > 0.0) {\n    // decorative: motes in the crest's light, in the frame (a sparse hash, drifting on the effects' clock)\n    vec2 g = (gl_FragCoord.xy / u_px + vec2(u_time * 3.0, u_time * 5.0)) / 9.0;\n    float h = hash(floor(g));\n    float mote = step(0.965, h) * smoothstep(0.32, 0.0, length(fract(g) - 0.5)) * (0.6 + 0.4 * sin(u_time * 1.7 + h * 50.0));\n    c += u_warm * (u_dust * 4.0 * mote * crest);\n  }\n  // the quad's own edge never shows\n  c *= 1.0 - smoothstep(0.7, 1.0, length(v_m) / u_radius);\n  gl_FragColor = vec4(c, 0.0);\n}", i = [
	"u_matrix",
	"u_radius",
	"u_dir",
	"u_pos",
	"u_width",
	"u_tail",
	"u_all",
	"u_warm",
	"u_lift",
	"u_time",
	"u_dust",
	"u_rays",
	"u_px"
], a = class {
	id = "fx:sunrise-front";
	type = "custom";
	renderingMode = "2d";
	map;
	program = null;
	buffer = null;
	at = {};
	aPos = 0;
	matrix = /* @__PURE__ */ new Float32Array(16);
	frame;
	position = NaN;
	drawn = !1;
	constructor(e) {
		this.frame = e;
	}
	setFrame(e) {
		this.frame = e, this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e;
		let a = (e, n) => {
			let r = t.createShader(e);
			return t.shaderSource(r, n), t.compileShader(r), r;
		}, o = a(t.VERTEX_SHADER, n), s = a(t.FRAGMENT_SHADER, r), c = t.createProgram();
		if (t.attachShader(c, o), t.attachShader(c, s), t.linkProgram(c), t.deleteShader(o), t.deleteShader(s), !t.getProgramParameter(c, t.LINK_STATUS)) console.warn("sunrise front: the shader did not link", t.getProgramInfoLog(c)), t.deleteProgram(c);
		else {
			this.program = c, this.aPos = t.getAttribLocation(c, "a_pos");
			for (let e of i) this.at[e] = t.getUniformLocation(c, e);
			this.buffer = t.createBuffer(), t.bindBuffer(t.ARRAY_BUFFER, this.buffer), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
				-1,
				-1,
				1,
				-1,
				-1,
				1,
				1,
				1
			]), t.STATIC_DRAW);
		}
	}
	onRemove(e, t) {
		this.program && t.deleteProgram(this.program), this.buffer && t.deleteBuffer(this.buffer), this.program = null, this.buffer = null, this.map = void 0;
	}
	render(n, r) {
		if (this.drawn = !1, !this.program || !this.buffer || !this.map || r.defaultProjectionData.projectionTransition > .01) return;
		let i = this.frame();
		if (!i) return;
		let { state: a } = i, o = Math.max(2e4, (Math.abs(a.position) + a.tail) * 3), s = e.fromLngLat(i.centre, 0), c = s.meterInMercatorCoordinateUnits(), l = r.defaultProjectionData.mainMatrix, u = this.matrix;
		for (let e = 0; e < 4; e++) u[e] = l[e] * c, u[4 + e] = -l[4 + e] * c, u[8 + e] = l[8 + e] * c, u[12 + e] = l[e] * s.x + l[4 + e] * s.y + l[12 + e];
		("bindVertexArray" in n ? n : null)?.bindVertexArray(null), n.useProgram(this.program), n.bindBuffer(n.ARRAY_BUFFER, this.buffer), n.enableVertexAttribArray(this.aPos), n.vertexAttribPointer(this.aPos, 2, n.FLOAT, !1, 0, 0);
		let d = this.at;
		n.uniformMatrix4fv(d.u_matrix, !1, u), n.uniform1f(d.u_radius, o), n.uniform2f(d.u_dir, a.dir[0], a.dir[1]), n.uniform1f(d.u_pos, a.position), n.uniform1f(d.u_width, a.width), n.uniform1f(d.u_tail, a.tail), n.uniform1f(d.u_all, a.all), n.uniform3f(d.u_warm, a.warm[0], a.warm[1], a.warm[2]), n.uniform3f(d.u_lift, a.lift[0], a.lift[1], a.lift[2]), n.uniform1f(d.u_time, i.still ? 0 : t() % 600), n.uniform1f(d.u_dust, +!!i.dust), n.uniform1f(d.u_rays, +!!i.rays), n.uniform1f(d.u_px, Math.max(1, n.drawingBufferHeight / 1080)), n.disable(n.DEPTH_TEST), n.disable(n.STENCIL_TEST), n.disable(n.CULL_FACE), n.depthMask(!1), n.enable(n.BLEND), n.blendFuncSeparate(n.ONE, n.ONE, n.ZERO, n.ONE), n.drawArrays(n.TRIANGLE_STRIP, 0, 4), n.disableVertexAttribArray(this.aPos), this.position = a.position, this.drawn = !0, i.dust && !i.still && a.all < 1 && this.map.triggerRepaint();
	}
};
export { a as SunriseFrontLayer };
