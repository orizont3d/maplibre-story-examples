function e(e) {
	let t = e.glassDome;
	return !t?.enabled || !t.onlyGlobe || !t.centre || !(Number(t.radius) > 0) ? null : {
		centre: [t.centre[0], t.centre[1]],
		radius: Number(t.radius)
	};
}
var t = /* @__PURE__ */ new WeakMap();
function n(e, n) {
	n ? t.set(e, n) : t.delete(e);
}
function r(e) {
	return t.get(e) ?? null;
}
var i = (e) => e ? `${e.centre[0]},${e.centre[1]},${e.radius}` : "";
function a(e) {
	let [t, n] = e.centre, r = 111320 * Math.cos(n * Math.PI / 180), i = 110574;
	return {
		to: (e, a) => [(e - t) * r, (a - n) * i],
		from: (e, a) => [t + e / r, n + a / i]
	};
}
function o(e, t, n) {
	if (!e) return !0;
	let [r, i] = a(e).to(t, n);
	return r * r + i * i <= e.radius * e.radius;
}
function s(e, t) {
	if (!e) return !0;
	if (!t.length) return !1;
	for (let n = 0; n < t.length; n++) if (!o(e, t[n][0], t[n][1])) return !1;
	return !0;
}
function c(e, t) {
	if (!e) return !0;
	if (!t.length) return !1;
	for (let n = 0; n < t.length; n++) if (!t[n][0] || !s(e, t[n][0])) return !1;
	return !0;
}
function l(e, t) {
	if (!e) return [t];
	let n = a(e), r = e.radius * e.radius, i = [], o = [], s = (e, t, n) => [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n];
	for (let e = 0; e < t.length - 1; e++) {
		let a = t[e], c = t[e + 1], [l, u] = n.to(a[0], a[1]), [d, f] = n.to(c[0], c[1]), p = d - l, m = f - u, h = p * p + m * m, g = 2 * (l * p + u * m), _ = l * l + u * u - r, v, y;
		if (h < 1e-12) _ > 0 ? (v = 1, y = 0) : (v = 0, y = 1);
		else {
			let e = g * g - 4 * h * _;
			if (e < 0) v = 1, y = 0;
			else {
				let t = Math.sqrt(e);
				v = Math.max(0, (-g - t) / (2 * h)), y = Math.min(1, (-g + t) / (2 * h));
			}
		}
		if (v >= y) {
			o.length > 1 && i.push(o), o = [];
			continue;
		}
		let b = v === 0 ? a : s(a, c, v), x = y === 1 ? c : s(a, c, y);
		(!o.length || v > 0) && (o.length > 1 && i.push(o), o = [b]), o.push(x), y < 1 && (i.push(o), o = []);
	}
	return o.length > 1 && i.push(o), i;
}
function u(e, t) {
	if (!e) return t;
	let n = a(e), r = e.radius, i = t.map(([e, t]) => n.to(e, t));
	i.length > 1 && i[0][0] === i[i.length - 1][0] && i[0][1] === i[i.length - 1][1] && (i = i.slice(0, -1));
	for (let e = 0; e < 96 && i.length; e++) {
		let t = 2 * Math.PI * e / 96, n = 2 * Math.PI * (e + 1) / 96, a = [r * Math.cos(t), r * Math.sin(t)], o = [r * Math.cos(n), r * Math.sin(n)], s = (e) => (o[0] - a[0]) * (e[1] - a[1]) - (o[1] - a[1]) * (e[0] - a[0]), c = [];
		for (let e = 0; e < i.length; e++) {
			let t = i[e], n = i[(e + 1) % i.length], r = s(t), a = s(n);
			if (r >= 0 && c.push(t), r >= 0 != a >= 0) {
				let e = r / (r - a);
				c.push([t[0] + (n[0] - t[0]) * e, t[1] + (n[1] - t[1]) * e]);
			}
		}
		i = c;
	}
	if (i.length < 3) return null;
	let o = i.map(([e, t]) => n.from(e, t));
	return o.push([o[0][0], o[0][1]]), o;
}
function d(e) {
	let t = (e) => Array.isArray(e) ? Array.isArray(e[1]) && e[1][0] === "distance" && [
		"<",
		"<=",
		">",
		">="
	].includes(e[0]) ? !0 : e.map(t) : e;
	return t(e);
}
function f(e) {
	return [
		"<",
		["distance", {
			type: "Point",
			coordinates: e.centre
		}],
		e.radius
	];
}
function p(e) {
	let t = a(e), n = [];
	for (let r = 0; r <= 96; r++) {
		let i = 2 * Math.PI * (r % 96) / 96;
		n.push(t.from(e.radius * Math.cos(i), e.radius * Math.sin(i)));
	}
	return ["within", {
		type: "Polygon",
		coordinates: [n]
	}];
}
function m(e, t) {
	return ![
		"fill-extrusion",
		"symbol",
		"line",
		"fill",
		"circle",
		"heatmap"
	].includes(e.type) || /^three:/.test(e.id) || /^fx:sheet-window-/.test(e.id) || (/^fx:/.test(e.id) || e.type !== "fill-extrusion" && e.type !== "symbol") && !t ? null : e.type === "line" ? "within" : "distance";
}
export { m as a, i as c, o as d, n as f, u as i, r as l, c as n, f as o, d as p, l as r, e as s, s as t, p as u };
