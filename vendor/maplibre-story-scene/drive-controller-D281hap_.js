import { r as e } from "./fx-C6A3OkC5.js";
import { f as t, g as n, h as r, p as i } from "./follow-DNxfZVwQ.js";
import { o as a } from "./roads-CyBpTQ7C.js";
import { i as o, n as s } from "./route-C-Fu4ZzY.js";
import { b as c, r as l } from "./style-layers-DNDs6EFU.js";
import { d as u } from "./atmosphere-D9yDpNKd.js";
import { a as d, m as f } from "./streets-8PL3bRzj.js";
import { t as p } from "./street-surface-CWE1vpFR.js";
import { g as m } from "./volumes-DLTymlUk.js";
import { n as h, r as g, t as _ } from "./tiles-CBZffu1U.js";
import { t as v } from "./drive-handle-C8kgdWgT.js";
var y = Math.PI / 180, b = (e, t, n) => {
	let r = e.bx - e.ax, i = e.by - e.ay, a = r * r + i * i || 1, o = Math.max(0, Math.min(1, ((t - e.ax) * r + (n - e.ay) * i) / a));
	return Math.hypot(e.ax + r * o - t, e.ay + i * o - n);
};
function x(e, t, n, r = 14) {
	let i = null;
	for (let a of e) {
		let e = a.bx - a.ax, o = a.by - a.ay, s = e * e + o * o || 1, c = Math.max(0, Math.min(1, ((t - a.ax) * e + (n - a.ay) * o) / s)), l = Math.hypot(a.ax + e * c - t, a.ay + o * c - n);
		l <= r && (!i || l < i.d) && (i = {
			d: l,
			s: a
		});
	}
	if (!i) return null;
	let a = i.s.props, o = (e) => typeof e == "number" && Number.isFinite(e) ? e : null, s = (e) => typeof e == "string" && e ? e : null;
	return {
		name: s(a.name),
		maxspeed: o(a.maxspeed),
		lanes: o(a.lanes),
		turnLanes: s(a.turn_lanes),
		surface: s(a.surface),
		oneway: a.oneway === 1 || a.oneway === !0,
		distance: i.d
	};
}
function S(e, t, n, r, i = 150, a = 7) {
	let o = Math.sin(r * y), s = Math.cos(r * y), c = null;
	for (let r of e) {
		let e = r.x - t, l = r.y - n, u = e * o + l * s, d = Math.abs(e * s - l * o);
		u < 2 || u > i || d > a || (!c || u < c.distance) && (c = {
			distance: u,
			signals: r.signals,
			kind: r.kind
		});
	}
	return c;
}
function C(e, t, n, r, i = 22) {
	let a = null;
	for (let o of e) {
		let e = o.props.name;
		if (typeof e != "string" || !e || e === r) continue;
		let s = b(o, t, n);
		s <= i && (!a || s < a.d) && (a = {
			d: s,
			name: e
		});
	}
	return a?.name ?? null;
}
var w = Math.PI / 180;
function ee(e, t, n, r, i = 500, a = 9) {
	let o = Math.sin(r * w), s = Math.cos(r * w), c = 0;
	for (let r of e) {
		if (!r.signals) continue;
		let e = r.x - t, l = r.y - n, u = e * o + l * s;
		u >= 2 && u <= i && Math.abs(e * s - l * o) <= a && c++;
	}
	return c;
}
function T(e) {
	return {
		warm: e.ui?.sun ?? "#ffd166",
		accent: e.ui?.["accent-graphic"] ?? e.palette.accent,
		...e.fx?.vehicle ?? {}
	};
}
function E(y, b) {
	let w = null, E = !1, D = null, O = null, k = "", A = !1, j = (e, t) => y.getTerrain() ? y.queryTerrainElevation([e, t]) : null, M = () => {
		let t = e(b.now().theme).cameraGround, n = JSON.stringify(t);
		return O && n !== k && (O.reset(t), k = n), !O && !k && (k = n, import("./terrain-proxy-DZDOy-cB.js").then(({ TerrainProxy: e }) => {
			O = new e(j, t);
		})), O;
	}, N = (e) => {
		e !== !A && (A = !e, y.setCenterClampedToGround(e), e && O?.reset());
	}, P = () => {
		w || E || (E = !0, import("./vehicle-layer-BxIYsu7f.js").then(({ VehicleLayer: e }) => {
			E = !1, y.getStyle() && (w = new e({
				...T(b.now().theme),
				car: b.now().place.car ?? "generic"
			}), y.getLayer("three:vehicle") || (y.addLayer(w, d(y)), c(y, d(y))), D && Z(D));
		}));
	}, F = (e, t, r, i, a, o, s) => {
		let c = f(y);
		if (!c || !y.getSource(c)) return [];
		let l = [], u = a / (111320 * Math.cos(i * Math.PI / 180)), d = a / 111320;
		for (let a of _(y, c, e)) {
			let e = a.properties ?? {}, c = o(e) / 2;
			if (!c) continue;
			let f = s?.(e), p = h(a.geometry);
			for (let a of p) for (let o = 0; o < a.length - 1; o++) {
				let [s, p] = a[o], [m, h] = a[o + 1];
				if (Math.max(s, m) < r - u || Math.min(s, m) > r + u || Math.max(p, h) < i - d || Math.min(p, h) > i + d) continue;
				let g = n(t, s, p), _ = n(t, m, h);
				l.push({
					ax: g[0],
					ay: g[1],
					bx: _[0],
					by: _[1],
					halfWidth: c,
					bridge: e.brunnel === "bridge",
					...f ? { pref: f } : {}
				});
			}
			if (l.length > 4e3) break;
		}
		return l;
	}, I = {
		yaw: 0,
		pitch: 0,
		zoom: 0
	}, L = null, R = 0, z = y.getCanvas(), B = (e) => {
		e.button === 0 && (L = {
			x: e.clientX,
			y: e.clientY
		}, z.setPointerCapture(e.pointerId));
	}, V = (e) => {
		L && (I.yaw = (I.yaw - (e.clientX - L.x) * .3 + 540) % 360 - 180, I.pitch = Math.max(-50, Math.min(25, I.pitch - (e.clientY - L.y) * .2)), L = {
			x: e.clientX,
			y: e.clientY
		}, R = performance.now());
	}, H = () => {
		L = null;
	}, U = (e) => {
		e.preventDefault(), I.zoom = Math.max(-2.5, Math.min(1.5, I.zoom - e.deltaY * .002)), R = performance.now();
	}, W = (e) => {
		e.preventDefault(), I.yaw = 0, I.pitch = 0, I.zoom = 0;
	}, G = [
		y.dragPan,
		y.dragRotate,
		y.scrollZoom,
		y.touchZoomRotate,
		y.doubleClickZoom,
		y.keyboard
	], K = !1, te = () => {
		if (!K) {
			K = !0;
			for (let e of G) e.disable();
			z.addEventListener("pointerdown", B), z.addEventListener("pointermove", V), z.addEventListener("pointerup", H), z.addEventListener("pointercancel", H), z.addEventListener("wheel", U, { passive: !1 }), z.addEventListener("dblclick", W);
		}
	}, ne = () => {
		if (K) {
			K = !1;
			for (let e of G) e.enable();
			z.removeEventListener("pointerdown", B), z.removeEventListener("pointermove", V), z.removeEventListener("pointerup", H), z.removeEventListener("pointercancel", H), z.removeEventListener("wheel", U), z.removeEventListener("dblclick", W), I.yaw = 0, L = null;
		}
	}, q = 0, J = "", Y = [], X = null, Z = (n) => {
		if (!n) {
			X !== null && (y.setMaxZoom(X), X = null), D = null, w && y.getLayer("three:vehicle") && y.removeLayer("three:vehicle"), w = null, ne(), N(!0), y.getLayer("od:streets-probe") && y.removeLayer("od:streets-probe"), import("./route-ribbon-DUyWX8nm.js").then((e) => e.t).then(({ clearRoute: e }) => e(y, "drive")), J = "", y.keyboard.enable(), b.collect();
			return;
		}
		let a = performance.now();
		if (a - q > 1e3 && (q = a, b.collect()), n.pov && X === null ? (X = y.getMaxZoom(), y.setMaxZoom(24)) : !n.pov && X !== null && (y.setMaxZoom(X), X = null), n.follow ? te() : y.keyboard.disable(), n.route && n.route.length > 1) {
			let [t, i] = r(n.origin, n.state.x, n.state.y);
			J !== n.route.length + n.route[0].join() && (J = n.route.length + n.route[0].join(), Y = s(n.route));
			let a = n.route;
			import("./route-ribbon-DUyWX8nm.js").then((e) => e.t).then(({ setRoute: n }) => n(y, "drive", a, o(a, Y, [t, i]), e(b.now().theme).route, b.now().theme, d(y)));
		}
		if (!w) {
			D = n, P();
			return;
		}
		if (w.setNight(m(b.now().theme, u(b.now().place, b.now().time))), w.set(n.kind, n.origin, n.state, n.dt, n.attitude, n.trail, n.pov), w.setSign(n.kind === "car" ? n.sign ?? null : null, n.state), !n.follow) return;
		let c = M(), [l, f] = r(n.origin, n.state.x, n.state.y), p = i(n.state, n.origin, n.kind, y.getContainer().clientHeight || 1080, c ? c.at(l, f) : n.ground ?? 0, n.view ?? t[n.kind]), h = c && y.getTerrain() ? c.track(p.lng, p.lat, n.dt) : void 0;
		if (N(h === void 0), !L && performance.now() - R > 3e3) {
			let e = Math.min(1, 2.5 * n.dt);
			I.yaw -= I.yaw * e;
		}
		if (!b.now().reducedMotion) y.jumpTo({
			center: [p.lng, p.lat],
			zoom: p.zoom + I.zoom,
			bearing: p.bearing + I.yaw,
			pitch: Math.max(15, Math.min(85, p.pitch + I.pitch)),
			elevation: h
		});
		else {
			let e = y.project([p.lng, p.lat]), t = y.getContainer();
			(e.x < t.clientWidth * .2 || e.x > t.clientWidth * .8 || e.y < t.clientHeight * .2 || e.y > t.clientHeight * .8) && y.jumpTo({ center: [p.lng, p.lat] });
		}
	};
	b.setVehicleLook((e) => w?.setLook({
		...e,
		car: b.now().place.car ?? "generic"
	})), v.current = {
		push: Z,
		recentre: () => {
			I.yaw = 0, I.pitch = 0, I.zoom = 0, R = 0;
		},
		roads: (e, t, n, r) => F("transportation", e, t, n, r, (e) => e.brunnel === "tunnel" ? 0 : a(String(e.class ?? ""))),
		water: (e, t, r, i) => {
			let a = f(y);
			if (!a || !y.getSource(a)) return [];
			let o = i / (111320 * Math.cos(r * Math.PI / 180)), s = i / 111320, c = [];
			for (let i of _(y, a, "water")) for (let a of g(i.geometry)) {
				let i = a[0];
				(i.some(([e, n]) => Math.abs(e - t) < o && Math.abs(n - r) < s) || Math.min(...i.map((e) => e[0])) < t && Math.max(...i.map((e) => e[0])) > t && Math.min(...i.map((e) => e[1])) < r && Math.max(...i.map((e) => e[1])) > r) && c.push(a.map((t) => t.map(([t, r]) => n(e, t, r))));
			}
			return c;
		},
		paths: (e, t, n, r, i) => F("transportation", e, t, n, r, (e) => i(e)?.width ?? 0, (e) => i(e)?.pref ?? 0),
		runways: (e, t, n, r) => F("aeroway", e, t, n, r, (e) => e.class === "runway" ? 45 : 0),
		street: (e, t, r, i) => {
			let a = b.now().place, o = `${a.id}/streets`;
			if (!a.sources.streets) return {
				way: null,
				crossing: null,
				mapped: !1
			};
			y.getSource(o) || l(y, a, "streets"), y.getLayer("od:streets-probe") || y.addLayer({
				id: "od:streets-probe",
				type: "line",
				source: o,
				"source-layer": "ways",
				paint: {
					"line-opacity": 0,
					"line-width": 1
				}
			}, d(y));
			let [s, c] = n(e, t, r), u = 520 / (111320 * Math.cos(r * Math.PI / 180)), f = (e) => Math.abs(e[0] - t) < u && Math.abs(e[1] - r) < .004671218109953288, p = [];
			for (let t of _(y, o, "ways")) {
				let r = h(t.geometry);
				for (let i of r) for (let r = 0; r < i.length - 1; r++) {
					let a = i[r], o = i[r + 1];
					if (!f(a) && !f(o)) continue;
					let [s, c] = n(e, a[0], a[1]), [l, u] = n(e, o[0], o[1]);
					p.push({
						ax: s,
						ay: c,
						bx: l,
						by: u,
						props: t.properties ?? {}
					});
				}
			}
			let m = [];
			for (let t of _(y, o, "crossings")) {
				if (t.geometry.type !== "Point") continue;
				let r = t.geometry.coordinates;
				if (!f(r)) continue;
				let [i, a] = n(e, r[0], r[1]);
				m.push({
					x: i,
					y: a,
					signals: t.properties?.signals === 1,
					kind: typeof t.properties?.crossing == "string" ? t.properties.crossing : null
				});
			}
			let g = x(p, s, c);
			return {
				way: g,
				cross: g ? C(p, s, c, g.name) : null,
				crossing: S(m, s, c, i),
				mapped: !0,
				signalsAhead: ee(m, s, c, i)
			};
		},
		ground: (e, t) => y.queryTerrainElevation([e, t]) ?? 0,
		road: (e, t) => p.get(y)?.heightAt(e, t) ?? null,
		proxyGround: (e, t) => {
			let n = M();
			return n && y.getTerrain() ? n.at(e, t) : y.queryTerrainElevation([e, t]) ?? 0;
		},
		pick: (e) => {
			Q = e;
		}
	};
	let Q = null, $ = (e) => Q?.(e.lngLat.lng, e.lngLat.lat);
	return y.on("click", $), () => {
		y.off("click", $), v.current = null, Z(null);
	};
}
export { E as attachDrive, T as vehicleLook };
