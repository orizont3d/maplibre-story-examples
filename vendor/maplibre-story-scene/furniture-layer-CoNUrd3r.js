import { t as e } from "./anim-clock-CcNz7O9S.js";
import { B as t, Dn as n, Fn as r, Ht as i, Ut as a, dt as o, f as s, j as c, rt as l, v as u, x as d, zt as f } from "./three.module-DNVJTf8V.js";
import { r as p, t as m } from "./layer-camera-C9k3Ox_L.js";
import { n as h, r as g } from "./renderers-BXDaajMb.js";
import { n as _ } from "./BufferGeometryUtils-CAH3mnWo.js";
var v = {
	green: 14,
	amber: 3,
	red: 13
};
function y(e) {
	let t = v, n = (e % (t.green + t.amber + t.red) + (t.green + t.amber + t.red)) % (t.green + t.amber + t.red);
	return n < t.green ? "green" : n < t.green + t.amber ? "amber" : "red";
}
var b = {
	red: ["#ff3b2f", "#3a1210"],
	amber: ["#ffb02e", "#3a2a10"],
	green: ["#36e07a", "#10301c"]
}, x = 17;
function S() {
	let e = (e) => e.rotateX(Math.PI / 2), t = [];
	for (let e = 0; e < 5; e++) t.push(new u(1.8, .035, .07).translate(0, .45, -.18 + e * .09));
	for (let e = 0; e < 3; e++) t.push(new u(1.8, .08, .03).rotateX(-.2).translate(0, .58 + e * .12, -.24 - e * .025));
	let n = _(t), i = _([
		new u(.06, .44, .5).translate(-.82, .22, -.02),
		new u(.06, .44, .5).translate(.82, .22, -.02),
		new u(.06, .5, .05).rotateX(-.2).translate(-.82, .68, -.27),
		new u(.06, .5, .05).rotateX(-.2).translate(.82, .68, -.27)
	]), a = new u(1.8, .45, .5).translate(0, .225, 0), o = new c(.28, .25, .8, 10).translate(0, .4, 0), s = _([new c(.1, .14, 4.2, 8).translate(0, 2.1, 0), new u(.32, .9, .28).translate(0, 3.6, .2)]), l = _([
		new c(.16, .18, .12, 10).translate(0, .06, 0),
		new c(.13, .13, .55, 10).translate(0, .4, 0),
		new r(.14, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, .67, 0),
		new c(.05, .05, .36, 6).rotateZ(Math.PI / 2).translate(0, .45, 0)
	]);
	return {
		bench_wood: {
			geo: e(n),
			color: "#7a4e33"
		},
		bench_frame: {
			geo: e(i),
			color: "#2e2f31"
		},
		bench_block: {
			geo: e(a),
			color: "#55565a"
		},
		waste_basket: {
			geo: e(o),
			color: "#1d1e20"
		},
		traffic_signals: {
			geo: e(s),
			color: "#2f3230"
		},
		fire_hydrant: {
			geo: e(l),
			color: "#b8342c"
		},
		lens_red: {
			geo: e(new r(.085, 10, 8).translate(0, 3.88, .36)),
			color: b.red[1]
		},
		lens_amber: {
			geo: e(new r(.085, 10, 8).translate(0, 3.6, .36)),
			color: b.amber[1]
		},
		lens_green: {
			geo: e(new r(.085, 10, 8).translate(0, 3.32, .36)),
			color: b.green[1]
		}
	};
}
var C = class {
	id = "three:furniture";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new n();
	camera = new d();
	origin = new f();
	group = new l();
	items;
	lastKey = "";
	lenses = [];
	constructor(e) {
		this.items = e;
		let n = new t("#ffffff", 1.4);
		n.position.set(-.4, -.5, 1), this.scene.add(this.group, n, new s("#ffffff", .9));
	}
	onAdd(e, t) {
		this.map = e, this.renderer = h(e, t), e.on("idle", this.rebuild), this.rebuild();
	}
	onRemove() {
		this.map?.off("idle", this.rebuild), this.clear(), g(this.renderer), this.renderer = void 0;
	}
	clear() {
		this.lenses = [];
		for (let e of [...this.group.children]) {
			this.group.remove(e);
			let t = e;
			t.geometry.dispose(), t.material.dispose();
		}
	}
	rebuild = () => {
		let e = this.map;
		if (!e || e.getZoom() < x) return;
		let t = e.getCenter(), n = `${t.lng.toFixed(4)},${t.lat.toFixed(4)},${Math.floor(e.getZoom())}`;
		if (n === this.lastKey) return;
		this.lastKey = n, this.clear();
		let r = e.getBounds(), s = p(t, this.origin), c = S(), l = /* @__PURE__ */ new Map();
		for (let t of this.items) {
			if (!r.contains([t.lng, t.lat])) continue;
			let [n, i] = s(t.lng, t.lat), a = e.queryTerrainElevation?.([t.lng, t.lat]) ?? 0, o = new f().makeTranslation(n, i, a).multiply(new f().makeRotationZ(-((t.rot ?? 0) + Math.PI))), c = t.kind === "bench" ? t.backrest === !1 ? ["bench_block"] : ["bench_wood", "bench_frame"] : t.kind === "traffic_signals" ? [
				"traffic_signals",
				"lens_red",
				"lens_amber",
				"lens_green"
			] : [t.kind];
			for (let e of c) {
				let t = l.get(e) ?? [];
				t.length < 1500 && t.push(o), l.set(e, t);
			}
		}
		for (let [e, t] of l) {
			let n = e.startsWith("lens_"), r = new o(c[e].geo, n ? new i({ color: c[e].color }) : new a({ color: c[e].color }), t.length);
			n && (r.name = e, this.lenses.push(r)), t.forEach((e, t) => r.setMatrixAt(t, e)), r.frustumCulled = !1, this.group.add(r);
		}
		for (let e of Object.keys(c)) l.has(e) || c[e].geo.dispose();
		e.triggerRepaint();
	};
	render(t, n) {
		if (!(!this.renderer || !this.map || this.map.getZoom() < x || !this.group.children.length) && !(n.defaultProjectionData.projectionTransition > .01)) {
			if (this.lenses.length) {
				let t = y(e());
				for (let e of this.lenses) {
					let n = e.name.slice(5);
					e.material.color.set(b[n][n === t ? 0 : 1]);
				}
				this.map.triggerRepaint();
			}
			m(this.renderer, this.scene, this.camera, n, this.origin);
		}
	}
};
export { C as FurnitureLayer };
