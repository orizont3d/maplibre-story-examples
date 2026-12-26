import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
var t = /* @__PURE__ */ e({
	CARS: () => n,
	CARS_ONLY_ZOOM: () => 16,
	CAR_COLOURS: () => a,
	TAXI_YELLOW: () => r,
	carAt: () => s,
	carColour: () => o,
	carsBefore: () => l,
	isTaxi: () => i,
	trafficBandsShown: () => c
}), n = {
	enabled: !1,
	speed: 9,
	max: 2500,
	share: 1,
	realistic: !1,
	engine: !1,
	exhaust: !1,
	taxiShare: 0,
	uTurn: !0,
	withScenario: !1,
	lights: !1
}, r = "#f2c21a", i = (e, t) => !!t && t > 0 && e < Math.min(1, t), a = [
	"#dcdedf",
	"#8c9196",
	"#1f2124",
	"#2f3f5e",
	"#6e2321",
	"#e2b52e"
], o = (e) => a[Math.min(a.length - 1, Math.floor(e * a.length))];
function s(e, t, n, r, i, a, o, s) {
	if (n <= 0 || t <= 0 || s >= o) return null;
	let c = (e * t + r * i * a) % n;
	return c < 0 ? c + n : c;
}
var c = (e, t) => !e || t < 16;
function l(e, t) {
	let n = -1;
	if (e.forEach((e, t) => {
		e.type === "symbol" && e["source-layer"] === "transportation_name" && (n = t);
	}), n < 0 || (t ? e.findIndex((e) => e.id === t) : -1) > n) return t;
	for (let t = n + 1; t < e.length; t++) if (e[t].type === "symbol" && !String(e[t].id).startsWith("three:")) return e[t].id;
}
export { l as a, c, o as i, r as n, t as o, s as r, i as s, n as t };
