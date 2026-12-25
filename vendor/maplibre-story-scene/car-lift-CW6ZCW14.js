var e = [23.541, 46.7586], t = {
	enabled: !1,
	at: e,
	pad: 6,
	depth: 10,
	from: [
		-150,
		-60,
		40
	],
	hover: 12,
	scale: 1.5,
	offset: 0
};
function n(e) {
	return {
		...t,
		...e?.carLift ?? {}
	};
}
var r = {
	approach: [0, .32],
	descend: [.32, .52],
	lift: [.58, .86],
	lid: [.84, 1]
}, i = (e) => Math.min(1, Math.max(0, e)), a = (e) => {
	let t = i(e);
	return t * t * (3 - 2 * t);
}, o = (e) => 1 - (1 - i(e)) ** 3, s = (e, [t, n]) => (e - t) / (n - t), c = .3, l = .61;
function u(e, t, n = !1) {
	let u = n ? 1 : i((e - t.offset) / Math.max(.5, t.seconds)), d = r, [f, p, m] = t.from, h = c - (c + t.depth) * a(s(u, d.lift)), g = h + l * t.scale, _ = o(s(u, d.approach)), v = t.approach === "level", y = v ? m : c + l * t.scale + t.hover, b = v ? m : m + (y - m) * _;
	u >= d.descend[0] && (b = y + (c + l * t.scale - y) * a(s(u, d.descend))), u >= d.lift[0] && (b = g);
	let x = a(s(u, d.lid));
	return {
		u,
		car: {
			x: f * (1 - _),
			y: p * (1 - _),
			z: b,
			yaw: Math.atan2(-p, -f),
			shown: x < .999
		},
		pad: h,
		lid: x,
		over: Math.max(0, b - l * t.scale - h)
	};
}
function d(e, t, r = !1) {
	let i = 0;
	for (let a = 0; a < e.steps.length; a++) {
		let o = e.steps[a];
		if (t < i + o.duration || a === e.steps.length - 1) {
			let e = n(o.fx);
			return e.enabled ? u(Math.max(0, t - i), {
				...e,
				seconds: e.seconds ?? o.duration
			}, r) : null;
		}
		i += o.duration;
	}
	return null;
}
var f = null;
function p(e) {
	f = e;
}
var m = () => f;
export { u as a, n as i, d as n, p as o, m as r, e as t };
