import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { i as t } from "./maplibre-gl-DSJk2B9l.js";
import { Ht as n, On as r, Wt as i, zt as a } from "./three.module-DNVJTf8V.js";
var o = "\nvoid main() {\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}\n", s = "\nvoid main() {\n  float zed = gl_FragCoord.z;\n  float stretched = 1.0 - pow(clamp(1.0 - zed, 0.0, 1.0), 0.15);\n  float band = smoothstep(0.0, 0.08, abs(fract(stretched * 24.0) - 0.5) * 2.0 - 0.0);\n  vec3 grey = vec3(stretched);\n  gl_FragColor = vec4(mix(vec3(1.0, 0.8, 0.2), grey, band), 1.0);\n}\n", c = "\nvarying vec2 vUv;\nvoid main() {\n  vUv = uv;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}\n", l = "\nvarying vec2 vUv;\nvoid main() {\n  vec2 cell = floor(vUv * 8.0);\n  float checker = mod(cell.x + cell.y, 2.0);\n  gl_FragColor = vec4(vec3(vUv, 0.15) * mix(1.0, 0.6, checker), 1.0);\n}\n";
function u() {
	return new r({
		vertexShader: o,
		fragmentShader: s
	});
}
function d() {
	return new r({
		vertexShader: c,
		fragmentShader: l
	});
}
var f = /* @__PURE__ */ e({
	drawLayer: () => x,
	localFrame: () => h,
	setDebugView: () => v,
	setLayerCamera: () => m
}), p = new a();
function m(e, t, n) {
	let r = p.fromArray(t.defaultProjectionData.mainMatrix).multiply(n);
	return e.projectionMatrix.copy(r), e.projectionMatrixInverse.copy(r).invert(), r;
}
function h(e, n) {
	let r = t.fromLngLat(e, 0), i = r.meterInMercatorCoordinateUnits();
	return n?.makeTranslation(r.x, r.y, 0).multiply(new a().makeScale(i, -i, i)), (e, n) => {
		let a = t.fromLngLat([e, n], 0);
		return [(a.x - r.x) / i, -(a.y - r.y) / i];
	};
}
var g = "off", _ = /* @__PURE__ */ new Map();
function v(e) {
	g = e;
}
var y = [
	"#e6194b",
	"#3cb44b",
	"#ffe119",
	"#4363d8",
	"#f58231",
	"#911eb4",
	"#42d4f4",
	"#f032e6",
	"#bfef45",
	"#fabed4"
];
function b(e) {
	if (g === "off") return null;
	let t = g === "layers" ? `layers:${e.uuid}` : g, r = _.get(t);
	if (!r) {
		let a = 0;
		for (let t = 0; t < e.uuid.length; t++) a = a * 31 + e.uuid.charCodeAt(t) >>> 0;
		r = g === "wireframe" ? new n({
			color: "#7ff3ff",
			wireframe: !0,
			transparent: !0,
			opacity: .85
		}) : g === "normals" ? new i() : g === "depth" ? u() : g === "uv" ? d() : new n({ color: y[a % y.length] }), _.set(t, r);
	}
	return r;
}
function x(e, t, n, r, i) {
	m(n, r, i), e.resetState();
	let a = t.overrideMaterial;
	t.overrideMaterial = b(t) ?? a, e.render(t, n), t.overrideMaterial = a;
}
export { m as i, f as n, h as r, x as t };
