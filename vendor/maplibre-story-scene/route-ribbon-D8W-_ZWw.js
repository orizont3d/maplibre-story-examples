import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { n as t } from "./color-DryP4Bxa.js";
import { n, o as r, r as i } from "./route-Drv2pAYB.js";
import { t as a } from "./motion-jNm3kfKg.js";
import { t as o } from "./anim-clock-CYCznRoQ.js";
var s = /* @__PURE__ */ e({
	clearRoute: () => C,
	setRoute: () => h,
	syncMarch: () => x
}), c = "fx:route-chevron";
function l() {
	let e = document.createElement("canvas");
	e.width = 32, e.height = 32;
	let t = e.getContext("2d");
	return t.strokeStyle = "#ffffff", t.lineWidth = 5, t.lineCap = "round", t.lineJoin = "round", t.beginPath(), t.moveTo(10, 7), t.lineTo(22, 16), t.lineTo(10, 25), t.stroke(), t.getImageData(0, 0, 32, 32);
}
var u = (e) => ({
	src: `route:${e}`,
	doneSrc: `route:${e}:done`,
	glow: `fx:route-${e}-glow`,
	line: `fx:route-${e}-line`,
	done: `fx:route-${e}-done`,
	chev: `fx:route-${e}-chevrons`,
	casing: `fx:route-${e}-casing`,
	march: `fx:route-${e}-march`
}), d = /* @__PURE__ */ new WeakMap(), f = /* @__PURE__ */ new WeakMap(), p = /* @__PURE__ */ new WeakMap(), m = /* @__PURE__ */ new WeakMap();
function h(e, t, o, s, h, g, _) {
	if (!e.getStyle() || o.length < 2) return;
	let y = u(t), b = h.color || "#ffffff", x = h.doneColor || g.ui?.sun || "#ffd166", C = {
		type: "Feature",
		properties: {},
		geometry: {
			type: "LineString",
			coordinates: o
		}
	}, T = e.getSource(y.src), E = `${o.length}:${o[0].join(",")}:${o[o.length - 1].join(",")}`;
	T ? m.get(T) !== E && T.setData(C) : e.addSource(y.src, {
		type: "geojson",
		data: C,
		lineMetrics: !0
	});
	let D = e.getSource(y.src);
	D && m.set(D, E), e.hasImage(c) || e.addImage(c, l(), { sdf: !0 });
	let O = Math.min(1, Math.max(0, s)), k = `rgba(${w(b)}, ${h.remainingOpacity})`, A = () => [
		"step",
		["line-progress"],
		x,
		Math.max(1e-6, O),
		k
	], j = JSON.stringify([
		h.dotted,
		h.dotGap,
		h.glow > 0,
		h.chevronSpacing > 0,
		h.march
	]), M = f.get(e) ?? /* @__PURE__ */ new Map();
	if (f.set(e, M), e.getLayer(y.line) && M.get(t) !== j) {
		for (let t of [
			y.march,
			y.chev,
			y.done,
			y.line,
			y.glow,
			y.casing
		]) e.getLayer(t) && e.removeLayer(t);
		d.get(e)?.delete(t);
	}
	if (M.set(t, j), !e.getLayer(y.line)) {
		if (e.addLayer({
			id: y.casing,
			type: "line",
			source: y.src,
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": g.palette.bg,
				"line-width": h.width + 3,
				"line-opacity": .85
			}
		}, _), h.glow > 0 && e.addLayer({
			id: y.glow,
			type: "line",
			source: y.src,
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-color": x,
				"line-width": h.glow,
				"line-blur": h.glow * .8,
				"line-opacity": h.glowOpacity
			}
		}, _), h.dotted) {
			let t = {
				"line-width": h.width,
				"line-dasharray": [0, Math.max(.5, h.dotGap)]
			};
			e.getSource(y.doneSrc) || e.addSource(y.doneSrc, {
				type: "geojson",
				data: {
					type: "Feature",
					properties: {},
					geometry: {
						type: "LineString",
						coordinates: [o[0], o[0]]
					}
				}
			}), e.addLayer({
				id: y.line,
				type: "line",
				source: y.src,
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					...t,
					"line-color": k
				}
			}, _), e.addLayer({
				id: y.done,
				type: "line",
				source: y.doneSrc,
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					...t,
					"line-color": x
				}
			}, _);
		} else e.addLayer({
			id: y.line,
			type: "line",
			source: y.src,
			layout: {
				"line-cap": "round",
				"line-join": "round"
			},
			paint: {
				"line-width": h.width,
				"line-gradient": A()
			}
		}, _);
		let n = h.march && !a();
		n && e.addLayer({
			id: y.march,
			type: "line",
			source: y.src,
			layout: {
				"line-cap": "butt",
				"line-join": "round"
			},
			paint: {
				"line-color": x,
				"line-width": Math.max(1, h.width * .6),
				"line-dasharray": i(0)
			}
		}, _), v(e).set(t, n ? h.marchSpeed : 0), n && S(e), h.chevronSpacing > 0 && e.addLayer({
			id: y.chev,
			type: "symbol",
			source: y.src,
			layout: {
				"symbol-placement": "line",
				"symbol-spacing": h.chevronSpacing,
				"icon-image": c,
				"icon-size": h.chevronSize,
				"icon-allow-overlap": !0,
				"icon-ignore-placement": !0,
				"icon-rotation-alignment": "map"
			},
			paint: {
				"icon-color": g.palette.bg,
				"icon-opacity": .85
			}
		}, _);
	}
	let N = d.get(e) ?? /* @__PURE__ */ new Map();
	if (d.set(e, N), Math.abs((N.get(t) ?? -1) - O) > .0015) {
		if (N.set(t, O), !h.dotted) e.setPaintProperty(y.line, "line-gradient", A());
		else {
			let t = p.get(o);
			t || (t = n(o), p.set(o, t)), e.getSource(y.doneSrc)?.setData({
				type: "Feature",
				properties: {},
				geometry: {
					type: "LineString",
					coordinates: r(o, t, O)
				}
			});
		}
	}
}
var g = /* @__PURE__ */ new WeakMap(), _ = /* @__PURE__ */ new WeakSet();
function v(e) {
	let t = g.get(e);
	return t || (t = /* @__PURE__ */ new Map(), g.set(e, t)), t;
}
var y = /* @__PURE__ */ new WeakMap();
function b(e) {
	let t = g.get(e);
	if (!e.getStyle() || !t || ![...t.values()].some((e) => e > 0)) return !1;
	let n = y.get(e);
	n || (n = /* @__PURE__ */ new Map(), y.set(e, n));
	for (let [r, a] of t) {
		let t = u(r).march;
		if (!a || !e.getLayer(t)) continue;
		let s = Math.round(o() * a * 4) / 4;
		n.get(r) !== s && (n.set(r, s), e.setPaintProperty(t, "line-dasharray", i(s)));
	}
	return !0;
}
function x(e) {
	b(e);
}
function S(e) {
	if (_.has(e)) return;
	_.add(e);
	let t = () => {
		b(e) ? requestAnimationFrame(t) : _.delete(e);
	};
	requestAnimationFrame(t);
}
function C(e, t) {
	let n = u(t);
	if (e.getStyle()) {
		g.get(e)?.delete(t);
		for (let t of [
			n.march,
			n.chev,
			n.done,
			n.line,
			n.glow,
			n.casing
		]) e.getLayer(t) && e.removeLayer(t);
		for (let t of [n.doneSrc, n.src]) e.getSource(t) && e.removeSource(t);
		d.get(e)?.delete(t), f.get(e)?.delete(t);
	}
}
var w = (e) => (t(e) ?? [
	255,
	255,
	255
]).join(", ");
export { x as n, s as t };
