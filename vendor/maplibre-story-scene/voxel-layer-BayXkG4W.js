import { D as e, Dn as t, H as n, Mt as r, On as i, Vt as a, b as o, ct as s, lt as c, tr as l, x as u, y as d, zt as f } from "./three.module-DNVJTf8V.js";
import { r as p, t as m } from "./layer-camera-C9k3Ox_L.js";
import { n as h, r as g } from "./renderers-BXDaajMb.js";
import { n as _, p as v, v as y } from "./voxels-BpNalw6F.js";
var b = "\nattribute vec4 aI;   // x, y (the cell's south-west corner, local meters), the column's base, its height\nuniform float uSize;\nvarying vec3 vP; varying vec3 vN; varying vec2 vCell;\nvoid main() {\n  vec3 pos = vec3(aI.xy + position.xy * uSize, aI.z + position.z * aI.w);\n  vP = pos; vN = normal; vCell = position.xy;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);\n}", x = "\nuniform vec3 uColor; uniform float uSize; uniform float uHatch; uniform float uJoint; uniform vec2 uShade;\nvarying vec3 vP; varying vec3 vN; varying vec2 vCell;\nvoid main() {\n  bool top = vN.z > 0.5;\n  // Along the wall: x on the walls that face north or south, y on the others.\n  float along = abs(vN.x) > 0.5 ? vP.y : vP.x;\n  vec3 c = top ? uColor : uColor * (abs(vN.x) > 0.5 ? uShade.x : uShade.y);\n  // The joints: the cell's outline on the top, every cube's edge on the walls. Derivatives outside the branches.\n  vec2 q = top ? vCell : vec2(fract(along / uSize), fract(vP.z / uSize));\n  vec2 w = max(fwidth(top ? vCell : vec2(along, vP.z) / uSize) * 1.2, vec2(1e-4));\n  vec2 e = min(q, 1.0 - q);\n  float line = 1.0 - min(smoothstep(0.0, w.x, e.x), smoothstep(0.0, w.y, e.y));\n  // Unknown: diagonal stripes, three to a cube, on every face.\n  float s = top ? (vP.x + vP.y) : (along + vP.z);\n  float stripe = step(0.5, fract(s / (uSize * 0.3334)));\n  c = mix(c, c * 0.62, uHatch * stripe);\n  c = mix(c, c * uJoint, line);\n  gl_FragColor = vec4(c, 1.0);\n}";
function S() {
	let e = [
		[[
			0,
			0,
			1
		], [
			[
				0,
				0,
				1
			],
			[
				1,
				0,
				1
			],
			[
				1,
				1,
				1
			],
			[
				0,
				1,
				1
			]
		]],
		[[
			1,
			0,
			0
		], [
			[
				1,
				0,
				0
			],
			[
				1,
				1,
				0
			],
			[
				1,
				1,
				1
			],
			[
				1,
				0,
				1
			]
		]],
		[[
			-1,
			0,
			0
		], [
			[
				0,
				1,
				0
			],
			[
				0,
				0,
				0
			],
			[
				0,
				0,
				1
			],
			[
				0,
				1,
				1
			]
		]],
		[[
			0,
			1,
			0
		], [
			[
				1,
				1,
				0
			],
			[
				0,
				1,
				0
			],
			[
				0,
				1,
				1
			],
			[
				1,
				1,
				1
			]
		]],
		[[
			0,
			-1,
			0
		], [
			[
				0,
				0,
				0
			],
			[
				1,
				0,
				0
			],
			[
				1,
				0,
				1
			],
			[
				0,
				0,
				1
			]
		]]
	], t = [], n = [], r = [];
	e.forEach(([e, i], a) => {
		for (let r of i) t.push(...r), n.push(...e);
		r.push(a * 4, a * 4 + 1, a * 4 + 2, a * 4, a * 4 + 2, a * 4 + 3);
	});
	let i = new o();
	return i.setAttribute("position", new d(new Float32Array(t), 3)), i.setAttribute("normal", new d(new Float32Array(n), 3)), i.setIndex(r), i;
}
var C = (t) => {
	let n = new e();
	return n.setStyle(t, r), n;
}, w = class {
	id;
	type = "custom";
	renderingMode = "3d";
	map;
	renderer;
	scene = new t();
	camera = new u();
	origin = new f();
	toLocal;
	template;
	parts = /* @__PURE__ */ new Map();
	key = "";
	counts = null;
	size = 0;
	warned = !1;
	ok = !0;
	onView;
	chunksAt;
	look;
	constructor(e, t, n, r) {
		this.id = e, this.chunksAt = n, this.look = r, this.toLocal = p(t, this.origin);
	}
	set(e, t) {
		this.chunksAt = e, this.look = t, this.key = "";
		for (let [e, n] of this.parts) n.mat.uniforms.uColor.value = C(t.colors[e]);
		this.map?.triggerRepaint();
	}
	onAdd(e, t) {
		this.map = e;
		try {
			this.renderer = h(e, t);
		} catch {
			this.ok = !1;
			return;
		}
		this.template = S();
		for (let e of _) {
			let t = new c();
			t.setAttribute("position", this.template.getAttribute("position")), t.setAttribute("normal", this.template.getAttribute("normal")), t.setIndex(this.template.getIndex()), t.instanceCount = 0;
			let n = new i({
				vertexShader: b,
				fragmentShader: x,
				side: 2,
				depthWrite: !0,
				uniforms: {
					uSize: { value: 10 },
					uColor: { value: C(this.look.colors[e]) },
					uHatch: { value: +(e === "unknown") },
					uJoint: { value: e === "terrain" ? .9 : .72 },
					uShade: { value: new l(.86, .72) }
				}
			}), r = new a(t, n);
			r.frustumCulled = !1, r.visible = !1, this.scene.add(r), this.parts.set(e, {
				mesh: r,
				geo: t,
				mat: n,
				array: /* @__PURE__ */ new Float32Array()
			});
		}
		this.key = "";
	}
	onRemove() {
		for (let e of this.parts.values()) this.scene.remove(e.mesh), e.geo.dispose(), e.mat.dispose();
		this.parts.clear(), this.template?.dispose(), this.template = void 0, g(this.renderer), this.renderer = void 0, this.map = void 0;
	}
	fill(e) {
		let t = e.getCenter(), [r, i] = this.toLocal(t.lng, t.lat), a = this.chunksAt(r, i, e.getZoom());
		if (a.key !== this.key) {
			this.key = a.key, this.size = a.size;
			for (let [e, t] of this.parts) {
				let r = v(a.chunks, e, t.array);
				if (r.array !== t.array) {
					t.array = r.array;
					let e = new s(r.array, 4);
					e.setUsage(n), t.geo.dispose(), t.geo.setAttribute("aI", e);
				} else {
					let e = t.geo.getAttribute("aI");
					e.clearUpdateRanges(), e.addUpdateRange(0, r.count * 4), e.needsUpdate = !0;
				}
				t.geo.instanceCount = r.count, t.mesh.visible = r.count > 0, t.mat.uniforms.uSize.value = a.size;
			}
			this.counts = y(a.chunks), this.onView?.(a.size, this.counts);
		}
	}
	stats() {
		return this.counts ? {
			size: this.size,
			...this.counts,
			draws: [...this.parts.values()].filter((e) => e.mesh.visible).length
		} : null;
	}
	render(e, t) {
		if (this.renderer && this.ok && this.map) {
			if (t.defaultProjectionData.projectionTransition > .01) this.warned || (this.warned = !0, console.info("voxels: not drawn while the globe projection is on"));
			else try {
				this.fill(this.map), m(this.renderer, this.scene, this.camera, t, this.origin);
			} catch {
				this.ok = !1;
			}
		}
	}
};
export { w as VoxelLayer };
