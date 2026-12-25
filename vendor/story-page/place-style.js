// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: Copyright (c) 2026 Alexa Cristina (MapTheClouds)
// The map of a place for its stories: a quiet base (water, streets, the city's boundary, from the place's own files)
// and, hidden, every layer of the modules the story uses; the story's steps show and hide them.
const url = (u) => (/^https?:/.test(u) ? u : new URL(u, location.href).href);

/** A source of places/<place>/layers.json as a MapLibre source, or null for one that is not a map source. */
export function toSource(s) {
  switch (s.kind) {
    case "geojson": return { type: "geojson", data: url(s.url) };
    case "pmtiles": return { type: "vector", url: `pmtiles://${url(s.url)}` };
    case "pmtiles-raster": return { type: "raster", url: `pmtiles://${url(s.url)}`, tileSize: 256 };
    case "raster-dem": return { type: "raster-dem", tiles: [s.url], tileSize: 256, encoding: /terrarium/.test(s.url) ? "terrarium" : "mapbox", maxzoom: 15 };
    case "image": return { type: "image", url: url(s.url), coordinates: s.coordinates };
    case "raster-clip": return { type: "raster", tiles: [s.url], tileSize: s.tileSize ?? 256, minzoom: s.minzoom, maxzoom: s.maxzoom };
    default: return null;
  }
}

export function mapStyle(place, modules) {
  const b = place.basemap ?? {};
  const sources = {}, layers = [{ id: "bg", type: "background", paint: { "background-color": b.background ?? "#f3f2ef" } }];
  for (const [id, s] of Object.entries(b.sources ?? {})) { const src = toSource(s); if (src) sources[id] = src; }
  layers.push(...(b.layers ?? []));
  for (const m of modules) for (const l of place.layers[m] ?? []) {
    if (typeof l.source === "string" && !sources[l.source]) {
      const s = place.sources[l.source]; const src = s && toSource(s);
      if (!src) continue; // a layer on a source the place does not have (or that is not a map source) is left out
      sources[l.source] = src;
    }
    layers.push(l);
  }
  return { version: 8, sources, layers };
}
