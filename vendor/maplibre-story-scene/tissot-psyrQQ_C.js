import { r as e } from "./fx-BVC9kUCe.js";
var t = Math.PI / 180, n = (e, t) => {
	let n = t ? 1 / t : 0;
	return {
		a: e,
		e2: n * (2 - n)
	};
}, r = n(6378137, 298.257222101), i = n(6378245, 298.3), a = n(6378137, 0), o = {
	id: "web-mercator",
	epsg: 3857,
	on: a,
	forward: (e, n) => [a.a * e * t, a.a * Math.log(Math.tan(Math.PI / 4 + n * t / 2))]
};
function s(e, n, r, i, a, o, s) {
	let c = Math.sqrt(r.e2), l = (e) => {
		let t = Math.sin(e);
		return (1 - r.e2) * (t / (1 - r.e2 * t * t) - Math.log((1 - c * t) / (1 + c * t)) / (2 * c));
	}, u = l(Math.PI / 2), d = r.a * Math.sqrt(u / 2), f = i * t, p = Math.asin(l(f) / u), m = r.a * Math.cos(f) / Math.sqrt(1 - r.e2 * Math.sin(f) ** 2) / (d * Math.cos(p));
	return {
		id: e,
		epsg: n,
		on: r,
		forward: (e, n) => {
			let r = Math.asin(Math.max(-1, Math.min(1, l(n * t) / u))), i = (e - a) * t, c = d * Math.sqrt(2 / (1 + Math.sin(p) * Math.sin(r) + Math.cos(p) * Math.cos(r) * Math.cos(i)));
			return [o + c * m * Math.cos(r) * Math.sin(i), s + c / m * (Math.cos(p) * Math.sin(r) - Math.sin(p) * Math.cos(r) * Math.cos(i))];
		}
	};
}
var c = s("laea-europe", 3035, r, 52, 10, 4321e3, 321e4);
function l(e, n, r, i, a, o, s, c) {
	let l = Math.sqrt(r.e2), u = i * t, d = Math.sin(u), f = Math.sqrt(r.a * (1 - r.e2) / (1 - r.e2 * d * d) ** 1.5 * (r.a / Math.sqrt(1 - r.e2 * d * d))), p = Math.sqrt(1 + r.e2 * Math.cos(u) ** 4 / (1 - r.e2)), m = (e) => {
		let t = Math.sin(e);
		return ((1 + t) / (1 - t) * ((1 - l * t) / (1 + l * t)) ** l) ** p;
	}, h = m(u), g = (h - 1) / (h + 1), _ = (p + d) * (1 - g) / ((p - d) * (1 + g)), v = Math.asin((_ * h - 1) / (_ * h + 1));
	return {
		id: e,
		epsg: n,
		on: r,
		forward: (e, n) => {
			let r = _ * m(n * t), i = Math.asin((r - 1) / (r + 1)), l = p * (e - a) * t, u = 1 + Math.sin(i) * Math.sin(v) + Math.cos(i) * Math.cos(v) * Math.cos(l);
			return [s + 2 * f * o * Math.cos(i) * Math.sin(l) / u, c + 2 * f * o * (Math.sin(i) * Math.cos(v) - Math.cos(i) * Math.sin(v) * Math.cos(l)) / u];
		}
	};
}
l("stereo70", 3844, i, 46, 25, .99975, 5e5, 5e5);
function u(e, n) {
	let r = 1 - e.e2 * Math.sin(n * t) ** 2;
	return {
		m: e.a * (1 - e.e2) / r ** 1.5,
		n: e.a / Math.sqrt(r)
	};
}
var d = (e) => {
	let t = ((e + 90) % 180 + 180) % 180 - 90;
	return t === -90 ? 90 : t;
};
function f(e, n, r) {
	let i = 1e-5 / t, [a, o] = e.forward(n + i, r), [s, c] = e.forward(n - i, r), [l, f] = e.forward(n, r + i), [p, m] = e.forward(n, r - i), { m: h, n: g } = u(e.on, r), _ = 2e-5, v = (a - s) / (_ * g * Math.cos(r * t)), y = (o - c) / (_ * g * Math.cos(r * t)), b = (l - p) / (_ * h), x = (f - m) / (_ * h), S = Math.hypot(b, x), C = Math.hypot(v, y), w = Math.abs(v * x - y * b), T = Math.sqrt(S * S + C * C + 2 * w), E = Math.sqrt(Math.max(0, S * S + C * C - 2 * w)), D = (T + E) / 2, O = (T - E) / 2, k = v * b + y * x, A = E / T < 1e-7, j = A ? Math.PI / 2 : Math.atan2(2 * k, C * C - S * S) / 2, M = v * Math.cos(j) + b * Math.sin(j), N = y * Math.cos(j) + x * Math.sin(j);
	return {
		h: S,
		k: C,
		a: D,
		b: O,
		areaFactor: w,
		maxAngularDeg: 2 * Math.asin(Math.min(1, E / T)) / t,
		groundAzimuthDeg: d(90 - j / t),
		planeAngleDeg: A ? 0 : d(Math.atan2(N, M) / t)
	};
}
function p(e, n, r, i, a, o, s = 64) {
	let { m: c, n: l } = u(e, r), d = o * t, f = [];
	for (let e = 0; e < s; e++) {
		let o = e / s * 2 * Math.PI, u = i * Math.cos(o), p = a * Math.sin(o), m = u * Math.sin(d) + p * Math.cos(d), h = u * Math.cos(d) - p * Math.sin(d);
		f.push([n + m / (l * Math.cos(r * t)) / t, r + h / c / t]);
	}
	return f.push(f[0]), f;
}
function m(e, t) {
	return {
		web: f(o, e[0], e[1]).areaFactor,
		equal: f(c, e[0], e[1]).areaFactor,
		compare: t == null ? null : f(o, e[0], t).areaFactor
	};
}
var h = (e, t) => new Intl.NumberFormat(t === "ro" ? "ro-RO" : "en-US", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
}).format(e), g = { equal: {
	en: "equal-area",
	ro: "echivalentă"
} };
function _(e, t, n) {
	let r = m(e, t?.lat);
	return {
		web: `Web Mercator ×${h(r.web, n)}`,
		equal: `${g.equal[n]}\n×${h(r.equal, n)}`,
		compare: t && r.compare != null ? `${t.name} (${h(Math.abs(t.lat), n)}° ${t.lat < 0 ? "S" : "N"}) ×${h(r.compare, n)}` : null
	};
}
function v(e) {
	let [t, n] = e.center, { m: i, n: a } = u(r, n), s = 180 / Math.PI, l = e.radiusKm * 1e3, d = e.spacingKm * 1e3 / i * s, m = e.spacingKm * 1e3 / (a * Math.cos(n / s)) * s, h = [];
	for (let i = -e.reach; i <= e.reach; i++) for (let a = -e.reach; a <= e.reach; a++) {
		let e = t + a * m, s = n + i * d, u = a === 0 && i === 0, g = f(o, e, s), _ = f(c, e, s), v = Math.sqrt(g.areaFactor);
		h.push({
			type: "Feature",
			properties: {
				ring: "web",
				here: u,
				s: g.areaFactor
			},
			geometry: {
				type: "LineString",
				coordinates: p(r, e, s, l * g.a / v, l * g.b / v, g.groundAzimuthDeg)
			}
		}), h.push({
			type: "Feature",
			properties: {
				ring: "equal",
				here: u,
				s: _.areaFactor
			},
			geometry: {
				type: "Polygon",
				coordinates: [p(r, e, s, l * _.a / v, l * _.b / v, _.groundAzimuthDeg)]
			}
		});
	}
	let g = _(e.center, e.compare, e.lang), v = l / i * s;
	return h.push({
		type: "Feature",
		properties: {
			label: "web",
			t: g.web
		},
		geometry: {
			type: "Point",
			coordinates: [t, n + v]
		}
	}), h.push({
		type: "Feature",
		properties: {
			label: "equal",
			t: g.equal
		},
		geometry: {
			type: "Point",
			coordinates: [t, n]
		}
	}), g.compare && h.push({
		type: "Feature",
		properties: {
			label: "compare",
			t: g.compare
		},
		geometry: {
			type: "Point",
			coordinates: [t, n - v]
		}
	}), {
		type: "FeatureCollection",
		features: h
	};
}
var y = (e, t) => Math.max(16, Math.ceil(16 * Math.min(e, t) / 1080)), b = "fx:tissot", x = "fx:tissot-fill", S = "fx:tissot-rings", C = "fx:tissot-labels";
function w(t, n, r) {
	let i = e(r).tissot;
	if (!i.enabled) {
		for (let e of [
			C,
			S,
			x
		]) t.getLayer(e) && t.removeLayer(e);
		t.getSource(b) && t.removeSource(b);
		return;
	}
	let a = typeof document < "u" && document.documentElement.lang === "ro" ? "ro" : "en", o = v({
		center: n.center,
		radiusKm: i.radiusKm,
		spacingKm: i.spacingKm,
		reach: Math.round(i.reach),
		lang: a,
		compare: i.compareName ? {
			name: i.compareName,
			lat: i.compareLat
		} : null
	}), s = t.getSource(b);
	s ? s.setData(o) : t.addSource(b, {
		type: "geojson",
		data: o
	});
	let c = t.getCanvas(), l = y(c.clientWidth || c.width, c.clientHeight || c.height), u = r.palette.ink, d = [
		"case",
		["get", "here"],
		1,
		.55
	];
	t.getLayer(x) || t.addLayer({
		id: x,
		type: "fill",
		source: b,
		filter: [
			"==",
			["get", "ring"],
			"equal"
		],
		paint: { "fill-color": u }
	}), t.getLayer(S) || t.addLayer({
		id: S,
		type: "line",
		source: b,
		filter: ["has", "ring"],
		paint: {
			"line-color": u,
			"line-width": [
				"case",
				["get", "here"],
				1.6,
				1
			]
		}
	}), t.getLayer(C) || t.addLayer({
		id: C,
		type: "symbol",
		source: b,
		filter: ["has", "label"],
		layout: {
			"text-field": ["get", "t"],
			"text-font": r.fonts?.labels ?? ["Noto Sans Regular"],
			"text-size": l,
			"text-line-height": 1.15,
			"text-anchor": [
				"match",
				["get", "label"],
				"web",
				"bottom",
				"compare",
				"top",
				"center"
			],
			"text-offset": [
				"match",
				["get", "label"],
				"web",
				["literal", [0, -.5]],
				"compare",
				["literal", [0, .5]],
				["literal", [0, 0]]
			],
			"text-allow-overlap": !0,
			"text-ignore-placement": !0,
			"text-pitch-alignment": "viewport"
		},
		paint: {
			"text-color": u,
			"text-halo-color": r.palette.bg,
			"text-halo-width": 1.6
		}
	}), t.setPaintProperty(x, "fill-color", u), t.setPaintProperty(x, "fill-opacity", [
		"*",
		.14 * i.opacity,
		d
	]), t.setPaintProperty(S, "line-color", u), t.setPaintProperty(S, "line-opacity", [
		"*",
		i.opacity,
		d
	]), t.setLayoutProperty(C, "text-size", l), t.setPaintProperty(C, "text-color", u), t.setPaintProperty(C, "text-halo-color", r.palette.bg);
}
export { w as setTissot };
