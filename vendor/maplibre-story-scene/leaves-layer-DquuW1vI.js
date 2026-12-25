import { n as e } from "./gloss-spheres-BRpDXp1l.js";
import { t } from "./motion-jNm3kfKg.js";
import { n, t as r } from "./anim-clock-CYCznRoQ.js";
import { n as i, t as a } from "./tree-season-Cogjoymi.js";
import { Dn as o, En as s, Ht as c, K as l, S as u, dt as d, hn as f, nr as p, un as m, x as h, zt as g } from "./three.module-DNVJTf8V.js";
import { r as _, t as v } from "./layer-camera-Bt6SLn8n.js";
import { n as y, r as b } from "./renderers-B4sAkyYO.js";
var x = {
	height: 6.5,
	speed: .55,
	sway: .7,
	rest: 14
}, S = [
	"#d08a2e",
	"#b5541f",
	"#e0b23a",
	"#8c5a2a"
], C = "#3e3630", w = {
	Prunus: "#f7d9e3",
	Syringa: "#c9a7e0",
	Robinia: "#f4f1de",
	Tilia: "#ece6a8"
};
function T(e, t, n) {
	let r = t;
	e.clearRect(0, 0, r, r), e.beginPath(), e.moveTo(r / 2, r * .12), e.bezierCurveTo(r * .92, r * .25, r * .82, r * .85, r / 2, r * .9), e.bezierCurveTo(r * .18, r * .85, r * .08, r * .25, r / 2, r * .12), e.fillStyle = n, e.fill();
	let i = e.createRadialGradient(r / 2, r * .75, 0, r / 2, r * .75, r * .35);
	i.addColorStop(0, "rgba(255,255,255,0.55)"), i.addColorStop(1, "rgba(255,255,255,0)"), e.fillStyle = i, e.fill();
}
function E(e, t) {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
}
function D(e) {
	let t = i(e);
	return {
		season: t,
		falling: t === "autumn",
		ground: t === "autumn" || t === "bare",
		branches: t === "bare"
	};
}
function O(e, t, n) {
	let r = t.season ?? n, i = r ? {
		season: r === "winter" ? "bare" : r,
		falling: r === "autumn",
		ground: r === "autumn",
		branches: !1
	} : D(e);
	return t.branches === !1 ? {
		...i,
		branches: !1
	} : i;
}
var k = (e) => {
	let t = (e ?? "").toLowerCase();
	return !a.some((e) => t.startsWith(e));
};
function A(e, t, n, r, i = !1) {
	let a = (n) => E(t, e * 7.3 + n), o = x.height / x.speed, s = o + x.rest, c = ((n + a(1) * s) % s + s) % s, l = i ? o : c, u = l < o, d = Math.min(l, o), f = x.sway * (.6 + .8 * a(2));
	return {
		x: f * Math.sin(d * (1.2 + a(3)) + a(4) * 6.283) + r[0] * .35 * d + (a(5) - .5) * 2.2,
		y: f * .7 * Math.cos(d * (.9 + a(6)) + a(7) * 6.283) + r[1] * .35 * d + (a(8) - .5) * 2.2,
		z: u ? x.height - x.speed * d : .03,
		spin: u ? d * (1.5 + 2 * a(9)) + a(10) * 6.283 : a(10) * 6.283,
		tilt: u ? .9 + .5 * Math.sin(d * 2.1 + a(11) * 6.283) : 0,
		onGround: !u
	};
}
function j(e, t, n, r) {
	let i = t, a = i * (.28 + .1 * E(r, 1)), o = i * .08, s = i * .82;
	e.clearRect(0, 0, i, i), e.beginPath(), e.moveTo(i / 2, o), e.quadraticCurveTo(i / 2 + a * 1.6, i * .45, i / 2, s), e.quadraticCurveTo(i / 2 - a * 1.6, i * .45, i / 2, o), e.fillStyle = n, e.fill(), e.strokeStyle = "rgba(40,20,5,0.45)", e.lineWidth = Math.max(1, i * .02), e.beginPath(), e.moveTo(i / 2, o + i * .04), e.lineTo(i / 2, s), e.stroke(), e.lineWidth = Math.max(.6, i * .012);
	for (let t = 1; t <= 3; t++) {
		let n = o + (s - o) * (.25 * t), r = a * (1 - .22 * t);
		e.beginPath(), e.moveTo(i / 2, n), e.lineTo(i / 2 + r, n + i * .06), e.moveTo(i / 2, n), e.lineTo(i / 2 - r, n + i * .06), e.stroke();
	}
	e.lineWidth = Math.max(1, i * .025), e.strokeStyle = "rgba(60,35,10,0.8)", e.beginPath(), e.moveTo(i / 2, s), e.lineTo(i / 2 + i * .03, i * .95), e.stroke();
}
function M(e, t, n, r, i) {
	e.clearRect(0, 0, t, n), e.strokeStyle = r, e.lineCap = "round";
	let a = 0, o = (t, n, r, s, c, l) => {
		let u = t + Math.sin(s) * r, d = n - Math.cos(s) * r;
		if (e.lineWidth = c, e.beginPath(), e.moveTo(t, n), e.lineTo(u, d), e.stroke(), a++, l === 0) return;
		let f = E(i, a), p = l >= 3 ? 2 : 2 + +(f > .5);
		for (let e = 0; e < p; e++) {
			let t = .35 + .35 * E(i, a * 3 + e), n = s + (e - (p - 1) / 2) * t + (E(i, a * 5 + e) - .5) * .3;
			o(u, d, r * (.62 + .14 * E(i, a * 7 + e)), n, Math.max(.6, c * .6), l - 1);
		}
	};
	o(t / 2, n * .98, n * .3, (E(i, 0) - .5) * .12, Math.max(2, t * .05), 4);
}
var N = 15, P = 5.2, F = 7.6;
function I(e, t, n) {
	let r = document.createElement("canvas");
	r.width = e, r.height = t, n(r.getContext("2d"));
	let i = new u(r);
	return i.colorSpace = s, i;
}
var L = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new o();
	camera = new h();
	origin = new g();
	trees = [];
	leaves = [];
	branches = [];
	leafMats;
	branchMats;
	look;
	date = "2026-11-01";
	wind = [0, 0];
	still = t();
	lastBearing = NaN;
	mtx = new g();
	q = new f();
	e = new l();
	pos = new p();
	one = new p(1, 1, 1);
	mode;
	genera = Object.keys(w);
	treeGenus = [];
	constructor(e, t = "leaves") {
		this.look = e, this.mode = t, this.id = t === "petals" ? "three:petals" : "three:leaves", this.leafMats = t === "petals" ? this.genera.map((e) => new c({
			map: I(48, 48, (t) => T(t, 48, w[e])),
			transparent: !0,
			alphaTest: .25,
			side: 2,
			depthWrite: !1
		})) : S.map((e, t) => new c({
			map: I(64, 64, (n) => j(n, 64, e, t + 1)),
			transparent: !0,
			alphaTest: .3,
			side: 2,
			depthWrite: !1
		})), this.branchMats = [0, 1].map((e) => new c({
			map: I(128, 192, (t) => M(t, 128, 192, C, 17 + e * 31)),
			transparent: !0,
			alphaTest: .35,
			side: 2
		}));
	}
	given = null;
	stepSeason;
	setSource(e, t) {
		this.given = e, this.stepSeason = t;
	}
	setLook(e) {
		this.look = e, this.rebuild();
	}
	setMoment(e, t) {
		let n = e.slice(0, 10) !== this.date;
		this.date = e.slice(0, 10), this.wind = t, n ? this.rebuild() : this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = y(e, t), e.on("idle", this.rebuild), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.rebuild), this.clear();
		for (let e of [...this.leafMats, ...this.branchMats]) e.map?.dispose(), e.dispose();
		b(this.renderer), this.renderer = void 0;
	}
	clear() {
		for (let e of [...this.leaves, ...this.branches]) this.scene.remove(e), e.geometry.dispose();
		this.leaves = [], this.branches = [];
	}
	rebuild = () => {
		let t = this.map;
		if (!t) return;
		this.clear();
		let n = this.parts();
		if (t.getZoom() < (this.look.minZoom ?? N) || !n.ground && !n.branches && !n.falling) {
			t.triggerRepaint();
			return;
		}
		let r = (this.mode === "petals" ? ["od:miros", "od:miros-flori"] : ["od:copaci"]).filter((e) => t.getLayer(e)), i = [], a = /* @__PURE__ */ new Map(), o = Number(this.date.slice(5, 7));
		if (this.mode === "leaves" && this.given) i.push(...this.given);
		else for (let e of r.length ? t.queryRenderedFeatures({ layers: r }) : []) {
			if (e.geometry.type !== "Point") continue;
			let t = e.properties;
			if (this.mode === "petals") {
				let n = typeof t.months == "string" ? JSON.parse(t.months) : t.months ?? [];
				if (t.family !== "flowers" || !n.includes(o)) continue;
				let r = e.geometry.coordinates;
				a.set(`${r[0].toFixed(6)},${r[1].toFixed(6)}`, Math.max(0, this.genera.indexOf(t.genus ?? ""))), i.push(r);
			} else k(t.species) && i.push(e.geometry.coordinates);
		}
		let s = Math.max(1, Math.round(this.look.perTree)), c = e(i, Math.max(1, Math.floor(this.look.max / s)));
		if (!c.length) {
			t.triggerRepaint();
			return;
		}
		let l = _(t.getCenter(), this.origin);
		this.trees = c.map(([e, n]) => {
			let [r, i] = l(e, n);
			return {
				x: r,
				y: i,
				z: t.queryTerrainElevation?.([e, n]) ?? 0,
				seed: Math.abs(Math.round(e * 1e5 + n * 1e3)) % 1e5
			};
		}), this.treeGenus = c.map(([e, t]) => a.get(`${e.toFixed(6)},${t.toFixed(6)}`) ?? 0);
		let u = this.trees.length * s;
		if (n.ground || n.falling) {
			let e = this.look.size, t = new m(.34 * e, .46 * e);
			this.leaves = this.leafMats.map((e) => {
				let n = new d(t, e, u);
				return n.count = 0, n.frustumCulled = !1, n;
			}), this.scene.add(...this.leaves);
		}
		if (n.branches) {
			let e = new m(P, F).translate(0, F / 2, 0).rotateX(Math.PI / 2);
			this.branches = this.branchMats.map((t) => {
				let n = new d(e, t, this.trees.length);
				return n.count = 0, n.frustumCulled = !1, n;
			}), this.scene.add(...this.branches), this.lastBearing = NaN;
		}
		t.triggerRepaint();
	};
	parts() {
		return this.mode === "petals" ? {
			season: "spring",
			falling: !0,
			ground: !0,
			branches: !1
		} : O(this.date, this.look, this.stepSeason);
	}
	placeLeaves(e, t) {
		if (!this.leaves.length) return;
		let n = Math.max(1, Math.round(this.look.perTree)), r = this.leaves.map(() => 0), { mtx: i, q: a, e: o, pos: s, one: c } = this;
		this.trees.forEach((l, u) => {
			for (let d = 0; d < n; d++) {
				let n = this.mode === "petals" ? this.treeGenus[u] ?? 0 : Math.floor(E(l.seed, d + .5) * this.leaves.length) % this.leaves.length, f = A(d, l.seed, e, this.wind, t);
				o.set(f.tilt, 0, f.spin), a.setFromEuler(o), i.compose(s.set(l.x + f.x, l.y + f.y, l.z + f.z), a, c), this.leaves[n].setMatrixAt(r[n]++, i);
			}
		}), this.leaves.forEach((e, t) => {
			e.count = r[t], e.instanceMatrix.needsUpdate = !0;
		});
	}
	placeBranches(e) {
		if (!this.branches.length || e === this.lastBearing) return;
		this.lastBearing = e;
		let { mtx: t, q: n, pos: r, one: i } = this, a = this.branches.map(() => 0);
		n.setFromAxisAngle(new p(0, 0, 1), -e * Math.PI / 180);
		for (let e of this.trees) {
			let o = e.seed % this.branches.length;
			t.compose(r.set(e.x, e.y, e.z), n, i), this.branches[o].setMatrixAt(a[o]++, t);
		}
		this.branches.forEach((e, t) => {
			e.count = a[t], e.instanceMatrix.needsUpdate = !0;
		});
	}
	render(e, t) {
		if (!this.renderer || !this.map || !this.trees.length || !this.leaves.length && !this.branches.length || t.defaultProjectionData.projectionTransition > .01) return;
		let i = this.parts(), a = this.still && !n();
		this.placeLeaves(a ? 0 : r(), a || !i.falling), this.placeBranches(this.map.getBearing()), v(this.renderer, this.scene, this.camera, t, this.origin), i.falling && !a && this.map.triggerRepaint();
	}
};
export { L as LeavesLayer };
