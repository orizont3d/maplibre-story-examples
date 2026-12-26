import { Dn as e, En as t, Ht as n, S as r, Vt as i, nr as a, un as o, x as s, zt as c } from "./three.module-DNVJTf8V.js";
import { i as l, r as u, t as d } from "./layer-camera-C9k3Ox_L.js";
import { n as f, r as p, t as m } from "./renderers-BXDaajMb.js";
function h(e, t) {
	let n = e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.slice(0, -1) : e;
	if (n.length < 3) return null;
	let r = 0;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], i = n[(e + 1) % n.length];
		r += t[0] * i[1] - i[0] * t[1];
	}
	let i = r > 0, a = null;
	for (let e = 0; e < n.length; e++) {
		let r = n[e], o = n[(e + 1) % n.length], s = o[0] - r[0], c = o[1] - r[1], l = Math.hypot(s, c);
		if (l < .5) continue;
		let u = Math.max(0, Math.min(1, ((t[0] - r[0]) * s + (t[1] - r[1]) * c) / (l * l))), d = r[0] + s * u, f = r[1] + c * u, p = Math.hypot(t[0] - d, t[1] - f);
		(!a || p < a.d) && (a = {
			x: d,
			y: f,
			nx: i ? c / l : -c / l,
			ny: i ? -s / l : s / l,
			wall: l,
			d: p
		});
	}
	return a && {
		x: a.x,
		y: a.y,
		nx: a.nx,
		ny: a.ny,
		wall: a.wall
	};
}
var g = .6, _ = 3.4;
function v(e, n, i) {
	let a = document.createElement("canvas"), o = a.getContext("2d"), s = "600 52px Inter, system-ui, sans-serif";
	o.font = s;
	let c = Math.min(1024, Math.ceil(o.measureText(e).width) + 48);
	a.width = c, a.height = 80, o.fillStyle = n, o.fillRect(0, 0, c, 80), o.font = s, o.fillStyle = i, o.textAlign = "center", o.textBaseline = "middle", o.fillText(e, c / 2, 42, c - 32);
	let l = new r(a);
	return l.colorSpace = t, l.anisotropy = 4, {
		tex: l,
		aspect: c / 80
	};
}
var y = class {
	id = "three:shop-signs";
	type = "custom";
	renderingMode = "3d";
	renderer;
	scene = new e();
	camera = new s();
	origin = new c();
	map;
	board;
	ink;
	constructor(e, t) {
		this.board = e, this.ink = t;
	}
	onAdd(e, t) {
		this.map = e, this.renderer = f(e, t);
	}
	onRemove() {
		m(this.scene, !0), p(this.renderer), this.renderer = void 0;
	}
	set(e, t) {
		m(this.scene, !0), this.scene.clear();
		let r = u({
			lng: e[0],
			lat: e[1]
		}, this.origin);
		for (let e of t) {
			let t = h(e.ring.map(([e, t]) => r(e, t)), r(e.at[0], e.at[1]));
			if (!t) continue;
			let { tex: s, aspect: c } = v(e.name, this.board, this.ink), l = Math.min(g * c, Math.max(1, t.wall - 1), 9), u = new i(new o(l, g), new n({
				map: s,
				transparent: !1,
				side: 0
			}));
			u.rotation.set(Math.PI / 2, 0, 0), u.rotateOnWorldAxis(new a(0, 0, 1), Math.atan2(t.ny, t.nx) + Math.PI / 2), u.position.set(t.x + t.nx * .15, t.y + t.ny * .15, _), u.frustumCulled = !1, this.scene.add(u);
		}
		this.map?.triggerRepaint();
	}
	render(e, t) {
		this.renderer && this.scene.children.length && (t.defaultProjectionData.projectionTransition > .01 || (l(this.camera, t, this.origin), d(this.renderer, this.scene, this.camera, t, this.origin)));
	}
};
export { y as ShopSignsLayer };
