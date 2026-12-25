var e = () => typeof window > "u" ? null : window.__odVitals ?? null, t = () => typeof window < "u" && !!window.__odPerfOn, n = /* @__PURE__ */ new Map();
function r(e, r) {
	if (!t()) return r();
	let i = performance.now(), a = r(), o = n.get(e) ?? {
		last: 0,
		count: 0
	};
	return o.last = performance.now() - i, o.count++, n.set(e, o), a;
}
function i(e, r) {
	if (!t()) return;
	let i = n.get(e) ?? {
		last: 0,
		count: 0
	};
	i.last = r, i.count++, n.set(e, i);
}
function a(e) {
	t() && (window.__odClipDone = e);
}
var o = /* @__PURE__ */ new Set(), s = (e, t = !0) => {
	t ? o.add(e) : o.delete(e);
};
function c(e) {
	if (!e.length) return {
		mean: 0,
		p95: 0,
		max: 0,
		n: 0
	};
	let t = [...e].sort((e, t) => e - t);
	return {
		mean: t.reduce((e, t) => e + t, 0) / t.length,
		p95: t[Math.min(t.length - 1, Math.floor(.95 * t.length))],
		max: t[t.length - 1],
		n: t.length
	};
}
var l = () => performance.now(), u = {
	created: 0,
	lost: 0,
	where: []
};
function d() {
	let e = HTMLCanvasElement.prototype;
	if (e.__odCounted) return;
	e.__odCounted = !0;
	let t = /* @__PURE__ */ new WeakSet(), n = e.getContext;
	e.getContext = function(...e) {
		let r = n.apply(this, e);
		return r && typeof e[0] == "string" && e[0].startsWith("webgl") && !t.has(r) && (t.add(r), u.created++, u.where.push(`${e[0]} ${this.width}x${this.height}${this.classList.contains("maplibregl-canvas") ? " MAP" : ""} ${((/* @__PURE__ */ Error()).stack ?? "").split("\n")[2]?.trim().slice(0, 80) ?? ""}`), this.addEventListener("webglcontextlost", () => {
			u.lost++, console.warn(`perf: WebGL context LOST (${this.width}x${this.height}${this.classList.contains("maplibregl-canvas") ? " MAP" : ""}); created ${u.created}, lost ${u.lost}`);
		})), r;
	};
}
function f(r, i) {
	if (!t() || typeof window > "u") return () => {};
	d(), window.__odGl = u;
	let a = [], s = performance.now(), l = 0, f = -1, p = [];
	window.__odPerf = p;
	let m = () => {
		let e = performance.now();
		a.push(e - s), s = e, l = requestAnimationFrame(m);
	};
	l = requestAnimationFrame(m);
	let h = (t) => {
		let i = r?.getStyle(), s = r ? Object.values(r._listeners ?? {}).reduce((e, t) => e + t.length, 0) : 0, l = [...o].reduce((e, t) => ({
			renderers: e.renderers + 1,
			geometries: e.geometries + t.info.memory.geometries,
			textures: e.textures + t.info.memory.textures,
			programs: e.programs + (t.info.programs?.length ?? 0)
		}), {
			renderers: 0,
			geometries: 0,
			textures: 0,
			programs: 0
		}), d = performance.memory, m = a.splice(0), h = {
			at: t,
			step: f,
			ms: m,
			frame: c(m),
			builds: Object.fromEntries([...n].map(([e, t]) => [e, { ...t }])),
			three: l,
			heapMB: d ? Math.round(d.usedJSHeapSize / 1048576) : null,
			map: i ? {
				sources: Object.keys(i.sources ?? {}).length,
				layers: i.layers?.length ?? 0,
				listeners: s
			} : null,
			vitals: e()
		};
		p.push(h);
		let g = Object.entries(h.builds).map(([e, t]) => `${e} ${t.last.toFixed(1)} ms x${t.count}`).join(", ");
		console.info(`perf ${t}: WebGL contexts created ${u.created}, lost ${u.lost}`), console.info(`perf ${t}: frame mean ${h.frame.mean.toFixed(1)} p95 ${h.frame.p95.toFixed(1)} max ${h.frame.max.toFixed(1)} ms (${h.frame.n}); builds: ${g || "-"}; three: ${l.renderers} renderers, ${l.geometries} geometries, ${l.textures} textures, ${l.programs} programs; heap ${h.heapMB ?? "n/a"} MB; map: ${h.map ? `${h.map.sources} sources, ${h.map.layers} layers, ${h.map.listeners} listeners` : "-"}`);
	}, g = window.setInterval(() => {
		let e = i(), t = f;
		f = e, h(e === t ? "second" : `step ${e + 1}`);
	}, 1e3);
	return () => {
		cancelAnimationFrame(l), window.clearInterval(g);
	};
}
export { l as a, f as c, i, r as n, t as o, a as r, s, c as t };
