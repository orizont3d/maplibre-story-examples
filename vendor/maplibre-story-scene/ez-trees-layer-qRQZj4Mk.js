import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { n as t, r as n } from "./reveal-FrMYwjJh.js";
import { i as r, o as i, p as a, r as o } from "./ez-trees-B1N_HW6N.js";
import { i as s, n as c, r as l, t as u } from "./tree-species-CP6giKpo.js";
import { t as d } from "./motion-jNm3kfKg.js";
import { n as f, t as p } from "./anim-clock-CYCznRoQ.js";
import { a as m, i as h, n as g, r as _, t as v } from "./tree-lod-B7-bAm81.js";
import { n as y } from "./tree-thumbs-BU9YiJwr.js";
import { r as b, t as x } from "./tree-season-dance-BIeKsIRE.js";
import { At as ee, B as S, D as C, Dn as w, En as T, Gt as te, Ht as ne, K as E, S as re, Ut as D, Vt as O, Z as ie, _ as ae, at as oe, b as k, ct as se, dt as A, f as ce, hn as j, j as le, kt as ue, nr as M, or as de, qt as fe, rr as pe, rt as me, sn as he, tr as ge, x as _e, y as N, zt as P } from "./three.module-DNVJTf8V.js";
import { i as F, r as ve, t as ye } from "./layer-camera-Bt6SLn8n.js";
import { t as be } from "./frame-cap-iHRzfy7X.js";
import { t as xe } from "./gpu-timer-4IA-aSEY.js";
import { n as Se, t as Ce } from "./shared-renderer-DnoR1BII.js";
import { t as we } from "./mirror-source-8snVjimD.js";
var Te = (e, t) => ({
	u: 0,
	v: e / t,
	w: 1,
	h: 1 / t
}), Ee = (e) => ({
	width: 512,
	height: 256 * e
});
function De(e = .7) {
	let t = [], n = [], r = [], i = (e, i) => {
		let a = t.length / 3;
		e.forEach((e) => t.push(...e)), i.forEach((e) => n.push(...e)), r.push(a, a + 1, a + 2, a, a + 2, a + 3);
	}, a = [
		[0, 0],
		[.5, 0],
		[.5, 1],
		[0, 1]
	];
	i([
		[
			-.5,
			0,
			0
		],
		[
			.5,
			0,
			0
		],
		[
			.5,
			0,
			1
		],
		[
			-.5,
			0,
			1
		]
	], a), i([
		[
			0,
			-.5,
			0
		],
		[
			0,
			.5,
			0
		],
		[
			0,
			.5,
			1
		],
		[
			0,
			-.5,
			1
		]
	], a), i([
		[
			-.5,
			-.5,
			e
		],
		[
			.5,
			-.5,
			e
		],
		[
			.5,
			.5,
			e
		],
		[
			-.5,
			.5,
			e
		]
	], [
		[.5, 0],
		[1, 0],
		[1, 1],
		[.5, 1]
	]);
	let o = new k();
	return o.setAttribute("position", new ie(t, 3)), o.setAttribute("uv", new ie(n, 2)), o.setIndex(r), o.computeVertexNormals(), o;
}
function Oe(e, t) {
	let n = new ae();
	for (let r of [e, t]) r.boundingBox || r.computeBoundingBox(), n.union(r.boundingBox);
	return Math.max(.05, Math.abs(n.min.x), Math.abs(n.max.x), Math.abs(n.min.y), Math.abs(n.max.y));
}
function ke(e) {
	let t = new ne({
		map: e,
		alphaTest: .5,
		side: 2
	});
	return t.onBeforeCompile = (e) => {
		e.vertexShader = "attribute vec4 aCell;\n" + e.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\n#ifdef USE_MAP\n  vMapUv = aCell.xy + uv * aCell.zw;\n#endif");
	}, t.customProgramCacheKey = () => "tree-card", t;
}
function Ae(e, t, n, r, i, a, o = {
	lift: 0,
	fill: 1
}) {
	let s = new w();
	if (a) s.add(a.sun.clone(), a.ambient.clone(), a.hemi.clone());
	else {
		let e = new S("#ffffff", 1);
		e.position.set(-.4, -.5, 1), s.add(e, new ce("#dfe6ff", .85));
	}
	let c = new D({ color: r.bark }), l = new D({
		color: r.leaf,
		side: 2,
		alphaTest: .5,
		map: i
	});
	l.onBeforeCompile = (e) => {
		e.uniforms.uLift = { value: o.lift }, e.uniforms.uFill = { value: o.fill }, e.vertexShader = "attribute float aAo;\nvarying float vAo;\n" + e.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vAo = aAo;"), e.fragmentShader = "uniform float uLift;\nuniform float uFill;\nvarying float vAo;\n" + e.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n  diffuseColor.rgb *= vAo + (1.0 - vAo) * 0.8 * uLift;").replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n  reflectedLight.indirectDiffuse += diffuseColor.rgb * 0.8 * uLift * uFill;");
	}, l.customProgramCacheKey = () => "tree-card-bake-leaf-ao-lift";
	let u = new he(-1, 1, 1, 0, -10, 10);
	t.scissorTest = !0, e.setRenderTarget(t), e.setClearColor(0, 0), n.forEach((n, i) => {
		c.color.set(n.barkCol ?? r.bark), l.color.set(n.leaf ?? r.leaf);
		let a = new O(n.bark, c), o = new O(n.leaves, l);
		s.add(a, o);
		for (let r of ["side", "top"]) {
			let a = r === "side" ? 0 : 256, o = i * 256;
			t.viewport.set(a, o, 256, 256), t.scissor.set(a, o, 256, 256), e.setRenderTarget(t), e.clear(!0, !0, !1), r === "side" ? (u.left = -n.hw, u.right = n.hw, u.top = 1, u.bottom = 0, u.position.set(0, -5, 0), u.up.set(0, 0, 1)) : (u.left = -n.hw, u.right = n.hw, u.top = n.hw, u.bottom = -n.hw, u.position.set(0, 0, 5), u.up.set(0, 1, 0)), u.lookAt(0, 0, 0), u.updateProjectionMatrix(), u.updateMatrixWorld(), e.render(s, u);
		}
		s.remove(a, o);
	}), t.scissorTest = !1, t.viewport.set(0, 0, t.width, t.height), t.scissor.set(0, 0, t.width, t.height), e.setRenderTarget(null), c.dispose(), l.dispose();
}
var je = class {
	m_w = 123456789;
	m_z = 987654321;
	mask = 4294967295;
	constructor(e) {
		this.m_w = 123456789 + e & this.mask, this.m_z = 987654321 - e & this.mask;
	}
	random(e = 1, t = 0) {
		this.m_z = 36969 * (this.m_z & 65535) + (this.m_z >> 16) & this.mask, this.m_w = 18e3 * (this.m_w & 65535) + (this.m_w >> 16) & this.mask;
		let n = (this.m_z << 16) + (this.m_w & 65535) >>> 0;
		return n /= 4294967296, (e - t) * n + t;
	}
}, I = class {
	constructor(e = new M(), t = new E(), n = 0, r = 0, i = 0, a = 0, o = 0) {
		this.origin = e.clone(), this.orientation = t.clone(), this.length = n, this.radius = r, this.level = i, this.sectionCount = a, this.segmentCount = o;
	}
}, Me = {
	Birch: "birch",
	Oak: "oak",
	Pine: "pine",
	Willow: "willow"
}, Ne = {
	Single: "single",
	Double: "double"
}, Pe = {
	Ash: "ash",
	Aspen: "aspen",
	Pine: "pine",
	Oak: "oak"
}, L = {
	Deciduous: "deciduous",
	Evergreen: "evergreen"
}, Fe = class {
	constructor() {
		this.seed = 0, this.type = L.Deciduous, this.bark = {
			type: Me.Oak,
			tint: 16777215,
			flatShading: !1,
			textured: !0,
			textureScale: {
				x: 1,
				y: 1
			}
		}, this.branch = {
			levels: 3,
			angle: {
				1: 70,
				2: 60,
				3: 60
			},
			children: {
				0: 7,
				1: 7,
				2: 5
			},
			force: {
				direction: {
					x: 0,
					y: 1,
					z: 0
				},
				strength: .01
			},
			gnarliness: {
				0: .15,
				1: .2,
				2: .3,
				3: .02
			},
			length: {
				0: 20,
				1: 20,
				2: 10,
				3: 1
			},
			radius: {
				0: 1.5,
				1: .7,
				2: .7,
				3: .7
			},
			sections: {
				0: 12,
				1: 10,
				2: 8,
				3: 6
			},
			segments: {
				0: 8,
				1: 6,
				2: 4,
				3: 3
			},
			start: {
				1: .4,
				2: .3,
				3: .3
			},
			taper: {
				0: .7,
				1: .7,
				2: .7,
				3: .7
			},
			twist: {
				0: 0,
				1: 0,
				2: 0,
				3: 0
			}
		}, this.leaves = {
			type: Pe.Oak,
			billboard: Ne.Double,
			angle: 10,
			count: 1,
			start: 0,
			size: 2.5,
			sizeVariance: .7,
			tint: 16777215,
			alphaTest: .5
		}, this.trellis = {
			enabled: !1,
			position: {
				x: 0,
				y: 0,
				z: -2
			},
			width: 10,
			height: 20,
			spacing: 2,
			force: {
				strength: .02,
				maxDistance: 3,
				falloff: 1
			},
			cylinderRadius: .05,
			visible: !0,
			color: 9127187
		};
	}
	copy(e, t = this) {
		for (let n in e) e.hasOwnProperty(n) && t.hasOwnProperty(n) && (typeof e[n] == "object" && e[n] !== null ? this.copy(e[n], t[n]) : t[n] = e[n]);
	}
}, Ie = class extends me {
	constructor(e) {
		super(), this.name = "Trellis", this.options = e, this.material = null, this.hCylinderGeo = null, this.vCylinderGeo = null;
	}
	generate() {
		let e = this.options;
		this.dispose(), this.material = new fe({
			color: e.color,
			roughness: .8
		}), this.hCylinderGeo = new le(e.cylinderRadius, e.cylinderRadius, e.width, 8), this.hCylinderGeo.rotateZ(Math.PI / 2), this.vCylinderGeo = new le(e.cylinderRadius, e.cylinderRadius, e.height, 8);
		let t = Math.floor(e.height / e.spacing) + 1;
		for (let n = 0; n < t; n++) {
			let t = n * e.spacing, r = new O(this.hCylinderGeo, this.material);
			r.position.set(e.position.x, e.position.y + t, e.position.z), this.add(r);
		}
		let n = Math.floor(e.width / e.spacing) + 1;
		for (let t = 0; t < n; t++) {
			let n = -e.width / 2 + t * e.spacing, r = new O(this.vCylinderGeo, this.material);
			r.position.set(e.position.x + n, e.position.y + e.height / 2, e.position.z), this.add(r);
		}
	}
	getNearestPoint(e) {
		let t = this.options, n = t.position.x, r = t.position.y, i = t.position.z, a = n - t.width / 2, o = n + t.width / 2, s = r, c = r + t.height, l = Math.max(a, Math.min(o, e.x)), u = Math.max(s, Math.min(c, e.y)), d = Math.round((u - s) / t.spacing) * t.spacing + s, f = Math.max(s, Math.min(c, d)), p = Math.round((l - a) / t.spacing) * t.spacing + a, m = Math.max(a, Math.min(o, p)), h = new M(l, f, i), g = new M(m, u, i);
		return e.distanceTo(h) < e.distanceTo(g) ? h : g;
	}
	dispose() {
		this.children.forEach((e) => {
			e.geometry &&= null;
		}), this.clear(), this.hCylinderGeo &&= (this.hCylinderGeo.dispose(), null), this.vCylinderGeo &&= (this.vCylinderGeo.dispose(), null), this.material &&= (this.material.dispose(), null);
	}
}, R = () => null, Le = () => null, Re = class extends me {
	rng;
	options;
	branchQueue = [];
	constructor(e = new Fe()) {
		super(), this.name = "Tree", this.branchesMesh = new O(), this.leavesMesh = new O(), this.trellisMesh = null, this.add(this.branchesMesh), this.add(this.leavesMesh), this.options = e;
	}
	update(e) {
		let t = this.leavesMesh.material.userData.shader;
		t && (t.uniforms.uTime.value = e);
	}
	loadPreset() {
		throw Error("ez-tree (vendored): no preset index; pass the preset JSON to loadFromJson");
	}
	loadFromJson(e) {
		this.options.copy(e), this.generate();
	}
	generate() {
		for (this.branches = {
			verts: [],
			normals: [],
			indices: [],
			uvs: [],
			windFactor: []
		}, this.leaves = {
			verts: [],
			normals: [],
			indices: [],
			uvs: []
		}, this.rng = new je(this.options.seed), this.branchQueue.push(new I(new M(), new E(), this.options.branch.length[0], this.options.branch.radius[0], 0, this.options.branch.sections[0], this.options.branch.segments[0])); this.branchQueue.length > 0;) {
			let e = this.branchQueue.shift();
			this.generateBranch(e);
		}
		this.createBranchesGeometry(), this.createLeavesGeometry(), this.createTrellis();
	}
	generateBranch(e) {
		let t = this.branches.verts.length / 3, n = e.orientation.clone(), r = e.origin.clone(), i = e.length / e.sectionCount / (this.options.type === "Deciduous" ? this.options.branch.levels - 1 : 1), a = [];
		for (let t = 0; t <= e.sectionCount; t++) {
			let o = e.radius;
			t === e.sectionCount && e.level === this.options.branch.levels ? o = .001 : this.options.type === L.Deciduous ? o *= 1 - this.options.branch.taper[e.level] * (t / e.sectionCount) : this.options.type === L.Evergreen && (o *= 1 - t / e.sectionCount);
			let s;
			for (let i = 0; i < e.segmentCount; i++) {
				let a = 2 * Math.PI * i / e.segmentCount, c = new M(Math.cos(a), 0, Math.sin(a)).multiplyScalar(o).applyEuler(n).add(r), l = new M(Math.cos(a), 0, Math.sin(a)).applyEuler(n).normalize(), u = new ge(i / e.segmentCount, t % 2 == 0 ? 0 : 1);
				this.branches.verts.push(...Object.values(c)), this.branches.normals.push(...Object.values(l)), this.branches.uvs.push(...Object.values(u)), i === 0 && (s = {
					vertex: c,
					normal: l,
					uv: u
				});
			}
			this.branches.verts.push(...Object.values(s.vertex)), this.branches.normals.push(...Object.values(s.normal)), this.branches.uvs.push(1, s.uv.y), a.push({
				origin: r.clone(),
				orientation: n.clone(),
				radius: o
			}), r.add(new M(0, i, 0).applyEuler(n));
			let c = Math.max(1, 1 / Math.sqrt(o)) * this.options.branch.gnarliness[e.level];
			n.x += this.rng.random(c, -c), n.z += this.rng.random(c, -c);
			let l = new j().setFromEuler(n), u = new j().setFromAxisAngle(new M(0, 1, 0), this.options.branch.twist[e.level]), d = new j().setFromUnitVectors(new M(0, 1, 0), new M().copy(this.options.branch.force.direction));
			if (l.multiply(u), l.rotateTowards(d, this.options.branch.force.strength / o), this.options.trellis.enabled) {
				let e = this.calculateTrellisForce(r, o);
				if (e) {
					let t = new j().setFromUnitVectors(new M(0, 1, 0), e.direction);
					l.rotateTowards(t, e.strength);
				}
			}
			n.setFromQuaternion(l);
		}
		if (this.generateBranchIndices(t, e), this.options.type === "deciduous") {
			let t = a[a.length - 1];
			e.level < this.options.branch.levels ? this.branchQueue.push(new I(t.origin, t.orientation, this.options.branch.length[e.level + 1], t.radius, e.level + 1, e.sectionCount, e.segmentCount)) : this.generateLeaf(t.origin, t.orientation);
		}
		e.level === this.options.branch.levels ? this.generateLeaves(a) : e.level < this.options.branch.levels && this.generateChildBranches(this.options.branch.children[e.level], e.level + 1, a);
	}
	generateChildBranches(e, t, n) {
		let r = this.rng.random();
		for (let i = 0; i < e; i++) {
			let a = this.rng.random(1, this.options.branch.start[t]), o = Math.floor(a * (n.length - 1)), s, c;
			s = n[o], c = o === n.length - 1 ? s : n[o + 1];
			let l = (a - o / (n.length - 1)) / (1 / (n.length - 1)), u = new M().lerpVectors(s.origin, c.origin, l), d = this.options.branch.radius[t] * ((1 - l) * s.radius + l * c.radius), f = new j().setFromEuler(s.orientation), p = new j().setFromEuler(c.orientation), m = new E().setFromQuaternion(p.slerp(f, l)), h = 2 * Math.PI * (r + i / e), g = new j().setFromAxisAngle(new M(1, 0, 0), this.options.branch.angle[t] / (180 / Math.PI)), _ = new j().setFromAxisAngle(new M(0, 1, 0), h), v = new j().setFromEuler(m), y = new E().setFromQuaternion(v.multiply(_.multiply(g))), b = this.options.branch.length[t] * (this.options.type === L.Evergreen ? 1 - a : 1);
			this.branchQueue.push(new I(u, y, b, d, t, this.options.branch.sections[t], this.options.branch.segments[t]));
		}
	}
	generateLeaves(e) {
		let t = this.rng.random();
		for (let n = 0; n < this.options.leaves.count; n++) {
			let r = this.rng.random(1, this.options.leaves.start), i = Math.floor(r * (e.length - 1)), a, o;
			a = e[i], o = i === e.length - 1 ? a : e[i + 1];
			let s = (r - i / (e.length - 1)) / (1 / (e.length - 1)), c = new M().lerpVectors(a.origin, o.origin, s), l = new j().setFromEuler(a.orientation), u = new j().setFromEuler(o.orientation), d = new E().setFromQuaternion(u.slerp(l, s)), f = 2 * Math.PI * (t + n / this.options.leaves.count), p = new j().setFromAxisAngle(new M(1, 0, 0), this.options.leaves.angle / (180 / Math.PI)), m = new j().setFromAxisAngle(new M(0, 1, 0), f), h = new j().setFromEuler(d), g = new E().setFromQuaternion(h.multiply(m.multiply(p)));
			this.generateLeaf(c, g);
		}
	}
	generateLeaf(e, t) {
		let n = this.leaves.verts.length / 3, r = this.options.leaves.size * (1 + this.rng.random(this.options.leaves.sizeVariance, -this.options.leaves.sizeVariance)), i = r, a = r, o = (r) => {
			let o = [
				new M(-i / 2, a, 0),
				new M(-i / 2, 0, 0),
				new M(i / 2, 0, 0),
				new M(i / 2, a, 0)
			].map((n) => n.applyEuler(new E(0, r, 0)).applyEuler(t).add(e));
			this.leaves.verts.push(o[0].x, o[0].y, o[0].z, o[1].x, o[1].y, o[1].z, o[2].x, o[2].y, o[2].z, o[3].x, o[3].y, o[3].z);
			let s = new M(0, 0, 1).applyEuler(t);
			this.leaves.normals.push(s.x, s.y, s.z, s.x, s.y, s.z, s.x, s.y, s.z, s.x, s.y, s.z), this.leaves.uvs.push(0, 1, 0, 0, 1, 0, 1, 1), this.leaves.indices.push(n, n + 1, n + 2, n, n + 2, n + 3), n += 4;
		};
		o(0), this.options.leaves.billboard === Ne.Double && o(Math.PI / 2);
	}
	generateBranchIndices(e, t) {
		let n, r, i, a, o = t.segmentCount + 1;
		for (let s = 0; s < t.sectionCount; s++) for (let c = 0; c < t.segmentCount; c++) n = e + s * o + c, r = e + s * o + (c + 1), i = n + o, a = r + o, this.branches.indices.push(n, i, r, r, i, a);
	}
	createBranchesGeometry() {
		let e = new k();
		e.setAttribute("position", new N(new Float32Array(this.branches.verts), 3)), e.setAttribute("normal", new N(new Float32Array(this.branches.normals), 3)), e.setAttribute("uv", new N(new Float32Array(this.branches.uvs), 2)), e.setIndex(new N(new Uint16Array(this.branches.indices), 1)), e.computeBoundingSphere();
		let t = new te({
			name: "branches",
			flatShading: this.options.bark.flatShading,
			color: new C(this.options.bark.tint)
		});
		this.options.bark.textured && (t.aoMap = R(this.options.bark.type, "ao", this.options.bark.textureScale), t.map = R(this.options.bark.type, "color", this.options.bark.textureScale), t.normalMap = R(this.options.bark.type, "normal", this.options.bark.textureScale), t.roughnessMap = R(this.options.bark.type, "roughness", this.options.bark.textureScale)), this.branchesMesh.geometry.dispose(), this.branchesMesh.geometry = e, this.branchesMesh.material.dispose(), this.branchesMesh.material = t, this.branchesMesh.castShadow = !0, this.branchesMesh.receiveShadow = !0;
	}
	createLeavesGeometry() {
		let e = new k();
		e.setAttribute("position", new N(new Float32Array(this.leaves.verts), 3)), e.setAttribute("uv", new N(new Float32Array(this.leaves.uvs), 2)), e.setIndex(new N(new Uint16Array(this.leaves.indices), 1)), e.computeVertexNormals(), e.computeBoundingSphere();
		let t = new te({
			name: "leaves",
			map: Le(this.options.leaves.type),
			color: new C(this.options.leaves.tint),
			side: 2,
			alphaTest: this.options.leaves.alphaTest,
			dithering: !0
		});
		t.onBeforeCompile = (e) => {
			e.uniforms.uTime = { value: 0 }, e.uniforms.uWindStrength = { value: new M(.5, 0, .5) }, e.uniforms.uWindFrequency = { value: .5 }, e.uniforms.uWindScale = { value: 70 }, e.vertexShader = "\n        uniform float uTime;\n        uniform vec3 uWindStrength;\n        uniform float uWindFrequency;\n        uniform float uWindScale;\n        " + e.vertexShader, e.vertexShader = e.vertexShader.replace("void main() {", "\n        // GLSL Simplex Noise 3D\n        // Source: https://github.com/ashima/webgl-noise\n\n        vec3 mod289(vec3 x) {\n            return x - floor(x * (1.0 / 289.0)) * 289.0;\n        }\n\n        vec4 mod289(vec4 x) {\n            return x - floor(x * (1.0 / 289.0)) * 289.0;\n        }\n\n        vec4 permute(vec4 x) {\n            return mod289(((x*34.0)+1.0)*x);\n        }\n\n        vec4 taylorInvSqrt(vec4 r) {\n            return 1.79284291400159 - 0.85373472095314 * r;\n        }\n\n        vec3 fade(vec3 t) {\n            return t*t*t*(t*(t*6.0-15.0)+10.0);\n        }\n\n        // Classic Simplex Noise 3D\n        float simplex3(vec3 v) {\n            const vec2  C = vec2(1.0/6.0, 1.0/3.0);\n            const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);\n\n            // First corner\n            vec3 i  = floor(v + dot(v, C.yyy) );\n            vec3 x0 = v - i + dot(i, C.xxx);\n\n            // Other corners\n            vec3 g = step(x0.yzx, x0.xyz);\n            vec3 l = 1.0 - g;\n            vec3 i1 = min( g.xyz, l.zxy );\n            vec3 i2 = max( g.xyz, l.zxy );\n\n            //  x0 = x0 - 0. + 0.0 * C \n            vec3 x1 = x0 - i1 + C.xxx;\n            vec3 x2 = x0 - i2 + C.yyy; // 2.0 * C.x = 1/3 = C.y\n            vec3 x3 = x0 - D.yyy;      // -1.0 + 3.0 * C.x = -0.5\n\n            // Permutations\n            i = mod289(i);\n            vec4 p = permute( permute( permute( \n                        i.z + vec4(0.0, i1.z, i2.z, 1.0 ))\n                      + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) \n                      + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));\n\n            // Gradients: 7x7 points over a square, mapped onto an octahedron.\n            // The ring size 17*17 = 289 is close to the mapping's singularity.\n            float n_ = 0.142857142857; // 1.0/7.0\n            vec3  ns = n_ * D.wyz - D.xzx;\n\n            vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)\n\n            vec4 x_ = floor(j * ns.z);\n            vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)\n\n            vec4 x = x_ *ns.x + ns.yyyy;\n            vec4 y = y_ *ns.x + ns.yyyy;\n            vec4 h = 1.0 - abs(x) - abs(y);\n\n            vec4 b0 = vec4( x.xy, y.xy );\n            vec4 b1 = vec4( x.zw, y.zw );\n\n            vec4 s0 = floor(b0)*2.0 + 1.0;\n            vec4 s1 = floor(b1)*2.0 + 1.0;\n            vec4 sh = -step(h, vec4(0.0));\n\n            vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;\n            vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;\n\n            vec3 g0 = vec3(a0.xy,h.x);\n            vec3 g1 = vec3(a0.zw,h.y);\n            vec3 g2 = vec3(a1.xy,h.z);\n            vec3 g3 = vec3(a1.zw,h.w);\n\n            // Normalise gradients\n            vec4 norm = taylorInvSqrt(vec4(dot(g0,g0), dot(g1,g1), dot(g2,g2), dot(g3,g3)));\n            g0 *= norm.x;\n            g1 *= norm.y;\n            g2 *= norm.z;\n            g3 *= norm.w;\n\n            // Mix contributions from the four corners\n            vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);\n            m = m * m;\n            return 42.0 * dot( m*m, vec4( dot(g0,x0), dot(g1,x1), \n                                          dot(g2,x2), dot(g3,x3) ) );\n        }\n          \n        void main() {"), e.vertexShader = e.vertexShader.replace("#include <project_vertex>", "\n        vec4 mvPosition = vec4(transformed, 1.0);\n\n        float windOffset = 2.0 * 3.14 * simplex3(mvPosition.xyz / uWindScale);\n        vec3 windSway = uv.y * uWindStrength * (\n          0.5 * sin(uTime * uWindFrequency + windOffset) +\n          0.3 * sin(2.0 * uTime * uWindFrequency + 1.3 * windOffset) +\n          0.2 * sin(5.0 * uTime * uWindFrequency + 1.5 * windOffset)\n        );\n        mvPosition.xyz += windSway;\n\n        mvPosition = modelViewMatrix * mvPosition;\n        gl_Position = projectionMatrix * mvPosition;\n        "), t.userData.shader = e;
		}, this.leavesMesh.geometry.dispose(), this.leavesMesh.geometry = e, this.leavesMesh.material.dispose(), this.leavesMesh.material = t, this.leavesMesh.castShadow = !0, this.leavesMesh.receiveShadow = !0;
	}
	createTrellis() {
		this.trellisMesh &&= (this.remove(this.trellisMesh), this.trellisMesh.dispose(), null), this.options.trellis.enabled && this.options.trellis.visible && (this.trellisMesh = new Ie(this.options.trellis), this.trellisMesh.generate(), this.add(this.trellisMesh));
	}
	getNearestTrellisPoint(e) {
		let t = this.options.trellis, n = t.position.x, r = t.position.y, i = t.position.z, a = n - t.width / 2, o = n + t.width / 2, s = r, c = r + t.height, l = Math.max(a, Math.min(o, e.x)), u = Math.max(s, Math.min(c, e.y)), d = Math.round((u - s) / t.spacing) * t.spacing + s, f = Math.max(s, Math.min(c, d)), p = Math.round((l - a) / t.spacing) * t.spacing + a, m = Math.max(a, Math.min(o, p)), h = new M(l, f, i), g = new M(m, u, i);
		return e.distanceTo(h) < e.distanceTo(g) ? h : g;
	}
	calculateTrellisForce(e, t) {
		let n = this.options.trellis, r = this.getNearestTrellisPoint(e), i = e.distanceTo(r);
		if (i > n.force.maxDistance || i < .001) return null;
		let a = new M().subVectors(r, e).normalize(), o = 1 - (i / n.force.maxDistance) ** +n.force.falloff;
		return {
			direction: a,
			strength: n.force.strength * o / t
		};
	}
	get vertexCount() {
		return (this.branches.verts.length + this.leaves.verts.length) / 3;
	}
	get triangleCount() {
		return (this.branches.indices.length + this.leaves.indices.length) / 3;
	}
}, ze = {
	seed: 26867,
	type: "deciduous",
	bark: {
		type: "oak",
		tint: 13552830,
		flatShading: !1,
		textured: !0,
		textureScale: {
			x: .5,
			y: 5
		}
	},
	branch: {
		levels: 2,
		angle: {
			1: 48,
			2: 75,
			3: 60
		},
		children: {
			0: 10,
			1: 3,
			2: 3
		},
		force: {
			direction: {
				x: 0,
				y: 1,
				z: 0
			},
			strength: -.02
		},
		gnarliness: {
			0: .11,
			1: .09,
			2: .05,
			3: .09
		},
		length: {
			0: 23.87,
			1: 18,
			2: 5.59,
			3: 4.6
		},
		radius: {
			0: .81,
			1: .56,
			2: .76,
			3: .7
		},
		sections: {
			0: 12,
			1: 10,
			2: 10,
			3: 10
		},
		segments: {
			0: 8,
			1: 6,
			2: 4,
			3: 3
		},
		start: {
			1: .53,
			2: .33,
			3: 0
		},
		taper: {
			0: .7,
			1: .7,
			2: .7,
			3: .7
		},
		twist: {
			0: .3,
			1: -.07,
			2: 0,
			3: 0
		}
	},
	leaves: {
		type: "ash",
		billboard: "double",
		angle: 55,
		count: 30,
		start: 0,
		size: 2.05,
		sizeVariance: .717,
		tint: 16777215,
		alphaTest: .5
	},
	trellis: { enabled: !1 }
}, Be = {
	seed: 36330,
	type: "deciduous",
	bark: {
		type: "oak",
		tint: 13552830,
		flatShading: !1,
		textured: !0,
		textureScale: {
			x: .5,
			y: 5
		}
	},
	branch: {
		levels: 3,
		angle: {
			1: 48,
			2: 75,
			3: 60
		},
		children: {
			0: 7,
			1: 4,
			2: 3
		},
		force: {
			direction: {
				x: 0,
				y: 1,
				z: 0
			},
			strength: -.06
		},
		gnarliness: {
			0: .03,
			1: .25,
			2: .2,
			3: .09
		},
		length: {
			0: 43.47,
			1: 27.14,
			2: 9.51,
			3: 4.6
		},
		radius: {
			0: 2,
			1: .63,
			2: .76,
			3: .7
		},
		sections: {
			0: 12,
			1: 8,
			2: 6,
			3: 4
		},
		segments: {
			0: 12,
			1: 6,
			2: 4,
			3: 3
		},
		start: {
			1: .23,
			2: .33,
			3: 0
		},
		taper: {
			0: .7,
			1: .7,
			2: .7,
			3: .7
		},
		twist: {
			0: .09,
			1: -.07,
			2: 0,
			3: 0
		}
	},
	leaves: {
		type: "ash",
		billboard: "double",
		angle: 55,
		count: 16,
		start: 0,
		size: 2.67,
		sizeVariance: .72,
		tint: 16777215,
		alphaTest: .5
	},
	trellis: { enabled: !1 }
}, Ve = {
	seed: 18020,
	type: "deciduous",
	bark: {
		type: "birch",
		tint: 16777215,
		flatShading: !1,
		textured: !0,
		textureScale: {
			x: 1,
			y: 1
		}
	},
	branch: {
		levels: 2,
		angle: {
			1: 75,
			2: 32,
			3: 7
		},
		children: {
			0: 10,
			1: 3,
			2: 3
		},
		force: {
			direction: {
				x: 0,
				y: 1,
				z: 0
			},
			strength: .0148
		},
		gnarliness: {
			0: .05,
			1: .12,
			2: .12,
			3: .02
		},
		length: {
			0: 50,
			1: 6.07,
			2: 11.19,
			3: 1
		},
		radius: {
			0: .72,
			1: .41,
			2: .7,
			3: .7
		},
		sections: {
			0: 12,
			1: 10,
			2: 8,
			3: 6
		},
		segments: {
			0: 8,
			1: 6,
			2: 4,
			3: 3
		},
		start: {
			1: .59,
			2: .35,
			3: 0
		},
		taper: {
			0: .37,
			1: .13,
			2: .7,
			3: .7
		},
		twist: {
			0: 0,
			1: 0,
			2: 0,
			3: 0
		}
	},
	leaves: {
		type: "aspen",
		billboard: "double",
		angle: 30,
		count: 11,
		start: .124,
		size: 2.5,
		sizeVariance: .7,
		tint: 16775778,
		alphaTest: .5
	},
	trellis: { enabled: !1 }
}, He = {
	seed: 30895,
	type: "deciduous",
	bark: {
		type: "oak",
		tint: 16774097,
		flatShading: !1,
		textured: !0,
		textureScale: {
			x: 1,
			y: 10
		}
	},
	branch: {
		levels: 3,
		angle: {
			1: 54,
			2: 58,
			3: 32
		},
		children: {
			0: 4,
			1: 2,
			2: 3
		},
		force: {
			direction: {
				x: 0,
				y: 1,
				z: 0
			},
			strength: -.01
		},
		gnarliness: {
			0: .07,
			1: -.08,
			2: .11,
			3: .09
		},
		length: {
			0: 28.08,
			1: 4.55,
			2: 9.78,
			3: 7.16
		},
		radius: {
			0: 1,
			1: 1.02,
			2: .69,
			3: 1.19
		},
		sections: {
			0: 16,
			1: 9,
			2: 8,
			3: 1
		},
		segments: {
			0: 7,
			1: 5,
			2: 3,
			3: 3
		},
		start: {
			1: .49,
			2: .06,
			3: .12
		},
		taper: {
			0: .73,
			1: .42,
			2: .69,
			3: .75
		},
		twist: {
			0: -.23,
			1: .42,
			2: 0,
			3: 0
		}
	},
	leaves: {
		type: "oak",
		billboard: "double",
		angle: 42,
		count: 14,
		start: .16,
		size: 1.38,
		sizeVariance: .7,
		tint: 14013901,
		alphaTest: .5
	},
	trellis: { enabled: !1 }
}, Ue = {
	seed: 35729,
	type: "deciduous",
	bark: {
		type: "oak",
		tint: 16774097,
		flatShading: !1,
		textured: !0,
		textureScale: {
			x: 1,
			y: 10
		}
	},
	branch: {
		levels: 3,
		angle: {
			1: 54,
			2: 58,
			3: 32
		},
		children: {
			0: 6,
			1: 4,
			2: 3
		},
		force: {
			direction: {
				x: 0,
				y: 1,
				z: 0
			},
			strength: -.01
		},
		gnarliness: {
			0: 0,
			1: -.1,
			2: -.15,
			3: .09
		},
		length: {
			0: 37.24,
			1: 11.08,
			2: 12.39,
			3: 7.16
		},
		radius: {
			0: 1.41,
			1: .9,
			2: .69,
			3: 1.19
		},
		sections: {
			0: 8,
			1: 6,
			2: 3,
			3: 1
		},
		segments: {
			0: 7,
			1: 5,
			2: 3,
			3: 3
		},
		start: {
			1: .49,
			2: .06,
			3: .12
		},
		taper: {
			0: .73,
			1: .42,
			2: .69,
			3: .75
		},
		twist: {
			0: -.23,
			1: .42,
			2: 0,
			3: 0
		}
	},
	leaves: {
		type: "oak",
		billboard: "double",
		angle: 42,
		count: 18,
		start: .16,
		size: 2.5,
		sizeVariance: .7,
		tint: 14013901,
		alphaTest: .5
	},
	trellis: { enabled: !1 }
}, We = c, Ge = l, Ke = (e, t) => s(We[e].shape, t), z = (e) => [
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16) / 255);
function qe(e, t, n, r) {
	let i = Math.max(0, Math.min(1, t + (n - .5) * .6)), a = z(e.summer), o = z(e.autumn);
	return [
		0,
		1,
		2
	].map((e) => Math.min(1, (a[e] + (o[e] - a[e]) * i) * r));
}
var Je = (e, t) => z(e.bark).map((e) => Math.min(1, e * (.9 + .2 * (t - .82) / .36))), B = "#9ccf5a";
function Ye(e, t) {
	let n = Math.max(0, Math.min(1, t)), r = z(B);
	return [
		0,
		1,
		2
	].map((t) => e[t] + (r[t] - e[t]) * n);
}
var Xe = (e) => Math.max(0, Math.min(1, (e + 6) / 12)), V = {
	ash_small: ze,
	ash_medium: Be,
	aspen_medium: Ve,
	oak_small: He,
	oak_medium: Ue
}, H = {
	...V,
	...Object.fromEntries(Ge.map((e) => [e, Ke(e, V)])),
	[u.name]: s(u.shape, V)
};
function Ze(e, t) {
	let n = JSON.parse(JSON.stringify(H[e] ?? H.oak_small));
	n.seed = (n.seed + t * 7919) % 65536;
	for (let e of Object.keys(n.branch.sections)) n.branch.sections[e] = e === "0" ? Math.max(4, Math.ceil(n.branch.sections[e] * .5)) : Math.min(e === "1" ? 4 : 2, Math.max(2, Math.ceil(n.branch.sections[e] * .5)));
	for (let e of Object.keys(n.branch.segments)) n.branch.segments[e] = Math.max(3, Math.min(e === "0" ? 5 : 3, n.branch.segments[e]));
	return n.leaves.count = Math.max(4, Math.round(n.leaves.count * .6)), n.leaves.size *= 1.3, n.leaves.billboard = "single", n;
}
function Qe(e, t) {
	let n = JSON.parse(JSON.stringify(H[e] ?? H.oak_small));
	n.seed = (n.seed + t * 7919) % 65536, n.leaves.billboard = "double";
	let r = [
		10,
		6,
		4,
		2
	], i = [
		8,
		5,
		4,
		3
	];
	for (let e of Object.keys(n.branch.sections)) n.branch.sections[e] = Math.min(r[+e] ?? 2, n.branch.sections[e]);
	for (let e of Object.keys(n.branch.segments)) n.branch.segments[e] = Math.min(i[+e] ?? 3, n.branch.segments[e]);
	return n;
}
var $e = (e) => ({
	position: e.getAttribute("position").array,
	normal: e.getAttribute("normal")?.array ?? null,
	uv: e.getAttribute("uv")?.array ?? null,
	index: e.index?.array ?? null
});
function et(e) {
	let t = e.position, n = e.normal, r = t.length / 3;
	if (!r) return;
	let i = Infinity, a = Infinity, o = Infinity, s = -Infinity, c = -Infinity, l = -Infinity;
	for (let e = 0; e < r; e++) {
		let n = t[e * 3], r = t[e * 3 + 1], u = t[e * 3 + 2];
		i = Math.min(i, n), s = Math.max(s, n), a = Math.min(a, r), c = Math.max(c, r), o = Math.min(o, u), l = Math.max(l, u);
	}
	let u = (i + s) / 2, d = (a + c) / 2, f = (o + l) / 2, p = Math.max(.001, (s - i) / 2), m = Math.max(.001, (c - a) / 2), h = Math.max(.001, (l - o) / 2), g = n ?? new Float32Array(t.length), _ = new Float32Array(r);
	for (let e = 0; e < r; e++) {
		let r = (t[e * 3] - u) / p, i = (t[e * 3 + 1] - d) / m, a = (t[e * 3 + 2] - f) / h, o = Math.hypot(r, i, a) || 1, s = n ? n[e * 3] : 0, c = n ? n[e * 3 + 1] : 0, l = n ? n[e * 3 + 2] : 1;
		s * r + c * i + l * a < 0 && (s = -s, c = -c, l = -l);
		let v = .72 * r / o + .28 * s, y = .72 * i / o + .28 * c, b = .72 * a / o + .22 + .28 * l, x = Math.hypot(v, y, b) || 1;
		g[e * 3] = v / x, g[e * 3 + 1] = y / x, g[e * 3 + 2] = b / x;
		let ee = Math.min(1, o), S = Math.max(0, Math.min(1, .5 + .5 * a));
		_[e] = .4 + .6 * Math.min(1, ee * ee * (.75 + .25 * S) + .1);
	}
	e.normal = g, e.ao = _;
}
function tt(e, t, n = "lite") {
	let r = new Re();
	r.loadFromJson(n === "full" ? Qe(e, t) : Ze(e, t));
	let i = r.branchesMesh.geometry, a = r.leavesMesh.geometry;
	r.branchesMesh.material.dispose(), r.leavesMesh.material.dispose(), i.computeBoundingBox(), a.computeBoundingBox();
	let o = 1 / Math.max(i.boundingBox.max.y, a.boundingBox.max.y);
	for (let e of [i, a]) e.rotateX(Math.PI / 2).scale(o, o, o);
	let s = $e(a);
	return et(s), {
		bark: $e(i),
		leaves: s
	};
}
function U(e) {
	let t = new k();
	return t.setAttribute("position", new N(e.position, 3)), e.normal && t.setAttribute("normal", new N(e.normal, 3)), e.uv && t.setAttribute("uv", new N(e.uv, 2)), e.index && t.setIndex(new N(e.index, 1)), e.ao && t.setAttribute("aAo", new N(e.ao, 1)), t.computeBoundingBox(), t.computeBoundingSphere(), t;
}
var nt = "\nfloat snowCover(vec3 nrm, float depthCm) {\n  float upFace = clamp((nrm.y - 0.35) / 0.55, 0.0, 1.0);\n  float deep = clamp(depthCm / 5.0, 0.0, 1.0);\n  return upFace * deep * step(0.0001, depthCm);\n}\n", W = {
	blossomWhite: "#fbf6f2",
	blossomPink: "#f2bfd0",
	yellow: "#e3b23c",
	rust: "#b8612a",
	red: "#b5352a",
	snow: "#f4f7fb"
}, G = (e) => {
	let t = new C(e);
	return `vec3(${t.r.toFixed(4)}, ${t.g.toFixed(4)}, ${t.b.toFixed(4)})`;
}, rt = () => ({
	uLeaf: { value: 1 },
	uBloom: { value: 0 },
	uFresh: { value: 0 },
	uAutumn: { value: 0 },
	uSnow: { value: 0 }
});
function it(e, t) {
	let n = t ?? x;
	e.uLeaf.value = n.leaf, e.uBloom.value = n.bloom, e.uFresh.value = n.fresh, e.uAutumn.value = n.autumn, e.uSnow.value = n.snow;
}
var at = "\n      vLeafH = fract(sin(floor(float(gl_VertexID) / 4.0) * 12.9898 + fract(ph * 0.37) * 78.233) * 43758.5453);\n      #ifdef USE_INSTANCING\n        vUp = normalize(mat3(instanceMatrix) * objectNormal).z;\n      #else\n        vUp = objectNormal.z;\n      #endif", ot = `uniform float uLeaf;\nuniform float uBloom;\nuniform float uFresh;\nuniform float uAutumn;\nuniform float uSnow;\nvarying float vLeafH;\nvarying float vUp;\n${nt}\n`, st = `
      if (vLeafH >= uLeaf) discard;
      {
        float h2 = fract(vLeafH * 7.31), h3 = fract(vLeafH * 13.71), h4 = fract(vLeafH * 3.17);
        float shade = 0.86 + 0.24 * h4;
        diffuseColor.rgb = mix(diffuseColor.rgb, ${G(B)} * shade, 0.75 * uFresh);
        vec3 aut = h3 < 0.45 ? ${G(W.yellow)} : (h3 < 0.75 ? ${G(W.rust)} : ${G(W.red)});
        diffuseColor.rgb = mix(diffuseColor.rgb, aut * shade, clamp(uAutumn * 1.6 - h2 * 0.6, 0.0, 1.0));
        float bl = clamp((uBloom * 0.7 - h4) * 12.0, 0.0, 1.0);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(${G(W.blossomWhite)}, ${G(W.blossomPink)}, h3), bl);
      }`, ct = `
      diffuseColor.rgb = mix(diffuseColor.rgb, ${G(W.snow)}, 0.92 * snowCover(vec3(0.0, vUp, 0.0), uSnow * 5.0));`;
function lt(e, t, n) {
	let r = (e, t) => typeof document < "u" ? Object.assign(document.createElement("canvas"), {
		width: e,
		height: t
	}) : new OffscreenCanvas(e, t), i = r(t, n), a = i.getContext("2d"), o = a.createImageData(t, n);
	for (let r = 0; r < n; r++) o.data.set(e.subarray((n - 1 - r) * t * 4, (n - r) * t * 4), r * t * 4);
	a.putImageData(o, 0, 0);
	let s = r(Math.max(1, Math.round(t / 2)), Math.max(1, Math.round(n / 2))), c = s.getContext("2d");
	return c.imageSmoothingEnabled = !0, c.imageSmoothingQuality = "high", c.drawImage(i, 0, 0, s.width, s.height), s;
}
function ut(e, t, n = .04) {
	let r = e.bearing * Math.PI / 180, i = (90 - e.pitch) * Math.PI / 180, a = new he(-1, 1, 1, -1, .1, 50);
	a.position.set(-Math.sin(r) * Math.cos(i) * 20, -Math.cos(r) * Math.cos(i) * 20, .5 + Math.sin(i) * 20), a.up.set(0, 0, 1), a.lookAt(0, 0, .5), a.updateMatrixWorld();
	let o = a.matrixWorldInverse, s = new M(), c = Infinity, l = -Infinity, u = Infinity, d = -Infinity;
	for (let e of [t.min.x, t.max.x]) for (let n of [t.min.y, t.max.y]) for (let r of [t.min.z, t.max.z]) s.set(e, n, r).applyMatrix4(o), c = Math.min(c, s.x), l = Math.max(l, s.x), u = Math.min(u, s.y), d = Math.max(d, s.y);
	for (let e of [0, 1]) s.set(0, 0, e).applyMatrix4(o), c = Math.min(c, s.x), l = Math.max(l, s.x), u = Math.min(u, s.y), d = Math.max(d, s.y);
	c -= n, l += n, u -= n, d += n, a.left = c, a.right = l, a.bottom = u, a.top = d, a.updateProjectionMatrix();
	let f = (e) => (s.set(0, 0, e).applyMatrix4(o), {
		u: (s.x - c) / (l - c),
		w: (d - s.y) / (d - u)
	}), p = f(0), m = f(1);
	return {
		cam: a,
		aspect: (l - c) / (d - u),
		axisX: p.u,
		footY: p.w,
		topY: m.w
	};
}
function dt(e, t, n, r, i, a, o = {
	pitch: 90,
	bearing: 0
}) {
	let s = [], c = new w();
	for (let e of i) c.add(e.clone());
	let l = e.getRenderTarget(), u = e.getClearColor(new C()), d = e.getClearAlpha();
	for (let i of t) {
		let t = new ae();
		i.bark.computeBoundingBox(), i.leaves.computeBoundingBox(), t.union(i.bark.boundingBox).union(i.leaves.boundingBox);
		let l = ut(o, t), u = Math.max(.05, l.footY - l.topY), d = Math.max(8, Math.min(2048, Math.round(a * 2 / u))), f = Math.max(8, Math.min(2048, Math.round(d * l.aspect))), p = new de(f, d, {
			depthBuffer: !0,
			colorSpace: T
		}), m = new A(i.bark, n, 1), h = new A(i.leaves, r, 1);
		for (let [e, t] of [[m, i.barkColor], [h, i.leafColor]]) e.setMatrixAt(0, new P()), e.setColorAt(0, t), e.frustumCulled = !1, c.add(e);
		e.setRenderTarget(p), e.setClearColor(0, 0), e.clear(!0, !0, !0), e.render(c, l.cam);
		let g = new Uint8Array(f * d * 4);
		e.readRenderTargetPixels(p, 0, 0, f, d, g), c.remove(m, h), m.dispose(), h.dispose(), p.dispose();
		let _ = lt(g, f, d), v = {
			img: _,
			w: _.width,
			h: _.height,
			axisX: l.axisX,
			footY: l.footY,
			topY: l.topY
		};
		y(i.key, v), s.push(v);
	}
	return e.setRenderTarget(l), e.setClearColor(u, d), s;
}
var ft = /* @__PURE__ */ e({
	EzTreesLayer: () => kt,
	GROW_FROM: () => jt,
	LEAF_KEEP: () => _t,
	PRESETS: () => H,
	adoptVariant: () => pt,
	growShare: () => Mt,
	hasVariant: () => mt,
	leafTexture: () => q,
	litePreset: () => Ze,
	treeMaterialStats: () => yt,
	triangles: () => gt,
	variant: () => ht
}), K = /* @__PURE__ */ new Map();
function pt(e, t, n, r = "lite") {
	let i = `${e}|${t}|${r}`;
	K.has(i) || K.set(i, {
		bark: U(n.bark),
		leaves: U(n.leaves)
	});
}
var mt = (e, t, n = "lite") => K.has(`${e}|${t}|${n}`);
function ht(e, t, n = "lite") {
	let r = `${e}|${t}|${n}`, i = K.get(r);
	if (i) return i;
	let a = tt(e, t, n), o = {
		bark: U(a.bark),
		leaves: U(a.leaves)
	};
	return K.set(r, o), o;
}
var gt = (e) => (e.index ? e.index.count : e.getAttribute("position").count) / 3, _t = .35;
function q() {
	let e = document.createElement("canvas");
	e.width = e.height = 128;
	let t = e.getContext("2d");
	t.fillStyle = "#ffffff";
	for (let [e, n, r, i] of [
		[
			.5,
			.3,
			0,
			.2
		],
		[
			.3,
			.5,
			-.7,
			.17
		],
		[
			.7,
			.52,
			.7,
			.17
		],
		[
			.42,
			.72,
			-.3,
			.15
		],
		[
			.62,
			.75,
			.4,
			.14
		],
		[
			.5,
			.52,
			.1,
			.16
		]
	]) t.save(), t.translate(e * 128, n * 128), t.rotate(r), t.beginPath(), t.ellipse(0, 0, i * 128 * .45, i * 128, 0, 0, Math.PI * 2), t.fill(), t.restore();
	let n = new re(e);
	return n.colorSpace = T, n;
}
function vt(e, t, n, r = !1) {
	e.onBeforeCompile = (e) => {
		Object.assign(e.uniforms, t), e.vertexShader = `uniform float uTime;\nuniform float uWind;\nvarying float vAo;\nvarying vec3 vW;\nvarying vec3 vObj;\nvarying float vLeafH;\nvarying float vUp;\n${n ? "attribute float aAo;\n" : ""}` + e.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
      vec2 ip = vec2(0.0);
      #ifdef USE_INSTANCING
        ip = instanceMatrix[3].xy;
      #endif
      float ph = dot(ip, vec2(0.13, 0.09));
      ${at}
      float sway = uWind * 0.05 * position.z * position.z;
      transformed.x += sway * sin(uTime * 1.3 + ph);
      transformed.y += sway * 0.6 * cos(uTime * 1.05 + ph * 1.3);
      ${n ? "transformed.xy += uWind * 0.006 * vec2(sin(uTime * 4.1 + position.z * 37.0 + ph), cos(uTime * 3.7 + position.x * 41.0));" : ""}
      vAo = ${n ? "aAo" : "0.72 + 0.28 * clamp(position.z * 4.0, 0.0, 1.0)"};
      vObj = position;
      vec4 wq = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        wq = instanceMatrix * wq;
      #endif
      vW = (modelMatrix * wq).xyz;`), e.fragmentShader = `uniform vec3 uSun;\nuniform vec3 uSunCol;\nuniform vec3 uEye;\nuniform float uTransl;\nuniform float uLift;\nuniform float uFill;\nvarying float vAo;\nvarying vec3 vW;\nvarying vec3 vObj;\n${ot}` + e.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      ${n ? `${st}
      diffuseColor.rgb *= vAo + (1.0 - vAo) * 0.8 * uLift;${r ? `
      #ifdef USE_MAP
        // 17:34 (look.keepLeaves): a far leaf card samples a small mip whose alpha is averaged under the cut, and the crown
        // vanishes (a bare stick): the alpha raised with the mip level (after Ben Golus, "Anti-aliased alpha test", 2017)
        vec2 tdx = dFdx(vMapUv * 128.0), tdy = dFdy(vMapUv * 128.0);
        float tlod = 0.5 * log2(max(max(dot(tdx, tdx), dot(tdy, tdy)), 1e-8));
        diffuseColor.a *= 1.0 + max(tlod, 0.0) * ${_t.toFixed(2)};
      #endif` : ""}` : `
      float ang = atan(vObj.y, vObj.x);
      float st = fract(sin(dot(floor(vec2(ang * 7.0, vObj.z * 90.0)), vec2(12.9898, 78.233))) * 43758.5453);
      float mk = step(0.84, fract(sin(dot(floor(vec2(ang * 3.0, vObj.z * 240.0)), vec2(39.31, 11.77))) * 43758.5453));
      float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
      diffuseColor.rgb *= vAo * mix(0.8 + 0.2 * st, 1.0 - 0.8 * mk, step(0.4, lum));
      ${ct}`}`).replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
      ${n ? "\n      vec3 Vd = normalize(vW - uEye);\n      float tr = pow(max(dot(Vd, uSun), 0.0), 3.0) * uTransl * (0.35 + 0.65 * vAo);\n      reflectedLight.directDiffuse += diffuseColor.rgb * uSunCol * tr;\n      reflectedLight.indirectDiffuse += diffuseColor.rgb * 0.8 * uLift * uFill;" : ""}`);
	}, e.customProgramCacheKey = () => n ? r ? "ez-leaves-wind-r4-keep" : "ez-leaves-wind-r4" : "ez-bark-wind-r3";
}
var J = /* @__PURE__ */ new Map(), Y = null, yt = () => ({
	sets: J.size,
	leafTexture: Y ? Y.refs : 0
});
function bt(e, t) {
	let n = i(e), r = !!e.keepLeaves, a = `${t ? 0 : e.wind}|${n}|${+!!r}`, o = J.get(a);
	if (!o) {
		let i = {
			uTime: { value: 0 },
			uWind: { value: t ? 0 : e.wind },
			uSun: { value: new M(-.4, -.5, 1).normalize() },
			uSunCol: { value: new C(0, 0, 0) },
			uEye: { value: new M(0, 0, 1e4) },
			uTransl: { value: 0 },
			uLift: { value: n },
			uFill: { value: 1 },
			...rt()
		}, s = new D({ color: "#ffffff" }), c = new D({
			color: "#ffffff",
			side: 2,
			alphaTest: .5
		});
		vt(s, i, !1), vt(c, i, !0, r), typeof document < "u" && (Y ||= {
			tex: q(),
			refs: 0
		}, Y.refs++, c.map = Y.tex), o = {
			bark: s,
			leaf: c,
			uniforms: i,
			refs: 0
		}, J.set(a, o);
	}
	return o.refs++, [a, o];
}
function xt(e) {
	let t = J.get(e);
	!t || --t.refs > 0 || (J.delete(e), t.bark.dispose(), t.leaf.dispose(), t.leaf.map && Y && --Y.refs <= 0 && (Y.tex.dispose(), Y = null));
}
var X = new C(), St = new P(), Z = new pe(), Ct = (e, t) => {
	let n = parseInt(e.replace("#", ""), 16);
	return [
		(n >> 16 & 255) / 255,
		(n >> 8 & 255) / 255,
		(n & 255) / 255
	].map((e) => Math.min(1, e * t));
}, wt = (e, t, n) => {
	let r = new C(e), i = new C(t);
	return "#" + r.lerp(i, Math.max(0, Math.min(1, n))).getHexString();
}, Q = new P(), Tt = new j(), Et = new M(), Dt = new M(), Ot = new M(0, 0, 1), $ = new C(), kt = class {
	type = "custom";
	renderingMode = "3d";
	id;
	map;
	gl;
	renderer;
	scene = new w();
	camera = new _e();
	origin = new P();
	still = d();
	group = new me();
	meshes = [];
	trees = [];
	look;
	lod = v;
	matKey = "";
	mats;
	centre = [0, 0];
	slot = /* @__PURE__ */ new Int32Array();
	boxes = /* @__PURE__ */ new Float32Array();
	full = /* @__PURE__ */ new Float32Array();
	levels = /* @__PURE__ */ new Uint8Array();
	lastVp = (/* @__PURE__ */ new Float64Array(16)).fill(NaN);
	dirty = !0;
	rowsHidden = !1;
	setRowsHidden(e) {
		e !== this.rowsHidden && (this.rowsHidden = e, this.place(), this.dirty = !0, this.map?.triggerRepaint());
	}
	cards;
	atlas;
	baked = !1;
	hw = [];
	grownVariants = [];
	slotNames = [];
	thumbsWanted = null;
	swaying = !0;
	reach = {
		r: 0,
		z: 0
	};
	input = [];
	removed = !1;
	sinceY = -1;
	growK = 1;
	growT0 = null;
	sun = new S("#ffffff", 1);
	ambient = new ce("#dfe6ff", .85);
	hemi = new oe("#bcd3ee", "#5b5142", 0);
	leafRGB = /* @__PURE__ */ new Float32Array();
	barkRGB = /* @__PURE__ */ new Float32Array();
	bakeCol = [];
	sunKey = "";
	bakedSun = "";
	clock;
	constructor(e, t, n, r = v) {
		this.id = e, this.look = n, this.sun.position.set(-.4, -.5, 1), this.applyFixedLight(), this.scene.add(this.sun, this.ambient, this.hemi, this.group), this.set(t, n, r);
	}
	sunLight(e, t) {
		let n = e * Math.PI / 180, r = Math.max(-2, t) * Math.PI / 180, i = new M(Math.sin(n) * Math.cos(r), Math.cos(n) * Math.cos(r), Math.sin(r)).normalize(), a = Math.max(0, Math.min(1, (t + 1) / 6)), o = Math.max(0, Math.min(1, (t - 2) / 30));
		this.sun.position.copy(i), this.sun.color.set("#ff9d55").lerp($.set("#fff2dc"), o), this.sun.intensity = 2.9 * a, this.ambient.intensity = 0, this.hemi.intensity = .5 + 1.2 * Math.max(0, Math.min(1, (t + 6) / 30)), this.hemi.color.set("#9fb4d6").lerp($.set("#c4d8f0"), o);
		let s = this.mats.uniforms;
		s.uSun.value.copy(i), s.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity), s.uTransl.value = .55, this.fill = Xe(t), s.uFill.value = this.fill;
	}
	applyFixedLight() {
		let e = o(this.look);
		this.sun.position.set(...e.dir), this.sun.color.set(e.sunColor), this.sun.intensity = e.sun, this.ambient.color.set(e.ambientColor), this.ambient.intensity = e.ambient, this.hemi.intensity = 0;
	}
	wantThumbs(e, t, n, r) {
		this.thumbsWanted = {
			px: e,
			keys: t,
			done: n,
			view: r
		}, this.map?.triggerRepaint();
	}
	fill = 1;
	set(e, t, n = v) {
		this.trees = e, this.input = e, this.look = t, this.lod = n, this.regrow(), t.light !== "scene" && (this.applyFixedLight(), this.sunKey = "");
		let [i, o] = bt(t, this.still);
		this.matKey && xt(this.matKey), this.matKey = i, this.mats = o;
		for (let e of this.meshes) this.group.remove(e), e.dispose();
		this.meshes = [], this.grownVariants = [], this.hw = [], this.slotNames = [], this.dropCards();
		let s = e.length;
		if (this.leafRGB = new Float32Array(s * 3), this.barkRGB = new Float32Array(s * 3), this.bakeCol = [], this.slot = new Int32Array(s), this.boxes = new Float32Array(s * 4), this.full = new Float32Array(s * 16), this.levels = new Uint8Array(s).fill(255), !s) return;
		this.centre = [e.reduce((e, t) => e + t.lng, 0) / s, e.reduce((e, t) => e + t.lat, 0) / s];
		let c = ve(this.centre, this.origin), l = 0;
		if (t.variants.forEach((n, i) => {
			let s = e.filter((e) => e.variant === i);
			if (!s.length) return;
			let u = ht(n, a(t, i), t.detail ?? "lite"), d = this.grownVariants.length;
			this.grownVariants.push(u), this.slotNames.push(n), this.hw.push(Oe(u.bark, u.leaves));
			let f = new A(u.bark, o.bark, s.length), p = new A(u.leaves, o.leaf, s.length);
			f.instanceColor = new se(new Float32Array(s.length * 3), 3), p.instanceColor = new se(new Float32Array(s.length * 3), 3), f.userData.trees = s;
			for (let e of [f, p]) e.frustumCulled = !1, this.group.add(e), this.meshes.push(e);
			let m = We[n];
			this.bakeCol.push(m ? {
				leaf: wt(wt(m.summer, m.autumn, t.autumn ?? 0), B, t.lighten ?? 0),
				bark: m.bark
			} : {
				leaf: wt(t.leaf, B, t.lighten ?? 0),
				bark: t.bark
			});
			for (let e of s) {
				let [n, i] = c(e.lng, e.lat);
				this.slot[l] = d, this.boxes.set([
					n,
					i,
					0,
					e.h
				], l * 4);
				let a = Math.max(0, Math.min(1, t.spread ?? 1)), o = 1 + a * (.36 * At(Math.sin(n * 12.9898 + i * 78.233) * 43758.5453) - .18), s = .5 + a * (r(Math.round(n * 10), Math.round(i * 10), t.seed + 11) - .5), u = Math.min(1, (t.lighten ?? 0) + (e.real === "canopy" ? t.estimated ?? 0 : 0)), f = e.real ? void 0 : t.rowLeaf, p = f ? Ct(f, o) : Ye(m ? qe(m, t.autumn ?? 0, s, o) : Ct(t.leaf, o), u), h = m ? Je(m, o) : Ct(t.bark, 1);
				$.setRGB(p[0], p[1], p[2], T), this.leafRGB.set([
					$.r,
					$.g,
					$.b
				], l * 3), $.setRGB(h[0], h[1], h[2], T), this.barkRGB.set([
					$.r,
					$.g,
					$.b
				], l * 3), l++;
			}
		}), this.trees = this.meshes.filter((e, t) => t % 2 == 0).flatMap((e) => e.userData.trees), n.enabled) {
			let e = De();
			e.setAttribute("aCell", new se(new Float32Array(s * 4), 4)), this.cards = new A(e, new ne(), s), this.cards.frustumCulled = !1, this.cards.count = 0, this.group.add(this.cards);
		}
		this.ground();
	}
	missing = 0;
	frames = 0;
	tries = 0;
	hadTerrain = !1;
	checkN = 0;
	onIdle = () => {
		this.missing > 0 && this.tries < 6 && this.ground();
	};
	ground = () => {
		let e = this.map, r = !!e?.getTerrain?.(), i = 0, a = this.trees.map((t) => e?.queryTerrainElevation?.([t.lng, t.lat]));
		this.trees.forEach((e, o) => {
			let s = a[o];
			r && s == null && i++;
			let c = this.boxes[o * 4 + 2] - (e.z ?? 0), l = r && typeof s != "number" && !(c > 0), u = (typeof s == "number" ? s : r && c > 0 ? c : 0) + (e.z ?? 0);
			this.boxes[o * 4 + 2] = u;
			let d = n.length ? n.find((t) => Math.abs(t.lng - e.lng) < 2e-5 && Math.abs(t.lat - e.lat) < 2e-5) : void 0, f = d ? Math.max(0, Math.min(1, (t.year - d.year - 36) / 14)) : 1, p = l ? 1e-4 : Math.max(1e-4, e.h * this.growK * f * f * (3 - 2 * f));
			Q.compose(Dt.set(this.boxes[o * 4], this.boxes[o * 4 + 1], u), Tt.setFromAxisAngle(Ot, e.rot), Et.set(p, p, p)), Q.toArray(this.full, o * 16);
		}), this.dirty = !0;
		let o = 0, s = 0;
		for (let e = 0; e < this.trees.length; e++) o = Math.max(o, Math.hypot(this.boxes[e * 4], this.boxes[e * 4 + 1]) + this.boxes[e * 4 + 3]), s += (this.boxes[e * 4 + 2] + this.boxes[e * 4 + 3] / 2) / this.trees.length;
		this.reach = {
			r: o,
			z: s
		};
		let c = this.missing;
		this.missing = e ? i : this.trees.length, this.tries = this.missing > 0 && this.missing >= c ? this.tries + 1 : 0, this.place(), e?.triggerRepaint();
	};
	regrow() {
		let e = (this.look.grow ?? 0) > 0 && !this.still;
		this.growK = e ? jt : 1, this.growT0 = null;
	}
	growFrame(e) {
		let t = this.look.grow ?? 0;
		if (!(t > 0) || this.still || this.growK >= 1 && this.growT0 !== null) return !1;
		this.growT0 === null && (this.growT0 = e);
		let n = Mt(e - this.growT0, t);
		return n !== this.growK && (this.growK = n, this.trees.forEach((e, t) => {
			let r = e.h * n;
			Q.compose(Dt.set(this.boxes[t * 4], this.boxes[t * 4 + 1], this.boxes[t * 4 + 2]), Tt.setFromAxisAngle(Ot, e.rot), Et.set(r, r, r)), Q.toArray(this.full, t * 16);
		}), this.dirty = !0, this.lod.enabled || this.place()), n < 1;
	}
	place() {
		let e = Array(this.meshes.length / 2).fill(0), t = 0, n = this.cards?.geometry.getAttribute("aCell"), r = this.hw.length;
		for (let i = 0; i < this.trees.length; i++) {
			if (this.rowsHidden && !this.trees[i].real) continue;
			let a = this.lod.enabled ? this.levels[i] : 0, o = this.slot[i];
			if (a === 0) {
				let t = e[o]++;
				this.meshes[2 * o].instanceMatrix.array.set(this.full.subarray(i * 16, i * 16 + 16), t * 16), this.meshes[2 * o + 1].instanceMatrix.array.set(this.full.subarray(i * 16, i * 16 + 16), t * 16), this.meshes[2 * o].instanceColor.array.set(this.barkRGB.subarray(i * 3, i * 3 + 3), t * 3), this.meshes[2 * o + 1].instanceColor.array.set(this.leafRGB.subarray(i * 3, i * 3 + 3), t * 3);
			} else if (a === 1 && this.cards && n) {
				let e = this.trees[i], a = e.h, s = 2 * this.hw[o] * a;
				Q.compose(Dt.set(this.boxes[i * 4], this.boxes[i * 4 + 1], this.boxes[i * 4 + 2]), Tt.setFromAxisAngle(Ot, e.rot), Et.set(s, s, a)), this.cards.setMatrixAt(t, Q);
				let c = Te(o, r);
				n.setXYZW(t, c.u, c.v, c.w, c.h), X.set(this.bakeCol[o].leaf), this.cards.setColorAt(t, $.setRGB(this.leafRGB[i * 3] / Math.max(.001, X.r), this.leafRGB[i * 3 + 1] / Math.max(.001, X.g), this.leafRGB[i * 3 + 2] / Math.max(.001, X.b))), t++;
			}
		}
		for (let t = 0; t < e.length; t++) for (let n of [this.meshes[2 * t], this.meshes[2 * t + 1]]) n.count = e[t], n.instanceMatrix.needsUpdate = !0, n.instanceColor && (n.instanceColor.needsUpdate = !0);
		this.cards && (this.cards.count = t, this.cards.instanceMatrix.needsUpdate = !0, this.cards.instanceColor && (this.cards.instanceColor.needsUpdate = !0), n && (n.needsUpdate = !0));
	}
	lodFrame(e, t, n) {
		if (!this.lod.enabled || !this.trees.length || !this.dirty && !g(e, this.lastVp)) return !1;
		for (let t = 0; t < 16; t++) this.lastVp[t] = e[t];
		this.dirty = !1, m(e, this.boxes, t, n, this.lod, this.levels), this.place();
		let r = h(this.levels, this.trees.length);
		return this.swaying = r.full > 0, !0;
	}
	roundCasters() {
		return this.trees.flatMap((e, t) => this.rowsHidden && !e.real ? [] : [{
			lng: e.lng,
			lat: e.lat,
			height: e.h,
			radius: (this.hw[this.slot[t]] ?? .3) * e.h
		}]);
	}
	shadowCasters() {
		return {
			meshes: this.meshes.filter((e) => e.count > 0),
			origin: this.origin,
			leafMap: this.mats?.leaf.map ?? null
		};
	}
	stats() {
		let e = this.meshes.reduce((e, t) => e + gt(t.geometry) * t.count, 0) + (this.cards ? gt(this.cards.geometry) * this.cards.count : 0), t = this.meshes.filter((e) => e.count > 0).length + (this.cards && this.cards.count > 0 ? 1 : 0);
		return {
			trees: this.trees.length,
			draws: t,
			triangles: e,
			...this.lod.enabled ? h(this.levels, this.trees.length) : {
				full: this.trees.length,
				card: 0,
				none: 0
			}
		};
	}
	onAdd(e, t) {
		this.map = e, this.gl = t, this.renderer = Se(e, t), this.removed && (this.removed = !1, this.set(this.input, this.look, this.lod)), this.tries = 0, e.on("terrain", this.ground), e.on("idle", this.onIdle), this.ground(), this.look.light === "scene" && !this.clock && Promise.all([import("./style-layers-BHgiFSu0.js").then((e) => e._), import("./atmosphere-DsO45wM7.js").then((e) => e.i)]).then(([t, n]) => {
			this.clock = {
				latest: t.latest,
				sunAt: n.sunAt
			}, this.sunKey = "", e.triggerRepaint();
		}).catch(() => void 0), this.prewarm();
	}
	ready = !1;
	prewarm(e = this.renderer) {
		this.ready = !1;
		let t = () => {
			this.ready = !0, this.map?.triggerRepaint();
		};
		return e?.compileAsync ? e.compileAsync(this.scene, this.camera).then(t, t) : (t(), Promise.resolve());
	}
	drawsNow = () => this.ready || f();
	settled = () => !!this.map && !this.removed && (this.ready || f()) && (this.missing === 0 || this.tries >= 6);
	drawMirror(e, t) {
		this.meshes.length && we(e, this.scene, this.mirrorCamera, t, this.origin);
	}
	mirrorCamera = new _e();
	onRemove() {
		this.map?.off("terrain", this.ground), this.map?.off("idle", this.onIdle);
		for (let e of this.meshes) e.dispose();
		this.dropCards(), this.matKey &&= (xt(this.matKey), ""), Ce(this.gl), this.renderer = void 0, this.gl = void 0, this.removed = !0;
	}
	dropCards() {
		this.cards &&= (this.group.remove(this.cards), this.cards.geometry.dispose(), this.cards.material.dispose(), this.cards.dispose(), void 0), this.atlas?.dispose(), this.atlas = void 0, this.baked = !1;
	}
	frameLight(e) {
		let t = this.mats.uniforms;
		if (this.look.light !== "scene") {
			this.sunKey !== "fixed" && (this.sunKey = "fixed", this.applyFixedLight()), t.uTransl.value = 0, t.uFill.value = 1;
			return;
		}
		if (this.clock && this.map) {
			let e = this.clock.latest(this.map), n = e.time ?? "now";
			if (n !== this.sunKey) {
				let t = this.clock.sunAt(e.place, e.time);
				this.sunLight(t.azimuth, t.altitude), this.sunKey = n;
			} else t.uSun.value.copy(this.sun.position).normalize(), t.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity), t.uTransl.value = .55;
			t.uFill.value = this.fill;
		}
		let n = F(this.camera, e, this.origin);
		Z.set(0, 0, 1, 0).applyMatrix4(St.copy(n).invert()), Math.abs(Z.w) > 1e-12 ? t.uEye.value.set(Z.x / Z.w, Z.y / Z.w, Z.z / Z.w) : t.uEye.value.set(0, 0, 1e5);
		let r = `${Math.round(this.sun.position.x * 20)}|${Math.round(this.sun.position.y * 20)}|${Math.round(this.sun.position.z * 20)}`;
		this.baked && this.bakedSun && r !== this.bakedSun && (this.baked = !1);
	}
	prerender() {
		let e = this.renderer;
		if (e && this.thumbsWanted && this.grownVariants.length && (this.ready || f()) && this.bakeThumbs(e), !e || !this.cards || this.baked || !this.grownVariants.length) return;
		let { width: t, height: n } = Ee(this.grownVariants.length);
		this.atlas?.dispose(), this.atlas = new de(t, n, {
			depthBuffer: !0,
			generateMipmaps: !0,
			minFilter: ee,
			magFilter: ue
		}), e.resetState(), Ae(e, this.atlas, this.grownVariants.map((e, t) => ({
			...e,
			hw: this.hw[t],
			leaf: this.bakeCol[t]?.leaf,
			barkCol: this.bakeCol[t]?.bark
		})), this.look, this.mats.leaf.map, {
			sun: this.sun,
			ambient: this.ambient,
			hemi: this.hemi
		}, {
			lift: this.mats.uniforms.uLift.value,
			fill: this.look.light === "scene" ? this.fill : 1
		}), this.bakedSun = `${Math.round(this.sun.position.x * 20)}|${Math.round(this.sun.position.y * 20)}|${Math.round(this.sun.position.z * 20)}`, e.resetState();
		let r = this.cards.material;
		this.cards.material = ke(this.atlas.texture), r.dispose(), this.baked = !0;
	}
	bakeThumbs(e) {
		let t = this.thumbsWanted;
		this.thumbsWanted = null;
		let n = this.grownVariants.map((e, t) => ({
			key: this.slotNames[t],
			v: e,
			s: t
		})).filter((e) => !t.keys || t.keys.includes(e.key));
		e.resetState();
		try {
			dt(e, n.map(({ key: e, v: t, s: n }) => ({
				key: e,
				bark: t.bark,
				leaves: t.leaves,
				hw: this.hw[n],
				barkColor: $.set(this.bakeCol[n].bark).clone(),
				leafColor: $.set(this.bakeCol[n].leaf).clone()
			})), this.mats.bark, this.mats.leaf, [
				this.sun,
				this.ambient,
				this.hemi
			], t.px, t.view ?? (this.map ? {
				pitch: this.map.getPitch(),
				bearing: this.map.getBearing()
			} : void 0));
		} catch (e) {
			console.error("tree thumbs: not baked", e);
		}
		e.resetState(), t.done?.();
	}
	render(e, r) {
		if (!this.renderer || !this.meshes.length || r.defaultProjectionData.projectionTransition > .01) return;
		let i = !!this.map?.getTerrain?.();
		if (i !== this.hadTerrain && (this.hadTerrain = i, this.tries = 0, this.ground()), this.missing > 0 && ++this.frames % (this.tries < 6 ? 8 : 30) == 0 && this.ground(), n.length) {
			let e = Math.round(Math.min(t.year, 3e3) * 2);
			e !== this.sinceY && (this.sinceY = e, this.ground());
		}
		if (i && this.trees.length && ++this.checkN % 30 == 0) {
			let e = this.trees.length;
			[
				0,
				Math.floor(e / 2),
				e - 1
			].some((e) => {
				let t = this.trees[e], n = this.map?.queryTerrainElevation?.([t.lng, t.lat]);
				return typeof n == "number" && Math.abs(this.boxes[e * 4 + 2] - (t.z ?? 0) - n) > 1;
			}) && (this.tries = 0, this.ground());
		}
		if (!this.drawsNow()) return;
		this.mats.uniforms.uTime.value = this.still ? 0 : p(), it(this.mats.uniforms, b());
		let a = this.growFrame(p());
		if (this.frameLight(r), this.lod.enabled) {
			let e = F(this.camera, r, this.origin).elements, t = this.renderer.domElement;
			this.lodFrame(e, t.clientWidth || t.width, t.clientHeight || t.height), this.cards && (this.cards.visible = this.baked);
		} else if (!this.still && this.look.wind > 0) {
			let e = F(this.camera, r, this.origin).elements, t = this.renderer.domElement;
			if (g(e, this.lastVp)) {
				for (let t = 0; t < 16; t++) this.lastVp[t] = e[t];
				let n = _(e, 0, 0, this.reach.z, this.reach.r, t.clientWidth || t.width, t.clientHeight || t.height);
				this.swaying = n.inView;
			}
		}
		let o = this.renderer;
		xe(this.gl, this.id, () => ye(o, this.scene, this.camera, r, this.origin)), (!this.still && this.look.wind > 0 && this.swaying || a) && be(this.map);
	}
}, At = (e) => e - Math.floor(e), jt = .02;
function Mt(e, t) {
	return !(t > 0) || e >= t ? 1 : jt + .98 * (1 - (1 - Math.max(0, e / t)) ** 3);
}
export { q as i, ft as n, mt as r, pt as t };
