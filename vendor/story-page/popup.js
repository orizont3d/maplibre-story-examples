// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: Copyright (c) 2026 Alexa Cristina (MapTheClouds)
// A click on the map: the name of what is under it, from the module layers that are on, in a small popup.
const NAME = ["name", "name:ro", "name:en", "title", "label", "ref"];
export function featurePopup(map, place, modules, lang) {
  const ids = modules.flatMap((m) => (place.layers[m] ?? []).map((l) => l.id)).filter((id) => map.getLayer(id));
  const on = () => ids.filter((id) => map.getLayoutProperty(id, "visibility") !== "none");
  const pop = new maplibregl.Popup({ closeButton: true, maxWidth: "260px", className: "ex-pop" });
  const hit = (e) => { const layers = on(); return layers.length ? map.queryRenderedFeatures(e.point, { layers }).find((f) => NAME.some((k) => f.properties?.[k])) : null; };
  map.on("mousemove", (e) => { map.getCanvas().style.cursor = hit(e) ? "pointer" : ""; });
  map.on("click", (e) => {
    const f = hit(e); if (!f) return;
    const name = NAME.map((k) => f.properties[k]).find(Boolean);
    const el = document.createElement("p"); el.textContent = String(name);
    pop.setLngLat(e.lngLat).setDOMContent(el).addTo(map);
  });
}
