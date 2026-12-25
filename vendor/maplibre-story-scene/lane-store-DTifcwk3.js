var e = [], t = [], n = 0;
function r(r, i) {
	JSON.stringify([r ?? [], i ?? []]) !== JSON.stringify([e, t]) && (e = r ?? [], t = i ?? [], n++);
}
var i = () => n, a = (e, t) => Math.hypot((e[0] - t[0]) * 111320 * Math.cos(e[1] * Math.PI / 180), (e[1] - t[1]) * 110540);
function o(t, n) {
	if (e.length && n.length) return e.find((e) => (!e.cls || e.cls === t) && n.some((t) => a(t, e.at) <= e.r));
}
function s(e) {
	if (!(!t.length || e.length < 2)) return t.find((t) => e.every((e) => a(e, t.at) <= t.r + t.hw + .5));
}
function c(e, t) {
	let n = 0;
	for (let r = 1; r < e.length; r++) {
		let i = e[r - 1][0] - t[0], a = e[r - 1][1] - t[1], o = e[r][0] - t[0], s = e[r][1] - t[1];
		n += i * s - a * o;
	}
	return n >= 0 ? e : [...e].reverse();
}
function l(e, t) {
	if (e.internal || e.lanes !== 2 || !e.twoway || e.osm === null || e.role !== "parking" && e.role !== "traffic" || !e.id.endsWith(e.role === "parking" ? "_0" : "_1")) return {
		width: e.width,
		shift: 0
	};
	let n = e.width * 2, r = t.traffic, i = Math.min(t.parking, n - r);
	return e.role === "traffic" ? {
		width: r,
		shift: r / 2 - e.width / 2
	} : {
		width: i,
		shift: r + i / 2 - 1.5 * e.width
	};
}
function u(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e.lanes) {
		let i = r.coords.map(([e, n]) => t(e, n)), a = [0];
		for (let e = 1; e < i.length; e++) a.push(a[e - 1] + Math.hypot(i[e][0] - i[e - 1][0], i[e][1] - i[e - 1][1]));
		let o = l(r, e.profile);
		n.set(r.id, {
			id: r.id,
			lane: r,
			pts: i,
			cum: a,
			length: a[a.length - 1] ?? 0,
			width: o.width,
			shift: o.shift
		});
	}
	return n;
}
function d(e) {
	return e.shift ? e.pts.map((t, n) => {
		let r = e.pts[Math.max(0, n - 1)], i = e.pts[Math.min(e.pts.length - 1, n + 1)], a = Math.hypot(i[0] - r[0], i[1] - r[1]) || 1;
		return [t[0] + (i[1] - r[1]) / a * e.shift, t[1] - (i[0] - r[0]) / a * e.shift];
	}) : e.pts;
}
var f = (e) => !e.internal && e.index === 0, p = /* @__PURE__ */ new Map();
function m(e) {
	let t = p.get(e);
	return t || (t = fetch(e).then((e) => e.ok ? e.json() : null).catch(() => null), p.set(e, t)), t;
}
function h(e, t, n, r) {
	let i = [...u(e, t).values()].filter((e) => e.lane.role === "traffic" && e.length > .3), a = new Map(i.map((e, t) => [e.id, t]));
	return i.map((e, t) => {
		let i = d(e), o = [0];
		for (let e = 1; e < i.length; e++) o.push(o[e - 1] + Math.hypot(i[e][0] - i[e - 1][0], i[e][1] - i[e - 1][1]));
		return {
			pts: i,
			at: o,
			z: e.lane.coords.map(([e, t]) => n(e, t) + r),
			length: o[o.length - 1],
			offset: 0,
			dir: 1,
			seed: t * .6180339887 % 1,
			key: e.id,
			next: e.lane.next.map((e) => a.get(e)).filter((e) => e !== void 0),
			ll: e.lane.coords
		};
	});
}
export { h as a, s as c, u as i, i as l, f as n, c as o, m as r, o as s, d as t, r as u };
