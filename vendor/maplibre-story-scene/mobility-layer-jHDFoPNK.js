import { a as e, c as t, d as n, f as r, i, n as a, o, r as s, s as c } from "./mobility-BQ1OSjaZ.js";
import { t as l } from "./motion-jNm3kfKg.js";
import { D as u, Dn as d, On as f, Vt as p, b as m, ct as h, fn as g, lt as _, tr as v, x as y, y as b, zt as x } from "./three.module-DNVJTf8V.js";
import { r as S, t as C } from "./layer-camera-C9k3Ox_L.js";
import { n as w, r as T } from "./renderers-BXDaajMb.js";
var E = "\nattribute vec2 aA;        // the stretch's start, local metres\nattribute vec2 aB;        // its end\nattribute vec2 aT;        // the seconds the trip passes each end\nattribute float aKind;    // 0 on foot, 1 public transport\nuniform vec2 uResolution;\nuniform float uWidth;     // px\nuniform float uLift;\nvarying float vTime;\nvarying float vSide;\nvarying float vKind;\nvoid main() {\n  float u = position.x, side = position.y;\n  vec4 a = projectionMatrix * modelViewMatrix * vec4(aA, uLift, 1.0);\n  vec4 b = projectionMatrix * modelViewMatrix * vec4(aB, uLift, 1.0);\n  vec2 dir = (b.xy / b.w - a.xy / a.w) * uResolution;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec4 p = mix(a, b, u);\n  p.xy += vec2(-dir.y, dir.x) * side * (uWidth / uResolution) * p.w;\n  vTime = mix(aT.x, aT.y, u); vSide = side; vKind = aKind;\n  gl_Position = p;\n}", D = "\nuniform float uTime;\nuniform float uTrail;\nuniform float uFade;\nuniform float uDay;       // 0 light on dark .. 1 ink on light\nuniform float uIntensity;\nuniform vec3 uNight[2];\nuniform vec3 uInk[2];\nvarying float vTime;\nvarying float vSide;\nvarying float vKind;\nvoid main() {\n  float age = uTime - vTime;\n  if (age < 0.0) age += 86400.0;          // a run past midnight, seen early the next day\n  if (age > uTrail) discard;\n  float tail = pow(1.0 - age / uTrail, uFade);\n  float s = abs(vSide);\n  // Night: a thin bright core in a soft halo. Day: a clean stroke with soft edges.\n  float glow = (exp(-s * s * 26.0) + 0.38 * exp(-s * s * 3.2)) * tail;\n  float ink = (1.0 - smoothstep(0.45, 1.0, s)) * pow(tail, 0.7);\n  int k = vKind > 0.5 ? 1 : 0;\n  vec3 light = (k == 1 ? uNight[1] : uNight[0]) * glow * (1.0 - uDay) * uIntensity;\n  float a = clamp(ink * uDay * 0.85 * uIntensity, 0.0, 1.0);\n  vec3 dark = (k == 1 ? uInk[1] : uInk[0]) * a;\n  if (a < 0.004 && max(light.r, max(light.g, light.b)) < 0.004) discard;\n  // Premultiplied over: alpha 0 adds light, alpha > 0 lays ink.\n  gl_FragColor = vec4(light + dark, a);\n}", O = "\nattribute float aKind;\nattribute float aGlow;\nuniform float uSize;\nuniform float uPixel;\nvarying float vKind;\nvarying float vGlow;\nvoid main() {\n  vKind = aKind; vGlow = aGlow;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n  gl_PointSize = uSize * uPixel * (aKind > 0.5 ? 1.25 : 1.0);\n}", k = "\nuniform float uDay;\nuniform float uIntensity;\nuniform vec3 uNight[2];\nuniform vec3 uInk[2];\nvarying float vKind;\nvarying float vGlow;\nvoid main() {\n  float r = length(gl_PointCoord - 0.5) * 2.0;\n  if (r > 1.0) discard;\n  int k = vKind > 0.5 ? 1 : 0;\n  // Night: a white-hot centre in the kind's light. Day: a solid dot of its ink.\n  float halo = exp(-r * r * 5.0) * (1.0 - smoothstep(0.7, 1.0, r));\n  float core = exp(-r * r * 60.0);\n  vec3 light = ((k == 1 ? uNight[1] : uNight[0]) * halo + vec3(1.0) * core) * vGlow * (1.0 - uDay) * uIntensity;\n  float a = (1.0 - smoothstep(0.55, 0.8, r)) * uDay * min(1.0, uIntensity);\n  gl_FragColor = vec4(light + (k == 1 ? uInk[1] : uInk[0]) * a, a);\n}", A = "\nuniform float uOpacity;\nvarying float vTime;      // 0 at the head .. 1 at the shadow's tip\nvarying float vSide;\nvoid main() {\n  float a = (1.0 - vTime) * (1.0 - smoothstep(0.3, 1.0, abs(vSide))) * uOpacity;\n  if (a < 0.004) discard;\n  gl_FragColor = vec4(vec3(0.03, 0.04, 0.08) * a, a);\n}", j = () => {
	let e = new _();
	return e.setAttribute("position", new b(new Float32Array([
		0,
		-1,
		0,
		1,
		-1,
		0,
		1,
		1,
		0,
		0,
		1,
		0
	]), 3)), e.setIndex([
		0,
		1,
		2,
		0,
		2,
		3
	]), e;
}, M = {
	transparent: !0,
	depthWrite: !1,
	depthTest: !1,
	blending: 5,
	blendSrc: 201,
	blendDst: 205,
	blendSrcAlpha: 201,
	blendDstAlpha: 205
}, N = 4096, P = class {
	id = "three:mobility";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new d();
	camera = new y();
	origin = new x();
	centre;
	look;
	data;
	trips = [];
	paths = [];
	shown = [];
	mapSec = 0;
	sun = {
		azimuth: 180,
		altitude: -30
	};
	colors = {
		uNight: { value: [new u(), new u()] },
		uInk: { value: [new u(), new u()] }
	};
	shared = {
		uResolution: { value: new v(1920, 1080) },
		uLift: { value: 2 },
		uDay: { value: 0 },
		uIntensity: { value: 1 }
	};
	strokeU = {
		...this.shared,
		...this.colors,
		uWidth: { value: 6 },
		uTime: { value: 0 },
		uTrail: { value: 600 },
		uFade: { value: 1.4 }
	};
	headU = {
		...this.shared,
		...this.colors,
		uSize: { value: 12 },
		uPixel: { value: 1 }
	};
	shadowU = {
		uResolution: this.shared.uResolution,
		uLift: this.shared.uLift,
		uWidth: { value: 3 },
		uOpacity: { value: 0 }
	};
	strokeMat = new f({
		vertexShader: E,
		fragmentShader: D,
		uniforms: this.strokeU,
		side: 2,
		...M
	});
	headMat = new f({
		vertexShader: O,
		fragmentShader: k,
		uniforms: this.headU,
		...M
	});
	shadowMat = new f({
		vertexShader: E,
		fragmentShader: A,
		uniforms: this.shadowU,
		side: 2,
		...M
	});
	strokes;
	heads;
	shadows;
	still = l();
	constructor(e, t) {
		this.centre = e, this.look = t;
		let n = new m();
		n.setAttribute("position", new b(new Float32Array(N * 3), 3)), n.setAttribute("aKind", new b(new Float32Array(N), 1)), n.setAttribute("aGlow", new b(new Float32Array(N), 1)), n.setDrawRange(0, 0), this.heads = new g(n, this.headMat), this.heads.frustumCulled = !1;
		let r = j();
		r.setAttribute("aA", new h(new Float32Array(N * 2), 2)), r.setAttribute("aB", new h(new Float32Array(N * 2), 2));
		let i = new Float32Array(N * 2);
		for (let e = 0; e < N; e++) i[e * 2 + 1] = 1;
		r.setAttribute("aT", new h(i, 2)), r.setAttribute("aKind", new h(new Float32Array(N), 1)), r.instanceCount = 0, this.shadows = new p(r, this.shadowMat), this.shadows.frustumCulled = !1, this.shadows.renderOrder = 0, this.heads.renderOrder = 2, this.scene.add(this.shadows, this.heads), this.apply();
	}
	setData(e) {
		this.data = e, this.trips = r(e);
		let t = S(this.centre, this.origin);
		this.paths = e.paths.map((n) => {
			let r = o(e, n), i = new Float32Array(r.length * 2);
			return r.forEach(([e, n], r) => {
				let [a, o] = t(e, n);
				i[r * 2] = a, i[r * 2 + 1] = o;
			}), {
				xy: i,
				cum: a(i)
			};
		}), this.build();
	}
	setLook(e) {
		let t = e.share !== this.look.share || e.walk !== this.look.walk || e.transit !== this.look.transit;
		this.look = e, this.apply(), t && this.build(), this.map?.triggerRepaint();
	}
	setMoment(e, t) {
		this.mapSec = e, this.sun = t, this.map?.triggerRepaint();
	}
	apply() {
		let e = this.look;
		this.colors.uNight.value[0].set(e.walkNight), this.colors.uNight.value[1].set(e.transitNight), this.colors.uInk.value[0].set(e.walkDay), this.colors.uInk.value[1].set(e.transitDay), this.shared.uLift.value = e.lift, this.shared.uIntensity.value = e.intensity, this.strokeU.uFade.value = e.fade;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = w(e, t);
	}
	onRemove() {
		this.strokes?.geometry.dispose(), this.heads.geometry.dispose(), this.shadows.geometry.dispose(), this.strokeMat.dispose(), this.headMat.dispose(), this.shadowMat.dispose(), T(this.renderer), this.renderer = void 0;
	}
	build() {
		if (!this.data) return;
		this.shown = [];
		let e = 0;
		this.trips.forEach((t, r) => {
			let i = this.paths[t.path];
			i && i.cum.length > 1 && n(t, r, this.look) && (this.shown.push(r), e += i.cum.length - 1);
		});
		let t = new Float32Array(e * 2), r = new Float32Array(e * 2), i = new Float32Array(e * 2), a = new Float32Array(e), o = 0;
		for (let e of this.shown) {
			let n = this.trips[e], s = this.paths[n.path], c = s.cum[s.cum.length - 1] || 1, l = n.t1 - n.t0;
			for (let e = 0; e + 1 < s.cum.length; e++, o++) t[o * 2] = s.xy[e * 2], t[o * 2 + 1] = s.xy[e * 2 + 1], r[o * 2] = s.xy[e * 2 + 2], r[o * 2 + 1] = s.xy[e * 2 + 3], i[o * 2] = n.t0 + l * s.cum[e] / c, i[o * 2 + 1] = n.t0 + l * s.cum[e + 1] / c, a[o] = n.kind;
		}
		let s = j();
		s.setAttribute("aA", new h(t, 2)), s.setAttribute("aB", new h(r, 2)), s.setAttribute("aT", new h(i, 2)), s.setAttribute("aKind", new h(a, 1)), s.instanceCount = e, this.strokes ? (this.strokes.geometry.dispose(), this.strokes.geometry = s) : (this.strokes = new p(s, this.strokeMat), this.strokes.frustumCulled = !1, this.strokes.renderOrder = 1, this.scene.add(this.strokes)), this.map?.triggerRepaint();
	}
	place(e) {
		let n = this.heads.geometry, r = n.getAttribute("position"), i = n.getAttribute("aKind"), a = n.getAttribute("aGlow"), o = this.shadows.geometry, l = o.getAttribute("aA"), u = o.getAttribute("aB"), d = 0;
		for (let n of this.shown) {
			if (d >= N) break;
			let o = this.trips[n], f = t(o, e.sec);
			if (f === null) continue;
			let p = this.paths[o.path], [m, h] = c(p.xy, p.cum, f);
			r.setXYZ(d, m, h, this.look.lift), i.setX(d, o.kind), a.setX(d, s(n, e.sec, o.kind === 1 ? this.look.twinkle * .4 : this.look.twinkle, e.still)), l.setXY(d, m, h), u.setXY(d, m + e.shadow[0], h + e.shadow[1]), d++;
		}
		r.needsUpdate = i.needsUpdate = a.needsUpdate = l.needsUpdate = u.needsUpdate = !0, n.setDrawRange(0, d), o.instanceCount = e.day > .01 && (e.shadow[0] !== 0 || e.shadow[1] !== 0) ? d : 0;
	}
	render(t, n) {
		if (!this.renderer || !this.strokes || !this.map || n.defaultProjectionData.projectionTransition > .01) return;
		let r = i(e(this.mapSec), this.sun, this.look, this.still), a = this.renderer.domElement;
		this.shared.uResolution.value.set(a.width, a.height), this.shared.uDay.value = r.day, this.strokeU.uTime.value = r.sec, this.strokeU.uTrail.value = r.trail, this.strokeU.uWidth.value = r.width * (a.width / Math.max(1, a.clientWidth || a.width)), this.headU.uSize.value = r.head, this.headU.uPixel.value = a.width / Math.max(1, a.clientWidth || a.width), this.shadowU.uWidth.value = this.look.headDay * .5 * this.headU.uPixel.value, this.shadowU.uOpacity.value = this.look.shadowOpacity * r.day, this.place(r), C(this.renderer, this.scene, this.camera, n, this.origin);
	}
};
export { P as MobilityLayer };
