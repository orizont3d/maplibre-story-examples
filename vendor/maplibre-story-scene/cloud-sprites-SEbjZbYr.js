import { i as e } from "./clouds-BaX7fVb_.js";
import { D as t, En as n, Ht as r, S as i, Vt as a, rt as o, un as s } from "./three.module-DNVJTf8V.js";
function c(t = 256, r = 11) {
	let a = document.createElement("canvas");
	a.width = a.height = t;
	let o = a.getContext("2d");
	o.clearRect(0, 0, t, t);
	for (let n = 0; n < 14; n++) {
		let i = e(r, n, 1) * Math.PI * 2, a = e(r, n, 2) * t * .26, s = t / 2 + Math.cos(i) * a, c = t / 2 + Math.sin(i) * a * .7, l = t * (.1 + .14 * e(r, n, 3)), u = o.createRadialGradient(s, c, 0, s, c, l);
		u.addColorStop(0, "rgba(255,255,255,0.55)"), u.addColorStop(.6, "rgba(255,255,255,0.22)"), u.addColorStop(1, "rgba(255,255,255,0)"), o.fillStyle = u, o.fillRect(0, 0, t, t);
	}
	let s = new i(a);
	return s.colorSpace = n, s;
}
function l(e, t) {
	return e.onBeforeCompile = (e) => {
		Object.assign(e.uniforms, t), e.vertexShader = "varying vec2 vGroundXY;\n" + e.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n  vGroundXY = (modelMatrix * vec4(transformed, 1.0)).xy;"), e.fragmentShader = "uniform vec2 uDiscC; uniform float uDiscR; varying vec2 vGroundXY;\n" + e.fragmentShader.replace("void main() {", "void main() {\n  if (uDiscR > 0.0 && length(vGroundXY - uDiscC) > uDiscR) discard;");
	}, e.customProgramCacheKey = () => "od-cloud-shadow-disc", e;
}
function u(e, n, i = 80, c) {
	let u = new o(), d = new s(1, 1), f = new r({
		map: e,
		color: new t(n),
		transparent: !0,
		depthWrite: !1,
		side: 2,
		opacity: 1
	}), p = new r({
		map: e,
		color: 0,
		transparent: !0,
		depthWrite: !1,
		side: 2,
		opacity: 1
	}), m = [], h = [];
	for (let e = 0; e < i; e++) {
		let e = new a(d, f.clone());
		e.frustumCulled = !1, e.visible = !1, e.renderOrder = 20, u.add(e), m.push(e);
		let t = p.clone();
		c && l(t, c);
		let n = new a(d, t);
		n.frustumCulled = !1, n.visible = !1, n.renderOrder = 5, u.add(n), h.push(n);
	}
	return {
		group: u,
		set(e, t, n, r, a, o = !0) {
			for (let s = 0; s < i; s++) {
				let i = e[s], c = m[s], l = h[s];
				i ? (c.visible = o, c.material.opacity = i.opacity, c.scale.set(i.size, i.size * .7, 1), n === "z" ? (c.position.set(i.x, i.y, i.alt), c.rotation.set(0, 0, i.rotation)) : (c.position.set(i.x, i.alt, -i.y), c.rotation.set(-Math.PI / 2, 0, i.rotation)), l.visible = !!t && a > 0, t && (l.material.opacity = i.opacity * a, l.scale.copy(c.scale), n === "z" ? (l.position.set(i.x + t[0], i.y + t[1], r + 1.5), l.rotation.set(0, 0, i.rotation)) : (l.position.set(i.x + t[0], r + 1.5, -(i.y + t[1])), l.rotation.set(-Math.PI / 2, 0, i.rotation)))) : c.visible = l.visible = !1;
			}
		},
		setColor: (e) => {
			for (let t of m) t.material.color.set(e);
		},
		dispose: () => {
			d.dispose();
			for (let e of [...m, ...h]) e.material.dispose();
			e.dispose();
		}
	};
}
export { c as n, u as t };
