import { i as e, l as t, n, r, s as i, t as a } from "./stadium-BDySsaLt.js";
import { B as o, D as s, Dn as c, En as l, Hn as u, Ht as d, S as f, Tn as p, Vt as m, at as h, j as g, qt as _, rt as v, tr as y, un as b, v as x, x as S, xt as C, zt as w } from "./three.module-DNVJTf8V.js";
import { r as T, t as E } from "./layer-camera-C9k3Ox_L.js";
import { n as D, r as O } from "./renderers-BXDaajMb.js";
var k = 64, A = /* @__PURE__ */ new Map();
function j(e = "") {
	let t = A.get(e);
	if (t) return t;
	let [n, r] = e ? [e, new s(e).offsetHSL(0, 0, .03).getStyle()] : ["#2f9b4c", "#38ad57"], i = document.createElement("canvas");
	i.width = 512, i.height = 332;
	let a = i.getContext("2d");
	for (let e = 0; e < 12; e++) a.fillStyle = e % 2 ? n : r, a.fillRect(e * i.width / 12, 0, i.width / 12 + 1, i.height);
	a.strokeStyle = "rgba(255,255,255,0.9)", a.lineWidth = 3, a.strokeRect(10, 10, i.width - 20, i.height - 20), a.beginPath(), a.moveTo(i.width / 2, 10), a.lineTo(i.width / 2, i.height - 10), a.stroke(), a.beginPath(), a.arc(i.width / 2, i.height / 2, 44, 0, Math.PI * 2), a.stroke(), a.strokeRect(10, i.height / 2 - 80, 80, 160), a.strokeRect(i.width - 90, i.height / 2 - 80, 80, 160);
	let o = new f(i);
	return o.colorSpace = l, o.anisotropy = 4, A.set(e, o), o;
}
var M = (e, n) => new C(e.map(([e, r]) => new y(t(e, n), r)), k).rotateX(Math.PI / 2), N = class {
	id = "three:stadiums";
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new c();
	camera = new S();
	origin = new w();
	toLocal;
	items = [];
	stadiums;
	look;
	constructor(e, t) {
		this.stadiums = e, this.look = t, this.scene.add(new h("#dfe9ff", "#2a3040", 1.6));
		let n = new o("#ffffff", 2.2);
		n.position.set(160, 120, 260), this.scene.add(n);
	}
	setLook(e) {
		this.look = e, this.toLocal && this.build(), this.map?.triggerRepaint();
	}
	clear() {
		for (let e of this.items) this.scene.remove(e.group), e.group.traverse((e) => {
			let t = e;
			t.isMesh && (t.geometry.dispose(), t.material.dispose());
		});
		this.items = [];
	}
	build() {
		this.clear();
		let o = this.look, c = new s(o.color), l = new s(o.seat), f = Math.min(1, Math.max(0, o.glow));
		for (let h of this.stadiums) {
			let y = i(h, o);
			if (!y || !this.toLocal) continue;
			let S = new v(), C = new m(M(a, y.depth), new _({
				color: c,
				roughness: .7,
				metalness: .1,
				emissive: c,
				emissiveIntensity: .6 * f,
				side: 2
			}));
			S.add(C);
			let w = new m(M(e, y.depth), new _({
				color: l,
				roughness: .55,
				emissive: l,
				emissiveIntensity: .5 * f,
				side: 2
			}));
			w.position.z = .6, S.add(w);
			let T = t(r.inner, y.depth);
			if (o.roof) {
				let e = new m(new p(T, r.outer, k), new _({
					color: c,
					transparent: !0,
					opacity: Math.min(1, Math.max(.1, o.roofOpacity)),
					roughness: .3,
					emissive: c,
					emissiveIntensity: .7 * f,
					side: 2,
					depthWrite: !1
				}));
				e.position.z = r.y, S.add(e);
			}
			if (o.rim) {
				let e = new m(new u(T, r.rim, 8, 96), new d({ color: c.clone().lerp(new s("#ffffff"), .5) }));
				e.position.z = r.y, S.add(e);
			}
			if (o.masts) {
				let e = new _({
					color: "#9aa6bb",
					metalness: .6,
					roughness: .4
				});
				for (let [t, n] of [
					[-122, -92],
					[122, -92],
					[-122, 92],
					[122, 92]
				]) {
					let r = new m(new g(1.6, 2.4, 78, 8).rotateX(Math.PI / 2), e.clone());
					r.position.set(t, n, 39), S.add(r);
					let i = new m(new x(14, 3, 8), new d({ color: "#fff6d8" }));
					i.position.set(t * .97, n * .97, 80), i.rotation.z = Math.atan2(n, t) + Math.PI / 2, S.add(i);
				}
			}
			let E = new m(new b(y.pitch[0] / y.sx, y.pitch[1] / y.sz), new _({
				map: j(o.grass ?? ""),
				roughness: .9,
				emissive: "#ffffff",
				emissiveMap: j(o.grass ?? ""),
				emissiveIntensity: .35 * f
			}));
			E.position.z = n.y, S.add(E);
			let [D, O] = this.toLocal(y.center[0], y.center[1]);
			S.position.set(D, O, 0), S.rotation.z = y.rotation, S.scale.set(y.sx, y.sz, y.sy), this.scene.add(S), this.items.push({
				place: y,
				group: S
			});
		}
	}
	onAdd(e, t) {
		this.map = e, this.renderer = D(e, t);
		let n = this.stadiums.map((e) => i(e, this.look)).find((e) => !!e);
		n && (this.toLocal = T({
			lng: n.center[0],
			lat: n.center[1]
		}, this.origin), this.build());
	}
	onRemove() {
		this.clear(), O(this.renderer), this.renderer = void 0, this.map = void 0, this.toLocal = void 0;
	}
	render(e, t) {
		if (this.renderer && this.items.length && !(t.defaultProjectionData.projectionTransition > .01)) {
			for (let e of this.items) e.group.position.z = this.map?.queryTerrainElevation?.(e.place.center) ?? 0;
			E(this.renderer, this.scene, this.camera, t, this.origin);
		}
	}
};
export { N as StadiumsLayer };
