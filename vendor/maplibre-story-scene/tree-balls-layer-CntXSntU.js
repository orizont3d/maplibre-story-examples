import { n as e } from "./gloss-spheres-B0h1UgJj.js";
import { B as t, D as n, Dn as r, Ut as i, dt as a, f as o, j as s, ot as c, x as l, zt as u } from "./three.module-DNVJTf8V.js";
import { r as d, t as f } from "./layer-camera-C9k3Ox_L.js";
import { n as p, r as m } from "./renderers-BXDaajMb.js";
import { t as h } from "./mirror-source-Co0lOo3A.js";
function g(e) {
	let t = [];
	for (let n of e.split(",")) {
		let [e, r] = n.trim().split(":").map((e) => e.trim());
		if (!/^#[0-9a-fA-F]{6}$/.test(e ?? "")) continue;
		let i = r === void 0 || r === "" ? 1 : Number(r);
		Number.isFinite(i) && i > 0 && t.push({
			color: e.toLowerCase(),
			share: i
		});
	}
	let n = t.reduce((e, t) => e + t.share, 0);
	return t.map((e) => ({
		color: e.color,
		share: e.share / n
	}));
}
function _(e, t) {
	let n = 2166136261;
	for (let r of [Math.round(e * 1e6), Math.round(t * 1e6)]) n ^= r | 0, n = Math.imul(n, 16777619), n ^= n >>> 13, n = Math.imul(n, 16777619);
	return (n >>> 0) % 1e5 / 1e5;
}
function v(e, t) {
	if (!e.length) return null;
	let n = 0;
	for (let r of e) if (n += r.share, t < n) return r.color;
	return e[e.length - 1].color;
}
var y = 15, b = class {
	id = "three:tree-balls";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new r();
	camera = new l();
	origin = new u();
	crowns;
	trunks;
	crownMat = new i({
		color: "#6aa84f",
		flatShading: !0
	});
	trunkMat = new i({ color: "#6b5a44" });
	look;
	tint(e) {
		this.crownMat.color.set(g(e.mix ?? "").length ? "#ffffff" : e.color);
	}
	constructor(e) {
		this.look = e, this.tint(e);
		let n = new t("#ffffff", 1.5);
		n.position.set(-.5, -.4, 1), this.scene.add(n, new o("#ffffff", .85));
	}
	setLook(e) {
		this.look = e, this.tint(e), this.rebuild();
	}
	onAdd(e, t) {
		this.map = e, this.renderer = p(e, t), e.on("idle", this.rebuild), this.rebuild();
	}
	drawMirror(e, t) {
		this.crowns && h(e, this.scene, this.mirrorCamera, t, this.origin);
	}
	mirrorCamera = new l();
	onRemove() {
		this.map?.off("idle", this.rebuild);
		for (let e of [this.crowns, this.trunks]) e?.geometry.dispose();
		this.crownMat.dispose(), this.trunkMat.dispose(), m(this.renderer), this.renderer = void 0;
	}
	rebuild = () => {
		let t = this.map;
		if (!t) return;
		for (let e of [this.crowns, this.trunks]) e && (this.scene.remove(e), e.geometry.dispose());
		if (this.crowns = this.trunks = void 0, t.getZoom() < y) {
			t.triggerRepaint();
			return;
		}
		let r = ["od:copaci"].filter((e) => t.getLayer(e)), i = [];
		for (let e of r.length ? t.queryRenderedFeatures({ layers: r }) : []) e.geometry.type === "Point" && i.push(e.geometry.coordinates);
		let o = e(i, this.look.max);
		if (!o.length) {
			t.triggerRepaint();
			return;
		}
		let l = d(t.getCenter(), this.origin), f = 2.6 * this.look.size;
		this.crowns = new a(new c(1, 0), this.crownMat, o.length), this.trunks = new a(new s(.18, .22, 1, 5).rotateX(Math.PI / 2), this.trunkMat, o.length);
		let p = new u(), m = g(this.look.mix ?? ""), h = new n();
		o.forEach(([e, n], r) => {
			let [i, a] = l(e, n), o = t.queryTerrainElevation?.([e, n]) ?? 0, s = 2.2 * this.look.size;
			this.trunks.setMatrixAt(r, p.makeTranslation(i, a, o + s / 2).multiply(new u().makeScale(this.look.size, this.look.size, s))), this.crowns.setMatrixAt(r, p.makeTranslation(i, a, o + s + f * .8).multiply(new u().makeScale(f, f, f)));
			let c = v(m, _(e, n));
			c && this.crowns.setColorAt(r, h.set(c));
		});
		for (let e of [this.crowns, this.trunks]) e.frustumCulled = !1, this.scene.add(e);
		t.triggerRepaint();
	};
	render(e, t) {
		this.renderer && this.crowns && (t.defaultProjectionData.projectionTransition > .01 || f(this.renderer, this.scene, this.camera, t, this.origin));
	}
};
export { b as TreeBallsLayer };
