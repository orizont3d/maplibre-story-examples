import { $t as e, Gt as t, Jt as n, Kt as r, Ut as i, Wt as a, Xt as o, en as s, qt as c } from "./fx-C6A3OkC5.js";
import { a as l, o as u } from "./roads-CyBpTQ7C.js";
import { u as d } from "./street-surface-_iAoRsM2.js";
import { t as f } from "./motion-jNm3kfKg.js";
import { n as p, t as m } from "./anim-clock-CcNz7O9S.js";
import { m as h } from "./streets-8PL3bRzj.js";
import { n as g, t as _ } from "./tiles-CBZffu1U.js";
import { i as v, r as y, s as b, t as x } from "./car-yield-5uILSVth.js";
import { B as S, D as C, Dn as w, Ut as T, dt as E, f as D, hn as O, nr as k, x as A, zt as j } from "./three.module-DNVJTf8V.js";
import { r as M, t as N } from "./layer-camera-C9k3Ox_L.js";
import { n as P, r as F } from "./renderers-BXDaajMb.js";
import { i as I, n as L, t as R } from "./transit-models-C13d2Rk0.js";
var z = 120, B = 60, V = 500, H = /* @__PURE__ */ new Set([
	"primary",
	"secondary",
	"trunk"
]), U = [
	"#2f4a6b",
	"#d9d6cf",
	"#3d3f44",
	"#a8432f",
	"#5d7a4a",
	"#e0b23a",
	"#6f5a8a"
], W = "#f1efe9", G = "#e9ece9", K = class {
	id = "three:transit";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new w();
	camera = new A();
	origin = new j();
	mat = new T({ vertexColors: !0 });
	trams;
	buses;
	bikes;
	tramTracks = [];
	busRoads = [];
	cycleways = [];
	look;
	lastKey = "";
	mtx = new j();
	q = new O();
	pos = new k();
	one = new k(1, 1, 1);
	zAxis = new k(0, 0, 1);
	col = new C();
	constructor(e) {
		this.look = e;
		let t = new S("#ffffff", 1.3);
		t.position.set(-.4, -.5, 1), this.scene.add(t, new D("#ffffff", .95));
		let r = (e, t, r) => {
			let i = new E(e, this.mat, t);
			i.count = 0, i.frustumCulled = !1;
			for (let e = 0; e < t; e++) i.setColorAt(e, this.col.set(r ?? U[Math.floor(n(e, .37) * U.length)]));
			return i;
		};
		this.trams = r(I(), z, W), this.buses = r(R(), B, G), this.bikes = r(L(), V), this.scene.add(this.trams, this.buses, this.bikes);
	}
	setLook(e) {
		this.look = e, this.lastKey = "", this.rebuild();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = P(e, t), e.on("idle", this.rebuild), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.rebuild);
		for (let e of [
			this.trams,
			this.buses,
			this.bikes
		]) e.geometry.dispose();
		this.mat.dispose(), F(this.renderer), this.renderer = void 0;
	}
	rebuild = () => {
		let t = this.map;
		if (!t || t.getZoom() < this.look.minZoom) {
			this.tramTracks = [], this.busRoads = [], this.cycleways = [];
			return;
		}
		let r = t.getCenter(), i = t.getTerrain(), a = i ? Math.round(t.queryTerrainElevation(r) ?? 0) : 0, o = `${r.lng.toFixed(4)},${r.lat.toFixed(4)},${Math.floor(t.getZoom())},${i ? `${i.source}:${i.exaggeration}:${a}` : "flat"}`;
		if (o === this.lastKey) return;
		this.lastKey = o;
		let s = h(t);
		if (!s) return;
		let f = M(r, this.origin);
		this.toLocal = f;
		let p = /* @__PURE__ */ new Map(), m = [], v = (e, t) => {
			for (let n of g(t.geometry)) p.has(e) || p.set(e, []), p.get(e).push(n);
		};
		for (let e of _(t, s, "transportation")) {
			let t = e.properties ?? {};
			if (t.brunnel === "tunnel") continue;
			let n = String(t.class ?? ""), r = String(t.subclass ?? "");
			if (r === "tram") v("tram", e);
			else if (r === "cycleway" || n === "cycleway") v("bike", e);
			else if (H.has(n) && t.ramp !== 1) {
				let r = Number(t.oneway ?? 0);
				if (r === 1 || r === -1) for (let t of g(e.geometry)) {
					let e = t.slice();
					r === -1 && e.reverse(), m.push({
						cls: n,
						pts: e
					});
				}
				else v(`bus:${n}`, e);
			}
		}
		let y = (r) => c(p.get(r) ?? [], 1e-5).map((r) => {
			let i = d(r, 6 / 111320), a = n(Math.round(i[0][0] * 1e4), Math.round(i[0][1] * 1e4));
			return e(i.map(([e, t]) => f(e, t)), a, i.map((e) => t.queryTerrainElevation?.(e) ?? 0));
		});
		this.tramTracks = y("tram"), this.cycleways = y("bike"), this.busRoads = [];
		for (let e of H) {
			let t = l(u(e) / 2);
			for (let n of y(`bus:${e}`)) this.busRoads.push({
				t: n,
				side: t.first + (t.count - 1) * t.width,
				oneway: !1
			});
		}
		for (let r of m) {
			if (r.pts.length < 2) continue;
			let i = d(r.pts, 6 / 111320), a = l(u(r.cls) / 2), o = n(Math.round(i[0][0] * 1e4), Math.round(i[0][1] * 1e4));
			this.busRoads.push({
				t: e(i.map(([e, t]) => f(e, t)), o, i.map((e) => t.queryTerrainElevation?.(e) ?? 0)),
				side: a.first + (a.count - 1) * a.width,
				oneway: !0
			});
		}
		t.triggerRepaint();
	};
	put(e, t, n, r, i, a) {
		this.q.setFromAxisAngle(this.zAxis, a), this.mtx.compose(this.pos.set(n, r, i), this.q, this.one), e.setMatrixAt(t, this.mtx);
	}
	toLocal;
	place(e) {
		let n = this.look, c = v(), l = c && this.toLocal ? y(c, this.toLocal) : null, u = {
			len: 6,
			wid: 1.3
		}, d = 0, f = 0, p = 0;
		for (let r of this.tramTracks) for (let c of s(r.length, n.tramEvery, n.tramSpeed, e, r.seed, a)) {
			if (d + 3 > z) break;
			for (let e = 0; e < 3; e++) {
				let n = o(r, c + (e - 1) * (t + i));
				this.put(this.trams, d++, n.x, n.y, n.z, n.heading);
			}
		}
		for (let t of this.busRoads) for (let i of r(t.oneway)) for (let r of s(t.t.length, n.busEvery, n.busSpeed, e, t.t.seed + i * .31, 12)) {
			if (f >= B) break;
			let e = o(t.t, r, t.side, i);
			if (l) {
				let t = Math.cos(e.heading), r = Math.sin(e.heading);
				if (b(l, e.x, e.y, t, r, n.busSpeed).act !== "keep" || x(e.x, e.y, t, r, l.bx, l.by, l.hx, l.hy, void 0, u)) continue;
			}
			this.put(this.buses, f++, e.x, e.y, e.z, e.heading);
		}
		for (let t of this.cycleways) for (let r of [1, -1]) for (let i of s(t.length, n.bikeEvery, n.bikeSpeed, e, t.seed + r * .53, 2)) {
			if (p >= V) break;
			let e = o(t, i, .6, r);
			this.put(this.bikes, p++, e.x, e.y, e.z, e.heading);
		}
		for (let [e, t] of [
			[this.trams, d],
			[this.buses, f],
			[this.bikes, p]
		]) {
			e.count = t;
			let n = e.instanceMatrix;
			n.clearUpdateRanges(), n.addUpdateRange(0, t * 16), n.needsUpdate = !0;
		}
	}
	still = f();
	frozen() {
		return this.still && !p();
	}
	render(e, t) {
		!this.renderer || !this.map || this.map.getZoom() < this.look.minZoom || (this.tramTracks.length || this.busRoads.length || this.cycleways.length) && (t.defaultProjectionData.projectionTransition > .01 || (this.place(this.frozen() ? 0 : m()), N(this.renderer, this.scene, this.camera, t, this.origin), this.frozen() || this.map.triggerRepaint()));
	}
};
export { K as TransitLayer };
