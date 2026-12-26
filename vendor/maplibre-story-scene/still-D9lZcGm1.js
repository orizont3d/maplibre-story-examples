import { t as e } from "./motion-jNm3kfKg.js";
import { $n as t, B as n, Bn as r, D as i, Dn as a, En as o, Fn as s, Ht as c, It as l, Mt as u, On as d, Q as f, Qn as p, R as m, Vt as h, Xn as g, a as _, b as v, cn as y, ct as ee, dt as te, f as b, h as x, hn as S, it as ne, kt as C, nr as w, or as T, q as re, qt as ie, rn as ae, rr as oe, rt as se, sn as ce, tr as E, xn as le, y as ue, z as D, zn as de } from "./three.module-DNVJTf8V.js";
import { n as fe, t as pe } from "./earth-textures-CAxLgfa5.js";
import { t as me } from "./moon-phase-CgGBkVO8.js";
import { t as he } from "./start-credit-BaRVPbsF.js";
import { t as ge } from "./end-prep-serial-bk2FCpyd.js";
var _e = "attribute float aBirth;\nattribute float aPeak;\nattribute float aDeath;\nattribute float aIntensity;\nattribute vec3 aColor;\n\nuniform float uTime;      // Current simulation time\nuniform float uFocusId;   // Selected quake ID\nuniform float uIdleTime;  // Wall-clock seconds for pulse when paused\n\nvarying float vLife; \nvarying float vShock;     // New: Pass shockwave intensity to fragment\nvarying vec3 vColor;\nvarying float vIntensity;\nvarying float vInstanceId;\n\nvoid main() {\n  vColor = aColor;\n  vIntensity = aIntensity;\n  vInstanceId = float(gl_InstanceID);\n\n  // --- GPU CULLING: Collapse vertices outside lifecycle range ---\n  // This ensures zero fragments are processed for inactive eruptions\n  if (uTime < aBirth || uTime > aDeath) {\n    gl_Position = vec4(0.0, 0.0, 0.0, 1.0);\n    vLife = 0.0;\n    vShock = 0.0;\n    return;\n  }\n\n  float life = 0.0;\n  float shockLife = 0.0;\n\n  // --- Core Eruption Life ---\n  float denomRise = max(0.0001, (aPeak - aBirth));\n  float denomFall = max(0.0001, (aDeath - aPeak));\n  if (uTime < aPeak) {\n    life = (uTime - aBirth) / denomRise;\n  } else {\n    life = 1.0 - (uTime - aPeak) / denomFall;\n  }\n\n  // --- Shockwave Life ---\n  // The shockwave happens quickly during the 'rise' phase\n  float shockDuration = (aPeak - aBirth) * 1.5; \n  shockLife = clamp((uTime - aBirth) / shockDuration, 0.0, 1.0);\n  \n  float easedLife = smoothstep(0.0, 1.0, life);\n  vLife = easedLife;\n  \n  // The shockwave expands from 1.0 to 4.0 scale and fades out\n  // Use a 'sqrt' or 'pow' to make the expansion feel like it has momentum\n  vShock = (1.0 - smoothstep(0.0, 1.0, shockLife)); \n\n  // --- Selection Pulse (uIdleTime so pulse continues when sim paused) ---\n  float pulseScale = 1.0;\n  if (abs(uFocusId - vInstanceId) < 0.1) {\n    pulseScale = 1.0 + sin(uIdleTime * 10.0) * 0.4;\n  }\n\n  // Combine scaling:\n  // Base geometry is scaled by the core lifecycle. \n  // We can \"extrude\" the geometry for the shockwave by using vShock in the fragment shader.\n  vec3 transformed = position * easedLife * pulseScale;\n\n  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(transformed, 1.0);\n}", ve = "precision highp float;\n\nvarying float vLife;\nvarying float vShock; \nvarying vec3 vColor;\nvarying float vIntensity;\nvarying float vInstanceId;\n\nuniform float uFocusId;\n\nvoid main() {\n  float bloomGain = 6.0;\n  if (abs(uFocusId - vInstanceId) < 0.1) bloomGain = 12.0;\n\n  // Core color\n  vec3 coreCol = vColor * vLife * vIntensity * bloomGain;\n\n  // Shockwave ring: Only visible if vShock > 0\n  // We simulate a ring by looking at the distance from the center (UVs or position)\n  // Since this is an InstancedMesh of Spheres, we can use the alpha to create the ring\n  float ring = smoothstep(0.4, 0.5, vShock) * (1.0 - smoothstep(0.5, 0.6, vShock));\n  vec3 shockCol = vColor * ring * vShock * 15.0;\n\n  gl_FragColor = vec4(coreCol + shockCol, max(vLife, ring * vShock));\n}";
function O(e, t, n, r) {
	let i = (90 - e) * (Math.PI / 180), a = (t + 180) * (Math.PI / 180), o = -(n * Math.sin(i) * Math.cos(a)), s = n * Math.cos(i), c = n * Math.sin(i) * Math.sin(a);
	return r ? (r.set(o, s, c), r) : new w(o, s, c);
}
function ye(e, t) {
	let n = Math.min(Math.max(e / 7, 0), 1), r = Math.min(t / 700, 1);
	return {
		intensity: .5 + n * 1.5,
		scale: .6 + n * 1.2,
		pulseSpeed: .8 + n * 2,
		color: r < .3 ? [
			1.2,
			.4,
			.1
		] : r < .6 ? [
			1,
			.2,
			.2
		] : [
			.6,
			.1,
			.4
		]
	};
}
var be = (typeof location > "u" ? new URLSearchParams() : new URLSearchParams(location.search)).get("still") === "1", k = () => be, A = ye(6.5, 10), xe = 4, j = new ae(), Se = 1.5;
function Ce(t, n, r, a = -1, c) {
	let l = e() || k();
	if (!n && l && c === void 0) return null;
	let u = t.length, f = new Float32Array(u), p = new Float32Array(u), m = new Float32Array(u), h = new Float32Array(u), g = new Float32Array(u * 3), _ = new Float32Array(u);
	t.forEach((e, t) => {
		f[t] = n ? -1 : c !== void 0 && t === a ? c - .6 : 0, p[t] = n ? 0 : .6, m[t] = n ? 1e9 : 2.6, h[t] = A.intensity * (n ? .45 : 1), _[t] = A.pulseSpeed;
		let s = new i().setStyle(r).getRGB({
			r: 0,
			g: 0,
			b: 0
		}, o);
		g.set([
			s.r,
			s.g,
			s.b
		], t * 3);
	});
	let v = new s(.02, 8, 8), y = (e, t, n) => v.setAttribute(e, new ee(t, n));
	y("aBirth", f, 1), y("aPeak", p, 1), y("aDeath", m, 1), y("aIntensity", h, 1), y("aColor", g, 3), y("aPulseSpeed", _, 1);
	let b = {
		uTime: { value: n ? 10 : c ?? 0 },
		uNow: { value: 0 },
		uFocusId: { value: a },
		uFocusTime: { value: 0 },
		uIdleTime: { value: 0 }
	}, x = new d({
		vertexShader: _e,
		fragmentShader: ve,
		uniforms: b,
		transparent: !0,
		depthWrite: !1,
		blending: 2,
		toneMapped: !1
	}), S = new te(v, x, u);
	return t.forEach((e, t) => {
		O(e.lat, e.lng, 1.01, j.position), j.scale.setScalar(A.scale * (n ? .2 : .4) * (c !== void 0 && t === a ? Se : 1)), j.updateMatrix(), S.setMatrixAt(t, j.matrix);
	}), S.instanceMatrix.needsUpdate = !0, {
		mesh: S,
		frame: (e) => {
			n || (b.uTime.value = c ?? (l ? 5 : e % xe));
		},
		dispose: () => {
			v.dispose(), x.dispose(), S.dispose();
		}
	};
}
var M = new w(), N = new w(), we = new w();
function Te(e, t) {
	N.subVectors(e, t);
	let n = -t.dot(N) / N.lengthSq();
	return n <= 0 || n >= 1 || we.copy(t).addScaledVector(N, n).lengthSq() >= 1;
}
function Ee(e, t, { camera: n, size: r }) {
	for (let { id: i, at: a } of e) {
		let e = t.current.get(i);
		if (!e) continue;
		let o = Te(a, n.position);
		if (e.dataset.facing === "1" !== o && (e.dataset.facing = o ? "1" : "0", e.tabIndex = o ? 0 : -1), !o) continue;
		M.copy(a).project(n);
		let s = (M.x + 1) / 2 * r.width;
		e.style.left = `${s}px`, e.style.top = `${(1 - M.y) / 2 * r.height}px`;
		let c = s + e.offsetWidth - 12 > r.width - 8;
		e.classList.contains("is-left") !== c && e.classList.toggle("is-left", c);
	}
}
var De = (t) => [
	t.cities.map((e) => `${e.id}:${e.lng}:${e.lat}:${e.name}`).join("|"),
	t.accent ?? "",
	!!t.steadyOnly,
	t.focus ?? "",
	t.flareAt ?? "",
	e() || k()
].join("#");
function Oe(e, t) {
	let { cities: n, labels: r, accent: i = "#43d9cd", steadyOnly: a = !1, focus: o, flareAt: s } = t;
	if (!n.length) return {
		meshes: [],
		cities: n,
		frame: () => {},
		dispose: () => {}
	};
	let c = o ? n.findIndex((e) => e.id === o) : -1, l = [Ce(n, !0, i, c, s), ...a ? [] : [Ce(n, !1, i, c, s)]].filter((e) => e !== null);
	for (let t of l) e.add(t.mesh);
	let u = n.map((e) => ({
		id: e.id,
		at: O(e.lat, e.lng, 1.01)
	}));
	return {
		meshes: l.map((e) => e.mesh),
		cities: n,
		frame: (e) => {
			for (let t of l) t.frame(e.elapsed);
			Ee(u, r, e);
		},
		dispose: () => {
			for (let t of l) e.remove(t.mesh), t.dispose();
		}
	};
}
new le(), new E();
var P = Math.PI / 180, F = null;
function ke(e, t) {
	let n = F;
	F = e;
	try {
		return t();
	} finally {
		F = n;
	}
}
var I = () => F ?? /* @__PURE__ */ new Date("2025-06-21T12:00:00Z");
function Ae(e) {
	return e.getTime() / 864e5 + 2440587.5;
}
function L(e, t) {
	let n = t ?? F ?? /* @__PURE__ */ new Date("2025-06-21T12:00:00Z"), r = (Ae(n) - 2451545) / 36525, i = (280.46646 + r * (36000.76983 + r * 3032e-7)) % 360, a = 357.52911 + r * (35999.05029 - 1537e-7 * r), o = i + (Math.sin(a * P) * (1.914602 - r * (.004817 + 14e-6 * r)) + Math.sin(2 * a * P) * (.019993 - 101e-6 * r) + Math.sin(3 * a * P) * 289e-6), s = 23.439291 - .0130042 * r, c = Math.asin(Math.sin(s * P) * Math.sin(o * P)), l = (n.getUTCHours() + n.getUTCMinutes() / 60 + n.getUTCSeconds() / 3600) / 24 * Math.PI * 2 - Math.PI, u = Math.cos(c) * Math.cos(l), d = Math.sin(c), f = Math.cos(c) * Math.sin(l);
	return e ? (e.set(u, d, f).normalize(), e) : new w(u, d, f).normalize();
}
var je = 10, Me = new w();
function Ne(e) {
	let t = new b(16777215, .3), r = new n(16777215, 1.2), i = new ae();
	return e.add(t, r, i), {
		frame: () => {
			L(Me), r.position.copy(Me).multiplyScalar(je), i.position.set(0, 0, 0), r.target = i, r.target.updateMatrixWorld();
		},
		dispose: () => {
			e.remove(t, r, i), r.dispose(), t.dispose();
		}
	};
}
var Pe = "./textures/starmap_4k.jpg", R = .65;
function Fe(e) {
	let t = e.clone();
	t.colorSpace = o, t.mapping = 303, t.needsUpdate = !0;
	let n = new s(500, 64, 64), r = new c({
		map: t,
		side: 1,
		color: new i().fromArray([
			R,
			R,
			R
		])
	}), a = new h(n, r);
	return {
		mesh: a,
		frame: ({ camera: e }) => {
			a.rotation.y = e.rotation.y * .02, a.rotation.x = e.rotation.x * .02;
		},
		dispose: () => {
			n.dispose(), r.dispose(), t.dispose();
		}
	};
}
var Ie = () => typeof window < "u" && new URLSearchParams(window.location.search).get("nightclouds") === "1", Le = "\nvarying vec2 vUv;\nvarying vec3 vN;\nvoid main() {\n  vUv = uv;\n  vN = normalize(mat3(modelMatrix) * normal);\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}", Re = "\nuniform sampler2D uClouds;\nuniform vec3 uSun;\nuniform float uMoonLit;\nvarying vec2 vUv;\nvarying vec3 vN;\nvoid main() {\n  vec4 t = texture2D(uClouds, vUv);\n  float cover = min(t.r, t.a);\n  // 1 on the night side, 0 on the day side, through the terminator's own gradient.\n  float night = smoothstep(0.18, -0.12, dot(normalize(vN), uSun));\n  vec3 col = vec3(0.30, 0.36, 0.48) * (0.35 + 0.65 * uMoonLit);\n  // Only the dense clouds (alpha over 0.45), at most 0.12 to 0.18 with the Moon, so the city lights stay.\n  float dense = smoothstep(0.45, 0.85, cover);\n  float alpha = dense * (0.12 + 0.06 * uMoonLit) * night;\n  gl_FragColor = vec4(col, alpha);\n}";
function ze(e) {
	let t = {
		uClouds: { value: e },
		uSun: { value: new w(1, 0, 0) },
		uMoonLit: { value: .5 }
	}, n = new s(1, 64, 64), r = new d({
		vertexShader: Le,
		fragmentShader: Re,
		uniforms: t,
		transparent: !0,
		depthWrite: !1
	}), i = new h(n, r);
	return i.scale.setScalar(1.0006), {
		mesh: i,
		frame: () => {
			L(t.uSun.value), t.uMoonLit.value = me(I()).lit;
		},
		dispose: () => {
			n.dispose(), r.dispose();
		}
	};
}
var Be = .25, Ve = .3, He = .75, Ue = .1, We = -.2, Ge = () => pe() === "nasa" ? `./${fe("clouds")}` : "./textures/clouds.png?v=e851462";
function Ke(t, { radius: n = 1.01, speed: r = .003, at: i } = {}) {
	t.colorSpace = o;
	let a = { value: new w(1, 0, 0) }, c = new ie({
		map: t,
		transparent: !0,
		opacity: .4,
		depthWrite: !1
	});
	c.onBeforeCompile = (e) => {
		e.uniforms.uNightSun = a, e.vertexShader = e.vertexShader.replace("void main() {", "varying vec3 vNightN;\nvoid main() {").replace("#include <begin_vertex>", "#include <begin_vertex>\n  vNightN = normalize(mat3(modelMatrix) * normal);"), e.fragmentShader = e.fragmentShader.replace("void main() {", "uniform vec3 uNightSun;\nvarying vec3 vNightN;\nvoid main() {").replace("#include <map_fragment>", `#include <map_fragment>
  {
    float nw = smoothstep(${Ue.toFixed(2)}, ${We.toFixed(2)}, dot(normalize(vNightN), normalize(uNightSun)));
    float ta = texture2D(map, vMapUv).a;
    diffuseColor.a = mix(diffuseColor.a, opacity * smoothstep(${Ve.toFixed(2)}, ${He.toFixed(2)}, ta), nw);
  }`);
	};
	let l = new s(1, 64, 64), u = Ie() ? ze(t) : null, d = new h(l, c);
	d.scale.setScalar(n), u && d.add(u.mesh);
	let f = performance.now(), p = Date.now() / 1e3;
	return {
		mesh: d,
		frame: () => {
			u?.frame();
			let t = new URLSearchParams(location.search).has("w"), n = k() || e(), o = n ? 0 : (performance.now() - f) / 1e3, s = i ?? (t ? I().getTime() / 1e3 + o : k() ? I().getTime() / 1e3 : n ? p : Date.now() / 1e3);
			d.rotation.y = s * r % (2 * Math.PI), L(a.value);
		},
		dispose: () => {
			u?.dispose(), l.dispose(), c.dispose();
		}
	};
}
var qe = "varying vec3 vNormal;\nvarying vec3 vWorldPos;\n\nvoid main() {\n  vNormal = normalize(normalMatrix * normal);\n  vec4 wp = modelMatrix * vec4(position, 1.0);\n  vWorldPos = wp.xyz;\n\n  gl_Position = projectionMatrix * viewMatrix * wp;\n}\n", Je = "// src/shaders/atmosphere.frag\nvarying vec3 vNormal;\nvarying vec3 vWorldPos;\nuniform vec3 uCameraPos;\n\nvoid main() {\n  vec3 N = normalize(vNormal);\n  vec3 V = normalize(uCameraPos - vWorldPos);\n\n  // Fresnel calculation: 1.0 - dot(N, V)\n  float fresnelTerm = 1.0 - clamp(dot(N, V), 0.0, 1.0);\n  \n  // OPTIMIZATION: Replace pow(fresnel, 4.0)\n  float fres = fresnelTerm * fresnelTerm * fresnelTerm * fresnelTerm; \n\n  float alpha = fres * 0.18;\n  vec3 col = vec3(0.10, 0.55, 0.75) * fres * 0.18;\n\n  gl_FragColor = vec4(col, alpha);\n}";
function Ye(e = 1.03) {
	let t = new d({
		vertexShader: qe,
		fragmentShader: Je,
		side: 1,
		transparent: !0,
		depthWrite: !1,
		uniforms: { uCameraPos: { value: new w() } }
	}), n = new s(1, 64, 64), r = new h(n, t);
	return r.scale.setScalar(e), {
		mesh: r,
		frame: (e) => {
			t.uniforms.uCameraPos.value.copy(e.camera.position);
		},
		dispose: () => {
			n.dispose(), t.dispose();
		}
	};
}
var Xe = "precision highp float;\n\nvarying vec2 vUv;\nvarying vec3 vNormal;\n\nvoid main() {\n  vUv = uv;\n  // The normal in the globe's own frame, as the Sun (uLightDir, scene/surface.ts), not in the camera's (normalMatrix):\n  // there the day would follow the camera round the globe, not the Sun. Uniform scale only, so mat3 is enough.\n  vNormal = normalize(mat3(modelMatrix) * normal);\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}\n", Ze = "precision highp float;\n\nuniform sampler2D uDayMap;\nuniform sampler2D uNightMap;\nuniform vec3 uLightDir;\nuniform float uNightDayFill;\n\nvarying vec2 vUv;\nvarying vec3 vNormal;\n\nvoid main() {\n  float light = dot(normalize(vNormal), normalize(uLightDir));\n\n  // Smooth terminator\n  float blend = smoothstep(-0.2, 0.2, light);\n\n  vec3 dayColor = texture2D(uDayMap, vUv).rgb;\n  vec3 nightColor = texture2D(uNightMap, vUv).rgb;\n\n  // The day texture, attenuated, under the city lights on the night side (a dark blue night).\n  vec3 color = mix(nightColor + dayColor * uNightDayFill, dayColor, blend);\n\n  gl_FragColor = vec4(color, 1.0);\n  //gl_FragColor = vec4(normalize(uLightDir) * 0.5 + 0.5, 1.0);\n}\n", z = new w(), Qe = new S();
function $e(e, t) {
	let n = (e) => {
		let t = e.clone();
		return t.colorSpace = o, t.needsUpdate = !0, t;
	}, r = n(e), i = n(t), a = new w(1, 0, 0), c = new d({
		vertexShader: Xe,
		fragmentShader: Ze,
		uniforms: {
			uDayMap: { value: r },
			uNightMap: { value: i },
			uLightDir: { value: a },
			uNightDayFill: { value: Be }
		}
	}), l = new s(1, 64, 64), u = new h(l, c);
	return {
		mesh: u,
		frame: () => {
			L(z), Qe.copy(u.quaternion).invert(), z.applyQuaternion(Qe).normalize(), a.copy(z);
		},
		dispose: () => {
			l.dispose(), c.dispose(), r.dispose(), i.dispose();
		}
	};
}
var et = "./textures/day.jpg", tt = "./textures/night.jpg", nt = () => he();
function rt(e, t, n, r) {
	let i = new se(), a = $e(e, t), o = n ? Ke(n, { at: r }) : null, s = Ye();
	i.add(a.mesh), o && i.add(o.mesh), i.add(s.mesh);
	let c = [
		a,
		...o ? [o] : [],
		s
	];
	return {
		group: i,
		frame: (e) => {
			for (let t of c) t.frame?.(e);
		},
		dispose: () => {
			for (let e of c) e.dispose();
		}
	};
}
var B = /* @__PURE__ */ new Map(), it = new r();
function V(e) {
	let t = B.get(e);
	return t || (t = it.loadAsync(e), B.set(e, t), t.catch(() => B.delete(e))), t;
}
var H = {
	rim: "#8fb8e0",
	power: 2.2,
	intensity: .4,
	outer: 1.04,
	nightRim: .06
}, at = 1.08, ot = "\nuniform float uShell;\nvarying vec3 vNormal;\nvarying vec3 vPos;\nvoid main() {\n  vNormal = normalize(position);\n  vPos = position * uShell;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(vPos, 1.0);\n}", st = "\nuniform vec3 uCamera;\nuniform vec3 uSun;\nuniform vec3 uRim;\nuniform vec3 uWarm;\nuniform vec3 uRimOuter;\nuniform float uFade;\nuniform float uPower;\nuniform float uIntensity;\nuniform float uOuter;\nuniform float uNightRim;\nuniform float uMie;\nvarying vec3 vNormal;\nvarying vec3 vPos;\nvoid main() {\n  // The shell behind the planet must not show through it: drop the fragment if the ray from the camera hits the unit\n  // sphere before reaching it (the planet does not write depth, so the depth test cannot do this).\n  vec3 ray = vPos - uCamera;\n  float dist = length(ray);\n  vec3 dir = ray / dist;\n  float b = dot(uCamera, dir);\n  float c = dot(uCamera, uCamera) - 1.0;\n  float disc = b * b - c;\n  if (disc > 0.0) {\n    float t = -b - sqrt(disc);\n    if (t > 0.0 && t < dist) discard;\n  }\n  float day = dot(vNormal, uSun);\n  // The ray's closest approach to the centre says how high above the planet this pixel looks, 0 at the planet's edge,\n  // 1 at the halo's: the rim's colour runs from the inner to the outer one along it.\n  float height = clamp((sqrt(max(dot(uCamera, uCamera) - b * b, 0.0)) - 1.0) / max(uOuter - 1.0, 0.001), 0.0, 1.0);\n  vec3 rim = mix(uRim, uRimOuter, height);\n  // The terminator's band: the sun's warm colour pushed towards red, strongest just where day turns to night.\n  float band = exp(-pow(day / 0.16, 2.0));\n  vec3 dusk = mix(uWarm, vec3(1.0, 0.32, 0.14), 0.6);\n  vec3 colour = mix(rim, dusk, band * uMie);\n  // A crescent: the day side carries the glow, the night side keeps a faint trace of it.\n  float lit = smoothstep(-0.28, 0.22, day);\n  float strength = mix(uNightRim, 1.0, lit) + band * uMie * 0.35;\n  float glow = pow(1.0 - height, uPower);\n  float line = exp(-height * 16.0) * 0.45;\n  gl_FragColor = vec4(colour, (glow + line) * strength * uIntensity * uFade);\n}", ct = () => typeof window > "u" || new URLSearchParams(window.location.search).get("halo") !== "0";
function lt() {
	let e = {
		uCamera: { value: new w() },
		uSun: { value: new w(1, 0, 0) },
		uRim: { value: new i(H.rim) },
		uRimOuter: { value: new i(H.rim) },
		uWarm: { value: new i("#ffd166") },
		uFade: { value: 1 },
		uPower: { value: H.power },
		uIntensity: { value: H.intensity },
		uOuter: { value: H.outer },
		uNightRim: { value: H.nightRim },
		uMie: { value: 0 },
		uShell: { value: H.outer / at }
	}, t = new a(), n = new s(at, 96, 64), r = new d({
		vertexShader: ot,
		fragmentShader: st,
		uniforms: e,
		side: 1,
		transparent: !0,
		depthWrite: !1,
		depthTest: !1,
		blending: 2
	});
	return t.add(new h(n, r)), {
		render: (n, r) => {
			e.uCamera.value.copy(r.position), L(e.uSun.value);
			let i = n.autoClear;
			n.autoClear = !1, n.render(t, r), n.autoClear = i;
		},
		dispose: () => {
			n.dispose(), r.dispose();
		}
	};
}
function ut(e) {
	let t = new a(), n = Ne(t), r = e, i = De(e), o = Oe(t, e), s = ct() ? lt() : null, c = [], l = !1, u = () => {}, d = new Promise((e) => {
		u = e;
	}), f = 0, p = (t) => {
		e.onLoaded?.(t), ++f === 2 && u();
	}, m = (e) => (t) => {
		l || console.warn(`start globe: the ${e} textures did not load`, t);
	};
	return V(Pe).then((e) => {
		if (l) return;
		let n = Fe(e);
		t.add(n.mesh), c.push(n), p("sky");
	}).catch(m("sky")), Promise.all([
		V(et),
		V(tt),
		nt() ? V(Ge()) : Promise.resolve(null)
	]).then(([n, r, i]) => {
		if (l) return;
		let a = rt(n, r, i, e.cloudsAt);
		t.add(a.group), c.push(a), p("globe");
	}).catch(m("globe")), {
		scene: t,
		halo: s,
		markers: () => o,
		setMarkers: (e) => {
			let n = De(e);
			n !== i && (o.dispose(), r = e, i = n, o = Oe(t, r));
		},
		frameFirst: (e) => {
			n.frame?.(e), o.frame(e);
		},
		frameLast: (e) => {
			for (let t of c) t.frame?.(e);
		},
		loaded: d,
		dispose: () => {
			l = !0, n.dispose(), o.dispose();
			for (let e of c) e.dispose();
			s?.dispose();
		}
	};
}
var dt = /* @__PURE__ */ (() => {
	let e = new Float32Array([
		-1,
		-1,
		0,
		3,
		-1,
		0,
		-1,
		3,
		0
	]), t = new Float32Array([
		0,
		0,
		2,
		0,
		0,
		2
	]), n = new v();
	return n.setAttribute("position", new ue(e, 3)), n.setAttribute("uv", new ue(t, 2)), n;
})(), U = class e {
	static get fullscreenGeometry() {
		return dt;
	}
	constructor(e = "Pass", t = new a(), n = new ce()) {
		this.name = e, this.renderer = null, this.scene = t, this.camera = n, this.screen = null, this.rtt = !0, this.needsSwap = !0, this.needsDepthBlit = !1, this.needsDepthTexture = !1, this.enabled = !0;
	}
	get renderToScreen() {
		return !this.rtt;
	}
	set renderToScreen(e) {
		if (this.rtt === e) {
			let t = this.fullscreenMaterial;
			t !== null && (t.needsUpdate = !0), this.rtt = !e;
		}
	}
	set mainScene(e) {}
	set mainCamera(e) {}
	setRenderer(e) {
		this.renderer = e;
	}
	isEnabled() {
		return this.enabled;
	}
	setEnabled(e) {
		this.enabled = e;
	}
	get fullscreenMaterial() {
		return this.screen === null ? null : this.screen.material;
	}
	set fullscreenMaterial(t) {
		let n = this.screen;
		n === null ? (n = new h(e.fullscreenGeometry, t), n.frustumCulled = !1, this.scene === null && (this.scene = new a()), this.scene.add(n), this.screen = n) : n.material = t;
	}
	getFullscreenMaterial() {
		return this.fullscreenMaterial;
	}
	setFullscreenMaterial(e) {
		this.fullscreenMaterial = e;
	}
	getDepthTexture() {
		return null;
	}
	setDepthTexture(e, t = x) {}
	render(e, t, n, r, i) {
		throw Error("Render method not implemented!");
	}
	setSize(e, t) {}
	initialize(e, t, n) {}
	dispose() {
		for (let t of Object.keys(this)) {
			let n = this[t];
			(n instanceof T || n instanceof l || n instanceof de || n instanceof e) && this[t].dispose();
		}
		this.fullscreenMaterial !== null && this.fullscreenMaterial.dispose();
	}
}, ft = class extends U {
	constructor() {
		super("ClearMaskPass", null, null), this.needsSwap = !1;
	}
	render(e, t, n, r, i) {
		let a = e.state.buffers.stencil;
		a.setLocked(!1), a.setTest(!1);
	}
}, pt = "#ifdef COLOR_WRITE\n#include <common>\n#include <dithering_pars_fragment>\n#ifdef FRAMEBUFFER_PRECISION_HIGH\nuniform mediump sampler2D inputBuffer;\n#else\nuniform lowp sampler2D inputBuffer;\n#endif\n#endif\n#ifdef DEPTH_WRITE\n#include <packing>\n#ifdef GL_FRAGMENT_PRECISION_HIGH\nuniform highp sampler2D depthBuffer;\n#else\nuniform mediump sampler2D depthBuffer;\n#endif\nfloat readDepth(const in vec2 uv){\n#if DEPTH_PACKING == 3201\nreturn unpackRGBAToDepth(texture2D(depthBuffer,uv));\n#else\nreturn texture2D(depthBuffer,uv).r;\n#endif\n}\n#endif\n#ifdef USE_WEIGHTS\nuniform vec4 channelWeights;\n#endif\nuniform float opacity;varying vec2 vUv;void main(){\n#ifdef COLOR_WRITE\nvec4 texel=texture2D(inputBuffer,vUv);\n#ifdef USE_WEIGHTS\ntexel*=channelWeights;\n#endif\ngl_FragColor=opacity*texel;\n#ifdef COLOR_SPACE_CONVERSION\n#include <colorspace_fragment>\n#endif\n#include <dithering_fragment>\n#else\ngl_FragColor=vec4(0.0);\n#endif\n#ifdef DEPTH_WRITE\ngl_FragDepth=readDepth(vUv);\n#endif\n}", mt = "varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}", ht = class extends d {
	constructor() {
		super({
			name: "CopyMaterial",
			defines: {
				COLOR_SPACE_CONVERSION: "1",
				DEPTH_PACKING: "0",
				COLOR_WRITE: "1"
			},
			uniforms: {
				inputBuffer: new g(null),
				depthBuffer: new g(null),
				channelWeights: new g(null),
				opacity: new g(1)
			},
			blending: 0,
			toneMapped: !1,
			depthWrite: !1,
			depthTest: !1,
			fragmentShader: pt,
			vertexShader: mt
		}), this.depthFunc = 1;
	}
	get inputBuffer() {
		return this.uniforms.inputBuffer.value;
	}
	set inputBuffer(e) {
		let t = e !== null;
		this.colorWrite !== t && (t ? this.defines.COLOR_WRITE = !0 : delete this.defines.COLOR_WRITE, this.colorWrite = t, this.needsUpdate = !0), this.uniforms.inputBuffer.value = e;
	}
	get depthBuffer() {
		return this.uniforms.depthBuffer.value;
	}
	set depthBuffer(e) {
		let t = e !== null;
		this.depthWrite !== t && (t ? this.defines.DEPTH_WRITE = !0 : delete this.defines.DEPTH_WRITE, this.depthTest = t, this.depthWrite = t, this.needsUpdate = !0), this.uniforms.depthBuffer.value = e;
	}
	set depthPacking(e) {
		this.defines.DEPTH_PACKING = e.toFixed(0), this.needsUpdate = !0;
	}
	get colorSpaceConversion() {
		return this.defines.COLOR_SPACE_CONVERSION !== void 0;
	}
	set colorSpaceConversion(e) {
		this.colorSpaceConversion !== e && (e ? this.defines.COLOR_SPACE_CONVERSION = !0 : delete this.defines.COLOR_SPACE_CONVERSION, this.needsUpdate = !0);
	}
	get channelWeights() {
		return this.uniforms.channelWeights.value;
	}
	set channelWeights(e) {
		e === null ? delete this.defines.USE_WEIGHTS : (this.defines.USE_WEIGHTS = "1", this.uniforms.channelWeights.value = e), this.needsUpdate = !0;
	}
	setInputBuffer(e) {
		this.uniforms.inputBuffer.value = e;
	}
	getOpacity(e) {
		return this.uniforms.opacity.value;
	}
	setOpacity(e) {
		this.uniforms.opacity.value = e;
	}
}, gt = class extends U {
	constructor(e, t = !0) {
		super("CopyPass"), this.fullscreenMaterial = new ht(), this.needsSwap = !1, this.renderTarget = e, e === void 0 && (this.renderTarget = new T(1, 1, {
			minFilter: C,
			magFilter: C,
			stencilBuffer: !1,
			depthBuffer: !1
		}), this.renderTarget.texture.name = "CopyPass.Target"), this.autoResize = t;
	}
	get resize() {
		return this.autoResize;
	}
	set resize(e) {
		this.autoResize = e;
	}
	get texture() {
		return this.renderTarget.texture;
	}
	getTexture() {
		return this.renderTarget.texture;
	}
	setAutoResizeEnabled(e) {
		this.autoResize = e;
	}
	render(e, t, n, r, i) {
		this.fullscreenMaterial.inputBuffer = t.texture, e.setRenderTarget(this.renderToScreen ? null : this.renderTarget), e.render(this.scene, this.camera);
	}
	setSize(e, t) {
		this.autoResize && this.renderTarget.setSize(e, t);
	}
	initialize(e, t, n) {
		n !== void 0 && (this.renderTarget.texture.type = n, n === 1009 ? e !== null && e.outputColorSpace === "srgb" && (this.renderTarget.texture.colorSpace = o) : this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1");
	}
}, _t = /* @__PURE__ */ new i(), vt = class extends U {
	constructor(e = !0, t = !0, n = !1) {
		super("ClearPass", null, null), this.needsSwap = !1, this.color = e, this.depth = t, this.stencil = n, this.overrideClearColor = null, this.overrideClearAlpha = -1;
	}
	setClearFlags(e, t, n) {
		this.color = e, this.depth = t, this.stencil = n;
	}
	getOverrideClearColor() {
		return this.overrideClearColor;
	}
	setOverrideClearColor(e) {
		this.overrideClearColor = e;
	}
	getOverrideClearAlpha() {
		return this.overrideClearAlpha;
	}
	setOverrideClearAlpha(e) {
		this.overrideClearAlpha = e;
	}
	render(e, t, n, r, i) {
		let a = this.overrideClearColor, o = this.overrideClearAlpha, s = e.getClearAlpha(), c = a !== null, l = o >= 0;
		c ? (e.getClearColor(_t), e.setClearColor(a, l ? o : s)) : l && e.setClearAlpha(o), e.setRenderTarget(this.renderToScreen ? null : t), e.clear(this.color, this.depth, this.stencil), c ? e.setClearColor(_t, s) : l && e.setClearAlpha(s);
	}
}, yt = class extends U {
	constructor(e, t) {
		super("MaskPass", e, t), this.needsSwap = !1, this.clearPass = new vt(!1, !1, !0), this.inverse = !1;
	}
	set mainScene(e) {
		this.scene = e;
	}
	set mainCamera(e) {
		this.camera = e;
	}
	get inverted() {
		return this.inverse;
	}
	set inverted(e) {
		this.inverse = e;
	}
	get clear() {
		return this.clearPass.enabled;
	}
	set clear(e) {
		this.clearPass.enabled = e;
	}
	getClearPass() {
		return this.clearPass;
	}
	isInverted() {
		return this.inverted;
	}
	setInverted(e) {
		this.inverted = e;
	}
	render(e, t, n, r, i) {
		let a = e.getContext(), o = e.state.buffers, s = this.scene, c = this.camera, l = this.clearPass, u = +!this.inverted, d = 1 - u;
		o.color.setMask(!1), o.depth.setMask(!1), o.color.setLocked(!0), o.depth.setLocked(!0), o.stencil.setTest(!0), o.stencil.setOp(a.REPLACE, a.REPLACE, a.REPLACE), o.stencil.setFunc(a.ALWAYS, u, 4294967295), o.stencil.setClear(d), o.stencil.setLocked(!0), this.clearPass.enabled && (this.renderToScreen ? l.render(e, null) : (l.render(e, t), l.render(e, n))), this.renderToScreen ? (e.setRenderTarget(null), e.render(s, c)) : (e.setRenderTarget(t), e.render(s, c), e.setRenderTarget(n), e.render(s, c)), o.color.setLocked(!1), o.depth.setLocked(!1), o.stencil.setLocked(!1), o.stencil.setFunc(a.EQUAL, 1, 4294967295), o.stencil.setOp(a.KEEP, a.KEEP, a.KEEP), o.stencil.setLocked(!0);
	}
};
function bt(e, t) {
	let n = e.getContext();
	if (t <= 0 || typeof n.renderbufferStorageMultisample != "function") return 0;
	let r = n.getParameter(n.MAX_SAMPLES), i = Math.min(t, r);
	if (i <= 0) return 0;
	let a = n.getParameter(n.RENDERBUFFER_BINDING), o = n.createRenderbuffer();
	try {
		return n.bindRenderbuffer(n.RENDERBUFFER, o), n.renderbufferStorageMultisample(n.RENDERBUFFER, i, n.RGBA8, 1, 1), i;
	} catch {
		return 0;
	} finally {
		n.bindRenderbuffer(n.RENDERBUFFER, a), n.deleteRenderbuffer(o);
	}
}
var W = 1 / 1e3, xt = 1e3, St = class {
	constructor() {
		this.startTime = performance.now(), this.previousTime = 0, this.currentTime = 0, this._delta = 0, this._elapsed = 0, this._fixedDelta = 1e3 / 60, this.timescale = 1, this.useFixedDelta = !1, this._autoReset = !1;
	}
	get autoReset() {
		return this._autoReset;
	}
	set autoReset(e) {
		typeof document < "u" && document.hidden !== void 0 && (e ? document.addEventListener("visibilitychange", this) : document.removeEventListener("visibilitychange", this), this._autoReset = e);
	}
	get delta() {
		return this._delta * W;
	}
	get fixedDelta() {
		return this._fixedDelta * W;
	}
	set fixedDelta(e) {
		this._fixedDelta = e * xt;
	}
	get elapsed() {
		return this._elapsed * W;
	}
	update(e) {
		this.useFixedDelta ? this._delta = this.fixedDelta : (this.previousTime = this.currentTime, this.currentTime = (e === void 0 ? performance.now() : e) - this.startTime, this._delta = this.currentTime - this.previousTime), this._delta *= this.timescale, this._elapsed += this._delta;
	}
	reset() {
		this._delta = 0, this._elapsed = 0, this.currentTime = performance.now() - this.startTime;
	}
	getDelta() {
		return this.delta;
	}
	getElapsed() {
		return this.elapsed;
	}
	handleEvent(e) {
		document.hidden || (this.currentTime = performance.now() - this.startTime);
	}
	dispose() {
		this.autoReset = !1;
	}
}, Ct = class {
	constructor(e = null, { depthBuffer: t = !0, stencilBuffer: n = !1, multisampling: r = 0, frameBufferType: i = p } = {}) {
		this.renderer = null, this.inputBuffer = this.createBuffer(t, n, i, r), this.outputBuffer = this.inputBuffer.clone(), this.copyPass = new gt(), this.depthRenderTarget = null, this.passes = [], this.timer = new St(), this.autoRenderToScreen = !0, this.setRenderer(e);
	}
	get stableDepthTexture() {
		return this.depthRenderTarget === null ? null : this.depthRenderTarget.depthTexture;
	}
	get multisampling() {
		return this.inputBuffer.samples;
	}
	set multisampling(e) {
		let t = this.renderer === null ? e : bt(this.renderer, e);
		this.multisampling !== t && (this.inputBuffer.samples = t, this.outputBuffer.samples = t, this.inputBuffer.dispose(), this.outputBuffer.dispose());
	}
	getTimer() {
		return this.timer;
	}
	getRenderer() {
		return this.renderer;
	}
	setRenderer(e) {
		if (this.renderer = e, e !== null) {
			let t = e.getSize(new E()), n = e.getContext().getContextAttributes().alpha, r = this.inputBuffer.texture.type;
			r === 1009 && e.outputColorSpace === "srgb" && (this.inputBuffer.texture.colorSpace = o, this.outputBuffer.texture.colorSpace = o, this.inputBuffer.dispose(), this.outputBuffer.dispose());
			let i = this.multisampling;
			this.multisampling = i, e.autoClear = !1, this.setSize(t.width, t.height);
			for (let t of this.passes) t.initialize(e, n, r);
		}
	}
	replaceRenderer(e, t = !0) {
		let n = this.renderer, r = n.domElement.parentNode;
		return this.setRenderer(e), t && r !== null && (r.removeChild(n.domElement), r.appendChild(e.domElement)), n;
	}
	createDepthTexture() {
		let e = new D();
		e.name = "EffectComposer.InputDepth", this.inputBuffer.stencilBuffer ? (e.format = m, e.type = t) : e.type = f;
		let n = new D();
		n.format = e.format, n.type = e.type, n.name = "EffectComposer.OutputDepth";
		let r = new D();
		r.format = e.format, r.type = e.type, r.name = "EffectComposer.StableDepth", this.inputBuffer.depthTexture = e, this.outputBuffer.depthTexture = n, this.inputBuffer.dispose(), this.outputBuffer.dispose();
		let { width: i, height: a } = this.inputBuffer;
		this.depthRenderTarget = new T(i, a, {
			depthBuffer: !0,
			stencilBuffer: this.inputBuffer.stencilBuffer,
			depthTexture: r
		});
	}
	blitDepthBuffer(e) {
		let t = this.renderer, n = this.depthRenderTarget, r = t.properties, i = t.getContext();
		t.setRenderTarget(n);
		let a = r.get(e).__webglFramebuffer, o = r.get(n).__webglFramebuffer, s = e.stencilBuffer ? i.DEPTH_BUFFER_BIT | i.STENCIL_BUFFER_BIT : i.DEPTH_BUFFER_BIT;
		i.bindFramebuffer(i.READ_FRAMEBUFFER, a), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, o), i.blitFramebuffer(0, 0, e.width, e.height, 0, 0, n.width, n.height, s, i.NEAREST), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), t.setRenderTarget(null);
	}
	deleteDepthTexture() {
		let e = this.stableDepthTexture;
		for (let t of this.passes) t.getDepthTexture() === e && t.setDepthTexture(null);
		this.depthRenderTarget !== null && (this.depthRenderTarget.dispose(), this.depthRenderTarget = null), this.inputBuffer.depthTexture !== null && (this.inputBuffer.depthTexture.dispose(), this.inputBuffer.depthTexture = null), this.outputBuffer.depthTexture !== null && (this.outputBuffer.depthTexture.dispose(), this.outputBuffer.depthTexture = null);
	}
	createBuffer(e, t, n, r) {
		let i = this.renderer, a = i === null ? new E() : i.getDrawingBufferSize(new E()), s = new T(a.width, a.height, {
			minFilter: C,
			magFilter: C,
			samples: r,
			stencilBuffer: t,
			depthBuffer: e,
			type: n
		});
		return n === 1009 && i !== null && i.outputColorSpace === "srgb" && (s.texture.colorSpace = o), s.texture.name = "EffectComposer.Buffer", s.texture.generateMipmaps = !1, s;
	}
	setMainScene(e) {
		for (let t of this.passes) t.mainScene = e;
	}
	setMainCamera(e) {
		for (let t of this.passes) t.mainCamera = e;
	}
	addPass(e, t) {
		let n = this.passes, r = this.renderer, i = r.getDrawingBufferSize(new E()), a = r.getContext().getContextAttributes().alpha, o = this.inputBuffer.texture.type;
		if (e.renderer = r, e.setSize(i.width, i.height), e.initialize(r, a, o), this.autoRenderToScreen && (n.length > 0 && (n[n.length - 1].renderToScreen = !1), e.renderToScreen && (this.autoRenderToScreen = !1)), t === void 0 ? n.push(e) : n.splice(t, 0, e), this.autoRenderToScreen && (n[n.length - 1].renderToScreen = !0), e.needsDepthTexture || this.depthRenderTarget !== null) {
			if (this.depthRenderTarget === null) {
				this.createDepthTexture();
				for (let e of n) e.setDepthTexture(this.stableDepthTexture);
			} else e.setDepthTexture(this.stableDepthTexture);
		}
	}
	removePass(e) {
		let t = this.passes, n = t.indexOf(e);
		if (n !== -1 && t.splice(n, 1).length > 0) {
			let r = this.stableDepthTexture;
			r !== null && (t.reduce((e, t) => e || t.needsDepthTexture, !1) || (e.getDepthTexture() === r && e.setDepthTexture(null), this.deleteDepthTexture())), this.autoRenderToScreen && n === t.length && (e.renderToScreen = !1, t.length > 0 && (t[t.length - 1].renderToScreen = !0));
		}
	}
	removeAllPasses() {
		let e = this.passes;
		this.deleteDepthTexture(), e.length > 0 && (this.autoRenderToScreen && (e[e.length - 1].renderToScreen = !1), this.passes = []);
	}
	render(e) {
		let t = this.renderer, n = this.copyPass, r = this.inputBuffer, i = this.outputBuffer, a, o = !1;
		e === void 0 && (this.timer.update(), e = this.timer.getDelta());
		for (let s of this.passes) if (s.enabled) {
			if (s.render(t, r, i, e, o), s.needsDepthBlit && this.depthRenderTarget !== null && this.blitDepthBuffer(r), s.needsSwap) {
				if (o) {
					n.renderToScreen = s.renderToScreen;
					let a = t.getContext(), c = t.state.buffers.stencil;
					c.setFunc(a.NOTEQUAL, 1, 4294967295), n.render(t, r, i, e, o), c.setFunc(a.EQUAL, 1, 4294967295);
				}
				a = r, r = i, i = a;
			}
			s instanceof yt ? o = !0 : s instanceof ft && (o = !1);
		}
	}
	setSize(e, t, n) {
		let r = this.renderer, i = r.getSize(new E());
		(e === void 0 || t === void 0) && (e = i.width, t = i.height), (i.width !== e || i.height !== t) && r.setSize(e, t, n);
		let a = r.getDrawingBufferSize(new E());
		this.inputBuffer.setSize(a.width, a.height), this.outputBuffer.setSize(a.width, a.height), this.depthRenderTarget !== null && this.depthRenderTarget.setSize(a.width, a.height);
		for (let e of this.passes) e.setSize(a.width, a.height);
	}
	reset() {
		this.dispose(), this.autoRenderToScreen = !0;
	}
	dispose() {
		for (let e of this.passes) e.dispose();
		this.deleteDepthTexture(), this.inputBuffer.dispose(), this.outputBuffer.dispose(), this.copyPass.dispose(), this.timer.dispose(), this.passes = [], U.fullscreenGeometry.dispose();
	}
}, G = {
	NONE: 0,
	DEPTH: 1,
	CONVOLUTION: 2
}, K = {
	FRAGMENT_HEAD: "FRAGMENT_HEAD",
	FRAGMENT_MAIN_UV: "FRAGMENT_MAIN_UV",
	FRAGMENT_MAIN_IMAGE: "FRAGMENT_MAIN_IMAGE",
	VERTEX_HEAD: "VERTEX_HEAD",
	VERTEX_MAIN_SUPPORT: "VERTEX_MAIN_SUPPORT"
}, wt = class {
	constructor() {
		this.shaderParts = /* @__PURE__ */ new Map([
			[K.FRAGMENT_HEAD, null],
			[K.FRAGMENT_MAIN_UV, null],
			[K.FRAGMENT_MAIN_IMAGE, null],
			[K.VERTEX_HEAD, null],
			[K.VERTEX_MAIN_SUPPORT, null]
		]), this.defines = /* @__PURE__ */ new Map(), this.uniforms = /* @__PURE__ */ new Map(), this.blendModes = /* @__PURE__ */ new Map(), this.extensions = /* @__PURE__ */ new Set(), this.attributes = G.NONE, this.varyings = /* @__PURE__ */ new Set(), this.uvTransformation = !1, this.readDepth = !1, this.colorSpace = u;
	}
}, q = !1, Tt = class {
	constructor(e = null) {
		this.originalMaterials = /* @__PURE__ */ new Map(), this.material = null, this.materials = null, this.materialsBackSide = null, this.materialsDoubleSide = null, this.materialsFlatShaded = null, this.materialsFlatShadedBackSide = null, this.materialsFlatShadedDoubleSide = null, this.setMaterial(e), this.meshCount = 0, this.replaceMaterial = (e) => {
			if (e.isMesh) {
				let t;
				if (e.material.flatShading) switch (e.material.side) {
					case 2:
						t = this.materialsFlatShadedDoubleSide;
						break;
					case 1:
						t = this.materialsFlatShadedBackSide;
						break;
					default: t = this.materialsFlatShaded;
				}
				else switch (e.material.side) {
					case 2:
						t = this.materialsDoubleSide;
						break;
					case 1:
						t = this.materialsBackSide;
						break;
					default: t = this.materials;
				}
				this.originalMaterials.set(e, e.material), e.material = e.isSkinnedMesh ? t[2] : e.isInstancedMesh ? t[1] : t[0], ++this.meshCount;
			}
		};
	}
	cloneMaterial(e) {
		if (!(e instanceof d)) return e.clone();
		let t = e.uniforms, n = /* @__PURE__ */ new Map();
		for (let e in t) {
			let r = t[e].value;
			r.isRenderTargetTexture && (t[e].value = null, n.set(e, r));
		}
		let r = e.clone();
		for (let e of n) t[e[0]].value = e[1], r.uniforms[e[0]].value = e[1];
		return r;
	}
	setMaterial(e) {
		if (this.disposeMaterials(), this.material = e, e !== null) {
			let t = this.materials = [
				this.cloneMaterial(e),
				this.cloneMaterial(e),
				this.cloneMaterial(e)
			];
			for (let n of t) n.uniforms = Object.assign({}, e.uniforms), n.side = 0;
			t[2].skinning = !0, this.materialsBackSide = t.map((t) => {
				let n = this.cloneMaterial(t);
				return n.uniforms = Object.assign({}, e.uniforms), n.side = 1, n;
			}), this.materialsDoubleSide = t.map((t) => {
				let n = this.cloneMaterial(t);
				return n.uniforms = Object.assign({}, e.uniforms), n.side = 2, n;
			}), this.materialsFlatShaded = t.map((t) => {
				let n = this.cloneMaterial(t);
				return n.uniforms = Object.assign({}, e.uniforms), n.flatShading = !0, n;
			}), this.materialsFlatShadedBackSide = t.map((t) => {
				let n = this.cloneMaterial(t);
				return n.uniforms = Object.assign({}, e.uniforms), n.flatShading = !0, n.side = 1, n;
			}), this.materialsFlatShadedDoubleSide = t.map((t) => {
				let n = this.cloneMaterial(t);
				return n.uniforms = Object.assign({}, e.uniforms), n.flatShading = !0, n.side = 2, n;
			});
		}
	}
	render(e, t, n) {
		let r = e.shadowMap.enabled;
		if (e.shadowMap.enabled = !1, q) {
			let r = this.originalMaterials;
			this.meshCount = 0, t.traverse(this.replaceMaterial), e.render(t, n);
			for (let e of r) e[0].material = e[1];
			this.meshCount !== r.size && r.clear();
		} else {
			let r = t.overrideMaterial;
			t.overrideMaterial = this.material, e.render(t, n), t.overrideMaterial = r;
		}
		e.shadowMap.enabled = r;
	}
	disposeMaterials() {
		if (this.material !== null) {
			let e = this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);
			for (let t of e) t.dispose();
		}
	}
	dispose() {
		this.originalMaterials.clear(), this.disposeMaterials();
	}
	static get workaroundEnabled() {
		return q;
	}
	static set workaroundEnabled(e) {
		q = e;
	}
}, J = -1, Y = class extends re {
	constructor(e = null, t = J, n = J, r = 1) {
		super(), e !== null && this.addEventListener("change", () => e.setSize(this.baseSize.width, this.baseSize.height)), this.baseSize = new E(1, 1), this.preferredSize = new E(t, n), this.target = this.preferredSize, this.s = r, this.effectiveSize = new E(), this.addEventListener("change", () => this.updateEffectiveSize()), this.updateEffectiveSize();
	}
	updateEffectiveSize() {
		let e = this.baseSize, t = this.preferredSize, n = this.effectiveSize, r = this.scale;
		n.width = t.width === J ? t.height === J ? Math.round(e.width * r) : Math.round(t.height * (e.width / Math.max(e.height, 1))) : t.width, n.height = t.height === J ? t.width === J ? Math.round(e.height * r) : Math.round(t.width / Math.max(e.width / Math.max(e.height, 1), 1)) : t.height;
	}
	get width() {
		return this.effectiveSize.width;
	}
	set width(e) {
		this.preferredWidth = e;
	}
	get height() {
		return this.effectiveSize.height;
	}
	set height(e) {
		this.preferredHeight = e;
	}
	getWidth() {
		return this.width;
	}
	getHeight() {
		return this.height;
	}
	get scale() {
		return this.s;
	}
	set scale(e) {
		this.s !== e && (this.s = e, this.preferredSize.setScalar(J), this.dispatchEvent({ type: "change" }));
	}
	getScale() {
		return this.scale;
	}
	setScale(e) {
		this.scale = e;
	}
	get baseWidth() {
		return this.baseSize.width;
	}
	set baseWidth(e) {
		this.baseSize.width !== e && (this.baseSize.width = e, this.dispatchEvent({ type: "change" }));
	}
	getBaseWidth() {
		return this.baseWidth;
	}
	setBaseWidth(e) {
		this.baseWidth = e;
	}
	get baseHeight() {
		return this.baseSize.height;
	}
	set baseHeight(e) {
		this.baseSize.height !== e && (this.baseSize.height = e, this.dispatchEvent({ type: "change" }));
	}
	getBaseHeight() {
		return this.baseHeight;
	}
	setBaseHeight(e) {
		this.baseHeight = e;
	}
	setBaseSize(e, t) {
		(this.baseSize.width !== e || this.baseSize.height !== t) && (this.baseSize.set(e, t), this.dispatchEvent({ type: "change" }));
	}
	get preferredWidth() {
		return this.preferredSize.width;
	}
	set preferredWidth(e) {
		this.preferredSize.width !== e && (this.preferredSize.width = e, this.dispatchEvent({ type: "change" }));
	}
	getPreferredWidth() {
		return this.preferredWidth;
	}
	setPreferredWidth(e) {
		this.preferredWidth = e;
	}
	get preferredHeight() {
		return this.preferredSize.height;
	}
	set preferredHeight(e) {
		this.preferredSize.height !== e && (this.preferredSize.height = e, this.dispatchEvent({ type: "change" }));
	}
	getPreferredHeight() {
		return this.preferredHeight;
	}
	setPreferredHeight(e) {
		this.preferredHeight = e;
	}
	setPreferredSize(e, t) {
		(this.preferredSize.width !== e || this.preferredSize.height !== t) && (this.preferredSize.set(e, t), this.dispatchEvent({ type: "change" }));
	}
	copy(e) {
		this.s = e.scale, this.baseSize.set(e.baseWidth, e.baseHeight), this.preferredSize.set(e.preferredWidth, e.preferredHeight), this.dispatchEvent({ type: "change" });
	}
	static get AUTO_SIZE() {
		return J;
	}
}, X = {
	SKIP: 9,
	SET: 30,
	ADD: 0,
	ALPHA: 1,
	AVERAGE: 2,
	COLOR: 3,
	COLOR_BURN: 4,
	COLOR_DODGE: 5,
	DARKEN: 6,
	DIFFERENCE: 7,
	DIVIDE: 8,
	DST: 9,
	EXCLUSION: 10,
	HARD_LIGHT: 11,
	HARD_MIX: 12,
	HUE: 13,
	INVERT: 14,
	INVERT_RGB: 15,
	LIGHTEN: 16,
	LINEAR_BURN: 17,
	LINEAR_DODGE: 18,
	LINEAR_LIGHT: 19,
	LUMINOSITY: 20,
	MULTIPLY: 21,
	NEGATION: 22,
	NORMAL: 23,
	OVERLAY: 24,
	PIN_LIGHT: 25,
	REFLECT: 26,
	SATURATION: 27,
	SCREEN: 28,
	SOFT_LIGHT: 29,
	SRC: 30,
	SUBTRACT: 31,
	VIVID_LIGHT: 32
}, Et = /* @__PURE__ */ new Map([
	[X.ADD, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.ALPHA, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}"],
	[X.AVERAGE, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.COLOR, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.COLOR_BURN, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.COLOR_DODGE, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.DARKEN, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.DIFFERENCE, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.DIVIDE, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.DST, null],
	[X.EXCLUSION, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.HARD_LIGHT, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.HARD_MIX, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.HUE, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.INVERT, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.INVERT_RGB, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.LIGHTEN, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.LINEAR_BURN, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.LINEAR_DODGE, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.LINEAR_LIGHT, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.LUMINOSITY, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.MULTIPLY, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.NEGATION, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.NORMAL, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}"],
	[X.OVERLAY, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.PIN_LIGHT, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.REFLECT, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.SATURATION, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.SCREEN, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.SOFT_LIGHT, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.SRC, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}"],
	[X.SUBTRACT, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"],
	[X.VIVID_LIGHT, "vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}"]
]), Dt = class extends re {
	constructor(e, t = 1) {
		super(), this._blendFunction = e, this.opacity = new g(t);
	}
	getOpacity() {
		return this.opacity.value;
	}
	setOpacity(e) {
		this.opacity.value = e;
	}
	get blendFunction() {
		return this._blendFunction;
	}
	set blendFunction(e) {
		this._blendFunction = e, this.dispatchEvent({ type: "change" });
	}
	getBlendFunction() {
		return this.blendFunction;
	}
	setBlendFunction(e) {
		this.blendFunction = e;
	}
	getShaderCode() {
		return Et.get(this.blendFunction);
	}
}, Ot = class extends re {
	constructor(e, t, { attributes: n = G.NONE, blendFunction: r = X.NORMAL, defines: i = /* @__PURE__ */ new Map(), uniforms: a = /* @__PURE__ */ new Map(), extensions: o = null, vertexShader: s = null } = {}) {
		super(), this.name = e, this.renderer = null, this.attributes = n, this.fragmentShader = t, this.vertexShader = s, this.defines = i, this.uniforms = a, this.extensions = o, this.blendMode = new Dt(r), this.blendMode.addEventListener("change", (e) => this.setChanged()), this._inputColorSpace = u, this._outputColorSpace = "";
	}
	get inputColorSpace() {
		return this._inputColorSpace;
	}
	set inputColorSpace(e) {
		this._inputColorSpace = e, this.setChanged();
	}
	get outputColorSpace() {
		return this._outputColorSpace;
	}
	set outputColorSpace(e) {
		this._outputColorSpace = e, this.setChanged();
	}
	set mainScene(e) {}
	set mainCamera(e) {}
	getName() {
		return this.name;
	}
	setRenderer(e) {
		this.renderer = e;
	}
	getDefines() {
		return this.defines;
	}
	getUniforms() {
		return this.uniforms;
	}
	getExtensions() {
		return this.extensions;
	}
	getBlendMode() {
		return this.blendMode;
	}
	getAttributes() {
		return this.attributes;
	}
	setAttributes(e) {
		this.attributes = e, this.setChanged();
	}
	getFragmentShader() {
		return this.fragmentShader;
	}
	setFragmentShader(e) {
		this.fragmentShader = e, this.setChanged();
	}
	getVertexShader() {
		return this.vertexShader;
	}
	setVertexShader(e) {
		this.vertexShader = e, this.setChanged();
	}
	setChanged() {
		this.dispatchEvent({ type: "change" });
	}
	setDepthTexture(e, t = x) {}
	update(e, t, n) {}
	setSize(e, t) {}
	initialize(e, t, n) {}
	dispose() {
		for (let e of Object.keys(this)) {
			let t = this[e];
			(t instanceof T || t instanceof l || t instanceof de || t instanceof U) && this[e].dispose();
		}
	}
}, kt = {
	VERY_SMALL: 0,
	SMALL: 1,
	MEDIUM: 2,
	LARGE: 3,
	VERY_LARGE: 4,
	HUGE: 5
}, At = "#ifdef FRAMEBUFFER_PRECISION_HIGH\nuniform mediump sampler2D inputBuffer;\n#else\nuniform lowp sampler2D inputBuffer;\n#endif\nvarying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;\n#include <colorspace_fragment>\n}", jt = "uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}", Mt = [
	new Float32Array([0, 0]),
	new Float32Array([
		0,
		1,
		1
	]),
	new Float32Array([
		0,
		1,
		1,
		2
	]),
	new Float32Array([
		0,
		1,
		2,
		2,
		3
	]),
	new Float32Array([
		0,
		1,
		2,
		3,
		4,
		4,
		5
	]),
	new Float32Array([
		0,
		1,
		2,
		3,
		4,
		5,
		7,
		8,
		9,
		10
	])
], Nt = class extends d {
	constructor(e = new oe()) {
		super({
			name: "KawaseBlurMaterial",
			uniforms: {
				inputBuffer: new g(null),
				texelSize: new g(new oe()),
				scale: new g(1),
				kernel: new g(0)
			},
			blending: 0,
			toneMapped: !1,
			depthWrite: !1,
			depthTest: !1,
			fragmentShader: At,
			vertexShader: jt
		}), this.setTexelSize(e.x, e.y), this.kernelSize = kt.MEDIUM;
	}
	set inputBuffer(e) {
		this.uniforms.inputBuffer.value = e;
	}
	setInputBuffer(e) {
		this.inputBuffer = e;
	}
	get kernelSequence() {
		return Mt[this.kernelSize];
	}
	get scale() {
		return this.uniforms.scale.value;
	}
	set scale(e) {
		this.uniforms.scale.value = e;
	}
	getScale() {
		return this.uniforms.scale.value;
	}
	setScale(e) {
		this.uniforms.scale.value = e;
	}
	getKernel() {
		return null;
	}
	get kernel() {
		return this.uniforms.kernel.value;
	}
	set kernel(e) {
		this.uniforms.kernel.value = e;
	}
	setKernel(e) {
		this.kernel = e;
	}
	setTexelSize(e, t) {
		this.uniforms.texelSize.value.set(e, t, e * .5, t * .5);
	}
	setSize(e, t) {
		let n = 1 / e, r = 1 / t;
		this.uniforms.texelSize.value.set(n, r, n * .5, r * .5);
	}
}, Pt = class extends U {
	constructor({ kernelSize: e = kt.MEDIUM, resolutionScale: t = .5, width: n = Y.AUTO_SIZE, height: r = Y.AUTO_SIZE, resolutionX: i = n, resolutionY: a = r } = {}) {
		super("KawaseBlurPass"), this.renderTargetA = new T(1, 1, { depthBuffer: !1 }), this.renderTargetA.texture.name = "Blur.Target.A", this.renderTargetB = this.renderTargetA.clone(), this.renderTargetB.texture.name = "Blur.Target.B";
		let o = this.resolution = new Y(this, i, a, t);
		o.addEventListener("change", (e) => this.setSize(o.baseWidth, o.baseHeight)), this._blurMaterial = new Nt(), this._blurMaterial.kernelSize = e, this.copyMaterial = new ht();
	}
	getResolution() {
		return this.resolution;
	}
	get blurMaterial() {
		return this._blurMaterial;
	}
	set blurMaterial(e) {
		this._blurMaterial = e;
	}
	get dithering() {
		return this.copyMaterial.dithering;
	}
	set dithering(e) {
		this.copyMaterial.dithering = e;
	}
	get kernelSize() {
		return this.blurMaterial.kernelSize;
	}
	set kernelSize(e) {
		this.blurMaterial.kernelSize = e;
	}
	get width() {
		return this.resolution.width;
	}
	set width(e) {
		this.resolution.preferredWidth = e;
	}
	get height() {
		return this.resolution.height;
	}
	set height(e) {
		this.resolution.preferredHeight = e;
	}
	get scale() {
		return this.blurMaterial.scale;
	}
	set scale(e) {
		this.blurMaterial.scale = e;
	}
	getScale() {
		return this.blurMaterial.scale;
	}
	setScale(e) {
		this.blurMaterial.scale = e;
	}
	getKernelSize() {
		return this.kernelSize;
	}
	setKernelSize(e) {
		this.kernelSize = e;
	}
	getResolutionScale() {
		return this.resolution.scale;
	}
	setResolutionScale(e) {
		this.resolution.scale = e;
	}
	render(e, t, n, r, i) {
		let a = this.scene, o = this.camera, s = this.renderTargetA, c = this.renderTargetB, l = this.blurMaterial, u = l.kernelSequence, d = t;
		this.fullscreenMaterial = l;
		for (let t = 0, n = u.length; t < n; ++t) {
			let n = t & 1 ? c : s;
			l.kernel = u[t], l.inputBuffer = d.texture, e.setRenderTarget(n), e.render(a, o), d = n;
		}
		this.fullscreenMaterial = this.copyMaterial, this.copyMaterial.inputBuffer = d.texture, e.setRenderTarget(this.renderToScreen ? null : n), e.render(a, o);
	}
	setSize(e, t) {
		let n = this.resolution;
		n.setBaseSize(e, t);
		let r = n.width, i = n.height;
		this.renderTargetA.setSize(r, i), this.renderTargetB.setSize(r, i), this.blurMaterial.setSize(e, t);
	}
	initialize(e, t, n) {
		n !== void 0 && (this.renderTargetA.texture.type = n, this.renderTargetB.texture.type = n, n === 1009 ? e !== null && e.outputColorSpace === "srgb" && (this.renderTargetA.texture.colorSpace = o, this.renderTargetB.texture.colorSpace = o) : (this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1", this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1"));
	}
	static get AUTO_SIZE() {
		return Y.AUTO_SIZE;
	}
}, Ft = "#include <common>\n#ifdef FRAMEBUFFER_PRECISION_HIGH\nuniform mediump sampler2D inputBuffer;\n#else\nuniform lowp sampler2D inputBuffer;\n#endif\n#ifdef RANGE\nuniform vec2 range;\n#elif defined(THRESHOLD)\nuniform float threshold;uniform float smoothing;\n#endif\nvarying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;\n#ifdef RANGE\nfloat low=step(range.x,l);float high=step(l,range.y);mask=low*high;\n#elif defined(THRESHOLD)\nmask=smoothstep(threshold,threshold+smoothing,l);\n#endif\n#ifdef COLOR\ngl_FragColor=texel*mask;\n#else\ngl_FragColor=vec4(l*mask);\n#endif\n}", It = class extends d {
	constructor(e = !1, t = null) {
		super({
			name: "LuminanceMaterial",
			defines: { THREE_REVISION: "186".replace(/\D+/g, "") },
			uniforms: {
				inputBuffer: new g(null),
				threshold: new g(0),
				smoothing: new g(1),
				range: new g(null)
			},
			blending: 0,
			toneMapped: !1,
			depthWrite: !1,
			depthTest: !1,
			fragmentShader: Ft,
			vertexShader: mt
		}), this.colorOutput = e, this.luminanceRange = t;
	}
	set inputBuffer(e) {
		this.uniforms.inputBuffer.value = e;
	}
	setInputBuffer(e) {
		this.uniforms.inputBuffer.value = e;
	}
	get threshold() {
		return this.uniforms.threshold.value;
	}
	set threshold(e) {
		this.smoothing > 0 || e > 0 ? this.defines.THRESHOLD = "1" : delete this.defines.THRESHOLD, this.uniforms.threshold.value = e;
	}
	getThreshold() {
		return this.threshold;
	}
	setThreshold(e) {
		this.threshold = e;
	}
	get smoothing() {
		return this.uniforms.smoothing.value;
	}
	set smoothing(e) {
		this.threshold > 0 || e > 0 ? this.defines.THRESHOLD = "1" : delete this.defines.THRESHOLD, this.uniforms.smoothing.value = e;
	}
	getSmoothingFactor() {
		return this.smoothing;
	}
	setSmoothingFactor(e) {
		this.smoothing = e;
	}
	get useThreshold() {
		return this.threshold > 0 || this.smoothing > 0;
	}
	set useThreshold(e) {}
	get colorOutput() {
		return this.defines.COLOR !== void 0;
	}
	set colorOutput(e) {
		e ? this.defines.COLOR = "1" : delete this.defines.COLOR, this.needsUpdate = !0;
	}
	isColorOutputEnabled(e) {
		return this.colorOutput;
	}
	setColorOutputEnabled(e) {
		this.colorOutput = e;
	}
	get useRange() {
		return this.luminanceRange !== null;
	}
	set useRange(e) {
		this.luminanceRange = null;
	}
	get luminanceRange() {
		return this.uniforms.range.value;
	}
	set luminanceRange(e) {
		e === null ? delete this.defines.RANGE : this.defines.RANGE = "1", this.uniforms.range.value = e, this.needsUpdate = !0;
	}
	getLuminanceRange() {
		return this.luminanceRange;
	}
	setLuminanceRange(e) {
		this.luminanceRange = e;
	}
}, Lt = class extends U {
	constructor({ renderTarget: e, luminanceRange: t, colorOutput: n, resolutionScale: r = 1, width: i = Y.AUTO_SIZE, height: a = Y.AUTO_SIZE, resolutionX: o = i, resolutionY: s = a } = {}) {
		super("LuminancePass"), this.fullscreenMaterial = new It(n, t), this.needsSwap = !1, this.renderTarget = e, this.renderTarget === void 0 && (this.renderTarget = new T(1, 1, { depthBuffer: !1 }), this.renderTarget.texture.name = "LuminancePass.Target");
		let c = this.resolution = new Y(this, o, s, r);
		c.addEventListener("change", (e) => this.setSize(c.baseWidth, c.baseHeight));
	}
	get texture() {
		return this.renderTarget.texture;
	}
	getTexture() {
		return this.renderTarget.texture;
	}
	getResolution() {
		return this.resolution;
	}
	render(e, t, n, r, i) {
		let a = this.fullscreenMaterial;
		a.inputBuffer = t.texture, e.setRenderTarget(this.renderToScreen ? null : this.renderTarget), e.render(this.scene, this.camera);
	}
	setSize(e, t) {
		let n = this.resolution;
		n.setBaseSize(e, t), this.renderTarget.setSize(n.width, n.height);
	}
	initialize(e, t, n) {
		n !== void 0 && n !== 1009 && (this.renderTarget.texture.type = n, this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1");
	}
}, Rt = "#ifdef FRAMEBUFFER_PRECISION_HIGH\nuniform mediump sampler2D inputBuffer;\n#else\nuniform lowp sampler2D inputBuffer;\n#endif\n#define WEIGHT_INNER 0.125\n#define WEIGHT_OUTER 0.05556\nvarying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;\n#include <colorspace_fragment>\n}", zt = "uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}", Bt = class extends d {
	constructor() {
		super({
			name: "DownsamplingMaterial",
			uniforms: {
				inputBuffer: new g(null),
				texelSize: new g(new E())
			},
			blending: 0,
			toneMapped: !1,
			depthWrite: !1,
			depthTest: !1,
			fragmentShader: Rt,
			vertexShader: zt
		});
	}
	set inputBuffer(e) {
		this.uniforms.inputBuffer.value = e;
	}
	setSize(e, t) {
		this.uniforms.texelSize.value.set(1 / e, 1 / t);
	}
}, Vt = "#ifdef FRAMEBUFFER_PRECISION_HIGH\nuniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;\n#else\nuniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;\n#endif\nuniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);\n#include <colorspace_fragment>\n}", Ht = "uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}", Ut = class extends d {
	constructor() {
		super({
			name: "UpsamplingMaterial",
			uniforms: {
				inputBuffer: new g(null),
				supportBuffer: new g(null),
				texelSize: new g(new E()),
				radius: new g(.85)
			},
			blending: 0,
			toneMapped: !1,
			depthWrite: !1,
			depthTest: !1,
			fragmentShader: Vt,
			vertexShader: Ht
		});
	}
	set inputBuffer(e) {
		this.uniforms.inputBuffer.value = e;
	}
	set supportBuffer(e) {
		this.uniforms.supportBuffer.value = e;
	}
	get radius() {
		return this.uniforms.radius.value;
	}
	set radius(e) {
		this.uniforms.radius.value = e;
	}
	setSize(e, t) {
		this.uniforms.texelSize.value.set(1 / e, 1 / t);
	}
}, Wt = class extends U {
	constructor() {
		super("MipmapBlurPass"), this.needsSwap = !1, this.renderTarget = new T(1, 1, { depthBuffer: !1 }), this.renderTarget.texture.name = "Upsampling.Mipmap0", this.downsamplingMipmaps = [], this.upsamplingMipmaps = [], this.downsamplingMaterial = new Bt(), this.upsamplingMaterial = new Ut(), this.resolution = new E();
	}
	get texture() {
		return this.renderTarget.texture;
	}
	get levels() {
		return this.downsamplingMipmaps.length;
	}
	set levels(e) {
		if (this.levels !== e) {
			let t = this.renderTarget;
			this.dispose(), this.downsamplingMipmaps = [], this.upsamplingMipmaps = [];
			for (let n = 0; n < e; ++n) {
				let e = t.clone();
				e.texture.name = "Downsampling.Mipmap" + n, this.downsamplingMipmaps.push(e);
			}
			this.upsamplingMipmaps.push(t);
			for (let n = 1, r = e - 1; n < r; ++n) {
				let e = t.clone();
				e.texture.name = "Upsampling.Mipmap" + n, this.upsamplingMipmaps.push(e);
			}
			this.setSize(this.resolution.x, this.resolution.y);
		}
	}
	get radius() {
		return this.upsamplingMaterial.radius;
	}
	set radius(e) {
		this.upsamplingMaterial.radius = e;
	}
	render(e, t, n, r, i) {
		let { scene: a, camera: o } = this, { downsamplingMaterial: s, upsamplingMaterial: c } = this, { downsamplingMipmaps: l, upsamplingMipmaps: u } = this, d = t;
		this.fullscreenMaterial = s;
		for (let t = 0, n = l.length; t < n; ++t) {
			let n = l[t];
			s.setSize(d.width, d.height), s.inputBuffer = d.texture, e.setRenderTarget(n), e.render(a, o), d = n;
		}
		this.fullscreenMaterial = c;
		for (let t = u.length - 1; t >= 0; --t) {
			let n = u[t];
			c.setSize(d.width, d.height), c.inputBuffer = d.texture, c.supportBuffer = l[t].texture, e.setRenderTarget(n), e.render(a, o), d = n;
		}
	}
	setSize(e, t) {
		let n = this.resolution;
		n.set(e, t);
		let r = n.width, i = n.height;
		for (let e = 0, t = this.downsamplingMipmaps.length; e < t; ++e) r = Math.round(r * .5), i = Math.round(i * .5), this.downsamplingMipmaps[e].setSize(r, i), e < this.upsamplingMipmaps.length && this.upsamplingMipmaps[e].setSize(r, i);
	}
	initialize(e, t, n) {
		if (n !== void 0) {
			let t = this.downsamplingMipmaps.concat(this.upsamplingMipmaps);
			for (let e of t) e.texture.type = n;
			if (n !== 1009) this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1", this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
			else if (e !== null && e.outputColorSpace === "srgb") for (let e of t) e.texture.colorSpace = o;
		}
	}
	dispose() {
		super.dispose();
		for (let e of this.downsamplingMipmaps.concat(this.upsamplingMipmaps)) e.dispose();
	}
}, Gt = "#ifdef FRAMEBUFFER_PRECISION_HIGH\nuniform mediump sampler2D map;\n#else\nuniform lowp sampler2D map;\n#endif\nuniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}", Kt = class extends Ot {
	constructor({ blendFunction: e = X.SCREEN, luminanceThreshold: t = 1, luminanceSmoothing: n = .03, mipmapBlur: r = !0, intensity: i = 1, radius: a = .85, levels: o = 8, kernelSize: s = kt.LARGE, resolutionScale: c = .5, width: l = Y.AUTO_SIZE, height: u = Y.AUTO_SIZE, resolutionX: d = l, resolutionY: f = u } = {}) {
		super("BloomEffect", Gt, {
			blendFunction: e,
			uniforms: /* @__PURE__ */ new Map([["map", new g(null)], ["intensity", new g(i)]])
		}), this.renderTarget = new T(1, 1, { depthBuffer: !1 }), this.renderTarget.texture.name = "Bloom.Target", this.blurPass = new Pt({ kernelSize: s }), this.luminancePass = new Lt({ colorOutput: !0 }), this.luminanceMaterial.threshold = t, this.luminanceMaterial.smoothing = n, this.mipmapBlurPass = new Wt(), this.mipmapBlurPass.enabled = r, this.mipmapBlurPass.radius = a, this.mipmapBlurPass.levels = o, this.uniforms.get("map").value = r ? this.mipmapBlurPass.texture : this.renderTarget.texture;
		let p = this.resolution = new Y(this, d, f, c);
		p.addEventListener("change", (e) => this.setSize(p.baseWidth, p.baseHeight));
	}
	get texture() {
		return this.mipmapBlurPass.enabled ? this.mipmapBlurPass.texture : this.renderTarget.texture;
	}
	getTexture() {
		return this.texture;
	}
	getResolution() {
		return this.resolution;
	}
	getBlurPass() {
		return this.blurPass;
	}
	getLuminancePass() {
		return this.luminancePass;
	}
	get luminanceMaterial() {
		return this.luminancePass.fullscreenMaterial;
	}
	getLuminanceMaterial() {
		return this.luminancePass.fullscreenMaterial;
	}
	get width() {
		return this.resolution.width;
	}
	set width(e) {
		this.resolution.preferredWidth = e;
	}
	get height() {
		return this.resolution.height;
	}
	set height(e) {
		this.resolution.preferredHeight = e;
	}
	get dithering() {
		return this.blurPass.dithering;
	}
	set dithering(e) {
		this.blurPass.dithering = e;
	}
	get kernelSize() {
		return this.blurPass.kernelSize;
	}
	set kernelSize(e) {
		this.blurPass.kernelSize = e;
	}
	get distinction() {
		return console.warn(this.name, "distinction was removed"), 1;
	}
	set distinction(e) {
		console.warn(this.name, "distinction was removed");
	}
	get intensity() {
		return this.uniforms.get("intensity").value;
	}
	set intensity(e) {
		this.uniforms.get("intensity").value = e;
	}
	getIntensity() {
		return this.intensity;
	}
	setIntensity(e) {
		this.intensity = e;
	}
	getResolutionScale() {
		return this.resolution.scale;
	}
	setResolutionScale(e) {
		this.resolution.scale = e;
	}
	update(e, t, n) {
		let r = this.renderTarget, i = this.luminancePass;
		i.enabled ? (i.render(e, t), this.mipmapBlurPass.enabled ? this.mipmapBlurPass.render(e, i.renderTarget) : this.blurPass.render(e, i.renderTarget, r)) : this.mipmapBlurPass.enabled ? this.mipmapBlurPass.render(e, t) : this.blurPass.render(e, t, r);
	}
	setSize(e, t) {
		let n = this.resolution;
		n.setBaseSize(e, t), this.renderTarget.setSize(n.width, n.height), this.blurPass.resolution.copy(n), this.luminancePass.setSize(e, t), this.mipmapBlurPass.setSize(e, t);
	}
	initialize(e, t, n) {
		this.blurPass.initialize(e, t, n), this.luminancePass.initialize(e, t, n), this.mipmapBlurPass.initialize(e, t, n), n !== void 0 && (this.renderTarget.texture.type = n, e !== null && e.outputColorSpace === "srgb" && (this.renderTarget.texture.colorSpace = o));
	}
}, qt = class extends U {
	constructor(e, t, n = null) {
		super("RenderPass", e, t), this.needsSwap = !1, this.needsDepthBlit = !0, this.clearPass = new vt(), this.overrideMaterialManager = n === null ? null : new Tt(n), this.ignoreBackground = !1, this.skipShadowMapUpdate = !1, this.selection = null;
	}
	set mainScene(e) {
		this.scene = e;
	}
	set mainCamera(e) {
		this.camera = e;
	}
	get renderToScreen() {
		return super.renderToScreen;
	}
	set renderToScreen(e) {
		super.renderToScreen = e, this.clearPass.renderToScreen = e;
	}
	get overrideMaterial() {
		let e = this.overrideMaterialManager;
		return e === null ? null : e.material;
	}
	set overrideMaterial(e) {
		let t = this.overrideMaterialManager;
		e === null ? t !== null && (t.dispose(), this.overrideMaterialManager = null) : t === null ? this.overrideMaterialManager = new Tt(e) : t.setMaterial(e);
	}
	getOverrideMaterial() {
		return this.overrideMaterial;
	}
	setOverrideMaterial(e) {
		this.overrideMaterial = e;
	}
	get clear() {
		return this.clearPass.enabled;
	}
	set clear(e) {
		this.clearPass.enabled = e;
	}
	getSelection() {
		return this.selection;
	}
	setSelection(e) {
		this.selection = e;
	}
	isBackgroundDisabled() {
		return this.ignoreBackground;
	}
	setBackgroundDisabled(e) {
		this.ignoreBackground = e;
	}
	isShadowMapDisabled() {
		return this.skipShadowMapUpdate;
	}
	setShadowMapDisabled(e) {
		this.skipShadowMapUpdate = e;
	}
	getClearPass() {
		return this.clearPass;
	}
	render(e, t, n, r, i) {
		let a = this.scene, o = this.camera, s = this.selection, c = o.layers.mask, l = a.background, u = e.shadowMap.autoUpdate, d = this.renderToScreen ? null : t;
		s !== null && o.layers.set(s.getLayer()), this.skipShadowMapUpdate && (e.shadowMap.autoUpdate = !1), (this.ignoreBackground || this.clearPass.overrideClearColor !== null) && (a.background = null), this.clearPass.enabled && this.clearPass.render(e, t), e.setRenderTarget(d), this.overrideMaterialManager === null ? e.render(a, o) : this.overrideMaterialManager.render(e, a, o), o.layers.mask = c, a.background = l, e.shadowMap.autoUpdate = u;
	}
}, Z = {
	DEFAULT: 0,
	ESKIL: 1
}, Jt = "uniform float offset;uniform float darkness;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){const vec2 center=vec2(0.5);vec3 color=inputColor.rgb;\n#if VIGNETTE_TECHNIQUE == 0\nfloat d=distance(uv,center);color*=smoothstep(0.8,offset*0.799,d*(darkness+offset));\n#else\nvec2 coord=(uv-center)*vec2(offset);color=mix(color,vec3(1.0-darkness),dot(coord,coord));\n#endif\noutputColor=vec4(color,inputColor.a);}", Yt = class extends Ot {
	constructor({ blendFunction: e, eskil: t = !1, technique: n = t ? Z.ESKIL : Z.DEFAULT, offset: r = .5, darkness: i = .5 } = {}) {
		super("VignetteEffect", Jt, {
			blendFunction: e,
			defines: /* @__PURE__ */ new Map([["VIGNETTE_TECHNIQUE", n.toFixed(0)]]),
			uniforms: /* @__PURE__ */ new Map([["offset", new g(r)], ["darkness", new g(i)]])
		});
	}
	get technique() {
		return Number(this.defines.get("VIGNETTE_TECHNIQUE"));
	}
	set technique(e) {
		this.technique !== e && (this.defines.set("VIGNETTE_TECHNIQUE", e.toFixed(0)), this.setChanged());
	}
	get eskil() {
		return this.technique === Z.ESKIL;
	}
	set eskil(e) {
		this.technique = e ? Z.ESKIL : Z.DEFAULT;
	}
	getTechnique() {
		return this.technique;
	}
	setTechnique(e) {
		this.technique = e;
	}
	get offset() {
		return this.uniforms.get("offset").value;
	}
	set offset(e) {
		this.uniforms.get("offset").value = e;
	}
	getOffset() {
		return this.offset;
	}
	setOffset(e) {
		this.offset = e;
	}
	get darkness() {
		return this.uniforms.get("darkness").value;
	}
	set darkness(e) {
		this.uniforms.get("darkness").value = e;
	}
	getDarkness() {
		return this.darkness;
	}
	setDarkness(e) {
		this.darkness = e;
	}
}, Xt = "#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#define packFloatToRGBA(v) packDepthToRGBA(v)\n#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)\n#ifdef FRAMEBUFFER_PRECISION_HIGH\nuniform mediump sampler2D inputBuffer;\n#else\nuniform lowp sampler2D inputBuffer;\n#endif\n#if DEPTH_PACKING == 3201\nuniform lowp sampler2D depthBuffer;\n#elif defined(GL_FRAGMENT_PRECISION_HIGH)\nuniform highp sampler2D depthBuffer;\n#else\nuniform mediump sampler2D depthBuffer;\n#endif\nuniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){\n#if DEPTH_PACKING == 3201\nfloat depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));\n#else\nfloat depth=texture2D(depthBuffer,uv).r;\n#endif\n#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)\nfloat d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;\n#elif defined(USE_REVERSED_DEPTH_BUFFER)\ndepth=1.0-depth;\n#endif\nreturn depth;}float getViewZ(const in float depth){\n#ifdef PERSPECTIVE_CAMERA\nreturn perspectiveDepthToViewZ(depth,cameraNear,cameraFar);\n#else\nreturn orthographicDepthToViewZ(depth,cameraNear,cameraFar);\n#endif\n}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;\n#ifdef ENCODE_OUTPUT\n#include <colorspace_fragment>\n#endif\n#include <dithering_fragment>\n}", Zt = "uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}", Qt = class extends d {
	constructor(e, t, n, r, i = !1) {
		super({
			name: "EffectMaterial",
			defines: {
				THREE_REVISION: "186".replace(/\D+/g, ""),
				DEPTH_PACKING: "0",
				ENCODE_OUTPUT: "1"
			},
			uniforms: {
				inputBuffer: new g(null),
				depthBuffer: new g(null),
				resolution: new g(new E()),
				texelSize: new g(new E()),
				cameraNear: new g(.3),
				cameraFar: new g(1e3),
				aspect: new g(1),
				time: new g(0)
			},
			blending: 0,
			toneMapped: !1,
			depthWrite: !1,
			depthTest: !1,
			dithering: i
		}), e && this.setShaderParts(e), t && this.setDefines(t), n && this.setUniforms(n), this.copyCameraSettings(r);
	}
	set inputBuffer(e) {
		this.uniforms.inputBuffer.value = e;
	}
	setInputBuffer(e) {
		this.uniforms.inputBuffer.value = e;
	}
	get depthBuffer() {
		return this.uniforms.depthBuffer.value;
	}
	set depthBuffer(e) {
		this.uniforms.depthBuffer.value = e;
	}
	get depthPacking() {
		return Number(this.defines.DEPTH_PACKING);
	}
	set depthPacking(e) {
		this.defines.DEPTH_PACKING = e.toFixed(0), this.needsUpdate = !0;
	}
	setDepthBuffer(e, t = x) {
		this.depthBuffer = e, this.depthPacking = t;
	}
	setShaderData(e) {
		this.setShaderParts(e.shaderParts), this.setDefines(e.defines), this.setUniforms(e.uniforms), this.setExtensions(e.extensions);
	}
	setShaderParts(e) {
		return this.fragmentShader = Xt.replace(K.FRAGMENT_HEAD, e.get(K.FRAGMENT_HEAD) || "").replace(K.FRAGMENT_MAIN_UV, e.get(K.FRAGMENT_MAIN_UV) || "").replace(K.FRAGMENT_MAIN_IMAGE, e.get(K.FRAGMENT_MAIN_IMAGE) || ""), this.vertexShader = Zt.replace(K.VERTEX_HEAD, e.get(K.VERTEX_HEAD) || "").replace(K.VERTEX_MAIN_SUPPORT, e.get(K.VERTEX_MAIN_SUPPORT) || ""), this.needsUpdate = !0, this;
	}
	setDefines(e) {
		for (let t of e.entries()) this.defines[t[0]] = t[1];
		return this.needsUpdate = !0, this;
	}
	setUniforms(e) {
		for (let t of e.entries()) this.uniforms[t[0]] = t[1];
		return this;
	}
	setExtensions(e) {
		this.extensions = {};
		for (let t of e) this.extensions[t] = !0;
		return this;
	}
	get encodeOutput() {
		return this.defines.ENCODE_OUTPUT !== void 0;
	}
	set encodeOutput(e) {
		this.encodeOutput !== e && (e ? this.defines.ENCODE_OUTPUT = "1" : delete this.defines.ENCODE_OUTPUT, this.needsUpdate = !0);
	}
	isOutputEncodingEnabled(e) {
		return this.encodeOutput;
	}
	setOutputEncodingEnabled(e) {
		this.encodeOutput = e;
	}
	get time() {
		return this.uniforms.time.value;
	}
	set time(e) {
		this.uniforms.time.value = e;
	}
	setDeltaTime(e) {
		this.uniforms.time.value += e;
	}
	adoptCameraSettings(e) {
		this.copyCameraSettings(e);
	}
	copyCameraSettings(e) {
		e && (this.uniforms.cameraNear.value = e.near, this.uniforms.cameraFar.value = e.far, e instanceof y ? this.defines.PERSPECTIVE_CAMERA = "1" : delete this.defines.PERSPECTIVE_CAMERA, this.needsUpdate = !0);
	}
	setSize(e, t) {
		let n = this.uniforms;
		n.resolution.value.set(e, t), n.texelSize.value.set(1 / e, 1 / t), n.aspect.value = e / t;
	}
	static get Section() {
		return K;
	}
};
Number("186".replace(/\D+/g, ""));
var Q = 255 / 256;
new Float32Array([
	Q / 256 ** 3,
	Q / 256 ** 2,
	Q / 256,
	Q
]), new Float32Array([
	Q,
	Q / 256,
	Q / 256 ** 2,
	1 / 256 ** 3
]);
function $t(e, t, n) {
	for (let r of t) {
		let t = "$1" + e + r.charAt(0).toUpperCase() + r.slice(1), i = RegExp("([^\\.])(\\b" + r + "\\b)", "g");
		for (let e of n.entries()) e[1] !== null && n.set(e[0], e[1].replace(i, t));
	}
}
function en(e, t, n) {
	let r = t.getFragmentShader(), i = t.getVertexShader(), a = r !== void 0 && /mainImage/.test(r), o = r !== void 0 && /mainUv/.test(r);
	if (n.attributes |= t.getAttributes(), r === void 0) throw Error(`Missing fragment shader (${t.name})`);
	if (o && (n.attributes & G.CONVOLUTION) !== 0) throw Error(`Effects that transform UVs are incompatible with convolution effects (${t.name})`);
	if (!a && !o) throw Error(`Could not find mainImage or mainUv function (${t.name})`);
	{
		let s = /\w+\s+(\w+)\([\w\s,]*\)\s*{/g, c = n.shaderParts, l = c.get(K.FRAGMENT_HEAD) || "", u = c.get(K.FRAGMENT_MAIN_UV) || "", d = c.get(K.FRAGMENT_MAIN_IMAGE) || "", f = c.get(K.VERTEX_HEAD) || "", p = c.get(K.VERTEX_MAIN_SUPPORT) || "", m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
		if (o && (u += `	${e}MainUv(UV);
`, n.uvTransformation = !0), i !== null && /mainSupport/.test(i)) {
			let t = /mainSupport *\([\w\s]*?uv\s*?\)/.test(i);
			p += `	${e}MainSupport(`, p += t ? "vUv);\n" : ");\n";
			for (let e of i.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g)) for (let t of e[1].split(/\s*,\s*/)) n.varyings.add(t), m.add(t), h.add(t);
			for (let e of i.matchAll(s)) h.add(e[1]);
		}
		for (let e of r.matchAll(s)) h.add(e[1]);
		for (let e of t.defines.keys()) h.add(e.replace(/\([\w\s,]*\)/g, ""));
		for (let e of t.uniforms.keys()) h.add(e);
		h.delete("while"), h.delete("for"), h.delete("if"), t.uniforms.forEach((t, r) => n.uniforms.set(e + r.charAt(0).toUpperCase() + r.slice(1), t)), t.defines.forEach((t, r) => n.defines.set(e + r.charAt(0).toUpperCase() + r.slice(1), t));
		let g = /* @__PURE__ */ new Map([["fragment", r], ["vertex", i]]);
		$t(e, h, n.defines), $t(e, h, g), r = g.get("fragment"), i = g.get("vertex");
		let _ = t.blendMode;
		if (n.blendModes.set(_.blendFunction, _), a) {
			t.inputColorSpace !== null && t.inputColorSpace !== n.colorSpace && (d += t.inputColorSpace === "srgb" ? "color0 = sRGBTransferOETF(color0);\n	" : "color0 = sRGBToLinear(color0);\n	"), t.outputColorSpace === "" ? t.inputColorSpace !== null && (n.colorSpace = t.inputColorSpace) : n.colorSpace = t.outputColorSpace, d += `${e}MainImage(color0, UV, `, (n.attributes & G.DEPTH) !== 0 && /MainImage *\([\w\s,]*?depth[\w\s,]*?\)/.test(r) && (d += "depth, ", n.readDepth = !0), d += "color1);\n	";
			let i = e + "BlendOpacity";
			n.uniforms.set(i, _.opacity), d += `color0 = blend${_.blendFunction}(color0, color1, ${i});

	`, l += `uniform float ${i};

`;
		}
		if (l += r + "\n", i !== null && (f += i + "\n"), c.set(K.FRAGMENT_HEAD, l), c.set(K.FRAGMENT_MAIN_UV, u), c.set(K.FRAGMENT_MAIN_IMAGE, d), c.set(K.VERTEX_HEAD, f), c.set(K.VERTEX_MAIN_SUPPORT, p), t.extensions !== null) for (let e of t.extensions) n.extensions.add(e);
	}
}
var tn = class extends U {
	constructor(e, ...t) {
		super("EffectPass"), this.fullscreenMaterial = new Qt(null, null, null, e), this.listener = (e) => this.handleEvent(e), this.effects = [], this.setEffects(t), this.skipRendering = !1, this.minTime = 1, this.maxTime = Infinity, this.timeScale = 1;
	}
	set mainScene(e) {
		for (let t of this.effects) t.mainScene = e;
	}
	set mainCamera(e) {
		this.fullscreenMaterial.copyCameraSettings(e);
		for (let t of this.effects) t.mainCamera = e;
	}
	get encodeOutput() {
		return this.fullscreenMaterial.encodeOutput;
	}
	set encodeOutput(e) {
		this.fullscreenMaterial.encodeOutput = e;
	}
	get dithering() {
		return this.fullscreenMaterial.dithering;
	}
	set dithering(e) {
		let t = this.fullscreenMaterial;
		t.dithering = e, t.needsUpdate = !0;
	}
	setEffects(e) {
		for (let e of this.effects) e.removeEventListener("change", this.listener);
		this.effects = e.sort((e, t) => t.attributes - e.attributes);
		for (let e of this.effects) e.addEventListener("change", this.listener);
	}
	updateMaterial() {
		let e = new wt(), t = 0;
		for (let n of this.effects) if (n.blendMode.blendFunction === X.DST) e.attributes |= n.getAttributes() & G.DEPTH;
		else if ((e.attributes & n.getAttributes() & G.CONVOLUTION) !== 0) throw Error(`Convolution effects cannot be merged (${n.name})`);
		else en("e" + t++, n, e);
		let n = e.shaderParts.get(K.FRAGMENT_HEAD), r = e.shaderParts.get(K.FRAGMENT_MAIN_IMAGE), i = e.shaderParts.get(K.FRAGMENT_MAIN_UV), a = /\bblend\b/g;
		for (let t of e.blendModes.values()) n += t.getShaderCode().replace(a, `blend${t.blendFunction}`) + "\n";
		(e.attributes & G.DEPTH) === 0 ? this.needsDepthTexture = !1 : (e.readDepth && (r = "float depth = readDepth(UV);\n\n	" + r), this.needsDepthTexture = this.getDepthTexture() === null), e.colorSpace === "srgb" && (r += "color0 = sRGBToLinear(color0);\n	"), e.uvTransformation ? (i = "vec2 transformedUv = vUv;\n" + i, e.defines.set("UV", "transformedUv")) : e.defines.set("UV", "vUv"), e.shaderParts.set(K.FRAGMENT_HEAD, n), e.shaderParts.set(K.FRAGMENT_MAIN_IMAGE, r), e.shaderParts.set(K.FRAGMENT_MAIN_UV, i);
		for (let [t, n] of e.shaderParts) n !== null && e.shaderParts.set(t, n.trim().replace(/^#/, "\n#"));
		this.skipRendering = t === 0, this.needsSwap = !this.skipRendering, this.fullscreenMaterial.setShaderData(e);
	}
	recompile() {
		this.updateMaterial();
	}
	getDepthTexture() {
		return this.fullscreenMaterial.depthBuffer;
	}
	setDepthTexture(e, t = x) {
		this.fullscreenMaterial.depthBuffer = e, this.fullscreenMaterial.depthPacking = t;
		for (let n of this.effects) n.setDepthTexture(e, t);
	}
	render(e, t, n, r, i) {
		for (let n of this.effects) n.update(e, t, r);
		if (!this.skipRendering || this.renderToScreen) {
			let i = this.fullscreenMaterial;
			i.inputBuffer = t.texture, i.time += r * this.timeScale, e.setRenderTarget(this.renderToScreen ? null : n), e.render(this.scene, this.camera);
		}
	}
	setSize(e, t) {
		this.fullscreenMaterial.setSize(e, t);
		for (let n of this.effects) n.setSize(e, t);
	}
	initialize(e, t, n) {
		this.renderer = e;
		for (let r of this.effects) r.initialize(e, t, n);
		this.updateMaterial(), n !== void 0 && n !== 1009 && (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1");
	}
	dispose() {
		super.dispose();
		for (let e of this.effects) e.removeEventListener("change", this.listener), e.dispose();
	}
	handleEvent(e) {
		e.type === "change" && this.recompile();
	}
};
new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	1,
	0,
	0
]), new Float32Array([
	1,
	1,
	0
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	1,
	0,
	0
]), new Float32Array([
	1,
	0,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	0,
	1
]), new Float32Array([
	1,
	0,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	1,
	0
]), new Float32Array([
	1,
	1,
	0
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	1,
	0
]), new Float32Array([
	0,
	1,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	0,
	1
]), new Float32Array([
	0,
	1,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	-.25,
	.25,
	-.125,
	.125,
	-.375,
	.375
]), new Float32Array([0, 0]), new Float32Array([.25, -.25]), new Float32Array([-.25, .25]), new Float32Array([.125, -.125]), new Float32Array([-.125, .125]), new Uint8Array([0, 0]), new Uint8Array([3, 0]), new Uint8Array([0, 3]), new Uint8Array([3, 3]), new Uint8Array([1, 0]), new Uint8Array([4, 0]), new Uint8Array([1, 3]), new Uint8Array([4, 3]), new Uint8Array([0, 1]), new Uint8Array([3, 1]), new Uint8Array([0, 4]), new Uint8Array([3, 4]), new Uint8Array([1, 1]), new Uint8Array([4, 1]), new Uint8Array([1, 4]), new Uint8Array([4, 4]), new Uint8Array([0, 0]), new Uint8Array([1, 0]), new Uint8Array([0, 2]), new Uint8Array([1, 2]), new Uint8Array([2, 0]), new Uint8Array([3, 0]), new Uint8Array([2, 2]), new Uint8Array([3, 2]), new Uint8Array([0, 1]), new Uint8Array([1, 1]), new Uint8Array([0, 3]), new Uint8Array([1, 3]), new Uint8Array([2, 1]), new Uint8Array([3, 1]), new Uint8Array([2, 3]), new Uint8Array([3, 3]), $(0, 0, 0, 0), new Float32Array([
	0,
	0,
	0,
	0
]), $(0, 0, 0, 1), new Float32Array([
	0,
	0,
	0,
	1
]), $(0, 0, 1, 0), new Float32Array([
	0,
	0,
	1,
	0
]), $(0, 0, 1, 1), new Float32Array([
	0,
	0,
	1,
	1
]), $(0, 1, 0, 0), new Float32Array([
	0,
	1,
	0,
	0
]), $(0, 1, 0, 1), new Float32Array([
	0,
	1,
	0,
	1
]), $(0, 1, 1, 0), new Float32Array([
	0,
	1,
	1,
	0
]), $(0, 1, 1, 1), new Float32Array([
	0,
	1,
	1,
	1
]), $(1, 0, 0, 0), new Float32Array([
	1,
	0,
	0,
	0
]), $(1, 0, 0, 1), new Float32Array([
	1,
	0,
	0,
	1
]), $(1, 0, 1, 0), new Float32Array([
	1,
	0,
	1,
	0
]), $(1, 0, 1, 1), new Float32Array([
	1,
	0,
	1,
	1
]), $(1, 1, 0, 0), new Float32Array([
	1,
	1,
	0,
	0
]), $(1, 1, 0, 1), new Float32Array([
	1,
	1,
	0,
	1
]), $(1, 1, 1, 0), new Float32Array([
	1,
	1,
	1,
	0
]), $(1, 1, 1, 1), new Float32Array([
	1,
	1,
	1,
	1
]);
function nn(e, t, n) {
	return e + (t - e) * n;
}
function $(e, t, n, r) {
	return nn(nn(e, t, .75), nn(n, r, .75), .875);
}
function rn(e, t, n) {
	let r = new Ct(e, {
		multisampling: 8,
		frameBufferType: ne
	});
	r.addPass(new qt(t, n));
	let i = new Kt({
		blendFunction: X.ADD,
		intensity: 2.5,
		luminanceThreshold: 0,
		luminanceSmoothing: .9,
		mipmapBlur: !0
	}), a = new Yt({
		eskil: !1,
		offset: .15,
		darkness: .8
	});
	return r.addPass(new tn(n, i, a)), e.toneMapping = 0, {
		setSize: (e, t) => r.setSize(e, t),
		render: (t) => {
			let n = e.autoClear;
			e.autoClear = !0, r.render(t), e.autoClear = n;
		},
		dispose: () => {
			r.dispose(), i.dispose(), a.dispose();
		}
	};
}
var an = 60;
function on(e, t, n = an) {
	let r = e / (t / 2) * Math.tan(n / 2 * Math.PI / 180);
	return Math.sqrt(1 + r * r) / r;
}
function sn(e) {
	let t = new y(an, e.width / e.height, .1, 1e3);
	return O(e.lat, e.lng, on(e.radiusPx, e.height), t.position), t.up.set(0, 1, 0), t.lookAt(0, 0, 0), t.setViewOffset(e.width, e.height, 0, e.height / 2 - e.cy, e.width, e.height), t.updateProjectionMatrix(), t.updateMatrixWorld(), t;
}
function cn(e, t) {
	let n = [];
	for (let r of t.cities) {
		let i = O(r.lat, r.lng, 1.01);
		if (!Te(i, e.position)) continue;
		let a = i.clone().project(e);
		n.push({
			id: r.id,
			name: r.name,
			x: (a.x + 1) / 2 * t.width,
			y: (1 - a.y) / 2 * t.height,
			focus: r.id === t.focus
		});
	}
	return n;
}
async function ln(e, t = 2e4) {
	let n = Math.round(e.width), r = Math.round(e.height), i = document.createElement("canvas");
	i.width = n, i.height = r, i.style.cssText = `position: fixed; left: -${n + 100}px; top: 0; width: ${n}px; height: ${r}px; pointer-events: none;`, i.setAttribute("aria-hidden", "true"), document.body.appendChild(i);
	let a = sn({
		...e,
		width: n,
		height: r
	}), o = null, s = null, c = null, l = !1;
	try {
		o = new _({
			canvas: i,
			powerPreference: "high-performance",
			antialias: !0,
			alpha: !0,
			preserveDrawingBuffer: !0
		}), o.setPixelRatio(1), o.setSize(n, r), s = ut({
			cities: e.cities,
			labels: { current: /* @__PURE__ */ new Map() },
			accent: e.accent,
			flareAt: 1,
			focus: e.focus,
			cloudsAt: e.when.getTime() / 1e3
		}), c = rn(o, s.scene, a), c.setSize(n, r);
		let u = 0, d = new Promise((e) => {
			u = window.setTimeout(() => e("late"), t);
		}), f = await Promise.race([s.loaded, d]);
		if (window.clearTimeout(u), f === "late") return console.warn(`export: the end card globe still: its sky and globe did not load in ${t / 1e3} s`), null;
		let p = o, m = s, h = c, g = {
			camera: a,
			size: {
				width: n,
				height: r
			},
			elapsed: 0,
			delta: 0
		};
		ke(e.when, () => {
			for (let e = 0; e < 3; e++) {
				let t = e / 60;
				g.delta = t - g.elapsed, g.elapsed = t, m.frameFirst(g), m.frameLast(g), h.render(g.delta), m.halo?.render(p, a);
			}
		});
		let v = new OffscreenCanvas(n, r);
		return v.getContext("2d").drawImage(i, 0, 0), ge.enabled && (o.forceContextLoss(), l = !0), {
			image: v,
			labels: cn(a, {
				...e,
				width: n,
				height: r
			})
		};
	} catch (e) {
		return console.warn("export: the end card globe still failed", e), null;
	} finally {
		s?.dispose(), c?.dispose(), o && (o.dispose(), l || o.forceContextLoss()), i.remove();
	}
}
export { ln as globeStill };
