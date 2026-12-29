import { t as e } from "./data-12-ixFeH.js";
import { Qt as t, Yt as n, Zt as r } from "./fx-BSrPkVf4.js";
import { o as i } from "./traffic-source-BYH-dT3I.js";
import { i as a, n as o, r as s, s as c } from "./cars-mPgKcIM4.js";
import { d as l, o as u } from "./follow-DNxfZVwQ.js";
import { c as d, s as f } from "./roads-CyBpTQ7C.js";
import { o as p } from "./street-surface-_iAoRsM2.js";
import { t as m } from "./motion-jNm3kfKg.js";
import { n as h, t as g } from "./anim-clock-CcNz7O9S.js";
import { m as _ } from "./streets-COKJua5V.js";
import { i as v } from "./quality-C5vAYk5r.js";
import { a as y } from "./node-click-CZ0BU4Zc.js";
import { a as b, o as x, r as S } from "./inside-park-CEfAaug6.js";
import { n as C, t as w } from "./tiles-CBZffu1U.js";
import { i as T, r as ee } from "./car-lanes-Bi9-HDQn.js";
import { a as E, i as D, n as O, r as k, s as A, t as j } from "./car-yield-5uILSVth.js";
import { B as te, D as M, Dn as ne, Gt as re, Ht as N, K as ie, On as ae, Ut as oe, Z as se, b as ce, dt as P, f as le, hn as F, nr as I, un as ue, v as L, x as de, y as fe, zt as R } from "./three.module-C7XI1S4k.js";
import { l as pe, o as me, r as he, u as ge } from "./park-ramp-CBweSM2h.js";
import { r as _e, t as ve } from "./layer-camera-Cjscubrl.js";
import { n as ye, r as be } from "./renderers-YLA2di-6.js";
import { n as z } from "./BufferGeometryUtils-B4jGnrma.js";
import { t as xe } from "./gpu-timer-Dr3LW5TU.js";
import { t as Se } from "./particles-gWUL3u4f.js";
import { r as Ce } from "./transit-models-R9Q8QZTI.js";
import { a as we, c as Te, l as B, o as Ee, r as De, s as Oe } from "./lane-store-BenLulK1.js";
import { a as ke, i as Ae, n as V, t as je } from "./street-sim-D2tRMSOY.js";
var H = {
	enabled: !1,
	gapMin: 2.5,
	headway: 1.2,
	brake: 2.5,
	accel: 1.4,
	brakeMax: 6
}, U = 1 / 30, W = 4.4, Me = (e, t = H) => t.gapMin + t.headway * Math.max(0, e);
function Ne(e, t, n, r, i = H, a = U) {
	if (!Number.isFinite(t)) return Math.min(r, e + i.accel * a);
	let o = Me(e, i), s = Math.max(0, e - n);
	if (t <= o) {
		let n = t > .3 ? s * s / (2 * Math.max(.3, t - i.gapMin * .5)) : i.brakeMax;
		return Math.max(0, e - Math.min(i.brakeMax, Math.max(i.brake, n)) * a);
	}
	let c = t - o;
	return Math.min(r, e + i.accel * a, n + c / Math.max(a, i.headway));
}
function Pe(e, t, n = H, r = U, i = {
	gap: Infinity,
	v: t
}) {
	e.sort((e, t) => e.s - t.s);
	let a = e.map((e) => e.v);
	for (let o = 0; o < e.length; o++) {
		let s = e[o], c = e[o + 1], l = c ? c.s - s.s - W : i.gap;
		a[o] = Ne(s.v, l, c ? c.v : i.v, t, n, r);
	}
	for (let t = 0; t < e.length; t++) e[t].v = a[t], e[t].s += a[t] * r;
	for (let t = e.length - 2; t >= 0; t--) e[t].s > e[t + 1].s - 4.4 && (e[t].s = e[t + 1].s - W, e[t].v = Math.min(e[t].v, e[t + 1].v));
	return e;
}
function Fe(e, t, n = U) {
	let r = Math.max(0, t - e), i = Math.floor(r / n + 1e-9);
	return {
		n: i,
		rest: r - i * n
	};
}
var G = (e, t) => {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
};
function K(e, t, n, r) {
	let i = e[t].next ?? [], a = -1, o = -1;
	for (let t of i) {
		let i = G(n * 1e3 + r * .618, e[t].seed);
		i > o && (o = i, a = t);
	}
	return a;
}
var Ie = class {
	lanes = [];
	cars = [];
	t = NaN;
	optKey = "";
	nextId = 0;
	o;
	constructor(e) {
		this.o = e;
	}
	get speed() {
		return this.o.speed * this.o.pace;
	}
	seedLane(e, r, i) {
		let a = this.lanes[e], o = this.o, c = Math.floor(a.length / o.slot);
		for (let l = 0; l < c; l++) {
			let c = G(a.seed * 97 + l, a.offset), u = s(l, o.slot, a.length, r + a.seed * 50, o.speed, o.pace, o.real ? n(a.seed, l, o.share) : o.share, c);
			if (u === null) continue;
			let d = o.real ? Math.min(a.length, Math.max(0, u + t(c, o.slot))) : u;
			(!i || i(a, d)) && this.cars.push({
				id: this.nextId++,
				lane: e,
				s: d,
				seed: c,
				hops: 0
			});
		}
	}
	setOpts(e) {
		let t = `${e.slot}|${e.pace}|${e.speed}|${e.share}|${e.real}`;
		this.o = e, t !== this.optKey && (this.optKey = t, this.t = NaN);
	}
	setGraph(e, t) {
		let n = this.lanes;
		if (this.lanes = e, Number.isNaN(this.t)) return;
		let r = /* @__PURE__ */ new Map();
		e.forEach((e, t) => {
			e.key && r.set(e.key, t);
		});
		let i = /* @__PURE__ */ new Set(), a = [];
		for (let t of this.cars) {
			let i = n[t.lane]?.key, o = i === void 0 ? void 0 : r.get(i);
			if (o === void 0) continue;
			let s = t.prev !== void 0 && t.prev >= 0 ? n[t.prev]?.key : void 0, c = s === void 0 ? void 0 : r.get(s);
			a.push({
				...t,
				lane: o,
				s: Math.min(t.s, e[o].length),
				prev: c ?? -1
			});
		}
		for (let e of n) e.key && i.add(e.key);
		this.cars = a, e.forEach((e, n) => {
			(!e.key || !i.has(e.key)) && this.seedLane(n, this.t, t ?? (() => !1));
		});
	}
	step(e) {
		if (Number.isNaN(this.t) || e < this.t || e - this.t > 600) return this.cars = [], this.nextId = 0, this.lanes.forEach((t, n) => this.seedLane(n, e)), this.t = e, this.cars;
		if (this.o.engine?.enabled) {
			let { n: t, rest: n } = Fe(this.t, e);
			if (this.t = e - n, t <= 0) return this.cars;
			let r = /* @__PURE__ */ new Map();
			for (let e of this.cars) {
				e.v === void 0 && (e.v = this.speed);
				let t = r.get(e.lane) ?? [];
				t.push(e), r.set(e.lane, t);
			}
			for (let e = 0; e < Math.min(t, 60); e++) for (let [e, t] of r) {
				let n = this.lanes[e].next ?? [], i = Infinity, a = this.speed;
				for (let o of n) for (let n of r.get(o) ?? []) {
					let r = this.lanes[e].length - (t[t.length - 1]?.s ?? 0) + n.s - 4.4;
					r < i && (i = r, a = n.v ?? this.speed);
				}
				Pe(t, this.speed, this.o.engine, U, {
					gap: i,
					v: a
				});
			}
			let i = [];
			for (let e of this.cars) {
				let t = !0;
				for (let n = 0; e.s > this.lanes[e.lane].length && n < 200; n++) {
					let n = K(this.lanes, e.lane, e.seed, e.hops);
					if (n < 0) {
						t = !1;
						break;
					}
					e.s -= this.lanes[e.lane].length, e.prev = e.lane, e.lane = n, e.hops++;
				}
				t && i.push(e);
			}
			return this.cars = i, i;
		}
		let t = (e - this.t) * this.speed;
		if (this.t = e, t <= 0) return this.cars;
		let n = [];
		for (let e of this.cars) {
			e.s += t;
			let r = !0;
			for (let t = 0; e.s > this.lanes[e.lane].length && t < 200; t++) {
				let t = K(this.lanes, e.lane, e.seed, e.hops);
				if (t < 0) {
					r = !1;
					break;
				}
				e.s -= this.lanes[e.lane].length, e.prev = e.lane, e.lane = t, e.hops++;
			}
			r && n.push(e);
		}
		return this.cars = n, n;
	}
};
function Le(e, t, n, r, i, a, o) {
	let s = i, c = e.speed, l = [];
	for (let i of t) {
		if (s >= a) break;
		let t = e.lanes[i.lane], u = Re(e.lanes, i);
		if (!o?.(u)) {
			if (n) {
				let e = A(n, u.x, u.y, u.hx, u.hy, c);
				if (e.act === "drop") continue;
				if (e.act === "queue") {
					l.push({
						l: t,
						s: i.s,
						seed: i.seed,
						at: e.s
					});
					continue;
				}
				if (j(u.x, u.y, u.hx, u.hy, n.bx, n.by, n.hx, n.hy)) continue;
			}
			r(u, i.seed), s++;
		}
	}
	if (n && l.length) {
		let e = O(l.map((e) => e.at), n.sb, E(c));
		l.forEach((t, i) => {
			if (s >= a) return;
			let o = T(t.l, t.s - e[i]);
			j(o.x, o.y, o.hx, o.hy, n.bx, n.by, n.hx, n.hy) || (r(o, t.seed), s++);
		});
	}
	return s - i;
}
var q = (e, t) => Math.min(6, e.length / 2, t.length / 2);
function J(e, t, n, r) {
	let i = T(e, e.length - n), a = T(e, e.length), o = T(t, 0), s = T(t, n), c = (a.x + o.x) / 2, l = (a.y + o.y) / 2, u = (a.z + o.z) / 2, d = 1 - r, f = d * d * i.x + 2 * d * r * c + r * r * s.x, p = d * d * i.y + 2 * d * r * l + r * r * s.y, m = d * d * i.z + 2 * d * r * u + r * r * s.z, h = 2 * d * (c - i.x) + 2 * r * (s.x - c), g = 2 * d * (l - i.y) + 2 * r * (s.y - l), _ = Math.hypot(h, g);
	return _ < 1e-6 ? (h = s.hx, g = s.hy) : (h /= _, g /= _), {
		x: f,
		y: p,
		z: m,
		hx: h,
		hy: g
	};
}
function Re(e, t) {
	let n = e[t.lane];
	if (t.prev !== void 0 && t.prev >= 0 && e[t.prev]) {
		let r = e[t.prev], i = q(r, n);
		if (i > .5 && t.s < i) return J(r, n, i, (i + t.s) / (2 * i));
	}
	let r = K(e, t.lane, t.seed, t.hops);
	if (r >= 0) {
		let i = e[r], a = q(n, i);
		if (a > .5 && t.s > n.length - a) return J(n, i, a, (t.s - (n.length - a)) / (2 * a));
	}
	return T(n, t.s);
}
var ze = 6.6, Be = .12;
function Ve(e, t) {
	let n = e.line.map(([e, n]) => t(e, n)), r = e.offset ?? 0, i = n.map((e, t) => {
		let i = n[Math.max(0, t - 1)], a = n[Math.min(n.length - 1, t + 1)], o = a[0] - i[0], s = a[1] - i[1], c = Math.hypot(o, s) || 1;
		return [e[0] + s / c * r, e[1] - o / c * r];
	}), a = [0];
	for (let e = 1; e < i.length; e++) a.push(a[e - 1] + Math.hypot(i[e][0] - i[e - 1][0], i[e][1] - i[e - 1][1]));
	return {
		pts: i,
		cum: a
	};
}
var He = (e, t) => {
	let n = Math.sin((e + 1) * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
};
function Ue(e, t, n, r, i = null) {
	let a = t.gap ?? ze, o = t.crawl ?? Be, s = e.cum[e.cum.length - 1] ?? 0;
	if (s <= 0 || a <= 0) return [];
	let c = t.moveAt?.length ? Ge(t.moveAt, i ?? 0) : Math.max(0, n) * o, l = c % a, u = Math.floor(c / a), d = [];
	for (let n = 0;; n++) {
		let i = n * a - l + 1.2;
		if (i > s - 2.2) break;
		if (i < .4) continue;
		let o = u + n, c = He(r, o);
		if (t.skip !== void 0 && o === t.skip) continue;
		let f = s - i + (c - .5) * .9, p = 1;
		for (; p < e.cum.length - 1 && e.cum[p] < f;) p++;
		let m = e.pts[p - 1], h = e.pts[p], g = e.cum[p] - e.cum[p - 1] || 1, _ = Math.min(1, Math.max(0, (f - e.cum[p - 1]) / g)), v = e.z ? e.z[p - 1] + (e.z[p] - e.z[p - 1]) * _ : 0;
		d.push({
			x: m[0] + (h[0] - m[0]) * _,
			y: m[1] + (h[1] - m[1]) * _,
			z: v,
			hx: (h[0] - m[0]) / g,
			hy: (h[1] - m[1]) / g,
			seed: c
		});
	}
	return d;
}
function We(e, t, n, r, i, a = 2.2) {
	for (let o of e) for (let e = 1; e < o.pts.length; e++) {
		let s = o.pts[e - 1], c = o.pts[e], l = c[0] - s[0], u = c[1] - s[1], d = l * l + u * u || 1, f = Math.max(0, Math.min(1, ((t - s[0]) * l + (n - s[1]) * u) / d)), p = s[0] + l * f - t, m = s[1] + u * f - n;
		if (p * p + m * m > a * a) continue;
		let h = Math.hypot(r, i) || 1;
		if ((r * l + i * u) / (h * Math.sqrt(d)) > .34) return !0;
	}
	return !1;
}
function Ge(e, t) {
	if (t <= e[0][0]) return e[0][1];
	for (let n = 1; n < e.length; n++) if (t <= e[n][0]) {
		let [r, i] = e[n - 1], [a, o] = e[n];
		return i + (o - i) * ((t - r) / Math.max(1e-9, a - r));
	}
	return e[e.length - 1][1];
}
var Y = 16, X = [
	"#2b2e33",
	"#16181b",
	"#1f2a40",
	"#4a1c1c",
	"#22332a",
	"#3a3d42",
	"#2a2a30"
], Ke = "#e2b52e", Z = "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }", qe = "\nuniform float uStrength;\nvarying vec2 vUv;\n// Signed distance to a rounded rectangle of half size b and corner radius r (metres).\nfloat sdRound(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }\nvoid main() {\n  vec2 p = (vUv - 0.5) * vec2(5.6, 2.8);          // the quad's metres\n  float d = sdRound(p, vec2(2.2, 0.9), 0.5);\n  float a = uStrength * (1.0 - smoothstep(-0.35, 0.45, d));\n  if (a < 0.004) discard;\n  gl_FragColor = vec4(0.0, 0.0, 0.0, a);\n}";
function Je(e) {
	if (e) return Ce();
	let t = new L(4.4, 1.8, .8).translate(0, 0, .55), n = new L(2.3, 1.6, .6).translate(-.2, 0, 1.25);
	return z([t, n]);
}
var Ye = () => ({
	flat: new oe({ vertexColors: !1 }),
	paint: new re({
		vertexColors: !0,
		shininess: 70,
		specular: new M("#5a5a5a")
	})
}), Xe = (e, t, n) => c($(e, 9.7), n) ? o : t ? r($(e, 3.1)) : a($(e, 3.1)), Ze = new F(), Qe = new ie(), $e = new F(), Q = new R(), et = new I(0, 1, 0), tt = [
	[1.35, .97],
	[1.35, -.97],
	[-1.4, .97],
	[-1.4, -.97]
], $ = (e, t) => {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
};
function nt() {
	let e = [], t = (t, n, r) => {
		let i = new L(.08, .32, .14).translate(t, n, .72), a = new M(r), o = i.attributes.position.count, s = new Float32Array(o * 3);
		for (let e = 0; e < o; e++) s[e * 3] = a.r, s[e * 3 + 1] = a.g, s[e * 3 + 2] = a.b;
		i.setAttribute("color", new fe(s, 3)), e.push(i.toNonIndexed());
	};
	for (let e of [.62, -.62]) t(2.22, e, "#fff6dd"), t(-2.24, e, "#ff2a1a");
	let n = [], r = [];
	for (let t of e) n.push(...t.attributes.position.array), r.push(...t.attributes.color.array);
	let i = new ce();
	return i.setAttribute("position", new se(n, 3)), i.setAttribute("color", new se(r, 3)), i;
}
var rt = class {
	id = "three:cars";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new ne();
	camera = new de();
	origin = new R();
	cars;
	hubs;
	shadows;
	shadowMat = new ae({
		vertexShader: Z,
		fragmentShader: qe,
		uniforms: { uStrength: { value: .45 } },
		transparent: !0,
		depthWrite: !1,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -2
	});
	mat;
	carPaint;
	lanes = [];
	exhaust;
	emitters = /* @__PURE__ */ new Float32Array(900);
	flow = new Ie({
		slot: 18,
		pace: 1,
		speed: 9,
		share: 0,
		real: !1
	});
	look;
	hour = 12;
	lastKey = "";
	mtx = new R();
	q = new F();
	pos = new I();
	one = new I(1, 1, 1);
	zAxis = new I(0, 0, 1);
	col = new M();
	seeds = /* @__PURE__ */ new Float64Array();
	toLocal;
	hidden = null;
	constructor(e) {
		this.look = e;
		let t = Ye();
		this.mat = t.flat, this.carPaint = t.paint;
		let n = new te("#ffffff", 1.3);
		n.position.set(-.4, -.5, 1), this.scene.add(n, new le("#ffffff", .95));
	}
	setLook(t) {
		this.look = t, this.lastKey = "";
		let n = t.sim;
		n && n !== this.simUrl ? (this.simUrl = n, this.sim = null, je(e(n)).then((e) => {
			this.simUrl === n && (this.sim = e, V(e), this.map?.triggerRepaint());
		})) : n || (this.simUrl = "", this.sim = null, V(null)), t.lanes && t.lanes !== this.lanesUrl ? (this.lanesUrl = t.lanes, De(e(t.lanes)).then((e) => {
			this.lanesFile = e, this.lastKey = "", this.rebuild();
		})) : t.lanes || (this.lanesUrl = "", this.lanesFile = null), this.rebuild();
	}
	lanesUrl = "";
	lanesFile = null;
	simUrl = "";
	sim = null;
	setHour(e) {
		this.hour = e;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = ye(e, t), e.on("idle", this.rebuild), e.on("moveend", this.rebuild), e.on("sourcedata", this.rebuildSoon), this.offPark = S(() => {
			this.lastKey = "", this.rebuild();
		}), this.rebuild();
	}
	offPark;
	onRemove() {
		V(null), this.offPark?.(), this.offPark = void 0, this.map?.off("idle", this.rebuild), this.map?.off("moveend", this.rebuild), this.map?.off("sourcedata", this.rebuildSoon), this.cars?.geometry.dispose(), this.shadows?.geometry.dispose(), this.hubs?.geometry.dispose(), this.mat.dispose(), this.carPaint.dispose(), this.shadowMat.dispose(), be(this.renderer), this.renderer = void 0;
	}
	soonAt = 0;
	rebuildSoon = () => {
		this.soonAt++ % 30 == 0 && this.rebuild();
	};
	rebuild = () => {
		let e = this.map;
		if (!e || e.getZoom() < Y) {
			this.lanes = [];
			return;
		}
		let t = e.getCenter(), n = e.getTerrain(), r = n ? Math.round(e.queryTerrainElevation(t) ?? 0) : 0, i = _(e);
		if (!i) return;
		let a = e.getBounds(), o = (a.getEast() - a.getWest()) / 2, s = (a.getNorth() - a.getSouth()) / 2, c = a.getWest() - o, l = a.getEast() + o, u = a.getSouth() - s, d = a.getNorth() + s, f = ([e, t]) => e >= c && e <= l && t >= u && t <= d, m = [], h = /* @__PURE__ */ new Set(), g = 0;
		for (let t of w(e, i, "transportation")) {
			let e = t.properties ?? {};
			for (let n of C(t.geometry)) {
				if (!n.some(f)) continue;
				let t = `${n[0][0].toFixed(6)},${n[0][1].toFixed(6)},${n.length}`;
				if (h.has(t)) continue;
				h.add(t), g = (g + n[0][0] * 7919 + n[0][1] * 104729 + n.length) % 1e9;
				let r = String(e.class ?? ""), i = n, a = Te(i), o = a ? void 0 : Oe(r, i);
				m.push({
					cls: r,
					oneway: a ? 1 : Number(e.oneway ?? 0),
					brunnel: e.brunnel,
					service: e.service,
					coords: a ? Ee(i, a.at) : i,
					...a ? { width: 2 * a.hw } : o ? {
						width: o.width,
						lanes: o.lanes
					} : {}
				});
			}
		}
		let v = he(), y = `${v?.key ?? ""}${m.length}:${g.toFixed(3)},${n ? `${n.source}:${n.exaggeration}:${r}` : "flat"},${+!!e.getLayer("three:street-surface")},park${x()},prof${B()},lanes${+!!this.lanesFile}`;
		if (y === this.lastKey && this.cars) return;
		this.lastKey = y;
		let S = _e(t, this.origin);
		this.toLocal = S, this.parkedLanes = (this.look.parked ?? []).map((t) => {
			let r = Ve(t, S);
			return r.z = t.line.map((t) => (n ? e.queryTerrainElevation(t) ?? 0 : 0) + (e.getLayer("three:street-surface") ? p : 0)), r;
		}), this.queueLanes = (this.look.queues ?? []).map((t) => {
			let r = Ve(t, S);
			return r.z = t.line.map((t) => (n ? e.queryTerrainElevation(t) ?? 0 : 0) + (e.getLayer("three:street-surface") ? p : 0)), r;
		});
		let T = e.getLayer("three:street-surface") ? p : 0, E = (t, r) => n ? e.queryTerrainElevation([t, r]) ?? 0 : 0, D = this.lanesFile ? we(this.lanesFile, S, E, T) : ee(v ? ge(m, v) : m, S, E, T, 6e3, b(), this.look.uTurn !== !1);
		v && pe(D, v), this.hidden = v ? me(v, S) : null, this.lanes = D;
		let O = e.getCanvas(), k = O.clientWidth, A = O.clientHeight;
		this.flow.setGraph(D, (t, n) => {
			let r = t.ll;
			if (!r) return !0;
			let i = t.dir === 1 ? n : t.length - n, a = 1;
			for (; a < t.at.length - 1 && t.at[a] < i;) a++;
			let o = e.project(r[Math.min(a, r.length - 1)]);
			return o.x < -40 || o.y < -40 || o.x > k + 40 || o.y > A + 40;
		}), this.cars && (this.scene.remove(this.cars), this.cars.geometry.dispose()), this.shadows && (this.scene.remove(this.shadows), this.shadows.geometry.dispose()), this.lamps &&= (this.scene.remove(this.lamps), this.lamps.geometry.dispose(), void 0), this.cars = new P(Je(!!this.look.realistic), this.look.realistic ? this.carPaint : this.mat, this.look.max), this.cars.count = 0, this.cars.frustumCulled = !1, this.cars.setColorAt(0, this.col), this.seeds = new Float64Array(this.look.max).fill(NaN), this.shadows = new P(new ue(5.6, 2.8).translate(0, 0, .03), this.shadowMat, this.look.max), this.shadows.instanceMatrix = this.cars.instanceMatrix, this.shadows.count = 0, this.shadows.frustumCulled = !1, this.shadows.renderOrder = -1, this.scene.add(this.shadows, this.cars), this.look.lights && (this.lamps = new P(nt(), new N({
			vertexColors: !0,
			toneMapped: !1
		}), this.look.max), this.lamps.instanceMatrix = this.cars.instanceMatrix, this.lamps.count = 0, this.lamps.frustumCulled = !1, this.scene.add(this.lamps)), e.triggerRepaint();
	};
	lamps;
	queueLanes = [];
	parkedLanes = [];
	profilesSeen = -1;
	makeHubs() {
		if (!this.scene) return;
		let e = (e) => new L(.42, .03, .06).rotateY(e);
		this.hubs = new P(z([e(0), e(Math.PI / 2)]), new N({ color: "#aeb3bb" }), this.look.max * 4), this.hubs.frustumCulled = !1, this.hubs.count = 0, this.scene.add(this.hubs);
	}
	place(e) {
		if (!this.cars) return;
		let t = d(this.hour) * (this.look.share ?? 1), n = f(t), r = !!this.look.realistic, { mtx: i, q: a, pos: o, one: s, zAxis: c, col: m, seeds: h } = this, g = 0, _ = Infinity, b = -1, x = u(), S = x && this.toLocal ? this.toLocal(x.lng, x.lat) : null;
		if (x && S) {
			let e = this.map?.queryTerrainElevation?.([x.lng, x.lat]) ?? 0;
			a.setFromAxisAngle(c, Math.PI / 2 - x.bearing * Math.PI / 180), i.compose(o.set(S[0], S[1], e), a, s), this.cars.setMatrixAt(0, i), h[0] !== -1 && (h[0] = -1, this.cars.setColorAt(0, m.set(Ke)), _ = 0, b = 0), g = 1;
		}
		let C = this.cars, w = (e, t, n) => {
			a.setFromAxisAngle(c, Math.atan2(e.hy, e.hx)), (e.pitch || e.roll) && (Ze.setFromEuler(Qe.set(e.roll ?? 0, e.pitch ?? 0, 0, "ZYX")), a.multiply(Ze)), i.compose(o.set(e.x, e.y, e.z), a, s), C.setMatrixAt(g, i), h[g] !== t && (h[g] = t, C.setColorAt(g, m.set(n ?? Xe(t, r, this.look.taxiShare))), _ = Math.min(_, g), b = g), g++;
		};
		for (let [e, t] of (this.look.escorts ?? []).entries()) {
			if (!this.toLocal || t.line.length < 2 || g >= this.look.max || t.from !== void 0 && (y() ?? 0) < t.from) continue;
			let n = l(t.line, t.times, y() ?? 0), [r, i] = this.toLocal(n.lng, n.lat), a = n.bearing * Math.PI / 180;
			w({
				x: r,
				y: i,
				z: (this.map?.queryTerrainElevation?.([n.lng, n.lat]) ?? 0) + (this.map?.getLayer("three:street-surface") ? p : 0),
				hx: Math.sin(a),
				hy: Math.cos(a)
			}, 40 + e, t.palette === "dark" ? X[e % X.length] : void 0);
		}
		let T = this.look;
		if (T.sim) {
			if (this.sim && this.toLocal) {
				let e = ke(this.sim, (y() ?? 0) + (T.simShift ?? 0), T.simTau), t = this.map?.getLayer("three:street-surface") ? p : 0;
				this.hubs || this.makeHubs();
				let n = 0;
				for (let r of Ae(this.sim, e)) {
					if (r.kind !== "car" || g >= this.look.max) continue;
					let [e, a] = this.toLocal(r.lng, r.lat), c = r.bearing * Math.PI / 180;
					if (w({
						x: e,
						y: a,
						z: (this.map?.queryTerrainElevation?.([r.lng, r.lat]) ?? 0) + t,
						hx: Math.sin(c),
						hy: Math.cos(c),
						pitch: r.pitch,
						roll: r.roll
					}, 60 + r.id + r.colour * .999, X[Math.floor(r.colour * X.length) % X.length]), this.hubs) for (let [e, t] of tt) Q.compose(o.set(e, t, .32), $e.setFromAxisAngle(et, r.wheel), s), this.hubs.setMatrixAt(n++, Q.premultiply(i));
				}
				this.hubs && (this.hubs.count = n, this.hubs.instanceMatrix.needsUpdate = !0);
			}
		} else {
			this.hubs && (this.hubs.count = 0);
			let i = this.look.queues ?? [];
			for (let t = 0; t < i.length && t < this.queueLanes.length; t++) for (let n of Ue(this.queueLanes[t], i[t], e, t, y())) {
				if (g >= this.look.max) break;
				S && Math.hypot(n.x - S[0], n.y - S[1]) < 2.6 || w(n, 2 + t + n.seed * .999, i[t].palette === "dark" ? X[Math.floor(n.seed * X.length) % X.length] : void 0);
			}
			let a = D(), o = a && this.toLocal ? k(a, this.toLocal) : null;
			this.flow.setOpts({
				slot: n.slot,
				pace: n.pace,
				speed: this.look.speed,
				share: t,
				real: r,
				engine: this.look.engine ? H : void 0
			}), Le(this.flow, this.flow.step(e), o, w, g, this.look.max, S || this.hidden || this.queueLanes.length || this.parkedLanes.length ? (e) => !!S && Math.hypot(e.x - S[0], e.y - S[1]) < 7 || !!this.hidden?.(e.x, e.y) || this.queueLanes.length + this.parkedLanes.length > 0 && We([...this.queueLanes, ...this.parkedLanes], e.x, e.y, e.hx, e.hy) : void 0);
		}
		let ee = g, E = this.look.parked ?? [];
		for (let e = 0; e < E.length && e < this.parkedLanes.length; e++) for (let t of Ue(this.parkedLanes[e], {
			...E[e],
			crawl: 0
		}, 0, 10 + e)) {
			if (g >= this.look.max) break;
			S && Math.hypot(t.x - S[0], t.y - S[1]) < 2.6 || w(t, 20 + e + t.seed * .999, E[e].palette === "dark" ? X[Math.floor(t.seed * X.length) % X.length] : void 0);
		}
		if (this.cars.count = g, this.shadows && (this.shadows.count = g), this.lamps && (this.lamps.count = ee), this.look.exhaust) {
			if (!this.exhaust) import("./particles-_rtjhhOE.js").then(({ ParticleSystem: e }) => {
				!this.exhaust && this.scene && (this.exhaust = new e(Se.exhaust), this.scene.add(this.exhaust.points));
			});
			else {
				let e = this.emitters, t = Math.min(g, 300);
				for (let n = 0; n < t; n++) {
					this.cars.getMatrixAt(n, i), o.setFromMatrixPosition(i);
					let t = i.elements[0], r = i.elements[1];
					e[n * 3] = o.x - t * 2.3, e[n * 3 + 1] = o.y - r * 2.3, e[n * 3 + 2] = o.z + .35;
				}
				this.exhaust.setLevel(v(this.map)), this.exhaust.setEmitters(e, t);
			}
		} else this.exhaust &&= (this.scene.remove(this.exhaust.points), this.exhaust.dispose(), void 0);
		let O = this.cars.instanceMatrix;
		O.clearUpdateRanges(), O.addUpdateRange(0, g * 16), O.needsUpdate = !0;
		let A = this.cars.instanceColor;
		A && b >= 0 && (A.clearUpdateRanges(), A.addUpdateRange(_ * 3, (b - _ + 1) * 3), A.needsUpdate = !0);
	}
	still = m();
	frozen() {
		return this.still && !h();
	}
	render(e, t) {
		this.map && !this.lanes.length && this.map.getZoom() >= Y && this.rebuildSoon(), this.map && this.profilesSeen !== B() && this.map.getZoom() >= Y && (this.profilesSeen = B(), this.lastKey = "", this.rebuild()), !(!this.renderer || !this.cars || !this.map || this.map.getZoom() < Y || !this.lanes.length) && (t.defaultProjectionData.projectionTransition > .01 || (!i(this.map) || this.look.withScenario) && (this.place(this.frozen() ? 0 : g()), this.exhaust?.tick(), xe(this.renderer.getContext(), this.id, () => ve(this.renderer, this.scene, this.camera, t, this.origin)), this.frozen() || this.map.triggerRepaint()));
	}
};
export { rt as CarsLayer, qe as SHADOW_FRAG, Z as SHADOW_VERT, Xe as carColourOf, Je as carGeometry, Ye as carMaterials };
