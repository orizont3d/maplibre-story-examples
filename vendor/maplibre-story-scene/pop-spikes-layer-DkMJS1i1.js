import { l as e, n as t, r as n } from "./pop-spikes-D7iFMXsH.js";
var r = null, i = (e) => r ??= fetch(`${e}globe/pop-spikes.bin`).then((e) => e.ok ? e.arrayBuffer() : null).then((e) => e ? t(e) : null).catch(() => null), a = "home/pop-spikes", o = "fx:home-spikes";
async function s(t, r, s, c) {
	if (!s.enabled) {
		t.getLayer(o) && t.removeLayer(o);
		return;
	}
	let l = await i("/");
	if (!l || !t.getStyle()) return;
	let u = n(l, 5 * s.radius, s), d = t.getSource(a);
	d?.setData ? d.setData(u) : t.addSource(a, {
		type: "geojson",
		data: u,
		attribution: "Population: GHS-POP R2023A (JRC, CC BY 4.0)"
	});
	let f = e(s.ramp, r.palette.ramp), p = [
		"interpolate",
		["linear"],
		["log10", ["get", "people"]],
		...[
			2e3,
			2e4,
			2e5,
			2e6
		].flatMap((e, t) => [Math.log10(e), f[Math.min(t, f.length - 1)]])
	];
	t.getLayer(o) ? (t.setPaintProperty(o, "fill-extrusion-color", p), t.setPaintProperty(o, "fill-extrusion-opacity", s.opacity), t.setPaintProperty(o, "fill-extrusion-vertical-gradient", s.tipFade)) : t.addLayer({
		id: o,
		type: "fill-extrusion",
		source: a,
		paint: {
			"fill-extrusion-height": ["get", "h"],
			"fill-extrusion-color": p,
			"fill-extrusion-opacity": s.opacity,
			"fill-extrusion-vertical-gradient": s.tipFade
		}
	}, c);
}
export { s as setSpikes };
