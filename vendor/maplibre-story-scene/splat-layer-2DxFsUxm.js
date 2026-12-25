import { i as e } from "./maplibre-gl-DSJk2B9l.js";
import { n as t } from "./anim-clock-CYCznRoQ.js";
function n(e) {
	let t = /\.(spz|splat|ply|ksplat)$/i.exec(e.split(/[?#]/)[0]);
	return t ? t[1].toLowerCase() : null;
}
function r(e, t, n, r, i) {
	if (r < 15) return [];
	let [a, o, s, c] = t, l = Math.cos(n[1] * Math.PI / 180);
	return e.filter((e) => e.lon >= a && e.lon <= s && e.lat >= o && e.lat <= c).map((e) => ({
		id: e.id,
		d: ((e.lon - n[0]) * l) ** 2 + (e.lat - n[1]) ** 2
	})).sort((e, t) => e.d - t.d).slice(0, i).map((e) => e.id);
}
function i(e, t) {
	return e === "-y" ? [
		t[0],
		t[2],
		-t[1]
	] : e === "y" ? [
		t[0],
		-t[2],
		t[1]
	] : [
		t[0],
		t[1],
		t[2]
	];
}
function a(e, t = new Uint32Array(e.length)) {
	let n = e.length, r = Infinity, i = -Infinity;
	for (let t = 0; t < n; t++) {
		let n = e[t];
		n < r && (r = n), n > i && (i = n);
	}
	let a = 65536, o = i > r ? 65535 / (i - r) : 0, s = new Uint16Array(n), c = new Uint32Array(a);
	for (let t = 0; t < n; t++) {
		let n = 65535 - Math.floor((e[t] - r) * o);
		s[t] = n, c[n]++;
	}
	for (let e = 1; e < a; e++) c[e] += c[e - 1];
	for (let e = n - 1; e >= 0; e--) t[--c[s[e]]] = e;
	return t;
}
var o = 3, s = 10, c = "#version 300 es\nprecision highp float;\nin vec2 aCorner;\nin vec3 aCentre;\nin vec3 aCovA; // xx xy xz\nin vec3 aCovB; // yy yz zz\nin vec4 aColor;\nuniform mat4 uMVP;\nuniform vec2 uViewport;\nout vec4 vColor;\nout vec2 vPos;\nvoid main() {\n  vec4 c = uMVP * vec4(aCentre, 1.0);\n  if (c.w <= 0.0) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }\n  vec2 ndc = c.xy / c.w;\n  if (abs(ndc.x) > 1.3 || abs(ndc.y) > 1.3) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }\n  // d(screen pixels) / d(local metres): rows of the view-projection, through the perspective divide.\n  vec3 r0 = vec3(uMVP[0][0], uMVP[1][0], uMVP[2][0]);\n  vec3 r1 = vec3(uMVP[0][1], uMVP[1][1], uMVP[2][1]);\n  vec3 r3 = vec3(uMVP[0][3], uMVP[1][3], uMVP[2][3]);\n  vec3 jx = (r0 * c.w - c.x * r3) / (c.w * c.w) * 0.5 * uViewport.x;\n  vec3 jy = (r1 * c.w - c.y * r3) / (c.w * c.w) * 0.5 * uViewport.y;\n  mat3 S = mat3(aCovA.x, aCovA.y, aCovA.z, aCovA.y, aCovB.x, aCovB.y, aCovA.z, aCovB.y, aCovB.z);\n  float a = dot(jx, S * jx) + 0.3;\n  float b = dot(jx, S * jy);\n  float d = dot(jy, S * jy) + 0.3;\n  float mid = 0.5 * (a + d);\n  float rad = length(vec2(0.5 * (a - d), b));\n  float l1 = mid + rad, l2 = max(mid - rad, 0.1);\n  vec2 dir = abs(b) < 1e-9 ? (a >= d ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) : normalize(vec2(b, l1 - a));\n  vec2 major = min(sqrt(2.0 * l1), 1024.0) * dir;\n  vec2 minor = min(sqrt(2.0 * l2), 1024.0) * vec2(dir.y, -dir.x);\n  vec2 off = (aCorner.x * major + aCorner.y * minor) * 2.0 / uViewport;\n  vColor = aColor;\n  vPos = aCorner;\n  gl_Position = vec4((ndc + off) * c.w, c.z, c.w);\n}", l = "#version 300 es\nprecision highp float;\nin vec4 vColor;\nin vec2 vPos;\nout vec4 fragColor;\nvoid main() {\n  float A = -dot(vPos, vPos);\n  if (A < -4.0) discard;\n  float B = exp(A) * vColor.a;\n  fragColor = vec4(B * vColor.rgb, B);\n}";
async function u(e) {
	let t = n(e), r = t === "spz" ? new (await (import("./SPZLoader-MCr1h-XV.js"))).SPZLoader() : t === "splat" ? new (await (import("./SPLATLoader-CKSwcW71.js"))).SPLATLoader() : t === "ply" ? new (await (import("./GaussianSplatPLYLoader-K6ADkT82.js"))).GaussianSplatPLYLoader() : t === "ksplat" ? new (await (import("./KSPLATLoader-D0G3FoHR.js"))).KSPLATLoader() : null;
	if (!r) throw Error("format");
	return r.loadAsync(e);
}
function d(t) {
	let n = e.fromLngLat([t.lon, t.lat], 0), r = n.meterInMercatorCoordinateUnits(), i = /* @__PURE__ */ new Float64Array(16);
	return i[0] = r, i[5] = -r, i[10] = r, i[12] = n.x, i[13] = n.y, i[14] = 0, i[15] = 1, i;
}
function f(e, t) {
	let n = /* @__PURE__ */ new Float32Array(16);
	for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) {
		let a = 0;
		for (let n = 0; n < 4; n++) a += e[n * 4 + i] * t[r * 4 + n];
		n[r * 4 + i] = a;
	}
	return n;
}
var p = class {
	id = "three:splats";
	type = "custom";
	renderingMode = "3d";
	map;
	gl;
	program;
	corners;
	loaded = /* @__PURE__ */ new Map();
	loading = /* @__PURE__ */ new Set();
	entries = [];
	resolve;
	onState;
	constructor(e) {
		this.resolve = e;
	}
	setEntries(e) {
		this.entries = e, this.update();
	}
	onAdd(e, t) {
		this.map = e, this.gl = t;
		let n = this.gl, r = (e, t) => {
			let r = n.createShader(e);
			return n.shaderSource(r, t), n.compileShader(r), r;
		}, i = n.createProgram();
		n.attachShader(i, r(n.VERTEX_SHADER, c)), n.attachShader(i, r(n.FRAGMENT_SHADER, l)), n.linkProgram(i), n.getProgramParameter(i, n.LINK_STATUS) ? (this.program = i, this.corners = n.createBuffer(), n.bindBuffer(n.ARRAY_BUFFER, this.corners), n.bufferData(n.ARRAY_BUFFER, new Float32Array([
			-2,
			-2,
			2,
			-2,
			2,
			2,
			-2,
			2
		]), n.STATIC_DRAW), e.on("moveend", this.update), this.update()) : console.warn("splat shader:", n.getProgramInfoLog(i));
	}
	onRemove() {
		this.map?.off("moveend", this.update);
		for (let e of [...this.loaded.keys()]) this.free(e);
		this.gl && this.program && this.gl.deleteProgram(this.program), this.gl && this.corners && this.gl.deleteBuffer(this.corners);
	}
	update = () => {
		let e = this.map;
		if (!e) return;
		let t = e.getBounds(), n = e.getCenter(), i = new Set(r(this.entries, [
			t.getWest(),
			t.getSouth(),
			t.getEast(),
			t.getNorth()
		], [n.lng, n.lat], e.getZoom(), o));
		for (let e of [...this.loaded.keys()]) i.has(e) || this.free(e);
		for (let e of i) !this.loaded.has(e) && !this.loading.has(e) && this.load(e);
	};
	async load(e) {
		let t = this.entries.find((t) => t.id === e), n = this.gl;
		if (t && n) {
			this.loading.add(e), this.onState?.(e, "loading");
			try {
				let r = await u(this.resolve(t.url)), a = r.getAttribute("position").array, o = r.getAttribute("covariance").array, c = r.getAttribute("color").array, l = a.length / 3, f = t.pose?.up ?? "-y", p = t.pose?.scale ?? 1, m = (t.pose?.heading ?? 0) * Math.PI / 180, [h, g, _] = t.pose?.offset ?? [
					0,
					0,
					0
				], v = Math.cos(m), y = Math.sin(m), b = [
					0,
					1,
					2
				].map((e) => {
					let t = [
						0,
						0,
						0
					];
					t[e] = 1;
					let n = i(f, t);
					return [
						n[0] * v + n[1] * y,
						-n[0] * y + n[1] * v,
						n[2]
					];
				}), x = new Float32Array(l * s), S = new Float32Array(l * 3), C = new Uint8Array(x.buffer), w = c instanceof Uint8Array || c instanceof Uint8ClampedArray;
				for (let e = 0; e < l; e++) {
					let t = a[e * 3], n = a[e * 3 + 1], r = a[e * 3 + 2], i = (b[0][0] * t + b[1][0] * n + b[2][0] * r) * p + h, l = (b[0][1] * t + b[1][1] * n + b[2][1] * r) * p + g, u = (b[0][2] * t + b[1][2] * n + b[2][2] * r) * p + _;
					S[e * 3] = i, S[e * 3 + 1] = l, S[e * 3 + 2] = u;
					let d = [
						[
							o[e * 6],
							o[e * 6 + 1],
							o[e * 6 + 2]
						],
						[
							o[e * 6 + 1],
							o[e * 6 + 3],
							o[e * 6 + 4]
						],
						[
							o[e * 6 + 2],
							o[e * 6 + 4],
							o[e * 6 + 5]
						]
					], f = [
						0,
						1,
						2
					].map((e) => [
						b[0][e],
						b[1][e],
						b[2][e]
					]), m = f.map((e) => [
						0,
						1,
						2
					].map((t) => e[0] * d[0][t] + e[1] * d[1][t] + e[2] * d[2][t])), v = (e, t) => (m[e][0] * f[t][0] + m[e][1] * f[t][1] + m[e][2] * f[t][2]) * p * p, y = e * s;
					x[y] = i, x[y + 1] = l, x[y + 2] = u, x[y + 3] = v(0, 0), x[y + 4] = v(0, 1), x[y + 5] = v(0, 2), x[y + 6] = v(1, 1), x[y + 7] = v(1, 2), x[y + 8] = v(2, 2);
					let T = (y + 9) * 4;
					for (let t = 0; t < 4; t++) C[T + t] = w ? c[e * 4 + t] : Math.round(Math.min(1, Math.max(0, c[e * 4 + t])) * 255);
				}
				if (r.dispose(), !this.loading.has(e)) return;
				let T = n.createBuffer();
				n.bindBuffer(n.ARRAY_BUFFER, T), n.bufferData(n.ARRAY_BUFFER, x.byteLength, n.DYNAMIC_DRAW);
				let E = n.createVertexArray();
				n.bindVertexArray(E);
				let D = (e) => n.getAttribLocation(this.program, e);
				n.bindBuffer(n.ARRAY_BUFFER, this.corners), n.enableVertexAttribArray(D("aCorner")), n.vertexAttribPointer(D("aCorner"), 2, n.FLOAT, !1, 0, 0), n.bindBuffer(n.ARRAY_BUFFER, T);
				let O = (e, t, r, i, a) => {
					let o = D(e);
					n.enableVertexAttribArray(o), n.vertexAttribPointer(o, t, r, i, 40, a), n.vertexAttribDivisor(o, 1);
				};
				O("aCentre", 3, n.FLOAT, !1, 0), O("aCovA", 3, n.FLOAT, !1, 12), O("aCovB", 3, n.FLOAT, !1, 24), O("aColor", 4, n.UNSIGNED_BYTE, !0, 36), n.bindVertexArray(null), this.loaded.set(e, {
					entry: t,
					count: l,
					centres: S,
					data: x,
					sorted: new Float32Array(x.length),
					buffer: T,
					vao: E,
					model: d(t),
					lastSort: 0,
					lastKey: ""
				}), this.onState?.(e, "ready"), this.map?.triggerRepaint();
			} catch (n) {
				console.warn("splat load:", t.url, n), this.onState?.(e, "error");
			} finally {
				this.loading.delete(e);
			}
		}
	}
	free(e) {
		this.loading.delete(e);
		let t = this.loaded.get(e);
		t && this.gl && (this.gl.deleteBuffer(t.buffer), this.gl.deleteVertexArray(t.vao)), this.loaded.delete(e);
	}
	sort(e, n, r) {
		let i = [
			n[3],
			n[7],
			n[11],
			n[15]
		].map((e) => e.toPrecision(3)).join();
		if (i === e.lastKey || !t() && r - e.lastSort < 250) return;
		e.lastKey = i, e.lastSort = r;
		let o = new Float32Array(e.count);
		for (let t = 0; t < e.count; t++) o[t] = n[3] * e.centres[t * 3] + n[7] * e.centres[t * 3 + 1] + n[11] * e.centres[t * 3 + 2] + n[15];
		let c = a(o);
		for (let t = 0; t < e.count; t++) e.sorted.set(e.data.subarray(c[t] * s, c[t] * s + s), t * s);
		let l = this.gl;
		l.bindBuffer(l.ARRAY_BUFFER, e.buffer), l.bufferSubData(l.ARRAY_BUFFER, 0, e.sorted);
	}
	render(e, t) {
		let n = this.gl;
		if (!n || !this.program || !this.loaded.size || t.defaultProjectionData.projectionTransition > .01) return;
		let r = t.defaultProjectionData.mainMatrix, i = performance.now();
		n.useProgram(this.program), n.uniform2f(n.getUniformLocation(this.program, "uViewport"), n.drawingBufferWidth, n.drawingBufferHeight), n.enable(n.BLEND), n.blendFunc(n.ONE, n.ONE_MINUS_SRC_ALPHA), n.enable(n.DEPTH_TEST), n.depthFunc(n.LEQUAL), n.depthMask(!1);
		for (let e of this.loaded.values()) {
			let t = f(r, e.model);
			this.sort(e, t, i), n.uniformMatrix4fv(n.getUniformLocation(this.program, "uMVP"), !1, t), n.bindVertexArray(e.vao), n.drawArraysInstanced(n.TRIANGLE_FAN, 0, 4, e.count);
		}
		n.bindVertexArray(null), n.depthMask(!0);
	}
};
export { p as SplatLayer };
