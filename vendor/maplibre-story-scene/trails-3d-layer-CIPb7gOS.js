import { Dn as e, Ht as t, T as n, Tn as r, Vt as i, rt as a, tr as o, x as s, zt as c } from "./three.module-DNVJTf8V.js";
import { r as l, t as u } from "./layer-camera-Bt6SLn8n.js";
import { n as d, r as f, t as p } from "./renderers-B4sAkyYO.js";
import { n as m, r as h, t as g } from "./LineSegments2-D_50hIny.js";
var _ = class extends h {
	constructor() {
		super(), this.isLineGeometry = !0, this.type = "LineGeometry";
	}
	setPositions(e) {
		let t = e.length - 3, n = new Float32Array(2 * t);
		for (let r = 0; r < t; r += 3) n[2 * r] = e[r], n[2 * r + 1] = e[r + 1], n[2 * r + 2] = e[r + 2], n[2 * r + 3] = e[r + 3], n[2 * r + 4] = e[r + 4], n[2 * r + 5] = e[r + 5];
		return super.setPositions(n), this;
	}
	setColors(e) {
		let t = e.length - 3, n = new Float32Array(2 * t);
		for (let r = 0; r < t; r += 3) n[2 * r] = e[r], n[2 * r + 1] = e[r + 1], n[2 * r + 2] = e[r + 2], n[2 * r + 3] = e[r + 3], n[2 * r + 4] = e[r + 4], n[2 * r + 5] = e[r + 5];
		return super.setColors(n), this;
	}
	setFromPoints(e) {
		let t = e.length - 1, n = new Float32Array(6 * t);
		for (let r = 0; r < t; r++) n[6 * r] = e[r].x, n[6 * r + 1] = e[r].y, n[6 * r + 2] = e[r].z || 0, n[6 * r + 3] = e[r + 1].x, n[6 * r + 4] = e[r + 1].y, n[6 * r + 5] = e[r + 1].z || 0;
		return super.setPositions(n), this;
	}
	fromLine(e) {
		let t = e.geometry;
		return this.setPositions(t.attributes.position.array), this;
	}
}, v = class extends g {
	constructor(e = new _(), t = new m({ color: Math.random() * 16777215 })) {
		super(e, t), this.isLine2 = !0, this.type = "Line2";
	}
}, y = "#00b8d9", b = 4, x = "#6b7682", S = {
	"#d94b3c": "#e5322d",
	"#3d7fd9": "#2f7fe0",
	"#e3b52b": "#f2b705"
};
function C(e) {
	if (e.length < 3) return e;
	let t = 111320 * Math.cos(e[0][1] * Math.PI / 180), n = 110540, r = new Uint8Array(e.length);
	r[0] = r[e.length - 1] = 1;
	let i = [[0, e.length - 1]];
	for (; i.length;) {
		let [a, o] = i.pop(), s = -1, c = -1, l = e[a][0] * t, u = e[a][1] * n, d = e[o][0] * t, f = e[o][1] * n, p = d - l, m = f - u, h = Math.hypot(p, m) || 1;
		for (let r = a + 1; r < o; r++) {
			let i = Math.abs((e[r][0] * t - l) * m - (e[r][1] * n - u) * p) / h;
			i > s && (s = i, c = r);
		}
		s > 4 && (r[c] = 1, i.push([a, c], [c, o]));
	}
	let a = e.filter((e, t) => r[t]);
	for (let e = 0; e < 2; e++) {
		let e = [a[0]];
		for (let t = 0; t < a.length - 1; t++) {
			let [n, r] = a[t], [i, o] = a[t + 1];
			e.push([.75 * n + .25 * i, .75 * r + .25 * o], [.25 * n + .75 * i, .25 * r + .75 * o]);
		}
		e.push(a[a.length - 1]), a = e;
	}
	return a;
}
var w = class {
	id = "three:trails-3d";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new e();
	camera = new s();
	origin = new c();
	toLocal;
	trails = [];
	zone = "";
	highlight = [];
	setHighlight(e) {
		e.join() !== this.highlight.join() && (this.highlight = e, this.rebuild());
	}
	mats = [];
	dashed = [];
	walk = new a();
	walkMats = [];
	walkLine = null;
	walkAlt = [];
	disposeWalk() {
		this.walk.traverse((e) => {
			e.geometry?.dispose?.();
		}), this.walk.clear();
	}
	setProgress(e) {
		let a = this.map, s = this.toLocal;
		if (!a || !s) return;
		if (!e?.reveal) {
			if (!this.walk.children.length && !this.walkMats.length) return;
			for (let e of this.walkMats) e.dispose();
			this.walkMats = [], this.disposeWalk(), a.triggerRepaint();
			return;
		}
		for (let e of this.walkMats) e.dispose();
		if (this.walkMats = [], this.disposeWalk(), !e) {
			a.triggerRepaint();
			return;
		}
		e.line !== this.walkLine && (this.walkLine = e.line, this.walkAlt = e.line.map(([e, t]) => (a.queryTerrainElevation([e, t]) ?? 0) + b + 1));
		let c = e.line, l = [0];
		for (let e = 1; e < c.length; e++) {
			let t = 111320 * Math.cos(c[e][1] * Math.PI / 180);
			l.push(l[e - 1] + Math.hypot((c[e][0] - c[e - 1][0]) * t, (c[e][1] - c[e - 1][1]) * 110540));
		}
		let u = [];
		for (let t = 0; t < c.length && l[t] <= e.metres; t++) {
			let [e, n] = s(c[t][0], c[t][1]);
			u.push(e, n, this.walkAlt[t]);
		}
		let d = l.findIndex((t) => t > e.metres);
		if (d > 0) {
			let t = (e.metres - l[d - 1]) / (l[d] - l[d - 1] || 1), [n, r] = s(c[d - 1][0] + t * (c[d][0] - c[d - 1][0]), c[d - 1][1] + t * (c[d][1] - c[d - 1][1]));
			u.push(n, r, this.walkAlt[d - 1] + t * (this.walkAlt[d] - this.walkAlt[d - 1]));
		}
		let f = new o(a.getCanvas().width, a.getCanvas().height), p = (e) => {
			let t = new m({
				worldUnits: !1,
				...e
			});
			return t.resolution.copy(f), this.walkMats.push(t), t;
		};
		if (u.length >= 6) {
			let e = new _();
			e.setPositions(u);
			let t = new v(e, p({
				color: "#fbf6ea",
				linewidth: 6,
				depthTest: !1,
				depthWrite: !1
			}));
			t.renderOrder = 5;
			let n = new v(e, p({
				color: y,
				linewidth: 3.5,
				depthTest: !1,
				depthWrite: !1
			}));
			n.renderOrder = 6;
			for (let e of [t, n]) e.frustumCulled = !1, this.walk.add(e);
		}
		let h = u.length >= 3 ? u.slice(-3) : null;
		if (h) {
			let e = new i(new n(9, 24), new t({
				color: "#ffffff",
				depthTest: !1,
				depthWrite: !1
			}));
			e.position.set(h[0], h[1], h[2] + 1), e.renderOrder = 8, e.frustumCulled = !1, this.walk.add(e);
			let a = new i(new r(9, 12, 32), new t({
				color: "#4a3f35",
				side: 2,
				depthTest: !1,
				depthWrite: !1
			}));
			a.position.set(h[0], h[1], h[2] + 1.2), a.renderOrder = 8, a.frustumCulled = !1, this.walk.add(a);
		}
		a.triggerRepaint();
	}
	setTrails(e, t) {
		this.trails = e, this.toLocal = l(t, this.origin), this.rebuild();
	}
	setZone(e) {
		e !== this.zone && (this.zone = e, this.rebuild());
	}
	onAdd(e, t) {
		this.map = e, this.renderer = d(e, t), this.rebuild();
	}
	onRemove() {
		p(this.scene);
		for (let e of this.mats) e.dispose();
		for (let e of this.walkMats) e.dispose();
		f(this.renderer), this.renderer = void 0;
	}
	rebuild() {
		let e = this.map, t = this.toLocal;
		if (!e || !t) return;
		p(this.scene);
		for (let e of this.mats) e.dispose();
		this.mats = [], this.dashed = [], this.scene.clear(), this.scene.add(this.walk);
		let n = new o(e.getCanvas().width, e.getCanvas().height), r = (e) => {
			let t = new m({
				worldUnits: !1,
				...e
			});
			return t.resolution.copy(n), this.mats.push(t), t;
		};
		for (let n of this.trails) {
			let i = !!n.id && this.highlight.includes(n.id);
			if (!this.zone && !i && !n.main) continue;
			let a = i || !this.zone || n.zones.includes(this.zone), o = i ? y : S[n.color] ?? n.color ?? x, s = n.shape === "band" ? 2.6 : n.shape === "cross" ? 2.2 : 2, c = i ? 4.5 : this.zone ? a ? s : 1.4 : 1.5, l = c + (i ? 3 : this.zone ? 2 : 1.6), u = n.shape === "triangle" || n.shape === "dot";
			for (let i of n.coords) {
				if (i.length < 2) continue;
				let n = C(i), s = [], d = !1;
				for (let [r, i] of n) {
					let n = e.queryTerrainElevation([r, i]);
					if (n == null) {
						d = !0;
						break;
					}
					let [a, o] = t(r, i);
					s.push(a, o, n + b);
				}
				if (d) continue;
				let f = new _();
				f.setPositions(s);
				let p = new v(f, r({
					color: "#fbf6ea",
					linewidth: l,
					transparent: !a,
					opacity: a ? 1 : .35,
					depthTest: !1,
					depthWrite: !1
				}));
				if (p.renderOrder = 2, o === "#f2b705") {
					let e = new v(f, r({
						color: "#4a3f35",
						linewidth: c + 1.2,
						transparent: !a,
						opacity: a ? 1 : .35,
						depthTest: !1,
						depthWrite: !1
					}));
					e.renderOrder = 2.5, e.frustumCulled = !1, this.scene.add(e);
				}
				let m = new v(f, r({
					color: o,
					linewidth: c,
					transparent: !a,
					opacity: a ? 1 : .35,
					depthTest: !1,
					depthWrite: !1,
					dashed: u,
					dashSize: 1,
					gapSize: .5
				}));
				u && (m.computeLineDistances(), this.dashed.push({
					m: m.material,
					px: c
				})), m.renderOrder = 3;
				for (let e of [p, m]) e.frustumCulled = !1, this.scene.add(e);
			}
		}
		e.triggerRepaint();
	}
	render(e, t) {
		if (!this.renderer || !this.trails.length || (this.map?.getZoom() ?? 0) < 10.8 && !this.walk.children.length || t.defaultProjectionData.projectionTransition > .01) return;
		let n = this.map.getCanvas();
		for (let e of this.mats) e.resolution.set(n.width, n.height);
		for (let e of this.walkMats) e.resolution.set(n.width, n.height);
		if (this.dashed.length) {
			let e = this.map.getCenter(), t = 40075016.7 * Math.cos(e.lat * Math.PI / 180) / (512 * 2 ** this.map.getZoom()) * (n.width / this.map.getCanvas().clientWidth || 1) / (window.devicePixelRatio || 1);
			for (let e of this.dashed) e.m.dashSize = 4 * e.px * t, e.m.gapSize = 2 * e.px * t;
		}
		u(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { y as TALKED_ABOUT, w as Trails3DLayer };
