import { _ as e, a as t, c as n, d as r, f as i, g as a, h as o, i as s, l as c, m as l, n as u, o as d, r as f, s as p, u as m } from "./section-block-daq-uq-G.js";
import { t as h } from "./motion-jNm3kfKg.js";
import { t as g } from "./anim-clock-CYCznRoQ.js";
import { D as _, Dn as v, Ht as y, Mt as b, On as x, Vt as S, b as C, ln as w, rt as T, x as E, y as D, zt as O } from "./three.module-DNVJTf8V.js";
import { r as k, t as A } from "./layer-camera-Bt6SLn8n.js";
import { i as j, n as M, r as N } from "./renderers-B4sAkyYO.js";
var P = (e, t) => [
	e[0] - t[0],
	e[1] - t[1],
	e[2] - t[2]
], F = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], I = (e) => Math.hypot(e[0], e[1], e[2]), L = (e) => {
	let t = I(e);
	return t > 0 ? [
		e[0] / t,
		e[1] / t,
		e[2] / t
	] : [
		0,
		0,
		0
	];
}, R = (e, t) => [
	e[1] * t[2] - e[2] * t[1],
	e[2] * t[0] - e[0] * t[2],
	e[0] * t[1] - e[1] * t[0]
], z = (e, t, n) => e.map((e, r) => e + (t[r] - e) * n);
function B(e, t = 1e-6) {
	let n = [];
	for (let r of e) (!n.length || I(P(r, n[n.length - 1])) > t) && n.push(r);
	return n;
}
function V(e, t, n = .2) {
	let r = B(e);
	if (r.length < 3 || t <= 0) return r;
	let i = [r[0]];
	for (let e = 1; e < r.length - 1; e++) {
		let a = r[e], o = P(a, r[e - 1]), s = P(r[e + 1], a), c = I(o), l = I(s), u = L(o), d = L(s), f = Math.min(1, Math.max(-1, F(u, d))), p = Math.acos(f), m = [
			d[0] - u[0] * f,
			d[1] - u[1] * f,
			d[2] - u[2] * f
		];
		if (p < 1e-4 || I(m) < 1e-9) {
			i.push(a);
			continue;
		}
		let h = Math.min(t * Math.tan(p / 2), c * .48, l * .48), g = h / Math.tan(p / 2), _ = z(a, r[e - 1], h / c), v = z(a, r[e + 1], h / l), y = L(m), b = [
			_[0] + y[0] * g,
			_[1] + y[1] * g,
			_[2] + y[2] * g
		], x = [
			-y[0],
			-y[1],
			-y[2]
		], S = Math.max(1, Math.ceil(p / n));
		for (let e = 0; e <= S; e++) {
			let t = e / S, n = t * p, r = z(_, v, t);
			r[0] = b[0] + x[0] * g * Math.cos(n) + u[0] * g * Math.sin(n), r[1] = b[1] + x[1] * g * Math.cos(n) + u[1] * g * Math.sin(n), r[2] = b[2] + x[2] * g * Math.cos(n) + u[2] * g * Math.sin(n), i.push(r);
		}
	}
	return i.push(r[r.length - 1]), B(i);
}
function H(e) {
	let t = [0];
	for (let n = 1; n < e.length; n++) t.push(t[n - 1] + I(P(e[n], e[n - 1])));
	return t;
}
function U(e, t) {
	let n = B(e), r = H(n), i = r[r.length - 1];
	if (n.length < 2 || i <= 0 || t <= 0) return {
		points: n,
		along: r
	};
	let a = Math.max(1, Math.ceil(i / t)), o = [], s = [], c = 0;
	for (let e = 0; e <= a; e++) {
		let t = i * e / a;
		for (; c < r.length - 2 && r[c + 1] < t;) c++;
		let l = r[c + 1] - r[c];
		o.push(z(n[c], n[c + 1], l > 0 ? Math.min(1, Math.max(0, (t - r[c]) / l)) : 0)), s.push(t);
	}
	return {
		points: o,
		along: s
	};
}
function W(e, t = [
	0,
	0,
	1
]) {
	let n = e.length, r = [], i = [], a = [];
	for (let t = 0; t < n; t++) r.push(L(P(e[Math.min(n - 1, t + 1)], e[Math.max(0, t - 1)])));
	let o = (e, t) => {
		let n = F(e, t);
		return [
			e[0] - t[0] * n,
			e[1] - t[1] * n,
			e[2] - t[2] * n
		];
	};
	for (let e = 0; e < n; e++) {
		let n = r[e], s = o(e === 0 ? t : i[e - 1], n);
		I(s) < 1e-6 && (s = o(Math.abs(n[0]) < .9 ? [
			1,
			0,
			0
		] : [
			0,
			1,
			0
		], n)), i.push(L(s)), a.push(L(R(n, i[e])));
	}
	return {
		tangents: r,
		normals: i,
		binormals: a
	};
}
function G(e, t, n, r, i = 10, a = 0) {
	let o = [], s = [], c = [], l = [], u = [], d = t[t.length - 1] || 1;
	for (let u = 0; u < e.length; u++) {
		let f = e[u], p = n.normals[u], m = n.binormals[u], h = r(u);
		for (let e = 0; e <= i; e++) {
			let n = e / i * Math.PI * 2, r = Math.cos(n), g = Math.sin(n), _ = p[0] * r + m[0] * g, v = p[1] * r + m[1] * g, y = p[2] * r + m[2] * g;
			o.push(f[0] + _ * h, f[1] + v * h, f[2] + y * h), s.push(_, v, y), c.push(t[u] / d), l.push(f[0] + _ * h, f[1] + v * h, f[2] + a);
		}
	}
	let f = i + 1;
	for (let t = 0; t < e.length - 1; t++) for (let e = 0; e < i; e++) {
		let n = t * f + e, r = n + f;
		u.push(n, r, n + 1, r, r + 1, n + 1);
	}
	return {
		positions: o,
		normals: s,
		indices: u,
		u: c,
		target: l,
		rings: e.length,
		ringSize: f
	};
}
function K(e, t, n) {
	let r = 0;
	for (let [i, a] of t) {
		let t = e < i ? i - e : e > a ? e - a : 0, o = n > 0 ? Math.min(1, t / n) : +(t > 0), s = 1 - o * o * (3 - 2 * o);
		s > r && (r = s);
	}
	return r;
}
var q = 10, J = 6, Y = "\n#include <common>\n#include <clipping_planes_pars_vertex>\nattribute float aU; attribute float aHidden; attribute float aShade; attribute vec3 aTarget;\nuniform float uMorph;\nvarying float vU; varying float vHidden; varying float vShade;\nvoid main() { vU = aU; vHidden = aHidden; vShade = aShade;\n  // the schematic in place: every ring moves to its own place on the flat ribbon (the same rings, so nothing tears)\n  vec4 mvPosition = modelViewMatrix * vec4(mix(position, aTarget, uMorph), 1.0); gl_Position = projectionMatrix * mvPosition;\n#include <clipping_planes_vertex>\n}", X = "\n#include <common>\n#include <clipping_planes_pars_fragment>\nuniform float uTime; uniform float uCount; uniform float uSeconds; uniform float uWidth; uniform vec3 uColor; uniform float uOpacity;\nuniform float uMorph; uniform float uLighten; uniform float uLen; uniform float uDash;\nvarying float vU; varying float vHidden; varying float vShade;\nvoid main() {\n#include <clipping_planes_fragment>\n  float phase = vU * uCount - (uTime / uSeconds) * uCount;\n  float f = fract(phase); float d = min(f, 1.0 - f) / uCount;\n  float k = exp(-(d * d) / (2.0 * uWidth * uWidth));\n  vec3 c = mix(uColor * 0.25, uColor, k);\n  // the open stretches lighter than the covered ones\n  c = mix(c, vec3(1.0), uLighten * (1.0 - vHidden) * (1.0 - 0.6 * k));\n  // a round tube reads by its top being lighter than its sides; the schematic is flat\n  c *= mix(0.72 + 0.28 * vShade, 1.0, uMorph);\n  // the schematic: the covered stretches dashed, the convention of the map's own line\n  float gap = step(0.5, fract(vU * uLen / uDash)) * step(0.5, vHidden);\n  gl_FragColor = vec4(c, uOpacity * (1.0 - 0.85 * uMorph * gap));\n}", Z = class {
	id = "three:section-block";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new v();
	camera = new E();
	origin = new O();
	look;
	signature = "";
	group = new T();
	materials = [];
	solids = [];
	tubeUniforms = {
		uTime: { value: 0 },
		uCount: { value: 5 },
		uSeconds: { value: 14 },
		uWidth: { value: .03 },
		uColor: { value: new _() },
		uOpacity: { value: 1 },
		uMorph: { value: 0 },
		uLighten: { value: 0 },
		uLen: { value: 1 },
		uDash: { value: 1 }
	};
	plane = new w();
	state = {
		morph: 0,
		solids: 1,
		opacity: 1,
		profile: 0
	};
	started = 0;
	still = h();
	ready = !1;
	tries = 0;
	route;
	constructor(e, t = null) {
		this.look = e, this.signature = JSON.stringify(e), this.route = t, this.scene.add(this.group);
	}
	setLook(e) {
		let t = JSON.stringify(e);
		t !== this.signature && (this.look = e, this.signature = t, this.started = g(), this.tries = 0, this.build());
	}
	setCanal(e) {
		e !== this.route && (this.route = e, this.tries = 0, this.build());
	}
	onAdd(e, t) {
		this.map = e, this.renderer = M(e, t), this.started = g(), this.build(), e.on("idle", this.rebuildOnce);
	}
	rebuildOnce = () => {
		!this.ready && this.tries < J && (this.tries++, this.build());
	};
	onRemove() {
		this.map?.off("idle", this.rebuildOnce), this.clear(), N(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	clear() {
		this.group.children.slice().forEach((e) => {
			this.group.remove(e), e.geometry?.dispose();
		}), this.materials.forEach((e) => e.dispose()), this.materials = [], this.solids = [];
	}
	build() {
		let d = this.map;
		if (!d) return;
		this.clear();
		let h = this.look, g = h.line[0], _ = e(g, [0, 0]), v = k(_, this.origin), w = (e) => v(e[0], e[1]), T = t(h);
		if (!T) return;
		let E = !d.getTerrain(), O = (e) => {
			if (E) return 0;
			let t = d.queryTerrainElevation(e);
			return typeof t == "number" && Number.isFinite(t) ? t : null;
		}, A = !0;
		if (h.block) {
			let e = c(h).map(O);
			A = e.some((e) => e !== null);
			let t = (e, t) => {
				let n = new C();
				n.setAttribute("position", new D(new Float32Array(e.positions), 3)), n.setIndex(e.indices), n.computeVertexNormals();
				let r = new y({
					color: t,
					side: 2,
					transparent: !0
				});
				this.materials.push(r), this.solids.push(r);
				let i = new S(n, r);
				i.frustumCulled = !1, this.group.add(i);
			};
			t(m(h, e, w), h.ground), t(p(h, e, w), h.face);
		}
		let j = o(h, this.route);
		if (j && (h.whole || s(h, j.points))) {
			let e = j.points.map(O), t = u(j.points), o = n(e);
			if (e.some((e) => e === null) && (A = !1), o) {
				let e = h.tubeRadius * h.exag, n = l(o, t, 60), s = j.points.map((e, i) => {
					let [o, s] = w(e);
					return [
						o,
						s,
						a(n[i], h.block ? r(h, e, 60) : 0, h),
						t[i]
					];
				}), c = t[t.length - 1], { points: u, along: d } = U(V(s, 3.5 * e), Math.max(4, c / 2400)), p = u.map((e) => K(e[3], j.hidden, 12)), m = G(u, d, W(u), (t) => e * (h.open.radius + (1 - h.open.radius) * p[t]), q, .5), _ = new C(), v = m.u.length, y = new Float32Array(v), E = new Float32Array(v);
				for (let e = 0; e < v; e++) y[e] = p[Math.floor(e / m.ringSize)], E[e] = m.normals[e * 3 + 2] * .5 + .5;
				_.setAttribute("position", new D(new Float32Array(m.positions), 3)), _.setAttribute("aTarget", new D(new Float32Array(m.target), 3)), _.setAttribute("aU", new D(new Float32Array(m.u), 1)), _.setAttribute("aHidden", new D(y, 1)), _.setAttribute("aShade", new D(E, 1)), _.setIndex(m.indices);
				let O = f(T), [k, A] = w(g);
				this.plane.normal.set(O.normal[0], O.normal[1], 0), this.plane.constant = -(this.plane.normal.x * k + this.plane.normal.y * A);
				let M = d[d.length - 1], N = i(M, h), P = this.tubeUniforms;
				P.uCount.value = N.count, P.uSeconds.value = N.seconds, P.uWidth.value = N.width, P.uLighten.value = h.open.lighten, P.uLen.value = M, P.uDash.value = Math.max(1, 1.5 * e), P.uColor.value.setStyle(h.pulses.color, b);
				let F = new x({
					vertexShader: Y,
					fragmentShader: X,
					uniforms: P,
					clipping: !h.whole,
					clippingPlanes: h.whole ? [] : [this.plane],
					transparent: !0,
					side: 2
				});
				this.materials.push(F);
				let I = new S(_, F);
				I.frustumCulled = !1, this.group.add(I);
			}
		} else (h.whole || !h.tube.length) && (A &&= !!this.route);
		this.ready = A, d.triggerRepaint();
	}
	render(e, t) {
		if (!this.renderer || !this.group.children.length || t.defaultProjectionData.projectionTransition > .01) return;
		let n = this.still ? 0 : g() - this.started, r = d(n, this.still, this.look, this.state);
		this.tubeUniforms.uTime.value = n, this.tubeUniforms.uOpacity.value = r.opacity, this.tubeUniforms.uMorph.value = r.morph;
		for (let e of this.solids) e.opacity = r.solids;
		this.group.visible = r.opacity > .01 || r.solids > .01;
		let i = this.renderer;
		j(i, { localClippingEnabled: !0 }, () => A(i, this.scene, this.camera, t, this.origin)), this.still || this.map?.triggerRepaint();
	}
};
export { Z as SectionBlockLayer };
