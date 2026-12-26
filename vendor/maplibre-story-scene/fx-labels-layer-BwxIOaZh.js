import { a as e } from "./park-grow-R130bl57.js";
import { t } from "./motion-jNm3kfKg.js";
import { t as n } from "./anim-clock-CcNz7O9S.js";
import { Dn as r, En as i, Et as a, On as o, S as s, Vt as c, Z as l, b as u, nr as d, tr as f, un as p, wt as m, x as h, zt as g } from "./three.module-DNVJTf8V.js";
import { r as _, t as v } from "./layer-camera-C9k3Ox_L.js";
import { n as y, r as b } from "./renderers-BXDaajMb.js";
import { t as x } from "./frame-cap-CHsbSzOC.js";
import { d as S } from "./park-fx-common-7Khq_Vc_.js";
var C = 640, w = 150;
function T(e, t) {
	let n = e.getContext("2d");
	if (n.clearRect(0, 0, C, w), !t.length || !t.join("")) return 0;
	let r = "600 48px Inter, \"Noto Sans\", system-ui, sans-serif", i = "400 30px Inter, \"Noto Sans\", system-ui, sans-serif";
	n.font = r;
	let a = n.measureText(t[0]).width;
	n.font = i;
	for (let e of t.slice(1)) a = Math.max(a, n.measureText(e).width);
	let o = Math.min(C, a + 48), s = t.length > 1 ? 120 : 76, c = (C - o) / 2, l = w - s;
	return n.fillStyle = "rgba(12,18,26,0.82)", n.beginPath(), n.roundRect(c, l, o, s, 18), n.fill(), n.fillStyle = "#ffffff", n.textAlign = "center", n.textBaseline = "alphabetic", n.font = r, n.fillText(t[0], C / 2, l + 56), n.font = i, n.fillStyle = "#e4ebf2", t[1] && n.fillText(t[1], C / 2, l + 100), o;
}
var E = class {
	type = "custom";
	renderingMode = "3d";
	id;
	map;
	renderer;
	scene = new r();
	camera = new h();
	origin = new g();
	toLocal;
	still = t();
	items = [];
	stalkMat = new a({
		color: "#ffffff",
		transparent: !0,
		opacity: .8,
		depthWrite: !1
	});
	fill;
	anchor;
	constructor(e, t, n, r) {
		this.id = e, this.anchor = t, this.fill = r;
		let a = new p(1, 1).translate(0, .5, 0);
		for (let e of n) {
			let t = document.createElement("canvas");
			t.width = C, t.height = w;
			let n = new s(t);
			n.colorSpace = i;
			let r = {
				uAt: { value: new d() },
				uVp: { value: new f(1, 1) },
				uA: { value: 0 }
			}, p = new o({
				transparent: !0,
				depthTest: !1,
				depthWrite: !1,
				uniforms: {
					...r,
					uTex: { value: n },
					uSize: { value: new f(C / 2, w / 2) }
				},
				vertexShader: "\n          uniform vec3 uAt; uniform vec2 uVp; uniform vec2 uSize; varying vec2 vUv;\n          void main() {\n            vec4 c = projectionMatrix * modelViewMatrix * vec4(uAt, 1.0);\n            c.xy += position.xy * uSize * 2.0 / uVp * c.w;\n            vUv = uv; gl_Position = c;\n          }",
				fragmentShader: "\n          uniform sampler2D uTex; uniform float uA; varying vec2 vUv;\n          void main() { vec4 t = texture2D(uTex, vUv); gl_FragColor = vec4(t.rgb, t.a * uA); }"
			}), h = new c(a, p);
			h.frustumCulled = !1;
			let g = new u().setAttribute("position", new l([
				0,
				0,
				0,
				0,
				0,
				1
			], 3)), _ = new m(g, this.stalkMat);
			_.frustumCulled = !1, this.scene.add(_, h), this.items.push({
				pin: e,
				canvas: t,
				tex: n,
				card: h,
				stalk: _,
				text: "",
				u: r
			});
		}
	}
	onAdd(e, t) {
		this.map = e, this.renderer = y(e, t), this.toLocal = _({
			lng: this.anchor[0],
			lat: this.anchor[1]
		}, this.origin);
	}
	onRemove() {
		for (let e of this.items) e.tex.dispose(), e.card.material.dispose(), e.stalk.geometry.dispose();
		this.stalkMat.dispose(), b(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	render(t, r) {
		if (!this.renderer || !this.toLocal || !this.map || r.defaultProjectionData.projectionTransition > .01) return;
		let i = this.fill(this.still ? 0 : n(), S(e())), a = !1, o = !1;
		this.items.forEach((e, n) => {
			let r = i[n], s = r && r.alpha > .01;
			if (e.card.visible = e.stalk.visible = !!s, !s) return;
			a = !0;
			let c = this.still || r.chars === void 0 ? Infinity : r.chars, l = c, u = r.lines.map((e) => {
				let t = e.slice(0, Math.max(0, l));
				return l -= e.length, t;
			});
			c !== Infinity && c < r.lines.join("").length && (o = !0);
			let d = u.join("\n");
			d !== e.text && (e.text = d, T(e.canvas, u), e.tex.needsUpdate = !0);
			let [f, p] = this.toLocal(e.pin.at[0], e.pin.at[1]), m = e.pin.ground ?? this.map.queryTerrainElevation?.(e.pin.at) ?? 0;
			e.u.uAt.value.set(f, p, m + e.pin.lift), e.u.uVp.value.set(t.drawingBufferWidth, t.drawingBufferHeight);
			let h = t.drawingBufferHeight / Math.max(1, this.map.getCanvas().clientHeight);
			e.card.material.uniforms.uSize.value.set(C / 2 * h, w / 2 * h), e.u.uA.value = r.alpha;
			let g = e.stalk.geometry.getAttribute("position");
			g.setXYZ(0, f, p, m), g.setXYZ(1, f, p, m + e.pin.lift), g.needsUpdate = !0;
		}), a && (this.stalkMat.opacity = .8 * Math.max(...i.map((e) => e?.alpha ?? 0)), o && x(this.map), v(this.renderer, this.scene, this.camera, r, this.origin));
	}
};
export { E as FxLabelsLayer };
