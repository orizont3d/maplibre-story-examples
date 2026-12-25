import { n as e } from "./volumes-DH5cxlYH.js";
import { t } from "./motion-jNm3kfKg.js";
import { n, t as r } from "./anim-clock-CYCznRoQ.js";
import { $ as i, Bn as a, Cn as o, D as s, Dn as c, En as l, Fn as u, Ht as d, Ln as f, On as p, Pn as m, Vt as h, b as g, fn as _, j as v, kt as y, nr as b, rr as x, rt as S, tr as C, un as w, x as T, xt as E, y as D, zt as O } from "./three.module-DNVJTf8V.js";
import { i as k, r as A, t as j } from "./layer-camera-Bt6SLn8n.js";
import { n as M, r as N } from "./renderers-B4sAkyYO.js";
var P = "\nuniform float uR;\nvarying vec3 vW; varying vec3 vN; varying vec2 vOff;\nvoid main() {\n  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);\n  vec4 a = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n  vec4 b = projectionMatrix * modelViewMatrix * vec4(position + normal * uR * 0.05, 1.0);\n  vOff = b.xy / b.w - a.xy / a.w;   // the normal's direction on the screen (NDC), for the refraction's offset\n  gl_Position = a;\n}", F = "\nuniform vec3 uEye; uniform float uOpacity; uniform float uBase; uniform vec3 uTint; uniform sampler2D uEnv;\nuniform sampler2D uFrame; uniform vec2 uRes; uniform float uRefract;\nvarying vec3 vW; varying vec3 vN; varying vec2 vOff;\nvoid main() {\n  vec3 v = normalize(uEye - vW);\n  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;\n  float ndv = clamp(abs(dot(n, v)), 0.0, 1.0);\n  vec3 r = reflect(-v, n);\n  vec2 uv = vec2(atan(r.y, r.x) / 6.2832 + 0.5, acos(clamp(r.z, -1.0, 1.0)) / 3.1416);\n  vec3 env = texture2D(uEnv, uv).rgb;\n  if (uRefract < 0.5) {\n    float fr = pow(1.0 - ndv, 3.0);\n    vec3 c = mix(uTint, vec3(1.0), 0.55 * fr) + env * 0.18 * (0.3 + fr);\n    gl_FragColor = vec4(c, clamp((uBase + 0.55 * fr) * uOpacity, 0.0, 0.9));\n    return;\n  }\n  float F = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);\n  vec2 suv = gl_FragCoord.xy / uRes;\n  vec2 off = vOff * 0.5 * 0.9 * pow(1.0 - ndv, 2.0);\n  vec3 col = vec3(texture2D(uFrame, clamp(suv - off * 1.03, 0.0, 1.0)).r, texture2D(uFrame, clamp(suv - off, 0.0, 1.0)).g, texture2D(uFrame, clamp(suv - off * 0.97, 0.0, 1.0)).b);\n  col *= exp(-vec3(0.05, 0.025, 0.02) / max(ndv, 0.08));\n  col = mix(col, uTint, 0.06);\n  float box = smoothstep(0.0, 0.03, 0.22 - abs(r.x - 0.45)) * smoothstep(0.0, 0.03, 0.14 - abs(r.z - 0.55));\n  vec3 c = mix(col, env * 1.05 + box * 0.9, F) + box * 0.18;\n  gl_FragColor = vec4(c, uOpacity);\n}", I = "\nuniform float uTime; uniform float uR; uniform float uFall; uniform float uSize; uniform float uPx;\nattribute vec3 aSeed; varying float vIn;\nvoid main() {\n  // a point's place in the dome's box from its seeds, falling at its own speed and swaying, wrapping floor -> top\n  float speed = uFall * (0.6 + 0.8 * aSeed.z);\n  float z = uR * fract(aSeed.z * 7.13 - uTime * speed / uR);\n  float x = (aSeed.x * 2.0 - 1.0) * uR + sin(uTime * 0.9 + aSeed.y * 6.283) * 0.02 * uR;\n  float y = (aSeed.y * 2.0 - 1.0) * uR + sin(uTime * 0.7 + aSeed.x * 6.283) * 0.02 * uR;\n  vIn = 1.0 - smoothstep(0.9 * uR, 0.98 * uR, sqrt(x * x + y * y + z * z));\n  vec4 mv = modelViewMatrix * vec4(x, y, z, 1.0);\n  gl_Position = projectionMatrix * mv;\n  gl_PointSize = uSize * uPx * (0.5 + aSeed.z);\n}", L = "\nuniform float uOpacity; varying float vIn;\nvoid main() {\n  if (vIn <= 0.0) discard;\n  float d = distance(gl_PointCoord, vec2(0.5));\n  float s = clamp(0.05 / max(d, 0.001) - 0.1, 0.0, 1.0);\n  gl_FragColor = vec4(vec3(1.0), s * uOpacity * vIn);\n}", R = "\nuniform float uGrain; uniform float uR;\nvarying vec3 vW; varying vec3 vN; varying vec3 vP;\nfloat hh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }\nvoid main() {\n  vec3 p = position;\n  // the snow drift's grain: its surface lifted by a value noise (two octaves), only on the drift (uGrain > 0)\n  if (uGrain > 0.0) { vec2 q = p.xy / uR * 60.0; p.z += uGrain * uR * (vn(q) * 0.7 + vn(q * 3.1) * 0.3 - 0.4) * smoothstep(0.0, 0.004 * uR, p.z); }\n  vP = p; vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", z = "\nuniform int uKind; uniform float uOpacity; uniform float uR; uniform vec3 uEye; uniform sampler2D uEnv;\nuniform vec3 uLight; uniform vec3 uLightColor; uniform float uLightI; uniform vec3 uSky; uniform vec3 uGround;\nuniform vec3 uTop; uniform vec3 uFoot; uniform float uFootZ;\nvarying vec3 vW; varying vec3 vN; varying vec3 vP;\nfloat hh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nvec3 envOf(vec3 r) { return texture2D(uEnv, vec2(atan(r.y, r.x) / 6.2832 + 0.5, acos(clamp(r.z, -1.0, 1.0)) / 3.1416)).rgb; }\nvoid main() {\n  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 v = normalize(uEye - vW); vec3 l = normalize(uLight);\n  float ndl = max(dot(n, l), 0.0);\n  vec3 hemi = mix(uGround, uSky, n.z * 0.5 + 0.5);\n  if (uKind == 2) {\n    // the drift: snow, a touch blue in the shade, a fine grain and a few glints where the light meets the eye\n    float g = hh(floor(vP.xy / uR * 900.0));\n    vec3 base = mix(vec3(0.86, 0.91, 0.97), vec3(1.0), 0.85 + 0.15 * g);\n    vec3 c = base * (hemi * 0.62 + uLightColor * uLightI * 1.1 * ndl + 0.12);\n    float glint = step(0.985, g) * pow(max(dot(reflect(-l, n), v), 0.0), 12.0);\n    gl_FragColor = vec4(min(c + glint * 0.8, vec3(1.0)), uOpacity); return;\n  }\n  // the base: white at the collar to slate at the foot (by height), a darker cove under the collar (occlusion)\n  float t = clamp((vP.z - uFootZ) / (-uFootZ), 0.0, 1.0);\n  vec3 albedo = mix(uFoot, uTop, smoothstep(0.15, 0.95, t));\n  float cove = 1.0 - 0.22 * exp(-pow((vP.z + 0.045 * uR) / (0.02 * uR), 2.0));\n  vec3 c = albedo * (hemi * 0.6 + uLightColor * uLightI * 0.9 * ndl) * cove;\n  // the lacquer: the sky's reflection by Fresnel, and a tight highlight from the light\n  float ndv = clamp(dot(n, v), 0.0, 1.0);\n  float F = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);\n  c = mix(c, envOf(reflect(-v, n)) * 1.1, F * 0.9);\n  c += uLightColor * uLightI * 0.45 * pow(max(dot(n, normalize(l + v)), 0.0), 90.0);\n  gl_FragColor = vec4(c, uOpacity);\n}", B = "varying vec2 vXY; void main() { vXY = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", V = "\nuniform float uR; uniform float uOpacity; uniform vec2 uAway; uniform float uFootR; varying vec2 vXY;\nvoid main() {\n  float d0 = length(vXY) / uR;\n  if (d0 < uFootR - 0.005) discard;             // never over the disc (the map under it has no depth)\n  float d = length(vXY - uAway * uR * 0.06) / uR;\n  float a = 0.34 * (1.0 - smoothstep(uFootR, uFootR + 0.22, d)) * smoothstep(uFootR - 0.005, uFootR + 0.01, d0);\n  gl_FragColor = vec4(0.16, 0.2, 0.27, a * uOpacity);\n}";
function H() {
	return [
		[.985, .022],
		[1.005, .03],
		[1.04, .018],
		[1.045, -.005],
		[1.025, -.035],
		[1.03, -.06],
		[1.08, -.16],
		[1.13, -.235],
		[1.165, -.262],
		[1.17, -.285],
		[1.155, -.3],
		[1.1, -.302]
	];
}
var U = "\nuniform float uTime; uniform float uAmp; uniform float uFreq; uniform float uW;\nvarying vec2 vUv; varying float vShade;\nvoid main() {\n  vUv = uv;\n  float x = position.x / uW;                       // 0 at the pole, 1 at the free end\n  float k = x * x * (3.0 - 2.0 * x);\n  float ph = x * 3.2 * 3.1416 + uTime * uFreq;\n  vec3 p = position; p.y += sin(ph) * uAmp * uW * k; p.z -= (1.0 - cos(ph)) * 0.04 * uW * k;\n  float slope = cos(ph) * uAmp * 3.2 * 3.1416 * k;\n  vShade = 0.78 + 0.22 * clamp(1.0 - slope * 0.8, 0.0, 1.0);\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);\n}", W = "\nuniform float uOpacity; varying vec2 vUv; varying float vShade;\nvoid main() {\n  vec3 c = vUv.x < 0.3333 ? vec3(0.0, 0.169, 0.498) : (vUv.x < 0.6667 ? vec3(0.988, 0.82, 0.086) : vec3(0.808, 0.067, 0.149));\n  gl_FragColor = vec4(c * vShade, uOpacity);\n}";
function G(e, t) {
	let n = Math.sin((e + 1) * 12.9898 + t * 78.233) * 43758.5453;
	return n - Math.floor(n);
}
var K = class {
	id = "three:glass-dome";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new c();
	camera = new T();
	origin = new O();
	group = new S();
	env;
	domeMats = [];
	snowMat;
	litMats = [];
	shadowMat;
	flagMat;
	frame;
	lightKey = "";
	eye = new x();
	inv = new O();
	look;
	still = t();
	constructor(e) {
		this.look = e, this.fade = {
			from: e.opacity,
			to: e.opacity,
			at: -1
		}, this.scene.add(this.group);
	}
	fade = {
		from: 1,
		to: 1,
		at: -1
	};
	opacityNow() {
		let e = this.fade;
		if (e.at < 0) return e.to;
		let t = Math.min(1, Math.max(0, (r() - e.at) / 2));
		return e.from + (e.to - e.from) * t * t * (3 - 2 * t);
	}
	setLook(e) {
		e.opacity !== this.look.opacity && (this.fade = {
			from: this.opacityNow(),
			to: e.opacity,
			at: r()
		});
		let t = e.radius !== this.look.radius || e.variant !== this.look.variant || e.centre.join() !== this.look.centre.join() || (e.snow?.count ?? 0) !== (this.look.snow?.count ?? 0) || e.support !== this.look.support || JSON.stringify(e.flag) !== JSON.stringify(this.look.flag);
		this.look = e, t ? this.build() : this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = M(e, t), new a().loadAsync("/textures/lowpoly/envmap-ldr.jpg").then((e) => {
			e.colorSpace = l, e.wrapS = o, this.env = e, this.build();
		}, (e) => console.error("glass dome: envmap-ldr.jpg missing", e));
	}
	onRemove() {
		this.clear(), this.env?.dispose(), this.frame?.dispose(), this.frame = void 0, N(this.renderer), this.renderer = void 0;
	}
	clear() {
		this.group.children.slice().forEach((e) => {
			this.group.remove(e);
			let t = e;
			t.geometry.dispose(), t.material.dispose();
		}), this.domeMats = [], this.snowMat = void 0, this.litMats = [], this.shadowMat = void 0, this.flagMat = void 0, this.lightKey = "";
	}
	build() {
		let e = this.map;
		if (!e || !this.env) return;
		this.clear();
		let [t, n] = this.look.centre;
		A([t, n], this.origin);
		let r = e.queryTerrainElevation?.([t, n]) ?? 0, i = this.look.radius, a = new u(i, 96, 48, 0, 2 * Math.PI, 0, Math.PI / 2).rotateX(Math.PI / 2);
		for (let e of [1, 0]) {
			let t = new p({
				vertexShader: P,
				fragmentShader: F,
				transparent: !0,
				depthWrite: !1,
				side: e,
				uniforms: {
					uEye: { value: new b() },
					uOpacity: { value: this.look.opacity },
					uBase: { value: e === 1 ? .1 : .16 },
					uTint: { value: new s("#e6f3fb") },
					uEnv: { value: this.env },
					uR: { value: i },
					uFrame: { value: null },
					uRes: { value: new C(1, 1) },
					uRefract: { value: +(e === 0) }
				}
			}), n = new h(e === 1 ? a : a.clone(), t);
			n.renderOrder = e === 1 ? 50 : 52, n.position.z = r, this.group.add(n), this.domeMats.push(t);
		}
		let o = this.look.support ?? "none";
		if (o !== "none") {
			let e = this.look.hemi ?? ["#e6f4fa", "#d9e4e8"], t = (t, n) => new p({
				vertexShader: R,
				fragmentShader: z,
				transparent: !0,
				uniforms: {
					uKind: { value: t },
					uGrain: { value: n },
					uR: { value: i },
					uOpacity: { value: this.look.opacity },
					uEye: { value: new b() },
					uEnv: { value: this.env },
					uLight: { value: new b(.3, -.5, .8) },
					uLightColor: { value: new s("#ffffff") },
					uLightI: { value: .5 },
					uSky: { value: new s(e[0]) },
					uGround: { value: new s(e[1]) },
					uTop: { value: new s(o === "wood" ? "#8a6446" : "#f7f9fb") },
					uFoot: { value: new s(o === "wood" ? "#5a3f2b" : "#8fa3b8") },
					uFootZ: { value: -.302 * i }
				}
			}), n = new f(H().map(([e, t]) => new C(e * i, t * i))).getPoints(72).reverse(), a = t(0, 0), c = new h(new E(n, 160).rotateX(Math.PI / 2), a);
			c.position.z = r, c.renderOrder = 48, this.group.add(c), this.litMats.push(a);
			let l = [];
			for (let e = 0; e <= 24; e++) {
				let t = e / 24;
				l.push(new C((.94 + .05 * t) * i, i * .026 * Math.sin(t * Math.PI * .62) ** 1.4 + .4));
			}
			l.reverse();
			let u = t(2, .006);
			u.side = 2;
			let d = new h(new E(l, 256).rotateX(Math.PI / 2), u);
			d.position.z = r, d.renderOrder = 53, this.group.add(d), this.litMats.push(u), this.shadowMat = new p({
				vertexShader: B,
				fragmentShader: V,
				transparent: !0,
				depthWrite: !1,
				uniforms: {
					uR: { value: i },
					uOpacity: { value: this.look.opacity },
					uAway: { value: new C() },
					uFootR: { value: 1.15 }
				}
			});
			let m = new h(new w(i * 3.2, i * 3.2), this.shadowMat);
			m.position.z = r - .302 * i - .5, m.renderOrder = 47, this.group.add(m);
		}
		let c = this.look.flag;
		if (c) {
			let [i, a] = A([t, n])(c.at[0], c.at[1]), o = e.queryTerrainElevation?.(c.at) ?? r, s = 1.5 * c.scale, l = 1 * c.scale, u = c.base + c.pole * c.scale / 2, f = new h(new v(.06 * c.scale, .08 * c.scale, u - c.base, 8).rotateX(Math.PI / 2), new d({ color: "#8c939b" }));
			f.position.set(i, a, o + (c.base + u) / 2), f.renderOrder = 46, this.group.add(f), this.flagMat = new p({
				vertexShader: U,
				fragmentShader: W,
				side: 2,
				transparent: !0,
				uniforms: {
					uTime: { value: 0 },
					uAmp: { value: Math.min(.12, .03 + c.wind * .012) },
					uFreq: { value: 1.6 + c.wind * .25 },
					uW: { value: s },
					uOpacity: { value: 1 }
				}
			});
			let m = new w(s, l, 32, 8).translate(s / 2, 0, 0).rotateX(Math.PI / 2), g = new h(m, this.flagMat);
			g.rotation.z = Math.PI / 2 - c.toward * Math.PI / 180, g.position.set(i, a, o + u - l / 2), g.renderOrder = 46, this.group.add(g);
		}
		let l = this.look.snow;
		if (l && l.count > 0) {
			let e = new Float32Array(l.count * 3);
			for (let t = 0; t < l.count; t++) e[t * 3] = G(t, 1), e[t * 3 + 1] = G(t, 2), e[t * 3 + 2] = G(t, 3);
			let t = new g();
			t.setAttribute("position", new D(new Float32Array(l.count * 3), 3)), t.setAttribute("aSeed", new D(e, 3)), t.boundingSphere = new m(new b(0, 0, i / 2), i * 1.2), this.snowMat = new p({
				vertexShader: I,
				fragmentShader: L,
				transparent: !0,
				depthWrite: !1,
				blending: 2,
				uniforms: {
					uTime: { value: 0 },
					uR: { value: i },
					uFall: { value: l.fall },
					uSize: { value: l.size },
					uPx: { value: Math.min(window.devicePixelRatio, 2) },
					uOpacity: { value: this.look.opacity }
				}
			});
			let n = new _(t, this.snowMat);
			n.position.z = r, n.renderOrder = 53, n.frustumCulled = !1, this.group.add(n);
		}
		e.triggerRepaint();
	}
	render(e, t) {
		if (!this.renderer || !this.group.children.length || this.opacityNow() <= 0 && this.fade.to <= 0 && !this.flagMat && !this.snowMat) return;
		let i = this.opacityNow();
		if (i !== this.fade.to && this.map?.triggerRepaint(), t.defaultProjectionData.projectionTransition > .01) return;
		if (k(this.camera, t, this.origin), this.inv.copy(this.camera.projectionMatrix).invert(), this.eye.set(0, 0, 1, 0).applyMatrix4(this.inv), Math.abs(this.eye.w) > 1e-12) for (let e of this.domeMats) e.uniforms.uEye && e.uniforms.uEye.value.set(this.eye.x / this.eye.w, this.eye.y / this.eye.w, this.eye.z / this.eye.w), e.uniforms.uOpacity.value = i;
		if (Math.abs(this.eye.w) > 1e-12) for (let e of this.litMats) e.uniforms.uEye.value.set(this.eye.x / this.eye.w, this.eye.y / this.eye.w, this.eye.z / this.eye.w);
		this.applyLight();
		let a = this.still && !n();
		this.flagMat && (this.flagMat.uniforms.uTime.value = a ? 0 : r(), a || this.map?.triggerRepaint()), this.snowMat && (this.snowMat.uniforms.uSize.value = this.look.snow?.size ?? 0, this.snowMat.uniforms.uFall.value = this.look.snow?.fall ?? 0, this.snowMat.uniforms.uTime.value = a ? 0 : r(), this.snowMat.uniforms.uOpacity.value = 1, a || this.map?.triggerRepaint()), i > 0 && this.copyFrame(), j(this.renderer, this.scene, this.camera, t, this.origin);
	}
	copyFrame() {
		let e = this.renderer;
		if (!e) return;
		let t = e.domElement.width, n = e.domElement.height;
		(!this.frame || this.frame.image.width !== t || this.frame.image.height !== n) && (this.frame?.dispose(), this.frame = new i(t, n), this.frame.minFilter = this.frame.magFilter = y), e.resetState(), e.setRenderTarget(null), e.copyFramebufferToTexture(this.frame);
		for (let e of this.domeMats) e.uniforms.uFrame && (e.uniforms.uFrame.value = this.frame, e.uniforms.uRes.value.set(t, n));
	}
	applyLight() {
		let t = this.map;
		if (!t) return;
		let n = t.getLight(), r = JSON.stringify(n) + this.opacityNow().toFixed(3);
		if (r === this.lightKey) return;
		this.lightKey = r;
		let [i, a, o] = e(n.position ?? [
			1.15,
			210,
			30
		]), s = new b(i, -a, o).normalize();
		for (let e of this.litMats) e.uniforms.uLight.value.copy(s), e.uniforms.uLightI.value = typeof n.intensity == "number" ? n.intensity : .5, e.uniforms.uLightColor.value.set(typeof n.color == "string" ? n.color : "#ffffff"), e.uniforms.uOpacity.value = this.opacityNow();
		this.shadowMat && (this.shadowMat.uniforms.uAway.value.set(-s.x, -s.y).normalize(), this.shadowMat.uniforms.uOpacity.value = this.opacityNow());
	}
};
export { K as GlassDomeLayer };
