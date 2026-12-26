import { D as e, Dn as t, On as n, Vt as r, b as i, tr as a, x as o, y as s, zt as c } from "./three.module-DNVJTf8V.js";
import { r as l, t as u } from "./layer-camera-C9k3Ox_L.js";
import { n as d, r as f } from "./renderers-BXDaajMb.js";
var p = "\nattribute vec3 aOther;     // the segment's other end\nattribute float aSide;     // -1 / +1 across the ribbon\nattribute float aTime;     // seconds of the day\nattribute float aAlt;      // 0..1 on the altitude ramp\nuniform vec2 uResolution;\nuniform float uWidth;      // px\nuniform float uTime;\nuniform float uHeadSeconds;\nuniform float uHeadGlow;\nvarying float vTime;\nvarying float vAlt;\nvarying float vSide;\nvoid main() {\n  vec4 p0 = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n  vec4 p1 = projectionMatrix * modelViewMatrix * vec4(aOther, 1.0);\n  vec2 s0 = p0.xy / p0.w, s1 = p1.xy / p1.w;\n  vec2 dir = (s1 - s0) * uResolution;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 n = vec2(-dir.y, dir.x);\n  // The head is wider: a comet's head. Age at this vertex decides.\n  float age = uTime - aTime;\n  float head = uHeadGlow * (1.0 - smoothstep(0.0, uHeadSeconds, age)) * step(0.0, age);\n  float w = uWidth * (1.0 + 1.2 * head);\n  p0.xy += n * aSide * (w / uResolution) * p0.w;\n  vTime = aTime; vAlt = aAlt; vSide = aSide;\n  gl_Position = p0;\n}", m = "\nuniform float uTime;\nuniform float uTrail;\nuniform float uFade;\nuniform float uHeadSeconds;\nuniform float uHeadGlow;\nuniform float uOpacity;\nuniform vec3 uColors[4];\nvarying float vTime;\nvarying float vAlt;\nvarying float vSide;\nvec3 ramp(float t) {\n  float x = clamp(t, 0.0, 1.0) * 3.0;\n  int i = int(floor(min(x, 2.999)));\n  float f = x - float(i);\n  vec3 a = i == 0 ? uColors[0] : i == 1 ? uColors[1] : uColors[2];\n  vec3 b = i == 0 ? uColors[1] : i == 1 ? uColors[2] : uColors[3];\n  return mix(a, b, f);\n}\nvoid main() {\n  float age = uTime - vTime;\n  if (age < 0.0 || age > uTrail) discard;\n  float tail = pow(1.0 - age / uTrail, uFade);\n  float edge = 1.0 - smoothstep(0.55, 1.0, abs(vSide));   // soft sides\n  float head = uHeadGlow * (1.0 - smoothstep(0.0, uHeadSeconds, age));\n  float a = clamp(tail * edge + head * 0.6, 0.0, 1.0) * uOpacity;\n  if (a < 0.01) discard;\n  vec3 c = mix(ramp(vAlt), vec3(1.0), head * 0.6);\n  gl_FragColor = vec4(c * a, a);\n}", h = class {
	id = "three:trails";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new t();
	camera = new o();
	mesh;
	origin = new c();
	centre;
	ground;
	look;
	ramp;
	tracks = [];
	uniforms = {
		uResolution: { value: new a(1920, 1080) },
		uWidth: { value: 3 },
		uTime: { value: 0 },
		uTrail: { value: 900 },
		uFade: { value: 1.6 },
		uHeadSeconds: { value: 40 },
		uHeadGlow: { value: 1 },
		uOpacity: { value: .85 },
		uColors: { value: [
			new e(),
			new e(),
			new e(),
			new e()
		] }
	};
	material = new n({
		vertexShader: p,
		fragmentShader: m,
		uniforms: this.uniforms,
		transparent: !0,
		depthWrite: !1,
		depthTest: !0,
		blending: 5,
		blendSrc: 201,
		blendDst: 205,
		side: 2
	});
	constructor(e, t, n, r) {
		this.centre = e, this.ground = t, this.look = n, this.ramp = r, this.apply();
	}
	setClock(e) {
		this.uniforms.uTime.value = e, this.map?.triggerRepaint();
	}
	setLook(e, t) {
		let n = e.exaggeration !== this.look.exaggeration || e.altMin !== this.look.altMin || e.altMax !== this.look.altMax || e.generalAviation !== this.look.generalAviation;
		this.look = e, this.ramp = t, this.apply(), n && this.build(), this.map?.triggerRepaint();
	}
	setTracks(e) {
		this.tracks = e, this.build();
	}
	apply() {
		let e = this.uniforms, t = this.look;
		e.uWidth.value = t.width, e.uTrail.value = t.trail, e.uFade.value = t.fade, e.uHeadSeconds.value = t.headSeconds, e.uHeadGlow.value = t.headGlow, e.uOpacity.value = t.opacity;
		for (let t = 0; t < 4; t++) e.uColors.value[t].set(this.ramp[Math.min(t, this.ramp.length - 1)] ?? "#ffffff");
	}
	onAdd(e, t) {
		this.map = e, this.renderer = d(e, t), this.build();
	}
	onRemove() {
		this.mesh?.geometry.dispose(), this.material.dispose(), f(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = l(this.centre, this.origin), t = [], n = [], a = [], o = [], c = [], u = Math.max(1, this.look.altMax - this.look.altMin);
		for (let r of this.tracks) {
			if (!this.look.generalAviation && r.kind !== "airline") continue;
			let i = null, s = r.pts.map((t) => {
				let [n, r] = e(t[0], t[1]), a = t[2] === null ? i ?? this.ground : t[2];
				return i = a, {
					x: n,
					y: r,
					z: Math.max(0, a - this.ground) * this.look.exaggeration,
					t: t[4],
					k: Math.min(1, Math.max(0, (a - this.ground - this.look.altMin) / u))
				};
			});
			for (let e = 0; e < s.length - 1; e++) {
				let r = s[e], i = s[e + 1];
				if (i.t - r.t > 900 || i.t <= r.t) continue;
				let l = [
					[
						r,
						i,
						-1
					],
					[
						r,
						i,
						1
					],
					[
						i,
						r,
						1
					],
					[
						r,
						i,
						-1
					],
					[
						i,
						r,
						1
					],
					[
						i,
						r,
						-1
					]
				];
				for (let [e, i, s] of l) t.push(e.x, e.y, e.z), n.push(i.x, i.y, i.z), a.push(e === r ? s : -s), o.push(e.t), c.push(e.k);
			}
		}
		let d = new i();
		d.setAttribute("position", new s(new Float32Array(t), 3)), d.setAttribute("aOther", new s(new Float32Array(n), 3)), d.setAttribute("aSide", new s(new Float32Array(a), 1)), d.setAttribute("aTime", new s(new Float32Array(o), 1)), d.setAttribute("aAlt", new s(new Float32Array(c), 1)), this.mesh ? (this.mesh.geometry.dispose(), this.mesh.geometry = d) : (this.mesh = new r(d, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh)), this.map?.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.mesh && this.tracks.length && (t.defaultProjectionData.projectionTransition > .01 || (this.uniforms.uResolution.value.set(this.renderer.domElement.width, this.renderer.domElement.height), u(this.renderer, this.scene, this.camera, t, this.origin)));
	}
};
export { h as TrailsLayer };
