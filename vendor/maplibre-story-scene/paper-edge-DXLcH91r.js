var e = {
	enabled: !1,
	shape: "circle",
	cx: .5,
	cy: .5,
	radius: .8,
	seed: "pen-and-paper",
	color: "",
	opacity: 1
}, t = (e) => !!e && typeof e == "object" && !Array.isArray(e), n = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : t;
function r(r) {
	let i = t(r) && t(r.paperEdge) ? r.paperEdge : {}, a = e;
	return {
		enabled: i.enabled === !0,
		shape: i.shape === "sheet" ? "sheet" : "circle",
		cx: n(i.cx, a.cx),
		cy: n(i.cy, a.cy),
		radius: Math.max(.05, n(i.radius, a.radius)),
		seed: typeof i.seed == "string" && i.seed ? i.seed : a.seed,
		color: typeof i.color == "string" && /^#[0-9a-fA-F]{6}$/.test(i.color) ? i.color : "",
		opacity: Math.min(1, Math.max(0, n(i.opacity, a.opacity)))
	};
}
var i = (e) => Math.max(64, Math.round(384 * e / 1600)), a = "\nuint peU(int v) { return v >= 0 ? uint(v) : (0u - uint(-v)); }\nfloat peLattice(uint seed, int ix, int iy) {\n  uint h = seed ^ (peU(ix) * 374761393u) ^ (peU(iy) * 668265263u);\n  h = (h ^ (h >> 13)) * 1274126177u;\n  h ^= h >> 16;\n  return float(h) / 4294967296.0;\n}\nfloat peNoise(uint seed, vec2 p) {\n  vec2 i = floor(p), f = p - i;\n  f = f * f * (3.0 - 2.0 * f);\n  int x0 = int(i.x), y0 = int(i.y);\n  float a = peLattice(seed, x0, y0), b = peLattice(seed, x0 + 1, y0), c = peLattice(seed, x0, y0 + 1), d = peLattice(seed, x0 + 1, y0 + 1);\n  return a + (b - a) * f.x + (c - a) * f.y + (a - b - c + d) * f.x * f.y;\n}\nfloat peFbm(uint seed, vec2 p, int octaves) {\n  float sum = 0.0, amp = 0.5, norm = 0.0, f = 1.0;\n  for (int o = 0; o < 3; o++) {\n    if (o >= octaves) break;\n    sum += amp * peNoise(seed + uint(o) * 1013u, p * f); norm += amp; amp *= 0.5; f *= 2.0;\n  }\n  return sum / norm;\n}\nfloat peDistance(vec2 p) {\n  float half_ = min(uFrame.x, uFrame.y) * 0.5, r = uRadius * half_;\n  vec2 q = p - (uCentre - 0.5) * uFrame;\n  if (uSheet < 0.5) return length(q) - r;\n  vec2 hs = r * uFrame / min(uFrame.x, uFrame.y);\n  float k = r * 0.08;\n  vec2 e = abs(q) - (hs - k);\n  return length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) - k;\n}\nfloat peEdge(vec2 p) {\n  float vw = uFrame.x, d = peDistance(p);\n  float n1 = peFbm(uSeed + 5u, p / (vw * 0.12), 3) - 0.5;\n  float n2 = peFbm(uSeed + 9u, p / (vw * 0.03), 2) - 0.5;\n  float fade = 1.0 - smoothstep(vw * 0.015, vw * 0.15, d + n1 * vw * 0.16 + n2 * vw * 0.035);\n  float hf = peFbm(uSeed + 41u, p / (vw * 0.012), 3) - 0.5;\n  return smoothstep(0.4, 0.6, fade + hf * 0.42);\n}";
export { r as n, i as r, a as t };
