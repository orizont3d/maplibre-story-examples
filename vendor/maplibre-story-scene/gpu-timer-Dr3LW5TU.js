import { o as e } from "./perf-nhry_G8k.js";
var t = 120, n = class {
	ext;
	free = [];
	pending = [];
	open = null;
	samples = /* @__PURE__ */ new Map();
	gl;
	constructor(e) {
		this.gl = e, this.ext = e.getExtension("EXT_disjoint_timer_query_webgl2") ?? null;
	}
	get available() {
		return !!this.ext;
	}
	time(e, t) {
		let n = this.gl, r = this.ext;
		if (!r || this.open) return t();
		let i = this.free.pop() ?? n.createQuery();
		if (!i) return t();
		this.open = e, n.beginQuery(r.TIME_ELAPSED_EXT, i);
		try {
			return t();
		} finally {
			n.endQuery(r.TIME_ELAPSED_EXT), this.open = null, this.pending.push({
				name: e,
				q: i
			});
		}
	}
	poll() {
		let e = this.gl, n = this.ext;
		if (!n || !this.pending.length) return 0;
		let r = !!e.getParameter(n.GPU_DISJOINT_EXT), i = 0;
		for (; this.pending.length;) {
			let n = this.pending[0];
			if (!e.getQueryParameter(n.q, e.QUERY_RESULT_AVAILABLE)) break;
			let a = Number(e.getQueryParameter(n.q, e.QUERY_RESULT));
			if (this.pending.shift(), this.free.push(n.q), r) continue;
			let o = this.samples.get(n.name) ?? [];
			o.push(a / 1e6), o.length > t && o.shift(), this.samples.set(n.name, o), i++;
		}
		return i;
	}
	stats() {
		let e = {};
		for (let [t, n] of this.samples) {
			let r = [...n].sort((e, t) => e - t);
			e[t] = {
				mean: r.reduce((e, t) => e + t, 0) / r.length,
				p95: r[Math.min(r.length - 1, Math.floor(.95 * r.length))],
				max: r[r.length - 1],
				n: r.length
			};
		}
		return e;
	}
	dispose() {
		for (let e of [...this.free, ...this.pending.map((e) => e.q)]) this.gl.deleteQuery(e);
		this.free = [], this.pending = [];
	}
}, r = (e) => "gpu: " + Object.entries(e).sort((e, t) => t[1].mean - e[1].mean).map(([e, t]) => `${e} ${t.mean.toFixed(2)} ms (p95 ${t.p95.toFixed(2)})`).join(", "), i = /* @__PURE__ */ new WeakMap(), a = 0;
function o(t, o, s) {
	if (!t || !e() || !("createQuery" in t)) return s();
	let c = i.get(t);
	c || (c = new n(t), i.set(t, c)), c.poll();
	let l = c.time(o, s);
	if (typeof window < "u") {
		let e = c.stats();
		window.__odGpu = e;
		let t = performance.now();
		t - a > 1e3 && Object.keys(e).length && (a = t, console.info(r(e)));
	}
	return l;
}
export { o as t };
