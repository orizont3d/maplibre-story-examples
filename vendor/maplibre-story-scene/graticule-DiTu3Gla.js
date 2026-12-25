import { r as e } from "./fx-BVC9kUCe.js";
var t = [
	{
		minutes: 900,
		fade: null
	},
	{
		minutes: 300,
		fade: [3.4, 4.4]
	},
	{
		minutes: 60,
		fade: [5.8, 6.8]
	},
	{
		minutes: 10,
		fade: [8.8, 9.8]
	},
	{
		minutes: 5,
		fade: [10.8, 11.8]
	}
], n = (e) => t.findIndex((t) => Math.abs(e % t.minutes) < 1e-6);
function r(e, t = 85) {
	let r = [], i = (e, t) => r.push({
		type: "Feature",
		properties: { level: e },
		geometry: {
			type: "LineString",
			coordinates: t
		}
	}), a = (e, t, n) => {
		let r = [];
		for (let i = e; i <= t + 1e-9; i += n) r.push(+i.toFixed(6));
		return r;
	};
	for (let e = -10800; e < 10800; e += 60) {
		let r = n(Math.abs(e));
		r < 0 || r > 2 || i(r, a(-t, t, 1).map((t) => [e / 60, t]));
	}
	for (let e = -t * 60; e <= t * 60; e += 60) {
		let t = n(Math.abs(e));
		t < 0 || t > 2 || i(t, a(-180, 180, 1).map((t) => [t, e / 60]));
	}
	let [o, s, c, l] = e, u = (e, t) => {
		let n = [];
		for (let r = Math.ceil(e * 12) * 5; r <= t * 60 + 1e-9; r += 5) n.push(r);
		return n;
	};
	for (let e of u(o, c)) {
		let t = n(Math.abs(e));
		t >= 3 && i(t, a(s, l, .05).map((t) => [e / 60, t]));
	}
	for (let e of u(s, l)) {
		let t = n(Math.abs(e));
		t >= 3 && i(t, a(o, c, .05).map((t) => [t, e / 60]));
	}
	return {
		type: "FeatureCollection",
		features: r
	};
}
function i(e, t = 5, n = .0035) {
	let [r, i, a, o] = e, s = [];
	for (let e = Math.ceil(i * 60 / t) * t; e <= o * 60 + 1e-9; e += t) {
		let i = e / 60, o = n / Math.cos(i * Math.PI / 180);
		for (let e = Math.ceil(r * 60 / t) * t; e <= a * 60 + 1e-9; e += t) {
			let t = e / 60;
			s.push({
				type: "Feature",
				properties: { level: 4 },
				geometry: {
					type: "LineString",
					coordinates: [[t - o, i], [t + o, i]]
				}
			}), s.push({
				type: "Feature",
				properties: { level: 4 },
				geometry: {
					type: "LineString",
					coordinates: [[t, i - n], [t, i + n]]
				}
			});
		}
	}
	return {
		type: "FeatureCollection",
		features: s
	};
}
var a = "fx:graticule", o = "fx:graticule-lines", s = "fx:graticule-crosses", c = "fx:graticule-cross-lines";
function l(n, l, u, d) {
	let f = e(u).mapGraticule;
	if (!f.enabled) {
		for (let e of [o, c]) n.getLayer(e) && n.removeLayer(e);
		for (let e of [a, s]) n.getSource(e) && n.removeSource(e);
		return;
	}
	let [p, m] = l.center;
	n.getSource(a) || n.addSource(a, {
		type: "geojson",
		data: r([
			p - 6,
			m - 4,
			p + 6,
			m + 4
		])
	});
	let h = f.color || u.palette.ink;
	n.getSource(s) || n.addSource(s, {
		type: "geojson",
		data: i([
			p - 2,
			m - 1.5,
			p + 2,
			m + 1.5
		])
	}), n.getLayer(c) || n.addLayer({
		id: c,
		type: "line",
		source: s,
		minzoom: 9,
		layout: { "line-cap": "butt" },
		paint: {
			"line-color": h,
			"line-width": f.widths[0],
			"line-opacity": 0
		}
	}, d), n.setPaintProperty(c, "line-color", h), n.setPaintProperty(c, "line-opacity", f.crosses ? f.opacity : 0);
	let g = [
		"interpolate",
		["linear"],
		["zoom"]
	];
	for (let e of [
		0,
		3.4,
		4.4,
		5.8,
		6.8,
		8.8,
		9.8,
		10.8,
		11.8,
		22
	]) {
		let n = t.map((t) => t.fade === null ? 1 : Math.max(0, Math.min(1, (e - t.fade[0]) / (t.fade[1] - t.fade[0]))));
		g.push(e, [
			"*",
			f.opacity,
			[
				"match",
				["get", "level"],
				0,
				n[0],
				1,
				n[1],
				2,
				n[2],
				3,
				n[3],
				n[4]
			]
		]);
	}
	let _ = [
		"match",
		["get", "level"],
		0,
		f.widths[0],
		1,
		f.widths[1],
		2,
		f.widths[2],
		3,
		f.widths[3],
		f.widths[4]
	], v = f.crosses ? 0 : g;
	n.getLayer(o) ? (n.setPaintProperty(o, "line-color", h), n.setPaintProperty(o, "line-opacity", v), n.setPaintProperty(o, "line-width", _)) : n.addLayer({
		id: o,
		type: "line",
		source: a,
		layout: {
			"line-join": "round",
			"line-cap": "round"
		},
		paint: {
			"line-color": h,
			"line-opacity": v,
			"line-width": _
		}
	}, d);
}
export { l as setGraticule };
