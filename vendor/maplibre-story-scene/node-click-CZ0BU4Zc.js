import { t as e } from "./data-12-ixFeH.js";
import { i as t } from "./maplibre-gl-BiWazQcE.js";
function n(e, t, n) {
	let r = [], i = e.getZoom?.() ?? 99;
	n && e.getProjection()?.type !== n && (n === "globe" || i >= 3.3) && (e.setProjection({ type: n }), r.push(`projection ${n}`));
	for (let n of t) n.wanted && !e.getLayer(n.id) && (n.add(), r.push(`add ${n.id}`));
	return r;
}
var r = (e) => e.style?._loaded === !0;
function i(e) {
	e.disable(e.STENCIL_TEST), e.disable(e.SCISSOR_TEST), e.disable(e.DEPTH_TEST), e.disable(e.CULL_FACE), e.disable(e.BLEND), e.colorMask(!0, !0, !0, !0), e.depthMask(!1), e.viewport(0, 0, e.drawingBufferWidth, e.drawingBufferHeight);
}
function a(e, t) {
	let n = 0;
	for (let r of t.textures ?? []) r && (e.deleteTexture(r), n++);
	for (let r of t.framebuffers ?? []) r && (e.deleteFramebuffer(r), n++);
	for (let r of t.buffers ?? []) r && (e.deleteBuffer(r), n++);
	for (let r of t.programs ?? []) r && (e.deleteProgram(r), n++);
	return n;
}
var o = null, s = (e) => {
	o = e;
}, c = () => o?.rate ?? 1, l = "fx:sky-sparkle", u = () => typeof window < "u" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches, d = "precision highp float;\nattribute vec2 aPos; attribute float aScale; attribute vec3 aColor; attribute vec2 aWave;\nuniform mat4 uMatrix; uniform float uTime; uniform float uSize; uniform float uPixelRatio;\nvarying vec3 vColor; varying float vLight;\nvoid main() {\n    gl_Position = uMatrix * vec4(aPos, 0.0, 1.0);\n    // USize * aScale * uPixelRatio, times sin(time + phase); each star its rhythm (aWave: phase, speed)\n    float w = 0.5 + 0.5 * sin(uTime * aWave.y / (0.6 + 0.25 * aScale) + aWave.x);\n    gl_PointSize = uSize * aScale * uPixelRatio * (0.35 + 0.65 * w);\n    vColor = aColor; vLight = 0.25 + 0.75 * w;\n}", f = "precision mediump float;\nvarying vec3 vColor; varying float vLight;\nvoid main() {\n    // Strength = pow(1 - distance to the centre, 10)\n    float strength = pow(1.0 - distance(gl_PointCoord, vec2(0.5)), 10.0);\n    gl_FragColor = vec4(mix(vColor, vec3(1.0), 0.35 * strength) * strength * vLight, 1.0);\n}", p = /* @__PURE__ */ new Map();
function m(n) {
	let r = p.get(n);
	return r || (r = fetch(e(n)).then((e) => e.ok ? e.json() : null).then((e) => {
		if (!e?.features.length) return null;
		let n = e.features[0].geometry.coordinates, r = t.fromLngLat(n), i = new Float32Array(e.features.length * 8);
		return e.features.forEach((e, n) => {
			let a = t.fromLngLat(e.geometry.coordinates), o = (t) => parseInt(e.properties.color.slice(1 + 2 * t, 3 + 2 * t), 16) / 255;
			i.set([
				a.x - r.x,
				a.y - r.y,
				e.properties.r,
				o(0),
				o(1),
				o(2),
				e.properties.ph,
				e.properties.sp
			], n * 8);
		}), {
			origin: r,
			data: i,
			n: e.features.length
		};
	}).catch(() => null), p.set(n, r)), r;
}
var h = (e) => {
	m(e);
}, g = class {
	id = l;
	type = "custom";
	renderingMode = "2d";
	gl;
	map;
	prog;
	buf;
	loc = {};
	pts = null;
	file = "";
	matrix = /* @__PURE__ */ new Float32Array(16);
	onAdd(e, t) {
		this.map = e, this.gl = t;
		let n = (e, n) => {
			let r = t.createShader(e);
			if (t.shaderSource(r, n), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS)) throw Error(t.getShaderInfoLog(r) ?? "shader");
			return r;
		};
		try {
			let e = t.createProgram();
			t.attachShader(e, n(t.VERTEX_SHADER, d)), t.attachShader(e, n(t.FRAGMENT_SHADER, f)), t.linkProgram(e), this.prog = e;
			for (let n of [
				"aPos",
				"aScale",
				"aColor",
				"aWave"
			]) this.loc[n] = t.getAttribLocation(e, n);
			for (let n of [
				"uMatrix",
				"uTime",
				"uSize",
				"uPixelRatio"
			]) this.loc[n] = t.getUniformLocation(e, n);
		} catch (e) {
			console.error("sky sparkle: the shader did not build", e);
		}
		this.buf = t.createBuffer();
	}
	onRemove() {
		let e = this.gl;
		e && a(e, {
			buffers: [this.buf],
			programs: [this.prog]
		}), this.buf = void 0, this.prog = void 0, this.file = "", this.pts = null;
	}
	render(e, t) {
		let n = this.gl, r = o;
		if (!n || e !== n || !r || !this.prog || !this.buf || t.defaultProjectionData.projectionTransition > .01) return;
		r.file !== this.file && (this.file = r.file, this.pts = null, m(r.file).then((e) => {
			e && this.file === r.file && (this.pts = e, n.bindBuffer(n.ARRAY_BUFFER, this.buf), n.bufferData(n.ARRAY_BUFFER, e.data, n.STATIC_DRAW), this.map?.triggerRepaint());
		}));
		let a = this.pts;
		if (!a) return;
		i(n);
		let s = t.defaultProjectionData.mainMatrix, c = this.matrix;
		for (let e = 0; e < 4; e++) c[e] = s[e], c[4 + e] = s[4 + e], c[8 + e] = s[8 + e], c[12 + e] = s[e] * a.origin.x + s[4 + e] * a.origin.y + s[12 + e];
		let l = M();
		"bindVertexArray" in n && n.bindVertexArray(null), n.useProgram(this.prog), n.bindBuffer(n.ARRAY_BUFFER, this.buf);
		let d = (e, t, r) => {
			let i = this.loc[e];
			i < 0 || (n.enableVertexAttribArray(i), n.vertexAttribPointer(i, t, n.FLOAT, !1, 32, r * 4));
		};
		d("aPos", 2, 0), d("aScale", 1, 2), d("aColor", 3, 3), d("aWave", 2, 6), n.uniformMatrix4fv(this.loc.uMatrix, !1, c), n.uniform1f(this.loc.uTime, u() ? 0 : (l ?? 0) * (r.rate ?? 1)), n.uniform1f(this.loc.uSize, r.size ?? 9), n.uniform1f(this.loc.uPixelRatio, window.devicePixelRatio || 1), n.disable(n.DEPTH_TEST), n.disable(n.STENCIL_TEST), n.disable(n.SCISSOR_TEST), n.enable(n.BLEND), n.blendFunc(n.ONE, n.ONE), n.drawArrays(n.POINTS, 0, a.n), n.disable(n.BLEND), l !== null && !u() && this.map?.triggerRepaint();
	}
};
function _(e) {
	if (!r(e)) window.setTimeout(() => _(e), 100);
	else try {
		if (!o) {
			e.getLayer("fx:sky-sparkle") && e.setLayoutProperty(l, "visibility", "none");
			return;
		}
		let t = e.getLayer("fx:distorted-pixels") ? "fx:distorted-pixels" : void 0;
		e.getLayer("fx:sky-sparkle") ? (e.setLayoutProperty(l, "visibility", "visible"), e.moveLayer(l, t)) : e.addLayer(new g(), t);
	} catch (e) {
		console.error("sky sparkle: not added", e);
	}
}
var v = null, y = (e) => {
	v = e;
}, b = "sky-image", x = "fx:sky-image", S = "";
function C(e, t) {
	let n = t / (111.32 * Math.cos(e[1] * Math.PI / 180)), r = t / 110.54, [i, a] = e;
	return [
		[i - n, a + r],
		[i + n, a + r],
		[i + n, a - r],
		[i - n, a - r]
	];
}
function w(t) {
	if (!r(t)) window.setTimeout(() => w(t), 100);
	else try {
		if (!v) {
			t.getLayer(x) && t.setLayoutProperty(x, "visibility", "none");
			return;
		}
		let n = v.cover ? T(t, v.cover) : C(v.center ?? [0, 0], v.halfKm ?? 10), r = e(v.file);
		t.getSource(b) && S !== r && (t.getLayer(x) && t.removeLayer(x), t.removeSource(b));
		let i = t.getSource(b);
		i ? i.setCoordinates?.(n) : (t.addSource(b, {
			type: "image",
			url: r,
			coordinates: n
		}), S = r);
		let a = v.cover ? t.getLayer("fx:distorted-pixels") ? "fx:distorted-pixels" : void 0 : t.getLayer("fx:story-cworld") ? "fx:story-cworld" : t.getLayer("fx:distorted-pixels") ? "fx:distorted-pixels" : void 0, o = v.show ? "none" : "visible";
		t.getLayer(x) ? (t.setLayoutProperty(x, "visibility", o), t.setPaintProperty(x, "raster-opacity", v.opacity ?? 1), t.moveLayer(x, a)) : t.addLayer({
			id: x,
			type: "raster",
			source: b,
			layout: { visibility: o },
			paint: {
				"raster-opacity": v.opacity ?? 1,
				"raster-fade-duration": 0,
				"raster-resampling": "linear"
			}
		}, a);
	} catch (e) {
		console.error("sky image: not added", e);
	}
}
function T(e, t) {
	let n = e.getCanvas(), r = n.clientWidth, i = n.clientHeight, a = r / i > t ? r : i * t, o = a / t, s = (r - a) / 2, c = (i - o) / 2, l = (t, n) => {
		let r = e.unproject([t, n]);
		return [r.lng, r.lat];
	};
	return [
		l(s, c),
		l(s + a, c),
		l(s + a, c + o),
		l(s, c + o)
	];
}
var E = "";
function D(t, n) {
	if (!t || !t.getLayer(x)) return;
	let r = !!v && S === e(v.file), i = r && (!v.show || n !== null && n >= v.show[0] && n <= v.show[1]);
	if (v?.file, t.getSource(b)?.loaded?.(), !r || !v.show) {
		let e = i ? "visible" : "none";
		t.getLayoutProperty(x, "visibility") !== e && t.setLayoutProperty(x, "visibility", e);
		return;
	}
	let a = i ? "visible" : "none";
	t.getLayoutProperty(x, "visibility") !== a && t.setLayoutProperty(x, "visibility", a);
	let o = t.getCenter(), s = i ? `${t.getCanvas().clientWidth}x${t.getCanvas().clientHeight}@${o.lng.toFixed(2)},${o.lat.toFixed(2)},${t.getZoom().toFixed(2)}` : "";
	i && s !== E && v.cover && (E = s, t.getSource(b)?.setCoordinates?.(T(t, v.cover)));
}
var O = {
	arrive: .25,
	press: .12,
	spread: .6
}, k = 11;
function A(e) {
	let { arrive: t, press: n, spread: r } = O, i = Math.min(1, Math.max(0, e / t)), a = i * i * (3 - 2 * i), o = 26 * (1 - a) + 10 * a, s = e - t, c = s > 0 && s < n ? 6 - 2.5 * Math.sin(s / n * Math.PI) : 6, l = (e - t) / r, u = l > 0 && l < 1 ? 1 - (1 - l) * (1 - l) : 0, d = l > 0 && l < 1 ? k + 35 * u : k;
	return {
		dx: o,
		dy: o * 1.2,
		r: c,
		ring: d,
		ringAlpha: l > 0 && l < 1 ? 1 - l : 0,
		reticle: 1.35 - .35 * a,
		reticleAlpha: a,
		pill: +(e >= t)
	};
}
var j = null, M = () => j, N = /* @__PURE__ */ new WeakMap(), P = /* @__PURE__ */ new WeakMap();
function F(e, t) {
	let n = N.get(e), r = new Set(t);
	N.set(e, r), n && P.has(e) && [...r].some((e) => !n.has(e)) && I(e, P.get(e));
}
function I(e, t) {
	j = t, e && P.set(e, t);
	let n = e && N.get(e), r = (...e) => !n || e.some((e) => n.has(e)), i = t === null ? 1e9 : t;
	for (let [t, n] of [
		["fx:story-tcheck", "line"],
		["fx:story-tcheck-dash", "dash"],
		["fx:story-tcheck-dots", "dots"]
	]) r("tcheck") && e?.getLayer(t) && e.setFilter(t, [
		"all",
		[
			"==",
			["get", "kind"],
			"tcheck"
		],
		[
			"==",
			["get", "shape"],
			n
		],
		[
			"<=",
			["get", "at"],
			i
		]
	]);
	r("tchecklab") && e?.getLayer("fx:story-tchecklab") && e.setFilter("fx:story-tchecklab", [
		"all",
		[
			"==",
			["get", "kind"],
			"tchecklab"
		],
		[
			"<=",
			["get", "at"],
			i
		]
	]), r("tbar") && e?.getLayer("fx:story-tbar") && e.setPaintProperty("fx:story-tbar", "fill-extrusion-height", [
		"*",
		["get", "h"],
		[
			"min",
			1,
			[
				"max",
				0,
				[
					"/",
					[
						"-",
						i,
						["get", "t"]
					],
					.6
				]
			]
		]
	]), r("tbarlab") && e?.getLayer("fx:story-tbarlab") && e.setFilter("fx:story-tbarlab", [
		"all",
		[
			"==",
			["get", "kind"],
			"tbarlab"
		],
		[
			"<=",
			[
				"+",
				["get", "at"],
				.6
			],
			i
		]
	]);
	for (let t of ["tchecklabfix", "tchecklead"]) r(t) && e?.getLayer(`fx:story-${t}`) && e.setFilter(`fx:story-${t}`, [
		"all",
		[
			"==",
			["get", "kind"],
			t
		],
		[
			"<=",
			["get", "at"],
			i
		]
	]);
	for (let n of [
		"fx:story-tcheck",
		"fx:story-tcheck-dash",
		"fx:story-tcheck-dots"
	]) r("tcheck") && e?.getLayer(n) && e.setPaintProperty(n, "line-opacity", [
		"case",
		["get", "pulse"],
		t === null ? .95 : .55 + .4 * (.5 + .5 * Math.sin(2 * Math.PI * t / 1.6)),
		.95
	]);
	let a = [
		"min",
		1,
		[
			"max",
			0,
			[
				"/",
				[
					"-",
					t === null ? 1e9 : t,
					["get", "g0"]
				],
				["get", "gd"]
			]
		]
	];
	if (r("tqueue") && e?.getLayer("fx:story-tqueue") && e.setFilter("fx:story-tqueue", [
		"all",
		[
			"==",
			["get", "kind"],
			"tqueue"
		],
		[
			"<=",
			["get", "p"],
			[
				"+",
				[
					"*",
					a,
					a,
					[
						"-",
						3,
						[
							"*",
							2,
							a
						]
					]
				],
				1e-6
			]
		]
	]), e?.getLayer("fx:windgl") && e.getLayer("fx:story-cline")) {
		let t = e.getLayersOrder?.() ?? [];
		t.indexOf("fx:windgl") > t.indexOf("fx:story-cline") && e.moveLayer("fx:windgl", "fx:story-cline");
	}
	if (e?.getLayer("fx:story-ccore")) {
		let n = [
			"min",
			1,
			[
				"max",
				0,
				[
					"/",
					[
						"-",
						i,
						["get", "on"]
					],
					.5
				]
			]
		], a = r("cstar", "cfest");
		a && e.setPaintProperty("fx:story-ccore", "circle-opacity", [
			"*",
			["get", "a"],
			n
		]), a && e.setPaintProperty("fx:story-chalo", "circle-opacity", [
			"*",
			.22,
			["get", "a"],
			n
		]);
		let o = t === null ? 1 : [
			"+",
			1,
			[
				"*",
				.12,
				["sin", [
					"+",
					2 * Math.PI * t / 2.4,
					["get", "ph"]
				]]
			]
		];
		a && e.setPaintProperty("fx:story-chalo", "circle-radius", [
			"*",
			["get", "halo"],
			[
				"+",
				.4,
				[
					"*",
					.6,
					n
				]
			],
			o
		]), a && e.getLayer("fx:story-cswirl") && (e.setLayoutProperty("fx:story-cswirl", "icon-rotate", [
			"+",
			[
				"*",
				57.3,
				["get", "ph"]
			],
			t === null ? 0 : t * 9
		]), e.setLayoutProperty("fx:story-cswirl", "icon-size", [
			"*",
			[
				"/",
				["get", "halo"],
				32
			],
			n,
			o
		]), e.setPaintProperty("fx:story-cswirl", "icon-opacity", [
			"*",
			["get", "a"],
			n
		]));
		let s = [
			"min",
			1,
			[
				"max",
				0,
				[
					"/",
					[
						"-",
						i,
						["get", "on"]
					],
					.9
				]
			]
		];
		r("cfest") && e.setPaintProperty("fx:story-cring", "circle-radius", [
			"+",
			["get", "halo"],
			[
				"*",
				26,
				s
			]
		]), r("cfest") && e.setPaintProperty("fx:story-cring", "circle-stroke-opacity", t === null ? 0 : [
			"case",
			[
				">",
				i,
				["get", "on"]
			],
			[
				"*",
				.9,
				[
					"-",
					1,
					s
				]
			],
			0
		]), r("cfestlab") && e.setPaintProperty("fx:story-cfestlab", "text-opacity", n), r("cworld") && e.getLayer("fx:story-cworld") && e.setPaintProperty("fx:story-cworld", "line-opacity", [
			"*",
			[
				"case",
				["get", "ro"],
				.7,
				.45
			],
			[
				"min",
				1,
				[
					"max",
					0,
					[
						"/",
						[
							"-",
							i,
							["get", "on"]
						],
						1
					]
				]
			]
		]);
		for (let t of ["fx:outline-glow", "fx:outline"]) e.getLayer(t) && e.getLayoutProperty(t, "visibility") !== "none" && e.setLayoutProperty(t, "visibility", "none");
		if (e.getLayer("fx:story-csparkdim")) {
			let n = e.getLayersOrder?.() ?? [];
			n.indexOf("fx:sky-image") > n.indexOf("fx:story-csparkdim") && e.moveLayer("fx:sky-image", "fx:story-csparkdim");
			let i = [
				"+",
				.5,
				[
					"*",
					.5,
					["sin", [
						"+",
						[
							"/",
							[
								"*",
								(t ?? 0) * c(),
								["get", "sp"]
							],
							[
								"+",
								.6,
								[
									"*",
									.25,
									["get", "r"]
								]
							]
						],
						["get", "ph"]
					]]
				]
			];
			r("cspark") && e.getLayer("fx:story-csparkdim") && e.setPaintProperty("fx:story-csparkdim", "circle-opacity", t === null ? 0 : [
				"*",
				.85,
				[
					"^",
					[
						"-",
						1,
						i
					],
					2
				]
			]);
		}
		r("ctraj") && e.getLayer("fx:story-ctraj") && e.setPaintProperty("fx:story-ctraj", "line-opacity", [
			"*",
			.75,
			[
				"min",
				1,
				[
					"max",
					0,
					[
						"/",
						[
							"-",
							i,
							["get", "on"]
						],
						1.2
					]
				]
			]
		]);
	}
	if (e && (e.getLayer("fx:windgl") || e.getLayer("fx:distorted-pixels"))) {
		let t = e.getLayersOrder?.() ?? [];
		for (let n of t) !n.startsWith("fx:") && e.getLayer(n)?.type === "symbol" && e.getLayoutProperty(n, "visibility") !== "none" && e.setLayoutProperty(n, "visibility", "none");
		for (let n of t) /^fx:(outline|outline-glow|mask-line|inner-glow-|landmarks|place-label|poi)/.test(n) && e.getLayoutProperty(n, "visibility") !== "none" && e.setLayoutProperty(n, "visibility", "none");
		let n = e.getLayersOrder?.() ?? [];
		e.getLayer("fx:distorted-pixels") && n[n.length - 1] !== "fx:distorted-pixels" && e.moveLayer("fx:distorted-pixels");
	}
	if (D(e, t), !e || !r("tclick", "treticle", "tpill") || !e.getLayer("fx:story-tclick")) return;
	let o = A(t ?? 1);
	e.setPaintProperty("fx:story-tclick", "circle-translate", [o.dx, o.dy]), e.setPaintProperty("fx:story-tclick", "circle-radius", o.r), e.setPaintProperty("fx:story-tclick-ring", "circle-radius", o.ring), e.setPaintProperty("fx:story-tclick-ring", "circle-stroke-opacity", o.ringAlpha), e.getLayer("fx:story-treticle") && (e.setLayoutProperty("fx:story-treticle", "icon-size", o.reticle), e.setPaintProperty("fx:story-treticle", "icon-opacity", o.reticleAlpha)), e.getLayer("fx:story-tpill") && e.setPaintProperty("fx:story-tpill", "icon-opacity", o.pill);
}
function L(e, t) {
	for (let n of [
		"fx:story-tnode",
		"fx:story-tlos",
		"fx:story-tlosletter"
	]) e?.getLayer(n) && (e.getLayoutProperty(n, "visibility") ?? "visible") !== (t ? "visible" : "none") && e.setLayoutProperty(n, "visibility", t ? "visible" : "none");
}
function R(e, t) {
	let n = 0;
	for (let r = 0; r < e.length; r++) {
		if (t < n + e[r].duration || r === e.length - 1) return t - n;
		n += e[r].duration;
	}
	return 0;
}
export { M as a, _ as c, i as d, a as f, L as i, h as l, r as m, I as n, w as o, n as p, F as r, y as s, R as t, s as u };
