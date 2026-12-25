var e = "\nfloat pulseIntegral(float t, float a, float b) { return floor(t) * (b - a) + clamp(fract(t), a, b) - a; }\nfloat filteredPulse(float t, float a, float b, float w) {\n  w = max(w, 1e-4);\n  return clamp((pulseIntegral(t + 0.5 * w, a, b) - pulseIntegral(t - 0.5 * w, a, b)) / w, 0.0, 1.0);\n}\n", t = `
${e}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// 1 on a joint line every period (width w, metres) along c, antialiased; faded to its mean as the period nears a pixel.
float joints(float c, float period, float w) {
  float px = fwidth(c);
  float d = abs(fract(c / period + 0.5) - 0.5) * period;
  float line = 1.0 - smoothstep(w * 0.5 - px, w * 0.5 + px, d);
  float fade = clamp(period / (px * 4.0) - 0.5, 0.0, 1.0);
  return mix(w / period, line, fade);
}
// How much of a cell's own tone shows: none once the cells are finer than a few pixels.
float cells(float size, vec2 uv) { return clamp(size / (max(fwidth(uv.x), fwidth(uv.y)) * 4.0) - 0.5, 0.0, 1.0); }
`;
export { e as n, t };
