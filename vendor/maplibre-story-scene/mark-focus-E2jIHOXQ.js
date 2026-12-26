function e(e, t, n) {
	let r = e.getLayer("fx:story-callout");
	r && (e.getLayer("fx:story-mark") || e.addLayer({
		id: "fx:story-mark",
		type: "circle",
		source: r.source,
		filter: [
			"==",
			["get", "n"],
			-1
		],
		paint: {
			"circle-radius": 11,
			"circle-color": "rgba(0,0,0,0)",
			"circle-stroke-width": 2.5,
			"circle-stroke-color": n
		}
	}, "fx:story-callout-pin"), e.setPaintProperty("fx:story-mark", "circle-stroke-color", n), e.setFilter("fx:story-mark", [
		"==",
		["get", "n"],
		t ?? -1
	]));
}
export { e as showMark };
