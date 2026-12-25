import { n as e } from "./pixel-cloud-zAUZ9qtk.js";
import { D as t, On as n, nt as r, rr as i, tr as a } from "./three.module-DNVJTf8V.js";
var o = [
	"rgb",
	"height",
	"class",
	"source",
	"style"
], s = [
	"ground",
	"building",
	"facade",
	"vegetation",
	"facade_sfm",
	"landmark"
], c = {
	budget: 2e6,
	shape: "circle",
	size: "adaptive",
	sizeM: 1.5,
	fill: 1,
	minPx: 1.5,
	maxPx: 48,
	fillFar: 1,
	wallScale: 1,
	colorMode: "rgb",
	colorMix: 0,
	heightRange: [0, 60],
	ramp: [
		"#2c1f5c",
		"#2a6f97",
		"#3fa66b",
		"#e7c94a",
		"#f4f1e6"
	],
	classColors: {
		ground: "#8a7f6b",
		building: "#e07a3f",
		facade: "#c9b48e",
		vegetation: "#4f9d4a",
		facade_sfm: "#f2f2f2",
		landmark: "#e05fa0"
	},
	sourceColors: [
		"#6b6f76",
		"#f0e442",
		"#009e73",
		"#56b4e9",
		"#cc79a7",
		"#d55e00",
		"#7fbf5f",
		"#ffffff",
		"#e05fa0"
	],
	styleColors: [],
	classes: {
		ground: !0,
		building: !0,
		facade: !0,
		vegetation: !0,
		facade_sfm: !0,
		landmark: !0
	},
	edl: {
		enabled: !0,
		strength: 1,
		radius: 1.4
	},
	rgb: {
		gamma: 1,
		brightness: 0,
		contrast: 1,
		saturation: 1
	},
	raise: 0,
	overMap: !1,
	opacity: 1
};
function l(e) {
	let t = e ?? {};
	return {
		...c,
		...t,
		classes: {
			...c.classes,
			...t.classes ?? {}
		},
		classColors: {
			...c.classColors,
			...t.classColors ?? {}
		},
		edl: {
			...c.edl,
			...t.edl ?? {}
		},
		rgb: {
			...c.rgb,
			...t.rgb ?? {}
		}
	};
}
function u(e, t) {
	let n = [...e].sort((e, t) => e.depth - t.depth || e.distance - t.distance), r = /* @__PURE__ */ new Set(), i = 0;
	for (let e of n) {
		if (i + e.points > t && r.size) break;
		r.add(e.key), i += e.points;
	}
	return {
		keep: r,
		points: i
	};
}
function d(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	for (let i of e) {
		let e = t(i);
		for (let t = i; t; t = n(t)) {
			let n = r.get(t);
			if (n !== void 0 && n >= e) break;
			r.set(t, e);
		}
	}
	return r;
}
var f = (e, t, n) => Math.max(n, e / 2 ** t), p = `
uniform float uLift; uniform float uStagger; uniform float uFlat; uniform float uCell; uniform float uRaise;
uniform float uK; uniform float uSizeM; uniform float uFill; uniform float uFillFar; uniform float uWallScale; uniform float uMinPx; uniform float uMaxPx; uniform float uFixed;
uniform int uMode; uniform float uMix;
uniform vec3 uSrc[10]; uniform vec3 uCls[6]; uniform vec3 uRamp[5]; uniform vec2 uRange;
uniform float uOn[6]; uniform vec4 uRgb; uniform vec3 uStyle[60];
in float aSrc; in float aCls; in float aAgl;
out vec3 vColor;
${e}
int clsIndex(float c) { return c > 65.5 ? 5 : c > 64.5 ? 4 : c > 63.5 ? 2 : c > 5.5 ? 1 : c > 4.5 ? 3 : 0; }
// Potree's RGB gamma, brightness and contrast, then a saturation around the luma
vec3 grade(vec3 c) {
  c = pow(max(c, vec3(0.0)), vec3(1.0 / max(uRgb.x, 0.05)));
  c = (c - 0.5) * uRgb.z + 0.5 + uRgb.y;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return clamp(mix(vec3(l), c, uRgb.w), 0.0, 1.0);
}
vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * 4.0; int i = int(min(floor(x), 3.0));
  return mix(uRamp[i], uRamp[i + 1], x - float(i));
}
void main() {
  int ci = clsIndex(aCls);
  if (uOn[ci] < 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  vec4 w = modelMatrix * vec4(position, 1.0);
  // The points that are not the photo's own pixels (generated walls, SfM, landmarks, the crowns' under-shell: source
  // 9) are not drawn on the flat sheet; they come in with the rise, each at its own moment between a lift of 0.15 and
  // 0.6 (a hash of where it stands), so the flat photo shows only its pixels
  bool nonPhoto = ci == 2 || ci == 4 || ci == 5 || aSrc > 8.5;
  if (nonPhoto && uLift < 0.15 + 0.45 * pointSeed(position.xy * 7.0 + vec2(aSrc, aCls), 1.0)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  float st = clamp(uStagger, 0.0, 0.95);
  float k = smoothstep(0.0, 1.0, (uLift - pointSeed(w.xy, uCell) * st) / (1.0 - st));
  // from the ground under the point (its height above the ground model, when the set carries it) or a flat sheet
  float base0 = aAgl >= 0.0 ? w.z - aAgl * 0.5 : uFlat;
  w.z = mix(base0, w.z, k) + uRaise;
  gl_Position = projectionMatrix * viewMatrix * w;
  // the share of the spacing drawn: uFill close up, uFillFar where a point is only a few pixels
  float full = uSizeM * uK / max(gl_Position.w, 1e-6);
  float fillNow = mix(uFillFar, uFill, smoothstep(uMinPx * 3.0, uMinPx * 9.0, full));
  float px = uFixed > 0.5 ? uMinPx : full * fillNow;
  // the walls' points a little larger, the rest as they are
  if (ci == 2 || ci == 4) px *= uWallScale;
  gl_PointSize = clamp(px, uMinPx, uMaxPx);
  vec3 rgb = grade(color);
  vec3 c = rgb;
  if (uMode == 1) c = ramp((w.z - uFlat - uRange.x) / max(uRange.y - uRange.x, 1e-3));
  else if (uMode == 2) c = uCls[ci];
  else if (uMode == 3) c = uSrc[int(clamp(aSrc, 0.0, 9.0) + 0.5)];
  else if (uMode == 4) c = uStyle[int(clamp(aSrc, 0.0, 9.0) + 0.5) * 6 + ci];
  vColor = mix(rgb, c, uMix);
}`, m = "\nuniform float uOpacity; uniform float uRound;\nin vec3 vColor;\nlayout(location = 0) out highp vec4 outColor;\nvoid main() {\n  if (uRound > 0.5 && length(gl_PointCoord - 0.5) > 0.5) discard;\n  outColor = vec4(vColor, uOpacity);\n}";
function h() {
	return new n({
		glslVersion: r,
		vertexShader: p,
		fragmentShader: m,
		vertexColors: !0,
		transparent: !0,
		depthTest: !0,
		depthWrite: !0,
		uniforms: {
			uLift: { value: 1 },
			uStagger: { value: 0 },
			uRaise: { value: 0 },
			uFlat: { value: 0 },
			uCell: { value: 1.5 },
			uK: { value: 1 },
			uSizeM: { value: 1.5 },
			uFill: { value: 1 },
			uFillFar: { value: 1 },
			uWallScale: { value: 1 },
			uMinPx: { value: 1.5 },
			uMaxPx: { value: 48 },
			uFixed: { value: 0 },
			uMode: { value: 0 },
			uMix: { value: 0 },
			uSrc: { value: Array.from({ length: 10 }, () => new t()) },
			uCls: { value: Array.from({ length: 6 }, () => new t()) },
			uRgb: { value: new i(1, 0, 1, 1) },
			uStyle: { value: Array.from({ length: 60 }, () => new t()) },
			uRamp: { value: Array.from({ length: 5 }, () => new t()) },
			uRange: { value: new a(0, 60) },
			uOn: { value: [
				1,
				1,
				1,
				1,
				1,
				1
			] },
			uOpacity: { value: 1 },
			uRound: { value: 1 }
		}
	});
}
function g(e, t, n) {
	let r = e.uniforms;
	r.uMinPx.value = t.minPx * n, r.uMaxPx.value = t.maxPx * n, r.uFill.value = t.fill, r.uFillFar.value = t.fillFar, r.uWallScale.value = t.wallScale, r.uFixed.value = +(t.size === "fixed"), r.uMode.value = Math.max(0, o.indexOf(t.colorMode)), r.uMix.value = t.colorMode === "rgb" ? 0 : t.colorMix, r.uSrc.value.forEach((e, n) => e.set(t.sourceColors[n] ?? "#888888")), r.uStyle.value.forEach((e, n) => e.set(t.styleColors[n] ?? "#ffffff")), r.uCls.value.forEach((e, n) => e.set(t.classColors[s[n]])), r.uRamp.value.forEach((e, n) => e.set(t.ramp[Math.min(n, t.ramp.length - 1)])), r.uRange.value.set(t.heightRange[0], t.heightRange[1]), r.uOn.value = s.map((e) => +!!t.classes[e]), r.uRaise.value = t.raise, r.uRgb.value.set(t.rgb.gamma, t.rgb.brightness, t.rgb.contrast, t.rgb.saturation), r.uOpacity.value = t.opacity, r.uRound.value = +(t.shape === "circle"), e.visible = t.opacity > .001;
}
export { h as a, l as i, g as n, u as o, d as r, f as t };
