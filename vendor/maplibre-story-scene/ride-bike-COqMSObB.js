import { s as e } from "./cirrus-pose-CYAIlWkK.js";
import { t } from "./drive-handle-CF9RWwfq.js";
import { o as n } from "./car-yield-DLhAdibh.js";
var r = !1, i = !1, a = e, o = null, s = () => i, c = () => a, l = () => o;
function u(e, s) {
	n(e && e.line && e.line.length > 1 ? {
		line: e.line,
		lng: e.lng,
		lat: e.lat,
		bearing: e.bearing,
		distance: e.distance ?? 0,
		elapsed: e.elapsed ?? 0
	} : null);
	let c = t.current;
	if (!c) return;
	if (!e) {
		r && (r = !1, c.push(null));
		return;
	}
	r = !0, i = !!e.moto, a = e.model ?? "classic", o = e.distance ?? null;
	let l = c.road?.(e.lng, e.lat) ?? c.ground(e.lng, e.lat), u = e.lean !== void 0 || e.trail ? {
		attitude: {
			roll: e.lean ?? 0,
			pitch: 0
		},
		trail: (e.trail ?? []).map((t) => ({
			x: t.x,
			y: t.y,
			alt: l + (t.z ?? 0),
			heading: e.bearing,
			speed: e.speed
		}))
	} : {};
	c.push({
		kind: "bike",
		origin: [e.lng, e.lat],
		state: {
			x: 0,
			y: 0,
			alt: l,
			heading: e.bearing,
			speed: e.speed
		},
		follow: !1,
		dt: s,
		...u
	});
}
export { c as i, l as n, s as r, u as t };
