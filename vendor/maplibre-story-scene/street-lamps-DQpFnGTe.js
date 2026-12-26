var e = {
	enabled: !1,
	scale: 1,
	glow: 1,
	source: "osm",
	spacing: 32
}, t = {
	arm: {
		pole: 9,
		head: 8.6,
		arm: 1.8
	},
	ornamental: {
		pole: 4.2,
		head: 4.4,
		arm: 0
	},
	park: {
		pole: 3.2,
		head: 3.3,
		arm: 0
	},
	wall: {
		pole: 0,
		head: 4.5,
		arm: .6
	}
};
function n(e, t) {
	return e === "led" || e === "cold" ? "#eef2ff" : e === "warm" ? "#ffd9a0" : e === "sodium" ? "#e8a040" : t;
}
export { e as n, n as r, t };
