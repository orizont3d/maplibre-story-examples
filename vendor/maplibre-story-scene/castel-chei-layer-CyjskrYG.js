import { n as e, r as t, t as n } from "./castel-chei-centre-TkPFDxQC.js";
import { D as r, Dn as i, Et as a, Ht as o, Ot as s, U as c, Vt as l, Z as u, b as d, jn as f, nr as p, rt as m, tr as h, x as g, zt as _ } from "./three.module-DNVJTf8V.js";
import { r as v, t as y } from "./layer-camera-C9k3Ox_L.js";
import { n as b, r as x, t as S } from "./renderers-BXDaajMb.js";
var C = {
	wall: "#c9bfae",
	wallLight: "#d8cfbf",
	base: "#a89c88",
	roof: "#a8471f",
	ink: "#4a3f35"
}, w = {
	bodyEave: 9,
	merlon: .8,
	merlonWidth: 1.1,
	merlonGap: 1.1,
	setBack: 1.6,
	upperEave: 12,
	upperPitchDeg: 48,
	dormers: 8,
	towerEave: 12.5,
	towerCone: 8.5,
	outbuildingEave: 3.5,
	pavilionEave: 3,
	roofPitchDeg: 30,
	baseBand: 1.1,
	plinth: 4
}, T = 110540, E = (e) => 111320 * Math.cos(e * Math.PI / 180);
function D(e, t) {
	let n = E(t[1]), r = e.map(([e, r]) => [(e - t[0]) * n, (r - t[1]) * T]), i = r[0], a = r[r.length - 1];
	return r.length > 1 && Math.hypot(i[0] - a[0], i[1] - a[1]) < 1e-6 && (r = r.slice(0, -1)), O(r) < 0 && r.reverse(), r;
}
function O(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let [r, i] = e[n], [a, o] = e[(n + 1) % e.length];
		t += r * o - a * i;
	}
	return t / 2;
}
function k(e) {
	let t = 0, n = 0;
	for (let r = 0; r < e.length; r++) {
		let [i, a] = e[r], [o, s] = e[(r + 1) % e.length], c = Math.hypot(o - i, s - a);
		c > t && (t = c, n = Math.atan2(s - a, o - i) * 180 / Math.PI);
	}
	return n = (n % 90 + 90) % 90, n > 45 ? n - 90 : n;
}
var A = ([e, t], n) => {
	let r = n * Math.PI / 180, i = Math.cos(r), a = Math.sin(r);
	return [e * i - t * a, e * a + t * i];
};
function j(e, t = k(e)) {
	let n = e.map((e) => A(e, -t)), r = {
		u0: Math.min(...n.map((e) => e[0])),
		u1: Math.max(...n.map((e) => e[0])),
		v0: Math.min(...n.map((e) => e[1])),
		v1: Math.max(...n.map((e) => e[1]))
	}, i = n.filter(([e, t]) => e - r.u0 > 5 && r.u1 - e > 5 && t - r.v0 > 5 && r.v1 - t > 5);
	if (i.length < 2) return {
		angle: t,
		box: r,
		court: null,
		wings: [r]
	};
	let a = Math.min(...i.map((e) => e[0])), o = Math.max(...i.map((e) => e[0])), s = Math.min(...i.map((e) => e[1])), c = Math.max(...i.map((e) => e[1]));
	if (o - a >= c - s) {
		let e = r.v1 - c > s - r.v0, n = (s + c) / 2;
		return {
			angle: t,
			box: r,
			court: e ? {
				u0: a,
				u1: o,
				v0: n,
				v1: r.v1
			} : {
				u0: a,
				u1: o,
				v0: r.v0,
				v1: n
			},
			wings: [
				e ? {
					...r,
					v1: n
				} : {
					...r,
					v0: n
				},
				{
					...r,
					u1: a
				},
				{
					...r,
					u0: o
				}
			],
			front: e ? "v0" : "v1"
		};
	}
	let l = r.u1 - o > a - r.u0, u = (a + o) / 2;
	return {
		angle: t,
		box: r,
		court: l ? {
			u0: u,
			u1: r.u1,
			v0: s,
			v1: c
		} : {
			u0: r.u0,
			u1: u,
			v0: s,
			v1: c
		},
		wings: [
			l ? {
				...r,
				u1: u
			} : {
				...r,
				u0: u
			},
			{
				...r,
				v1: s
			},
			{
				...r,
				v0: c
			}
		],
		front: l ? "u0" : "u1"
	};
}
var M = class e {
	pos = [];
	col = [];
	static L = new p(-.5, .55, .67).normalize();
	tri(t, n, r, i) {
		let a = new p().subVectors(n, t).cross(new p().subVectors(r, t)).normalize(), o = .8 + .2 * Math.max(0, a.dot(e.L));
		for (let e of [
			t,
			n,
			r
		]) this.pos.push(e.x, e.y, e.z), this.col.push(i.r * o, i.g * o, i.b * o);
	}
	quad(e, t, n, r, i) {
		this.tri(e, t, n, i), this.tri(e, n, r, i);
	}
	walls(e, t, n, r) {
		for (let i = 0; i < e.length; i++) {
			let [a, o] = e[i], [s, c] = e[(i + 1) % e.length];
			this.quad(new p(a, o, t), new p(s, c, t), new p(s, c, n), new p(a, o, n), r);
		}
	}
	cap(e, t, n) {
		let r = e.map(([e, t]) => new h(e, t));
		for (let [i, a, o] of f.triangulateShape(r, [])) this.tri(new p(e[i][0], e[i][1], t), new p(e[a][0], e[a][1], t), new p(e[o][0], e[o][1], t), n);
	}
	hip(e, t, n, r, i) {
		let a = e.u1 - e.u0, o = e.v1 - e.v0, s = Math.min(a, o) / 2, c = s * Math.tan(r * Math.PI / 180), l = (e, n, r) => {
			let [i, a] = A([e, n], t);
			return new p(i, a, r);
		}, u = l(e.u0, e.v0, n), d = l(e.u1, e.v0, n), f = l(e.u1, e.v1, n), m = l(e.u0, e.v1, n), h = a >= o, g = l(e.u0 + s, e.v0 + s, n + c), _ = h ? l(e.u1 - s, e.v0 + s, n + c) : l(e.u0 + s, e.v1 - s, n + c);
		return h ? (this.quad(u, d, _, g, i), this.tri(d, f, _, i), this.quad(f, m, g, _, i), this.tri(m, u, g, i)) : (this.tri(u, d, g, i), this.quad(d, f, _, g, i), this.tri(f, m, _, i), this.quad(m, u, g, _, i)), c;
	}
	cone(e, t, n, r) {
		let i = e.reduce((e, t) => e + t[0], 0) / e.length, a = e.reduce((e, t) => e + t[1], 0) / e.length, o = new p(i, a, t + n);
		for (let n = 0; n < e.length; n++) {
			let [i, a] = e[n], [s, c] = e[(n + 1) % e.length];
			this.tri(new p(i, a, t), new p(s, c, t), o, r);
		}
	}
	rectWalls(e, t, n, r, i) {
		this.walls([
			[e.u0, e.v0],
			[e.u1, e.v0],
			[e.u1, e.v1],
			[e.u0, e.v1]
		].map((e) => A(e, t)), n, r, i);
	}
	merlons(e, t, n, r, i, a) {
		let o = 0, s = .45;
		for (let c = 0; c < e.length; c++) {
			let [l, u] = e[c], [d, f] = e[(c + 1) % e.length], p = Math.hypot(d - l, f - u);
			if (p < 4) continue;
			let m = (d - l) / p, h = (f - u) / p, g = -h, _ = m, v = Math.floor((p - i) / (r + i)), y = (p - (v * (r + i) - i)) / 2;
			for (let e = 0; e < v; e++) {
				let c = y + e * (r + i), d = (e, t) => [l + m * e + g * t, u + h * e + _ * t], f = [
					d(c, 0),
					d(c + r, 0),
					d(c + r, s),
					d(c, s)
				];
				this.walls(f, t, t + n, a), this.cap(f, t + n, a), o++;
			}
		}
		return o;
	}
	dormers(e, t, n, r, i, a, o, s) {
		let c = Math.tan(r * Math.PI / 180), l = a === "v0" ? 1 : -1, u = a === "v0" ? e.v0 : e.v1, d = Math.min(e.u1 - e.u0, e.v1 - e.v0) / 2, f = 1.5, m = (e, n, r) => {
			let [i, a] = A([e, u + l * n], t);
			return new p(i, a, r);
		}, h = n + 1 * c, g = h + 1, _ = g + .9, v = (g - n) / c, y = (_ - n) / c, b = e.u1 - e.u0 - 2 * d - f;
		for (let t = 0; t < i; t++) {
			let n = e.u0 + d + f / 2 + (i > 1 ? b * t / (i - 1) : b / 2), r = n - l * f / 2, a = n + l * f / 2;
			this.quad(m(r, 1, h), m(a, 1, h), m(a, 1, g), m(r, 1, g), o), this.tri(m(r, 1, g), m(a, 1, g), m(n, 1, _), o), this.tri(m(r, 1, h), m(r, 1, g), m(r, v, g), o), this.tri(m(a, 1, g), m(a, 1, h), m(a, v, g), o), this.quad(m(r, 1, g), m(n, 1, _), m(n, y, _), m(r, v, g), s), this.quad(m(n, 1, _), m(a, 1, g), m(a, v, g), m(n, y, _), s);
		}
	}
	geometry() {
		let e = new d();
		return e.setAttribute("position", new u(this.pos, 3)), e.setAttribute("color", new u(this.col, 3)), e.computeVertexNormals(), e;
	}
};
function N(e, t) {
	let n = {
		u0: e.box.u0 + t,
		u1: e.box.u1 - t,
		v0: e.box.v0 + t,
		v1: e.box.v1 - t
	}, r = e.court;
	return r ? e.front === "v0" ? [
		{
			...n,
			v1: r.v0 - t
		},
		{
			...n,
			u1: r.u0 - t
		},
		{
			...n,
			u0: r.u1 + t
		}
	] : e.front === "v1" ? [
		{
			...n,
			v0: r.v1 + t
		},
		{
			...n,
			u1: r.u0 - t
		},
		{
			...n,
			u0: r.u1 + t
		}
	] : e.front === "u0" ? [
		{
			...n,
			u1: r.u0 - t
		},
		{
			...n,
			v1: r.v0 - t
		},
		{
			...n,
			v0: r.v1 + t
		}
	] : [
		{
			...n,
			u0: r.u1 + t
		},
		{
			...n,
			v1: r.v0 - t
		},
		{
			...n,
			v0: r.v1 + t
		}
	] : [n];
}
function P(e, t = 12) {
	let n = e.reduce((e, t) => e + t[0], 0) / e.length, r = e.reduce((e, t) => e + t[1], 0) / e.length, i = Math.sqrt(2 * Math.abs(O(e)) / (t * Math.sin(2 * Math.PI / t)));
	return Array.from({ length: t }, (e, a) => [n + i * Math.cos(a * 2 * Math.PI / t), r + i * Math.sin(a * 2 * Math.PI / t)]);
}
function F(i = e) {
	let u = w, d = C, f = new r(d.wall), p = new r(d.wallLight), h = new r(d.base), g = new r(d.roof), _ = n(i), v = new M(), y = new M(), b = 0;
	for (let e of i) {
		let t = D(e.ring, _);
		if (e.role === "body") {
			let e = j(t);
			b = e.angle, v.walls(t, -u.plinth, u.baseBand, h), v.walls(t, u.baseBand, u.bodyEave, f), v.cap(t, u.bodyEave, h), v.merlons(t, u.bodyEave, u.merlon, u.merlonWidth, u.merlonGap, f);
			let n = N(e, u.setBack);
			for (let t of n) v.rectWalls(t, e.angle, u.bodyEave, u.upperEave, p), y.hip(t, e.angle, u.upperEave, u.upperPitchDeg, g);
			(e.front === "v0" || e.front === "v1") && y.dormers(n[0], e.angle, u.upperEave, u.upperPitchDeg, u.dormers, e.front, p, g);
		} else if (e.role === "tower") {
			let e = P(t);
			v.walls(e, -u.plinth, u.baseBand, h), v.walls(e, u.baseBand, u.towerEave, f), y.cone(e, u.towerEave, u.towerCone, g);
		} else if (e.role === "pavilion") {
			let e = j(t), n = e.box, r = .35;
			for (let [t, i] of [
				[n.u0, n.v0],
				[n.u1 - r, n.v0],
				[n.u1 - r, n.v1 - r],
				[n.u0, n.v1 - r]
			]) v.rectWalls({
				u0: t,
				u1: t + r,
				v0: i,
				v1: i + r
			}, e.angle, -u.plinth, u.pavilionEave, h);
			y.hip({
				u0: n.u0 - .4,
				u1: n.u1 + .4,
				v0: n.v0 - .4,
				v1: n.v1 + .4
			}, e.angle, u.pavilionEave, u.roofPitchDeg, g);
		} else v.walls(t, -u.plinth, u.baseBand, h), v.walls(t, u.baseBand, u.outbuildingEave, f), y.hip(j(t).box, j(t).angle, u.outbuildingEave, u.roofPitchDeg, g);
	}
	let x = new m();
	x.name = "Castelul (Cheile Aiudului)";
	let S = () => new o({
		vertexColors: !0,
		side: 2
	}), T = () => new a({ color: d.ink }), E = 0;
	for (let [e, t] of [["walls", v], ["roofs", y]]) {
		let n = t.geometry();
		E += n.getAttribute("position").count / 3;
		let r = new l(n, S());
		r.name = e;
		let i = new s(new c(n, 25), T());
		i.name = `${e}-edges`, r.material.polygonOffset = !0, r.material.polygonOffsetFactor = 1, r.material.polygonOffsetUnits = 1, x.add(r, i);
	}
	return x.userData = {
		name: "Castelul Templul Cavalerilor (former garrison), Cheile Aiudului",
		centre_lng_lat: _,
		footprint: {
			source: t.name,
			license: t.license,
			tier: t.tier,
			credit: t.credit,
			ways: i.map((e) => e.way),
			read: t.read
		},
		heights_known: !1,
		assumed: {
			...u,
			note: "Heights, roof shapes, pitch, parapet and dormers are estimated from one photo (6 Jun 2025): OpenStreetMap has no height or levels tags here. Not a survey."
		},
		heights_source: "estimated from a photo",
		units: "metres"
	}, {
		group: x,
		centre: _,
		triangles: E,
		angle: b
	};
}
function I(e, t) {
	let n = Infinity;
	for (let r of e) {
		let e = t(r);
		if (e == null || !Number.isFinite(e)) return null;
		n = Math.min(n, e);
	}
	return Number.isFinite(n) ? n : null;
}
var L = "three:castel-chei", R = class {
	id = L;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new i();
	camera = new g();
	origin = new _();
	model;
	seated = !1;
	corners = [];
	onAdd(t, r) {
		this.map = t, this.renderer = b(t, r);
		let i = n();
		v(i, this.origin);
		let a = e.find((e) => e.role === "body");
		this.corners = [i, ...a.ring], this.model = F().group, this.model.visible = !1, this.scene.add(this.model), this.rebuild();
	}
	onRemove() {
		S(this.scene), this.scene.clear(), x(this.renderer), this.renderer = void 0;
	}
	rebuild() {
		let e = this.map;
		if (!e || !this.model) return;
		let t = I(this.corners, (t) => e.queryTerrainElevation(t));
		this.seated = t != null, this.model.visible = this.seated, t != null && this.model.position.set(0, 0, t), e.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.seated && ((this.map?.getZoom() ?? 0) < 12.5 || t.defaultProjectionData.projectionTransition > .01 || y(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { L as CASTEL_LAYER_ID, R as CastelCheiLayer };
