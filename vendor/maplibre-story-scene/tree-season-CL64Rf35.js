function e(e) {
	let t = Number(e.slice(5, 7)), n = Number(e.slice(8, 10)), r = t * 100 + n;
	return r >= 415 && r < 515 ? "spring" : r >= 515 && r < 1010 ? "summer" : r >= 1010 && r < 1125 ? "autumn" : r >= 401 && r < 415 ? "spring" : "bare";
}
var t = {
	spring: "#9bd36a",
	summer: "#3f8f4a",
	autumn: "#d08a2e",
	bare: "#8a7a68"
}, n = "#2f5d3a", r = [
	"pinus",
	"picea",
	"abies",
	"thuja",
	"juniperus",
	"taxus",
	"cedrus",
	"pseudotsuga",
	"tsuga",
	"chamaecyparis",
	"cupressus",
	"sequoia"
];
function i(i) {
	let a = ["downcase", [
		"coalesce",
		["get", "species"],
		""
	]];
	return [
		"case",
		["any", ...r.map((e) => [
			"==",
			[
				"index-of",
				e,
				a
			],
			0
		])],
		n,
		t[e(i)]
	];
}
export { e as n, i as r, r as t };
