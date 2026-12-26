import { c as e, g as t, r as n } from "./drawn-reveal-BTt5olCd.js";
var r = "#version 300 es\nin vec2 aPos;\nout vec2 vUv;\nvoid main() { vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5); gl_Position = vec4(aPos, 0.0, 1.0); }", i = "#version 300 es\nprecision highp float;\nuniform sampler2D uInk;\nuniform sampler2D uWashArt;\nuniform sampler2D uWashTime;\nuniform sampler2D uWashBlur;\nuniform sampler2D uBlocks;\nuniform sampler2D uTrees;\nuniform float uTreeInk, uTreeCrowd;\nuniform float uT;\nuniform float uWashFrom; uniform float uInkTime, uSettle, uWashDur, uDry, uRag, uRim, uRimPx, uWet, uGrain, uPool, uVignette, uScale;\nuniform vec2 uRes;\nuniform vec2 uStart;\nuniform vec3 uInkColor;\nin vec2 vUv;\nout vec4 outColor;\nfloat hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat noise(vec2 p) {\n  vec2 i = floor(p), f = fract(p);\n  f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);\n}\nfloat fbm(vec2 p) { float v = 0.0, a = 0.5; for (int k = 0; k < 4; k++) { v += a * noise(p); p *= 2.07; a *= 0.5; } return v; }\nvoid main() {\n  vec2 px = vUv * uRes;\n  vec2 q = px / uScale; // noise in frame pixels, the same at any device scale\n  // The vignette: the drawing thins out into bare paper away from its start, along a ragged, blotchy edge; the\n  // washes stop sooner than the ink, and break into specks before they stop (as on a painted sheet).\n  float d = length((px - uStart) / uRes.y);\n  float edge = d + (fbm(q / 90.0) - 0.5) * 0.35;\n  float inkVig = 1.0 - smoothstep(uVignette * 0.85, uVignette * 1.1, edge);\n  float washVig = 1.0 - smoothstep(uVignette * 0.6, uVignette * 0.95, edge + (noise(q / 3.0) - 0.5) * 0.12);\n  // 1-2. The pen: a mark shows once the pen has reached it; fresh ink is lighter and settles to its final dark; a dry\n  // pen skips a little on the paper's tooth.\n  vec4 ink = texture(uInk, vUv);\n  // A building's outline only where it faces the outside: walls shared with a neighbour, and the cuts where a\n  // building is split (tile edges, parts), have buildings all round them, so they are not drawn.\n  float inside = 1.0;\n  for (int k = 0; k < 8; k++) { float a = float(k) * 0.785398; inside = min(inside, texture(uBlocks, vUv + vec2(cos(a), sin(a)) * 3.0 * uScale / uRes).a); }\n  inside = step(0.5, inside);\n  if (ink.g > 0.5) ink.a *= 1.0 - inside;\n  // A tree's ink: lighter, and fading out where the trees crowd (a row along the river, a grove): there the washes\n  // carry them, as a painter stops outlining every crown.\n  if (ink.b > 0.5) ink.a *= uTreeInk * (1.0 - uTreeCrowd * smoothstep(0.25, 0.7, texture(uTrees, vUv).a));\n  float tInk = ink.r * uInkTime;\n  float tooth = 0.7 + 0.3 * smoothstep(0.25, 0.6, noise(q / 1.3));\n  float inkOn = ink.a * tooth * inkVig * smoothstep(tInk - 0.03, tInk + 0.03, uT);\n  float settled = smoothstep(tInk, tInk + uSettle, uT);\n  vec3 inkC = mix(mix(uInkColor, vec3(0.55, 0.47, 0.38), 0.45), uInkColor, settled);\n  // 3-4. The washes: a ragged front, a darker wet rim behind it, darker while wet, drying back; pigment uneven\n  // (blotches and granulation) and pooled darker at each wash's edge.\n  vec4 art = texture(uWashArt, vUv);\n  float blurA = texture(uWashBlur, vUv).a;\n  float rag = (noise(q / max(1.0, uRag * 3.0)) - 0.5) * 0.5 + (noise(q / max(1.0, uRag)) - 0.5) * 0.2;\n  float tw = uWashFrom + texture(uWashTime, vUv).r * uWashDur + rag * uRag * 0.08;\n  float front = uT - tw;\n  float covered = smoothstep(-0.03, 0.03, front);\n  float rim = covered * (1.0 - smoothstep(0.0, 0.05 * uRimPx, front));\n  float wetness = 1.0 - smoothstep(0.0, uDry, front);\n  float grain = noise(q / 1.6) * 0.5 + noise(q / 4.0) * 0.5;\n  float blotch = fbm(q / 40.0);\n  float pool = clamp((art.a - blurA) * 4.0, 0.0, 1.0) * (1.0 - inside); // no pooled seams inside a block\n  vec3 wc = art.rgb * (1.0 - uRim * rim) * (1.0 - 0.18 * uWet * wetness);\n  wc *= 1.0 - uGrain * (grain - 0.5) * 0.9;\n  wc *= 1.0 - uPool * pool;\n  float wa = art.a * covered * washVig * clamp(0.55 + 0.75 * blotch, 0.0, 1.0);\n  vec4 w = vec4(wc * wa, wa);\n  vec4 i = vec4(inkC * inkOn, inkOn);\n  outColor = i + w * (1.0 - i.a);\n}", a = (e, t, n) => {
	e.moveTo(t[0][0] * n, t[0][1] * n);
	for (let r = 1; r < t.length; r++) e.lineTo(t[r][0] * n, t[r][1] * n);
};
function o(e, t, n) {
	let r = Math.min(2, n || 1), i = e * t;
	return i * r * r > 8e6 ? Math.max(.75, Math.sqrt(8e6 / i)) : r;
}
var s = class {
	canvas;
	gl = null;
	prog = null;
	uniforms = {};
	textures = [];
	finalArt = null;
	look;
	scene;
	scale;
	ink;
	washArt;
	washTime;
	washBlur;
	blocks;
	trees;
	constructor(e, t, r) {
		this.scene = e, this.look = t, this.scale = r;
		let i = Math.max(1, Math.round(e.w * r)), o = Math.max(1, Math.round(e.h * r));
		this.canvas = document.createElement("canvas"), this.canvas.width = i, this.canvas.height = o, this.ink = new OffscreenCanvas(i, o);
		let s = this.ink.getContext("2d");
		s.lineCap = "round", s.lineJoin = "round";
		let c = (e) => {
			let t = Math.floor(e), n = e - t, r = (e) => {
				let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
				return t - Math.floor(t) - .5;
			};
			return r(t) + (r(t + 1) - r(t)) * n * n * (3 - 2 * n);
		}, l = [], u = t.wobble;
		e.lines.forEach((e, t) => {
			let n = t % 3 == 0 ? 2 : 1;
			for (let r = 0; r < n; r++) {
				let n = t * 31.7 + r * 13.3;
				for (let t = 1; t < e.pts.length; t++) {
					let [i, a] = e.pts[t - 1], [o, s] = e.pts[t], d = Math.hypot(o - i, s - a), f = Math.max(1, Math.ceil(d / 7)), p = d ? -(s - a) / d : 0, m = d ? (o - i) / d : 0, h = null;
					for (let g = 0; g <= f; g++) {
						let _ = g / f, v = n + d * _ / 40, y = c(v) * u * 2 + (r ? 1.2 * u : 0), b = [i + (o - i) * _ + p * y, a + (s - a) * _ + m * y];
						h && l.push({
							a: h,
							b,
							building: !!e.building,
							tree: !!e.tree,
							t: Math.min(e.t[t - 1], e.t[t]) + (r ? .02 : 0),
							w: e.width * (.65 + .7 * (c(v * 1.7 + 5) + .5)),
							alpha: r ? .45 : 1
						}), h = b;
					}
					n += d / 40;
				}
			}
		}), l.sort((e, t) => t.t - e.t);
		for (let e of l) s.globalAlpha = e.alpha, s.strokeStyle = `rgb(${Math.round(Math.max(0, Math.min(1, e.t)) * 255)},${e.building ? 255 : 0},${e.tree ? 255 : 0})`, s.lineWidth = e.w * r, s.beginPath(), s.moveTo(e.a[0] * r, e.a[1] * r), s.lineTo(e.b[0] * r, e.b[1] * r), s.stroke();
		s.globalAlpha = 1, this.washArt = new OffscreenCanvas(i, o);
		let d = this.washArt.getContext("2d");
		d.lineJoin = "round";
		let f = new OffscreenCanvas(i, o), p = f.getContext("2d");
		p.lineJoin = "round", p.lineWidth = 3 * r;
		let m = 0;
		e.washes.forEach((e, i) => {
			if (e.ring.length < 3) return;
			let o = c(i * 1.3) * 5 * r * t.wobble, s = c(i * 2.1 + 7) * 5 * r * t.wobble;
			n.has(e.color) ? (m++, p.fillStyle = e.color, p.strokeStyle = e.color, p.save(), p.translate(o * .4, s * .4), p.beginPath(), a(p, e.ring, r), p.closePath(), p.fill(), p.stroke(), p.restore()) : (d.globalAlpha = t.washOpacity * (.7 + .6 * (c(i * .7 + 3) + .5)), d.fillStyle = e.color, d.strokeStyle = e.color, d.lineWidth = 3 * r, d.save(), d.translate(o, s), d.beginPath(), a(d, e.ring, r), d.closePath(), d.fill(), d.stroke(), d.restore());
		}), m && (d.globalAlpha = t.washOpacity * .95, d.drawImage(f, 0, 0)), d.globalAlpha = 1, this.blocks = new OffscreenCanvas(i, o);
		let h = this.blocks.getContext("2d");
		h.fillStyle = "#fff";
		for (let t of e.lines) t.building && t.pts.length > 3 && (h.beginPath(), a(h, t.pts, r), h.closePath(), h.fill());
		let g = .25, _ = new OffscreenCanvas(Math.max(1, Math.round(i * g)), Math.max(1, Math.round(o * g))), v = _.getContext("2d");
		v.fillStyle = "rgba(255,255,255,0.55)";
		for (let t of e.lines) t.tree && t.pts.length > 6 && (v.beginPath(), a(v, t.pts, r * g), v.closePath(), v.fill());
		this.trees = new OffscreenCanvas(_.width, _.height);
		let y = this.trees.getContext("2d");
		y.filter = `blur(${Math.max(2, 6 * r * g * 4)}px)`, y.drawImage(_, 0, 0), y.filter = "none", this.washBlur = new OffscreenCanvas(i, o);
		let b = this.washBlur.getContext("2d");
		b.filter = `blur(${Math.max(1, 3 * r)}px)`, b.drawImage(this.washArt, 0, 0), b.filter = "none";
		let x = .25, S = new OffscreenCanvas(Math.max(1, Math.round(i * x)), Math.max(1, Math.round(o * x))), C = S.getContext("2d");
		C.fillStyle = "#fff", C.fillRect(0, 0, S.width, S.height);
		for (let t of [...e.washes].sort((e, t) => t.t - e.t)) {
			if (t.ring.length < 3) continue;
			let e = Math.round(Math.max(0, Math.min(1, t.t)) * 255);
			C.fillStyle = `rgb(${e},${e},${e})`, C.beginPath(), a(C, t.ring, r * x), C.closePath(), C.fill();
		}
		this.washTime = new OffscreenCanvas(S.width, S.height);
		let w = this.washTime.getContext("2d");
		w.filter = "blur(4px)", w.drawImage(S, 0, 0), w.filter = "none", this.initGl();
	}
	initGl() {
		let e = this.canvas.getContext("webgl2", {
			premultipliedAlpha: !0,
			preserveDrawingBuffer: !0,
			alpha: !0
		});
		if (!e) return;
		let t = (t, n) => {
			let r = e.createShader(t);
			return e.shaderSource(r, n), e.compileShader(r), e.getShaderParameter(r, e.COMPILE_STATUS) ? r : null;
		}, n = t(e.VERTEX_SHADER, r), a = t(e.FRAGMENT_SHADER, i);
		if (!n || !a) return;
		let o = e.createProgram();
		if (e.attachShader(o, n), e.attachShader(o, a), e.linkProgram(o), !e.getProgramParameter(o, e.LINK_STATUS)) return;
		e.useProgram(o);
		let s = e.createBuffer();
		e.bindBuffer(e.ARRAY_BUFFER, s), e.bufferData(e.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			1,
			1
		]), e.STATIC_DRAW);
		let c = e.getAttribLocation(o, "aPos");
		e.enableVertexAttribArray(c), e.vertexAttribPointer(c, 2, e.FLOAT, !1, 0, 0), [
			"uInk",
			"uWashArt",
			"uWashTime",
			"uT",
			"uWashFrom",
			"uInkTime",
			"uSettle",
			"uWashDur",
			"uDry",
			"uRag",
			"uRim",
			"uRimPx",
			"uWet",
			"uRes",
			"uInkColor",
			"uWashBlur",
			"uGrain",
			"uPool",
			"uVignette",
			"uScale",
			"uStart",
			"uBlocks",
			"uTrees",
			"uTreeInk",
			"uTreeCrowd"
		].forEach((t) => {
			this.uniforms[t] = e.getUniformLocation(o, t);
		}), [
			this.ink,
			this.washArt,
			this.washTime,
			this.washBlur,
			this.blocks,
			this.trees
		].forEach((t, n) => {
			let r = e.createTexture();
			e.activeTexture(e.TEXTURE0 + n), e.bindTexture(e.TEXTURE_2D, r), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, t), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), this.textures.push(r);
		}), this.gl = e, this.prog = o;
	}
	render(n, r = !1) {
		let i = this.gl, a = this.look;
		if (!i || !this.prog || i.isContextLost()) return this.final();
		n = Math.min(n, e(a));
		let o = this.uniforms;
		i.viewport(0, 0, this.canvas.width, this.canvas.height), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.uniform1i(o.uInk, 0), i.uniform1i(o.uWashArt, 1), i.uniform1i(o.uWashTime, 2), i.uniform1i(o.uWashBlur, 3), i.uniform1i(o.uBlocks, 4), i.uniform1i(o.uTrees, 5), i.uniform1f(o.uTreeInk, a.treeInk), i.uniform1f(o.uTreeCrowd, a.treeCrowd), i.uniform1f(o.uT, n - a.delay), i.uniform1f(o.uInkTime, a.inkTime), i.uniform1f(o.uSettle, a.settle), i.uniform1f(o.uWashDur, a.washTime), i.uniform1f(o.uDry, a.dry), i.uniform1f(o.uWashFrom, r ? 1e9 : t(a)), i.uniform1f(o.uRag, a.rag * this.scale), i.uniform1f(o.uRim, a.rim), i.uniform1f(o.uRimPx, a.rimPx), i.uniform1f(o.uWet, a.wet), i.uniform2f(o.uRes, this.canvas.width, this.canvas.height), i.uniform1f(o.uGrain, a.grain), i.uniform1f(o.uPool, a.pool), i.uniform1f(o.uVignette, a.vignette > 0 ? a.vignette : 99), i.uniform1f(o.uScale, this.scale), i.uniform2f(o.uStart, this.canvas.width * a.cx, this.canvas.height * a.cy);
		let s = a.inkColor.replace("#", "");
		return i.uniform3f(o.uInkColor, parseInt(s.slice(0, 2), 16) / 255, parseInt(s.slice(2, 4), 16) / 255, parseInt(s.slice(4, 6), 16) / 255), i.drawArrays(i.TRIANGLE_STRIP, 0, 4), this.canvas;
	}
	final() {
		if (this.finalArt) return this.finalArt;
		let e = this.ink.width, t = this.ink.height, n = new OffscreenCanvas(e, t), r = n.getContext("2d");
		r.drawImage(this.ink, 0, 0), r.globalCompositeOperation = "source-in", r.fillStyle = this.look.inkColor, r.fillRect(0, 0, e, t);
		let i = new OffscreenCanvas(e, t), a = i.getContext("2d");
		return a.drawImage(this.washArt, 0, 0), a.drawImage(n, 0, 0), this.finalArt = i, i;
	}
	dispose() {
		let e = this.gl;
		e && (this.textures.forEach((t) => e.deleteTexture(t)), this.prog && e.deleteProgram(this.prog), e.getExtension("WEBGL_lose_context")?.loseContext()), this.gl = null;
	}
	get size() {
		return {
			w: this.scene.w,
			h: this.scene.h
		};
	}
	get glState() {
		return this.gl ? this.gl.isContextLost() ? "lost" : "ok" : "2d";
	}
	get counts() {
		return {
			lines: this.scene.lines.length,
			buildings: this.scene.buildings ?? 0
		};
	}
};
export { s as DrawnReveal, o as drawnScale };
