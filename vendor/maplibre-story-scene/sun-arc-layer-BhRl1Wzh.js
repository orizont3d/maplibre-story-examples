import { Dn as e, En as t, Et as n, Ht as r, S as i, Vt as a, b as o, nr as s, rt as c, un as l, wt as u, x as d, zt as f } from "./three.module-DNVJTf8V.js";
import { r as p, t as m } from "./layer-camera-C9k3Ox_L.js";
import { n as h, r as g, t as _ } from "./renderers-BXDaajMb.js";
function v(e, n) {
	let r = e.label ? 168 : 128, a = document.createElement("canvas");
	a.width = 128, a.height = r;
	let o = a.getContext("2d");
	o.fillStyle = n.sun, o.beginPath(), o.arc(64, 64, 52, 0, Math.PI * 2), o.fill(), e.moon && (o.globalCompositeOperation = "destination-out", o.beginPath(), o.arc(64 - e.moon.dx * 52, 64 - e.moon.dy * 52, e.moon.r * 52, 0, Math.PI * 2), o.fill(), o.globalCompositeOperation = "source-over", o.strokeStyle = n.sun, o.lineWidth = 3, o.beginPath(), o.arc(64, 64, 52, 0, Math.PI * 2), o.stroke()), e.label && (o.font = "600 34px \"Noto Sans\", system-ui, sans-serif", o.textAlign = "center", o.textBaseline = "alphabetic", o.lineWidth = 6, o.strokeStyle = n.sky, o.strokeText(e.label, 64, r - 6), o.fillStyle = n.ink, o.fillText(e.label, 64, r - 6));
	let s = new i(a);
	return s.colorSpace = t, s;
}
var y = class {
	id = "three:sun-arc";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new e();
	camera = new d();
	origin = new f();
	arcs = new c();
	discs = new c();
	radius;
	now;
	nowKey = "";
	constructor(e, t) {
		this.radius = t, p(e, this.origin), this.scene.add(this.arcs, this.discs);
	}
	setArcs(e, t, r) {
		_(this.arcs), this.arcs.clear();
		let i = (e, t) => {
			let i = new o().setFromPoints(e.map((e) => new s(...e))), a = new u(i, new n({
				color: r,
				transparent: !0,
				opacity: t,
				depthWrite: !1
			}));
			a.frustumCulled = !1, this.arcs.add(a);
		};
		i(e, .95);
		for (let e of t) i(e, .3);
		i(Array.from({ length: 97 }, (e, t) => [
			Math.cos(t / 96 * Math.PI * 2) * this.radius,
			Math.sin(t / 96 * Math.PI * 2) * this.radius,
			.5
		]), .35), this.map?.triggerRepaint();
	}
	setDiscs(e, t) {
		_(this.discs, !0), this.discs.clear();
		for (let n of e) {
			let e = this.radius * (n.kind === "now" ? .09 : n.kind === "hour" ? .055 : .035), i = v(n, t), o = i.image.height / i.image.width, s = new a(new l(e, e * o), new r({
				map: i,
				transparent: !0,
				depthWrite: !1,
				side: 2
			}));
			s.position.set(n.at[0], n.at[1], n.at[2] - (n.label ? e * (o - 1) / 2 : 0)), s.frustumCulled = !1, this.discs.add(s);
		}
		this.map?.triggerRepaint();
	}
	setNow(e, t) {
		if (!e) {
			this.now && (this.now.visible = !1), this.map?.triggerRepaint();
			return;
		}
		let n = e.moon ? e.moon.obscured.toFixed(3) : "-";
		if (!this.now || n !== this.nowKey) {
			this.now && (_(this.now, !0), this.scene.remove(this.now));
			let i = this.radius * .09;
			this.now = new a(new l(i, i), new r({
				map: v(e, t),
				transparent: !0,
				depthWrite: !1,
				side: 2
			})), this.now.frustumCulled = !1, this.scene.add(this.now), this.nowKey = n;
		}
		this.now.visible = !0, this.now.position.set(...e.at), this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = h(e, t);
	}
	onRemove() {
		_(this.scene, !0), g(this.renderer), this.renderer = void 0;
	}
	render(e, t) {
		if (!this.renderer || !this.map || t.defaultProjectionData.projectionTransition > .01) return;
		let n = this.map.getBearing() * (Math.PI / 180), r = this.map.getPitch() * (Math.PI / 180), i = new s(-Math.sin(n) * Math.sin(r), -Math.cos(n) * Math.sin(r), Math.cos(r)), a = new s(Math.sin(n) * Math.cos(r), Math.cos(n) * Math.cos(r), Math.sin(r)).normalize();
		for (let e of [...this.discs.children, ...this.now ? [this.now] : []]) e.up.copy(a), e.lookAt(e.position.clone().add(i));
		m(this.renderer, this.scene, this.camera, t, this.origin);
	}
};
export { y as SunArcLayer };
