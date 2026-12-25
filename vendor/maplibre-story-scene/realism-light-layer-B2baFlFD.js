import { _ as e, g as t, h as n, l as r, m as i, n as a, s as o, t as s, u as c, v as l, y as u } from "./realism-light-DzWUVCP8.js";
import { i as d } from "./quality-D_gPlJE4.js";
import { D as f, Dn as p, J as m, On as h, Vt as g, Yt as _, Zn as v, b as y, nr as b, or as x, t as S, v as C, x as w, zt as T } from "./three.module-DNVJTf8V.js";
import { r as E } from "./layer-camera-Bt6SLn8n.js";
import { n as D, r as O } from "./renderers-B4sAkyYO.js";
import { c as k, n as A, r as j } from "./realism-light-glsl-CnVOlGpF.js";
import { t as M } from "./height-fog-layer-C9M_sM1X.js";
var N = class e extends g {
	constructor() {
		let t = e.SkyShader, n = new h({
			name: t.name,
			uniforms: v.clone(t.uniforms),
			vertexShader: t.vertexShader,
			fragmentShader: t.fragmentShader,
			side: 1,
			depthWrite: !1
		});
		super(new C(1, 1, 1), n), this.isSky = !0;
	}
};
N.SkyShader = {
	name: "SkyShader",
	uniforms: {
		turbidity: { value: 2 },
		rayleigh: { value: 1 },
		mieCoefficient: { value: .005 },
		mieDirectionalG: { value: .8 },
		sunPosition: { value: new b() },
		cloudScale: { value: 2e-4 },
		cloudSpeed: { value: 2e-5 },
		cloudCoverage: { value: .4 },
		cloudDensity: { value: .4 },
		cloudElevation: { value: .5 },
		showSunDisc: { value: 1 },
		time: { value: 0 }
	},
	vertexShader: "\n		uniform vec3 sunPosition;\n		uniform float rayleigh;\n		uniform float turbidity;\n		uniform float mieCoefficient;\n\n		varying vec3 vWorldPosition;\n		varying vec3 vSunDirection;\n		varying float vSunfade;\n		varying vec3 vBetaR;\n		varying vec3 vBetaM;\n		varying float vSunE;\n\n		// constants for atmospheric scattering\n		const float e = 2.71828182845904523536028747135266249775724709369995957;\n		const float pi = 3.141592653589793238462643383279502884197169;\n\n		// wavelength of used primaries, according to preetham\n		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );\n		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:\n		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))\n		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );\n\n		// mie stuff\n		// K coefficient for the primaries\n		const float v = 4.0;\n		const vec3 K = vec3( 0.686, 0.678, 0.666 );\n		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K\n		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );\n\n		// earth shadow hack\n		// cutoffAngle = pi / 1.95;\n		const float cutoffAngle = 1.6110731556870734;\n		const float steepness = 1.5;\n		const float EE = 1000.0;\n\n		float sunIntensity( float zenithAngleCos ) {\n			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );\n			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );\n		}\n\n		vec3 totalMie( float T ) {\n			float c = ( 0.2 * T ) * 10E-18;\n			return 0.434 * c * MieConst;\n		}\n\n		void main() {\n\n			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );\n			vWorldPosition = worldPosition.xyz;\n\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n			gl_Position.z = gl_Position.w; // set z to camera.far\n\n			vSunDirection = normalize( sunPosition );\n\n			vSunE = sunIntensity( vSunDirection.y );\n\n			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );\n\n			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );\n\n			// extinction (absorption + out scattering)\n			// rayleigh coefficients\n			vBetaR = totalRayleigh * rayleighCoefficient;\n\n			// mie coefficients\n			vBetaM = totalMie( turbidity ) * mieCoefficient;\n\n		}",
	fragmentShader: "\n		varying vec3 vWorldPosition;\n		varying vec3 vSunDirection;\n		varying vec3 vBetaR;\n		varying vec3 vBetaM;\n		varying float vSunE;\n\n		uniform float mieDirectionalG;\n		uniform float cloudScale;\n		uniform float cloudSpeed;\n		uniform float cloudCoverage;\n		uniform float cloudDensity;\n		uniform float cloudElevation;\n		uniform float showSunDisc;\n		uniform float time;\n\n		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds\n		vec2 gradient( vec2 i ) {\n			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );\n			p += dot( p, p.yzx + 33.33 );\n			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;\n		}\n\n		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost\n		float noise( vec2 p ) {\n			vec2 i = floor( p );\n			vec2 f = fract( p );\n			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade\n			float a = dot( gradient( i ), f );\n			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );\n			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );\n			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );\n			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]\n		}\n\n		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp\n		float fbm( vec2 p, float drift ) {\n			float result = 0.0;\n			float amplitude = 1.0;\n			for ( int i = 0; i < 4; i ++ ) {\n				result += amplitude * noise( p );\n				amplitude *= 0.5;\n				p = p * 2.0 + drift;\n			}\n			return result;\n		}\n\n		// constants for atmospheric scattering\n		const float pi = 3.141592653589793238462643383279502884197169;\n\n		const float n = 1.0003; // refractive index of air\n		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)\n\n		// optical length at zenith for molecules\n		const float rayleighZenithLength = 8.4E3;\n		const float mieZenithLength = 1.25E3;\n		// 66 arc seconds -> degrees, and the cosine of that\n		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;\n\n		// 3.0 / ( 16.0 * pi )\n		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;\n		// 1.0 / ( 4.0 * pi )\n		const float ONE_OVER_FOURPI = 0.07957747154594767;\n\n		float rayleighPhase( float cosTheta ) {\n			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );\n		}\n\n		float hgPhase( float cosTheta, float g ) {\n			float g2 = pow( g, 2.0 );\n			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );\n			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );\n		}\n\n		void main() {\n\n			vec3 direction = normalize( vWorldPosition - cameraPosition );\n\n			// optical length\n			// cutoff angle at 90 to avoid singularity in next formula.\n			float zenithAngle = acos( max( 0.0, direction.y ) );\n			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );\n			float sR = rayleighZenithLength * inverse;\n			float sM = mieZenithLength * inverse;\n\n			// combined extinction factor\n			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );\n\n			// in scattering\n			float cosTheta = dot( direction, vSunDirection );\n\n			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );\n			vec3 betaRTheta = vBetaR * rPhase;\n\n			float mPhase = hgPhase( cosTheta, mieDirectionalG );\n			vec3 betaMTheta = vBetaM * mPhase;\n\n			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );\n			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );\n\n			// nightsky\n			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]\n			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]\n			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );\n			vec3 L0 = vec3( 0.1 ) * Fex;\n\n			// composition + solar disc\n			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;\n			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );\n\n			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );\n\n			// Clouds\n			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {\n\n				// Project to cloud plane (higher elevation = clouds appear lower/closer)\n				float elevation = mix( 1.0, 0.1, cloudElevation );\n				vec2 cloudUV = direction.xz / ( direction.y * elevation );\n				cloudUV *= cloudScale;\n				cloudUV += time * cloudSpeed;\n\n				// Cloud density field\n				float evolve = time * cloudSpeed * 300.0;\n				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );\n\n				// Large-scale coverage variation: clear gaps next to dense banks\n				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;\n				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );\n\n				// Carve clouds where noise rises above the coverage level\n				float threshold = 1.0 - cov;\n				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );\n\n				// Fade clouds near horizon (adjusted by elevation)\n				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );\n				cloudMask *= horizonFade;\n\n				// Cloud lighting from the sky's own radiance\n				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );\n				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction\n				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );\n\n				// Beer-powder self-shadow from the sampled density\n				float depth = max( 0.0, cloudNoise - threshold );\n				float beer = exp( depth * -4.0 );\n				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)\n				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1\n\n				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun\n				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g\n				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;\n\n				vec3 cloudColor = skyAmbient + sunColor * shade;\n				cloudColor += sunColor * silver * edge * 0.6;\n				cloudColor *= max( dayFactor, 0.03 );\n\n				// Cloud opacity via Beer's law: density sets how solid the clouds get\n				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;\n\n				// Occlude the sun disc/glow behind opaque cloud\n				texColor -= L0 * 0.04 * alpha;\n\n				// Composite through the atmosphere so distant clouds dissolve into haze\n				vec3 cloudAerial = mix( texColor, cloudColor, Fex );\n				texColor = mix( texColor, cloudAerial, alpha );\n\n			}\n\n			gl_FragColor = vec4( texColor, 1.0 );\n\n			#include <tonemapping_fragment>\n			#include <colorspace_fragment>\n\n		}"
};
var P = /* @__PURE__ */ new WeakMap();
function F(e, t, n) {
	let r = P.get(e) ?? /* @__PURE__ */ new Map();
	P.set(e, r), n ? r.set(t, n) : r.delete(t);
}
var I = /* @__PURE__ */ new WeakMap(), L = new T();
function R(e, t, n) {
	let r = e && I.get(e);
	r && r.on && (L.multiplyMatrices(r.inverseOrigin, t), n.uRlCsmMat0.value.multiplyMatrices(r.m0, L), n.uRlCsmMat1.value.multiplyMatrices(r.m1, L));
}
var z = {
	bakes: 0,
	env: !1,
	envError: "",
	csmDraws: 0,
	csm: !1,
	csmError: "",
	casters: 0,
	triangles: 0,
	radii: [0, 0],
	altitude: 0,
	cover: -1,
	level: 0,
	cascades: 0,
	size: 0
};
typeof window < "u" && (window.__odLight = z);
var B = 150, V = 600, H = 8e3, U = class {
	id = "three:realism-light";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	u;
	look;
	light;
	sun = [
		0,
		0,
		1
	];
	cover = null;
	sky = new N();
	envScene = new p();
	pmrem;
	envTarget;
	envTex;
	envKey = "";
	envFailed = !1;
	origin = new T();
	toLocal;
	centre = [0, 0];
	targets = [];
	csmTex = [];
	casterScene = new p();
	casterCam = new w();
	depthMat = new h({
		vertexShader: j,
		fragmentShader: A,
		side: 2,
		blending: 0,
		toneMapped: !1
	});
	meshes = /* @__PURE__ */ new Map();
	csmKey = "";
	csmFailed = !1;
	inv = new T();
	frame = {
		on: !1,
		m0: new T(),
		m1: new T(),
		inverseOrigin: new T()
	};
	constructor(e) {
		this.look = e;
		let t = this.sky.material.uniforms;
		t.cloudScale.value = 18e-5, t.cloudSpeed.value = 15e-6, t.cloudElevation.value = .52, t.showSunDisc.value = 0, t.uSkyExposure = { value: .148 }, t.uNightFactor = { value: 0 }, t.uNightSky = { value: new f(a) }, this.sky.material.fragmentShader = this.sky.material.fragmentShader.replace("uniform float time;", "uniform float time; uniform float uSkyExposure; uniform float uNightFactor; uniform vec3 uNightSky;").replace("gl_FragColor = vec4( texColor, 1.0 );", "gl_FragColor = vec4( mix( texColor * uSkyExposure, uNightSky, uNightFactor ), 1.0 );"), this.sky.scale.setScalar(1e4), this.envScene.add(this.sky);
	}
	setMoment(e, t, n, r) {
		this.light = e, this.sun = t, this.cover = n, this.look = r, this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = D(e, t, !1), this.u = k(e), this.envKey = "", this.csmKey = "", this.envFailed = !1, this.csmFailed = !1, I.set(e, this.frame), this.recentre();
	}
	onRemove() {
		this.u && (this.u.uRlEnvOn.value = 0, this.u.uRlCsmOn.value = 0), this.frame.on = !1, this.map && I.delete(this.map);
		for (let { mesh: e } of this.meshes.values()) e.geometry.dispose();
		this.meshes.clear();
		for (let e of this.targets) e.dispose();
		this.targets = [], this.csmTex = [], this.envTarget?.dispose(), this.envTarget = void 0, this.envTex = void 0, this.pmrem?.dispose(), this.pmrem = void 0, this.depthMat.dispose(), this.sky.geometry.dispose(), this.sky.material.dispose(), O(this.renderer), this.renderer = void 0, z.env = !1, z.csm = !1;
	}
	recentre() {
		let e = this.map;
		if (!e) return;
		let t = e.getCenter();
		this.centre = [t.lng, t.lat], this.toLocal = E(t, this.origin), this.frame.inverseOrigin.copy(this.origin).invert(), this.csmKey = "";
		for (let e of this.meshes.values()) e.version = -1;
	}
	bake(e, t, n) {
		let i = r(this.cover, n), a = Math.asin(Math.max(-1, Math.min(1, this.sun[2]))) * 180 / Math.PI, o = Math.atan2(this.sun[0], this.sun[1]) * 180 / Math.PI, s = `${(Math.round(a * 4) / 4).toFixed(2)}|${(Math.round(o * 4) / 4).toFixed(2)}|${i.coverage.toFixed(2)}|${this.look.anchors.join(",")}`;
		if (s === this.envKey) return;
		this.envKey = s;
		let l = this.sky.material.uniforms;
		l.turbidity.value = n.turbidity, l.rayleigh.value = n.rayleigh, l.mieCoefficient.value = n.mieCoefficient, l.mieDirectionalG.value = n.mieDirectionalG, l.cloudCoverage.value = i.coverage, l.cloudDensity.value = i.density, l.sunPosition.value.set(this.sun[0], this.sun[2], -this.sun[1]), l.uSkyExposure.value = c(n, this.sun), l.uNightFactor.value = n.nightFactor, this.pmrem ??= new S(e), e.resetState();
		let u = this.pmrem.fromScene(this.envScene, 0, .1, 100, { size: 128 });
		e.setRenderTarget(null), e.resetState();
		let d = e.properties.get(u.texture).__webglTexture;
		if (!d) throw Error("the baked sky has no texture");
		this.envTex ? this.envTex.sourceTexture = d : this.envTex = new m(d), this.envTarget?.dispose(), this.envTarget = u, t.uRlEnv.value = this.envTex, t.uRlEnvOn.value = 1, z.bakes++, z.env = !0, z.altitude = a, z.cover = i.coverage;
	}
	syncCasters() {
		let e = (this.map && P.get(this.map)) ?? /* @__PURE__ */ new Map(), t = !1, n = 0;
		for (let [n, r] of this.meshes) e.has(n) && e.get(n)() || (this.casterScene.remove(r.mesh), r.mesh.geometry.dispose(), this.meshes.delete(n), t = !0);
		for (let [r, i] of e) {
			let e = i();
			if (!e) continue;
			let a = this.meshes.get(r);
			if (!a) {
				let e = new g(new y(), this.depthMat);
				e.frustumCulled = !1, e.matrixAutoUpdate = !1, this.casterScene.add(e), a = {
					mesh: e,
					version: -1
				}, this.meshes.set(r, a);
			}
			if (a.version !== e.version) {
				a.mesh.geometry.dispose();
				let n = new y();
				n.setAttribute("position", e.geometry.getAttribute("position")), e.geometry.index && n.setIndex(e.geometry.index), a.mesh.geometry = n, a.mesh.matrix.multiplyMatrices(this.frame.inverseOrigin, e.origin), a.mesh.matrixWorld.copy(a.mesh.matrix), a.version = e.version, t = !0;
			}
			let o = a.mesh.geometry.getAttribute("position");
			n += (a.mesh.geometry.index ? a.mesh.geometry.index.count : o ? o.count : 0) / 3;
		}
		return z.casters = this.meshes.size, z.triangles = Math.round(n), t;
	}
	shadows(n, r, a, o = {
		cascades: s.cascades,
		size: s.size
	}) {
		let c = this.map, d = c.getCenter();
		d.distanceTo({
			lng: this.centre[0],
			lat: this.centre[1]
		}) > H && this.recentre();
		let f = this.syncCasters();
		if (!this.meshes.size || !this.toLocal) {
			r.uRlCsmOn.value = 0, this.frame.on = !1, z.csm = !1;
			return;
		}
		let [p, h] = this.toLocal(d.lng, d.lat), g = c.getTerrain() ? c.queryTerrainElevation(d) ?? 0 : 0, v = M(a.defaultProjectionData.mainMatrix, this.origin, this.inv), y = v ? Math.hypot(v.x - p, v.y - h, v.z - g) : 500, b = t(y, 4), S = e(this.sun, B, V), C = u(b, o).map((e) => l([
			p,
			h,
			g
		], e, this.sun, o.size, S)), w = `${o.cascades}x${o.size}|${this.sun.map((e) => e.toFixed(4)).join(",")}|${C.map((e) => `${e.radius.toFixed(1)}:${e.centre.map((e) => e.toFixed(2)).join(",")}`).join("|")}`;
		if (f || w !== this.csmKey) {
			this.csmKey = w, n.resetState();
			for (let e = 0; e < C.length; e++) {
				this.targets[e] && this.targets[e].width !== o.size && (this.targets[e].dispose(), delete this.targets[e]), this.targets[e] ??= new x(o.size, o.size, {
					minFilter: _,
					magFilter: _,
					depthBuffer: !0,
					stencilBuffer: !1,
					generateMipmaps: !1
				}), this.casterCam.projectionMatrix.fromArray(C[e].matrix), this.casterCam.projectionMatrixInverse.copy(this.casterCam.projectionMatrix).invert(), n.setRenderTarget(this.targets[e]), n.setClearColor(16777215, 1), n.clear(!0, !0, !1), n.render(this.casterScene, this.casterCam);
				let t = n.properties.get(this.targets[e].texture).__webglTexture;
				if (!t) throw Error("a cascade has no texture");
				this.csmTex[e] ? this.csmTex[e].sourceTexture = t : this.csmTex[e] = new m(t);
			}
			n.setRenderTarget(null), n.resetState(), z.csmDraws++;
		}
		let T = C[C.length - 1], E = this.csmTex[C.length - 1];
		this.frame.m0.fromArray(C[0].matrix), this.frame.m1.fromArray(T.matrix), this.frame.on = !0;
		let D = i(C[0], s.normalBias), O = i(T, s.normalBias);
		r.uRlCsm0.value = this.csmTex[0], r.uRlCsm1.value = E, r.uRlCsmBias.value.set(D.normal, O.normal, D.depth, O.depth), r.uRlCsmTexel.value = 1 / o.size, r.uRlCsmOn.value = 1, z.csm = !0, z.radii = [C[0].radius, T.radius], z.cascades = C.length, z.size = o.size;
	}
	prerender(e, t) {
		let r = this.renderer, i = this.u, a = this.light;
		if (!r || !i || !a || !this.map || t.defaultProjectionData.projectionTransition > .01) return;
		if (this.look.env && !this.envFailed) try {
			this.bake(r, i, a);
		} catch (e) {
			this.envFailed = !0, i.uRlEnvOn.value = 0, z.env = !1, z.envError = String(e);
			try {
				r.setRenderTarget(null), r.resetState();
			} catch {}
		}
		else this.look.env || (i.uRlEnvOn.value = 0, z.env = !1);
		let s = this.sun[2] > Math.sin(.5 * Math.PI / 180) && a.sunDirect > 0, c = d(this.map), l = o(this.look, c), u = n(c);
		if (z.level = c, l.shadows === "csm" && u && s && !this.csmFailed) try {
			this.shadows(r, i, t, u);
		} catch (e) {
			this.csmFailed = !0, i.uRlCsmOn.value = 0, this.frame.on = !1, z.csm = !1, z.csmError = String(e);
			try {
				r.setRenderTarget(null), r.resetState();
			} catch {}
		}
		else i.uRlCsmOn.value = 0, this.frame.on = !1, z.csm = !1;
	}
	render() {}
};
export { U as RealismLightLayer, F as registerRlCaster, R as setRlCsm };
