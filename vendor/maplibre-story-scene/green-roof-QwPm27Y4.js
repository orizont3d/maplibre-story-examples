var e = .05;
function t(t, n) {
	return t.roof === "flat" || (typeof t.fp_ha == "number" ? t.fp_ha : n === void 0 ? 0 : n / 1e4) >= e;
}
var n = [
	"any",
	[
		"==",
		["get", "roof"],
		"flat"
	],
	[
		">=",
		[
			"coalesce",
			["get", "fp_ha"],
			0
		],
		e
	]
];
export { t as n, n as t };
