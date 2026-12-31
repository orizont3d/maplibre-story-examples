// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: Copyright (c) 2026 Alexa Cristina (MapTheClouds)
// Where things sit on a story, per shape of the window: the one place of the numbers, the Video's own (its margins, the
// line its text is centered on, the band kept for the map), read by the page's cards as they scroll over the map. The
// page is close to the clip, not a copy of it: a phone's page keeps no room for the buttons a video app lays over its
// foot, so its line is lower than the 9:16 clip's.

/** Per shape: `safe`, the frame's margins (shares of its sides); `line`, how far down the text's middle sits; `band`,
 *  the part of the height kept for the map (from, to); `foot`, the px kept free under a resting card. */
export const ZONES = {
  "16x9": { safe: { top: 0.05, right: 0.04, bottom: 0.07, left: 0.04 }, line: 0.88, band: [0.2, 0.75], foot: 84 },
  "4x5": { safe: { top: 0.06, right: 0.06, bottom: 0.14, left: 0.06 }, line: 0.86, band: [0.2, 0.75], foot: 84 },
  "9x16": { safe: { top: 0.08, right: 0.14, bottom: 0.25, left: 0.06 }, line: 0.78, band: [0.2, 0.75], foot: 84 },
  phone: { safe: { top: 0.02, right: 0.03, bottom: 0.02, left: 0.03 }, line: 0.84, band: [0.12, 0.7], foot: 64 },
};

/** The shape of a window w x h: `phone` under 600 px wide, else the clip's shape nearest to it. */
export function shapeOf(w, h) {
  if (w < 600) return "phone";
  const r = w / Math.max(1, h);
  return r >= 1 ? "16x9" : r > 2 / 3 ? "4x5" : "9x16";
}

/** Where a card h px high rests in a window H px high: its top. Its middle on the zone's line; a tall one lifted to keep
 *  the zone's foot free, never higher than `top` (px, under the page's bar). */
export function restIn(zone, h, H, top = 0) {
  return Math.max(top, Math.min(H * zone.line - h / 2, H - h - Math.max(zone.foot, Math.round(H * 0.06))));
}

const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
/** The contrast of two colors ([r, g, b], 0..255), as WCAG counts it. */
export function contrast(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

/** How opaque a card of color `panel` must be so every ink on it keeps `ratio` over ANY map (tried over black and over
 *  white, the two ends): the most see-through one from `min` up, `max` when none does. */
export function cardAlpha(panel, inks, { ratio = 4.5, min = 0.72, max = 0.96 } = {}) {
  const over = (a, back) => panel.map((v) => v * a + back * (1 - a));
  for (let a = min; a < max; a += 0.02) if (inks.every((k) => contrast(k, over(a, 0)) >= ratio && contrast(k, over(a, 255)) >= ratio)) return Math.round(a * 100) / 100;
  return max;
}
