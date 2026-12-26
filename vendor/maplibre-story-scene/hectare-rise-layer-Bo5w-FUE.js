import { l as e, m as t, t as n, y as r } from "./hectare-rise-ajf1HhgC.js";
import { n as i } from "./anim-clock-CcNz7O9S.js";
import { r as a, t as o } from "./tiles-CBZffu1U.js";
import { D as s, Dn as c, Mt as l, On as u, Vt as d, ct as f, lt as p, nr as m, x as h, y as g, zt as _ } from "./three.module-DNVJTf8V.js";
import { r as v, t as y } from "./layer-camera-C9k3Ox_L.js";
import { n as b, r as x } from "./renderers-BXDaajMb.js";
var S = "\nattribute vec4 aA;      // corners 0 and 1 (local metres)\nattribute vec4 aB;      // corners 2 and 3\nattribute vec4 aMeta;   // the start (seconds into the step), the height (m), the ground (m), hatched until (s)\nattribute vec4 aColor;  // the colour, its epoch in w\nattribute vec4 aTimes;  // 'water': the four corners' arrival times (core/hectare-rise.ts waterCorners)\nattribute vec4 aEdge;   // 1 where a side (S, E, N, W) is on the outline of its wave's patch (outerSides)\nuniform float uWater;\nvarying float vArrive;\nvarying vec4 vEdge;\nuniform float uTime;\nuniform float uRise;\nuniform float uLift;\nuniform float uDown;\nuniform float uHold;\nuniform float uSettle;\nuniform float uHatch;\nuniform float uFocusAfter;\nuniform float uFocusK;\nuniform float uDim;\nvarying vec3 vLocal;\nvarying vec3 vColor;\nvarying float vK;\nvarying vec2 vUV;\nvarying float vFocus;\nvarying float vNew;\nvoid main() {\n  float corner = position.x;\n  vec2 p = corner < 0.5 ? aA.xy : corner < 1.5 ? aA.zw : corner < 2.5 ? aB.xy : aB.zw;\n  float u = uRise > 0.0 ? clamp((uTime - aMeta.x) / uRise, 0.0, 1.0) : step(aMeta.x, uTime);\n  float k = 1.0 - pow(1.0 - u, 3.0);\n  float h = k;\n  // Up over uRise, held uHold, down over uDown. uSettle > 0: the pulse comes down to a height by the\n  // cell's epoch (the newest the tallest, uSettle of the full height at 2020), not to the floor; the\n  // lift lowers them all at the scene's end.\n  float rest = uSettle * clamp((aColor.w - 1975.0) / 45.0, 0.0, 1.0);\n  if (uDown > 0.0) { float d = clamp((uTime - aMeta.x - uRise - uHold) / uDown, 0.0, 1.0); h = k * mix(1.0, rest, d * d * (3.0 - 2.0 * d)); }\n  // Outside its pulse a cell is 2D, a coloured surface on the ground (no plate, no walls: they fold to nothing).\n  vec3 pos = vec3(p, aMeta.z + 0.5 + position.y * aMeta.y * h * uLift);\n  // On the zoom on Borhanci the cells after uFocusAfter at full light with a fine edge, the others dimmed to 40 %\n  // (uFocusK the weight of it); uDim dims every cell (one hectare outlined over them).\n  float isNew = uFocusAfter > 0.0 ? step(uFocusAfter + 0.5, aColor.w) : 0.0;\n  float k2 = uFocusAfter > 0.0 ? uFocusK : 0.0;\n  vec3 col = aColor.rgb * mix(1.0, mix(0.4, 1.0, isNew), k2) * uDim;\n  vFocus = isNew * k2;\n  vUV = corner < 0.5 ? vec2(0.0, 0.0) : corner < 1.5 ? vec2(1.0, 0.0) : corner < 2.5 ? vec2(1.0, 1.0) : vec2(0.0, 1.0);\n  // The epoch now appearing hatched, from its cells' start to the next epoch's (uHatch).\n  vNew = uHatch * step(aMeta.x, uTime) * step(uTime, aMeta.w);\n  vK = k; vColor = col; vLocal = pos;\n  // 'water': flat, drawn once the front reaches its first corner; the fragment fills it from there.\n  vEdge = aEdge;\n  vArrive = corner < 0.5 ? aTimes.x : corner < 1.5 ? aTimes.y : corner < 2.5 ? aTimes.z : aTimes.w;\n  if (uWater > 0.5) { vK = step(min(min(aTimes.x, aTimes.y), min(aTimes.z, aTimes.w)), uTime); vLocal = vec3(p, aMeta.z + 0.5); pos = vLocal; }\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);\n}", C = "\nuniform vec3 uSun;\nuniform float uOpacity;\nuniform float uGlow;\nvarying vec3 vLocal;\nvarying vec3 vColor;\nvarying float vK;\nvarying vec2 vUV;\nvarying float vFocus;\nvarying float vNew;\nuniform float uFade;\nuniform float uWater;\nuniform float uTime;\nuniform float uSoft;\nuniform float uWave;\nuniform float uHalo;\nuniform float uRim;\nvarying float vArrive;\nvarying vec4 vEdge;\nfloat hash2(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }\n// Smooth value noise over ~70 m, for a front a little uneven (a delay only: nothing fills before its time).\nfloat wave(vec2 p) {\n  vec2 q = p / 70.0, i = floor(q), f = fract(q), u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash2(i), hash2(i + vec2(1.0, 0.0)), u.x), mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x), u.y);\n}\nvoid main() {\n  if (vK <= 0.001) discard;\n  if (uWater > 0.5) {\n    // The liquid front: where the clock has passed this point's arrival (+ the small wave), filled, a soft edge.\n    float a = uTime - vArrive - wave(vLocal.xy) * uWave;\n    float fill = smoothstep(0.0, uSoft, a);\n    if (fill <= 0.001) discard;\n    // The halo: the fresh surface lit in its epoch's colour, brightest on the front, down to the legend's tone.\n    float hk = uHalo > 0.0 ? exp(-max(a, 0.0) / (0.4 * uHalo)) : 0.0;\n    vec3 lit = min(vColor * 1.9 + 0.08, vec3(1.0));\n    vec3 c = mix(vColor, lit, hk * 0.85);\n    // The rim: the patch's outline (the sides flagged outer), about 3 px wide on screen, lit as the front reaches it and\n    // fading over uRim s to nothing (the legend's colour left, no outline).\n    vec2 px = min(vUV, 1.0 - vUV) / max(fwidth(vUV), vec2(1e-4));\n    float d = 1e4;\n    if (vEdge.x > 0.5) d = min(d, px.y * step(vUV.y, 0.5) + 1e4 * step(0.5, vUV.y));\n    if (vEdge.y > 0.5) d = min(d, px.x * step(0.5, vUV.x) + 1e4 * step(vUV.x, 0.5));\n    if (vEdge.z > 0.5) d = min(d, px.y * step(0.5, vUV.y) + 1e4 * step(vUV.y, 0.5));\n    if (vEdge.w > 0.5) d = min(d, px.x * step(vUV.x, 0.5) + 1e4 * step(0.5, vUV.x));\n    // A cyan line about 5-6 px with a small glow round it, at\n    // full strength for 0.45 uRim s, then out over the next 0.55 uRim s.\n    float rk = uRim > 0.0 ? 1.0 - smoothstep(0.45 * uRim, uRim, max(a, 0.0)) : 0.0;\n    float core = 1.0 - smoothstep(4.5, 6.0, d), glow = (1.0 - smoothstep(6.0, 14.0, d)) * 0.45;\n    float rim = max(core, glow) * rk;\n    c = mix(c, vec3(0.45, 0.97, 1.0), rim);\n    gl_FragColor = vec4(c, min(1.0, uOpacity + 0.15 * hk + rim) * fill);\n    return;\n  }\n  vec3 n = normalize(cross(dFdx(vLocal), dFdy(vLocal)));\n  float top = step(0.9, abs(n.z));\n  float lit = max(dot(n, uSun), dot(-n, uSun));\n  float shade = mix(0.62 + 0.3 * max(0.0, lit), 1.0, top);\n  vec3 c = vColor * shade;\n  c = mix(c, vec3(1.0), top * uGlow * (1.0 - vK));\n  // The fine edge of a focused cell's top (its corners' coordinates interpolated over the face).\n  vec2 e = min(vUV, 1.0 - vUV) / max(fwidth(vUV), vec2(1e-4));\n  float edge = 1.0 - smoothstep(0.6, 1.6, min(e.x, e.y));\n  c = mix(c, vec3(1.0), top * vFocus * edge * 0.8);\n  // Fine diagonal hatching in screen space on the newest epoch's cells ('s hatch, on the GPU).\n  float stripe = step(mod(gl_FragCoord.x + gl_FragCoord.y, 7.0), 1.6);\n  c = mix(c, vec3(0.96, 0.98, 1.0), vNew * stripe * 0.75);\n  // Flat cells fade in on their colour (uFade 1), the 3D columns as before.\n  gl_FragColor = vec4(c, uOpacity * mix(1.0, vK, uFade));\n}";
function w() {
	let e = [], t = (t, n) => e.push(t, n, 0);
	for (let [e, n, r] of [[
		0,
		1,
		2
	], [
		0,
		2,
		3
	]]) t(e, 1), t(n, 1), t(r, 1);
	for (let e = 0; e < 4; e++) {
		let n = e, r = (e + 1) % 4;
		t(n, 0), t(r, 0), t(r, 1), t(n, 0), t(r, 1), t(n, 1);
	}
	return new Float32Array(e);
}
var T = class {
	id = "three:hectare-rise";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new c();
	camera = new h();
	mesh;
	origin = new _();
	toLocal;
	source;
	plan;
	dirty = !0;
	known = "";
	uniforms = {
		uTime: { value: 0 },
		uRise: { value: .6 },
		uLift: { value: 1 },
		uDown: { value: 0 },
		uHold: { value: 0 },
		uSettle: { value: 0 },
		uHatch: { value: 0 },
		uFade: { value: 0 },
		uFocusAfter: { value: 0 },
		uFocusK: { value: 0 },
		uDim: { value: 1 },
		uWater: { value: 0 },
		uRim: { value: 0 },
		uSoft: { value: .6 },
		uWave: { value: 0 },
		uHalo: { value: 0 },
		uSun: { value: new m(.3, .3, .9) },
		uOpacity: { value: .95 },
		uGlow: { value: .35 }
	};
	material = new u({
		vertexShader: S,
		fragmentShader: C,
		uniforms: this.uniforms,
		side: 2,
		transparent: !0,
		depthWrite: !0
	});
	ok = !0;
	get built() {
		return !!this.mesh;
	}
	onFail;
	constructor(e, t, n) {
		this.source = e, this.plan = t, this.setLook(t, n);
	}
	setShown(e) {
		let t = this.baseOpacity * e;
		this.uniforms.uOpacity.value !== t && (this.uniforms.uOpacity.value = t, this.map?.triggerRepaint());
	}
	baseOpacity = .95;
	setFocus(e, t) {
		let n = this.uniforms;
		(n.uFocusK.value !== e || n.uDim.value !== t) && (n.uFocusK.value = e, n.uDim.value = t, this.map?.triggerRepaint());
	}
	setLift(e) {
		this.uniforms.uLift.value !== e && (this.uniforms.uLift.value = e, this.map?.triggerRepaint());
	}
	setCalm(e) {
		let t = e ? 0 : this.halo, n = e ? 0 : this.rim;
		(this.uniforms.uHalo.value !== t || this.uniforms.uRim.value !== n) && (this.uniforms.uHalo.value = t, this.uniforms.uRim.value = n, this.map?.triggerRepaint());
	}
	halo = 0;
	rim = 0;
	group = (e) => e;
	setTime(e) {
		this.uniforms.uTime.value !== e && (this.uniforms.uTime.value = e, this.map?.triggerRepaint());
	}
	setLook(e, t) {
		this.plan = e, this.uniforms.uRise.value = t.rise, this.uniforms.uDown.value = t.down ?? 0, this.uniforms.uHold.value = t.hold ?? 0, this.uniforms.uSettle.value = t.settle === "year" ? .4 : 0, this.uniforms.uHatch.value = +!!t.hatch, this.uniforms.uFade.value = (t.height ?? 1) > 0 ? 0 : 1, this.material.depthWrite = (t.height ?? 1) > 0, this.material.depthTest = (t.height ?? 1) > 0, this.uniforms.uFocusAfter.value = t.focusAfter ?? 0, this.uniforms.uOpacity.value = t.opacity, this.baseOpacity = t.opacity, this.uniforms.uGlow.value = t.glow, this.material.transparent = t.opacity < 1;
		let n = t.grow === "water" && !((t.height ?? 1) > 0);
		this.uniforms.uWater.value = +!!n, this.uniforms.uSoft.value = Math.max(.05, t.rise), this.uniforms.uWave.value = n ? .2 * t.rise : 0;
		let r = [...t.groups ?? []].sort((e, t) => e - t);
		this.group = (e) => r.find((t) => t >= e) ?? e, this.halo = n ? Math.max(0, t.halo ?? 0) : 0, this.uniforms.uHalo.value = this.halo, this.rim = n ? Math.max(0, t.rim ?? 0) : 0, this.uniforms.uRim.value = this.rim, n && (this.material.transparent = !0), this.known = "", this.dirty = !0, this.map && this.build();
	}
	setSun(e) {
		this.uniforms.uSun.value.set(e[0], e[1], e[2]).normalize(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e;
		try {
			this.renderer = b(e, t);
		} catch {
			this.ok = !1, this.onFail?.();
			return;
		}
		e.on("sourcedata", this.onData), e.on("idle", this.onIdle), this.build();
	}
	onRemove() {
		this.map?.off("sourcedata", this.onData), this.map?.off("idle", this.onIdle), this.later &&= (window.clearTimeout(this.later), 0), this.mesh?.geometry.dispose(), this.material.dispose(), x(this.renderer), this.renderer = void 0;
	}
	later = 0;
	onData = (e) => {
		e.tile && e.sourceId === this.source && (this.dirty = !0, this.later ||= window.setTimeout(() => {
			this.later = 0, this.dirty && this.build();
		}, 200));
	};
	onIdle = () => {
		this.dirty && this.build();
	};
	build() {
		let i = this.map;
		if (!i || !i.getSource(this.source)) return;
		this.dirty = !1;
		let c = /* @__PURE__ */ new Map();
		for (let e of o(i, this.source, "growth")) {
			let t = e.properties, n = String(t.id ?? ""), r = Number(t.epoch);
			if (!n || !Number.isFinite(r)) continue;
			let i = c.get(n);
			i || c.set(n, i = {
				epoch: r,
				pts: []
			});
			for (let t of a(e.geometry)) for (let e of t[0] ?? []) i.pts.push([e[0], e[1]]);
		}
		let u = `${c.size}|${[...c.values()].reduce((e, t) => e + t.pts.length, 0)}`;
		if (u === this.known && this.mesh || (this.known = u, this.mesh &&= (this.scene.remove(this.mesh), this.mesh.geometry.dispose(), void 0), !c.size)) return;
		if (!this.toLocal) {
			let e = 0, t = 0, n = 0;
			for (let r of c.values()) e += r.pts[0][0], t += r.pts[0][1], n++;
			this.toLocal = v([e / n, t / n], this.origin);
		}
		let m = [], h = [], _ = [], y = [], b = [], x = [], S = new s(), C = e([...c].map(([e, t]) => {
			let n = 0, r = 0;
			for (let e of t.pts) {
				let t = this.toLocal(e[0], e[1]);
				n += t[0], r += t[1];
			}
			return {
				id: e,
				epoch: this.group(t.epoch),
				x: n / t.pts.length,
				y: r / t.pts.length
			};
		}));
		for (let [e, t] of c) {
			let r = this.plan(e, t.epoch, C.get(e));
			if (!r) continue;
			let a = n(t.pts.map(([e, t]) => this.toLocal(e, t)));
			if (!a) continue;
			let o = 0, s = 0;
			for (let e of t.pts) o += e[0], s += e[1];
			let c = i.queryTerrainElevation?.([o / t.pts.length, s / t.pts.length]) ?? 0;
			m.push(a[0][0], a[0][1], a[1][0], a[1][1]), h.push(a[2][0], a[2][1], a[3][0], a[3][1]), x.push({
				id: e,
				corners: a,
				start: r.start,
				floor: r.floor ?? -Infinity,
				group: this.group(t.epoch)
			}), _.push(Number.isFinite(r.start) ? r.start : -1e6, r.height, c ?? 0, r.until ?? -1e6), S.setStyle(r.color, l), y.push(S.r, S.g, S.b, t.epoch);
		}
		let T = _.length / 4;
		if (!T) return;
		let E = this.uniforms.uWater.value > .5 ? r(x) : null, D = (e) => Number.isFinite(e) ? e : -1e6, O = this.uniforms.uWater.value > .5 && this.rim > 0 ? t(x) : null, k = [];
		for (let e of x) k.push(...O?.get(e.id) ?? [
			0,
			0,
			0,
			0
		]);
		for (let e of x) {
			let t = E?.get(e.id) ?? [
				e.start,
				e.start,
				e.start,
				e.start
			];
			b.push(D(t[0]), D(t[1]), D(t[2]), D(t[3]));
		}
		let A = new p();
		A.setAttribute("position", new g(w(), 3)), A.setAttribute("aA", new f(new Float32Array(m), 4)), A.setAttribute("aB", new f(new Float32Array(h), 4)), A.setAttribute("aMeta", new f(new Float32Array(_), 4)), A.setAttribute("aEdge", new f(new Float32Array(k), 4)), A.setAttribute("aTimes", new f(new Float32Array(b), 4)), A.setAttribute("aColor", new f(new Float32Array(y), 4)), A.instanceCount = T, this.mesh = new d(A, this.material), this.mesh.frustumCulled = !1, this.scene.add(this.mesh), i.triggerRepaint();
	}
	render(e, t) {
		if (this.renderer && this.ok && !(t.defaultProjectionData.projectionTransition > .01) && (this.dirty && i() && this.build(), this.mesh)) try {
			y(this.renderer, this.scene, this.camera, t, this.origin);
		} catch {
			this.ok = !1, this.onFail?.();
		}
	}
};
export { T as HectareRiseLayer };
