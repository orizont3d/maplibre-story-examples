import { xr as e, xt as t } from "./fx-BVC9kUCe.js";
import { i as n } from "./maplibre-gl-DSJk2B9l.js";
import { n as r } from "./anim-clock-CYCznRoQ.js";
import { a as i, c as a } from "./quality-D_gPlJE4.js";
var o = {
	enabled: !1,
	opacity: .38,
	color: "#141a2a",
	minAltitude: 2,
	maxLength: 400,
	radius: 1500,
	metresPerPx: 1.5,
	unknownHeights: !1,
	minZoom: 13,
	softness: 0,
	heightField: !1,
	trees: !1,
	dapple: 0
};
function s(e) {
	let t = e?.fx?.sunShadows;
	return t && typeof t == "object" && !Array.isArray(t) ? {
		...o,
		...t
	} : { ...o };
}
function c(t, n, r) {
	if (!(n > r.minAltitude)) return null;
	let { dx: i, dy: a } = e(t, n, 1 / Math.tan(n * Math.PI / 180));
	return {
		dx: i,
		dy: a
	};
}
function l(e, t) {
	let n = Number(e?.h), r = e?.h_src;
	return (r === "m" || r === "l") && Number.isFinite(n) && n > 0 ? n : t.unknownHeights ? Number.isFinite(n) && n > 0 && r !== "suspect" ? n : 9 : null;
}
var u = (e) => {
	let t = 0;
	for (let n = 0; n < e.length; n++) {
		let [r, i] = e[n], [a, o] = e[(n + 1) % e.length];
		t += r * o - a * i;
	}
	return t / 2;
}, d = (e) => u(e) < 0 ? [...e].reverse() : e;
function f(e, t, n, r) {
	let i = e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.slice(0, -1) : e;
	if (i.length < 3 || !(t > 0)) return [];
	let a = n.dx * t, o = n.dy * t, s = Math.hypot(a, o);
	s > r && (a *= r / s, o *= r / s);
	let c = i.map(([e, t]) => [e + a, t + o]), l = [d(i), d(c)];
	for (let e = 0; e < i.length; e++) {
		let t = (e + 1) % i.length, n = [
			i[e],
			i[t],
			c[t],
			c[e]
		];
		Math.abs(u(n)) > 1e-6 && l.push(d(n));
	}
	return l;
}
function p(e, t, n, r, i) {
	let a = e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.slice(0, -1) : e;
	if (a.length < 3 || !(t > 0) || i < 1) return [];
	let o = n.dx * t, s = n.dy * t, c = Math.hypot(o, s);
	c > r && (o *= r / c, s *= r / c);
	let l = [{
		pieces: [d(a)],
		value: t
	}];
	for (let e = 0; e < i; e++) {
		let n = e / i, r = (e + 1) / i, c = a.map(([e, t]) => [e + o * n, t + s * n]), f = a.map(([e, t]) => [e + o * r, t + s * r]), p = [d(c), d(f)];
		for (let e = 0; e < a.length; e++) {
			let t = (e + 1) % a.length, n = [
				c[e],
				c[t],
				f[t],
				f[e]
			];
			Math.abs(u(n)) > 1e-6 && p.push(d(n));
		}
		l.push({
			pieces: p,
			value: t * (1 - r)
		});
	}
	return l;
}
var m = "\nuniform sampler2D uSunField; uniform vec2 uSunFieldCentre; uniform float uSunFieldMpu; uniform float uSunFieldRadius; uniform float uSunFieldMaxH; uniform float uSunFieldOn;\nfloat sunShadow(vec2 merc, float z, vec3 nrm) {\n  if (uSunFieldOn < 0.5) return 1.0;\n  vec2 en = (merc - uSunFieldCentre) * vec2(1.0, -1.0) * uSunFieldMpu + nrm.xy * 0.75;\n  vec2 uv = (en + uSunFieldRadius) / (2.0 * uSunFieldRadius);\n  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 1.0;\n  float h = texture(uSunField, uv).r * uSunFieldMaxH;\n  return smoothstep(-0.6, 0.6, z + 0.5 - h);\n}";
function h(e, t, n, r, i, a = 16) {
	if (!r || !(n.height > 0) || !(n.radius > 0)) return [];
	let o = Math.max(n.radius, n.height - n.radius), s = r.dx * o, c = r.dy * o, l = Math.hypot(s, c);
	l > i && (s *= i / l, c *= i / l);
	let u = Math.hypot(r.dx, r.dy), f = 1 / Math.sqrt(1 + u * u), p = u > 1e-9 ? r.dx / u : 1, m = u > 1e-9 ? r.dy / u : 0, h = Math.min(n.radius / f, i / 2), g = n.radius, _ = [];
	for (let n = 0; n < a; n++) {
		let r = n / a * Math.PI * 2, i = Math.cos(r) * h, o = Math.sin(r) * g;
		_.push([e + s + p * i - m * o, t + c + m * i + p * o]);
	}
	return d(_);
}
function g(e, t, n, r, i, a, o = 10) {
	if (!r || !(a > 0) || !(n.radius > 0)) return [];
	let s = Math.hypot(r.dx, r.dy), c = 1 / Math.sqrt(1 + s * s), l = s > 1e-9 ? r.dx / s : 1, u = s > 1e-9 ? r.dy / s : 0, f = Math.max(n.radius, n.height - n.radius), p = r.dx * f, m = r.dy * f, h = Math.hypot(p, m);
	h > i && (p *= i / h, m *= i / h);
	let g = Math.min(n.radius / c, i / 2), _ = n.radius, v = Math.round(Math.min(1, a) * 14), y = [], b = (n, r) => {
		let i = Math.sin(e * 12.9898 + t * 78.233 + n * 37.719 + r * 4.581) * 43758.5453;
		return i - Math.floor(i);
	};
	for (let r = 0; r < v; r++) {
		let i = b(r, 1) * Math.PI * 2, a = Math.sqrt(b(r, 2)) * .8, s = n.radius * (.06 + .08 * b(r, 3)), f = e + p + l * Math.cos(i) * a * g - u * Math.sin(i) * a * _, h = t + m + u * Math.cos(i) * a * g + l * Math.sin(i) * a * _, v = [];
		for (let e = 0; e < o; e++) {
			let t = e / o * Math.PI * 2, n = Math.cos(t) * s / c, r = Math.sin(t) * s;
			v.push([f + l * n - u * r, h + u * n + l * r]);
		}
		y.push(d(v));
	}
	return y;
}
function _(e, t) {
	if (!e.length) return null;
	if (t <= e[0]) return {
		a: 0,
		b: 0,
		k: 0
	};
	let n = e.length - 1;
	if (t >= e[n]) return {
		a: n,
		b: n,
		k: 0
	};
	let r = 0;
	for (; e[r + 1] < t;) r++;
	return {
		a: r,
		b: r + 1,
		k: (t - e[r]) / (e[r + 1] - e[r])
	};
}
var v = /* @__PURE__ */ new WeakMap(), y = "fx:sun-shadows", b = "fx:sun-shadows", x = "od:cladiri-3d";
function S(e) {
	if (e.getLayer(x)) return x;
	for (let t of e.getLayersOrder?.() ?? []) {
		let n = e.getLayer(t);
		if (n && n.type === "symbol") return t;
	}
}
var C = /* @__PURE__ */ new WeakSet(), w = /* @__PURE__ */ new WeakMap();
function T(e, t) {
	let n = 111320, r = t / (n * Math.cos(e[1] * Math.PI / 180)), i = t / n, [a, o] = e;
	return [
		[a - r, o + i],
		[a + r, o + i],
		[a + r, o - i],
		[a - r, o - i]
	];
}
function E(e, t, n, r, i, a, o, s = []) {
	e.clearRect(0, 0, t, t);
	let u = c(i, a, o);
	if (!u) return 0;
	let d = 111320, p = d * Math.cos(n[1] * Math.PI / 180), m = o.radius, h = t / (2 * m), _ = ([e, t]) => [(e - n[0]) * p, (t - n[1]) * d];
	e.fillStyle = o.color, "filter" in e && (e.filter = o.softness > 0 ? `blur(${o.softness}px)` : "none"), e.beginPath();
	let v = 0;
	for (let t of r) {
		let n = l(t.properties, o), r = t.geometry;
		if (n === null || !r) continue;
		let i = r.type === "Polygon" ? [r.coordinates[0]] : r.type === "MultiPolygon" ? r.coordinates.map((e) => e[0]) : [];
		for (let t of i) {
			if (!t || t.length < 4) continue;
			let r = t.map(_);
			if (!r.every(([e, t]) => Math.abs(e) > m + o.maxLength || Math.abs(t) > m + o.maxLength)) {
				for (let t of f(r, n, u, o.maxLength)) t.forEach(([t, n], r) => {
					let i = (t + m) * h, a = (m - n) * h;
					r ? e.lineTo(i, a) : e.moveTo(i, a);
				}), e.closePath();
				v++;
			}
		}
	}
	if (o.treeColor) {
		let r = e;
		e.fill();
		let i = e.fillStyle;
		e.beginPath(), e.fillStyle = o.treeColor, v += j(e, t, n, s, u, o), "globalCompositeOperation" in e && (e.globalCompositeOperation = "destination-over"), r.fill(), "globalCompositeOperation" in e && (e.globalCompositeOperation = "source-over"), e.fillStyle = i;
	} else v += j(e, t, n, s, u, o), e.fill();
	if (o.dapple > 0 && s.length && u && "globalCompositeOperation" in e) {
		let r = e, i = 111320, a = i * Math.cos(n[1] * Math.PI / 180), c = o.radius, l = t / (2 * c);
		r.globalCompositeOperation = "destination-out", r.beginPath();
		for (let e of s) {
			let t = (e.lng - n[0]) * a, s = (e.lat - n[1]) * i;
			if (!(Math.abs(t) > c + o.maxLength || Math.abs(s) > c + o.maxLength)) for (let n of g(t, s, e, u, o.maxLength, o.dapple)) n.forEach(([e, t], n) => {
				let i = (e + c) * l, a = (c - t) * l;
				n ? r.lineTo(i, a) : r.moveTo(i, a);
			}), r.closePath();
		}
		r.fill(), r.globalCompositeOperation = "source-over";
	}
	return v;
}
function D(e, t, n, r, i, a, o, s = 6) {
	e.globalCompositeOperation = "source-over", e.fillStyle = "#000000", e.fillRect(0, 0, t, t);
	let u = c(i, a, o);
	if (!u) return 0;
	e.globalCompositeOperation = "lighten";
	let d = 111320, f = d * Math.cos(n[1] * Math.PI / 180), m = o.radius, h = t / (2 * m), g = ([e, t]) => [(e - n[0]) * f, (t - n[1]) * d], _ = 0;
	for (let t of r) {
		let n = l(t.properties, o), r = t.geometry;
		if (n === null || !r) continue;
		let i = r.type === "Polygon" ? [r.coordinates[0]] : r.type === "MultiPolygon" ? r.coordinates.map((e) => e[0]) : [];
		for (let t of i) {
			if (!t || t.length < 4) continue;
			let r = t.map(g);
			if (!r.every(([e, t]) => Math.abs(e) > m + o.maxLength || Math.abs(t) > m + o.maxLength)) {
				for (let t of p(r, n, u, o.maxLength, s)) {
					let n = Math.max(0, Math.min(255, Math.round(255 * t.value / 120)));
					if (n) {
						e.fillStyle = `rgb(${n},0,0)`, e.beginPath();
						for (let n of t.pieces) n.forEach(([t, n], r) => {
							let i = (t + m) * h, a = (m - n) * h;
							r ? e.lineTo(i, a) : e.moveTo(i, a);
						}), e.closePath();
						e.fill();
					}
				}
				_++;
			}
		}
	}
	return e.globalCompositeOperation = "source-over", _;
}
function O(e) {
	let t = w.get(e);
	if (!t || !t.field) return null;
	let r = n.fromLngLat(t.centre, 0);
	return {
		canvas: t.field,
		version: t.version,
		centreMerc: [r.x, r.y],
		metresPerMerc: 1 / r.meterInMercatorCoordinateUnits(),
		radius: t.look.radius,
		maxHeight: 120,
		azimuth: t.azimuth,
		altitude: t.altitude,
		on: t.altitude > t.look.minAltitude
	};
}
var k = /* @__PURE__ */ new WeakMap();
function A(e, t, n) {
	let r = k.get(e) ?? /* @__PURE__ */ new Map();
	k.set(e, r), n ? r.set(t, n) : r.delete(t);
	let i = w.get(e);
	i && B(e, i);
}
function j(e, t, n, r, i, a) {
	if (!i) return 0;
	let o = 111320, s = o * Math.cos(n[1] * Math.PI / 180), c = a.radius, l = t / (2 * c), u = 0;
	for (let t of r) {
		let r = (t.lng - n[0]) * s, d = (t.lat - n[1]) * o;
		if (Math.abs(r) > c + a.maxLength || Math.abs(d) > c + a.maxLength) continue;
		let f = h(r, d, t, i, a.maxLength);
		f.length && (f.forEach(([t, n], r) => {
			let i = (t + c) * l, a = (c - n) * l;
			r ? e.lineTo(i, a) : e.moveTo(i, a);
		}), e.closePath(), u++);
	}
	return u;
}
function M(e, n) {
	let r = e.getSource(y), i = e.getLayer(x);
	if (!r) return;
	let a = t(n.place, n.time);
	n.altitude = a.altitude, n.azimuth = a.azimuth;
	let o = c(a.azimuth, a.altitude, n.look) && i ? e.querySourceFeatures(i.source, { sourceLayer: "buildings" }) : [], s = c(a.azimuth, a.altitude, n.look) ? [...k.get(e)?.values() ?? []].flatMap((e) => {
		try {
			return e();
		} catch {
			return [];
		}
	}) : [];
	if (E(n.canvas.getContext("2d"), n.canvas.width, n.centre, o, a.azimuth, a.altitude, n.look, s), n.look.hourly && P(n.canvas.getContext("2d"), n.canvas.width, n.look.hourly.feather ?? .25), n.look.heightField) {
		let e = Math.max(256, Math.round(n.canvas.width / 2));
		n.field ||= document.createElement("canvas"), n.field.width !== e && (n.field.width = n.field.height = e), D(n.field.getContext("2d"), e, n.centre, o, a.azimuth, a.altitude, n.look);
	} else n.field = void 0;
	n.version++, L(e, n), e.setLayoutProperty(b, "visibility", a.altitude > n.look.minAltitude ? "visible" : "none"), r.play(), e.triggerRepaint(), e.once("render", () => r.pause());
}
var N = (e) => {
	let t = /T(\d{2}):(\d{2})/.exec(e);
	return t ? Number(t[1]) * 60 + Number(t[2]) : NaN;
};
function P(e, t, n) {
	let r = t / 2, i = e.createRadialGradient(r, r, r * (1 - n), r, r, r);
	i.addColorStop(0, "rgba(0,0,0,1)"), i.addColorStop(1, "rgba(0,0,0,0)"), e.globalCompositeOperation = "destination-in", e.fillStyle = i, e.fillRect(0, 0, t, t), e.globalCompositeOperation = "source-over";
}
function F(e, n, r) {
	let i = n.look.hourly.stepMin, a = n.canvas.width, o = e.getLayer(x), s = o ? e.querySourceFeatures(o.source, { sourceLayer: "buildings" }) : [], c = [...k.get(e)?.values() ?? []].flatMap((e) => {
		try {
			return e();
		} catch {
			return [];
		}
	}), l = [], u = [];
	for (let e = 240; e <= 1320; e += i) {
		let i = t(n.place, `${r}T${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}`);
		if (i.altitude <= n.look.minAltitude) continue;
		let o = document.createElement("canvas");
		o.width = o.height = a;
		let d = o.getContext("2d");
		E(d, a, n.centre, s, i.azimuth, i.altitude, n.look, c), P(d, a, n.look.hourly.feather ?? .25), l.push(e), u.push(o);
	}
	n.hours = {
		day: r,
		mins: l,
		frames: u
	};
	let d = T(n.centre, n.look.radius);
	u.forEach((t, r) => {
		let i = `${y}-h${r}`;
		e.getSource(i) || e.addSource(i, {
			type: "canvas",
			canvas: t,
			coordinates: d,
			animate: !1
		}), e.getLayer(i) || e.addLayer({
			id: i,
			type: "raster",
			source: i,
			minzoom: n.look.minZoom,
			layout: { visibility: "none" },
			paint: {
				"raster-opacity": 0,
				"raster-opacity-transition": {
					duration: 0,
					delay: 0
				},
				"raster-fade-duration": 0,
				"raster-resampling": "linear"
			}
		}, e.getLayer("fx:sun-shadows") ? b : void 0);
	});
}
function I(e, n) {
	if (!n.time) return;
	let r = n.time.slice(0, 10);
	(!n.hours || n.hours.day !== r) && F(e, n, r);
	let i = n.hours, a = _(i.mins, N(n.time)), o = t(n.place, n.time).altitude > n.look.minAltitude, s = n.shownHours ?? /* @__PURE__ */ new Map();
	n.shownHours = s;
	let c = (t, n, r) => {
		let i = `${n}|${r}`;
		s.get(t) !== i && (s.set(t, i), e.setLayoutProperty(t, "visibility", n), n === "visible" && e.setPaintProperty(t, "raster-opacity", r));
	};
	e.getLayer("fx:sun-shadows") && c(b, "none", 0), i.frames.forEach((t, r) => {
		let i = `${y}-h${r}`;
		if (!e.getLayer(i)) return;
		let s = !a || !o ? 0 : r === a.a ? a.a === a.b ? 1 : 1 - a.k : r === a.b ? a.k : 0, l = Math.round(s * 20) / 20;
		c(i, l > 0 ? "visible" : "none", Math.round(n.look.opacity * l * 100) / 100);
	});
}
function L(e, t) {
	t.shownHours?.clear(), t.hours && t.hours.frames.forEach((t, n) => {
		let r = `${y}-h${n}`;
		e.getLayer(r) && e.setLayoutProperty(r, "visibility", "none");
	});
}
function R(e, t) {
	e?.shownHours?.clear(), e?.hours && (e.hours.frames.forEach((e, n) => {
		let r = `${y}-h${n}`;
		if (t) try {
			t.getLayer(r) && t.removeLayer(r), t.getSource(r) && t.removeSource(r);
		} catch {}
		e.width = e.height = 0;
	}), e.hours = void 0);
}
var z = /* @__PURE__ */ new WeakMap();
function B(e, t) {
	clearTimeout(t.timer), t.timer = setTimeout(() => {
		w.get(e) === t && e.getStyle() && M(e, t);
	}, 150);
}
function V(e, t, n, o) {
	let c = s(n), l = w.get(e);
	if (!c.enabled) {
		l && (clearTimeout(l.timer), R(l, e), w.delete(e)), e.getLayer("fx:sun-shadows") && e.removeLayer(b), e.getSource("fx:sun-shadows") && e.removeSource(y);
		return;
	}
	let u = a(i(e), Math.round(2 * c.radius / c.metresPerPx)), d = n.fx?.sunShadows?.centre, f = d ? {
		lng: d[0],
		lat: d[1]
	} : e.getCenter(), p = o;
	o = () => (r() ? v.get(e) : void 0) ?? p();
	let m = l && l.place.id === t.id && l.canvas.width === u ? {
		...l,
		look: c,
		timeOf: o
	} : {
		place: t,
		look: c,
		timeOf: o,
		canvas: document.createElement("canvas"),
		centre: [f.lng, f.lat],
		altitude: NaN,
		azimuth: NaN,
		version: 0
	};
	d && (m.centre[0] !== d[0] || m.centre[1] !== d[1]) && (m.hours && R(m, e), m.centre = [d[0], d[1]]), m.canvas.width = m.canvas.height = u, m.time = o(), l && l !== m && (clearTimeout(l.timer), R(l, e)), (m === l || l && m.hours === l.hours && JSON.stringify(l.look) !== JSON.stringify(c)) && R(m, e), w.set(e, m), e.getLayer("fx:sun-shadows") && m !== l && e.removeLayer(b), e.getSource("fx:sun-shadows") && m !== l && e.removeSource(y), e.getSource("fx:sun-shadows") || e.addSource(y, {
		type: "canvas",
		canvas: m.canvas,
		coordinates: T(m.centre, c.radius),
		animate: !1
	}), e.getLayer("fx:sun-shadows") ? e.setPaintProperty(b, "raster-opacity", c.opacity) : e.addLayer({
		id: b,
		type: "raster",
		source: y,
		minzoom: c.minZoom,
		paint: {
			"raster-opacity": c.opacity,
			"raster-fade-duration": 0,
			"raster-resampling": "linear"
		}
	}, S(e)), z.set(e, !!d), C.has(e) || (C.add(e), e.on("moveend", () => {
		let t = w.get(e);
		if (!t || z.get(e)) return;
		let n = e.getCenter(), r = 111320, i = r * Math.cos(n.lat * Math.PI / 180);
		Math.hypot((n.lng - t.centre[0]) * i, (n.lat - t.centre[1]) * r) > t.look.radius / 3 && (t.centre = [n.lng, n.lat], R(t, e), e.getSource(y)?.setCoordinates(T(t.centre, t.look.radius)), B(e, t));
	}), e.on("sourcedata", (t) => {
		let n = w.get(e);
		n && z.get(e) && n.hours || n && t.sourceId === e.getLayer(x)?.source && t.isSourceLoaded && B(e, n);
	}), e.on("render", () => {
		let t = w.get(e);
		if (!(t?.look.still && t.time !== void 0) && t && t.timeOf() !== t.time) {
			let n = t.time;
			t.time = t.timeOf(), t.look.hourly && n !== void 0 && (t.hours ? t.hours.day === t.time?.slice(0, 10) && Math.abs(N(t.time ?? "") - N(n)) < 60 : Math.abs(N(t.time ?? "") - N(n)) < 30) ? I(e, t) : B(e, t);
		}
	})), B(e, m);
}
export { v as a, O as i, A as n, m as o, V as r, s, b as t };
