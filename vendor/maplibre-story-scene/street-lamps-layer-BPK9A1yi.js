import { i as e } from "./roads-DcyxyM3N.js";
import { r as t, t as n } from "./street-lamps-BTx2uQaG.js";
import { Dn as r, Fn as i, Ht as a, S as o, T as s, Ut as c, dt as l, f as u, hn as d, j as f, nr as p, rt as m, v as h, x as g, zt as _ } from "./three.module-DNVJTf8V.js";
import { r as v, t as y } from "./layer-camera-Bt6SLn8n.js";
import { n as b, r as x } from "./renderers-B4sAkyYO.js";
import { n as S } from "./BufferGeometryUtils-CAH3mnWo.js";
import { t as C } from "./gpu-timer-4IA-aSEY.js";
function w(e, t, n) {
	let r = new p().subVectors(t, e), i = r.length(), a = new f(n, n, i, 6);
	return a.applyQuaternion(new d().setFromUnitVectors(new p(0, 1, 0), r.normalize())), a.translate((e.x + t.x) / 2, (e.y + t.y) / 2, (e.z + t.z) / 2), a;
}
function T(e) {
	let t = e === "cobra" ? 9 : 8, n = e === "cobra" ? 2.4 : 1.1, r = .1, i = new f(.18, .22, .6, 8).translate(0, .3, 0), a = new f(r, r * 1.7, t, 8).translate(0, t / 2, 0), o, s, c, l;
	if (e === "cobra") {
		let e = new p(0, t - .4, 0), r = new p(0, t + .5, n * .35);
		l = new p(0, t + .2, n), o = S([w(e, r, .07), w(r, l, .06)]), s = new h(.26, .16, .7).translate(l.x, l.y - .05, l.z + .2), c = new h(.2, .05, .5).translate(l.x, l.y - .14, l.z + .2);
	} else l = new p(0, t, n), o = w(new p(0, t - .1, 0), l, .05), s = new h(.34, .08, .62).translate(l.x, l.y, l.z + .25), c = new h(.3, .03, .56).translate(l.x, l.y - .055, l.z + .25);
	let u = S([
		i,
		a,
		o,
		s
	]);
	for (let e of [u, c]) e.rotateX(Math.PI / 2);
	let d = new p(l.x, -(l.z + .2), l.y - .14);
	return {
		metal: u,
		lens: c,
		lensAt: d
	};
}
var E = 15, D = 1 / 16, O = null;
function k() {
	if (O) return O;
	let e = typeof OffscreenCanvas < "u" ? new OffscreenCanvas(64, 64) : Object.assign(document.createElement("canvas"), {
		width: 64,
		height: 64
	}), t = e.getContext("2d"), n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
	return n.addColorStop(0, "rgba(255,255,255,1)"), n.addColorStop(.45, "rgba(255,255,255,0.45)"), n.addColorStop(1, "rgba(255,255,255,0)"), t.fillStyle = n, t.fillRect(0, 0, 64, 64), O = new o(e), O;
}
var A = class {
	id = "three:street-lamps";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new r();
	camera = new g();
	origin = new _();
	group = new m();
	metal = new c({ color: "#7d8389" });
	lamps;
	look;
	fallback;
	night = 0;
	heads = [];
	headsVersion = 0;
	get nightShare() {
		return this.night;
	}
	lastKey = "";
	style;
	constructor(e, t, n, r = "flat") {
		this.lamps = e, this.look = t, this.fallback = n, this.style = r, this.scene.add(this.group, new u("#ffffff", 1.1));
	}
	uniformLamps(t, n, r) {
		let i = t.getStyle().layers.filter((e) => e.type === "line" && /^highway_(major|minor|motorway)/.test(e.id)).map((e) => e.id), a = [], o = 0;
		for (let e of t.queryRenderedFeatures({ layers: i })) {
			let t = /major|motorway/.test(e.layer.id) ? 14 : 7, n = e.geometry.type === "LineString" ? [e.geometry.coordinates] : e.geometry.type === "MultiLineString" ? e.geometry.coordinates : [];
			for (let e of n) a.push({
				coords: e.map(([e, t]) => r(e, t)),
				width: t,
				seed: o++ * .618 % 1
			});
		}
		let s = 111320 * Math.cos(n.lat * Math.PI / 180);
		return e(a, this.look.spacing ?? 32, 3e3).map((e) => ({
			lng: n.lng + e.x / s,
			lat: n.lat + e.y / 110540,
			family: "arm",
			light: null
		}));
	}
	neutral = !1;
	setLamps(e) {
		this.lamps = e, this.lastKey = "";
	}
	setLook(e, t) {
		this.look = e, this.fallback = t, this.lastKey = "", this.rebuild();
	}
	setNight(e) {
		let t = Math.round(e / D) * D;
		t !== this.night && (this.night = t, this.lastKey = "", this.rebuild());
	}
	yawOf = /* @__PURE__ */ new Map();
	groundOf = /* @__PURE__ */ new Map();
	onAdd(e, t) {
		this.map = e, this.renderer = b(e, t), e.on("idle", this.rebuild), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.rebuild), this.clear(), this.metal.dispose(), x(this.renderer), this.renderer = void 0;
	}
	clear() {
		for (let e of [...this.group.children]) {
			this.group.remove(e);
			let t = e;
			t.geometry?.dispose(), t.material !== this.metal && t.material?.dispose();
		}
	}
	rebuild = () => {
		let e = this.map;
		if (!e || e.getZoom() < E) return;
		let r = e.getCenter(), o = `${r.lng.toFixed(4)},${r.lat.toFixed(4)},${Math.floor(e.getZoom())}`;
		if (o === this.lastKey) return;
		this.lastKey = o, this.clear();
		let c = e.getBounds(), u = v(r, this.origin), m = this.look.source === "uniform" ? this.uniformLamps(e, r, u) : this.lamps.filter((e) => c.contains([e.lng, e.lat])).slice(0, 3e3), g = this.look.scale, y = [], b = [], x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = (e, t) => {
			let n = S.get(e) ?? [];
			n.push(t), S.set(e, n);
		}, w = T(this.style), D = [], O = /* @__PURE__ */ new Map(), A = e.getStyle().layers.filter((e) => e.type === "line" && /^highway_(major|minor|motorway)/.test(e.id)).map((e) => e.id), j = (t, n, r, i) => {
			let a = e.project([t, n]), o = Infinity, s = 0;
			for (let t of e.queryRenderedFeatures([[a.x - 40, a.y - 40], [a.x + 40, a.y + 40]], { layers: A })) {
				let e = t.geometry.type === "LineString" ? [t.geometry.coordinates] : t.geometry.type === "MultiLineString" ? t.geometry.coordinates : [];
				for (let t of e) for (let e = 1; e < t.length; e++) {
					let [n, a] = u(t[e - 1][0], t[e - 1][1]), [c, l] = u(t[e][0], t[e][1]), d = c - n, f = l - a, p = d * d + f * f || 1, m = Math.max(0, Math.min(1, ((r - n) * d + (i - a) * f) / p)), h = n + m * d - r, g = a + m * f - i, _ = h * h + g * g;
					_ < o && _ > .01 && (o = _, s = Math.atan2(h, -g));
				}
			}
			return s;
		}, M = Math.max(this.night, this.look.lit ?? 0), N = this.look.halo === "disc";
		for (let r of m) {
			let [i, a] = u(r.lng, r.lat), o = `${r.lng},${r.lat}`, s = `${o}|${e.getTerrain()?.exaggeration ?? 0}`, c = this.groundOf.get(s);
			if (c === void 0) {
				let t = e.queryTerrainElevation?.([r.lng, r.lat]);
				c = t ?? 0, typeof t == "number" && this.groundOf.set(s, t);
			}
			if (r.family === "arm") {
				let e = new d().setFromAxisAngle(new p(0, 0, 1), this.yawOf.get(o) ?? (() => {
					let e = j(r.lng, r.lat, i, a);
					return e !== 0 && this.yawOf.set(o, e), e;
				})()), n = new _().compose(new p(i, a, c), e, new p(g, g, g));
				D.push(n);
				let s = this.look.color || t(this.neutral ? null : r.light, this.fallback), l = O.get(s) ?? [];
				l.push(n), O.set(s, l);
				let u = w.lensAt.clone().applyMatrix4(n), f = x.get(s) ?? [];
				f.push(u), x.set(s, f), C(s, new p(u.x, u.y, c + .15));
				continue;
			}
			let l = n[r.family];
			l.pole > 0 && y.push(new _().compose(new p(i, a, c + l.pole * g / 2), new d(), new p(.18 * g, .18 * g, l.pole * g))), l.arm > 0 && b.push(new _().compose(new p(i + l.arm * g / 2, a, c + l.head * g + .2), new d(), new p(l.arm * g, .12 * g, .12 * g)));
			let f = this.look.color || t(this.neutral ? null : r.light, this.fallback), m = x.get(f) ?? [];
			m.push(new p(i + l.arm * g, a, c + l.head * g)), x.set(f, m), C(f, new p(i + l.arm * g, a, c + .15));
		}
		let P = (e, t, n) => {
			if (!n.length) return;
			let r = new l(e, t, n.length);
			n.forEach((e, t) => r.setMatrixAt(t, e)), r.frustumCulled = !1, this.group.add(r);
		};
		P(w.metal, this.metal, D);
		for (let [e, t] of O) P(w.lens.clone(), new a({ color: M > .2 ? e : "#6a6a64" }), t);
		P(new f(.5, .5, 1, 6).rotateX(Math.PI / 2), this.metal, y), P(new h(1, 1, 1), this.metal, b);
		let F = 111320 * Math.cos(r.lat * Math.PI / 180);
		this.heads = [];
		for (let [e, t] of x) for (let n of t) this.heads.push({
			lng: r.lng + n.x / F,
			lat: r.lat + n.y / 110540,
			z: n.z,
			col: e
		});
		this.headsVersion++;
		for (let [e, t] of x) P(new i(.28 * g, 8, 6), new a({ color: M > .2 ? e : "#555555" }), t.map((e) => new _().makeTranslation(e.x, e.y, e.z))), M > .2 && P(new i((N ? 1.5 : .9) * g, 14, 10), new a({
			color: e,
			transparent: !0,
			opacity: (N ? .5 : .22) * M * this.look.glow,
			blending: N ? 1 : 2,
			depthWrite: !1
		}), t.map((e) => new _().makeTranslation(e.x, e.y, e.z)));
		if (M > .2) for (let [e, t] of S) P(new s(6 * g, 24), new a({
			color: e,
			map: k(),
			transparent: !0,
			opacity: (N ? .45 : .3) * M * this.look.glow,
			blending: N ? 1 : 2,
			depthWrite: !1
		}), t.map((e) => new _().makeTranslation(e.x, e.y, e.z)));
		e.triggerRepaint();
	};
	render(e, t) {
		!this.renderer || !this.map || this.map.getZoom() < E || !this.group.children.length || t.defaultProjectionData.projectionTransition > .01 || C(this.renderer.getContext(), this.id, () => y(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { A as StreetLampsLayer };
