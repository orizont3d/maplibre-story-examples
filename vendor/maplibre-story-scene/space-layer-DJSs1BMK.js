import { a as e, c as t, i as n, l as r, n as i, o as a, r as o, s, t as c } from "./globe-math-DRWM7NY1.js";
import { t as l } from "./motion-jNm3kfKg.js";
import { t as u } from "./anim-clock-CcNz7O9S.js";
import { B as d, Bn as f, D as p, Dn as m, En as h, Fn as g, On as _, Vt as v, b as y, f as b, fn as x, nr as S, o as C, qt as w, x as T, y as E, zt as D } from "./three.module-DNVJTf8V.js";
import { i as O, n as k, r as A, t as j } from "./renderers-BXDaajMb.js";
import { t as M } from "./frame-cap-CHsbSzOC.js";
import { n as N } from "./earth-textures-CAxLgfa5.js";
import { n as P, t as F } from "./star-catalog-BSzww-ye.js";
import { t as I } from "./moon-phase-CgGBkVO8.js";
import { t as L } from "./start-credit-BaRVPbsF.js";
var R = "\nuniform float uShell;\nvarying vec3 vNormal;\nvarying vec3 vPos;\nvoid main() {\n  vNormal = normalize(position);\n  vPos = position * uShell;\n  gl_Position = projectionMatrix * vec4(vPos, 1.0);\n}", z = "\nuniform vec3 uCamera;\nuniform float uFade;\nvarying vec3 vNormal;\nvarying vec3 vPos;\nvoid main() {\n  // The shell behind the planet must not show through it: drop the fragment if the ray from the camera hits the unit\n  // sphere before reaching it (the planet does not write depth, so the depth test cannot do this).\n  vec3 ray = vPos - uCamera;\n  float dist = length(ray);\n  vec3 dir = ray / dist;\n  float b = dot(uCamera, dir);\n  float c = dot(uCamera, uCamera) - 1.0;\n  float disc = b * b - c;\n  if (disc > 0.0) {\n    float t = -b - sqrt(disc);\n    if (t > 0.0 && t < dist) discard;\n  }\n  // The original globe's atmosphere, to the letter: fresnel pow 4 on the back shell at 1.03,\n  // (0.10, 0.55, 0.75) x fres x 0.18, alpha fres x 0.18.\n  vec3 view = normalize(uCamera - vPos);\n  float fresnelTerm = 1.0 - clamp(dot(vNormal, view), 0.0, 1.0);\n  float fres = fresnelTerm * fresnelTerm * fresnelTerm * fresnelTerm;\n  gl_FragColor = vec4(vec3(0.10, 0.55, 0.75) * fres * 0.18, fres * 0.18 * uFade);\n}", B = "\nuniform sampler2D uDay;\nuniform sampler2D uNightLights;\nuniform vec3 uSun;\nuniform float uFade;\nuniform float uFlat;\nvarying vec3 vNormal;\nvarying vec3 vPos;\nconst float PI = 3.141592653589793;\nvoid main() {\n  vec3 n = normalize(vPos);\n  float lat = asin(clamp(n.y, -1.0, 1.0));\n  vec2 uv = vec2(atan(n.x, n.z) / (2.0 * PI) + 0.5, lat / PI + 0.5);\n  // The original globe's surface shader, to the letter: the day and the night textures as they are, blended\n  // across a soft terminator on the real Sun; nothing else added.\n  float light = dot(n, normalize(uSun));\n  float blend = uFlat > 0.5 ? 1.0 : smoothstep(-0.2, 0.2, light);\n  vec3 colour = mix(texture2D(uNightLights, uv).rgb, texture2D(uDay, uv).rgb, blend);\n  gl_FragColor = vec4(colour, uFade);\n}", V = "\nvarying vec2 vUv;\nvoid main() {\n  vUv = uv;\n  vec4 clip = projectionMatrix * modelViewMatrix * vec4(position * 40.0, 1.0);\n  clip.z = clip.w * 0.99999;\n  gl_Position = clip;\n}", H = "\nuniform sampler2D uSky;\nuniform float uFade;\nvarying vec2 vUv;\nvoid main() {\n  // The original globe's star background: the picture as it is, on the sphere's own uv, no gain, no floor.\n  gl_FragColor = vec4(texture2D(uSky, vUv).rgb * uFade, uFade);\n}", U = "\nattribute float aMag;\nattribute float aCi;\nuniform float uTime;\nuniform float uPixelRatio;\nvarying vec3 vColor;\nvarying float vAlpha;\nvarying float vSize;\nvec3 bv(float ci) {\n  // blue-white (B-V -0.3) to orange (B-V 1.5)\n  float t = clamp((ci + 0.3) / 1.8, 0.0, 1.0);\n  return mix(vec3(0.70, 0.82, 1.0), vec3(1.0, 0.78, 0.55), t);\n}\nvoid main() {\n  vec4 clip = projectionMatrix * modelViewMatrix * vec4(position * 40.0, 1.0);\n  clip.z = clip.w * 0.99999;\n  gl_Position = clip;\n  float bright = clamp((6.5 - aMag) / 7.5, 0.0, 1.0);\n  float tw = 0.82 + 0.18 * sin(uTime * 1.7 + position.x * 91.0 + position.y * 57.0);\n  gl_PointSize = (1.6 + 4.6 * pow(bright, 1.6)) * uPixelRatio;\n  vSize = gl_PointSize;\n  vColor = mix(vec3(1.0), bv(aCi), 0.55);\n  vAlpha = (0.45 + 0.55 * bright) * tw;\n}", W = "\nuniform float uFade;\nvarying vec3 vColor;\nvarying float vAlpha;\nvarying float vSize;\nvoid main() {\n  vec2 c = gl_PointCoord - 0.5;\n  float r = length(c);\n  if (r > 0.5 && vSize >= 3.0) discard;\n  // a bright core and a soft rim, so small stars stay crisp and big ones glow\n  float core = smoothstep(0.22, 0.0, r);\n  float rim = smoothstep(0.5, 0.0, r) * 0.45;\n  // a point of one or two pixels is sampled away from its centre: give it full light, keep the falloff for big ones\n  float shape = vSize < 3.0 ? 1.0 : clamp(core + rim, 0.0, 1.0);\n  float a = shape * vAlpha * uFade;\n  // premultiplied: the map canvas is transparent in space and the browser composites it as premultiplied alpha\n  gl_FragColor = vec4(vColor * a, a);\n}", G = "\nvarying vec3 vN;\nvarying vec3 vLocal;\nvoid main() {\n  vLocal = normalize(position);\n  vN = normalize(mat3(modelMatrix) * normal);\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}", K = "\nuniform sampler2D uMoon;\nuniform vec3 uSun;\nuniform float uFade;\nvarying vec3 vN;\nvarying vec3 vLocal;\nconst float PI = 3.141592653589793;\nvoid main() {\n  vec2 uv = vec2(atan(vLocal.x, vLocal.z) / (2.0 * PI) + 0.5, asin(clamp(vLocal.y, -1.0, 1.0)) / PI + 0.5);\n  vec3 tex = texture2D(uMoon, uv).rgb;\n  float light = clamp(dot(normalize(vN), uSun), 0.0, 1.0);\n  vec3 colour = tex * (0.04 + 1.05 * light);\n  gl_FragColor = vec4(colour, uFade);\n}", q = "\nattribute vec3 aColor;\nattribute float aSize;\nuniform float uPixelRatio;\nvarying vec3 vColor;\nvoid main() {\n  vec4 clip = projectionMatrix * modelViewMatrix * vec4(position * 40.0, 1.0);\n  clip.z = clip.w * 0.99998;\n  gl_Position = clip;\n  gl_PointSize = aSize * 3.0 * uPixelRatio;\n  vColor = aColor;\n}", J = "\nuniform float uFade;\nvarying vec3 vColor;\nvoid main() {\n  float r = length(gl_PointCoord - 0.5) * 2.0;\n  if (r > 1.0) discard;\n  float core = smoothstep(0.34, 0.18, r);\n  float halo = exp(-r * r * 9.0) * 0.55;\n  float a = clamp(core + halo, 0.0, 1.0) * uFade;\n  gl_FragColor = vec4(mix(vColor, vec3(1.0), core * 0.5) * a, a);\n}", Y = 1.03, X = class {
	id = "three:space";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new m();
	camera = new T();
	inverse = new D();
	uniforms;
	skin;
	clouds;
	cloudUniforms = {
		uClouds: { value: null },
		uSun: { value: new S(0, 0, 1) },
		uFade: { value: 1 },
		uShift: { value: 0 },
		uOpacity: { value: .8 },
		uMoonLit: { value: .5 }
	};
	cloudTurn = 40;
	stars;
	moon;
	bodies;
	when = null;
	starUniforms = {
		uTime: { value: 0 },
		uPixelRatio: { value: 1 },
		uFade: { value: 1 }
	};
	sky;
	skyUniforms = {
		uSky: { value: null },
		uFade: { value: 1 }
	};
	skyMapOn = !0;
	cloudMat;
	sunLight;
	reducedMotion = l();
	debugOnly = null;
	onReady;
	readyFired = !1;
	constructor(e, t = null, n) {
		this.uniforms = {
			uShell: { value: 1 },
			uRimOuter: { value: new p(e.rim) },
			uPower: { value: 3 },
			uIntensity: { value: .85 },
			uOuter: { value: Y },
			uNightRim: { value: .06 },
			uMie: { value: .8 },
			uCamera: { value: new S(0, 0, 5) },
			uSun: { value: new S(0, 0, 1) },
			uRim: { value: new p(e.rim) },
			uWarm: { value: new p(e.warm) },
			uNight: { value: new p(e.night) },
			uFade: { value: 1 },
			uSkinFade: { value: 1 },
			uFlat: { value: 0 },
			uDay: { value: null },
			uNightLights: { value: null },
			uGlow: { value: null },
			uWater: { value: null },
			uLightsGlow: { value: .6 }
		};
		let r = (e, t) => new f().load(e, (e) => {
			e.colorSpace = "", e.anisotropy = 8, this.uniforms[t].value = e, this.map?.triggerRepaint();
		});
		r("/textures/earth-day.jpg", "uDay"), r("/textures/night.jpg", "uNightLights"), r("/textures/earth-night-glow.jpg", "uGlow"), r("/textures/earth-water.png", "uWater");
		let i = new v(new g(Y, 96, 64), new _({
			vertexShader: R,
			fragmentShader: z,
			uniforms: this.uniforms,
			side: 1,
			transparent: !0,
			depthWrite: !1,
			blending: 2
		})), a = {
			...this.uniforms,
			uFade: this.uniforms.uSkinFade,
			uShell: { value: 1 }
		}, o = new v(new g(1.0015, 160, 120), new _({
			vertexShader: R,
			fragmentShader: B,
			uniforms: a,
			transparent: !0,
			depthWrite: !0,
			depthTest: !0
		}));
		o.renderOrder = 0, i.renderOrder = 1, this.cloudUniforms.uSun = this.uniforms.uSun, this.cloudMat = new w({
			transparent: !0,
			opacity: .4,
			depthWrite: !1
		}), L() && new f().load(`/${N("clouds-start")}`, (e) => {
			e.colorSpace = h, e.anisotropy = 8, this.cloudMat.map = e, this.cloudMat.needsUpdate = !0, this.cloudUniforms.uClouds.value = e, this.map?.triggerRepaint();
		});
		let s = new v(new g(1.01, 160, 120), this.cloudMat);
		this.sunLight = new d("#ffffff", 1.2), this.scene.add(this.sunLight, new b("#ffffff", 2)), s.renderOrder = .5, s.visible = !1, this.clouds = s, this.skin = o, (t === "skin" || t === "flat") && (i.visible = !1), t === "halo" && (o.visible = !1), n && this.setLook(n, e.rim), t === "flat" && (this.uniforms.uFlat.value = 1), this.debugOnly = t, this.scene.add(i, o, s), (t === "skin" || t === "halo" || t === "flat") && (s.visible = !1), this.loadStars(), this.loadSky();
		let c = new f().load("/space/moon.jpg", (e) => {
			e.colorSpace = "", this.map?.triggerRepaint();
		});
		this.moon = new v(new g(.27, 64, 48), new _({
			vertexShader: G,
			fragmentShader: K,
			uniforms: {
				uMoon: { value: c },
				uSun: this.uniforms.uSun,
				uFade: this.uniforms.uFade
			}
		})), this.moon.renderOrder = 3, (t === "skin" || t === "halo" || t === "flat") && (this.moon.visible = !1), this.scene.add(this.moon), this.addBodies();
	}
	addBodies() {
		let e = ["sun", ...t], n = new y(), r = new Float32Array(e.length * 3), i = new Float32Array(e.length);
		e.forEach((e, t) => {
			let n = new p(e === "sun" ? "#ffe2a8" : s[e].color);
			r.set([
				n.r,
				n.g,
				n.b
			], t * 3), i[t] = e === "sun" ? 16 : s[e].size;
		}), n.setAttribute("position", new E(new Float32Array(e.length * 3), 3)), n.setAttribute("aColor", new E(r, 3)), n.setAttribute("aSize", new E(i, 1)), this.bodies = new x(n, new _({
			vertexShader: q,
			fragmentShader: J,
			uniforms: {
				uPixelRatio: this.starUniforms.uPixelRatio,
				uFade: this.starUniforms.uFade
			},
			transparent: !0,
			depthWrite: !1,
			depthTest: !1,
			blending: 5,
			blendEquation: 100,
			blendSrc: 201,
			blendDst: 201,
			blendSrcAlpha: 201,
			blendDstAlpha: 201
		})), this.bodies.frustumCulled = !1, this.bodies.renderOrder = -1, (this.debugOnly === "skin" || this.debugOnly === "halo" || this.debugOnly === "flat") && (this.bodies.visible = !1), this.scene.add(this.bodies);
	}
	placeBodies(e) {
		if (!this.bodies) return;
		let n = this.bodies.geometry.getAttribute("position");
		["sun", ...t].forEach((t, i) => {
			let o = r(t, e);
			n.setXYZ(i, ...a(o.ra * 15, o.dec));
		}), n.needsUpdate = !0, this.bodies.rotation.y = -i(e) * Math.PI / 180;
	}
	loadSky() {
		new f().load("/textures/starmap_4k.jpg", (e) => {
			e.colorSpace = "", e.anisotropy = 4, this.skyUniforms.uSky.value = e, this.sky = new v(new g(1, 64, 64), new _({
				vertexShader: V,
				fragmentShader: H,
				uniforms: this.skyUniforms,
				side: 1,
				depthWrite: !1,
				depthTest: !1
			})), this.sky.frustumCulled = !1, this.sky.renderOrder = -2, this.sky.visible = this.skyMapOn && this.debugOnly !== "skin" && this.debugOnly !== "flat", this.scene.add(this.sky), this.stars && (this.stars.visible = this.stars.visible && !this.sky.visible), this.map?.triggerRepaint();
		});
	}
	async loadStars() {
		try {
			let e = await F();
			if (!e) return;
			let t = P(C, e);
			this.stars = new x(t, new _({
				vertexShader: U,
				fragmentShader: W,
				uniforms: this.starUniforms,
				transparent: !0,
				depthWrite: !1,
				depthTest: !1,
				blending: 5,
				blendEquation: 100,
				blendSrc: 201,
				blendDst: 201,
				blendSrcAlpha: 201,
				blendDstAlpha: 201
			})), this.stars.frustumCulled = !1, this.stars.renderOrder = -1, (this.debugOnly === "skin" || this.debugOnly === "flat" || this.sky?.visible) && (this.stars.visible = !1), this.scene.add(this.stars), this.map?.triggerRepaint();
		} catch {}
	}
	setDate(e) {
		this.when = e, this.map?.triggerRepaint();
	}
	setLook(e, t) {
		this.skyMapOn = e.skyMap, this.sky && (this.sky.visible = e.skyMap && this.debugOnly !== "skin" && this.debugOnly !== "flat", this.stars && (this.stars.visible = !this.sky.visible && this.debugOnly !== "skin" && this.debugOnly !== "flat")), this.uniforms.uRim.value.set(e.rimA || t), this.uniforms.uRimOuter.value.set(e.rimB || e.rimA || t), this.uniforms.uPower.value = Math.max(.5, e.power), this.uniforms.uIntensity.value = Math.max(0, e.intensity);
		let n = Math.min(1.6, Math.max(1.01, e.width));
		this.uniforms.uOuter.value = n, this.uniforms.uShell.value = n / Y, this.cloudUniforms.uOpacity.value = Math.max(0, Math.min(1, e.clouds)), this.cloudTurn = Math.max(1, e.cloudTurn), this.uniforms.uNightRim.value = Math.max(0, Math.min(1, e.nightRim)), this.uniforms.uMie.value = Math.max(0, e.mie), this.uniforms.uLightsGlow.value = Math.max(0, e.lightsGlow), this.map?.triggerRepaint();
	}
	setColors(e) {
		this.uniforms.uRim.value.set(e.rim), this.uniforms.uRimOuter.value.set(e.rim), this.uniforms.uWarm.value.set(e.warm), this.uniforms.uNight.value.set(e.night), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = k(e, t);
	}
	onRemove() {
		j(this.scene), A(this.renderer), this.renderer = void 0;
	}
	render(t, r) {
		let s = r.defaultProjectionData, l = s.projectionTransition;
		if (!this.renderer || l <= .01) return;
		let d = s.mainMatrix;
		this.camera.projectionMatrix.fromArray(Array.from(d)), this.inverse.copy(this.camera.projectionMatrix).invert(), this.camera.projectionMatrixInverse.copy(this.inverse), this.uniforms.uCamera.value.fromArray(c(this.inverse.elements));
		let f = this.when ?? /* @__PURE__ */ new Date(), p = e(f);
		if (this.uniforms.uSun.value.fromArray(a(p.lng, p.lat)), this.cloudUniforms.uMoonLit.value = I(f).lit, this.stars && (this.stars.rotation.y = -i(f) * Math.PI / 180), this.sky) {
			let e = this.uniforms.uCamera.value, t = Math.atan2(e.x, e.z), n = Math.asin(Math.max(-1, Math.min(1, e.y / e.length())));
			this.sky.rotation.set(-.98 * -n, -.98 * t, 0, "YXZ"), this.skyUniforms.uFade.value = l;
		}
		if (this.placeBodies(f), this.moon) {
			let e = o(f), t = n(e.ra, e.dec, f);
			this.moon.position.fromArray(a(t.lng, t.lat)).multiplyScalar(14), this.moon.lookAt(0, 0, 0);
		}
		this.starUniforms.uFade.value = l, this.starUniforms.uPixelRatio.value = this.map?.getPixelRatio() ?? (window.devicePixelRatio || 1), this.reducedMotion || (this.starUniforms.uTime.value = u(), M(this.map)), this.uniforms.uFade.value = l;
		let m = this.map?.getZoom() ?? 0, g = l * (1 - Math.min(1, Math.max(0, (m - 3.6) / 1.6)));
		if (this.uniforms.uSkinFade.value = g, this.skin && this.debugOnly !== "halo" && (this.skin.visible = g > .01 && !!this.uniforms.uDay.value && !!this.uniforms.uNightLights.value), this.clouds && !this.debugOnly) {
			this.clouds.visible = !!this.skin?.visible && this.cloudUniforms.uOpacity.value > 0 && !!this.cloudUniforms.uClouds.value;
			let e = this.reducedMotion ? 0 : u();
			this.cloudUniforms.uFade.value = g, this.cloudUniforms.uShift.value = e / (this.cloudTurn * 60) % 1, this.clouds.rotation.y = this.cloudUniforms.uShift.value * Math.PI * 2, this.sunLight?.position.copy(this.uniforms.uSun.value), this.reducedMotion || M(this.map);
		}
		this.renderer.resetState(), this.renderer.state.buffers.depth.setClear(1), this.renderer.clearDepth();
		let _ = this.renderer;
		O(_, {
			toneMapping: 4,
			outputColorSpace: h,
			sortObjects: !0
		}, () => _.render(this.scene, this.camera)), !this.readyFired && (this.skin?.visible || this.debugOnly === "halo") && (this.readyFired = !0, this.onReady?.());
	}
};
export { X as SpaceLayer };
