import { t as e } from "./quake-pulses-J5LNtOrk.js";
import { a as t, o as n } from "./art-globe-DI7rx-Al.js";
import "./globe-math-DRWM7NY1.js";
import { B as r, Bn as i, D as a, Dn as o, Et as s, Gt as c, Mt as l, On as u, Ot as d, Vt as f, a as p, b as m, cn as h, f as g, fn as _, jn as v, nr as y, ot as b, tr as x, y as S } from "./three.module-DNVJTf8V.js";
import "./layer-camera-C9k3Ox_L.js";
import { n as C } from "./earth-textures-CAxLgfa5.js";
var w = "\nprecision highp float;\nuniform float uGlow; uniform float uRest; uniform sampler2D uSpark; uniform float uHasSpark;\nvarying vec4 vColor; varying float vGlow; varying float vDot; varying float vCore; varying float vRing; varying float vRingA; varying float vHidden;\nvoid main() {\n  if (vHidden > 0.5) discard;\n  float d = length(gl_PointCoord - 0.5) * 2.0;\n  if (d > 1.0) discard;\n  // the point: a disc of the law's radius with a soft rim, a little brighter at its center (the spark)\n  float disc = (1.0 - smoothstep(vCore * 0.78, vCore, d)) * (0.8 + 0.2 * (1.0 - smoothstep(0.0, vCore, d)));\n  // the halo: a faint radial falloff to the sprite's edge\n  float halo = pow(1.0 - smoothstep(0.0, 1.0, d), 2.0);\n  if (uHasSpark > 0.5) { vec4 sp = texture2D(uSpark, gl_PointCoord); halo = sp.a * max(sp.r, max(sp.g, sp.b)); }\n  // the ring: a thin line at its radius\n  float w = max(0.03, vCore * 0.12);\n  float ring = vRing > 0.0 ? (1.0 - smoothstep(0.0, w, abs(d - vRing))) * vRingA : 0.0;\n  float a = disc * vColor.a * vDot + halo * uGlow * vGlow * vColor.a / max(uRest, 0.001) + ring * 0.9;\n  if (a < 0.004) discard;\n  gl_FragColor = vec4(vColor.rgb, min(a, 1.0));\n}", T = "\nprecision highp float;\nuniform sampler2D uSpark; uniform float uHasSpark;\nvarying vec4 vColor; varying float vHidden;\nvoid main() {\n  if (vHidden > 0.5 || uHasSpark < 0.5) discard;\n  gl_FragColor = vec4( vColor.rgb, vColor.a ) * texture2D( uSpark, gl_PointCoord );\n}", E = w, D = "\nvarying vec3 vNormal;\nvoid main() {\n  vNormal = normalize( normalMatrix * normal );\n  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", O = "\nuniform vec3 glowColor; uniform float uStrength;\nvarying vec3 vNormal;\nvoid main() {\n  float intensity = pow( 0.7 - dot( vNormal, vec3( 0.0, 0.0, 1.0 ) ), 4.0 );\n  gl_FragColor = vec4( glowColor, 1.0 ) * intensity * uStrength;\n}", k = "\nattribute vec4 aSpark; attribute vec4 aColor;\nuniform float uTime; uniform float uPx; uniform float uStill; uniform float uPresent;\nuniform float uRise; uniform float uFall; uniform float uHalo; uniform float uRing;\nuniform vec3 uEye; uniform float uThrough;\nvarying vec4 vColor; varying float vGlow; varying float vDot; varying float vCore; varying float vRing; varying float vRingA; varying float vHidden;\nvoid main() {\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n  // behind the horizon of the unit globe as the eye sees it\n  vHidden = uThrough > 0.5 || dot(normalize(position), uEye) > 1.0 ? 0.0 : 1.0;\n  float still = step(0.5, uStill);\n  float rise = max(uRise, 0.001), fall = max(uFall, 0.001);\n  float u = uTime - aSpark.y;\n  float up = smoothstep(0.0, rise, u);\n  float ringOnly = step(1.5, aSpark.w), ringed = step(0.5, aSpark.w);\n  vDot = (1.0 - ringOnly) * max(max(still, step(0.5, uPresent)), up);\n  float once = (1.0 - aSpark.z) * up * (1.0 - smoothstep(rise, rise + fall, u));\n  vGlow = (1.0 - still) * (1.0 - ringOnly) * once;\n  float grown = max(still, smoothstep(0.0, rise + fall, u));\n  float ringPx = aSpark.x * mix(1.0, uRing, grown);\n  float reach = aSpark.x * mix(uHalo, max(uHalo, uRing + 0.6), ringed);\n  reach = max(mix(reach, aSpark.x * (uRing + 0.6), ringOnly), 1.0);\n  vCore = aSpark.x / reach;\n  vRing = mix(-1.0, ringPx / reach, ringed);\n  vRingA = ringed * max(still, up);\n  vColor = aColor;\n  gl_PointSize = 2.0 * reach * uPx;\n}", A = "\nattribute vec4 aSpark; attribute vec4 aColor;\nuniform float uTime; uniform float uPx; uniform float uStill; uniform float uPresent; uniform float uRise; uniform float uFall; uniform float uSpeed; uniform float uDepth; uniform float uPeak; uniform float uSteady; uniform vec2 uView;\nuniform vec3 uEye; uniform float uThrough;\nvarying vec4 vColor; varying float vHidden;\nvoid main() {\n  vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );\n  gl_Position = projectionMatrix * mvPosition;\n  vHidden = uThrough > 0.5 || dot(normalize(position), uEye) > 1.0 ? 0.0 : 1.0;\n  float still = step(0.5, uStill);\n  // the flame's life: up over the rise, over its size by uPeak, settled over the fall (never an on/off)\n  float u = uTime - aSpark.y, up = smoothstep(0.0, max(uRise, 0.001), u);\n  float shown = max(max(still, step(0.5, uPresent)), up) * (1.0 + uPeak * (1.0 - still) * up * (1.0 - smoothstep(uRise, uRise + max(uFall, 0.001), u)));\n  // the original's aSize = sin(0.01 * i + time); uSteady brings it toward a steady glow (0 = as it is)\n  float aSize = mix(mix(sin(aSpark.z + uSpeed * uTime), 1.0, uSteady), 1.0, still);\n  float size = (aSize * aSpark.x) * ( 200.0 / (-mvPosition.z * uDepth) ) * shown * uPx;\n  // a sprite of the event's own flame wanders (aSpark.w px; core/quake-pulses.ts flameDrift), so its outline changes\n  float ph = aSpark.z, f1 = 2.1 + 1.7 * fract(ph * 0.37), f2 = 2.9 + 1.9 * fract(ph * 0.53);\n  vec2 wander = vec2(sin(uTime * f1 + ph * 1.7) * 0.8, 0.55 + 0.6 * sin(uTime * f2 + ph * 2.3)) * aSpark.w * uPx;\n  gl_Position.xy += wander * 2.0 / uView * gl_Position.w;\n  vColor = aColor;\n  gl_PointSize = max(size, 0.0);\n  if (size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);\n}", j = 5.51 / 5.5, M = 1.15, N = .99, P = 9340608, F = .65, I = (e) => new a().setHex(e, l), L = (e) => new Promise((t, n) => new i().load(e, t, void 0, () => n(/* @__PURE__ */ Error(`art globe: ${e} did not load`))));
async function R(e) {
	let [t, n, r, i, a] = await Promise.all([
		L(`${e}art-globe/BlackMarble_2016_01deg.jpg`),
		L(`${e}${C("normal")}`),
		L(`${e}${C("specular")}`),
		L(`${e}textures/spark1.png`),
		fetch(`${e}art-globe/world-110m.json`).then((e) => e.ok ? e.json() : null)
	]);
	for (let e of [
		t,
		n,
		r
	]) e.colorSpace = "";
	return {
		map: t,
		normal: n,
		specular: r,
		spark: i,
		countries: a
	};
}
function z(e, t = ["ATA"]) {
	let n = [];
	for (let r of e?.features ?? []) {
		if (r.id && t.includes(r.id)) continue;
		let e = r.geometry;
		e?.type === "Polygon" ? n.push(e.coordinates) : e?.type === "MultiPolygon" && n.push(...e.coordinates);
	}
	return n;
}
function B(e, n, r = 4) {
	let i = [], a = [], o = (e, r) => {
		i.push(...t(e, r, n)), a.push(e / 360 + .5, r / 180 + .5);
	};
	for (let t of e) {
		let e = t.map((e) => e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.slice(0, -1) : e).filter((e) => e.length >= 3);
		if (!e.length) continue;
		let n = (e) => e.map((e) => new x(e[0], e[1])), i = n(e[0]), a = e.slice(1).map(n), s = [...i, ...a.flat()], c = [];
		try {
			c = v.triangulateShape(i, a);
		} catch {
			c = [];
		}
		for (let [e, t, n] of c) {
			let i = s[e], a = s[t], c = s[n], l = Math.max(Math.abs(i.x - a.x), Math.abs(i.y - a.y), Math.abs(a.x - c.x), Math.abs(a.y - c.y), Math.abs(c.x - i.x), Math.abs(c.y - i.y)), u = Math.max(1, Math.ceil(l / r)), d = (e, t) => {
				let n = e / u, r = t / u;
				return [i.x + (a.x - i.x) * n + (c.x - i.x) * r, i.y + (a.y - i.y) * n + (c.y - i.y) * r];
			};
			for (let e = 0; e < u; e++) for (let t = 0; t < u - e; t++) o(...d(e, t)), o(...d(e + 1, t)), o(...d(e, t + 1)), t < u - e - 1 && (o(...d(e + 1, t)), o(...d(e + 1, t + 1)), o(...d(e, t + 1)));
		}
	}
	return {
		position: new Float32Array(i),
		uv: new Float32Array(a)
	};
}
var V = class {
	canvas;
	renderer;
	scene = new o();
	camera = new h(45, 1, .005, 100);
	landMesh;
	quakes;
	uniforms = {
		uTime: { value: 0 },
		uPx: { value: 1 },
		uStill: { value: 0 },
		uPresent: { value: 1 },
		uRise: { value: .25 },
		uFall: { value: .9 },
		uHalo: { value: 2.5 },
		uRing: { value: 3 },
		uGlow: { value: .3 },
		uRest: { value: 1 },
		uSpark: { value: null },
		uHasSpark: { value: 1 },
		uEye: { value: new y() },
		uThrough: { value: 0 },
		uSpeed: { value: e.speed },
		uDepth: { value: e.globe },
		uPeak: { value: 0 },
		uSteady: { value: 0 },
		uView: { value: new x(1, 1) }
	};
	size = [0, 0];
	glowStrength = { value: 1 };
	flames = !1;
	assets;
	constructor(e, i, a) {
		this.assets = e, this.canvas = document.createElement("canvas"), this.renderer = new p({
			canvas: this.canvas,
			alpha: !1,
			antialias: !1,
			preserveDrawingBuffer: !0
		}), this.renderer.setPixelRatio(1), this.renderer.sortObjects = !1, this.renderer.outputColorSpace = l, this.scene.add(new g(I(4210752), 3 * Math.PI)), this.scene.add(new r(I(16777215), .5 * Math.PI));
		let o = new b(1, 32), h = new c({
			map: e.map,
			bumpMap: e.normal,
			bumpScale: .6,
			specularMap: e.specular,
			specular: I(8421504),
			shininess: 1,
			normalMap: e.normal,
			normalScale: new x(6, 6),
			opacity: .5,
			transparent: !0
		});
		this.scene.add(new f(o, h));
		let v = new f(o.clone(), new u({
			uniforms: {
				glowColor: { value: I(P) },
				uStrength: this.glowStrength
			},
			vertexShader: D,
			fragmentShader: O,
			side: 1,
			depthWrite: !0,
			blending: 2,
			transparent: !0
		}));
		v.scale.setScalar(M), this.scene.add(v);
		let y = z(e.countries), C = B(y, j), w = new m();
		w.setAttribute("position", new S(C.position, 3)), w.setAttribute("normal", new S(C.position.map((e) => e / j), 3)), w.setAttribute("uv", new S(C.uv, 2)), this.landMesh = new f(w, new c({
			map: e.map,
			shininess: 4,
			transparent: !0,
			opacity: 1,
			side: 2
		})), this.scene.add(this.landMesh);
		let L = [];
		for (let e of y) for (let r of e) {
			let e = n(r).map((e) => t(e[0], e[1], j));
			for (let t = 0; t + 1 < e.length; t++) L.push(...e[t], ...e[t + 1]);
		}
		let R = new m();
		R.setAttribute("position", new S(new Float32Array(L), 3)), this.scene.add(new d(R, new s({
			color: I(P),
			opacity: F,
			transparent: !0
		}))), this.uniforms.uSpark.value = e.spark;
		let V = !!a.flames, H = new u({
			uniforms: this.uniforms,
			vertexShader: V ? A : k,
			fragmentShader: V ? T : E,
			blending: 2,
			depthTest: !1,
			depthWrite: !1,
			transparent: !0
		});
		this.flames = V, this.quakes = new _(new m(), H), this.quakes.frustumCulled = !1, this.quakes.scale.setScalar(N), this.scene.add(this.quakes), this.set(i, a);
	}
	set(n, r) {
		let i = n.length, a = this.uniforms;
		a.uRise.value = r.rise, a.uFall.value = r.fall, a.uHalo.value = Math.max(1, r.halo), a.uRing.value = Math.max(1, r.ring), a.uGlow.value = r.glow, a.uRest.value = r.rest, a.uPresent.value = +!!r.present;
		let o = new Float32Array(i * 3), s = new Float32Array(i * 4), c = new Float32Array(i * 4);
		a.uSpeed.value = r.flames?.speed ?? e.speed, a.uPeak.value = r.flames?.peak ?? 0, a.uSteady.value = r.flames?.steady ?? 0, n.forEach((e, n) => {
			o.set(t(e.lng, e.lat), n * 3), s.set(this.flames ? [
				e.mag ?? 0,
				e.at,
				e.phase ?? 0,
				e.drift ?? 0
			] : [
				e.radius,
				e.at,
				+!!e.soft,
				e.mark
			], n * 4), c.set([...e.color, e.alpha], n * 4);
		});
		let l = new m();
		l.setAttribute("position", new S(o, 3)), l.setAttribute("aSpark", new S(s, 4)), l.setAttribute("aColor", new S(c, 4)), this.quakes.geometry.dispose(), this.quakes.geometry = l;
	}
	render(n) {
		if (this.renderer.getContext().isContextLost()) throw Error("art globe: the WebGL context was lost");
		let r = Math.max(1, Math.round(n.w)), i = Math.max(1, Math.round(n.h));
		(this.size[0] !== r || this.size[1] !== i) && (this.renderer.setSize(r, i, !1), this.size = [r, i]);
		let a = this.camera;
		a.fov = n.fovDeg, a.aspect = r / i, a.near = Math.max(5e-4, (n.distance - 1) * .5), a.far = n.distance + 2, a.position.set(...t(n.lng, n.lat, n.distance)), a.up.set(0, 1, 0), a.lookAt(0, 0, 0), n.roll && a.rotateZ(n.roll), a.updateProjectionMatrix(), a.updateMatrixWorld();
		let o = this.uniforms;
		return o.uStill.value = +(n.time === null), o.uTime.value = n.time ?? 0, o.uPx.value = this.flames ? i / 1080 : Math.min(r, i) / 1080, o.uView.value.set(r, i), o.uDepth.value = e.globe * Math.tan(n.fovDeg * Math.PI / 360) / Math.tan(e.fovDeg * Math.PI / 360), o.uEye.value.copy(a.position), o.uThrough.value = +!!n.through, this.landMesh.visible = n.land, this.glowStrength.value = Math.min(1, Math.max(0, n.glow ?? 1)), this.renderer.setClearColor(I(parseInt(/^#([0-9a-f]{6})$/i.exec(n.bg)?.[1] ?? "000000", 16)), 1), this.renderer.render(this.scene, a), this.canvas;
	}
	dispose() {
		this.scene.traverse((e) => {
			let t = e;
			t.geometry?.dispose?.(), (Array.isArray(t.material) ? t.material : t.material ? [t.material] : []).forEach((e) => e.dispose());
		});
		for (let e of [
			this.assets.map,
			this.assets.normal,
			this.assets.specular,
			this.assets.spark
		]) e.dispose();
		this.renderer.dispose(), this.renderer.forceContextLoss();
	}
};
export { V as ArtGlobeScene, z as countryPolygons, R as loadArtGlobeAssets };
