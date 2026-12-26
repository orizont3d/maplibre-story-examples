import { t as e } from "./data-12-ixFeH.js";
import { i as t } from "./node-click-DN6webnd.js";
import { t as n } from "./drape-flag-tbQ-hqUp.js";
import { n as r } from "./terrain-ground-SIkbE7V4.js";
import { An as i, B as a, D as o, Dn as s, Fn as c, Ht as l, K as u, Kn as d, T as f, Vt as p, Z as m, at as h, b as g, dt as _, hn as v, j as y, k as b, kn as x, nr as S, qt as C, rt as w, tr as T, un as E, v as D, w as O, x as k, zt as A } from "./three.module-DNVJTf8V.js";
import { r as j, t as M } from "./layer-camera-C9k3Ox_L.js";
import { n as N, r as P, t as F } from "./renderers-BXDaajMb.js";
import { a as I, r as L, t as R } from "./street-sim-D2tRMSOY.js";
var z = "three:footbridges", B = {
	red: "#ff3b2a",
	amber: "#ffb21f",
	green: "#36e27a"
}, V = {
	red: "#2b1513",
	amber: "#2b2213",
	green: "#132b1b"
}, H = "#c9c6bf", U = "#a9a59d", ee = "#8a9098", te = .75, W = 32, G = 1.1, K = .03, ne = .14, q = class {
	id = z;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new s();
	camera = new k();
	origin = new A();
	group = new w();
	look;
	key = "";
	constructor(e) {
		this.look = e, this.setLook(e);
	}
	sim = null;
	simUrl = "";
	lamps = null;
	setLook(t) {
		if (this.look = t, this.key = "", t.signalSim && t.signalSim !== this.simUrl) {
			let n = t.signalSim;
			this.simUrl = n, this.sim = null, R(e(n)).then((e) => {
				this.simUrl === n && (this.sim = e, this.key = "", this.build(), this.map?.triggerRepaint());
			});
		} else t.signalSim || (this.simUrl = "", this.sim = null);
		this.build(), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = N(e, t), this.scene.add(this.group), this.scene.add(new h("#9fb4d8", "#2a2430", .9));
		let n = new a("#ffffff", .5);
		n.position.set(-.4, -.6, 1), this.scene.add(n), this.build();
	}
	onRemove() {
		F(this.scene), this.scene.clear(), P(this.renderer), this.renderer = void 0;
	}
	build() {
		let e = this.map;
		if (!e) return;
		let t = this.look.bridges[0]?.coords[0];
		if (!t) return;
		let i = n.enabled ? (t) => r(e, t[0], t[1]) ?? 0 : (t) => e.queryTerrainElevation(t) ?? 0;
		n.enabled && (this.group.visible = !this.look.bridges.some((t) => t.coords.some((t) => r(e, t[0], t[1]) === null)));
		let a = JSON.stringify(this.look.bridges) + JSON.stringify(this.look.poles ?? []) + JSON.stringify(this.look.totems ?? []) + JSON.stringify(this.look.roundabout ?? null) + JSON.stringify(this.look.crossings ?? []) + JSON.stringify(this.look.stop ?? null) + JSON.stringify(this.look.bank ?? null) + JSON.stringify(this.look.paint ?? []) + (this.sim ? "sim" : "") + this.look.bridges.map((e) => e.coords.map((e) => Math.round(i(e))).join(",")).join("|");
		if (a === this.key) return;
		this.key = a, F(this.group), this.group.clear();
		let o = j(t, this.origin);
		for (let e of this.look.bridges) this.group.add(J(e, o, i));
		for (let e of this.look.totems ?? []) this.group.add(Y(e, o, i));
		this.look.roundabout && this.group.add($(this.look.roundabout, o, i)), this.lamps = null;
		for (let e of this.look.crossings ?? []) {
			let t = !!this.sim && e.signals && Math.abs(e.at[0] - this.sim.signal.at[0]) < 5e-5 && Math.abs(e.at[1] - this.sim.signal.at[1]) < 5e-5;
			t && (this.lamps = {
				red: [],
				amber: [],
				green: []
			}), this.group.add(re(e, o, i, t ? this.lamps : void 0));
		}
		this.look.stop && this.group.add(ie(this.look.stop, o, i)), this.look.bank && this.group.add(ae(this.look.bank, o, i)), this.look.paint?.length && this.group.add(oe(this.look.paint, o, i));
		for (let e of this.look.poles ?? []) {
			let [t, n] = o(...e.at), r = i(e.at), a = new p(new D(.3, .3, e.height), new C({
				color: "#c9ccd1",
				roughness: .5,
				metalness: .3
			}));
			a.position.set(t, n, r + e.height / 2), this.group.add(a);
		}
	}
	render(e, n) {
		if (this.renderer && this.map && !(this.map.getZoom() < (this.look.fromZoom ?? 15)) && !(n.defaultProjectionData.projectionTransition > .01)) {
			if (this.build(), this.sim && this.lamps) {
				let e = L(this.sim, I(this.sim, (t() ?? 0) + (this.look.simShift ?? 0), this.look.simTau)), n = {
					red: e === "red" || e === "redamber",
					amber: e === "amber" || e === "redamber",
					green: e === "green"
				};
				for (let e of [
					"red",
					"amber",
					"green"
				]) for (let t of this.lamps[e]) t.color.set(n[e] ? B[e] : V[e]);
			}
			M(this.renderer, this.scene, this.camera, n, this.origin);
		}
	}
};
function J(e, t, n) {
	let r = new w(), i = t(...e.coords[0]), a = n(e.coords[0]), s = t(...e.coords[e.coords.length - 1]), c = n(e.coords[e.coords.length - 1]), l = s[0] - i[0], u = s[1] - i[1], f = Math.hypot(l, u) || 1, h = l / f, v = -(u / f), y = h, b = e.width ?? 3.5, x = (e.rise ?? .045) * f, T = e.bow ?? 2, E = [];
	for (let e = 0; e <= W; e++) {
		let t = e / W, n = 4 * t * (1 - t);
		E.push(new S(i[0] + l * t + v * T * n, i[1] + u * t + y * T * n, a + (c - a) * t + x * n + .2));
	}
	let k = [], j = [], M = new o(H), N = new o(U), P = (e, t, n) => {
		let r = E[e], i = E[Math.min(W, e + 1)], a = E[Math.max(0, e - 1)], o = i.x - a.x, s = i.y - a.y, c = Math.hypot(o, s) || 1;
		return new S(r.x - s / c * t * b / 2, r.y + o / c * t * b / 2, r.z + n);
	}, F = (e, t, n, r, i) => {
		for (let a of [
			e,
			t,
			n,
			e,
			n,
			r
		]) k.push(a.x, a.y, a.z), j.push(i.r, i.g, i.b);
	}, I = (e) => {
		let t = e * W, n = Math.min(31, Math.floor(t));
		return {
			i: n,
			u: t - n
		};
	}, L = Math.min(te, b / 2), R = L / f, z = [];
	for (let e = 0; e <= 8; e++) z.push(R * e / 8);
	for (let e = 1; e < W; e++) e / W > R && e / W < 1 - R && z.push(e / W);
	for (let e = 8; e >= 0; e--) z.push(1 - R * e / 8);
	let B = (e, t, n) => {
		let { i: r, u: i } = I(e), a = P(r, t, n), o = P(r + 1, t, n), s = E[r].clone().lerp(E[r + 1], i);
		s.z += n;
		let c = a.lerp(o, i), l = Math.min(e, 1 - e) * f, u = l >= L ? 1 : (b / 2 - L + Math.sqrt(Math.max(0, L * L - (L - l) * (L - l)))) / (b / 2);
		return s.lerp(c, Math.max(.02, u));
	};
	for (let e = 0; e < z.length - 1; e++) {
		let t = z[e], n = z[e + 1], r = B(t, 1, 0), i = B(t, -1, 0), a = B(n, 1, 0), o = B(n, -1, 0), s = B(t, 1, -.45), c = B(t, -1, -.45), l = B(n, 1, -.45), u = B(n, -1, -.45);
		F(r, i, o, a, M), F(l, u, c, s, N), F(s, r, a, l, N), F(i, c, u, o, N);
	}
	{
		let e = [
			B(0, 1, 0),
			B(0, -1, 0),
			B(0, -1, -.45),
			B(0, 1, -.45)
		], t = [
			B(1, -1, 0),
			B(1, 1, 0),
			B(1, 1, -.45),
			B(1, -1, -.45)
		];
		F(e[0], e[1], e[2], e[3], N), F(t[0], t[1], t[2], t[3], N);
	}
	let V = new g();
	V.setAttribute("position", new m(k, 3)), V.setAttribute("color", new m(j, 3)), V.computeVertexNormals(), r.add(new p(V, new C({
		vertexColors: !0,
		roughness: .85,
		metalness: 0,
		side: 2
	})));
	let q = Math.floor(f / ne), J = new D(K, K, G), Y = new C({
		color: ee,
		roughness: .5,
		metalness: .6
	}), X = new _(J, Y, q * 2), Z = new A(), Q = 0, $ = (e, t) => B(e, t, 0);
	for (let e of [1, -1]) for (let t = 0; t < q; t++) {
		let n = $((t + .5) / q, e * .96);
		Z.makeTranslation(n.x, n.y, n.z + G / 2), X.setMatrixAt(Q++, Z);
	}
	X.count = Q, r.add(X);
	for (let e of [1, -1]) {
		let t = z.map((t) => B(t, e * .96, G)), n = new d(new O(t, !1, "centripetal"), 96, .035, 6, !1);
		r.add(new p(n, Y));
	}
	return r;
}
function Y(e, t, n) {
	let r = new w(), [i, a] = t(...e.at), o = n(e.at), s = e.height ?? 6, c = new p(new D(.35, .35, s - 2.2), new C({
		color: "#6d727a",
		roughness: .6,
		metalness: .4
	}));
	c.position.set(i, a, o + (s - 2.2) / 2);
	let u = new p(new D(1.5, .3, 2.2), new l({
		color: "#f4f6f8",
		toneMapped: !1
	}));
	return u.position.set(i, a, o + s - 1.1), r.add(c, u), r;
}
var X = .16, Z = new l({
	color: "#e9e6df",
	toneMapped: !1,
	polygonOffset: !0,
	polygonOffsetFactor: -4,
	polygonOffsetUnits: -4
});
function Q(e, t, n, r, i, a = 96, o = 0, s = .5) {
	let c = [];
	for (let l = 0; l < a; l++) {
		if (o && l / a * o % 1 > s) continue;
		let u = l / a * Math.PI * 2, d = (l + 1) / a * Math.PI * 2, f = (r, i) => [
			e + Math.cos(i) * r,
			t + Math.sin(i) * r,
			n
		];
		c.push(...f(r, u), ...f(i, u), ...f(i, d), ...f(r, u), ...f(i, d), ...f(r, d));
	}
	let l = new g();
	return l.setAttribute("position", new m(c, 3)), l;
}
function $(e, t, n) {
	let r = new w(), [a, o] = t(...e.at), s = n(e.at) + X;
	r.add(new p(new y(e.island, e.island, .18, 64, 1, !0).rotateX(Math.PI / 2).translate(a, o, s + .09), new C({
		color: "#b4b1aa",
		roughness: .8,
		side: 2
	}))), r.add(new p(new f(e.island - .05, 64).translate(a, o, s + .17), new C({
		color: "#d9d6ce",
		roughness: 1
	})));
	let c = e.grass ?? 70, l = new b(.05, 1, 3).rotateX(Math.PI / 2).translate(0, 0, .5), d = new _(l, new C({
		color: "#9c8f5a",
		roughness: .9
	}), c * 7), h = new A(), T = new v(), O = new u(), k = new S(), j = new S(), M = (e) => {
		let t = Math.sin(e * 12.9898) * 43758.5453;
		return t - Math.floor(t);
	}, N = 0;
	for (let t = 0; t < c; t++) {
		let n = M(t) * Math.PI * 2, r = Math.sqrt(M(t + 99)) * (e.island - .6), i = a + Math.cos(n) * r, c = o + Math.sin(n) * r;
		for (let e = 0; e < 7; e++) O.set((M(t * 7 + e) - .5) * .7, (M(t * 7 + e + 50) - .5) * .7, 0), T.setFromEuler(O), h.compose(j.set(i, c, s + .17), T, k.set(1, 1, .7 + M(t * 3 + e) * .6)), d.setMatrixAt(N++, h);
	}
	d.count = N, r.add(d), r.add(new p(Q(a, o, s, e.island + .25, e.island + .4), Z)), r.add(new p(Q(a, o, s, e.outer - .4, e.outer - .25, 96, 48, .55), Z));
	for (let t of e.entries ?? []) {
		let n = t.bearing * Math.PI / 180, c = Math.sin(n), l = Math.cos(n), u = l, d = -c, f = e.outer + .6;
		for (let e = -t.width / 2 + .25; e < t.width / 2; e += .6) {
			let t = a + c * f + u * e, i = o + l * f + d * e;
			r.add(new p(new E(.3, .3).rotateZ(-n).translate(t, i, s), Z));
		}
		for (let e = -t.width / 2 + .7; e < t.width / 2 - .4; e += 1.4) {
			let t = a + c * (f + 1.6) + u * e, m = o + l * (f + 1.6) + d * e, h = new x();
			h.moveTo(-.45, -.6), h.lineTo(.45, -.6), h.lineTo(0, .6), h.closePath(), r.add(new p(new i(h).rotateZ(-n).translate(t, m, s), Z));
		}
		let h = (e, t) => [a + c * e + u * t, o + l * e + d * t], _ = e.outer + .4, v = e.outer + 14, y = 1.4, b = (e, t, n) => {
			let r = t[0] - e[0], i = t[1] - e[1], a = Math.hypot(r, i) || 1, o = -i / a * n / 2, c = r / a * n / 2, l = new g();
			return l.setAttribute("position", new m([
				e[0] + o,
				e[1] + c,
				s,
				e[0] - o,
				e[1] - c,
				s,
				t[0] + o,
				t[1] + c,
				s,
				t[0] + o,
				t[1] + c,
				s,
				e[0] - o,
				e[1] - c,
				s,
				t[0] - o,
				t[1] - c,
				s
			], 3)), new p(l, Z);
		}, S = h(v, 0), w = h(_, y), T = h(_, -1.4);
		r.add(b(w, S, .15), b(T, S, .15), b(w, T, .15));
		for (let e = 1; e <= 5; e++) {
			let t = e / 6, n = _ + (v - _) * t, i = y * (1 - t);
			r.add(b(h(n - .7, i), h(n + .3, 0), .2), b(h(n - .7, -i), h(n + .3, 0), .2));
		}
		let O = new p(new D(1.6, 3, .16).rotateZ(-n), new C({
			color: "#b4b1aa",
			roughness: .8
		})), k = h(_ + 2.6, 0);
		O.position.set(k[0], k[1], s + .08), r.add(O);
	}
	return r;
}
function re(e, t, n, r) {
	let i = new w(), [a, o] = t(...e.at), s = n(e.at) + X - .02, u = e.bearing * Math.PI / 180, d = e.depth ?? 4, f = new p(new E(e.width, d).rotateZ(-u).translate(a, o, s), new l({
		color: "#8e2a2a",
		toneMapped: !1,
		polygonOffset: !0,
		polygonOffsetFactor: -3,
		polygonOffsetUnits: -3
	}));
	i.add(f);
	let m = Math.sin(u), h = Math.cos(u), g = h, _ = -m;
	for (let t = -e.width / 2 + .4; t < e.width / 2 - .2; t += 1) e.refuge && Math.abs(t) < 1 || i.add(new p(new E(.5, d * .8).rotateZ(-u).translate(a + g * t, o + _ * t, s + .01), Z));
	if (e.refuge) {
		let e = new p(new D(1.6, d + 2.4, .16).rotateZ(-u).translate(a, o, s + .08), new C({
			color: "#b4b1aa",
			roughness: .8
		}));
		i.add(e);
	}
	if (e.signals) {
		let t = new C({
			color: "#5d636b",
			roughness: .5,
			metalness: .5
		});
		for (let n of [1, -1]) {
			let f = a + g * n * (e.width / 2 + .5) - m * (d / 2 + .6), v = o + _ * n * (e.width / 2 + .5) - h * (d / 2 + .6);
			i.add(new p(new y(.08, .1, 5.2, 8).rotateX(Math.PI / 2).translate(f, v, s + 2.6), t));
			let b = Math.min(4, e.width / 2), x = new p(new D(.08, b, .08), t);
			x.position.set(f - g * n * b / 2, v - _ * n * b / 2, s + 5), x.rotation.z = -u - Math.PI / 2, i.add(x);
			let S = new p(new D(.3, .3, .9), new C({
				color: "#202327",
				roughness: .6
			}));
			if (S.position.set(f - g * n * b, v - _ * n * b, s + 4.5), i.add(S), r) for (let [e, t] of [
				["red", 4.8],
				["amber", 4.5],
				["green", 4.2]
			]) {
				let a = new l({
					color: V[e],
					toneMapped: !1
				});
				r[e].push(a);
				let o = new p(new c(.11, 8, 6), a);
				o.position.set(f - g * n * b - m * .17, v - _ * n * b - h * .17, s + t), i.add(o);
			}
			else {
				let e = new p(new c(.11, 8, 6), new l({
					color: "#ff3b2a",
					toneMapped: !1
				}));
				e.position.set(f - g * n * b - m * .17, v - _ * n * b - h * .17, s + 4.8), i.add(e);
			}
		}
	}
	return i;
}
function ie(e, t, n) {
	let r = new w(), a = new C({
		color: "#a9c4d6",
		roughness: .1,
		metalness: .1,
		transparent: !0,
		opacity: .35,
		side: 2
	}), o = new C({
		color: "#4a4f56",
		roughness: .5,
		metalness: .5
	}), s = new C({
		color: "#7a5a3c",
		roughness: .8
	});
	for (let i of e.shelters ?? []) {
		let [e, c] = t(...i.at), l = n(i.at) + X, u = i.bearing * Math.PI / 180, d = new w(), f = new p(new D(.04, 3.6, 2.2), a);
		f.position.set(.7, 0, 1.2), d.add(f);
		for (let e of [-1.8, 1.8]) {
			let t = new p(new D(1.4, .04, 2.2), a);
			t.position.set(0, e, 1.2), d.add(t);
		}
		let m = new p(new D(1.7, 3.9, .08), o);
		m.position.set(0, 0, 2.45), d.add(m);
		for (let [e, t] of [
			[.7, -1.8],
			[.7, 1.8],
			[-.7, -1.8],
			[-.7, 1.8]
		]) {
			let n = new p(new D(.06, .06, 2.45), o);
			n.position.set(e, t, 1.22), d.add(n);
		}
		let h = new p(new D(.4, 2.4, .06), s);
		h.position.set(.4, 0, .45), d.add(h), d.rotation.z = -u, d.position.set(e, c, l), r.add(d);
	}
	let l = new C({
		color: "#3d5a32",
		roughness: 1,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -2
	});
	for (let a of e.grass ?? []) {
		let e = a.map((e) => t(...e)), o = n(a[0]) + X - .03, s = new x(e.map(([e, t]) => new T(e, t)));
		r.add(new p(new i(s).translate(0, 0, o), l));
	}
	let u = new C({
		color: "#2f4a2a",
		roughness: 1
	});
	for (let i of e.shrubs ?? []) {
		let [e, a] = t(...i), o = new p(new c(.7, 10, 8), u);
		o.scale.set(1, 1, .75), o.position.set(e, a, n(i) + X + .45), r.add(o);
	}
	let d = new C({
		color: "#4b3a2c",
		roughness: 1
	}), f = new C({
		color: "#36502e",
		roughness: 1
	});
	for (let i of e.trees ?? []) {
		let [e, a] = t(...i), o = n(i) + X, s = new p(new y(.15, .2, 3, 8).rotateX(Math.PI / 2), d);
		s.position.set(e, a, o + 1.5), r.add(s);
		let l = new p(new c(2.2, 12, 10), f);
		l.scale.set(1, 1, 1.2), l.position.set(e, a, o + 4.4), r.add(l);
	}
	return r;
}
function ae(e, t, n) {
	let r = new w();
	for (let a of e.paths ?? []) {
		let e = new C({
			color: a.color ?? "#a39c90",
			roughness: .9,
			polygonOffset: !0,
			polygonOffsetFactor: -2,
			polygonOffsetUnits: -2
		}), o = a.line.map((e) => {
			let [r, i] = t(...e);
			return [
				r,
				i,
				n(e) + X - .04
			];
		});
		if (a.area) {
			let t = new x(o.map(([e, t]) => new T(e, t))), n = o.reduce((e, t) => e + t[2], 0) / o.length;
			r.add(new p(new i(t).translate(0, 0, n), e));
			continue;
		}
		let s = (a.width ?? 3.5) / 2, c = [];
		for (let e = 0; e < o.length - 1; e++) {
			let [t, n, r] = o[e], [i, a, l] = o[e + 1], u = Math.hypot(i - t, a - n) || 1, d = -(a - n) / u * s, f = (i - t) / u * s;
			c.push(t + d, n + f, r, t - d, n - f, r, i + d, a + f, l, i + d, a + f, l, t - d, n - f, r, i - d, a - f, l);
		}
		let l = new g();
		l.setAttribute("position", new m(c, 3)), l.computeVertexNormals(), r.add(new p(l, e));
	}
	let a = new C({
		color: "#9a958d",
		roughness: .75
	});
	for (let i of e.steps ?? []) {
		let e = i.line[0], o = i.line[i.line.length - 1], [s, c] = t(...e), [l, u] = t(...o), d = n(e) + X, f = n(o) + X, m = Math.hypot(l - s, u - c) || 1, h = Math.max(.12, (f - d) / i.count), g = Math.atan2(l - s, u - c), _ = m / i.count, v = i.width ?? 3;
		for (let e = 0; e < i.count; e++) {
			let t = (e + .5) / i.count, n = (e + 1) * h, o = new p(new D(v, _, n).rotateZ(-g), a);
			o.position.set(s + (l - s) * t, c + (u - c) * t, d + n / 2 - .02), r.add(o);
		}
	}
	return r;
}
function oe(e, t, n) {
	let r = new w();
	for (let a of e) {
		if (a.kind === "arrow") {
			let [e, o] = t(...a.at), s = n(a.at) + X, c = a.bearing * Math.PI / 180, l = new x();
			l.moveTo(-.15, -1.6), l.lineTo(.15, -1.6), l.lineTo(.15, .6), l.lineTo(.5, .6), l.lineTo(0, 1.6), l.lineTo(-.5, .6), l.lineTo(-.15, .6), l.closePath(), r.add(new p(new i(l).rotateZ(-c).translate(e, o, s), Z));
			continue;
		}
		let e = a.line.map((e) => {
			let [r, i] = t(...e);
			return [
				r,
				i,
				n(e) + X
			];
		}), o = 0, s = [];
		for (let t = 0; t < e.length - 1; t++) {
			let [n, r, i] = e[t], [a, c] = e[t + 1], l = Math.hypot(a - n, c - r);
			if (l < .001) continue;
			let u = (a - n) / l, d = (c - r) / l, f = d * .06, p = -u * .06;
			for (let e = 0; e < l; e += .25) {
				if (!((o + e) % 9 < 3)) continue;
				let t = Math.min(l, e + .25), a = [n + u * e, r + d * e], c = [n + u * t, r + d * t];
				s.push(a[0] + f, a[1] + p, i, a[0] - f, a[1] - p, i, c[0] + f, c[1] + p, i, c[0] + f, c[1] + p, i, a[0] - f, a[1] - p, i, c[0] - f, c[1] - p, i);
			}
			o += l;
		}
		let c = new g();
		c.setAttribute("position", new m(s, 3)), r.add(new p(c, Z));
	}
	return r;
}
export { q as FootbridgeLayer };
