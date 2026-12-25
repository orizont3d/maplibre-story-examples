import { a as e, c as t, s as n } from "./pixel-cloud-zAUZ9qtk.js";
import { t as r } from "./motion-jNm3kfKg.js";
import { n as i, t as a } from "./anim-clock-CYCznRoQ.js";
import { o } from "./perf-BRiEd4e3.js";
import { At as s, B as c, Bn as l, Cn as u, D as d, Dn as f, Dt as p, E as m, En as h, Et as g, Ft as _, Ht as v, In as y, It as b, Jt as x, K as ee, Kt as S, L as te, Lt as ne, Mn as re, Mt as C, Nn as ie, Nt as ae, O as oe, On as se, Ot as ce, Pn as le, Pt as ue, Rn as de, Rt as fe, U as pe, Vn as me, Vt as he, X as ge, Xt as _e, Yt as ve, Zt as ye, _ as be, _t as xe, ar as Se, at as Ce, b as we, bn as Te, cn as Ee, ct as De, dn as Oe, dt as ke, er as Ae, fn as je, g as Me, gn as Ne, gt as Pe, hn as Fe, ht as Ie, ir as Le, jt as Re, kt as ze, ln as Be, mn as Ve, nn as He, nr as w, nt as Ue, or as We, p as Ge, pn as Ke, q as qe, qt as Je, rn as Ye, rr as Xe, rt as Ze, sn as Qe, st as $e, tr as T, tt as et, v as tt, vt as nt, wt as rt, x as it, y as E, yt as at, z as ot, zn as st, zt as D } from "./three.module-DNVJTf8V.js";
import { r as ct } from "./layer-camera-Bt6SLn8n.js";
import { n as lt, r as ut } from "./renderers-B4sAkyYO.js";
import { a as dt, i as ft, n as pt, o as mt, r as ht, t as gt } from "./point-look-DnJFUSe7.js";
import { r as _t, t as vt } from "./BufferGeometryUtils-CAH3mnWo.js";
function yt(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = e.clone();
	return bt(e, r, function(e, r) {
		t.set(r, e), n.set(e, r);
	}), r.traverse(function(e) {
		if (!e.isSkinnedMesh) return;
		let r = e, i = t.get(e), a = i.skeleton.bones;
		r.skeleton = i.skeleton.clone(), r.bindMatrix.copy(i.bindMatrix), r.skeleton.bones = a.map(function(e) {
			return n.get(e);
		}), r.bind(r.skeleton, r.bindMatrix);
	}), r;
}
function bt(e, t, n) {
	n(e, t);
	for (let r = 0; r < e.children.length; r++) bt(e.children[r], t.children[r], n);
}
var xt = class extends ae {
	constructor(e) {
		super(e), this.dracoLoader = null, this.ktx2Loader = null, this.meshoptDecoder = null, this.pluginCallbacks = [], this.register(function(e) {
			return new Et(e);
		}), this.register(function(e) {
			return new Dt(e);
		}), this.register(function(e) {
			return new It(e);
		}), this.register(function(e) {
			return new Lt(e);
		}), this.register(function(e) {
			return new Rt(e);
		}), this.register(function(e) {
			return new kt(e);
		}), this.register(function(e) {
			return new At(e);
		}), this.register(function(e) {
			return new jt(e);
		}), this.register(function(e) {
			return new Mt(e);
		}), this.register(function(e) {
			return new Tt(e);
		}), this.register(function(e) {
			return new Nt(e);
		}), this.register(function(e) {
			return new Ot(e);
		}), this.register(function(e) {
			return new Ft(e);
		}), this.register(function(e) {
			return new Pt(e);
		}), this.register(function(e) {
			return new Ct(e);
		}), this.register(function(e) {
			return new zt(e, k.EXT_MESHOPT_COMPRESSION);
		}), this.register(function(e) {
			return new zt(e, k.KHR_MESHOPT_COMPRESSION);
		}), this.register(function(e) {
			return new Bt(e);
		});
	}
	load(e, t, n, r) {
		let i = this, a;
		if (this.resourcePath !== "") a = this.resourcePath;
		else if (this.path !== "") {
			let t = ue.extractUrlBase(e);
			a = ue.resolveURL(t, this.path);
		} else a = ue.extractUrlBase(e);
		this.manager.itemStart(e);
		let o = function(t) {
			r ? r(t) : console.error(t), i.manager.itemError(e), i.manager.itemEnd(e);
		}, s = new ge(this.manager);
		s.setPath(this.path), s.setResponseType("arraybuffer"), s.setRequestHeader(this.requestHeader), s.setWithCredentials(this.withCredentials), s.load(e, function(n) {
			try {
				i.parse(n, a, function(n) {
					t(n), i.manager.itemEnd(e);
				}, o);
			} catch (e) {
				o(e);
			}
		}, n, o);
	}
	setDRACOLoader(e) {
		return this.dracoLoader = e, this;
	}
	setKTX2Loader(e) {
		return this.ktx2Loader = e, this;
	}
	setMeshoptDecoder(e) {
		return this.meshoptDecoder = e, this;
	}
	register(e) {
		return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
	}
	unregister(e) {
		return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
	}
	parse(e, t, n, r) {
		let i, a = {}, o = {}, s = new TextDecoder();
		if (typeof e == "string") i = JSON.parse(e);
		else if (e instanceof ArrayBuffer) {
			if (s.decode(new Uint8Array(e, 0, 4)) === Vt) {
				try {
					a[k.KHR_BINARY_GLTF] = new Wt(e);
				} catch (e) {
					r && r(e);
					return;
				}
				i = JSON.parse(a[k.KHR_BINARY_GLTF].content);
			} else i = JSON.parse(s.decode(e));
		} else i = e;
		if (i.asset === void 0 || i.asset.version[0] < 2) {
			r && r(/* @__PURE__ */ Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
			return;
		}
		let c = new pn(i, {
			path: t || this.resourcePath || "",
			crossOrigin: this.crossOrigin,
			requestHeader: this.requestHeader,
			manager: this.manager,
			ktx2Loader: this.ktx2Loader,
			meshoptDecoder: this.meshoptDecoder
		});
		c.fileLoader.setRequestHeader(this.requestHeader);
		for (let e = 0; e < this.pluginCallbacks.length; e++) {
			let t = this.pluginCallbacks[e](c);
			t.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"), o[t.name] = t, a[t.name] = !0;
		}
		if (i.extensionsUsed) for (let e = 0; e < i.extensionsUsed.length; ++e) {
			let t = i.extensionsUsed[e], n = i.extensionsRequired || [];
			switch (t) {
				case k.KHR_MATERIALS_UNLIT:
					a[t] = new wt();
					break;
				case k.KHR_DRACO_MESH_COMPRESSION:
					a[t] = new Gt(i, this.dracoLoader);
					break;
				case k.KHR_TEXTURE_TRANSFORM:
					a[t] = new Kt();
					break;
				case k.KHR_MESH_QUANTIZATION:
					a[t] = new qt();
					break;
				default: n.indexOf(t) >= 0 && o[t] === void 0 && console.warn("THREE.GLTFLoader: Unknown extension \"" + t + "\".");
			}
		}
		c.setExtensions(a), c.setPlugins(o), c.parse(n, r);
	}
	parseAsync(e, t) {
		let n = this;
		return new Promise(function(r, i) {
			n.parse(e, t, r, i);
		});
	}
};
function St() {
	let e = {};
	return {
		get: function(t) {
			return e[t];
		},
		add: function(t, n) {
			e[t] = n;
		},
		remove: function(t) {
			delete e[t];
		},
		removeAll: function() {
			e = {};
		}
	};
}
function O(e, t, n) {
	let r = e.json.materials[t];
	return r.extensions && r.extensions[n] ? r.extensions[n] : null;
}
var k = {
	KHR_BINARY_GLTF: "KHR_binary_glTF",
	KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
	KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
	KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
	KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
	KHR_MATERIALS_IOR: "KHR_materials_ior",
	KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
	KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
	KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
	KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
	KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
	KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
	KHR_MATERIALS_VOLUME: "KHR_materials_volume",
	KHR_TEXTURE_BASISU: "KHR_texture_basisu",
	KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
	KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
	KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
	EXT_MATERIALS_BUMP: "EXT_materials_bump",
	EXT_TEXTURE_WEBP: "EXT_texture_webp",
	EXT_TEXTURE_AVIF: "EXT_texture_avif",
	EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
	KHR_MESHOPT_COMPRESSION: "KHR_meshopt_compression",
	EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
}, Ct = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_LIGHTS_PUNCTUAL, this.cache = {
			refs: {},
			uses: {}
		};
	}
	_markDefs() {
		let e = this.parser, t = this.parser.json.nodes || [];
		for (let n = 0, r = t.length; n < r; n++) {
			let r = t[n];
			r.extensions && r.extensions[this.name] && r.extensions[this.name].light !== void 0 && e._addNodeRef(this.cache, r.extensions[this.name].light);
		}
	}
	_loadLight(e) {
		let t = this.parser, n = "light:" + e, r = t.cache.get(n);
		if (r) return r;
		let i = t.json, a = ((i.extensions && i.extensions[this.name] || {}).lights || [])[e], o, s = new d(16777215);
		a.color !== void 0 && s.setRGB(a.color[0], a.color[1], a.color[2], C);
		let l = a.range === void 0 ? 0 : a.range;
		switch (a.type) {
			case "directional":
				o = new c(s), o.target.position.set(0, 0, -1), o.add(o.target);
				break;
			case "point":
				o = new Oe(s), o.distance = l;
				break;
			case "spot":
				o = new de(s), o.distance = l, a.spot = a.spot || {}, a.spot.innerConeAngle = a.spot.innerConeAngle === void 0 ? 0 : a.spot.innerConeAngle, a.spot.outerConeAngle = a.spot.outerConeAngle === void 0 ? Math.PI / 4 : a.spot.outerConeAngle, o.angle = a.spot.outerConeAngle, o.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle, o.target.position.set(0, 0, -1), o.add(o.target);
				break;
			default: throw Error("THREE.GLTFLoader: Unexpected light type: " + a.type);
		}
		return o.position.set(0, 0, 0), N(o, a), a.intensity !== void 0 && (o.intensity = a.intensity), o.name = t.createUniqueName(a.name || "light_" + e), r = Promise.resolve(o), t.cache.add(n, r), r;
	}
	getDependency(e, t) {
		if (e === "light") return this._loadLight(t);
	}
	createNodeAttachment(e) {
		let t = this, n = this.parser, r = n.json.nodes[e], i = (r.extensions && r.extensions[this.name] || {}).light;
		return i === void 0 ? null : this._loadLight(i).then(function(e) {
			return n._getNodeRef(t.cache, i, e);
		});
	}
}, wt = class {
	constructor() {
		this.name = k.KHR_MATERIALS_UNLIT;
	}
	getMaterialType() {
		return v;
	}
	extendParams(e, t, n) {
		let r = [];
		e.color = new d(1, 1, 1), e.opacity = 1;
		let i = t.pbrMetallicRoughness;
		if (i) {
			if (Array.isArray(i.baseColorFactor)) {
				let t = i.baseColorFactor;
				e.color.setRGB(t[0], t[1], t[2], C), e.opacity = t[3];
			}
			i.baseColorTexture !== void 0 && r.push(n.assignTexture(e, "map", i.baseColorTexture, h));
		}
		return Promise.all(r);
	}
}, Tt = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_EMISSIVE_STRENGTH;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		return n === null || n.emissiveStrength !== void 0 && (t.emissiveIntensity = n.emissiveStrength), Promise.resolve();
	}
}, Et = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_CLEARCOAT;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		if (n === null) return Promise.resolve();
		let r = [];
		if (n.clearcoatFactor !== void 0 && (t.clearcoat = n.clearcoatFactor), n.clearcoatTexture !== void 0 && r.push(this.parser.assignTexture(t, "clearcoatMap", n.clearcoatTexture)), n.clearcoatRoughnessFactor !== void 0 && (t.clearcoatRoughness = n.clearcoatRoughnessFactor), n.clearcoatRoughnessTexture !== void 0 && r.push(this.parser.assignTexture(t, "clearcoatRoughnessMap", n.clearcoatRoughnessTexture)), n.clearcoatNormalTexture !== void 0 && (r.push(this.parser.assignTexture(t, "clearcoatNormalMap", n.clearcoatNormalTexture)), n.clearcoatNormalTexture.scale !== void 0)) {
			let e = n.clearcoatNormalTexture.scale;
			t.clearcoatNormalScale = new T(e, e);
		}
		return Promise.all(r);
	}
}, Dt = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_DISPERSION;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		return n === null || (t.dispersion = n.dispersion === void 0 ? 0 : n.dispersion), Promise.resolve();
	}
}, Ot = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_IRIDESCENCE;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		if (n === null) return Promise.resolve();
		let r = [];
		return n.iridescenceFactor !== void 0 && (t.iridescence = n.iridescenceFactor), n.iridescenceTexture !== void 0 && r.push(this.parser.assignTexture(t, "iridescenceMap", n.iridescenceTexture)), n.iridescenceIor !== void 0 && (t.iridescenceIOR = n.iridescenceIor), t.iridescenceThicknessRange === void 0 && (t.iridescenceThicknessRange = [100, 400]), n.iridescenceThicknessMinimum !== void 0 && (t.iridescenceThicknessRange[0] = n.iridescenceThicknessMinimum), n.iridescenceThicknessMaximum !== void 0 && (t.iridescenceThicknessRange[1] = n.iridescenceThicknessMaximum), n.iridescenceThicknessTexture !== void 0 && r.push(this.parser.assignTexture(t, "iridescenceThicknessMap", n.iridescenceThicknessTexture)), Promise.all(r);
	}
}, kt = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_SHEEN;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		if (n === null) return Promise.resolve();
		let r = [];
		if (t.sheenColor = new d(0, 0, 0), t.sheenRoughness = 0, t.sheen = 1, n.sheenColorFactor !== void 0) {
			let e = n.sheenColorFactor;
			t.sheenColor.setRGB(e[0], e[1], e[2], C);
		}
		return n.sheenRoughnessFactor !== void 0 && (t.sheenRoughness = n.sheenRoughnessFactor), n.sheenColorTexture !== void 0 && r.push(this.parser.assignTexture(t, "sheenColorMap", n.sheenColorTexture, h)), n.sheenRoughnessTexture !== void 0 && r.push(this.parser.assignTexture(t, "sheenRoughnessMap", n.sheenRoughnessTexture)), Promise.all(r);
	}
}, At = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_TRANSMISSION;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		if (n === null) return Promise.resolve();
		let r = [];
		return n.transmissionFactor !== void 0 && (t.transmission = n.transmissionFactor), n.transmissionTexture !== void 0 && r.push(this.parser.assignTexture(t, "transmissionMap", n.transmissionTexture)), Promise.all(r);
	}
}, jt = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_VOLUME;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		if (n === null) return Promise.resolve();
		let r = [];
		t.thickness = n.thicknessFactor === void 0 ? 0 : n.thicknessFactor, n.thicknessTexture !== void 0 && r.push(this.parser.assignTexture(t, "thicknessMap", n.thicknessTexture)), t.attenuationDistance = n.attenuationDistance || Infinity;
		let i = n.attenuationColor || [
			1,
			1,
			1
		];
		return t.attenuationColor = new d().setRGB(i[0], i[1], i[2], C), Promise.all(r);
	}
}, Mt = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_IOR;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		return n === null || (t.ior = n.ior === void 0 ? 1.5 : n.ior, t.ior === 0 && (t.ior = 1e3)), Promise.resolve();
	}
}, Nt = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_SPECULAR;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		if (n === null) return Promise.resolve();
		let r = [];
		t.specularIntensity = n.specularFactor === void 0 ? 1 : n.specularFactor, n.specularTexture !== void 0 && r.push(this.parser.assignTexture(t, "specularIntensityMap", n.specularTexture));
		let i = n.specularColorFactor || [
			1,
			1,
			1
		];
		return t.specularColor = new d().setRGB(i[0], i[1], i[2], C), n.specularColorTexture !== void 0 && r.push(this.parser.assignTexture(t, "specularColorMap", n.specularColorTexture, h)), Promise.all(r);
	}
}, Pt = class {
	constructor(e) {
		this.parser = e, this.name = k.EXT_MATERIALS_BUMP;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		if (n === null) return Promise.resolve();
		let r = [];
		return t.bumpScale = n.bumpFactor === void 0 ? 1 : n.bumpFactor, n.bumpTexture !== void 0 && r.push(this.parser.assignTexture(t, "bumpMap", n.bumpTexture)), Promise.all(r);
	}
}, Ft = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_MATERIALS_ANISOTROPY;
	}
	getMaterialType(e) {
		return O(this.parser, e, this.name) === null ? null : S;
	}
	extendMaterialParams(e, t) {
		let n = O(this.parser, e, this.name);
		if (n === null) return Promise.resolve();
		let r = [];
		return n.anisotropyStrength !== void 0 && (t.anisotropy = n.anisotropyStrength), n.anisotropyRotation !== void 0 && (t.anisotropyRotation = n.anisotropyRotation), n.anisotropyTexture !== void 0 && r.push(this.parser.assignTexture(t, "anisotropyMap", n.anisotropyTexture)), Promise.all(r);
	}
}, It = class {
	constructor(e) {
		this.parser = e, this.name = k.KHR_TEXTURE_BASISU;
	}
	loadTexture(e) {
		let t = this.parser, n = t.json, r = n.textures[e];
		if (!r.extensions || !r.extensions[this.name]) return null;
		let i = r.extensions[this.name], a = t.options.ktx2Loader;
		if (!a) {
			if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0) throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
			return null;
		}
		return t.loadTextureImage(e, i.source, a);
	}
}, Lt = class {
	constructor(e) {
		this.parser = e, this.name = k.EXT_TEXTURE_WEBP;
	}
	loadTexture(e) {
		let t = this.name, n = this.parser, r = n.json, i = r.textures[e];
		if (!i.extensions || !i.extensions[t]) return null;
		let a = i.extensions[t], o = r.images[a.source], s = n.textureLoader;
		if (o.uri) {
			let e = n.options.manager.getHandler(o.uri);
			e !== null && (s = e);
		}
		return n.loadTextureImage(e, a.source, s);
	}
}, Rt = class {
	constructor(e) {
		this.parser = e, this.name = k.EXT_TEXTURE_AVIF;
	}
	loadTexture(e) {
		let t = this.name, n = this.parser, r = n.json, i = r.textures[e];
		if (!i.extensions || !i.extensions[t]) return null;
		let a = i.extensions[t], o = r.images[a.source], s = n.textureLoader;
		if (o.uri) {
			let e = n.options.manager.getHandler(o.uri);
			e !== null && (s = e);
		}
		return n.loadTextureImage(e, a.source, s);
	}
}, zt = class {
	constructor(e, t) {
		this.name = t, this.parser = e;
	}
	loadBufferView(e) {
		let t = this.parser.json, n = t.bufferViews[e];
		if (n.extensions && n.extensions[this.name]) {
			let e = n.extensions[this.name], r = this.parser.getDependency("buffer", e.buffer), i = this.parser.options.meshoptDecoder;
			if (!i || !i.supported) {
				if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0) throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
				return null;
			}
			return r.then(function(t) {
				let n = e.byteOffset || 0, r = e.byteLength || 0, a = e.count, o = e.byteStride, s = new Uint8Array(t, n, r);
				return i.decodeGltfBufferAsync ? i.decodeGltfBufferAsync(a, o, s, e.mode, e.filter).then(function(e) {
					return e.buffer;
				}) : i.ready.then(function() {
					let t = new ArrayBuffer(a * o);
					return i.decodeGltfBuffer(new Uint8Array(t), a, o, s, e.mode, e.filter), t;
				});
			});
		}
		return null;
	}
}, Bt = class {
	constructor(e) {
		this.name = k.EXT_MESH_GPU_INSTANCING, this.parser = e;
	}
	createNodeMesh(e) {
		let t = this.parser.json, n = t.nodes[e];
		if (!n.extensions || !n.extensions[this.name] || n.mesh === void 0) return null;
		let r = t.meshes[n.mesh];
		for (let e of r.primitives) if (e.mode !== A.TRIANGLES && e.mode !== A.TRIANGLE_STRIP && e.mode !== A.TRIANGLE_FAN && e.mode !== void 0) return null;
		let i = n.extensions[this.name].attributes, a = [], o = {};
		for (let e in i) a.push(this.parser.getDependency("accessor", i[e]).then((t) => (o[e] = t, o[e])));
		return a.length < 1 ? null : (a.push(this.parser.createNodeMesh(e)), Promise.all(a).then((e) => {
			let t = e.pop(), n = t.isGroup ? t.children : [t], r = e[0].count, i = [];
			for (let e of n) {
				let t = new D(), n = new w(), a = new Fe(), s = new w(1, 1, 1), c = new ke(e.geometry, e.material, r);
				for (let e = 0; e < r; e++) o.TRANSLATION && n.fromBufferAttribute(o.TRANSLATION, e), o.ROTATION && a.fromBufferAttribute(o.ROTATION, e), o.SCALE && s.fromBufferAttribute(o.SCALE, e), c.setMatrixAt(e, t.compose(n, a, s));
				let l = null;
				for (let e in o) if (e === "_COLOR_0") {
					let t = o[e];
					c.instanceColor = new De(t.array, t.itemSize, t.normalized);
				} else if (e !== "TRANSLATION" && e !== "ROTATION" && e !== "SCALE") {
					if (l === null) {
						let e = c.geometry;
						l = new we(), l.name = e.name;
						for (let t in e.attributes) l.setAttribute(t, e.attributes[t]);
						for (let t in e.morphAttributes) l.morphAttributes[t] = e.morphAttributes[t];
						e.index !== null && l.setIndex(e.index), l.morphTargetsRelative = e.morphTargetsRelative;
						for (let t of e.groups) l.addGroup(t.start, t.count, t.materialIndex);
						e.boundingBox !== null && (l.boundingBox = e.boundingBox.clone()), e.boundingSphere !== null && (l.boundingSphere = e.boundingSphere.clone()), l.drawRange.start = e.drawRange.start, l.drawRange.count = e.drawRange.count, l.userData = Object.assign({}, e.userData), c.geometry = l;
					}
					let t = o[e];
					l.setAttribute(e, new De(t.array, t.itemSize, t.normalized));
				}
				Ye.prototype.copy.call(c, e), this.parser.assignFinalMaterial(c), i.push(c);
			}
			return t.isGroup ? (t.clear(), t.add(...i), t) : i[0];
		}));
	}
}, Vt = "glTF", Ht = 12, Ut = {
	JSON: 1313821514,
	BIN: 5130562
}, Wt = class {
	constructor(e) {
		this.name = k.KHR_BINARY_GLTF, this.content = null, this.body = null;
		let t = new DataView(e, 0, Ht), n = new TextDecoder();
		if (this.header = {
			magic: n.decode(new Uint8Array(e.slice(0, 4))),
			version: t.getUint32(4, !0),
			length: t.getUint32(8, !0)
		}, this.header.magic !== Vt) throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
		if (this.header.version < 2) throw Error("THREE.GLTFLoader: Legacy binary file detected.");
		let r = this.header.length - Ht, i = new DataView(e, Ht), a = 0;
		for (; a < r;) {
			let t = i.getUint32(a, !0);
			a += 4;
			let r = i.getUint32(a, !0);
			if (a += 4, r === Ut.JSON) {
				let r = new Uint8Array(e, Ht + a, t);
				this.content = n.decode(r);
			} else if (r === Ut.BIN) {
				let n = Ht + a;
				this.body = e.slice(n, n + t);
			}
			a += t;
		}
		if (this.content === null) throw Error("THREE.GLTFLoader: JSON content not found.");
	}
}, Gt = class {
	constructor(e, t) {
		if (!t) throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
		this.name = k.KHR_DRACO_MESH_COMPRESSION, this.json = e, this.dracoLoader = t, this.dracoLoader.preload();
	}
	decodePrimitive(e, t) {
		let n = this.json, r = this.dracoLoader, i = e.extensions[this.name].bufferView, a = e.extensions[this.name].attributes, o = {}, s = {}, c = {};
		for (let e in a) {
			let t = tn[e] || e.toLowerCase();
			o[t] = a[e];
		}
		for (let t in e.attributes) {
			let r = tn[t] || t.toLowerCase();
			if (a[t] !== void 0) {
				let i = n.accessors[e.attributes[t]];
				c[r] = Zt[i.componentType].name, s[r] = i.normalized === !0;
			}
		}
		return t.getDependency("bufferView", i).then(function(e) {
			return new Promise(function(t, n) {
				r.decodeDracoFile(e, function(e) {
					for (let t in e.attributes) {
						let n = e.attributes[t], r = s[t];
						r !== void 0 && (n.normalized = r);
					}
					t(e);
				}, o, c, C, n);
			});
		});
	}
}, Kt = class {
	constructor() {
		this.name = k.KHR_TEXTURE_TRANSFORM;
	}
	extendTexture(e, t) {
		if ((t.texCoord === void 0 || t.texCoord === e.channel) && t.offset === void 0 && t.rotation === void 0 && t.scale === void 0) return e;
		if (e = e.clone(), t.texCoord !== void 0 && (e.channel = t.texCoord), t.offset !== void 0 && e.offset.fromArray(t.offset), t.rotation !== void 0 && (e.rotation = t.rotation), t.scale !== void 0 && e.repeat.fromArray(t.scale), t.rotation !== void 0) {
			let t = Math.cos(e.rotation), n = Math.sin(e.rotation);
			e.matrix.set(e.repeat.x * t, e.repeat.y * n, e.offset.x, -e.repeat.x * n, e.repeat.y * t, e.offset.y, 0, 0, 1), e.matrixAutoUpdate = !1;
		}
		return e.needsUpdate = !0, e;
	}
}, qt = class {
	constructor() {
		this.name = k.KHR_MESH_QUANTIZATION;
	}
}, Jt = class extends xe {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	copySampleValue_(e) {
		let t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r * 3 + r;
		for (let e = 0; e !== r; e++) t[e] = n[i + e];
		return t;
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = o * 2, c = o * 3, l = r - t, u = (n - t) / l, d = u * u, f = d * u, p = e * c, m = p - c, h = -2 * f + 3 * d, g = f - d, _ = 1 - h, v = g - d + u;
		for (let e = 0; e !== o; e++) {
			let t = a[m + e + o], n = a[m + e + s] * l, r = a[p + e + o], c = a[p + e] * l;
			i[e] = _ * t + v * n + h * r + g * c;
		}
		return i;
	}
}, Yt = new Fe(), Xt = class extends Jt {
	interpolate_(e, t, n, r) {
		let i = super.interpolate_(e, t, n, r);
		return Yt.fromArray(i).normalize().toArray(i), i;
	}
}, A = {
	FLOAT: 5126,
	FLOAT_MAT3: 35675,
	FLOAT_MAT4: 35676,
	FLOAT_VEC2: 35664,
	FLOAT_VEC3: 35665,
	FLOAT_VEC4: 35666,
	LINEAR: 9729,
	REPEAT: 10497,
	SAMPLER_2D: 35678,
	POINTS: 0,
	LINES: 1,
	LINE_LOOP: 2,
	LINE_STRIP: 3,
	TRIANGLES: 4,
	TRIANGLE_STRIP: 5,
	TRIANGLE_FAN: 6,
	UNSIGNED_BYTE: 5121,
	UNSIGNED_SHORT: 5123
}, Zt = {
	5120: Int8Array,
	5121: Uint8Array,
	5122: Int16Array,
	5123: Uint16Array,
	5125: Uint32Array,
	5126: Float32Array
}, Qt = {
	9728: ve,
	9729: ze,
	9984: ye,
	9985: Re,
	9986: _e,
	9987: s
}, $t = {
	33071: m,
	33648: x,
	10497: u
}, en = {
	SCALAR: 1,
	VEC2: 2,
	VEC3: 3,
	VEC4: 4,
	MAT2: 4,
	MAT3: 9,
	MAT4: 16
}, tn = {
	POSITION: "position",
	NORMAL: "normal",
	TANGENT: "tangent",
	TEXCOORD_0: "uv",
	TEXCOORD_1: "uv1",
	TEXCOORD_2: "uv2",
	TEXCOORD_3: "uv3",
	COLOR_0: "color",
	WEIGHTS_0: "skinWeight",
	JOINTS_0: "skinIndex"
}, j = {
	scale: "scale",
	translation: "position",
	rotation: "quaternion",
	weights: "morphTargetInfluences"
}, nn = {
	CUBICSPLINE: void 0,
	LINEAR: at,
	STEP: nt
}, rn = {
	OPAQUE: "OPAQUE",
	MASK: "MASK",
	BLEND: "BLEND"
};
function an(e) {
	return e.DefaultMaterial === void 0 && (e.DefaultMaterial = new Je({
		color: 16777215,
		emissive: 0,
		metalness: 1,
		roughness: 1,
		transparent: !1,
		depthTest: !0,
		side: 0
	})), e.DefaultMaterial;
}
function M(e, t, n) {
	for (let r in n.extensions) e[r] === void 0 && (t.userData.gltfExtensions = t.userData.gltfExtensions || {}, t.userData.gltfExtensions[r] = n.extensions[r]);
}
function N(e, t) {
	t.extras !== void 0 && (typeof t.extras == "object" ? Object.assign(e.userData, t.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
}
function on(e, t, n) {
	let r = !1, i = !1, a = !1;
	for (let e = 0, n = t.length; e < n; e++) {
		let n = t[e];
		if (n.POSITION !== void 0 && (r = !0), n.NORMAL !== void 0 && (i = !0), n.COLOR_0 !== void 0 && (a = !0), r && i && a) break;
	}
	if (!r && !i && !a) return Promise.resolve(e);
	let o = [], s = [], c = [];
	for (let l = 0, u = t.length; l < u; l++) {
		let u = t[l];
		if (r) {
			let t = u.POSITION === void 0 ? e.attributes.position : n.getDependency("accessor", u.POSITION);
			o.push(t);
		}
		if (i) {
			let t = u.NORMAL === void 0 ? e.attributes.normal : n.getDependency("accessor", u.NORMAL);
			s.push(t);
		}
		if (a) {
			let t = u.COLOR_0 === void 0 ? e.attributes.color : n.getDependency("accessor", u.COLOR_0);
			c.push(t);
		}
	}
	return Promise.all([
		Promise.all(o),
		Promise.all(s),
		Promise.all(c)
	]).then(function(t) {
		let n = t[0], o = t[1], s = t[2];
		return r && (e.morphAttributes.position = n), i && (e.morphAttributes.normal = o), a && (e.morphAttributes.color = s), e.morphTargetsRelative = !0, e;
	});
}
function sn(e, t) {
	if (e.updateMorphTargets(), t.weights !== void 0) for (let n = 0, r = t.weights.length; n < r; n++) e.morphTargetInfluences[n] = t.weights[n];
	if (t.extras && Array.isArray(t.extras.targetNames)) {
		let n = t.extras.targetNames;
		if (e.morphTargetInfluences.length === n.length) {
			e.morphTargetDictionary = {};
			for (let t = 0, r = n.length; t < r; t++) e.morphTargetDictionary[n[t]] = t;
		} else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
	}
}
function cn(e) {
	let t, n = e.extensions && e.extensions[k.KHR_DRACO_MESH_COMPRESSION];
	if (t = n ? "draco:" + n.bufferView + ":" + n.indices + ":" + ln(n.attributes) : e.indices + ":" + ln(e.attributes) + ":" + e.mode, e.targets !== void 0) for (let n = 0, r = e.targets.length; n < r; n++) t += ":" + ln(e.targets[n]);
	return t;
}
function ln(e) {
	let t = "", n = Object.keys(e).sort();
	for (let r = 0, i = n.length; r < i; r++) t += n[r] + ":" + e[n[r]] + ";";
	return t;
}
function un(e) {
	switch (e) {
		case Int8Array: return 1 / 127;
		case Uint8Array: return 1 / 255;
		case Int16Array: return 1 / 32767;
		case Uint16Array: return 1 / 65535;
		default: throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
	}
}
function dn(e) {
	return e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : e.search(/\.webp($|\?)/i) > 0 || e.search(/^data\:image\/webp/) === 0 ? "image/webp" : e.search(/\.ktx2($|\?)/i) > 0 || e.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png";
}
var fn = new D(), pn = class {
	constructor(e = {}, t = {}) {
		this.json = e, this.extensions = {}, this.plugins = {}, this.options = t, this.cache = new St(), this.associations = /* @__PURE__ */ new Map(), this.primitiveCache = {}, this.nodeCache = {}, this.meshCache = {
			refs: {},
			uses: {}
		}, this.cameraCache = {
			refs: {},
			uses: {}
		}, this.lightCache = {
			refs: {},
			uses: {}
		}, this.sourceCache = {}, this.textureCache = {}, this.nodeNamesUsed = {};
		let n = !1, r = -1, i = !1, a = -1;
		if (typeof navigator < "u" && navigator.userAgent !== void 0) {
			let e = navigator.userAgent;
			n = /^((?!chrome|android).)*safari/i.test(e) === !0;
			let t = e.match(/Version\/(\d+)/);
			r = n && t ? parseInt(t[1], 10) : -1, i = e.indexOf("Firefox") > -1, a = i ? e.match(/Firefox\/([0-9]+)\./)[1] : -1;
		}
		this.textureLoader = typeof createImageBitmap > "u" || n && r < 17 || i && a < 98 ? new l(this.options.manager) : new $e(this.options.manager), this.textureLoader.setCrossOrigin(this.options.crossOrigin), this.textureLoader.setRequestHeader(this.options.requestHeader), this.fileLoader = new ge(this.options.manager), this.fileLoader.setResponseType("arraybuffer"), this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0);
	}
	setExtensions(e) {
		this.extensions = e;
	}
	setPlugins(e) {
		this.plugins = e;
	}
	parse(e, t) {
		let n = this, r = this.json, i = this.extensions;
		this.cache.removeAll(), this.nodeCache = {}, this._invokeAll(function(e) {
			return e._markDefs && e._markDefs();
		}), Promise.all(this._invokeAll(function(e) {
			return e.beforeRoot && e.beforeRoot();
		})).then(function() {
			return Promise.all([
				n.getDependencies("scene"),
				n.getDependencies("animation"),
				n.getDependencies("camera")
			]);
		}).then(function(t) {
			let a = {
				scene: t[0][r.scene || 0],
				scenes: t[0],
				animations: t[1],
				cameras: t[2],
				asset: r.asset,
				parser: n,
				userData: {}
			};
			return M(i, a, r), N(a, r), Promise.all(n._invokeAll(function(e) {
				return e.afterRoot && e.afterRoot(a);
			})).then(function() {
				for (let e of a.scenes) e.updateMatrixWorld();
				e(a);
			});
		}).catch(t);
	}
	_markDefs() {
		let e = this.json.nodes || [], t = this.json.skins || [], n = this.json.meshes || [];
		for (let n = 0, r = t.length; n < r; n++) {
			let r = t[n].joints;
			for (let t = 0, n = r.length; t < n; t++) e[r[t]].isBone = !0;
		}
		for (let t = 0, r = e.length; t < r; t++) {
			let r = e[t];
			r.mesh !== void 0 && (this._addNodeRef(this.meshCache, r.mesh), r.skin !== void 0 && (n[r.mesh].isSkinnedMesh = !0)), r.camera !== void 0 && this._addNodeRef(this.cameraCache, r.camera);
		}
	}
	_addNodeRef(e, t) {
		t !== void 0 && (e.refs[t] === void 0 && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
	}
	_getNodeRef(e, t, n) {
		if (e.refs[t] <= 1) return n;
		let r = n.clone(), i = (e, t) => {
			let n = this.associations.get(e);
			n != null && this.associations.set(t, n);
			for (let [n, r] of e.children.entries()) i(r, t.children[n]);
		};
		return i(n, r), r.name += "_instance_" + e.uses[t]++, r;
	}
	_invokeOne(e) {
		let t = Object.values(this.plugins);
		t.push(this);
		for (let n = 0; n < t.length; n++) {
			let r = e(t[n]);
			if (r) return r;
		}
		return null;
	}
	_invokeAll(e) {
		let t = Object.values(this.plugins);
		t.unshift(this);
		let n = [];
		for (let r = 0; r < t.length; r++) {
			let i = e(t[r]);
			i && n.push(i);
		}
		return n;
	}
	getDependency(e, t) {
		let n = e + ":" + t, r = this.cache.get(n);
		if (!r) {
			switch (e) {
				case "scene":
					r = this.loadScene(t);
					break;
				case "node":
					r = this._invokeOne(function(e) {
						return e.loadNode && e.loadNode(t);
					});
					break;
				case "mesh":
					r = this._invokeOne(function(e) {
						return e.loadMesh && e.loadMesh(t);
					});
					break;
				case "accessor":
					r = this.loadAccessor(t);
					break;
				case "bufferView":
					r = this._invokeOne(function(e) {
						return e.loadBufferView && e.loadBufferView(t);
					});
					break;
				case "buffer":
					r = this.loadBuffer(t);
					break;
				case "material":
					r = this._invokeOne(function(e) {
						return e.loadMaterial && e.loadMaterial(t);
					});
					break;
				case "texture":
					r = this._invokeOne(function(e) {
						return e.loadTexture && e.loadTexture(t);
					});
					break;
				case "skin":
					r = this.loadSkin(t);
					break;
				case "animation":
					r = this._invokeOne(function(e) {
						return e.loadAnimation && e.loadAnimation(t);
					});
					break;
				case "camera":
					r = this.loadCamera(t);
					break;
				default: if (r = this._invokeOne(function(n) {
					return n != this && n.getDependency && n.getDependency(e, t);
				}), !r) throw Error("Unknown type: " + e);
			}
			this.cache.add(n, r);
		}
		return r;
	}
	getDependencies(e) {
		let t = this.cache.get(e);
		if (!t) {
			let n = this, r = this.json[e + (e === "mesh" ? "es" : "s")] || [];
			t = Promise.all(r.map(function(t, r) {
				return n.getDependency(e, r);
			})), this.cache.add(e, t);
		}
		return t;
	}
	loadBuffer(e) {
		let t = this.json.buffers[e], n = this.fileLoader;
		if (t.type && t.type !== "arraybuffer") throw Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
		if (t.uri === void 0 && e === 0) return Promise.resolve(this.extensions[k.KHR_BINARY_GLTF].body);
		let r = this.options;
		return new Promise(function(e, i) {
			n.load(ue.resolveURL(t.uri, r.path), e, void 0, function() {
				i(/* @__PURE__ */ Error("THREE.GLTFLoader: Failed to load buffer \"" + t.uri + "\"."));
			});
		});
	}
	loadBufferView(e) {
		let t = this.json.bufferViews[e];
		return this.getDependency("buffer", t.buffer).then(function(e) {
			let n = t.byteLength || 0, r = t.byteOffset || 0;
			return e.slice(r, r + n);
		});
	}
	loadAccessor(e) {
		let t = this, n = this.json, r = this.json.accessors[e];
		if (r.bufferView === void 0 && r.sparse === void 0) {
			let e = en[r.type], t = Zt[r.componentType], n = r.normalized === !0, i = new t(r.count * e);
			return Promise.resolve(new E(i, e, n));
		}
		let i = [];
		return r.bufferView === void 0 ? i.push(null) : i.push(this.getDependency("bufferView", r.bufferView)), r.sparse !== void 0 && (i.push(this.getDependency("bufferView", r.sparse.indices.bufferView)), i.push(this.getDependency("bufferView", r.sparse.values.bufferView))), Promise.all(i).then(function(e) {
			let i = e[0], a = en[r.type], o = Zt[r.componentType], s = o.BYTES_PER_ELEMENT, c = s * a, l = r.byteOffset || 0, u = r.bufferView === void 0 ? void 0 : n.bufferViews[r.bufferView].byteStride, d = r.normalized === !0, f, p;
			if (u && u !== c) {
				let e = Math.floor(l / u), n = "InterleavedBuffer:" + r.bufferView + ":" + r.componentType + ":" + e + ":" + r.count, c = t.cache.get(n);
				c || (f = new o(i, e * u, r.count * u / s), c = new Ie(f, u / s), t.cache.add(n, c)), p = new Pe(c, a, l % u / s, d);
			} else f = i === null ? new o(r.count * a) : new o(i, l, r.count * a), p = new E(f, a, d);
			if (r.sparse !== void 0) {
				let t = en.SCALAR, n = Zt[r.sparse.indices.componentType], s = r.sparse.indices.byteOffset || 0, c = r.sparse.values.byteOffset || 0, l = new n(e[1], s, r.sparse.count * t), u = new o(e[2], c, r.sparse.count * a);
				i !== null && (p = new E(p.array.slice(), p.itemSize, p.normalized)), p.normalized = !1;
				for (let e = 0, t = l.length; e < t; e++) {
					let t = l[e];
					if (p.setX(t, u[e * a]), a >= 2 && p.setY(t, u[e * a + 1]), a >= 3 && p.setZ(t, u[e * a + 2]), a >= 4 && p.setW(t, u[e * a + 3]), a >= 5) throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
				}
				p.normalized = d;
			}
			return p;
		});
	}
	loadTexture(e) {
		let t = this.json, n = this.options, r = t.textures[e].source, i = t.images[r], a = this.textureLoader;
		if (i.uri) {
			let e = n.manager.getHandler(i.uri);
			e !== null && (a = e);
		}
		return this.loadTextureImage(e, r, a);
	}
	loadTextureImage(e, t, n) {
		let r = this, i = this.json, a = i.textures[e], o = i.images[t], s = (o.uri || o.bufferView) + ":" + a.sampler;
		if (this.textureCache[s]) return this.textureCache[s];
		let c = this.loadImageSource(t, n).then(function(t) {
			t.flipY = !1, t.name = a.name || o.name || "", t.name === "" && typeof o.uri == "string" && o.uri.startsWith("data:image/") === !1 && (t.name = o.uri);
			let n = (i.samplers || {})[a.sampler] || {};
			return t.magFilter = Qt[n.magFilter] || 1006, t.minFilter = Qt[n.minFilter] || 1008, t.wrapS = $t[n.wrapS] || 1e3, t.wrapT = $t[n.wrapT] || 1e3, t.generateMipmaps = !t.isCompressedTexture && t.minFilter !== 1003 && t.minFilter !== 1006, r.associations.set(t, { textures: e }), t;
		}).catch(function() {
			return null;
		});
		return this.textureCache[s] = c, c;
	}
	loadImageSource(e, t) {
		let n = this, r = this.json, i = this.options;
		if (this.sourceCache[e] !== void 0) return this.sourceCache[e].then((e) => e.clone());
		let a = r.images[e], o = self.URL || self.webkitURL, s = a.uri || "", c = !1;
		if (a.bufferView !== void 0) s = n.getDependency("bufferView", a.bufferView).then(function(e) {
			c = !0;
			let t = new Blob([e], { type: a.mimeType });
			return s = o.createObjectURL(t), s;
		});
		else if (a.uri === void 0) throw Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
		let l = Promise.resolve(s).then(function(e) {
			return new Promise(function(n, r) {
				let a = n;
				t.isImageBitmapLoader === !0 && (a = function(e) {
					let t = new st(e);
					t.needsUpdate = !0, n(t);
				}), t.load(ue.resolveURL(e, i.path), a, void 0, r);
			});
		}).then(function(e) {
			return c === !0 && o.revokeObjectURL(s), N(e, a), e.userData.mimeType = a.mimeType || dn(a.uri), e;
		}).catch(function(e) {
			throw console.error("THREE.GLTFLoader: Couldn't load texture", s), e;
		});
		return this.sourceCache[e] = l, l;
	}
	assignTexture(e, t, n, r) {
		let i = this;
		return this.getDependency("texture", n.index).then(function(a) {
			if (!a) return null;
			if (n.texCoord !== void 0 && n.texCoord > 0 && (a = a.clone(), a.channel = n.texCoord), i.extensions[k.KHR_TEXTURE_TRANSFORM]) {
				let e = n.extensions === void 0 ? void 0 : n.extensions[k.KHR_TEXTURE_TRANSFORM];
				if (e) {
					let t = i.associations.get(a);
					a = i.extensions[k.KHR_TEXTURE_TRANSFORM].extendTexture(a, e), i.associations.set(a, t);
				}
			}
			return r !== void 0 && (a.colorSpace = r), e[t] = a, a;
		});
	}
	assignFinalMaterial(e) {
		let t = e.geometry, n = e.material, r = t.attributes.tangent === void 0, i = t.attributes.color !== void 0, a = t.attributes.normal === void 0;
		if (e.isPoints) {
			let e = "PointsMaterial:" + n.uuid, t = this.cache.get(e);
			t || (t = new Ke(), b.prototype.copy.call(t, n), t.color.copy(n.color), t.map = n.map, t.sizeAttenuation = !1, this.cache.add(e, t)), n = t;
		} else if (e.isLine) {
			let e = "LineBasicMaterial:" + n.uuid, t = this.cache.get(e);
			t || (t = new g(), b.prototype.copy.call(t, n), t.color.copy(n.color), t.map = n.map, this.cache.add(e, t)), n = t;
		}
		if (r || i || a) {
			let e = "ClonedMaterial:" + n.uuid + ":";
			r && (e += "derivative-tangents:"), i && (e += "vertex-colors:"), a && (e += "flat-shading:");
			let t = this.cache.get(e);
			t || (t = n.clone(), i && (t.vertexColors = !0), a && (t.flatShading = !0), r && (t.normalScale && (t.normalScale.y *= -1), t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)), this.cache.add(e, t), this.associations.set(t, this.associations.get(n))), n = t;
		}
		e.material = n;
	}
	getMaterialType() {
		return Je;
	}
	loadMaterial(e) {
		let t = this, n = this.json, r = this.extensions, i = n.materials[e], a, o = {}, s = i.extensions || {}, c = [];
		if (s[k.KHR_MATERIALS_UNLIT]) {
			let e = r[k.KHR_MATERIALS_UNLIT];
			a = e.getMaterialType(), c.push(e.extendParams(o, i, t));
		} else {
			let n = i.pbrMetallicRoughness || {};
			if (o.color = new d(1, 1, 1), o.opacity = 1, Array.isArray(n.baseColorFactor)) {
				let e = n.baseColorFactor;
				o.color.setRGB(e[0], e[1], e[2], C), o.opacity = e[3];
			}
			n.baseColorTexture !== void 0 && c.push(t.assignTexture(o, "map", n.baseColorTexture, h)), o.metalness = n.metallicFactor === void 0 ? 1 : n.metallicFactor, o.roughness = n.roughnessFactor === void 0 ? 1 : n.roughnessFactor, n.metallicRoughnessTexture !== void 0 && (c.push(t.assignTexture(o, "metalnessMap", n.metallicRoughnessTexture)), c.push(t.assignTexture(o, "roughnessMap", n.metallicRoughnessTexture))), a = this._invokeOne(function(t) {
				return t.getMaterialType && t.getMaterialType(e);
			}), c.push(Promise.all(this._invokeAll(function(t) {
				return t.extendMaterialParams && t.extendMaterialParams(e, o);
			})));
		}
		i.doubleSided === !0 && (o.side = 2);
		let l = i.alphaMode || rn.OPAQUE;
		if (l === rn.BLEND ? (o.transparent = !0, o.depthWrite = !1) : (o.transparent = !1, l === rn.MASK && (o.alphaTest = i.alphaCutoff === void 0 ? .5 : i.alphaCutoff)), i.normalTexture !== void 0 && a !== v && (c.push(t.assignTexture(o, "normalMap", i.normalTexture)), o.normalScale = new T(1, 1), i.normalTexture.scale !== void 0)) {
			let e = i.normalTexture.scale;
			o.normalScale.set(e, e);
		}
		if (i.occlusionTexture !== void 0 && a !== v && (c.push(t.assignTexture(o, "aoMap", i.occlusionTexture)), i.occlusionTexture.strength !== void 0 && (o.aoMapIntensity = i.occlusionTexture.strength)), i.emissiveFactor !== void 0 && a !== v) {
			let e = i.emissiveFactor;
			o.emissive = new d().setRGB(e[0], e[1], e[2], C);
		}
		return i.emissiveTexture !== void 0 && a !== v && c.push(t.assignTexture(o, "emissiveMap", i.emissiveTexture, h)), Promise.all(c).then(function() {
			let n = new a(o);
			return i.name && (n.name = i.name), N(n, i), t.associations.set(n, { materials: e }), i.extensions && M(r, n, i), n;
		});
	}
	createUniqueName(e) {
		let t = Ve.sanitizeNodeName(e || "");
		return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
	}
	loadGeometries(e) {
		let t = this, n = this.extensions, r = this.primitiveCache;
		function i(e) {
			return n[k.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, t).then(function(n) {
				return hn(n, e, t);
			});
		}
		let a = [];
		for (let n = 0, o = e.length; n < o; n++) {
			let o = e[n], s = cn(o), c = r[s];
			if (c) a.push(c.promise);
			else {
				let e;
				e = o.extensions && o.extensions[k.KHR_DRACO_MESH_COMPRESSION] ? i(o) : hn(new we(), o, t), o.mode === A.TRIANGLE_STRIP ? e = e.then((e) => _t(e, 1)) : o.mode === A.TRIANGLE_FAN && (e = e.then((e) => _t(e, 2))), r[s] = {
					primitive: o,
					promise: e
				}, a.push(e);
			}
		}
		return Promise.all(a);
	}
	loadMesh(e) {
		let t = this, n = this.json, r = this.extensions, i = n.meshes[e], a = i.primitives, o = [];
		for (let e = 0, t = a.length; e < t; e++) {
			let t = a[e].material === void 0 ? an(this.cache) : this.getDependency("material", a[e].material);
			o.push(t);
		}
		return o.push(t.loadGeometries(a)), Promise.all(o).then(async function(n) {
			let o = n.slice(0, n.length - 1), s = n[n.length - 1], c = [];
			for (let n = 0, l = s.length; n < l; n++) {
				let l = s[n], u = a[n], d, f = o[n];
				if (u.mode === A.TRIANGLES || u.mode === A.TRIANGLE_STRIP || u.mode === A.TRIANGLE_FAN || u.mode === void 0) {
					let e = i.isSkinnedMesh === !0, t = l.hasAttribute("skinIndex") && l.hasAttribute("skinWeight");
					e && t === !1 && console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."), d = e && t ? new ie(l, f) : new he(l, f), d.isSkinnedMesh === !0 && d.normalizeSkinWeights();
				} else if (u.mode === A.LINES) d = new ce(l, f);
				else if (u.mode === A.LINE_STRIP) d = new rt(l, f);
				else if (u.mode === A.LINE_LOOP) d = new p(l, f);
				else if (u.mode === A.POINTS) d = new je(l, f);
				else throw Error("THREE.GLTFLoader: Primitive mode unsupported: " + u.mode);
				Object.keys(d.geometry.morphAttributes).length > 0 && sn(d, i), d.name = t.createUniqueName(i.name || "mesh_" + e), N(d, i), u.extensions && M(r, d, u), t.assignFinalMaterial(d), c.push(d);
			}
			for (let n = 0, r = c.length; n < r; n++) t.associations.set(c[n], {
				meshes: e,
				primitives: n
			});
			if (c.length === 1) return i.extensions && M(r, c[0], i), c[0];
			let l = new Ze();
			i.extensions && M(r, l, i), t.associations.set(l, { meshes: e });
			for (let e = 0, t = c.length; e < t; e++) l.add(c[e]);
			return l;
		});
	}
	loadCamera(e) {
		let t, n = this.json.cameras[e], r = n[n.type];
		if (!r) console.warn("THREE.GLTFLoader: Missing camera parameters.");
		else return n.type === "perspective" ? t = new Ee(ne.radToDeg(r.yfov), r.aspectRatio || 1, r.znear || 1, r.zfar || 2e6) : n.type === "orthographic" && (t = new Qe(-r.xmag, r.xmag, r.ymag, -r.ymag, r.znear, r.zfar)), n.name && (t.name = this.createUniqueName(n.name)), N(t, n), Promise.resolve(t);
	}
	loadSkin(e) {
		let t = this.json.skins[e], n = [];
		for (let e = 0, r = t.joints.length; e < r; e++) n.push(this._loadNodeShallow(t.joints[e]));
		return t.inverseBindMatrices === void 0 ? n.push(null) : n.push(this.getDependency("accessor", t.inverseBindMatrices)), Promise.all(n).then(function(e) {
			let n = e.pop(), r = e, i = [], a = [];
			for (let e = 0, o = r.length; e < o; e++) {
				let o = r[e];
				if (o) {
					i.push(o);
					let t = new D();
					n !== null && t.fromArray(n.array, e * 16), a.push(t);
				} else console.warn("THREE.GLTFLoader: Joint \"%s\" could not be found.", t.joints[e]);
			}
			return new re(i, a);
		});
	}
	loadAnimation(e) {
		let t = this.json, n = this, r = t.animations[e], i = r.name ? r.name : "animation_" + e, a = [], o = [], s = [], c = [], l = [];
		for (let e = 0, t = r.channels.length; e < t; e++) {
			let t = r.channels[e], n = r.samplers[t.sampler], i = t.target, u = i.node, d = r.parameters === void 0 ? n.input : r.parameters[n.input], f = r.parameters === void 0 ? n.output : r.parameters[n.output];
			i.node !== void 0 && (a.push(this.getDependency("node", u)), o.push(this.getDependency("accessor", d)), s.push(this.getDependency("accessor", f)), c.push(n), l.push(i));
		}
		return Promise.all([
			Promise.all(a),
			Promise.all(o),
			Promise.all(s),
			Promise.all(c),
			Promise.all(l)
		]).then(function(e) {
			let t = e[0], a = e[1], o = e[2], s = e[3], c = e[4], l = [];
			for (let e = 0, r = t.length; e < r; e++) {
				let r = t[e], i = a[e], u = o[e], d = s[e], f = c[e];
				if (r === void 0) continue;
				r.updateMatrix && r.updateMatrix();
				let p = n._createAnimationTracks(r, i, u, d, f);
				if (p) for (let e = 0; e < p.length; e++) l.push(p[e]);
			}
			let u = new Ge(i, void 0, l);
			return N(u, r), u;
		});
	}
	createNodeMesh(e) {
		let t = this.json, n = this, r = t.nodes[e];
		return r.mesh === void 0 ? null : n.getDependency("mesh", r.mesh).then(function(e) {
			let t = n._getNodeRef(n.meshCache, r.mesh, e);
			return r.weights !== void 0 && t.traverse(function(e) {
				if (e.isMesh) for (let t = 0, n = r.weights.length; t < n; t++) e.morphTargetInfluences[t] = r.weights[t];
			}), t;
		});
	}
	loadNode(e) {
		let t = this.json, n = this, r = t.nodes[e], i = n._loadNodeShallow(e), a = [], o = r.children || [];
		for (let e = 0, t = o.length; e < t; e++) a.push(n.getDependency("node", o[e]));
		let s = r.skin === void 0 ? Promise.resolve(null) : n.getDependency("skin", r.skin);
		return Promise.all([
			i,
			Promise.all(a),
			s
		]).then(function(e) {
			let t = e[0], n = e[1], r = e[2];
			r !== null && t.traverse(function(e) {
				e.isSkinnedMesh && e.bind(r, fn);
			});
			for (let e = 0, r = n.length; e < r; e++) t.add(n[e]);
			if (t.userData.pivot !== void 0 && n.length > 0) {
				let e = t.userData.pivot, r = n[0];
				t.pivot = new w().fromArray(e), t.position.x -= e[0], t.position.y -= e[1], t.position.z -= e[2], r.position.set(0, 0, 0), delete t.userData.pivot;
			}
			return t;
		});
	}
	_loadNodeShallow(e) {
		let t = this.json, n = this.extensions, r = this;
		if (this.nodeCache[e] !== void 0) return this.nodeCache[e];
		let i = t.nodes[e], a = i.name ? r.createUniqueName(i.name) : "", o = [], s = r._invokeOne(function(t) {
			return t.createNodeMesh && t.createNodeMesh(e);
		});
		return s && o.push(s), i.camera !== void 0 && o.push(r.getDependency("camera", i.camera).then(function(e) {
			return r._getNodeRef(r.cameraCache, i.camera, e);
		})), r._invokeAll(function(t) {
			return t.createNodeAttachment && t.createNodeAttachment(e);
		}).forEach(function(e) {
			o.push(e);
		}), this.nodeCache[e] = Promise.all(o).then(function(t) {
			let o;
			if (o = i.isBone === !0 ? new Me() : t.length > 1 ? new Ze() : t.length === 1 ? t[0] : new Ye(), o !== t[0]) for (let e = 0, n = t.length; e < n; e++) o.add(t[e]);
			if (i.name && (o.userData.name = i.name, o.name = a), N(o, i), i.extensions && M(n, o, i), i.matrix !== void 0) {
				let e = new D();
				e.fromArray(i.matrix), o.applyMatrix4(e);
			} else i.translation !== void 0 && o.position.fromArray(i.translation), i.rotation !== void 0 && o.quaternion.fromArray(i.rotation), i.scale !== void 0 && o.scale.fromArray(i.scale);
			if (!r.associations.has(o)) r.associations.set(o, {});
			else if (i.mesh !== void 0 && r.meshCache.refs[i.mesh] > 1) {
				let e = r.associations.get(o);
				r.associations.set(o, { ...e });
			}
			return r.associations.get(o).nodes = e, o;
		}), this.nodeCache[e];
	}
	loadScene(e) {
		let t = this.extensions, n = this.json.scenes[e], r = this, i = new Ze();
		n.name && (i.name = r.createUniqueName(n.name)), N(i, n), n.extensions && M(t, i, n);
		let a = n.nodes || [], o = [];
		for (let e = 0, t = a.length; e < t; e++) o.push(r.getDependency("node", a[e]));
		return Promise.all(o).then(function(e) {
			for (let t = 0, n = e.length; t < n; t++) {
				let n = e[t];
				n.parent === null ? i.add(n) : i.add(yt(n));
			}
			return r.associations = ((e) => {
				let t = /* @__PURE__ */ new Map();
				for (let [e, n] of r.associations) (e instanceof b || e instanceof st) && t.set(e, n);
				return e.traverse((e) => {
					let n = r.associations.get(e);
					n != null && t.set(e, n);
				}), t;
			})(i), i;
		});
	}
	_createAnimationTracks(e, t, n, r, i) {
		let a = [], o = e.name ? e.name : e.uuid, s = [];
		function c(e) {
			e.morphTargetInfluences && s.push(e.name ? e.name : e.uuid);
		}
		j[i.path] === j.weights ? (c(e), e.isGroup && e.children.forEach(c)) : s.push(o);
		let l;
		switch (j[i.path]) {
			case j.weights:
				l = He;
				break;
			case j.rotation:
				l = Ne;
				break;
			case j.translation:
			case j.scale:
				l = Le;
				break;
			default: switch (n.itemSize) {
				case 1:
					l = He;
					break;
				default: l = Le;
			}
		}
		let u = r.interpolation === void 0 ? at : nn[r.interpolation], d = this._getArrayFromAccessor(n);
		for (let e = 0, n = s.length; e < n; e++) {
			let n = new l(s[e] + "." + j[i.path], t.array, d, u);
			r.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(n), a.push(n);
		}
		return a;
	}
	_getArrayFromAccessor(e) {
		let t = e.array;
		if (e.normalized) {
			let e = un(t.constructor), n = new Float32Array(t.length);
			for (let r = 0, i = t.length; r < i; r++) n[r] = t[r] * e;
			t = n;
		}
		return t;
	}
	_createCubicSplineTrackInterpolant(e) {
		e.createInterpolant = function(e) {
			return new (this instanceof Ne ? Xt : Jt)(this.times, this.values, this.getValueSize() / 3, e);
		}, e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0;
	}
};
function mn(e, t, n) {
	let r = t.attributes, i = new be();
	if (r.POSITION !== void 0) {
		let e = n.json.accessors[r.POSITION], t = e.min, a = e.max;
		if (t !== void 0 && a !== void 0) {
			if (i.set(new w(t[0], t[1], t[2]), new w(a[0], a[1], a[2])), e.normalized) {
				let t = un(Zt[e.componentType]);
				i.min.multiplyScalar(t), i.max.multiplyScalar(t);
			}
		} else {
			console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			return;
		}
	} else return;
	let a = t.targets;
	if (a !== void 0) {
		let e = new w(), t = new w();
		for (let r = 0, i = a.length; r < i; r++) {
			let i = a[r];
			if (i.POSITION !== void 0) {
				let r = n.json.accessors[i.POSITION], a = r.min, o = r.max;
				if (a !== void 0 && o !== void 0) {
					if (t.setX(Math.max(Math.abs(a[0]), Math.abs(o[0]))), t.setY(Math.max(Math.abs(a[1]), Math.abs(o[1]))), t.setZ(Math.max(Math.abs(a[2]), Math.abs(o[2]))), r.normalized) {
						let e = un(Zt[r.componentType]);
						t.multiplyScalar(e);
					}
					e.max(t);
				} else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			}
		}
		i.expandByVector(e);
	}
	e.boundingBox = i;
	let o = new le();
	i.getCenter(o.center), o.radius = i.min.distanceTo(i.max) / 2, e.boundingSphere = o;
}
function hn(e, t, n) {
	let r = t.attributes, i = [];
	function a(t, r) {
		return n.getDependency("accessor", t).then(function(t) {
			e.setAttribute(r, t);
		});
	}
	for (let t in r) {
		let n = tn[t] || t.toLowerCase();
		n in e.attributes || i.push(a(r[t], n));
	}
	if (t.indices !== void 0 && !e.index) {
		let r = n.getDependency("accessor", t.indices).then(function(t) {
			e.setIndex(t);
		});
		i.push(r);
	}
	return oe.workingColorSpace !== "srgb-linear" && "COLOR_0" in r && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${oe.workingColorSpace}" not supported.`), N(e, t), mn(e, t, n), Promise.all(i).then(function() {
		return t.targets === void 0 ? e : on(e, t.targets, n);
	});
}
function gn(e) {
	try {
		let t = typeof location < "u" ? location.href : void 0;
		return new URL(e, t).origin;
	} catch {
		return null;
	}
}
function _n(e) {
	if (!e) return null;
	let t = e.length, n = e.indexOf("?"), r = e.indexOf("#");
	n !== -1 && (t = Math.min(t, n)), r !== -1 && (t = Math.min(t, r));
	let i = e.lastIndexOf(".", t), a = e.lastIndexOf("/", t), o = e.indexOf("://");
	return o !== -1 && o + 2 === a || i === -1 || i < a ? null : e.substring(i + 1, t) || null;
}
var vn = class {
	static pending = /* @__PURE__ */ new Map();
	static session = null;
	static setXRSession(e) {
		e !== this.session && (this.flushPending(), this.session = e);
	}
	static requestAnimationFrame(e) {
		let { session: t, pending: n } = this, r, i = () => {
			n.delete(r), e();
		};
		return r = t ? t.requestAnimationFrame(i) : requestAnimationFrame(i), n.set(r, e), r;
	}
	static cancelAnimationFrame(e) {
		let { pending: t, session: n } = this;
		t.delete(e), n ? n.cancelAnimationFrame(e) : cancelAnimationFrame(e);
	}
	static flushPending() {
		this.pending.forEach((e, t) => {
			e(), this.cancelAnimationFrame(t);
		});
	}
}, yn = 2 ** 30, bn = class {
	get unloadPriorityCallback() {
		return this._unloadPriorityCallback;
	}
	set unloadPriorityCallback(e) {
		e.length === 1 ? (console.warn("LRUCache: \"unloadPriorityCallback\" function has been changed to take two arguments."), this._unloadPriorityCallback = (t, n) => {
			let r = e(t), i = e(n);
			return r < i ? -1 : +(r > i);
		}) : this._unloadPriorityCallback = e;
	}
	constructor() {
		this.minSize = 6e3, this.maxSize = 8e3, this.minBytesSize = .3 * yn, this.maxBytesSize = .4 * yn, this.unloadPercent = .05, this.autoMarkUnused = !0, this.cachedBytes = 0, this.itemSet = /* @__PURE__ */ new Map(), this.itemList = [], this.usedSet = /* @__PURE__ */ new Set(), this.callbacks = /* @__PURE__ */ new Map(), this.unloadingHandle = -1, this.bytesMap = /* @__PURE__ */ new Map(), this.loadedSet = /* @__PURE__ */ new Set(), this._unloadPriorityCallback = null;
		let e = this.itemSet;
		this.defaultPriorityCallback = (t) => e.get(t);
	}
	isFull() {
		return this.itemSet.size >= this.maxSize || this.cachedBytes >= this.maxBytesSize;
	}
	getMemoryUsage(e) {
		return this.bytesMap.get(e) || 0;
	}
	setMemoryUsage(e, t) {
		let { bytesMap: n, itemSet: r } = this;
		r.has(e) && (t = Math.round(t), this.cachedBytes -= n.get(e) || 0, n.set(e, t), this.cachedBytes += t);
	}
	add(e, t) {
		let n = this.itemSet;
		if (n.has(e) || this.isFull()) return !1;
		let r = this.usedSet, i = this.itemList, a = this.callbacks;
		return i.push(e), r.add(e), n.set(e, Date.now()), a.set(e, t), !0;
	}
	has(e) {
		return this.itemSet.has(e);
	}
	remove(e) {
		let t = this.usedSet, n = this.itemSet, r = this.itemList, i = this.bytesMap, a = this.callbacks, o = this.loadedSet;
		if (n.has(e)) {
			this.cachedBytes -= i.get(e) || 0, i.delete(e), a.get(e)(e);
			let s = r.indexOf(e);
			return r.splice(s, 1), t.delete(e), n.delete(e), a.delete(e), o.delete(e), !0;
		}
		return !1;
	}
	setLoaded(e, t) {
		let { itemSet: n, loadedSet: r } = this;
		n.has(e) && (t === !0 ? r.add(e) : r.delete(e));
	}
	markUsed(e) {
		let t = this.itemSet, n = this.usedSet;
		t.has(e) && !n.has(e) && (t.set(e, Date.now()), n.add(e));
	}
	markUnused(e) {
		this.usedSet.delete(e);
	}
	markAllUnused() {
		this.usedSet.clear();
	}
	isUsed(e) {
		return this.usedSet.has(e);
	}
	unloadUnusedContent() {
		let { unloadPercent: e, minSize: t, maxSize: n, itemList: r, itemSet: i, usedSet: a, loadedSet: o, callbacks: s, bytesMap: c, minBytesSize: l, maxBytesSize: u } = this, d = r.length - a.size, f = r.length - o.size, p = Math.max(Math.min(r.length - t, d), 0), m = this.cachedBytes - l, h = this.unloadPriorityCallback || this.defaultPriorityCallback, g = !1, _ = p > 0 && d > 0 || f && r.length > n;
		if (d && this.cachedBytes > l || f && this.cachedBytes > u || _) {
			r.sort((e, t) => {
				let n = a.has(e);
				if (n === a.has(t)) {
					let n = o.has(e);
					return n === o.has(t) ? -h(e, t) : n ? 1 : -1;
				}
				return n ? 1 : -1;
			});
			let f = Math.max(t * e, p * e), _ = Math.ceil(Math.min(f, d, p)), v = Math.max(e * m, e * l), y = Math.min(v, m), b = 0, x = 0;
			for (; b < r.length && (this.cachedBytes - x > u || r.length - b > n);) {
				let e = r[b], t = c.get(e) || 0;
				if (a.has(e) && o.has(e) || this.cachedBytes - x - t < u && r.length - b <= n) break;
				x += t, b++;
			}
			for (; b < r.length && (x < y || b < _);) {
				let e = r[b], t = c.get(e) || 0;
				if (a.has(e) || this.cachedBytes - x - t < l && b >= _) break;
				x += t, b++;
			}
			r.splice(0, b).forEach((e) => {
				this.cachedBytes -= c.get(e) || 0, s.get(e)(e), c.delete(e), i.delete(e), s.delete(e), o.delete(e), a.delete(e);
			}), g = b < p || x < m && b < d, g &&= b > 0;
		}
		g && (this.unloadingHandle = vn.requestAnimationFrame(() => this.scheduleUnload()));
	}
	scheduleUnload() {
		vn.cancelAnimationFrame(this.unloadingHandle), this.scheduled || (this.scheduled = !0, queueMicrotask(() => {
			this.scheduled = !1, this.unloadUnusedContent();
		}));
	}
}, xn = class extends DOMException {
	constructor() {
		super("PriorityQueue: Item removed", "AbortError");
	}
}, Sn = class {
	get running() {
		return this.items.length !== 0 || this.currJobs !== 0;
	}
	constructor() {
		this.maxJobs = 6, this.items = [], this.callbacks = /* @__PURE__ */ new Map(), this.currJobs = 0, this.scheduled = !1, this.autoUpdate = !0, this.priorityCallback = null, this._schedulingCallback = (e) => {
			vn.requestAnimationFrame(e);
		}, this._runjobs = () => {
			this.scheduled = !1, this.tryRunJobs();
		};
	}
	sort() {
		let e = this.priorityCallback, t = this.items;
		e !== null && t.sort(e);
	}
	has(e) {
		return this.callbacks.has(e);
	}
	add(e, t) {
		let n = {
			callback: t,
			reject: null,
			resolve: null,
			promise: null
		};
		return n.promise = new Promise((t, r) => {
			let i = this.items, a = this.callbacks;
			n.resolve = t, n.reject = r, i.unshift(e), a.set(e, n), this.autoUpdate && this.scheduleJobRun();
		}), n.promise;
	}
	remove(e) {
		let t = this.items, n = this.callbacks, r = t.indexOf(e);
		if (r !== -1) {
			let i = n.get(e);
			i.promise.catch((e) => {
				if (e.name !== "AbortError") throw e;
			}), i.reject(new xn()), t.splice(r, 1), n.delete(e);
		}
	}
	removeByFilter(e) {
		let { items: t } = this;
		for (let n = 0; n < t.length; n++) {
			let r = t[n];
			e(r) && (this.remove(r), n--);
		}
	}
	tryRunJobs() {
		this.sort();
		let e = this.items, t = this.callbacks, n = this.maxJobs, r = 0, i = () => {
			this.currJobs--, this.autoUpdate && this.scheduleJobRun();
		};
		for (; n > this.currJobs && e.length > 0 && r < n;) {
			this.currJobs++, r++;
			let n = e.pop(), { callback: a, resolve: o, reject: s } = t.get(n);
			t.delete(n);
			let c;
			try {
				c = a(n);
			} catch (e) {
				s(e), i();
				continue;
			}
			c instanceof Promise ? c.then(o).catch(s).finally(i) : (o(c), i());
		}
	}
	flush(e) {
		let { items: t, callbacks: n } = this, r = t.indexOf(e);
		if (!n.has(e)) return;
		let { callback: i, resolve: a, reject: o } = n.get(e);
		n.delete(e), t.splice(r, 1);
		let s;
		try {
			s = i(e);
		} catch (e) {
			o(e);
			return;
		}
		return s instanceof Promise ? s.then(a).catch(o) : a(s), s;
	}
	scheduleJobRun() {
		this.scheduled ||= (this._schedulingCallback(this._runjobs), !0);
	}
}, Cn = class {
	get running() {
		for (let e of this.originQueues.values()) if (e.running) return !0;
		return !1;
	}
	get maxJobsPerOrigin() {
		return this._maxJobsPerOrigin;
	}
	set maxJobsPerOrigin(e) {
		this._maxJobsPerOrigin = e, this.originQueues.forEach((t) => t.maxJobs = e);
	}
	get maxJobs() {
		return this.maxJobsPerOrigin;
	}
	set maxJobs(e) {
		console.warn("DownloadPriorityQueue: \"maxJobs\" is no longer valid and limits jobs per server origin. Use \"maxJobsPerOrigin\", instead."), this.maxJobsPerOrigin = e;
	}
	get priorityCallback() {
		return this._priorityCallback;
	}
	set priorityCallback(e) {
		this._priorityCallback = e, this.originQueues.forEach((t) => t.priorityCallback = e);
	}
	constructor() {
		this.originQueues = /* @__PURE__ */ new Map(), this._itemQueues = /* @__PURE__ */ new WeakMap(), this._maxJobsPerOrigin = 6, this._priorityCallback = null;
	}
	add(e, t, n, r = null) {
		this.originQueues.forEach((e, t) => {
			e.running || this.originQueues.delete(t);
		});
		let i = e === null ? null : gn(e), a = this.originQueues.get(i);
		a || (a = new Sn(), a.maxJobs = this._maxJobsPerOrigin, a.priorityCallback = this._priorityCallback, this.originQueues.set(i, a));
		let o = this._itemQueues.get(t);
		if (o && o !== a && o.has(t)) throw Error("DownloadPriorityQueue: Item is already queued with a different url origin.");
		this._itemQueues.set(t, a);
		let s = a.add(t, n);
		return r !== null && (r.aborted ? this.remove(t) : r.addEventListener("abort", () => this.remove(t), { once: !0 })), s;
	}
	remove(e) {
		let t = this._itemQueues.get(e);
		t && (t.remove(e), this._itemQueues.delete(e));
	}
	has(e) {
		let t = this._itemQueues.get(e);
		return !!(t && t.has(e));
	}
}, wn = 6378137, Tn = 6356752.314245179, En = {
	inView: !1,
	error: Infinity,
	distanceFromCamera: Infinity
};
function Dn(e) {
	return e === 4 || e === -1;
}
function P(e, t) {
	return On(e) && e.traversal.lastFrameVisited === t && e.traversal.used;
}
function On(e) {
	return !!e.traversal;
}
function kn(e) {
	let { children: t } = e, n = t.length === 0 || On(t[t.length - 1]), r = !e.internal.hasUnrenderableContent || Dn(e.internal.loadingState);
	return n && r;
}
function F(e) {
	return e.traversal.unconditionallyRefine;
}
function An(e, t, n = !0) {
	if (On(e) && (t.ensureChildrenArePreprocessed(e), e.traversal.lastFrameVisited !== t.frameCount && (e.traversal.wasInFrustum = e.traversal.inFrustum, e.traversal.wasSetActive = e.traversal.active, e.traversal.wasSetVisible = e.traversal.visible, e.traversal.usedLastFrame = e.traversal.used, e.traversal.lastFrameVisited = t.frameCount, e.traversal.used = !1, e.traversal.inFrustum = !1, e.traversal.isLeaf = !1, e.traversal.visible = !1, e.traversal.active = !1, e.traversal.error = Infinity, e.traversal.distanceFromCamera = Infinity, e.traversal.allChildrenReady = !1, e.traversal.allChildrenLoaded = !1, e.traversal.kicked = !1, e.traversal.allUsedChildrenProcessed = !1, n && (t.calculateTileViewErrorWithPlugin(e, En), e.traversal.inFrustum = En.inView, e.traversal.error = En.error, e.traversal.distanceFromCamera = En.distanceFromCamera), e.traversal.unconditionallyRefine = e.internal.hasUnrenderableContent, !e.traversal.unconditionallyRefine))) {
		let t = e.parent;
		for (; t && t.traversal.unconditionallyRefine;) t = t.parent;
		t && t.geometricError <= e.geometricError && (e.traversal.unconditionallyRefine = !0);
	}
}
function jn(e, t, n = !1) {
	if (An(e, t), n ? t.markTileUsed(e) : Nn(e), F(e) && kn(e)) {
		let r = e.children;
		for (let e = 0, i = r.length; e < i; e++) jn(r[e], t, n);
	}
}
function Mn(e, t) {
	if (An(e, t), e.traversal.usedLastFrame && (Nn(e), e.traversal.wasSetActive && (e.traversal.active = !0), (!e.traversal.active || F(e)) && kn(e))) {
		let n = e.children;
		for (let e = 0, r = n.length; e < r; e++) Mn(n[e], t);
	}
}
function Nn(e) {
	e.traversal.used = !0;
}
function Pn(e, t) {
	return !(e.traversal.error <= t.errorTarget && !F(e) || t.maxDepth > 0 && e.internal.depth + 1 >= t.maxDepth || !kn(e));
}
function Fn(e, t) {
	let { frameCount: n } = t, { children: r } = e;
	for (let e = 0, i = r.length; e < i; e++) {
		let i = r[e];
		P(i, n) && (i.traversal.active && (i.traversal.kicked = !0, i.traversal.active = !1), Fn(i, t));
	}
}
function In(e) {
	return !F(e) && (!e.internal.hasContent || Dn(e.internal.loadingState));
}
function Ln(e, t) {
	if (An(e, t), !e.traversal.inFrustum) return;
	let n = e.parent;
	if (n && n.refine === "ADD" && !n.internal.hasUnrenderableContent && e.geometricError > 0 && e.traversal.error * (n.geometricError / e.geometricError) <= t.errorTarget) return;
	if (!Pn(e, t)) {
		Nn(e);
		return;
	}
	let r = !1, i = !1, a = e.children;
	for (let e = 0, n = a.length; e < n; e++) {
		let n = a[e];
		Ln(n, t), r ||= P(n, t.frameCount), i ||= n.traversal.inFrustum;
	}
	if (e.refine === "REPLACE" && !i && a.length !== 0) {
		e.traversal.inFrustum = !1, t.markTileUsed(e);
		for (let e = 0, n = a.length; e < n; e++) jn(a[e], t, !0);
	} else if (Nn(e), e.refine === "REPLACE" && r && (t.loadSiblings || t.loadAncestors)) for (let e = 0, n = a.length; e < n; e++) jn(a[e], t);
}
function Rn(e, t) {
	let n = t.frameCount;
	if (!P(e, n)) return;
	let r = e.children, i = !1;
	for (let e = 0, t = r.length; e < t; e++) {
		let t = r[e];
		i ||= P(t, n);
	}
	if (!i) e.traversal.isLeaf = !0;
	else {
		for (let e = 0, n = r.length; e < n; e++) Rn(r[e], t);
		let i = !0;
		for (let e = 0, t = r.length; e < t; e++) {
			let t = r[e];
			if (P(t, n)) {
				let e = !F(t), n = !t.internal.hasContent || Dn(t.internal.loadingState);
				e && n || t.traversal.allChildrenLoaded || (i = !1);
			}
		}
		e.traversal.allChildrenLoaded = i;
	}
	let a = !0;
	for (let e = 0, n = r.length; e < n; e++) {
		let n = r[e];
		P(n, t.frameCount) && !n.traversal.allUsedChildrenProcessed && (a = !1);
	}
	e.traversal.allUsedChildrenProcessed = a && kn(e);
}
function zn(e, t) {
	if (!P(e, t.frameCount)) return;
	let n = e.children;
	if (e.refine === "REPLACE" && t.loadAncestors && !e.traversal.allChildrenLoaded && !F(e) && (e.traversal.isLeaf = !0), e.traversal.isLeaf) {
		if (!F(e) && (e.traversal.active = !0, kn(e) && e.internal.hasContent && !Dn(e.internal.loadingState))) for (let e = 0, r = n.length; e < r; e++) Mn(n[e], t);
		return;
	}
	let r = n.length > 0;
	for (let e = 0, i = n.length; e < i; e++) {
		let i = n[e];
		zn(i, t), P(i, t.frameCount) && !(i.traversal.active && In(i)) && !i.traversal.allChildrenReady && (r = !1);
	}
	e.traversal.allChildrenReady = r, e.refine === "REPLACE" && !r && e.traversal.wasSetActive && In(e) && (e.traversal.active = !0, Fn(e, t));
}
function Bn(e, t) {
	An(e, t, !1);
	let n = P(e, t.frameCount);
	if (n && (e.internal.hasUnrenderableContent && (t.markTileUsed(e), t.queueTileForDownload(e)), e.refine === "ADD" && (e.traversal.active = !0), (e.traversal.active || e.traversal.kicked) && e.internal.hasContent && (t.markTileUsed(e), e.traversal.allUsedChildrenProcessed && t.queueTileForDownload(e), e.internal.loadingState !== 4 && (e.traversal.active = !1)), t.loadAncestors && e.internal.hasContent && (t.markTileUsed(e), t.queueTileForDownload(e)), e.internal.virtualChildCount > 0 && e.internal.hasContent && t.markTileUsed(e), e.traversal.visible = e.internal.hasRenderableContent && e.traversal.active && e.traversal.inFrustum && e.internal.loadingState === 4, t.stats.used++, e.traversal.inFrustum && t.stats.inFrustum++), n || On(e) && e.traversal.usedLastFrame) {
		let r = !1, i = !1;
		n ? (r = e.traversal.active, i = t.displayActiveTiles && e.traversal.active || e.traversal.visible) : An(e, t, !1), e.internal.hasRenderableContent && e.internal.loadingState === 4 ? (r && t.stats.active++, i && t.stats.visible++, e.traversal.wasSetActive !== r && t.invokeOnePlugin((t) => t.setTileActive && t.setTileActive(e, r)), e.traversal.wasSetVisible !== i && t.invokeOnePlugin((t) => t.setTileVisible && t.setTileVisible(e, i))) : e.internal.hasRenderableContent || (i = e.traversal.active && e.traversal.inFrustum, e.traversal.wasSetVisible !== i && t.invokeOnePlugin((t) => t.setEmptyTileVisible && t.setEmptyTileVisible(e, i))), e.traversal.visible = i, e.traversal.active = r;
		let a = e.children;
		for (let e = 0, n = a.length; e < n; e++) {
			let n = a[e];
			Bn(n, t);
		}
	}
}
function Vn(e, t) {
	Ln(e, t), Rn(e, t), zn(e, t), Bn(e, t);
}
function Hn(e) {
	let t = null;
	return () => {
		t === null && (t = vn.requestAnimationFrame(() => {
			t = null, e();
		}));
	};
}
function Un(e, t = null, n = null) {
	let r = [];
	for (r.push(e), r.push(null), r.push(0); r.length > 0;) {
		let e = r.pop(), i = r.pop(), a = r.pop();
		if (t && t(a, i, e)) {
			n && n(a, i, e);
			return;
		}
		let o = a.children;
		if (o) for (let t = o.length - 1; t >= 0; t--) r.push(o[t]), r.push(a), r.push(e + 1);
		n && n(a, i, e);
	}
}
var Wn = Symbol("PLUGIN_REGISTERED"), I = {
	inView: !0,
	error: 0,
	distance: Infinity
}, Gn = (e, t) => {
	let n = e.priority || 0, r = t.priority || 0;
	return n === r ? !e.traversal || !t.traversal ? 0 : e.traversal.used === t.traversal.used ? e.traversal.error === t.traversal.error ? e.traversal.distanceFromCamera === t.traversal.distanceFromCamera ? e.internal.depthFromRenderedParent === t.internal.depthFromRenderedParent ? 0 : e.internal.depthFromRenderedParent > t.internal.depthFromRenderedParent ? -1 : 1 : e.traversal.distanceFromCamera > t.traversal.distanceFromCamera ? -1 : 1 : e.traversal.error > t.traversal.error ? 1 : -1 : e.traversal.used ? 1 : -1 : n > r ? 1 : -1;
}, Kn = (e, t) => e.traversal.used === t.traversal.used ? e.traversal.inFrustum === t.traversal.inFrustum ? e.internal.hasUnrenderableContent === t.internal.hasUnrenderableContent ? e.traversal.distanceFromCamera === t.traversal.distanceFromCamera ? e.internal.depthFromRenderedParent === t.internal.depthFromRenderedParent ? 0 : e.internal.depthFromRenderedParent > t.internal.depthFromRenderedParent ? -1 : 1 : e.traversal.distanceFromCamera > t.traversal.distanceFromCamera ? -1 : 1 : e.internal.hasUnrenderableContent ? 1 : -1 : e.traversal.inFrustum ? 1 : -1 : e.traversal.used ? 1 : -1, qn = (e, t) => e.traversal.lastFrameVisited === t.traversal.lastFrameVisited ? e.internal.depthFromRenderedParent === t.internal.depthFromRenderedParent ? e.internal.loadingState === t.internal.loadingState ? e.internal.hasUnrenderableContent === t.internal.hasUnrenderableContent ? e.traversal.error === t.traversal.error ? 0 : e.traversal.error > t.traversal.error ? -1 : 1 : e.internal.hasUnrenderableContent ? -1 : 1 : e.internal.loadingState > t.internal.loadingState ? -1 : 1 : e.internal.depthFromRenderedParent > t.internal.depthFromRenderedParent ? 1 : -1 : e.traversal.lastFrameVisited > t.traversal.lastFrameVisited ? -1 : 1, Jn = (e, t) => {
	let n = e.priority ?? Infinity, r = t.priority ?? Infinity;
	if (n !== r) return n > r ? 1 : -1;
	if (!e.internal || !t.internal) return 0;
	let i = e.internal.renderer, a = t.internal.renderer, o = !i.loadAncestors, s = !a.loadAncestors;
	return o && s ? Kn(e, t) : Gn(e, t);
}, Yn = new bn();
Yn.unloadPriorityCallback = qn;
var Xn = new Cn();
Xn.maxJobsPerOrigin = 25, Xn.priorityCallback = Jn;
var Zn = new Sn();
Zn.maxJobs = 5, Zn.priorityCallback = Jn;
var Qn = new Sn();
Qn.maxJobs = 25, Qn.priorityCallback = (e, t) => {
	let n = e.parent, r = t.parent;
	return n === r ? 0 : n ? r ? Jn(n, r) : -1 : 1;
};
var $n = class {
	get root() {
		let e = this.rootTileset;
		return e ? e.root : null;
	}
	get loadProgress() {
		let { stats: e, isLoading: t } = this, n = e.queued + e.downloading + e.parsing, r = e.inCacheSinceLoad + +!!t;
		return r === 0 ? 1 : 1 - n / r;
	}
	get downloadQueue() {
		return this._downloadQueue;
	}
	set downloadQueue(e) {
		e instanceof Sn ? console.warn("TilesRenderer: \"downloadQueue\" is no longer valid as a PriorityQueue. Use a DownloadPriorityQueue, instead.") : this._downloadQueue = e;
	}
	constructor(e = null) {
		this.rootLoadingState = 0, this.rootTileset = null, this.rootURL = e, this.fetchOptions = {}, this.plugins = [], this.queuedTiles = [], this.queuedTileSet = /* @__PURE__ */ new Set(), this.cachedSinceLoadComplete = /* @__PURE__ */ new Set(), this.isLoading = !1, this.processedTiles = /* @__PURE__ */ new WeakSet(), this.visibleTiles = /* @__PURE__ */ new Set(), this.activeTiles = /* @__PURE__ */ new Set(), this.usedSet = /* @__PURE__ */ new Set(), this.loadingTiles = /* @__PURE__ */ new Set(), this.lruCache = Yn, this.downloadQueue = Xn, this.parseQueue = Zn, this.processNodeQueue = Qn, this.stats = {
			inCacheSinceLoad: 0,
			inCache: 0,
			queued: 0,
			downloading: 0,
			parsing: 0,
			loaded: 0,
			failed: 0,
			inFrustum: 0,
			used: 0,
			active: 0,
			visible: 0,
			refused: 0,
			tilesProcessed: 0
		}, this.frameCount = 0, this._dispatchNeedsUpdateEvent = Hn(() => {
			this.dispatchEvent({ type: "needs-update" });
		}), this.errorTarget = 16, this.errorFalloff = 0, this.errorFalloffDensity = 2e-4, this.displayActiveTiles = !1, this.maxDepth = Infinity, this.loadSiblings = !0, this.loadAncestors = !0, this.maxTilesProcessed = 250;
	}
	registerPlugin(e) {
		if (e[Wn] === !0) throw Error("TilesRendererBase: A plugin can only be registered to a single tileset");
		let t = this.plugins, n = e.priority || 0, r = t.length;
		for (let e = 0; e < t.length; e++) if ((t[e].priority || 0) > n) {
			r = e;
			break;
		}
		t.splice(r, 0, e), e[Wn] = !0, e.init && e.init(this);
	}
	unregisterPlugin(e) {
		let t = this.plugins;
		if (typeof e == "string" && (e = this.getPluginByName(e)), t.includes(e)) {
			let n = t.indexOf(e);
			return t.splice(n, 1), e.dispose && e.dispose(), !0;
		}
		return !1;
	}
	getPluginByName(e) {
		return this.plugins.find((t) => t.name === e) || null;
	}
	invokeOnePlugin(e) {
		let t = [...this.plugins, this];
		for (let n = 0; n < t.length; n++) {
			let r = e(t[n]);
			if (r) return r;
		}
		return null;
	}
	invokeAllPlugins(e) {
		let t = [...this.plugins, this], n = [];
		for (let r = 0; r < t.length; r++) {
			let i = e(t[r]);
			i && n.push(i);
		}
		return n.length === 0 ? null : Promise.all(n);
	}
	traverse(e, t, n = !0) {
		this.root && Un(this.root, (t, ...r) => (n && this.ensureChildrenArePreprocessed(t, !0), e ? e(t, ...r) : !1), t);
	}
	getAttributions(e = []) {
		return this.invokeAllPlugins((t) => t !== this && t.getAttributions && t.getAttributions(e)), e;
	}
	update() {
		let { lruCache: e, usedSet: t, stats: n, root: r, downloadQueue: i, parseQueue: a, processNodeQueue: o, queuedTiles: s, queuedTileSet: c } = this;
		if (this.rootLoadingState === 0 && (this.rootLoadingState = 2, this.invokeOnePlugin((e) => e.loadRootTileset && e.loadRootTileset()).then((e) => {
			let t = this.rootURL;
			t !== null && this.invokeAllPlugins((e) => t = e.preprocessURL ? e.preprocessURL(t, null) : t), this.rootLoadingState = 4, this.rootTileset = e, this.dispatchEvent({ type: "needs-update" }), this.dispatchEvent({
				type: "load-tileset",
				tileset: e,
				url: t
			}), this.dispatchEvent({
				type: "load-root-tileset",
				tileset: e,
				url: t
			});
		}).catch((e) => {
			this.rootLoadingState = -1, console.error(e), this.rootTileset = null, this.dispatchEvent({
				type: "load-error",
				tile: null,
				error: e,
				url: this.rootURL
			});
		})), !r) return;
		let l = null;
		if (this.invokeAllPlugins((e) => {
			if (e.doTilesNeedUpdate) {
				let t = e.doTilesNeedUpdate();
				l = l === null ? t : !!(l || t);
			}
		}), l === !1) {
			this.dispatchEvent({ type: "update-before" }), this.dispatchEvent({ type: "update-after" });
			return;
		}
		this.dispatchEvent({ type: "update-before" }), n.inFrustum = 0, n.used = 0, n.active = 0, n.visible = 0, n.refused = 0, n.tilesProcessed = 0, this.frameCount++, t.forEach((t) => e.markUnused(t)), t.clear(), this.prepareForTraversal(), Vn(r, this), this.removeUnusedPendingTiles(), s.sort(e.unloadPriorityCallback);
		let u = 0, d = s.length;
		for (; u < d && !e.isFull(); u++) this.requestTileContents(s[u]);
		n.refused += s.length - u, s.length = 0, c.clear(), e.scheduleUnload(), (i.running || a.running || o.running) === !1 && this.isLoading === !0 && (this.cachedSinceLoadComplete.clear(), n.inCacheSinceLoad = 0, this.dispatchEvent({ type: "tiles-load-end" }), this.isLoading = !1), this.dispatchEvent({ type: "update-after" });
	}
	resetFailedTiles() {
		this.rootLoadingState === -1 && (this.rootLoadingState = 0);
		let e = this.stats;
		e.failed !== 0 && (this.traverse((e) => {
			e.internal.loadingState === -1 && (e.internal.loadingState = 0);
		}, null, !1), e.failed = 0);
	}
	calculateTileViewErrorWithPlugin(e, t) {
		this.calculateTileViewError(e, t);
		let { errorFalloff: n, errorFalloffDensity: r } = this;
		if (n > 0 && Number.isFinite(t.distanceFromCamera)) {
			let e = t.distanceFromCamera * r;
			t.error -= n * (1 - Math.exp(-e * e));
		}
		let i = null, a = 0, o = Infinity;
		this.invokeAllPlugins((t) => {
			t !== this && t.calculateTileViewError && (I.inView = !0, I.error = 0, I.distance = Infinity, t.calculateTileViewError(e, I) && (i === null && (i = !0), i &&= I.inView, I.inView && (o = Math.min(o, I.distance), a = Math.max(a, I.error))));
		}), t.inView && i !== !1 ? (t.error = Math.max(t.error, a), t.distanceFromCamera = Math.min(t.distanceFromCamera, o)) : i ? (t.inView = !0, t.error = a, t.distanceFromCamera = o) : t.inView = !1;
	}
	dispose() {
		[...this.plugins].forEach((e) => {
			this.unregisterPlugin(e);
		});
		let e = this.lruCache, t = [];
		this.traverse((e) => (t.push(e), !1), null, !1);
		for (let n = 0, r = t.length; n < r; n++) e.remove(t[n]);
		this.stats = {
			queued: 0,
			parsing: 0,
			downloading: 0,
			failed: 0,
			inFrustum: 0,
			traversed: 0,
			used: 0,
			active: 0,
			visible: 0
		}, this.frameCount = 0, this.loadingTiles.clear();
	}
	calculateBytesUsed(e, t) {
		return 0;
	}
	dispatchEvent(e) {}
	addEventListener(e, t) {}
	removeEventListener(e, t) {}
	parseTile(e, t, n) {
		return null;
	}
	prepareForTraversal() {}
	disposeTile(e) {
		e.traversal.visible && (e.internal.hasRenderableContent ? this.invokeOnePlugin((t) => t.setTileVisible && t.setTileVisible(e, !1)) : this.invokeOnePlugin((t) => t.setEmptyTileVisible && t.setEmptyTileVisible(e, !1)), e.traversal.visible = !1), e.traversal.active && e.internal.hasRenderableContent && this.invokeOnePlugin((t) => t.setTileActive && t.setTileActive(e, !1)), e.traversal.active = !1;
		let { scene: t } = e.engineData;
		t && this.dispatchEvent({
			type: "dispose-model",
			scene: t,
			tile: e
		});
	}
	preprocessNode(e, t, n = null) {
		if (this.processedTiles.add(e), this.stats.tilesProcessed++, e.content && (!("uri" in e.content) && "url" in e.content && (e.content.uri = e.content.url, delete e.content.url), e.content.boundingVolume && !("box" in e.content.boundingVolume || "sphere" in e.content.boundingVolume || "region" in e.content.boundingVolume) && delete e.content.boundingVolume), e.parent = n, e.children = e.children || [], e.internal = {
			hasContent: !1,
			hasRenderableContent: !1,
			hasUnrenderableContent: !1,
			loadingState: 0,
			basePath: t,
			depth: -1,
			depthFromRenderedParent: -1,
			isVirtual: !1,
			virtualChildCount: 0,
			renderer: this,
			...e.internal
		}, e.content?.uri) {
			let t = _n(e.content.uri), n = !!(t && /json$/.test(t));
			e.internal.hasContent = !0, e.internal.hasUnrenderableContent = n, e.internal.hasRenderableContent = !n;
		} else e.internal.hasContent = !1, e.internal.hasUnrenderableContent = !1, e.internal.hasRenderableContent = !1;
		n ? (e.internal.depth = n.internal.depth + 1, e.internal.depthFromRenderedParent = n.internal.depthFromRenderedParent + +!!e.internal.hasRenderableContent) : (e.internal.depth = 0, e.internal.depthFromRenderedParent = +!!e.internal.hasRenderableContent), e.traversal = {
			distanceFromCamera: Infinity,
			error: Infinity,
			inFrustum: !1,
			wasInFrustum: !1,
			isLeaf: !1,
			used: !1,
			usedLastFrame: !1,
			visible: !1,
			wasSetVisible: !1,
			active: !1,
			wasSetActive: !1,
			allChildrenReady: !1,
			allChildrenLoaded: !1,
			kicked: !1,
			allUsedChildrenProcessed: !1,
			lastFrameVisited: -1
		}, e.refine = n === null ? e.refine || "REPLACE" : e.refine || n.refine, e.engineData = {
			scene: null,
			metadata: null,
			boundingVolume: null
		}, Object.defineProperty(e, "cached", {
			get() {
				return console.warn("TilesRenderer: \"tile.cached\" field has been renamed to \"tile.engineData\"."), this.engineData;
			},
			enumerable: !1,
			configurable: !0
		}), this.invokeAllPlugins((r) => {
			r !== this && r.preprocessNode && r.preprocessNode(e, t, n);
		});
	}
	setTileActive(e, t) {
		t ? this.activeTiles.add(e) : this.activeTiles.delete(e);
	}
	setTileVisible(e, t) {
		t ? this.visibleTiles.add(e) : this.visibleTiles.delete(e), this.dispatchEvent({
			type: "tile-visibility-change",
			scene: e.engineData.scene,
			tile: e,
			visible: t
		});
	}
	calculateTileViewError(e, t) {}
	removeUnusedPendingTiles() {
		let { lruCache: e, loadingTiles: t } = this, n = [];
		for (let r of t) !e.isUsed(r) && r.internal.loadingState === 1 && n.push(r);
		for (let t = 0; t < n.length; t++) e.remove(n[t]);
	}
	queueTileForDownload(e) {
		let { queuedTileSet: t } = this;
		e.internal.loadingState !== 0 || t.has(e) || (t.add(e), this.lruCache.isFull() ? this.stats.refused++ : this.queuedTiles.push(e));
	}
	markTileUsed(e) {
		this.usedSet.add(e), this.lruCache.markUsed(e);
	}
	fetchData(e, t) {
		return fetch(e, t);
	}
	ensureChildrenArePreprocessed(e, t = this.stats.tilesProcessed < this.maxTilesProcessed) {
		let n = e.children;
		if (n.length === 0 || n[n.length - 1].traversal) return;
		let r = (t) => {
			for (let n = 0, r = t.length; n < r; n++) {
				let r = t[n];
				r && !r.traversal && this.preprocessNode(r, e.internal.basePath, e);
			}
		};
		t ? (this.processNodeQueue.remove(e), r(n)) : this.processNodeQueue.has(e) || this.processNodeQueue.add(e, (e) => {
			r(e.children), this._dispatchNeedsUpdateEvent();
		});
	}
	getBytesUsed(e) {
		let t = 0;
		return this.invokeAllPlugins((n) => {
			n.calculateBytesUsed && (t += n.calculateBytesUsed(e, e.engineData.scene) || 0);
		}), t;
	}
	recalculateBytesUsed(e = null) {
		let { lruCache: t, processedTiles: n } = this;
		e === null ? t.itemSet.forEach((e) => {
			n.has(e) && t.setMemoryUsage(e, this.getBytesUsed(e));
		}) : t.setMemoryUsage(e, this.getBytesUsed(e));
	}
	preprocessTileset(e, t, n = null) {
		let [r, i] = e.asset.version.split(".").map((e) => parseInt(e));
		console.assert(r <= 1, "TilesRenderer: asset.version is expected to be a 1.x or a compatible version."), r === 1 && i > 0 && console.warn("TilesRenderer: tiles versions at 1.1 or higher have limited support. Some new extensions and features may not be supported.");
		let a = t.replace(/\/[^/]*$/, "");
		a = new URL(a, window.location.href).toString(), this.preprocessNode(e.root, a, n);
	}
	loadRootTileset() {
		let e = this.rootURL;
		return this.invokeAllPlugins((t) => e = t.preprocessURL ? t.preprocessURL(e, null) : e), this.invokeOnePlugin((t) => t.fetchData && t.fetchData(e, this.fetchOptions)).then((t) => {
			if (!(t instanceof Response)) return t;
			if (t.ok) return t.json();
			throw Error(`TilesRenderer: Failed to load tileset "${e}" with status ${t.status} : ${t.statusText}`);
		}).then((t) => (this.preprocessTileset(t, e), t));
	}
	requestTileContents(e) {
		if (e.internal.loadingState !== 0) return;
		let t = !1, n = null, r = new URL(e.content.uri, e.internal.basePath + "/").toString();
		this.invokeAllPlugins((t) => r = t.preprocessURL ? t.preprocessURL(r, e) : r);
		let i = this.stats, a = this.lruCache, o = this.downloadQueue, s = this.parseQueue, c = this.loadingTiles, l = _n(r), u = new AbortController(), d = u.signal;
		if (a.add(e, (n) => {
			u.abort(), t ? n.children.length = 0 : this.invokeAllPlugins((e) => {
				e.disposeTile && e.disposeTile(n);
			}), i.inCache--, this.cachedSinceLoadComplete.has(e) && (this.cachedSinceLoadComplete.delete(e), i.inCacheSinceLoad--), n.internal.loadingState === 1 ? i.queued-- : n.internal.loadingState === 2 ? i.downloading-- : n.internal.loadingState === 3 ? i.parsing-- : n.internal.loadingState === 4 && i.loaded--, n.internal.loadingState = 0, s.remove(n), o.remove(n), c.delete(n);
		})) return this.isLoading || (this.isLoading = !0, this.dispatchEvent({ type: "tiles-load-start" })), a.setMemoryUsage(e, this.getBytesUsed(e)), this.cachedSinceLoadComplete.add(e), i.inCacheSinceLoad++, i.inCache++, i.queued++, e.internal.loadingState = 1, c.add(e), o.add(r, e, (t) => {
			if (d.aborted) return Promise.resolve();
			e.internal.loadingState = 2, i.downloading++, i.queued--;
			let n = this.invokeOnePlugin((e) => e.fetchData && e.fetchData(r, {
				...this.fetchOptions,
				signal: d
			}));
			return this.dispatchEvent({
				type: "tile-download-start",
				tile: e,
				url: r,
				get uri() {
					return console.warn("tile-download-start event: \"uri\" has been renamed to \"url\"."), this.url;
				}
			}), n;
		}).then((e) => {
			if (!d.aborted) {
				if (!(e instanceof Response)) return e;
				if (e.ok) return l === "json" ? e.json() : e.arrayBuffer();
				throw Error(`Failed to load model with error code ${e.status}`);
			}
		}).then((a) => {
			if (!d.aborted) return i.downloading--, i.parsing++, e.internal.loadingState = 3, s.add(e, (i) => d.aborted ? Promise.resolve() : l === "json" && a.root ? (this.preprocessTileset(a, r, e), e.children.push(a.root), n = a, t = !0, Promise.resolve()) : this.invokeOnePlugin((e) => e.parseTile && e.parseTile(a, i, l, r, d)));
		}).then(() => {
			if (d.aborted) return;
			i.parsing--, i.loaded++, e.internal.loadingState = 4, c.delete(e), a.setLoaded(e, !0);
			let o = this.getBytesUsed(e);
			a.getMemoryUsage(e) === 0 && o > 0 && a.isFull() ? a.remove(e) : (a.setMemoryUsage(e, o), this.dispatchEvent({ type: "needs-update" }), t && this.dispatchEvent({
				type: "load-tileset",
				tileset: n,
				url: r
			}), e.engineData.scene && this.dispatchEvent({
				type: "load-model",
				scene: e.engineData.scene,
				tile: e,
				url: r
			}));
		}).catch((t) => {
			d.aborted || (t.name === "AbortError" ? a.remove(e) : (s.remove(e), o.remove(e), e.internal.loadingState === 1 ? i.queued-- : e.internal.loadingState === 2 ? i.downloading-- : e.internal.loadingState === 3 ? i.parsing-- : e.internal.loadingState === 4 && i.loaded--, i.failed++, console.error(`TilesRenderer : Failed to load tile at url "${e.content.uri}".`), console.error(t), e.internal.loadingState = -1, c.delete(e), a.setLoaded(e, !0), this.dispatchEvent({
				type: "load-error",
				tile: e,
				error: t,
				url: r
			})));
		});
	}
};
function L(e) {
	if (e === null || e.byteLength < 4) return "";
	let t;
	if (t = e instanceof DataView ? e : new DataView(e), String.fromCharCode(t.getUint8(0)) === "{") return null;
	let n = "";
	for (let e = 0; e < 4; e++) n += String.fromCharCode(t.getUint8(e));
	return n;
}
var er = new TextDecoder();
function tr(e) {
	return er.decode(e);
}
function nr(e) {
	return e.replace(/[\\/][^\\/]+$/, "") + "/";
}
var rr = class {
	constructor() {
		this.fetchOptions = {}, this.workingPath = "";
	}
	loadAsync(e) {
		return fetch(e, this.fetchOptions).then((t) => {
			if (!t.ok) throw Error(`Failed to load file "${e}" with status ${t.status} : ${t.statusText}`);
			return t.arrayBuffer();
		}).then((t) => (this.workingPath === "" && (this.workingPath = nr(e)), this.parse(t)));
	}
	resolveExternalURL(e) {
		return new URL(e, this.workingPath).href;
	}
	parse(e) {
		throw Error("LoaderBase: Parse not implemented.");
	}
};
function ir(e, t, n, r, i, a) {
	let o;
	switch (r) {
		case "SCALAR":
			o = 1;
			break;
		case "VEC2":
			o = 2;
			break;
		case "VEC3":
			o = 3;
			break;
		case "VEC4":
			o = 4;
			break;
		default: throw Error(`FeatureTable : Feature type not provided for "${a}".`);
	}
	let s, c = n * o;
	switch (i) {
		case "BYTE":
			s = new Int8Array(e, t, c);
			break;
		case "UNSIGNED_BYTE":
			s = new Uint8Array(e, t, c);
			break;
		case "SHORT":
			s = new Int16Array(e, t, c);
			break;
		case "UNSIGNED_SHORT":
			s = new Uint16Array(e, t, c);
			break;
		case "INT":
			s = new Int32Array(e, t, c);
			break;
		case "UNSIGNED_INT":
			s = new Uint32Array(e, t, c);
			break;
		case "FLOAT":
			s = new Float32Array(e, t, c);
			break;
		case "DOUBLE":
			s = new Float64Array(e, t, c);
			break;
		default: throw Error(`FeatureTable : Feature component type not provided for "${a}".`);
	}
	return s;
}
var ar = class {
	constructor(e, t, n, r) {
		this.buffer = e, this.binOffset = t + n, this.binLength = r;
		let i = null;
		if (n !== 0) {
			let r = new Uint8Array(e, t, n);
			i = JSON.parse(tr(r));
		} else i = {};
		this.header = i;
	}
	getKeys() {
		return Object.keys(this.header).filter((e) => e !== "extensions");
	}
	getData(e, t, n = null, r = null) {
		let i = this.header;
		if (!(e in i)) return null;
		let a = i[e];
		if (!(a instanceof Object) || Array.isArray(a)) return a;
		{
			let { buffer: i, binOffset: o, binLength: s } = this, c = a.byteOffset || 0, l = a.type || r, u = a.componentType || n;
			if ("type" in a && r && a.type !== r) throw Error("FeatureTable: Specified type does not match expected type.");
			let d = o + c, f = ir(i, d, t, l, u, e);
			if (d + f.byteLength > o + s) throw Error("FeatureTable: Feature data read outside binary body length.");
			return f;
		}
	}
	getBuffer(e, t) {
		let { buffer: n, binOffset: r } = this;
		return n.slice(r + e, r + e + t);
	}
}, or = class {
	constructor(e) {
		this.batchTable = e;
		let t = e.header.extensions["3DTILES_batch_table_hierarchy"];
		this.classes = t.classes;
		for (let e of this.classes) {
			let t = e.instances;
			for (let n in t) e.instances[n] = this._parseProperty(t[n], e.length, n);
		}
		if (this.instancesLength = t.instancesLength, this.classIds = this._parseProperty(t.classIds, this.instancesLength, "classIds"), this.parentCounts = t.parentCounts ? this._parseProperty(t.parentCounts, this.instancesLength, "parentCounts") : Array(this.instancesLength).fill(1), t.parentIds) {
			let e = this.parentCounts.reduce((e, t) => e + t, 0);
			this.parentIds = this._parseProperty(t.parentIds, e, "parentIds");
		} else this.parentIds = null;
		this.instancesIds = [];
		let n = {};
		for (let e of this.classIds) n[e] = n[e] ?? 0, this.instancesIds.push(n[e]), n[e]++;
	}
	_parseProperty(e, t, n) {
		if (Array.isArray(e)) return e;
		{
			let { buffer: r, binOffset: i } = this.batchTable, a = e.byteOffset, o = e.componentType || "UNSIGNED_SHORT";
			return ir(r, i + a, t, "SCALAR", o, n);
		}
	}
	getDataFromId(e, t = {}) {
		let n = this.parentCounts[e];
		if (this.parentIds && n > 0) {
			let r = 0;
			for (let t = 0; t < e; t++) r += this.parentCounts[t];
			for (let i = 0; i < n; i++) {
				let n = this.parentIds[r + i];
				n !== e && this.getDataFromId(n, t);
			}
		}
		let r = this.classIds[e], i = this.classes[r].instances, a = this.classes[r].name, o = this.instancesIds[e];
		for (let e in i) t[a] = t[a] || {}, t[a][e] = i[e][o];
		return t;
	}
}, sr = class extends ar {
	constructor(e, t, n, r, i) {
		super(e, n, r, i), this.count = t, this.extensions = {};
		let a = this.header.extensions;
		a && a["3DTILES_batch_table_hierarchy"] && (this.extensions["3DTILES_batch_table_hierarchy"] = new or(this));
	}
	getDataFromId(e, t = {}) {
		if (e < 0 || e >= this.count) throw Error(`BatchTable: id value "${e}" out of bounds for "${this.count}" features number.`);
		for (let n of this.getKeys()) {
			let r = super.getData(n, this.count), i = ArrayBuffer.isView(r) ? r.length / this.count : 1;
			if (i === 1) t[n] = r[e];
			else {
				let a = e * i;
				t[n] = Array.from(r.subarray(a, a + i));
			}
		}
		for (let n in this.extensions) {
			let r = this.extensions[n];
			r.getDataFromId instanceof Function && (t[n] = t[n] || {}, r.getDataFromId(e, t[n]));
		}
		return t;
	}
	getPropertyArray(e) {
		return super.getData(e, this.count);
	}
}, cr = class extends rr {
	parse(e) {
		let t = new DataView(e), n = L(t);
		console.assert(n === "b3dm");
		let r = t.getUint32(4, !0);
		console.assert(r === 1);
		let i = t.getUint32(8, !0);
		console.assert(i === e.byteLength);
		let a = t.getUint32(12, !0), o = t.getUint32(16, !0), s = t.getUint32(20, !0), c = t.getUint32(24, !0), l = new ar(e.slice(28, 28 + a + o), 0, a, o), u = 28 + a + o, d = new sr(e.slice(u, u + s + c), l.getData("BATCH_LENGTH"), 0, s, c), f = u + s + c;
		return {
			version: r,
			featureTable: l,
			batchTable: d,
			glbBytes: new Uint8Array(e, f, i - f)
		};
	}
}, lr = class extends rr {
	parse(e) {
		let t = new DataView(e), n = L(t);
		console.assert(n === "i3dm");
		let r = t.getUint32(4, !0);
		console.assert(r === 1);
		let i = t.getUint32(8, !0);
		console.assert(i === e.byteLength);
		let a = t.getUint32(12, !0), o = t.getUint32(16, !0), s = t.getUint32(20, !0), c = t.getUint32(24, !0), l = t.getUint32(28, !0), u = new ar(e.slice(32, 32 + a + o), 0, a, o), d = 32 + a + o, f = new sr(e.slice(d, d + s + c), u.getData("INSTANCES_LENGTH"), 0, s, c), p = d + s + c, m = new Uint8Array(e, p, i - p), h = null, g = null, _ = null;
		if (l) h = m, g = Promise.resolve();
		else {
			let e = this.resolveExternalURL(tr(m));
			_ = nr(e), g = fetch(e, this.fetchOptions).then((t) => {
				if (!t.ok) throw Error(`I3DMLoaderBase : Failed to load file "${e}" with status ${t.status} : ${t.statusText}`);
				return t.arrayBuffer();
			}).then((e) => {
				h = new Uint8Array(e);
			});
		}
		return g.then(() => ({
			version: r,
			featureTable: u,
			batchTable: f,
			glbBytes: h,
			gltfWorkingPath: _
		}));
	}
}, ur = class extends rr {
	parse(e) {
		let t = new DataView(e), n = L(t);
		console.assert(n === "pnts");
		let r = t.getUint32(4, !0);
		console.assert(r === 1);
		let i = t.getUint32(8, !0);
		console.assert(i === e.byteLength);
		let a = t.getUint32(12, !0), o = t.getUint32(16, !0), s = t.getUint32(20, !0), c = t.getUint32(24, !0), l = new ar(e.slice(28, 28 + a + o), 0, a, o), u = 28 + a + o, d = new sr(e.slice(u, u + s + c), l.getData("BATCH_LENGTH") || l.getData("POINTS_LENGTH"), 0, s, c);
		return Promise.resolve({
			version: r,
			featureTable: l,
			batchTable: d
		});
	}
}, dr = class extends rr {
	parse(e) {
		let t = new DataView(e), n = L(t);
		console.assert(n === "cmpt", "CMPTLoader: The magic bytes equal \"cmpt\".");
		let r = t.getUint32(4, !0);
		console.assert(r === 1, "CMPTLoader: The version listed in the header is \"1\".");
		let i = t.getUint32(8, !0);
		console.assert(i === e.byteLength, "CMPTLoader: The contents buffer length listed in the header matches the file.");
		let a = t.getUint32(12, !0), o = [], s = 16;
		for (let t = 0; t < a; t++) {
			let t = new DataView(e, s, 12), n = L(t), r = t.getUint32(4, !0), i = t.getUint32(8, !0), a = new Uint8Array(e, s, i);
			o.push({
				type: n,
				buffer: a,
				version: r
			}), s += i;
		}
		return {
			version: r,
			tiles: o
		};
	}
}, fr = class extends cr {
	constructor(e = te) {
		super(), this.manager = e, this.adjustmentTransform = new D();
	}
	parse(e) {
		let t = super.parse(e), n = t.glbBytes.slice().buffer;
		return new Promise((e, r) => {
			let i = this.manager, a = this.fetchOptions, o = i.getHandler("path.gltf") || new xt(i);
			a.credentials === "include" && a.mode === "cors" && o.setCrossOrigin("use-credentials"), "credentials" in a && o.setWithCredentials(a.credentials === "include"), a.headers && o.setRequestHeader(a.headers);
			let s = this.workingPath;
			!/[\\/]$/.test(s) && s.length && (s += "/");
			let c = this.adjustmentTransform;
			o.parse(n, s, (n) => {
				let { batchTable: r, featureTable: i } = t, { scene: a } = n, o = i.getData("RTC_CENTER", 1, "FLOAT", "VEC3");
				o && (a.position.x += o[0], a.position.y += o[1], a.position.z += o[2]), n.scene.updateMatrix(), n.scene.matrix.multiply(c), n.scene.matrix.decompose(n.scene.position, n.scene.quaternion, n.scene.scale), n.batchTable = r, n.featureTable = i, a.batchTable = r, a.featureTable = i, e(n);
			}, r);
		});
	}
};
function pr(e) {
	let t = e >> 11, n = e >> 5 & 63, r = e & 31;
	return [
		Math.round(t / 31 * 255),
		Math.round(n / 63 * 255),
		Math.round(r / 31 * 255)
	];
}
var mr = /* @__PURE__ */ new T();
function hr(e, t, n = new w()) {
	mr.set(e, t).divideScalar(256).multiplyScalar(2).subScalar(1), n.set(mr.x, mr.y, 1 - Math.abs(mr.x) - Math.abs(mr.y));
	let r = ne.clamp(-n.z, 0, 1);
	return n.x >= 0 ? n.setX(n.x - r) : n.setX(n.x + r), n.y >= 0 ? n.setY(n.y - r) : n.setY(n.y + r), n.normalize(), n;
}
var gr = {
	RGB: "color",
	POSITION: "position"
}, _r = class extends ur {
	constructor(e = te) {
		super(), this.manager = e;
	}
	parse(e) {
		return super.parse(e).then(async (e) => {
			let { featureTable: t, batchTable: n } = e, r = new Ke(), i = t.header.extensions, a = new w(), o;
			if (i && i["3DTILES_draco_point_compression"]) {
				let { byteOffset: e, byteLength: n, properties: a } = i["3DTILES_draco_point_compression"], s = this.manager.getHandler("draco.drc");
				if (s == null) throw Error("PNTSLoader: dracoLoader not available.");
				let c = {};
				for (let e in a) if (e in gr && e in a) {
					let t = gr[e];
					c[t] = a[e];
				}
				let l = {
					attributeIDs: c,
					attributeTypes: {
						position: "Float32Array",
						color: "Uint8Array"
					},
					useUniqueIDs: !0
				}, u = t.getBuffer(e, n);
				o = await s.decodeGeometry(u, l), o.attributes.color && (r.vertexColors = !0);
			} else {
				let e = t.getData("POINTS_LENGTH"), n = t.getData("POSITION", e, "FLOAT", "VEC3"), i = t.getData("NORMAL", e, "FLOAT", "VEC3"), s = t.getData("NORMAL", e, "UNSIGNED_BYTE", "VEC2"), c = t.getData("RGB", e, "UNSIGNED_BYTE", "VEC3"), l = t.getData("RGBA", e, "UNSIGNED_BYTE", "VEC4"), u = t.getData("RGB565", e, "UNSIGNED_SHORT", "SCALAR"), f = t.getData("CONSTANT_RGBA", e, "UNSIGNED_BYTE", "VEC4"), p = t.getData("POSITION_QUANTIZED", e, "UNSIGNED_SHORT", "VEC3"), m = t.getData("QUANTIZED_VOLUME_SCALE", e, "FLOAT", "VEC3"), h = t.getData("QUANTIZED_VOLUME_OFFSET", e, "FLOAT", "VEC3");
				if (o = new we(), p) {
					let t = new Float32Array(e * 3);
					for (let n = 0; n < e; n++) for (let e = 0; e < 3; e++) {
						let r = 3 * n + e;
						t[r] = p[r] / 65535 * m[e];
					}
					a.x = h[0], a.y = h[1], a.z = h[2], o.setAttribute("position", new E(t, 3, !1));
				} else o.setAttribute("position", new E(n, 3, !1));
				if (i !== null) o.setAttribute("normal", new E(i, 3, !1));
				else if (s !== null) {
					let t = new Float32Array(e * 3), n = new w();
					for (let r = 0; r < e; r++) {
						let e = s[r * 2], i = s[r * 2 + 1], a = hr(e, i, n);
						t[r * 3] = a.x, t[r * 3 + 1] = a.y, t[r * 3 + 2] = a.z;
					}
					o.setAttribute("normal", new E(t, 3, !1));
				}
				if (l !== null) o.setAttribute("color", new E(l, 4, !0)), r.vertexColors = !0, r.transparent = !0, r.depthWrite = !1;
				else if (c !== null) o.setAttribute("color", new E(c, 3, !0)), r.vertexColors = !0;
				else if (u !== null) {
					let t = new Uint8Array(e * 3);
					for (let n = 0; n < e; n++) {
						let e = pr(u[n]);
						for (let r = 0; r < 3; r++) {
							let i = 3 * n + r;
							t[i] = e[r];
						}
					}
					o.setAttribute("color", new E(t, 3, !0)), r.vertexColors = !0;
				} else if (f !== null) {
					r.color = new d(f[0], f[1], f[2]);
					let e = f[3] / 255;
					e < 1 && (r.opacity = e, r.transparent = !0, r.depthWrite = !1);
				}
			}
			let s = new je(o, r);
			s.position.copy(a), e.scene = s, e.scene.featureTable = t, e.scene.batchTable = n;
			let c = t.getData("RTC_CENTER", 1, "FLOAT", "VEC3");
			return c && (e.scene.position.x += c[0], e.scene.position.y += c[1], e.scene.position.z += c[2]), e;
		});
	}
};
function vr(e) {
	let { x: t, y: n, z: r } = e;
	e.x = r, e.y = t, e.z = n;
}
function yr(e) {
	return -e + Math.PI / 2;
}
var br = /* @__PURE__ */ new y(), R = /* @__PURE__ */ new w(), z = /* @__PURE__ */ new w(), xr = /* @__PURE__ */ new w(), B = /* @__PURE__ */ new D(), V = /* @__PURE__ */ new D(), Sr = /* @__PURE__ */ new le(), H = /* @__PURE__ */ new ee(), Cr = /* @__PURE__ */ new w(), wr = /* @__PURE__ */ new w(), Tr = /* @__PURE__ */ new w(), Er = /* @__PURE__ */ new w(), Dr = /* @__PURE__ */ new Te(), Or = 1e-12, kr = .1, Ar = class {
	constructor(e = 1, t = 1, n = 1) {
		this.isEllipsoid = !0, this.name = "", this.radius = new w(e, t, n);
	}
	intersectRay(e, t) {
		return B.makeScale(...this.radius).invert(), Sr.center.set(0, 0, 0), Sr.radius = 1, Dr.copy(e).applyMatrix4(B), Dr.intersectSphere(Sr, t) ? (B.makeScale(...this.radius), t.applyMatrix4(B), t) : null;
	}
	getEastNorthUpFrame(e, t, n, r) {
		return n.isMatrix4 && (r = n, n = 0, console.warn("Ellipsoid: The signature for \"getEastNorthUpFrame\" has changed.")), this.getEastNorthUpAxes(e, t, Cr, wr, Tr), this.getCartographicToPosition(e, t, n, Er), r.makeBasis(Cr, wr, Tr).setPosition(Er);
	}
	getOrientedEastNorthUpFrame(e, t, n, r, i, a, o) {
		return this.getObjectFrame(e, t, n, r, i, a, o, 0);
	}
	getObjectFrame(e, t, n, r, i, a, o, s = 2) {
		return this.getEastNorthUpFrame(e, t, n, B), H.set(i, a, -r, "ZXY"), o.makeRotationFromEuler(H).premultiply(B), s === 1 ? (H.set(Math.PI / 2, 0, 0, "XYZ"), V.makeRotationFromEuler(H), o.multiply(V)) : s === 2 && (H.set(-Math.PI / 2, 0, Math.PI, "XYZ"), V.makeRotationFromEuler(H), o.multiply(V)), o;
	}
	getCartographicFromObjectFrame(e, t, n = 2) {
		return n === 1 ? (H.set(-Math.PI / 2, 0, 0, "XYZ"), V.makeRotationFromEuler(H).premultiply(e)) : n === 2 ? (H.set(-Math.PI / 2, 0, Math.PI, "XYZ"), V.makeRotationFromEuler(H).premultiply(e)) : V.copy(e), Er.setFromMatrixPosition(V), this.getPositionToCartographic(Er, t), this.getEastNorthUpFrame(t.lat, t.lon, 0, B).invert(), V.premultiply(B), H.setFromRotationMatrix(V, "ZXY"), t.azimuth = -H.z, t.elevation = H.x, t.roll = H.y, t;
	}
	getEastNorthUpAxes(e, t, n, r, i, a = Er) {
		this.getCartographicToPosition(e, t, 0, a), this.getCartographicToNormal(e, t, i), n.set(-a.y, a.x, 0).normalize(), r.crossVectors(i, n).normalize();
	}
	getCartographicToPosition(e, t, n, r) {
		this.getCartographicToNormal(e, t, R);
		let i = this.radius;
		z.copy(R), z.x *= i.x ** 2, z.y *= i.y ** 2, z.z *= i.z ** 2;
		let a = Math.sqrt(R.dot(z));
		return z.divideScalar(a), r.copy(z).addScaledVector(R, n);
	}
	getPositionToCartographic(e, t) {
		this.getPositionToSurfacePoint(e, z), this.getPositionToNormal(z, R);
		let n = xr.subVectors(e, z);
		return t.lon = Math.atan2(R.y, R.x), t.lat = Math.asin(R.z), t.height = Math.sign(n.dot(e)) * n.length(), t;
	}
	getCartographicToNormal(e, t, n) {
		return br.set(1, yr(e), t), n.setFromSpherical(br).normalize(), vr(n), n;
	}
	getPositionToNormal(e, t) {
		let n = this.radius;
		return t.copy(e), t.x /= n.x ** 2, t.y /= n.y ** 2, t.z /= n.z ** 2, t.normalize(), t;
	}
	getPositionToSurfacePoint(e, t) {
		let n = this.radius, r = 1 / n.x ** 2, i = 1 / n.y ** 2, a = 1 / n.z ** 2, o = e.x * e.x * r, s = e.y * e.y * i, c = e.z * e.z * a, l = o + s + c, u = Math.sqrt(1 / l), d = z.copy(e).multiplyScalar(u);
		if (l < kr) return isFinite(u) ? t.copy(d) : null;
		let f = xr.set(d.x * r * 2, d.y * i * 2, d.z * a * 2), p = (1 - u) * e.length() / (.5 * f.length()), m = 0, h, g, _, v, y, b, x, ee, S, te, ne;
		do {
			p -= m, _ = 1 / (1 + p * r), v = 1 / (1 + p * i), y = 1 / (1 + p * a), b = _ * _, x = v * v, ee = y * y, S = b * _, te = x * v, ne = ee * y, h = o * b + s * x + c * ee - 1, g = o * S * r + s * te * i + c * ne * a;
			let e = -2 * g;
			m = h / e;
		} while (Math.abs(h) > Or);
		return t.set(e.x * _, e.y * v, e.z * y);
	}
	calculateHorizonDistance(e, t) {
		let n = this.calculateEffectiveRadius(e);
		return Math.sqrt(2 * n * t + t ** 2);
	}
	calculateEffectiveRadius(e) {
		let t = this.radius.x, n = 1 - this.radius.z ** 2 / t ** 2, r = e * ne.DEG2RAD, i = Math.sin(r) ** 2;
		return t / Math.sqrt(1 - n * i);
	}
	getPositionElevation(e) {
		this.getPositionToSurfacePoint(e, z);
		let t = xr.subVectors(e, z);
		return Math.sign(t.dot(e)) * t.length();
	}
	closestPointToRayEstimate(e, t) {
		return this.intersectRay(e, t) ? t : (B.makeScale(...this.radius).invert(), Dr.copy(e).applyMatrix4(B), z.set(0, 0, 0), Dr.closestPointToPoint(z, t).normalize(), B.makeScale(...this.radius), t.applyMatrix4(B));
	}
	copy(e) {
		return this.radius.copy(e.radius), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, jr = new Ar(wn, wn, Tn);
jr.name = "WGS84 Earth";
var Mr = /* @__PURE__ */ new w(), Nr = /* @__PURE__ */ new w(), Pr = /* @__PURE__ */ new w(), Fr = /* @__PURE__ */ new w(), Ir = /* @__PURE__ */ new Fe(), Lr = /* @__PURE__ */ new w(), Rr = /* @__PURE__ */ new D(), zr = /* @__PURE__ */ new D(), Br = /* @__PURE__ */ new w(), Vr = /* @__PURE__ */ new D(), Hr = /* @__PURE__ */ new Fe(), Ur = {};
function Wr(e, t, n, r) {
	if (e = e / n * 2 - 1, t = t / n * 2 - 1, r.x = e, r.y = t, r.z = 1 - Math.abs(e) - Math.abs(t), r.z < 0) {
		let e = r.x;
		r.x = (1 - Math.abs(r.y)) * (e >= 0 ? 1 : -1), r.y = (1 - Math.abs(e)) * (r.y >= 0 ? 1 : -1);
	}
	return r.normalize(), r;
}
var Gr = class extends lr {
	constructor(e = te) {
		super(), this.manager = e, this.adjustmentTransform = new D(), this.ellipsoid = jr.clone();
	}
	resolveExternalURL(e) {
		return this.manager.resolveURL(super.resolveExternalURL(e));
	}
	parse(e) {
		return super.parse(e).then((e) => {
			let { featureTable: t, batchTable: n } = e, r = e.glbBytes.slice().buffer;
			return new Promise((i, a) => {
				let o = this.fetchOptions, s = this.manager, c = s.getHandler("path.gltf") || new xt(s);
				o.credentials === "include" && o.mode === "cors" && c.setCrossOrigin("use-credentials"), "credentials" in o && c.setWithCredentials(o.credentials === "include"), o.headers && c.setRequestHeader(o.headers);
				let l = e.gltfWorkingPath ?? this.workingPath;
				/[\\/]$/.test(l) || (l += "/");
				let u = this.adjustmentTransform;
				c.parse(r, l, (e) => {
					let r = t.getData("INSTANCES_LENGTH"), a = t.getData("POSITION", r, "FLOAT", "VEC3"), o = t.getData("POSITION_QUANTIZED", r, "UNSIGNED_SHORT", "VEC3"), s = t.getData("QUANTIZED_VOLUME_OFFSET", 1, "FLOAT", "VEC3"), c = t.getData("QUANTIZED_VOLUME_SCALE", 1, "FLOAT", "VEC3"), l = t.getData("NORMAL_UP", r, "FLOAT", "VEC3"), d = t.getData("NORMAL_RIGHT", r, "FLOAT", "VEC3"), f = t.getData("NORMAL_UP_OCT32P", r, "UNSIGNED_SHORT", "VEC2"), p = t.getData("NORMAL_RIGHT_OCT32P", r, "UNSIGNED_SHORT", "VEC2"), m = t.getData("SCALE_NON_UNIFORM", r, "FLOAT", "VEC3"), h = t.getData("SCALE", r, "FLOAT", "SCALAR"), g = t.getData("RTC_CENTER", 1, "FLOAT", "VEC3"), _ = t.getData("EAST_NORTH_UP");
					if (!a && o) {
						a = new Float32Array(r * 3);
						for (let e = 0; e < r; e++) a[e * 3 + 0] = s[0] + o[e * 3 + 0] / 65535 * c[0], a[e * 3 + 1] = s[1] + o[e * 3 + 1] / 65535 * c[1], a[e * 3 + 2] = s[2] + o[e * 3 + 2] / 65535 * c[2];
					}
					let v = new w();
					for (let e = 0; e < r; e++) v.x += a[e * 3 + 0] / r, v.y += a[e * 3 + 1] / r, v.z += a[e * 3 + 2] / r;
					let y = [], b = [];
					e.scene.updateMatrixWorld(), e.scene.traverse((e) => {
						if (e.isMesh) {
							b.push(e);
							let { geometry: t, material: n } = e, i = new ke(t, n, r);
							i.position.copy(v), g && (i.position.x += g[0], i.position.y += g[1], i.position.z += g[2]), y.push(i);
						}
					});
					for (let e = 0; e < r; e++) {
						Fr.set(a[e * 3 + 0] - v.x, a[e * 3 + 1] - v.y, a[e * 3 + 2] - v.z), Ir.identity(), l && d ? (Nr.set(l[e * 3 + 0], l[e * 3 + 1], l[e * 3 + 2]), Pr.set(d[e * 3 + 0], d[e * 3 + 1], d[e * 3 + 2]), Mr.crossVectors(Pr, Nr).normalize(), Rr.makeBasis(Pr, Nr, Mr), Ir.setFromRotationMatrix(Rr)) : f && p && (Wr(f[e * 2 + 0], f[e * 2 + 1], 65535, Nr), Wr(p[e * 2 + 0], p[e * 2 + 1], 65535, Pr), Mr.crossVectors(Pr, Nr).normalize(), Rr.makeBasis(Pr, Nr, Mr), Ir.setFromRotationMatrix(Rr)), Lr.set(1, 1, 1), m && Lr.set(m[e * 3 + 0], m[e * 3 + 1], m[e * 3 + 2]), h && Lr.multiplyScalar(h[e]);
						for (let t = 0, n = y.length; t < n; t++) {
							let n = y[t];
							Hr.copy(Ir), _ && (n.updateMatrixWorld(), Br.copy(Fr).applyMatrix4(n.matrixWorld), this.ellipsoid.getPositionToCartographic(Br, Ur), this.ellipsoid.getEastNorthUpFrame(Ur.lat, Ur.lon, Vr), Hr.setFromRotationMatrix(Vr)), Rr.compose(Fr, Hr, Lr).multiply(u);
							let r = b[t];
							zr.multiplyMatrices(Rr, r.matrixWorld), n.setMatrixAt(e, zr);
						}
					}
					e.scene.clear(), e.scene.add(...y), e.batchTable = n, e.featureTable = t, e.scene.batchTable = n, e.scene.featureTable = t, i(e);
				}, a);
			});
		});
	}
}, Kr = class extends dr {
	constructor(e = te) {
		super(), this.manager = e, this.adjustmentTransform = new D(), this.ellipsoid = jr.clone();
	}
	parse(e) {
		let t = super.parse(e), { manager: n, ellipsoid: r, adjustmentTransform: i } = this, a = [];
		for (let e in t.tiles) {
			let { type: o, buffer: s } = t.tiles[e];
			switch (o) {
				case "b3dm": {
					let e = s.slice(), t = new fr(n);
					t.workingPath = this.workingPath, t.fetchOptions = this.fetchOptions, t.adjustmentTransform.copy(i);
					let r = t.parse(e.buffer);
					a.push(r);
					break;
				}
				case "pnts": {
					let e = s.slice(), t = new _r(n);
					t.workingPath = this.workingPath, t.fetchOptions = this.fetchOptions;
					let r = t.parse(e.buffer);
					a.push(r);
					break;
				}
				case "i3dm": {
					let e = s.slice(), t = new Gr(n);
					t.workingPath = this.workingPath, t.fetchOptions = this.fetchOptions, t.ellipsoid.copy(r), t.adjustmentTransform.copy(i);
					let o = t.parse(e.buffer);
					a.push(o);
					break;
				}
			}
		}
		return Promise.all(a).then((e) => {
			let t = new Ze();
			return e.forEach((e) => {
				t.add(e.scene);
			}), {
				tiles: e,
				scene: t
			};
		});
	}
}, qr = /* @__PURE__ */ new D(), Jr = class extends Ze {
	constructor(e) {
		super(), this.isTilesGroup = !0, this.name = "TilesRenderer.TilesGroup", this.tilesRenderer = e, this.matrixWorldInverse = new D();
	}
	raycast(e, t) {
		return this.tilesRenderer.raycast(e, t), !1;
	}
	updateMatrixWorld(e) {
		if (this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldNeedsUpdate || e) {
			this.parent === null ? qr.copy(this.matrix) : qr.multiplyMatrices(this.parent.matrixWorld, this.matrix), this.matrixWorldNeedsUpdate = !1;
			let e = qr.elements, t = this.matrixWorld.elements, n = !1;
			for (let r = 0; r < 16; r++) {
				let i = e[r], a = t[r];
				if (Math.abs(i - a) > 2 ** -52) {
					n = !0;
					break;
				}
			}
			if (n) {
				this.matrixWorld.copy(qr), this.matrixWorldInverse.copy(qr).invert();
				let e = this.children;
				for (let t = 0, n = e.length; t < n; t++) e[t].updateMatrixWorld();
				let { tilesRenderer: t } = this, { activeTiles: n, visibleTiles: r } = t;
				n.forEach((e) => {
					r.has(e) || e.engineData.scene.updateMatrixWorld(!0);
				});
			}
		}
	}
	updateWorldMatrix(e, t) {
		this.parent && e && this.parent.updateWorldMatrix(e, !1), this.updateMatrixWorld(!0);
	}
}, Yr = /* @__PURE__ */ new Te();
function Xr(e, t, n, r) {
	let { scene: i } = e.engineData;
	n.invokeOnePlugin((n) => n.raycastTile && n.raycastTile(e, i, t, r)) || t.intersectObject(i, !0, r);
}
function Zr(e) {
	return "traversal" in e;
}
function Qr(e, t, n, r, i = null) {
	if (!Zr(t)) return;
	let { group: a, activeTiles: o } = e, { boundingVolume: s } = t.engineData;
	if (i === null && (i = Yr, i.copy(n.ray).applyMatrix4(a.matrixWorldInverse)), !t.traversal.used || !s.intersectsRay(i)) return;
	o.has(t) && Xr(t, n, e, r);
	let c = t.children;
	for (let t = 0, a = c.length; t < a; t++) Qr(e, c[t], n, r, i);
}
var $r = /* @__PURE__ */ new w(), ei = /* @__PURE__ */ new w(), U = /* @__PURE__ */ new w(), ti = /* @__PURE__ */ new Te(), ni = class {
	constructor(e = new be(), t = new D()) {
		this.box = e.clone(), this.transform = t.clone(), this.inverseTransform = new D(), this.points = Array(8).fill().map(() => new w()), this.planes = [
			,
			,
			,
			,
			,
			,
		].fill().map(() => new Be());
	}
	copy(e) {
		return this.box.copy(e.box), this.transform.copy(e.transform), this.update(), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	clampPoint(e, t) {
		return t.copy(e).applyMatrix4(this.inverseTransform).clamp(this.box.min, this.box.max).applyMatrix4(this.transform);
	}
	distanceToPoint(e) {
		return this.clampPoint(e, U).distanceTo(e);
	}
	containsPoint(e) {
		return U.copy(e).applyMatrix4(this.inverseTransform), this.box.containsPoint(U);
	}
	intersectsRay(e) {
		return ti.copy(e).applyMatrix4(this.inverseTransform), ti.intersectsBox(this.box);
	}
	intersectRay(e, t) {
		return ti.copy(e).applyMatrix4(this.inverseTransform), ti.intersectBox(this.box, t) ? (t.applyMatrix4(this.transform), t) : null;
	}
	update() {
		let { points: e, inverseTransform: t, transform: n, box: r } = this;
		t.copy(n).invert();
		let { min: i, max: a } = r, o = 0;
		for (let t = -1; t <= 1; t += 2) for (let r = -1; r <= 1; r += 2) for (let s = -1; s <= 1; s += 2) e[o].set(t < 0 ? i.x : a.x, r < 0 ? i.y : a.y, s < 0 ? i.z : a.z).applyMatrix4(n), o++;
		this.updatePlanes();
	}
	updatePlanes() {
		$r.copy(this.box.min).applyMatrix4(this.transform), ei.copy(this.box.max).applyMatrix4(this.transform), U.set(0, 0, 1).transformDirection(this.transform), this.planes[0].setFromNormalAndCoplanarPoint(U, $r), this.planes[1].setFromNormalAndCoplanarPoint(U, ei).negate(), U.set(0, 1, 0).transformDirection(this.transform), this.planes[2].setFromNormalAndCoplanarPoint(U, $r), this.planes[3].setFromNormalAndCoplanarPoint(U, ei).negate(), U.set(1, 0, 0).transformDirection(this.transform), this.planes[4].setFromNormalAndCoplanarPoint(U, $r), this.planes[5].setFromNormalAndCoplanarPoint(U, ei).negate();
	}
	intersectsSphere(e) {
		return this.clampPoint(e.center, U), U.distanceToSquared(e.center) <= e.radius * e.radius;
	}
	intersectsFrustum(e) {
		return this._intersectsPlaneShape(e.planes, e.points);
	}
	intersectsOBB(e) {
		return this._intersectsPlaneShape(e.planes, e.points);
	}
	_intersectsPlaneShape(e, t) {
		let n = this.points, r = this.planes;
		for (let t = 0; t < 6; t++) {
			let r = e[t], i = -Infinity;
			for (let e = 0; e < 8; e++) {
				let t = n[e], a = r.distanceToPoint(t);
				i = i < a ? a : i;
			}
			if (i < 0) return !1;
		}
		for (let e = 0; e < 6; e++) {
			let n = r[e], i = -Infinity;
			for (let e = 0; e < 8; e++) {
				let r = t[e], a = n.distanceToPoint(r);
				i = i < a ? a : i;
			}
			if (i < 0) return !1;
		}
		return !0;
	}
}, ri = Math.PI, ii = ri / 2, ai = /* @__PURE__*/ new w(), W = /* @__PURE__*/ new w(), G = /* @__PURE__*/ new w(), K = /* @__PURE__*/ new w(), q = /* @__PURE__*/ new D(), oi = /* @__PURE__*/ new be(), si = /* @__PURE__*/ new D();
function J(e, t) {
	t.radius = Math.max(t.radius, e.distanceToSquared(t.center));
}
function ci(e) {
	return e.x !== e.y;
}
var li = class extends Ar {
	constructor(e = 1, t = 1, n = 1, r = -ii, i = ii, a = 0, o = 2 * ri, s = 0, c = 0) {
		super(e, t, n), this.latStart = r, this.latEnd = i, this.lonStart = a, this.lonEnd = o, this.heightStart = s, this.heightEnd = c;
	}
	getBoundingBox(e, t) {
		ci(this.radius) && console.warn("EllipsoidRegion: Triaxial ellipsoids are not supported.");
		let { latStart: n, latEnd: r, lonStart: i, lonEnd: a, heightStart: o, heightEnd: s } = this, c = (n + r) * .5, l = (i + a) * .5, u = n > 0, d = r < 0, f;
		f = u ? n : d ? r : 0;
		let { min: p, max: m } = e;
		p.setScalar(Infinity), m.setScalar(-Infinity), a - i <= ri ? (this.getCartographicToNormal(c, l, G), W.set(0, 0, 1), ai.crossVectors(W, G).normalize(), W.crossVectors(G, ai).normalize(), t.makeBasis(ai, W, G), q.copy(t).invert(), this.getCartographicToPosition(f, i, s, K).applyMatrix4(q), m.x = Math.abs(K.x), p.x = -m.x, this.getCartographicToPosition(r, i, s, K).applyMatrix4(q), m.y = K.y, this.getCartographicToPosition(r, l, s, K).applyMatrix4(q), m.y = Math.max(K.y, m.y), this.getCartographicToPosition(n, i, s, K).applyMatrix4(q), p.y = K.y, this.getCartographicToPosition(n, l, s, K).applyMatrix4(q), p.y = Math.min(K.y, p.y), this.getCartographicToPosition(c, l, s, K).applyMatrix4(q), m.z = K.z, this.getCartographicToPosition(n, i, o, K).applyMatrix4(q), p.z = K.z, this.getCartographicToPosition(r, i, o, K).applyMatrix4(q), p.z = Math.min(K.z, p.z)) : (this.getCartographicToPosition(f, l, s, G), G.z = 0, G.length() < 1e-10 ? G.set(1, 0, 0) : G.normalize(), W.set(0, 0, 1), ai.crossVectors(G, W).normalize(), t.makeBasis(ai, W, G), q.copy(t).invert(), this.getCartographicToPosition(f, l + ii, s, K).applyMatrix4(q), m.x = Math.abs(K.x), p.x = -m.x, this.getCartographicToPosition(r, 0, d ? o : s, K).applyMatrix4(q), m.y = K.y, this.getCartographicToPosition(n, 0, u ? o : s, K).applyMatrix4(q), p.y = K.y, this.getCartographicToPosition(f, l, s, K).applyMatrix4(q), m.z = K.z, this.getCartographicToPosition(f, a, s, K).applyMatrix4(q), p.z = K.z), e.getCenter(K), e.min.sub(K).multiplyScalar(1.0000000000001), e.max.sub(K).multiplyScalar(1.0000000000001), K.applyMatrix4(t), t.setPosition(K);
	}
	getBoundingSphere(e) {
		ci(this.radius) && console.warn("EllipsoidRegion: Triaxial ellipsoids are not supported."), this.getBoundingBox(oi, si), e.center.setFromMatrixPosition(si), e.radius = 0;
		let { latStart: t, latEnd: n, lonStart: r, lonEnd: i, heightStart: a, heightEnd: o } = this, s = (t + n) * .5, c = (r + i) * .5, l = t > 0, u = n < 0, d;
		d = l ? t : u ? n : 0, this.getCartographicToPosition(d, r, o, K), J(K, e), this.getCartographicToPosition(n, r, o, K), J(K, e), this.getCartographicToPosition(n, c, o, K), J(K, e), this.getCartographicToPosition(t, r, o, K), J(K, e), this.getCartographicToPosition(t, c, o, K), J(K, e), this.getCartographicToPosition(s, c, o, K), J(K, e), this.getCartographicToPosition(t, r, a, K), J(K, e), i - r > ri && (this.getCartographicToPosition(d, c + ri, o, K), J(K, e)), e.radius = Math.sqrt(e.radius) * 1.0000000000001;
	}
}, Y = /* @__PURE__ */ new w(), X = /* @__PURE__ */ new w(), Z = /* @__PURE__ */ new w(), ui = /* @__PURE__ */ new w(), di = /* @__PURE__ */ new w(), fi = class {
	constructor() {
		this.sphere = null, this.obb = null, this.region = null, this.regionObb = null;
	}
	intersectsRay(e) {
		let t = this.sphere, n = this.obb || this.regionObb;
		return !(t && !e.intersectsSphere(t) || n && !n.intersectsRay(e));
	}
	intersectRay(e, t = null) {
		let n = this.sphere, r = this.obb || this.regionObb, i = -Infinity, a = -Infinity;
		n && e.intersectSphere(n, ui) && (i = n.containsPoint(e.origin) ? 0 : e.origin.distanceToSquared(ui)), r && r.intersectRay(e, di) && (a = r.containsPoint(e.origin) ? 0 : e.origin.distanceToSquared(di));
		let o = Math.max(i, a);
		return o === -Infinity ? null : (e.at(Math.sqrt(o), t), t);
	}
	distanceToPoint(e) {
		let t = this.sphere, n = this.obb || this.regionObb, r = -Infinity, i = -Infinity;
		return t && (r = Math.max(t.distanceToPoint(e), 0)), n && (i = n.distanceToPoint(e)), r > i ? r : i;
	}
	intersectsFrustum(e) {
		let t = this.obb || this.regionObb, n = this.sphere;
		return n && !e.intersectsSphere(n) || t && !t.intersectsFrustum(e) ? !1 : !!(n || t);
	}
	intersectsSphere(e) {
		let t = this.obb || this.regionObb, n = this.sphere;
		return n && !n.intersectsSphere(e) || t && !t.intersectsSphere(e) ? !1 : !!(n || t);
	}
	intersectsOBB(e) {
		let t = this.obb || this.regionObb, n = this.sphere;
		return n && !e.intersectsSphere(n) || t && !t.intersectsOBB(e) ? !1 : !!(n || t);
	}
	getOBB(e, t) {
		let n = this.obb || this.regionObb;
		n ? (e.copy(n.box), t.copy(n.transform)) : (this.getAABB(e), t.identity());
	}
	getAABB(e) {
		if (this.sphere) this.sphere.getBoundingBox(e);
		else {
			let t = this.obb || this.regionObb;
			e.copy(t.box).applyMatrix4(t.transform);
		}
	}
	getSphere(e) {
		if (this.sphere) e.copy(this.sphere);
		else if (this.region) this.region.getBoundingSphere(e);
		else {
			let t = this.obb || this.regionObb;
			t.box.getBoundingSphere(e), e.applyMatrix4(t.transform);
		}
	}
	setObbData(e, t) {
		let n = new ni();
		Y.set(e[3], e[4], e[5]), X.set(e[6], e[7], e[8]), Z.set(e[9], e[10], e[11]);
		let r = Y.length(), i = X.length(), a = Z.length();
		Y.normalize(), X.normalize(), Z.normalize(), r === 0 && Y.crossVectors(X, Z), i === 0 && X.crossVectors(Y, Z), a === 0 && Z.crossVectors(Y, X), n.transform.set(Y.x, X.x, Z.x, e[0], Y.y, X.y, Z.y, e[1], Y.z, X.z, Z.z, e[2], 0, 0, 0, 1).premultiply(t), n.box.min.set(-r, -i, -a), n.box.max.set(r, i, a), n.update(), this.obb = n;
	}
	setSphereData(e, t, n, r, i) {
		let a = new le();
		a.center.set(e, t, n), a.radius = r, a.applyMatrix4(i), this.sphere = a;
	}
	setRegionData(e, t, n, r, i, a, o) {
		let s = new li(...e.radius, n, i, t, r, a, o), c = new ni();
		s.getBoundingBox(c.box, c.transform), c.update(), this.region = s, this.regionObb = c;
	}
}, pi = /* @__PURE__ */ new fe();
function mi(e, t, n, r) {
	let i = pi.set(e.normal.x, e.normal.y, e.normal.z, t.normal.x, t.normal.y, t.normal.z, n.normal.x, n.normal.y, n.normal.z);
	return r.set(-e.constant, -t.constant, -n.constant), r.applyMatrix3(i.invert()), r;
}
var hi = class extends et {
	constructor() {
		super(), this.points = Array(8).fill().map(() => new w());
	}
	setFromProjectionMatrix(...e) {
		return super.setFromProjectionMatrix(...e), this.calculateFrustumPoints(), this;
	}
	calculateFrustumPoints() {
		let { planes: e, points: t } = this;
		[
			[
				e[0],
				e[3],
				e[4]
			],
			[
				e[1],
				e[3],
				e[4]
			],
			[
				e[0],
				e[2],
				e[4]
			],
			[
				e[1],
				e[2],
				e[4]
			],
			[
				e[0],
				e[3],
				e[5]
			],
			[
				e[1],
				e[3],
				e[5]
			],
			[
				e[0],
				e[2],
				e[5]
			],
			[
				e[1],
				e[2],
				e[5]
			]
		].forEach((e, n) => {
			mi(e[0], e[1], e[2], t[n]);
		});
	}
}, gi = 0;
function _i(e, t, n, r) {
	try {
		return me.getByteLength(e, t, n, r);
	} catch {
		return gi;
	}
}
function vi(e) {
	if (!e) return 0;
	if (e.isExternalTexture) return e.userData?.byteLength ?? gi;
	let { format: t, type: n, image: r, mipmaps: i } = e;
	if (e.isCompressedTexture && Array.isArray(i) && i.length > 0) {
		let e = 0;
		for (let r of i) r?.data?.byteLength ? e += r.data.byteLength : e += _i(r.width, r.height, t, n);
		return e;
	}
	if (!r) return gi;
	let a = _i(r.width, r.height, t, n);
	return a *= e.generateMipmaps ? 4 / 3 : 1, a;
}
function yi(e) {
	let t = /* @__PURE__ */ new Set(), n = 0;
	return e.traverse((e) => {
		if (e.geometry && !t.has(e.geometry) && (n += vt(e.geometry), t.add(e.geometry)), e.material) {
			let r = e.material;
			for (let e in r) {
				let i = r[e];
				i && i.isTexture && !t.has(i) && (n += vi(i), t.add(i));
			}
		}
	}), n;
}
var bi = Symbol("INITIAL_FRUSTUM_CULLED"), xi = /* @__PURE__ */ new D(), Si = /* @__PURE__ */ new w(), Ci = /* @__PURE__ */ new T(), wi = /* @__PURE__ */ new w(1, 0, 0), Ti = /* @__PURE__ */ new w(0, 1, 0), Ei = () => null;
function Di(e, t) {
	e.traverse((e) => {
		e.frustumCulled = e[bi] && t;
	});
}
var Oi = class extends $n {
	get autoDisableRendererCulling() {
		return this._autoDisableRendererCulling;
	}
	set autoDisableRendererCulling(e) {
		this._autoDisableRendererCulling !== e && (super._autoDisableRendererCulling = e, this.forEachLoadedModel((t) => {
			Di(t, !e);
		}));
	}
	constructor(...e) {
		super(...e), this.accelerateRaycast = !0, this.group = new Jr(this), this.ellipsoid = jr.clone(), this.surface = this.ellipsoid, this.cameras = [], this.cameraMap = /* @__PURE__ */ new Map(), this.cameraInfo = [], this._upRotationMatrix = new D(), this._bytesUsed = /* @__PURE__ */ new WeakMap(), this._autoDisableRendererCulling = !0, this.manager = new _(), this._listeners = {};
	}
	addEventListener(e, t) {
		qe.prototype.addEventListener.call(this, e, t);
	}
	hasEventListener(e, t) {
		return qe.prototype.hasEventListener.call(this, e, t);
	}
	removeEventListener(e, t) {
		qe.prototype.removeEventListener.call(this, e, t);
	}
	dispatchEvent(e) {
		qe.prototype.dispatchEvent.call(this, e);
	}
	getBoundingBox(e) {
		if (!this.root) return !1;
		let t = this.root.engineData.boundingVolume;
		return t ? (t.getAABB(e), !0) : !1;
	}
	getOrientedBoundingBox(e, t) {
		if (!this.root) return !1;
		let n = this.root.engineData.boundingVolume;
		return n ? (n.getOBB(e, t), !0) : !1;
	}
	getBoundingSphere(e) {
		if (!this.root) return !1;
		let t = this.root.engineData.boundingVolume;
		return t ? (t.getSphere(e), !0) : !1;
	}
	forEachLoadedModel(e) {
		this.traverse((t) => {
			let n = t.engineData && t.engineData.scene;
			n && e(n, t);
		}, null, !1);
	}
	raycast(e, t) {
		if (this.root) {
			if (this.accelerateRaycast) Qr(this, this.root, e, t);
			else {
				let n = e.firstHitOnly ? [] : t;
				for (let t of this.activeTiles) {
					let { scene: r } = t.engineData;
					this.invokeOnePlugin((i) => i.raycastTile && i.raycastTile(t, r, e, n)) || e.intersectObject(r, !0, n);
				}
				e.firstHitOnly && n.length > 0 && (n.sort((e, t) => e.distance - t.distance), t.push(n[0]));
			}
		}
	}
	hasCamera(e) {
		return this.cameraMap.has(e);
	}
	setCamera(e) {
		let t = this.cameras, n = this.cameraMap;
		return !n.has(e) && (n.set(e, new T()), t.push(e), this.dispatchEvent({
			type: "add-camera",
			camera: e
		}), !0);
	}
	setResolution(e, t, n) {
		let r = this.cameraMap;
		if (!r.has(e)) return !1;
		let i = t.isVector2 ? t.x : t, a = t.isVector2 ? t.y : n, o = r.get(e);
		return (o.width !== i || o.height !== a) && (o.set(i, a), this.dispatchEvent({ type: "camera-resolution-change" })), !0;
	}
	getResolution(e, t) {
		let n = this.cameraMap.get(e);
		return n ? t.copy(n) : null;
	}
	setResolutionFromRenderer(e, t) {
		return t.getSize(Ci), this.setResolution(e, Ci.x, Ci.y);
	}
	deleteCamera(e) {
		let t = this.cameras, n = this.cameraMap;
		if (n.has(e)) {
			let r = t.indexOf(e);
			return t.splice(r, 1), n.delete(e), this.dispatchEvent({
				type: "delete-camera",
				camera: e
			}), !0;
		}
		return !1;
	}
	loadRootTileset(...e) {
		return super.loadRootTileset(...e).then((e) => {
			let { asset: t, extensions: n = {} } = e;
			switch ((t && t.gltfUpAxis || "y").toLowerCase()) {
				case "x":
					this._upRotationMatrix.makeRotationAxis(Ti, -Math.PI / 2);
					break;
				case "y": this._upRotationMatrix.makeRotationAxis(wi, Math.PI / 2);
			}
			if ("3DTILES_ellipsoid" in n) {
				let e = n["3DTILES_ellipsoid"], { ellipsoid: t } = this;
				t.name = e.body, e.radii ? t.radius.set(...e.radii) : t.radius.set(1, 1, 1);
			}
			return e;
		});
	}
	prepareForTraversal() {
		let e = this.group, t = this.cameras, n = this.cameraMap, r = this.cameraInfo;
		for (; r.length > t.length;) r.pop();
		for (; r.length < t.length;) r.push({
			frustum: new hi(),
			isOrthographic: !1,
			sseDenominator: -1,
			position: new w(),
			invScale: -1,
			pixelSize: 0
		});
		Si.setFromMatrixScale(e.matrixWorldInverse), Math.abs(Math.max(Si.x - Si.y, Si.x - Si.z)) > 1e-6 && console.warn("ThreeTilesRenderer : Non uniform scale used for tile which may cause issues when calculating screen space error.");
		for (let i = 0, a = r.length; i < a; i++) {
			let a = t[i], o = r[i], s = o.frustum, c = o.position, l = n.get(a);
			(l.width === 0 || l.height === 0) && console.warn("TilesRenderer: resolution for camera error calculation is not set.");
			let u = a.projectionMatrix.elements;
			if (o.isOrthographic = u[15] === 1, o.isOrthographic) {
				let e = 2 / u[0], t = 2 / u[5];
				o.pixelSize = Math.max(t / l.height, e / l.width);
			} else o.sseDenominator = 2 / u[5] / l.height;
			xi.copy(e.matrixWorld), xi.premultiply(a.matrixWorldInverse), xi.premultiply(a.projectionMatrix), s.setFromProjectionMatrix(xi, a.coordinateSystem, a.reversedDepth), c.set(0, 0, 0), c.applyMatrix4(a.matrixWorld), c.applyMatrix4(e.matrixWorldInverse);
		}
	}
	update() {
		if (super.update(), this.cameras.length === 0 && this.root) {
			let e = !1;
			this.invokeAllPlugins((t) => e ||= !!(t !== this && t.calculateTileViewError)), e === !1 && console.warn("TilesRenderer: no cameras defined. Cannot update 3d tiles.");
		}
	}
	preprocessNode(e, t, n = null) {
		super.preprocessNode(e, t, n);
		let r = new D();
		if (e.transform) {
			let t = e.transform;
			for (let e = 0; e < 16; e++) r.elements[e] = t[e];
		}
		n && r.premultiply(n.engineData.transform);
		let i = new D().copy(r).invert(), a = new fi();
		"sphere" in e.boundingVolume && a.setSphereData(...e.boundingVolume.sphere, r), "box" in e.boundingVolume && a.setObbData(e.boundingVolume.box, r), "region" in e.boundingVolume && a.setRegionData(this.ellipsoid, ...e.boundingVolume.region), e.engineData.transform = r, e.engineData.transformInverse = i, e.engineData.boundingVolume = a, e.engineData.geometry = null, e.engineData.materials = null, e.engineData.textures = null, e.toJSON = Ei;
	}
	async parseTile(e, t, n, r, i) {
		let a = t.engineData, o = nr(r), s = this.fetchOptions, c = this.manager, l = null, u = a.transform, d = this._upRotationMatrix, f = (L(e) || n).toLowerCase();
		switch (f) {
			case "b3dm": {
				let t = new fr(c);
				t.workingPath = o, t.fetchOptions = s, t.adjustmentTransform.copy(d), l = t.parse(e);
				break;
			}
			case "pnts": {
				let t = new _r(c);
				t.workingPath = o, t.fetchOptions = s, l = t.parse(e);
				break;
			}
			case "i3dm": {
				let t = new Gr(c);
				t.workingPath = o, t.fetchOptions = s, t.adjustmentTransform.copy(d), t.ellipsoid.copy(this.ellipsoid), l = t.parse(e);
				break;
			}
			case "cmpt": {
				let t = new Kr(c);
				t.workingPath = o, t.fetchOptions = s, t.adjustmentTransform.copy(d), t.ellipsoid.copy(this.ellipsoid), l = t.parse(e).then((e) => e.scene);
				break;
			}
			case "gltf":
			case "glb": {
				let t = c.getHandler("path.gltf") || c.getHandler("path.glb") || new xt(c);
				t.setWithCredentials(s.credentials === "include"), t.setRequestHeader(s.headers || {}), s.credentials === "include" && s.mode === "cors" && t.setCrossOrigin("use-credentials");
				let n = t.resourcePath || t.path || o;
				!/[\\/]$/.test(n) && n.length && (n += "/"), l = t.parseAsync(e, n).then((e) => {
					e.scene = e.scene || new Ze();
					let { scene: t } = e;
					return t.updateMatrix(), t.matrix.multiply(d).decompose(t.position, t.quaternion, t.scale), e;
				});
				break;
			}
			default: l = this.invokeOnePlugin((a) => a.parseToMesh && a.parseToMesh(e, t, n, r, i));
		}
		let p = await l;
		if (p === null) throw Error(`TilesRenderer: Content type "${f}" not supported.`);
		let m, h;
		p.isObject3D ? (m = p, h = null) : (m = p.scene, h = p), m.updateMatrix(), m.matrix.premultiply(u), m.matrix.decompose(m.position, m.quaternion, m.scale), await this.invokeAllPlugins((e) => e.processTileModel && e.processTileModel(m, t)), m.traverse((e) => {
			e[bi] = e.frustumCulled, e.userData.tile = t;
		}), Di(m, !this.autoDisableRendererCulling);
		let g = [], _ = [], v = [];
		if (m.traverse((e) => {
			if (e.geometry && _.push(e.geometry), e.material) {
				let t = e.material;
				g.push(e.material);
				for (let e in t) {
					let n = t[e];
					n && n.isTexture && v.push(n);
				}
			}
		}), i.aborted) for (let e = 0, t = v.length; e < t; e++) {
			let t = v[e];
			t.image instanceof ImageBitmap && t.image.close(), t.dispose();
		}
		else a.materials = g, a.geometry = _, a.textures = v, a.scene = m, a.metadata = h;
	}
	disposeTile(e) {
		super.disposeTile(e);
		let t = e.engineData;
		if (t.scene) {
			let e = t.materials, n = t.geometry, r = t.textures, i = t.scene.parent;
			t.scene.traverse((e) => {
				e.userData.meshFeatures && e.userData.meshFeatures.dispose(), e.userData.structuralMetadata && e.userData.structuralMetadata.dispose();
			});
			for (let e = 0, t = n.length; e < t; e++) n[e].dispose();
			for (let t = 0, n = e.length; t < n; t++) e[t].dispose();
			for (let e = 0, t = r.length; e < t; e++) {
				let t = r[e];
				t.image instanceof ImageBitmap && t.image.close(), t.dispose();
			}
			i && i.remove(t.scene), t.scene = null, t.materials = null, t.textures = null, t.geometry = null, t.metadata = null;
		}
	}
	setTileActive(e, t) {
		super.setTileActive(e, t);
		let n = e.engineData.scene;
		n && (t ? (n.parent = this.group, n.updateMatrixWorld(!0)) : this.visibleTiles.has(e) || (n.parent = null));
	}
	setTileVisible(e, t) {
		let n = e.engineData.scene, { activeTiles: r, group: i } = this;
		n && (t ? i.add(n) : (i.remove(n), r.has(e) && (n.parent = i))), super.setTileVisible(e, t);
	}
	calculateBytesUsed(e, t) {
		let n = this._bytesUsed;
		return !n.has(e) && t && n.set(e, yi(t)), n.get(e) ?? null;
	}
	calculateTileViewError(e, t) {
		let n = e.engineData, r = this.cameras, i = this.cameraInfo, a = n.boundingVolume, o = !1, s = 0, c = Infinity, l = 0, u = Infinity;
		for (let t = 0, n = r.length; t < n; t++) {
			let n = i[t], r, d;
			if (n.isOrthographic) {
				let t = n.pixelSize;
				r = e.geometricError / t, d = Infinity;
			} else {
				let t = n.sseDenominator;
				d = a.distanceToPoint(n.position), r = d === 0 ? Infinity : e.geometricError / (d * t);
			}
			let f = i[t].frustum;
			a.intersectsFrustum(f) && (o = !0, s = Math.max(s, r), c = Math.min(c, d)), l = Math.max(l, r), u = Math.min(u, d);
		}
		o ? (t.inView = !0, t.error = s, t.distanceFromCamera = c) : (t.inView = !1, t.error = l, t.distanceFromCamera = u);
	}
	dispose() {
		super.dispose(), this.group.removeFromParent();
	}
};
function ki(e, t, n = new D()) {
	return n.makeTranslation(t[0], t[1], t[2]).multiply(new D().copy(e).invert());
}
var Ai = (e) => e.length() > 6e6, ji = [-.5, .5], Mi = new D(), Q = new D(), Ni = new D(), $ = new Xe(), Pi = new w(), Fi = new w(), Ii = new w(), Li = (e) => Number.isFinite(e.x) && Number.isFinite(e.y) && Number.isFinite(e.z);
function Ri(e, t, n, r) {
	return $.set(e, t, n, 1).applyMatrix4(Mi), !Number.isFinite($.w) || Math.abs($.w) < 1e-300 ? null : (r.set($.x / $.w, $.y / $.w, $.z / $.w), Li(r) ? r : null);
}
var zi = new w();
function Bi(e, t, n) {
	return !Ri(e, t, ji[0], Pi) || !Ri(e, t, ji[1], Fi) || (n.subVectors(Fi, Pi), n.lengthSq() < 1e-24) ? null : (n.dot(zi) < 0 && n.negate(), n.normalize());
}
function Vi(e) {
	for (let t = 0; t < 16; t++) if (!Number.isFinite(e[t])) return null;
	Q.fromArray(e);
	let t = Q.determinant();
	if (!Number.isFinite(t) || Math.abs(t) < 1e-300 || (Mi.copy(Q).invert(), $.set(0, 0, 1, 0).applyMatrix4(Mi), !Number.isFinite($.w) || Math.abs($.w) < 1e-12 * Math.max(Math.abs($.x), Math.abs($.y), Math.abs($.z), 1e-300))) return null;
	let n = new w($.x / $.w, $.y / $.w, $.z / $.w);
	if (!Li(n)) return null;
	zi.set(Q.elements[3], Q.elements[7], Q.elements[11]);
	let r = Bi(0, 0, new w()), i = r && Bi(0, 1, new w()), a = i && Bi(0, -1, new w());
	if (!r || !i || !a) return null;
	let o = Math.acos(Math.min(1, Math.max(-1, r.dot(i)))), s = Math.acos(Math.min(1, Math.max(-1, i.dot(a))));
	if (!(o > 1e-6 && s > 1e-6 && s < Math.PI - 1e-6)) return null;
	let c = i.clone().addScaledVector(r, -r.dot(i));
	return c.lengthSq() < 1e-24 ? null : (c.normalize(), {
		eye: n,
		direction: r,
		up: c,
		fovY: s
	});
}
function Hi(e, t) {
	let n = Vi(t);
	if (!n) return !1;
	Ii.crossVectors(n.direction, n.up).normalize(), Ni.makeBasis(Ii, n.up, n.direction.clone().negate()).setPosition(n.eye);
	let r = new D().multiplyMatrices(Q.fromArray(t), Ni), i = r.elements;
	if (!Number.isFinite(i[11]) || Math.abs(i[11]) < 1e-300) return !1;
	let a = -1 / i[11];
	for (let e = 0; e < 16; e++) i[e] *= a;
	return i[11] = -1, i[15] = 0, e.matrixWorld.copy(Ni), e.matrixWorldInverse.copy(Ni).invert(), e.matrixWorld.decompose(e.position, e.quaternion, e.scale), e.matrixAutoUpdate = !1, e.matrixWorldAutoUpdate = !1, e.projectionMatrix.copy(r), e.projectionMatrixInverse.copy(r).invert(), e.coordinateSystem = Se, !0;
}
var Ui = class extends it {
	isClipCamera = !0;
	updateProjectionMatrix() {}
};
function Wi(e) {
	let t = e.terrain && Number.isFinite(e.terrain.exaggeration) && e.terrain.exaggeration > 0 ? e.terrain.exaggeration : null;
	return e.mode === "stretch" && t !== null ? {
		offset: -e.geoid + e.lift / t,
		stretch: t
	} : {
		offset: (t !== null && e.groundExaggerated !== null && Number.isFinite(e.groundExaggerated) ? e.groundExaggerated : 0) - e.base + e.lift,
		stretch: 1
	};
}
function Gi(e, t, n, r = new D()) {
	return e ? ki(e, [
		t[0],
		t[1],
		n
	], r) : r.makeTranslation(t[0], t[1], n);
}
function Ki(e) {
	let t = 6378137, n = 6371008.8, r = Math.sin(e * Math.PI / 180), i = 1 - .00669437999014 * r * r, a = t / Math.sqrt(i), o = t * .99330562000986 / (i * Math.sqrt(i));
	return [n / a, n / o];
}
function qi(e, t, n, r = new D(), i = [1, 1]) {
	return r.fromArray(e).multiply(t).multiply(Ji.makeScale(i[0], i[1], n));
}
var Ji = new D(), Yi = new w(), Xi = new D();
function Zi(e, t, n) {
	Xi.copy(n ?? Qi).multiply(t);
	let r = Infinity;
	for (let t = 0; t < 8; t++) Yi.set(t & 1 ? e.max.x : e.min.x, t & 2 ? e.max.y : e.min.y, t & 4 ? e.max.z : e.min.z).applyMatrix4(Xi), r = Math.min(r, Yi.z);
	return r;
}
var Qi = new D(), $i = () => ({
	visible: 0,
	resident: 0,
	parsed: 0,
	maxDepth: 0,
	points: 0,
	progress: 0,
	errors: 0,
	skipped: 0
}), ea = (e) => typeof WebGL2RenderingContext < "u" ? e instanceof WebGL2RenderingContext : !!e && typeof e.texImage3D == "function";
function ta(e) {
	let t = 0;
	for (let n = 1; n < 3; n++) Math.abs(e[n * 4 + 3]) > Math.abs(e[t * 4 + 3]) && (t = n);
	let n = -e[t * 4 + 2] / e[t * 4 + 3];
	return {
		A: n,
		B: e[14] + n * e[15]
	};
}
var na = Array.from({ length: 8 }, (e, t) => new T(Math.cos(t * Math.PI / 4), Math.sin(t * Math.PI / 4))), ra = "\nout vec2 vUv;\nvoid main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }", ia = "\nuniform sampler2D uColor; uniform sampler2D uDepth; uniform vec2 uTexel; uniform float uRadius; uniform float uStrength;\nuniform float uA; uniform float uB; uniform vec2 uN[8]; uniform float uOpacity; uniform float uThresh;\nin vec2 vUv;\nlayout(location = 0) out highp vec4 outColor;\nfloat logDepth(float d) { return log2(max(uB / (d * 2.0 - 1.0 + uA), 1e-6)); }\nvoid main() {\n  float d = texture(uDepth, vUv).r;\n  if (d >= 1.0) discard;\n  float ld = logDepth(d), sum = 0.0;\n  for (int i = 0; i < 8; i++) {\n    float nd = texture(uDepth, vUv + uTexel * uRadius * uN[i]).r;\n    // A step in depth under uThresh (log2) is the surface's own slope seen at a grazing angle (the far ground, a\n    // wall), not an edge: it casts no rim, so no grid of dark lines; building edges are far above it\n    if (nd < 1.0) sum += max(0.0, ld - logDepth(nd) - uThresh);\n  }\n  float shade = exp(-(sum / 8.0) * 300.0 * uStrength);\n  vec4 c = texture(uColor, vUv);\n  outColor = vec4(c.rgb * shade, uOpacity);\n  gl_FragDepth = d;\n}", aa = class {
	rt;
	quad;
	quadScene = new f();
	quadCam = new it();
	material;
	constructor() {
		this.material = new se({
			glslVersion: Ue,
			vertexShader: ra,
			fragmentShader: ia,
			depthTest: !0,
			depthWrite: !0,
			depthFunc: 3,
			transparent: !0,
			uniforms: {
				uColor: { value: null },
				uDepth: { value: null },
				uTexel: { value: new T() },
				uRadius: { value: 1.4 },
				uStrength: { value: .4 },
				uA: { value: 1 },
				uB: { value: 1 },
				uN: { value: na },
				uOpacity: { value: 1 },
				uThresh: { value: 0 }
			}
		});
		let e = new we();
		e.setAttribute("position", new E(new Float32Array([
			-1,
			-1,
			0,
			3,
			-1,
			0,
			-1,
			3,
			0
		]), 3)), this.quad = new he(e, this.material), this.quad.frustumCulled = !1, this.quadScene.add(this.quad);
	}
	render(e, t, n, r, i, a) {
		let o = t.getParameter(t.FRAMEBUFFER_BINDING), s = t.getParameter(t.VIEWPORT);
		if (!s || t.isContextLost()) return;
		let c = s[2], l = s[3];
		if (!this.rt || this.rt.width !== c || this.rt.height !== l) {
			this.rt?.dispose();
			let e = new ot(c, l);
			e.type = Ae, this.rt = new We(c, l, {
				depthTexture: e,
				depthBuffer: !0,
				minFilter: ve,
				magFilter: ve
			});
		}
		e.resetState();
		let u = e.getClearColor(new d()), f = e.getClearAlpha();
		e.setRenderTarget(this.rt), e.setClearColor(0, 0), e.clear(!0, !0, !1), e.render(n, r), e.setRenderTarget(null), e.setClearColor(u, f), t.bindFramebuffer(t.FRAMEBUFFER, o), t.viewport(s[0], s[1], s[2], s[3]), e.resetState();
		let p = this.material.uniforms, { A: m, B: h } = ta(i.elements);
		p.uColor.value = this.rt.texture, p.uDepth.value = this.rt.depthTexture, p.uTexel.value.set(1 / c, 1 / l), this.material.depthTest = !a.overMap, p.uThresh.value = a.threshold ?? 0, p.uRadius.value = a.radius, p.uStrength.value = a.strength, p.uA.value = m, p.uB.value = h, p.uOpacity.value = a.opacity, e.render(this.quadScene, this.quadCam);
	}
	dispose() {
		this.rt?.dispose(), this.quad.geometry.dispose(), this.material.dispose();
	}
}, oa = 180 / Math.PI;
function sa(e, t, n) {
	let r = (e) => {
		let t = 0;
		return e.traverse((e) => {
			e.isPoints && (t += e.geometry.getAttribute("position")?.count ?? 0);
		}), t;
	}, i = (e) => {
		t.parsed++, t.points += r(e.scene);
		let i = e.tile.internal?.depth ?? e.tile.__depth ?? 0;
		i > t.maxDepth && (t.maxDepth = i), n?.();
	}, a = (e) => {
		t.points -= r(e.scene);
	}, o = () => {
		t.errors++, n?.();
	}, s = () => {
		t.visible = e.visibleTiles.size, t.resident = e.activeTiles.size, t.progress = e.loadProgress;
	};
	return e.addEventListener("load-model", i), e.addEventListener("dispose-model", a), e.addEventListener("load-error", o), e.addEventListener("update-after", s), () => {
		e.removeEventListener("load-model", i), e.removeEventListener("dispose-model", a), e.removeEventListener("load-error", o), e.removeEventListener("update-after", s);
	};
}
function ca(e) {
	return !e.tiles || e.offFrame || e.error ? !1 : !e.rootKnown || e.quiet < 2 || e.updatedFor !== e.cam;
}
var la = (e, t) => !t.isLoading && t.stats.queued + t.stats.downloading + t.stats.parsing === 0 ? e + 1 : 0, ua = class {
	id;
	type = "custom";
	renderingMode = "3d";
	spec;
	tiles;
	counters = $i();
	status = "loading";
	onStatus;
	moved = !1;
	o;
	map;
	renderer;
	scene = new f();
	drawCamera = new it();
	lodCamera = new Ui();
	origin = new D();
	toLocal;
	m = new D();
	unwatch;
	place;
	foot = 0;
	quiet = 0;
	updatedFor = "";
	offFrame = !1;
	pointMat;
	look;
	edl;
	eyeInv = new D();
	eye = new Xe();
	tmpV = new w();
	sA = new Xe();
	sB = new Xe();
	drawnPoints = 0;
	drawnTiles = 0;
	constructor(e, t = {}) {
		this.spec = e, this.id = `tiles-gl-${e.id}`, this.o = {
			errorTarget: 16,
			vertical: "lift",
			geoid: 0,
			pointSize: 2,
			cacheBytes: 209715200,
			lodShortSide: 0,
			points: void 0,
			...t
		}, t.points && (this.look = ft(t.points), this.pointMat = dt()), this.scene.add(new Ce(16777215, 9079434, 2.2)), this.drawCamera.matrixAutoUpdate = !1;
	}
	say(e) {
		e !== this.status && (this.status = e, this.onStatus?.(e));
	}
	onAdd(e, t) {
		if (this.map = e, !ea(t)) {
			this.say("error: the map is not on WebGL 2 (use ?tiles3d=overlay)");
			return;
		}
		this.renderer = lt(e, t);
		let n = this.tiles = new Oi(this.spec.url);
		n.errorTarget = this.o.errorTarget, n.lruCache.maxBytesSize = this.o.cacheBytes;
		let r = n.parseQueue;
		r && this.pointMat && (r.maxJobs = 2), n.setCamera(this.lodCamera), this.unwatch = sa(n, this.counters);
		let i = () => e.triggerRepaint();
		n.addEventListener("needs-update", i), n.addEventListener("load-model", (e) => {
			this.styleModel(e.scene, e.tile), i();
		}), n.addEventListener("update-after", () => {
			this.quiet = la(this.quiet, n);
		}), n.addEventListener("load-root-tileset", () => {
			this.findPlace(), i();
		}), n.addEventListener("load-error", (e) => this.say(`error: ${e.error instanceof Error ? e.error.message : String(e.error ?? "load failed")}`)), n.group.matrixAutoUpdate = !1, n.group.visible = !1, this.scene.add(n.group);
	}
	styleModel(e, t) {
		if (this.pointMat) {
			this.stylePoints(e, t);
			return;
		}
		let n = typeof window < "u" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
		e.traverse((e) => {
			let t = e;
			if (!t.isPoints) return;
			let r = t.material;
			r.sizeAttenuation = !1, r.size = this.o.pointSize * n, r.depthTest = !0, r.depthWrite = !0, r.needsUpdate = !0;
		});
	}
	stylePoints(e, t) {
		e.traverse((e) => {
			let n = e;
			if (!n.isPoints) return;
			let r = n.geometry.getAttribute("position").count, i = (e, t) => {
				let i = n.batchTable?.getPropertyArray(e) ?? null;
				return new E(i && i.length === r ? Float32Array.from(i) : new Float32Array(r).fill(t), 1);
			};
			n.geometry.setAttribute("aSrc", i("height_source", 0)), n.geometry.setAttribute("aCls", i("classification", 2)), n.geometry.setAttribute("aAgl", i("agl_half_m", -1)), n.geometry.getAttribute("color") || n.geometry.setAttribute("color", new E(new Float32Array(r * 3).fill(.8), 3)), n.material.dispose(), n.material = this.pointMat, n.userData.tile = t, n.userData.points = r, n.geometry.computeBoundingSphere(), n.onBeforeRender = (e, t, r, i, a) => {
				let o = a;
				o.uniforms.uSizeM.value = n.userData.sizeM ?? this.look.sizeM, o.uniformsNeedUpdate = !0;
			};
		});
	}
	setPointLook(e) {
		this.pointMat && (this.look = ft(e), this.map?.triggerRepaint());
	}
	preparePoints(e, t) {
		let n = this.tiles, r = this.map, a = this.look, o = this.pointMat;
		if (!n || !r || !a || !o) return;
		let s = t.drawingBufferWidth || 1, c = t.drawingBufferHeight || 1, l = Math.min(s, c) / 1080;
		pt(o, a, l), this.eyeInv.copy(e).invert(), this.eye.set(0, 0, 1, 0).applyMatrix4(this.eyeInv);
		let u = Math.abs(this.eye.w) > 1e-12 ? this.tmpV.set(this.eye.x / this.eye.w, this.eye.y / this.eye.w, this.eye.z / this.eye.w).clone() : null, d = (e) => e.internal?.depth ?? e.__depth ?? 0, f = [];
		for (let e of n.visibleTiles) e.engineData?.scene?.traverse((t) => {
			let n = t;
			if (!n.isPoints) return;
			let r = n.geometry.boundingSphere ? n.geometry.boundingSphere.center.clone().applyMatrix4(n.matrixWorld) : null;
			f.push({
				key: n,
				depth: d(e),
				distance: u && r ? r.distanceTo(u) : 0,
				points: n.userData.points ?? 0,
				tile: e
			});
		});
		let { keep: p, points: m } = mt(f, i() ? Infinity : a.budget), h = f.filter((e) => p.has(e.key)), g = ht(h.map((e) => e.tile), d, (e) => e.parent), _ = n.root?.geometricError ?? 30;
		for (let e of f) e.key.visible = p.has(e.key), e.key.userData.sizeM = a.size === "adaptive" ? gt(_, g.get(e.tile) ?? e.depth, a.sizeM) : a.sizeM;
		this.drawnPoints = m, this.drawnTiles = p.size;
		let v = r.getCenter(), y = r.getBearing() * Math.PI / 180, b = this.toLocal ? this.toLocal(v.lng, v.lat) : [0, 0];
		this.sA.set(b[0], b[1], this.foot, 1).applyMatrix4(e), this.sB.set(b[0] + Math.cos(y), b[1] - Math.sin(y), this.foot, 1).applyMatrix4(e), this.sA.w > 0 && this.sB.w > 0 && (o.uniforms.uK.value = Math.hypot((this.sB.x / this.sB.w - this.sA.x / this.sA.w) * s / 2, (this.sB.y / this.sB.w - this.sA.y / this.sA.w) * c / 2) * this.sA.w), o.uniforms.uFlat.value = this.foot + .3, o.uniforms.uCell.value = a.sizeM;
	}
	findPlace() {
		let e = this.tiles;
		if (!e || this.place) return;
		let t = new le();
		if (!e.getBoundingSphere(t)) return;
		let n = this.spec.anchor, r = null, i, a;
		if (Ai(t.center)) {
			let e = jr.getPositionToCartographic(t.center, {});
			r = jr.getEastNorthUpFrame(e.lat, e.lon, 0, new D()), i = n ? n.lon : e.lon * oa, a = n ? n.lat : e.lat * oa, this.moved = !!n;
		} else if (n) i = n.lon, a = n.lat;
		else {
			this.say("error: the set has no georeference; give it an anchor (tiles-at=lon,lat)");
			return;
		}
		let o = new be(), s = new D(), c = e.getOrientedBoundingBox(o, s) ? Zi(o, s, r ? r.clone().invert() : null) : 0;
		this.place = {
			lon: i,
			lat: a,
			enu: r,
			base: Number.isFinite(c) ? c : 0,
			sphere: Ki(a)
		}, this.toLocal = ct([i, a], this.origin), e.group.visible = !0;
	}
	camKey() {
		let e = this.map;
		if (!e) return "";
		let t = e.getCenter(), n = e.getCanvas();
		return `${t.lng.toFixed(7)},${t.lat.toFixed(7)},${e.getZoom().toFixed(4)},${e.getBearing().toFixed(3)},${e.getPitch().toFixed(3)},${n.width}x${n.height}`;
	}
	pending() {
		return ca({
			tiles: !!this.tiles,
			offFrame: this.offFrame,
			error: this.status.startsWith("error"),
			rootKnown: !!this.place,
			quiet: this.quiet,
			updatedFor: this.updatedFor,
			cam: this.camKey()
		});
	}
	beforeDraw(e, t) {}
	render(e, t) {
		let n = this.map, r = this.tiles, i = this.renderer;
		if (!n || !r || !i || (this.offFrame = t.defaultProjectionData.projectionTransition > .01, this.offFrame)) return;
		let a = this.place, o = 1;
		if (a && this.toLocal) {
			let e = n.getTerrain(), t = e ? n.queryTerrainElevation([a.lon, a.lat]) : null, i = Wi({
				mode: this.o.vertical,
				terrain: e ? { exaggeration: e.exaggeration ?? 1 } : null,
				groundExaggerated: t ?? null,
				base: a.base,
				geoid: this.o.geoid,
				lift: this.spec.anchor?.height ?? 0
			});
			o = i.stretch, this.foot = i.offset + a.base, Gi(a.enu, this.toLocal(a.lon, a.lat), i.offset, r.group.matrix), r.group.updateMatrixWorld(!0);
		}
		let s = qi(t.defaultProjectionData.mainMatrix, this.origin, o, this.m, a?.sphere);
		if (Hi(this.lodCamera, s.elements)) {
			let e = n.getCanvas(), t = e.clientWidth || 1, i = e.clientHeight || 1, a = this.o.lodShortSide > 0 ? this.o.lodShortSide / Math.min(t, i) : 1;
			r.setResolution(this.lodCamera, t * a, i * a), r.update(), this.updatedFor = this.camKey(), this.quiet < 2 && n.triggerRepaint();
		} else this.counters.skipped++;
		if (a) {
			if (this.drawCamera.projectionMatrix.copy(s), this.drawCamera.projectionMatrixInverse.copy(s).invert(), this.pointMat && this.preparePoints(s, e), this.beforeDraw(s, e), this.look?.edl.enabled && this.look.edl.strength > 0) {
				let t = Math.min(e.drawingBufferWidth, e.drawingBufferHeight) / 1080;
				(this.edl ??= new aa()).render(i, e, this.scene, this.drawCamera, s, {
					strength: this.look.edl.strength,
					radius: this.look.edl.radius * Math.max(1, t),
					opacity: this.pointMat?.uniforms.uOpacity.value ?? this.look.opacity,
					overMap: this.look.overMap,
					threshold: this.look.edl.threshold ?? 0
				});
			} else i.resetState(), i.render(this.scene, this.drawCamera);
			this.status.startsWith("error") || this.say(`${this.counters.visible} tiles in view (map's WebGL 2, shared depth)${this.moved ? ", moved to the anchor (not where it is)" : ""}${this.o.vertical === "stretch" && !this.o.geoid ? ", heights above the ellipsoid" : ""}`);
		}
	}
	setErrorTarget(e) {
		this.tiles && (this.tiles.errorTarget = e), this.map?.triggerRepaint();
	}
	attributions() {
		return (this.tiles?.getAttributions() ?? []).filter((e) => e.type === "string").map((e) => String(e.value));
	}
	onRemove() {
		this.unwatch?.(), this.tiles && (this.scene.remove(this.tiles.group), this.tiles.dispose()), this.tiles = void 0, this.edl?.dispose(), this.edl = void 0, ut(this.renderer), this.renderer = void 0, this.place = void 0;
	}
}, da = [
	"#ffffff",
	"#ffe08a",
	"#ffc04d",
	"#ff9a3c",
	"#ff6b4a",
	"#ff3d6e"
].map((e) => new d(e)), fa = class extends ua {
	url;
	cloudLook;
	boxMat = new g({
		vertexColors: !0,
		transparent: !0,
		opacity: 0,
		depthWrite: !1
	});
	boxes = /* @__PURE__ */ new Set();
	constructor(e, n) {
		super(e, {
			errorTarget: n.errorTarget,
			lodShortSide: 1080,
			cacheBytes: 201326592,
			vertical: "stretch",
			geoid: 0,
			points: t(n)
		}), this.url = e.url, this.cloudLook = n;
	}
	styleColors = null;
	setLook(e) {
		this.cloudLook = e, this.tiles && (this.tiles.errorTarget = e.errorTarget), this.setPointLook(t(e, this.styleColors ?? []));
	}
	setStyleColors(e) {
		this.styleColors = e, this.setPointLook(t(this.cloudLook, e));
	}
	onAdd(e, t) {
		super.onAdd(e, t), this.tiles && (this.tiles.lruCache.maxSize = 2e3);
	}
	styleModel(e, t) {
		super.styleModel(e, t);
		let n = t?.internal?.depth ?? t?.__depth ?? 0;
		e.traverse((e) => {
			let t = e;
			if (!t.isPoints || t.userData.box) return;
			t.geometry.computeBoundingBox();
			let r = t.geometry.boundingBox, i = new ce(new pe(new tt(r.max.x - r.min.x, r.max.y - r.min.y, Math.max(r.max.z - r.min.z, .5))), this.boxMat), a = da[Math.min(n, da.length - 1)], o = new Float32Array(i.geometry.getAttribute("position").count * 3);
			for (let e = 0; e < o.length; e += 3) o[e] = a.r, o[e + 1] = a.g, o[e + 2] = a.b;
			i.geometry.setAttribute("color", new E(o, 3)), r.getCenter(i.position), i.renderOrder = 2, i.visible = !1, t.userData.box = i, t.add(i), this.boxes.add(i), t.addEventListener("removed", () => {
				i.geometry.dispose(), this.boxes.delete(i);
			});
		});
	}
	still = r();
	now() {
		return (this.still && !i() ? null : n()) ?? e(this.cloudLook, Infinity);
	}
	beforeDraw() {
		let e = this.pointMat, t = this.now();
		if (!e) return;
		e.uniforms.uLift.value = t.lift, e.uniforms.uStagger.value = this.cloudLook.stagger, e.uniforms.uMix.value = this.cloudLook.colorMode === "rgb" ? 0 : t.recolor, this.boxMat.opacity = t.boxes;
		let n = this.look?.opacity ?? 1;
		e.uniforms.uOpacity.value = n * t.show, e.visible = n * t.show > .01, t.square > .5 && (e.uniforms.uRound.value = 0, e.uniforms.uFill.value = 1.25, e.uniforms.uFillFar.value = 1.25, e.uniforms.uOn.value = [
			1,
			1,
			0,
			1,
			0,
			0
		]);
		for (let e of this.boxes) e.visible = t.boxes > .01 && !!e.parent && e.parent.visible;
		if (window.__odPixelCloudNow = {
			tiles: this.drawnTiles,
			points: this.drawnPoints
		}, i() && Math.round(a() * 30) % 15 == 0 && console.info(`pixel cloud frame at ${a().toFixed(2)} s: ${this.drawnTiles} tiles, ${this.drawnPoints} points`), o()) {
			let e = window, t = e.__odPerf?.at(-1)?.step ?? -1, n = (e.__odPixelCloud ??= { byStep: {} }).byStep, r = n[t] ??= {
				visible: 0,
				resident: 0,
				tiles: 0
			};
			r.visible = Math.max(r.visible, this.drawnPoints), r.resident = Math.max(r.resident, this.counters.points), r.tiles = Math.max(r.tiles, this.drawnTiles);
		}
	}
	get visiblePoints() {
		return this.drawnPoints;
	}
	onRemove() {
		super.onRemove();
		for (let e of this.boxes) e.geometry.dispose();
		this.boxes.clear();
	}
	dispose() {
		this.pointMat?.dispose(), this.boxMat.dispose();
	}
};
export { fa as PixelCloudLayer };
