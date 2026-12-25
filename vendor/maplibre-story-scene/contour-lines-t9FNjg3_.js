import { g as e, r as t } from "./fx-BVC9kUCe.js";
import { i as n, n as r, o as i, s as a, t as o } from "./contour-rise-R32EP5e_.js";
import { t as s } from "./maplibre-gl-DSJk2B9l.js";
import { t as c } from "./motion-jNm3kfKg.js";
import { n as l, t as u } from "./anim-clock-CYCznRoQ.js";
import { t as d } from "./valley-Blwrpi50.js";
import { n as f, r as p, t as m } from "./pbf-ek21XMTG.js";
import { t as h } from "./layer-dump-CY1EuHNi.js";
import { t as g } from "./relief-analysis-CC7hveW9.js";
import { t as _ } from "./frame-cap-iHRzfy7X.js";
var v, y, b;
function x(e, t) {
	if (!v) v = t;
	else if (!y) y = t;
	else {
		var n = "var sharedChunk = {}; (" + v + ")(sharedChunk); (" + y + ")(sharedChunk);", r = {};
		v(r), b = t(r), typeof window < "u" && (b.workerUrl = window.URL.createObjectURL(new Blob([n], { type: "text/javascript" })));
	}
}
x(["exports"], (function(e) {
	class t {
		constructor(e, t) {
			this.start = e, this.end = t, this.points = [], this.append = this.append.bind(this), this.prepend = this.prepend.bind(this);
		}
		append(e, t) {
			this.points.push(Math.round(e), Math.round(t));
		}
		prepend(e, t) {
			this.points.splice(0, 0, Math.round(e), Math.round(t));
		}
		lineString() {
			return this.toArray();
		}
		isEmpty() {
			return this.points.length < 2;
		}
		appendFragment(e) {
			this.points.push(...e.points), this.end = e.end;
		}
		toArray() {
			return this.points;
		}
	}
	let n = [
		[],
		[[[1, 2], [0, 1]]],
		[[[2, 1], [1, 2]]],
		[[[2, 1], [0, 1]]],
		[[[1, 0], [2, 1]]],
		[[[1, 2], [0, 1]], [[1, 0], [2, 1]]],
		[[[1, 0], [1, 2]]],
		[[[1, 0], [0, 1]]],
		[[[0, 1], [1, 0]]],
		[[[1, 2], [1, 0]]],
		[[[0, 1], [1, 0]], [[2, 1], [1, 2]]],
		[[[2, 1], [1, 0]]],
		[[[0, 1], [2, 1]]],
		[[[1, 2], [2, 1]]],
		[[[0, 1], [1, 2]]],
		[]
	];
	function r(e, t, n, r) {
		return t = t * 2 + r[0], n = n * 2 + r[1], t + n * (e + 1) * 2;
	}
	function i(e, t, n) {
		return (t - e) / (n - e);
	}
	function a(e, a, o = 4096, s = 1) {
		if (!e) return {};
		let c = o / (a.width - 1), l, u, d, f, p, m, h = {}, g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
		function v(e, t, n) {
			e[0] === 0 ? n(c * (m - 1), c * (p - i(d, t, l))) : e[0] === 2 ? n(c * m, c * (p - i(f, t, u))) : e[1] === 0 ? n(c * (m - i(u, t, l)), c * (p - 1)) : n(c * (m - i(f, t, d)), c * p);
		}
		for (p = 1 - s; p < a.height + s; p++) {
			u = a.get(0, p - 1), f = a.get(0, p);
			let i = Math.min(u, f), o = Math.max(u, f);
			for (m = 1 - s; m < a.width + s; m++) {
				l = u, d = f, u = a.get(m, p - 1), f = a.get(m, p);
				let s = i, c = o;
				if (i = Math.min(u, f), o = Math.max(u, f), isNaN(l) || isNaN(u) || isNaN(f) || isNaN(d)) continue;
				let y = Math.min(s, i), b = Math.max(c, o), x = Math.ceil(y / e) * e, S = Math.floor(b / e) * e;
				for (let i = x; i <= S; i += e) {
					let e = l > i, o = u > i, s = d > i, c = f > i;
					for (let l of n[(e ? 8 : 0) | (o ? 4 : 0) | (c ? 2 : 0) | !!s]) {
						let e = g.get(i);
						e || g.set(i, e = /* @__PURE__ */ new Map());
						let n = _.get(i);
						n || _.set(i, n = /* @__PURE__ */ new Map());
						let o = l[0], s = l[1], c = r(a.width, m, p, o), u = r(a.width, m, p, s), d, f;
						if (d = n.get(c)) {
							if (n.delete(c), f = e.get(u)) {
								if (e.delete(u), d === f) {
									if (v(s, i, d.append), !d.isEmpty()) {
										let e = h[i];
										e || (h[i] = e = []), e.push(d.lineString());
									}
								} else d.appendFragment(f), n.set(d.end = f.end, d);
							} else v(s, i, d.append), n.set(d.end = u, d);
						} else if (d = e.get(u)) e.delete(u), v(o, i, d.prepend), e.set(d.start = c, d);
						else {
							let r = new t(c, u);
							v(o, i, r.append), v(s, i, r.append), e.set(c, r), n.set(u, r);
						}
					}
				}
			}
		}
		for (let [e, t] of g.entries()) {
			let n = null;
			for (let r of t.values()) r.isEmpty() || (n ??= h[e] || (h[e] = []), n.push(r.lineString()));
		}
		return h;
	}
	function o(e, t) {
		var n = {};
		for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
		if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
		return n;
	}
	function s(e, t, n, r) {
		function i(e) {
			return e instanceof n ? e : new n(function(t) {
				t(e);
			});
		}
		return new (n ||= Promise)(function(n, a) {
			function o(e) {
				try {
					c(r.next(e));
				} catch (e) {
					a(e);
				}
			}
			function s(e) {
				try {
					c(r.throw(e));
				} catch (e) {
					a(e);
				}
			}
			function c(e) {
				e.done ? n(e.value) : i(e.value).then(o, s);
			}
			c((r = r.apply(e, t || [])).next());
		});
	}
	function c(e) {
		let t = Object.entries(e);
		return t.sort(([e], [t]) => e < t ? -1 : +(e > t)), t;
	}
	function l(e) {
		return c(e).map(([e, t]) => [e, ...typeof t == "number" ? [t] : t].join("*")).join("~");
	}
	function u(e) {
		return Object.fromEntries(e.split("~").map((e) => e.split("*").map(Number)).map(([e, ...t]) => [e, t]));
	}
	function d(e) {
		var { thresholds: t } = e, n = o(e, ["thresholds"]);
		return c(Object.assign({ thresholds: l(t) }, n)).map(([e, t]) => `${encodeURIComponent(e)}=${encodeURIComponent(t)}`).join("&");
	}
	function f(e) {
		return Object.fromEntries(e.replace(/^.*\?/, "").split("&").map((e) => {
			let t = e.split("=").map(decodeURIComponent), n = t[0], r = t[1];
			switch (n) {
				case "thresholds":
					r = u(r);
					break;
				case "extent":
				case "multiplier":
				case "overzoom":
				case "buffer": r = Number(r);
			}
			return [n, r];
		}));
	}
	function p(e) {
		return c(e).map(([e, t]) => `${encodeURIComponent(e)}=${encodeURIComponent(t)}`).join(",");
	}
	function m(e, t) {
		let { thresholds: n } = e, r = o(e, ["thresholds"]), i = [], a = -Infinity;
		return Object.entries(n).forEach(([e, n]) => {
			let r = Number(e);
			r <= t && r > a && (a = r, i = typeof n == "number" ? [n] : n);
		}), Object.assign({ levels: i }, r);
	}
	function h(e) {
		let t = new ArrayBuffer(e.byteLength);
		return new Uint8Array(t).set(new Uint8Array(e)), t;
	}
	function g(e, t) {
		return e.then((e) => {
			var { data: n } = e, r = o(e, ["data"]);
			let i = n;
			return t && (i = new Float32Array(n.length), i.set(n)), Object.assign(Object.assign({}, r), {
				data: i,
				transferrables: [i.buffer]
			});
		});
	}
	function _(e) {
		return e.then(({ arrayBuffer: e }) => ({
			arrayBuffer: e,
			transferrables: [e]
		}));
	}
	let v = null;
	function y() {
		return v ??= typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") && typeof createImageBitmap == "function", v || !1;
	}
	let b = null;
	function x() {
		if (b == null && (b = !1, y() && typeof VideoFrame < "u")) {
			let e = new OffscreenCanvas(5, 5).getContext("2d", { willReadFrequently: !0 });
			if (e) {
				for (let t = 0; t < 25; t++) {
					let n = t * 4;
					e.fillStyle = `rgb(${n},${n + 1},${n + 2})`, e.fillRect(t % 5, Math.floor(t / 5), 1, 1);
				}
				let t = e.getImageData(0, 0, 5, 5).data;
				for (let e = 0; e < 100; e++) if (e % 4 != 3 && t[e] !== e) {
					b = !0;
					break;
				}
			}
		}
		return b || !1;
	}
	function S(e, t, n) {
		let r = () => {}, i = setTimeout(() => {
			r(/* @__PURE__ */ Error("timed out")), n?.abort();
		}, e);
		C(n, () => {
			r(/* @__PURE__ */ Error("aborted")), clearTimeout(i);
		});
		let a = new Promise((e, t) => {
			r = t;
		});
		return Promise.race([a, t.finally(() => clearTimeout(i))]);
	}
	function C(e, t) {
		t && e?.signal.addEventListener("abort", t);
	}
	function w(e) {
		return !!e?.signal?.aborted;
	}
	function T(e) {
		let [, t, n, r] = /\/\/(\d+)\/(\d+)\/(\d+)/.exec(e) || [];
		return [
			Number(t),
			Number(n),
			Number(r)
		];
	}
	let ee = 0;
	class E {
		constructor(e = 100) {
			this.size = () => this.items.size, this.get = (e, t, n) => {
				let r = this.items.get(e);
				if (r) r.lastUsed = ++ee, r.waiting++;
				else {
					let n = new AbortController();
					r = {
						abortController: n,
						item: t(e, n),
						lastUsed: ++ee,
						waiting: 1
					}, this.items.set(e, r), this.prune();
				}
				let i = this.items, a = r.item.then((e) => e, (t) => (i.delete(e), Promise.reject(t))), o = !1;
				return C(n, () => {
					var t;
					r && r.abortController && !o && (o = !0, --r.waiting <= 0 && ((t = r.abortController) == null || t.abort(), i.delete(e)));
				}), a;
			}, this.clear = () => this.items.clear(), this.maxSize = e, this.items = /* @__PURE__ */ new Map();
		}
		prune() {
			if (this.items.size > this.maxSize) {
				let e, t = Infinity;
				this.items.forEach((n, r) => {
					n.lastUsed < t && (t = n.lastUsed, e = r);
				}), e !== void 0 && this.items.delete(e);
			}
		}
	}
	let D, O, k, A;
	function j(e, t, n) {
		return s(this, void 0, void 0, function* () {
			let r = yield createImageBitmap(e);
			return w(n) ? null : M(r, t);
		});
	}
	function M(e, t) {
		return D || (D = new OffscreenCanvas(e.width, e.height), O = D.getContext("2d", { willReadFrequently: !0 })), I(e, t, D, O);
	}
	function te(e, t, n) {
		return s(this, void 0, void 0, function* () {
			let r = yield createImageBitmap(e);
			if (w(n)) return null;
			let i = new VideoFrame(r, { timestamp: 0 });
			try {
				if (!((i?.format)?.startsWith("BGR") || (i?.format)?.startsWith("RGB"))) throw Error(`Unrecognized format: ${i?.format}`);
				let e = (i?.format)?.startsWith("BGR"), n = i.allocationSize(), a = new Uint8ClampedArray(n);
				if (yield i.copyTo(a), e) for (let e = 0; e < a.length; e += 4) {
					let t = a[e];
					a[e] = a[e + 2], a[e + 2] = t;
				}
				return L(r.width, r.height, t, a);
			} catch {
				return w(n) ? null : M(r, t);
			} finally {
				i.close();
			}
		});
	}
	function N(e, t, n) {
		return s(this, void 0, void 0, function* () {
			k || (k = document.createElement("canvas"), A = k.getContext("2d", { willReadFrequently: !0 }));
			let r = new Image();
			return C(n, () => r.src = ""), I(yield new Promise((t, i) => {
				r.onload = () => {
					w(n) || t(r), URL.revokeObjectURL(r.src), r.onload = null;
				}, r.onerror = () => i(/* @__PURE__ */ Error("Could not load image.")), r.src = e.size ? URL.createObjectURL(e) : "";
			}), t, k, A);
		});
	}
	function ne(e, t, n) {
		return self.actor.send("decodeImage", [], n, void 0, e, t);
	}
	function P() {
		return typeof WorkerGlobalScope < "u" && typeof self < "u" && self instanceof WorkerGlobalScope;
	}
	let F = x() ? te : y() ? j : P() ? ne : N;
	function I(e, t, n, r) {
		if (n.width = e.width, n.height = e.height, !r) throw Error("failed to get context");
		r.drawImage(e, 0, 0, e.width, e.height);
		let i = r.getImageData(0, 0, e.width, e.height).data;
		return L(e.width, e.height, t, i);
	}
	function L(e, t, n, r) {
		let i = n === "mapbox" ? (e, t, n) => -1e4 + (e * 256 * 256 + t * 256 + n) * .1 : (e, t, n) => e * 256 + t + n / 256 - 32768, a = new Float32Array(e * t);
		for (let e = 0; e < r.length; e += 4) a[e / 4] = i(r[e], r[e + 1], r[e + 2]);
		return {
			width: e,
			height: t,
			data: a
		};
	}
	function re(e) {
		return !isNaN(e) && e >= -12e3 && e <= 9e3;
	}
	class R {
		constructor(e, t, n) {
			this.split = (e, t, n) => {
				if (e === 0) return this;
				let r = 1 << e, i = t * this.width / r, a = n * this.height / r;
				return new R(this.width / r, this.height / r, (e, t) => this.get(e + i, t + a));
			}, this.subsamplePixelCenters = (e) => {
				let t = (e, t, n) => isNaN(e) ? t : isNaN(t) ? e : e + (t - e) * n;
				if (e <= 1) return this;
				let n = .5 - 1 / (2 * e);
				return new R(this.width * e, this.height * e, (r, i) => {
					let a = r / e - n, o = i / e - n, s = Math.floor(a), c = Math.floor(o), l = this.get(s, c), u = this.get(s + 1, c), d = this.get(s, c + 1), f = this.get(s + 1, c + 1), p = a - s, m = o - c, h = t(l, u, p), g = t(d, f, p);
					return t(h, g, m);
				});
			}, this.averagePixelCentersToGrid = (e = 1) => new R(this.width + 1, this.height + 1, (t, n) => {
				let r = 0, i = 0, a = 0;
				for (let o = t - e; o < t + e; o++) for (let t = n - e; t < n + e; t++) isNaN(a = this.get(o, t)) || (i++, r += a);
				return i === 0 ? NaN : r / i;
			}), this.scaleElevation = (e) => e === 1 ? this : new R(this.width, this.height, (t, n) => this.get(t, n) * e), this.materialize = (e = 2) => {
				let t = this.width + 2 * e, n = new Float32Array(t * (this.height + 2 * e)), r = 0;
				for (let t = -e; t < this.height + e; t++) for (let i = -e; i < this.width + e; i++) n[r++] = this.get(i, t);
				return new R(this.width, this.height, (r, i) => n[(i + e) * t + r + e]);
			}, this.get = n, this.width = e, this.height = t;
		}
		static fromRawDem(e) {
			return new R(e.width, e.height, (t, n) => {
				let r = e.data[n * e.width + t];
				return re(r) ? r : NaN;
			});
		}
		static combineNeighbors(e) {
			if (e.length !== 9) throw Error("Must include a tile plus 8 neighbors");
			let t = e[4];
			if (!t) return;
			let n = t.width, r = t.height;
			return new R(n, r, (t, i) => {
				let a = 0;
				i < 0 ? i += r : i < r ? a += 3 : (i -= r, a += 6), t < 0 ? t += n : t < n ? a += 1 : (t -= n, a += 2);
				let o = e[a];
				return o ? o.get(t, i) : NaN;
			});
		}
	}
	let z = 4294967296, B = 1 / z, V = typeof TextDecoder > "u" ? null : new TextDecoder("utf-8");
	class H {
		constructor(e = /* @__PURE__ */ new Uint8Array(16)) {
			this.buf = ArrayBuffer.isView(e) ? e : new Uint8Array(e), this.dataView = new DataView(this.buf.buffer), this.pos = 0, this.type = 0, this.length = this.buf.length;
		}
		readFields(e, t, n = this.length) {
			for (; this.pos < n;) {
				let n = this.readVarint(), r = n >> 3, i = this.pos;
				this.type = n & 7, e(r, t, this), this.pos === i && this.skip(n);
			}
			return t;
		}
		readMessage(e, t) {
			return this.readFields(e, t, this.readVarint() + this.pos);
		}
		readFixed32() {
			let e = this.dataView.getUint32(this.pos, !0);
			return this.pos += 4, e;
		}
		readSFixed32() {
			let e = this.dataView.getInt32(this.pos, !0);
			return this.pos += 4, e;
		}
		readFixed64() {
			let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getUint32(this.pos + 4, !0) * z;
			return this.pos += 8, e;
		}
		readSFixed64() {
			let e = this.dataView.getUint32(this.pos, !0) + this.dataView.getInt32(this.pos + 4, !0) * z;
			return this.pos += 8, e;
		}
		readFloat() {
			let e = this.dataView.getFloat32(this.pos, !0);
			return this.pos += 4, e;
		}
		readDouble() {
			let e = this.dataView.getFloat64(this.pos, !0);
			return this.pos += 8, e;
		}
		readVarint(e) {
			let t = this.buf, n, r;
			return r = t[this.pos++], n = r & 127, r < 128 || (r = t[this.pos++], n |= (r & 127) << 7, r < 128) || (r = t[this.pos++], n |= (r & 127) << 14, r < 128) || (r = t[this.pos++], n |= (r & 127) << 21, r < 128) ? n : (r = t[this.pos], n |= (r & 15) << 28, ie(n, e, this));
		}
		readVarint64() {
			return this.readVarint(!0);
		}
		readSVarint() {
			let e = this.readVarint();
			return e % 2 == 1 ? (e + 1) / -2 : e / 2;
		}
		readBoolean() {
			return !!this.readVarint();
		}
		readString() {
			let e = this.readVarint() + this.pos, t = this.pos;
			return this.pos = e, e - t >= 12 && V ? V.decode(this.buf.subarray(t, e)) : ue(this.buf, t, e);
		}
		readBytes() {
			let e = this.readVarint() + this.pos, t = this.buf.subarray(this.pos, e);
			return this.pos = e, t;
		}
		readPackedVarint(e = [], t) {
			let n = this.readPackedEnd();
			for (; this.pos < n;) e.push(this.readVarint(t));
			return e;
		}
		readPackedSVarint(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readSVarint());
			return e;
		}
		readPackedBoolean(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readBoolean());
			return e;
		}
		readPackedFloat(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readFloat());
			return e;
		}
		readPackedDouble(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readDouble());
			return e;
		}
		readPackedFixed32(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readFixed32());
			return e;
		}
		readPackedSFixed32(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readSFixed32());
			return e;
		}
		readPackedFixed64(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readFixed64());
			return e;
		}
		readPackedSFixed64(e = []) {
			let t = this.readPackedEnd();
			for (; this.pos < t;) e.push(this.readSFixed64());
			return e;
		}
		readPackedEnd() {
			return this.type === 2 ? this.readVarint() + this.pos : this.pos + 1;
		}
		skip(e) {
			let t = e & 7;
			if (t === 0) for (; this.buf[this.pos++] > 127;);
			else if (t === 2) this.pos = this.readVarint() + this.pos;
			else if (t === 5) this.pos += 4;
			else if (t === 1) this.pos += 8;
			else throw Error(`Unimplemented type: ${t}`);
		}
		writeTag(e, t) {
			this.writeVarint(e << 3 | t);
		}
		realloc(e) {
			let t = this.length || 16;
			for (; t < this.pos + e;) t *= 2;
			if (t !== this.length) {
				let e = new Uint8Array(t);
				e.set(this.buf), this.buf = e, this.dataView = new DataView(e.buffer), this.length = t;
			}
		}
		finish() {
			return this.length = this.pos, this.pos = 0, this.buf.subarray(0, this.length);
		}
		writeFixed32(e) {
			this.realloc(4), this.dataView.setInt32(this.pos, e, !0), this.pos += 4;
		}
		writeSFixed32(e) {
			this.realloc(4), this.dataView.setInt32(this.pos, e, !0), this.pos += 4;
		}
		writeFixed64(e) {
			this.realloc(8), this.dataView.setInt32(this.pos, e & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(e * B), !0), this.pos += 8;
		}
		writeSFixed64(e) {
			this.realloc(8), this.dataView.setInt32(this.pos, e & -1, !0), this.dataView.setInt32(this.pos + 4, Math.floor(e * B), !0), this.pos += 8;
		}
		writeVarint(e) {
			e = +e || 0, e > 268435455 || e < 0 ? oe(e, this) : (this.realloc(4), this.buf[this.pos++] = e & 127 | (e > 127 ? 128 : 0), !(e <= 127) && (this.buf[this.pos++] = (e >>>= 7) & 127 | (e > 127 ? 128 : 0), !(e <= 127) && (this.buf[this.pos++] = (e >>>= 7) & 127 | (e > 127 ? 128 : 0), !(e <= 127) && (this.buf[this.pos++] = e >>> 7 & 127))));
		}
		writeSVarint(e) {
			this.writeVarint(e < 0 ? -e * 2 - 1 : e * 2);
		}
		writeBoolean(e) {
			this.writeVarint(+e);
		}
		writeString(e) {
			e = String(e), this.realloc(e.length * 4), this.pos++;
			let t = this.pos;
			this.pos = de(this.buf, e, this.pos);
			let n = this.pos - t;
			n >= 128 && U(t, n, this), this.pos = t - 1, this.writeVarint(n), this.pos += n;
		}
		writeFloat(e) {
			this.realloc(4), this.dataView.setFloat32(this.pos, e, !0), this.pos += 4;
		}
		writeDouble(e) {
			this.realloc(8), this.dataView.setFloat64(this.pos, e, !0), this.pos += 8;
		}
		writeBytes(e) {
			let t = e.length;
			this.writeVarint(t), this.realloc(t);
			for (let n = 0; n < t; n++) this.buf[this.pos++] = e[n];
		}
		writeRawMessage(e, t) {
			this.pos++;
			let n = this.pos;
			e(t, this);
			let r = this.pos - n;
			r >= 128 && U(n, r, this), this.pos = n - 1, this.writeVarint(r), this.pos += r;
		}
		writeMessage(e, t, n) {
			this.writeTag(e, 2), this.writeRawMessage(t, n);
		}
		writePackedVarint(e, t) {
			t.length && this.writeMessage(e, W, t);
		}
		writePackedSVarint(e, t) {
			t.length && this.writeMessage(e, G, t);
		}
		writePackedBoolean(e, t) {
			t.length && this.writeMessage(e, J, t);
		}
		writePackedFloat(e, t) {
			t.length && this.writeMessage(e, K, t);
		}
		writePackedDouble(e, t) {
			t.length && this.writeMessage(e, q, t);
		}
		writePackedFixed32(e, t) {
			t.length && this.writeMessage(e, Y, t);
		}
		writePackedSFixed32(e, t) {
			t.length && this.writeMessage(e, X, t);
		}
		writePackedFixed64(e, t) {
			t.length && this.writeMessage(e, le, t);
		}
		writePackedSFixed64(e, t) {
			t.length && this.writeMessage(e, Z, t);
		}
		writeBytesField(e, t) {
			this.writeTag(e, 2), this.writeBytes(t);
		}
		writeFixed32Field(e, t) {
			this.writeTag(e, 5), this.writeFixed32(t);
		}
		writeSFixed32Field(e, t) {
			this.writeTag(e, 5), this.writeSFixed32(t);
		}
		writeFixed64Field(e, t) {
			this.writeTag(e, 1), this.writeFixed64(t);
		}
		writeSFixed64Field(e, t) {
			this.writeTag(e, 1), this.writeSFixed64(t);
		}
		writeVarintField(e, t) {
			this.writeTag(e, 0), this.writeVarint(t);
		}
		writeSVarintField(e, t) {
			this.writeTag(e, 0), this.writeSVarint(t);
		}
		writeStringField(e, t) {
			this.writeTag(e, 2), this.writeString(t);
		}
		writeFloatField(e, t) {
			this.writeTag(e, 5), this.writeFloat(t);
		}
		writeDoubleField(e, t) {
			this.writeTag(e, 1), this.writeDouble(t);
		}
		writeBooleanField(e, t) {
			this.writeVarintField(e, +t);
		}
	}
	function ie(e, t, n) {
		let r = n.buf, i, a;
		if (a = r[n.pos++], i = (a & 112) >> 4, a < 128 || (a = r[n.pos++], i |= (a & 127) << 3, a < 128) || (a = r[n.pos++], i |= (a & 127) << 10, a < 128) || (a = r[n.pos++], i |= (a & 127) << 17, a < 128) || (a = r[n.pos++], i |= (a & 127) << 24, a < 128) || (a = r[n.pos++], i |= (a & 1) << 31, a < 128)) return ae(e, i, t);
		throw Error("Expected varint not more than 10 bytes");
	}
	function ae(e, t, n) {
		return n ? t * 4294967296 + (e >>> 0) : (t >>> 0) * 4294967296 + (e >>> 0);
	}
	function oe(e, t) {
		let n, r;
		if (e >= 0 ? (n = e % 4294967296 | 0, r = e / 4294967296 | 0) : (n = ~(-e % 4294967296), r = ~(-e / 4294967296), n ^ 4294967295 ? n = n + 1 | 0 : (n = 0, r = r + 1 | 0)), e >= 0x10000000000000000 || e < -0x10000000000000000) throw Error("Given varint doesn't fit into 10 bytes");
		t.realloc(10), se(n, r, t), ce(r, t);
	}
	function se(e, t, n) {
		n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos++] = e & 127 | 128, e >>>= 7, n.buf[n.pos] = e & 127;
	}
	function ce(e, t) {
		let n = (e & 7) << 4;
		t.buf[t.pos++] |= n | ((e >>>= 3) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127 | ((e >>>= 7) ? 128 : 0), e && (t.buf[t.pos++] = e & 127)))));
	}
	function U(e, t, n) {
		let r = t <= 16383 ? 1 : t <= 2097151 ? 2 : t <= 268435455 ? 3 : Math.floor(Math.log(t) / (Math.LN2 * 7));
		n.realloc(r);
		for (let t = n.pos - 1; t >= e; t--) n.buf[t + r] = n.buf[t];
	}
	function W(e, t) {
		for (let n = 0; n < e.length; n++) t.writeVarint(e[n]);
	}
	function G(e, t) {
		for (let n = 0; n < e.length; n++) t.writeSVarint(e[n]);
	}
	function K(e, t) {
		for (let n = 0; n < e.length; n++) t.writeFloat(e[n]);
	}
	function q(e, t) {
		for (let n = 0; n < e.length; n++) t.writeDouble(e[n]);
	}
	function J(e, t) {
		for (let n = 0; n < e.length; n++) t.writeBoolean(e[n]);
	}
	function Y(e, t) {
		for (let n = 0; n < e.length; n++) t.writeFixed32(e[n]);
	}
	function X(e, t) {
		for (let n = 0; n < e.length; n++) t.writeSFixed32(e[n]);
	}
	function le(e, t) {
		for (let n = 0; n < e.length; n++) t.writeFixed64(e[n]);
	}
	function Z(e, t) {
		for (let n = 0; n < e.length; n++) t.writeSFixed64(e[n]);
	}
	function ue(e, t, n) {
		let r = "", i = t;
		for (; i < n;) {
			let t = e[i], a = null, o = t > 239 ? 4 : t > 223 ? 3 : t > 191 ? 2 : 1;
			if (i + o > n) break;
			let s, c, l;
			o === 1 ? t < 128 && (a = t) : o === 2 ? (s = e[i + 1], (s & 192) == 128 && (a = (t & 31) << 6 | s & 63, a <= 127 && (a = null))) : o === 3 ? (s = e[i + 1], c = e[i + 2], (s & 192) == 128 && (c & 192) == 128 && (a = (t & 15) << 12 | (s & 63) << 6 | c & 63, (a <= 2047 || a >= 55296 && a <= 57343) && (a = null))) : o === 4 && (s = e[i + 1], c = e[i + 2], l = e[i + 3], (s & 192) == 128 && (c & 192) == 128 && (l & 192) == 128 && (a = (t & 15) << 18 | (s & 63) << 12 | (c & 63) << 6 | l & 63, (a <= 65535 || a >= 1114112) && (a = null))), a === null ? (a = 65533, o = 1) : a > 65535 && (a -= 65536, r += String.fromCharCode(a >>> 10 & 1023 | 55296), a = 56320 | a & 1023), r += String.fromCharCode(a), i += o;
		}
		return r;
	}
	function de(e, t, n) {
		for (let r = 0, i, a; r < t.length; r++) {
			if (i = t.charCodeAt(r), i > 55295 && i < 57344) {
				if (a) {
					if (i < 56320) {
						e[n++] = 239, e[n++] = 191, e[n++] = 189, a = i;
						continue;
					}
					i = a - 55296 << 10 | i - 56320 | 65536, a = null;
				} else {
					i > 56319 || r + 1 === t.length ? (e[n++] = 239, e[n++] = 191, e[n++] = 189) : a = i;
					continue;
				}
			} else a &&= (e[n++] = 239, e[n++] = 191, e[n++] = 189, null);
			i < 128 ? e[n++] = i : (i < 2048 ? e[n++] = i >> 6 | 192 : (i < 65536 ? e[n++] = i >> 12 | 224 : (e[n++] = i >> 18 | 240, e[n++] = i >> 12 & 63 | 128), e[n++] = i >> 6 & 63 | 128), e[n++] = i & 63 | 128);
		}
		return n;
	}
	var Q;
	(function(e) {
		e[e.UNKNOWN = 0] = "UNKNOWN", e[e.POINT = 1] = "POINT", e[e.LINESTRING = 2] = "LINESTRING", e[e.POLYGON = 3] = "POLYGON";
	})(Q ||= {});
	function fe(e) {
		let t = new H();
		for (let n in e.layers) {
			let r = e.layers[n];
			r.extent ||= e.extent, t.writeMessage(3, pe, Object.assign(Object.assign({}, r), { id: n }));
		}
		return t.finish();
	}
	function pe(e, t) {
		if (!t) throw Error("pbf undefined");
		t.writeStringField(1, e.id || "");
		let n = {
			keys: [],
			values: [],
			keycache: {},
			valuecache: {}
		};
		for (let r of e.features) n.feature = r, t.writeMessage(2, me, n);
		for (let e of n.keys) t.writeStringField(3, e);
		for (let e of n.values) t.writeMessage(4, ye, e);
		t.writeVarintField(5, e.extent || 4096), t.writeVarintField(15, 2);
	}
	function me(e, t) {
		let n = e.feature;
		if (!n || !t) throw Error();
		t.writeMessage(2, he, e), t.writeVarintField(3, n.type), t.writeMessage(4, ve, n);
	}
	function he(e, t) {
		let n = e.feature;
		if (!n || !t) throw Error();
		let r = e.keys, i = e.values, a = e.keycache, o = e.valuecache;
		for (let e in n.properties) {
			let s = n.properties[e], c = a[e];
			if (s === null) continue;
			c === void 0 && (r.push(e), c = r.length - 1, a[e] = c), t.writeVarint(c);
			let l = typeof s;
			l !== "string" && l !== "boolean" && l !== "number" && (s = JSON.stringify(s));
			let u = `${l}:${s}`, d = o[u];
			d === void 0 && (i.push(s), d = i.length - 1, o[u] = d), t.writeVarint(d);
		}
	}
	function ge(e, t) {
		return (t << 3) + (e & 7);
	}
	function _e(e) {
		return e << 1 ^ e >> 31;
	}
	function ve(e, t) {
		if (!t) throw Error();
		let n = e.geometry, r = e.type, i = 0, a = 0;
		for (let e of n) {
			let n = 1;
			r === Q.POINT && (n = e.length / 2), t.writeVarint(ge(1, n));
			let o = e.length / 2, s = r === Q.POLYGON ? o - 1 : o;
			for (let n = 0; n < s; n++) {
				n === 1 && r !== 1 && t.writeVarint(ge(2, s - 1));
				let o = e[n * 2] - i, c = e[n * 2 + 1] - a;
				t.writeVarint(_e(o)), t.writeVarint(_e(c)), i += o, a += c;
			}
			r === Q.POLYGON && t.writeVarint(ge(7, 1));
		}
	}
	function ye(e, t) {
		if (!t) throw Error();
		typeof e == "string" ? t.writeStringField(1, e) : typeof e == "boolean" ? t.writeBooleanField(7, e) : typeof e == "number" && (e % 1 == 0 ? e < 0 ? t.writeSVarintField(6, e) : t.writeVarintField(5, e) : t.writeDoubleField(3, e));
	}
	let $ = typeof performance < "u" ? performance : void 0, be = $ ? $.timeOrigin || (/* @__PURE__ */ new Date()).getTime() - $.now() : (/* @__PURE__ */ new Date()).getTime();
	function xe(e) {
		return JSON.parse(JSON.stringify(($?.getEntriesByName)?.call($, e) || []));
	}
	function Se() {
		return $ ? $.now() : (/* @__PURE__ */ new Date()).getTime();
	}
	function Ce(e) {
		let t = [];
		for (let n of e) t.push(...n);
		return t;
	}
	class we {
		constructor(e) {
			this.marks = {}, this.urls = [], this.fetched = [], this.resources = [], this.tilesFetched = 0, this.timeOrigin = be, this.finish = (e) => {
				this.markFinish();
				let t = (e) => {
					let t = this.marks[e] || [], n = Math.max(...t.map((e) => Math.max(...e))), r = Math.min(...t.map((e) => Math.min(...e)));
					return Number.isFinite(n) ? n - r : void 0;
				}, n = t("main") || 0, r = t("fetch"), i = t("decode"), a = t("isoline");
				return {
					url: e,
					tilesUsed: this.tilesFetched,
					origin: this.timeOrigin,
					marks: this.marks,
					resources: [...this.resources, ...Ce(this.fetched.map(xe))],
					duration: n,
					fetch: r,
					decode: i,
					process: a,
					wait: n - (r || 0) - (i || 0) - (a || 0)
				};
			}, this.error = (e) => Object.assign(Object.assign({}, this.finish(e)), { error: !0 }), this.marker = (e) => {
				var t;
				this.marks[e] || (this.marks[e] = []);
				let n = [Se()];
				return (t = this.marks[e]) == null || t.push(n), () => n.push(Se());
			}, this.useTile = (e) => {
				this.urls.indexOf(e) < 0 && (this.urls.push(e), this.tilesFetched++);
			}, this.fetchTile = (e) => {
				this.fetched.indexOf(e) < 0 && this.fetched.push(e);
			}, this.addAll = (e) => {
				this.tilesFetched += e.tilesUsed;
				let t = e.origin - this.timeOrigin;
				for (let n in e.marks) {
					let r = n;
					(this.marks[r] || (this.marks[r] = [])).push(...e.marks[r]?.map((e) => e.map((e) => e + t)) || []);
				}
				this.resources.push(...e.resources.map((e) => Ee(e, t)));
			}, this.markFinish = this.marker(e);
		}
	}
	let Te = /(Start$|End$|^start|^end)/;
	function Ee(e, t) {
		let n = {};
		for (let r in e) n[r] = e[r] !== 0 && Te.test(r) ? Number(e[r]) + t : e[r];
		return n;
	}
	let De = (e, t) => s(void 0, void 0, void 0, function* () {
		let n = { signal: t.signal }, r = yield fetch(e, n);
		if (!r.ok) throw Error(`Bad response: ${r.status} for ${e}`);
		return {
			data: yield r.blob(),
			expires: r.headers.get("expires") || void 0,
			cacheControl: r.headers.get("cache-control") || void 0
		};
	});
	class Oe {
		constructor(e) {
			this.loaded = Promise.resolve(), this.fetchAndParseTile = (e, t, n, r, i) => {
				let a = this, o = this.demUrlPattern.replace("{z}", e.toString()).replace("{x}", t.toString()).replace("{y}", n.toString());
				return i?.useTile(o), this.parsedCache.get(o, (r, o) => s(this, void 0, void 0, function* () {
					let r = yield a.fetchTile(e, t, n, o, i);
					if (w(o)) throw Error("canceled");
					let s = a.decodeImage(r.data, a.encoding, o), c = i?.marker("decode"), l = yield s;
					return c?.(), l;
				}), r);
			}, this.tileCache = new E(e.cacheSize), this.parsedCache = new E(e.cacheSize), this.contourCache = new E(e.cacheSize), this.timeoutMs = e.timeoutMs, this.demUrlPattern = e.demUrlPattern, this.encoding = e.encoding, this.maxzoom = e.maxzoom, this.decodeImage = e.decodeImage || F, this.getTile = e.getTile || De;
		}
		fetchTile(e, t, n, r, i) {
			let a = this.demUrlPattern.replace("{z}", e.toString()).replace("{x}", t.toString()).replace("{y}", n.toString());
			return i?.useTile(a), this.tileCache.get(a, (e, t) => {
				i?.fetchTile(a);
				let n = i?.marker("fetch");
				return S(this.timeoutMs, this.getTile(a, t).finally(() => n?.()), t);
			}, r);
		}
		fetchDem(e, t, n, r, i, a) {
			return s(this, void 0, void 0, function* () {
				let o = Math.max(0, Math.min(e - (r.overzoom || 0), this.maxzoom)), s = e - o, c = 1 << s, l = Math.floor(t / c), u = Math.floor(n / c), d = yield this.fetchAndParseTile(o, l, u, i, a);
				return R.fromRawDem(d).split(s, t % c, n % c);
			});
		}
		fetchContourTile(e, t, n, r, i, o) {
			let { levels: c, multiplier: l = 1, buffer: u = 1, extent: d = 4096, contourLayer: f = "contours", elevationKey: m = "ele", levelKey: g = "level", subsampleBelow: _ = 100 } = r;
			if (!c || c.length === 0) return Promise.resolve({ arrayBuffer: /* @__PURE__ */ new ArrayBuffer(0) });
			let v = [
				e,
				t,
				n,
				p(r)
			].join("/");
			return this.contourCache.get(v, (i, p) => s(this, void 0, void 0, function* () {
				let i = 1 << e, s = [];
				for (let a = n - 1; a <= n + 1; a++) for (let n = t - 1; n <= t + 1; n++) s.push(a < 0 || a >= i ? void 0 : this.fetchDem(e, (n + i) % i, a, r, p, o));
				let h = yield Promise.all(s), v = R.combineNeighbors(h);
				if (!v || w(p)) return { arrayBuffer: (/* @__PURE__ */ new Uint8Array()).buffer };
				let y = o?.marker("isoline");
				if (v.width >= _) v = v.materialize(2);
				else for (; v.width < _;) v = v.subsamplePixelCenters(2).materialize(2);
				v = v.averagePixelCentersToGrid().scaleElevation(l).materialize(1);
				let b = a(c[0], v, d, u);
				y?.();
				let x = fe({
					extent: d,
					layers: { [f]: { features: Object.entries(b).map(([e, t]) => {
						let n = Number(e);
						return {
							type: Q.LINESTRING,
							geometry: t,
							properties: {
								[m]: n,
								[g]: Math.max(...c.map((e, t) => n % e === 0 ? t : 0))
							}
						};
					}) } }
				});
				return y?.(), { arrayBuffer: x.slice().buffer };
			}), i).then(({ arrayBuffer: e }) => ({ arrayBuffer: h(e) }));
		}
	}
	let ke = 0;
	class Ae {
		constructor(e, t, n = 2e4) {
			this.callbacks = {}, this.cancels = {}, this.dest = e, this.timeoutMs = n, this.dest.onmessage = (e) => s(this, [e], void 0, function* ({ data: e }) {
				let n = e;
				if (n.type === "cancel") {
					let e = this.cancels[n.id];
					delete this.cancels[n.id], e?.abort();
				} else if (n.type === "response") {
					let e = this.callbacks[n.id];
					delete this.callbacks[n.id], e && e(n.error ? Error(n.error) : void 0, n.response, n.timings);
				} else if (n.type === "request") {
					let e = new we("worker"), r = t[n.name], i = new AbortController(), a = r.apply(r, [
						...n.args,
						i,
						e
					]), o = `${n.name}_${n.id}`;
					if (n.id && a) {
						this.cancels[n.id] = i;
						try {
							let t = yield a, r = t?.transferrables;
							this.postMessage({
								id: n.id,
								type: "response",
								response: t,
								timings: e.finish(o)
							}, r);
						} catch (t) {
							this.postMessage({
								id: n.id,
								type: "response",
								error: t?.toString() || "error",
								timings: e.finish(o)
							});
						}
						delete this.cancels[n.id];
					}
				}
			});
		}
		postMessage(e, t) {
			this.dest.postMessage(e, t || []);
		}
		send(e, t, n, r, ...i) {
			let a = ++ke, o = new Promise((n, o) => {
				this.postMessage({
					id: a,
					type: "request",
					name: e,
					args: i
				}, t), this.callbacks[a] = (e, t, i) => {
					r?.addAll(i), e ? o(e) : n(t);
				};
			});
			return C(n, () => {
				delete this.callbacks[a], this.postMessage({
					id: a,
					type: "cancel"
				});
			}), S(this.timeoutMs, o, n);
		}
	}
	e.A = Ae, e.H = R, e.L = Oe, e.T = we, e._ = s, e.a = T, e.b = f, e.c = L, e.d = F, e.e = d, e.f = a, e.g = m, e.h = _, e.p = g;
})), x(["./shared"], (function(e) {
	let t = (e) => Promise.reject(/* @__PURE__ */ Error(`No manager registered for ${e}`));
	class n {
		constructor() {
			this.managers = {}, this.init = (t, n) => (this.managers[t.managerId] = new e.L(t), Promise.resolve()), this.fetchTile = (e, n, r, i, a, o) => this.managers[e]?.fetchTile(n, r, i, a, o) || t(e), this.fetchAndParseTile = (n, r, i, a, o, s) => e.p(this.managers[n]?.fetchAndParseTile(r, i, a, o, s) || t(n), !0), this.fetchContourTile = (n, r, i, a, o, s, c) => e.h(this.managers[n]?.fetchContourTile(r, i, a, o, s, c) || t(n));
		}
	}
	let r = typeof self < "u" ? self : typeof window < "u" ? window : global;
	r.actor = new e.A(r, new n());
})), x(["./shared"], (function(e) {
	let t = { workerUrl: "" }, n, r = 0;
	class i {
		constructor() {
			this.decodeImage = (t, n, r) => e.p(e.d(t, n, r), !1);
		}
	}
	function a() {
		if (!n) {
			let r = new Worker(t.workerUrl), a = new i();
			n = new e.A(r, a);
		}
		return n;
	}
	class o {
		constructor(e) {
			this.fetchTile = (e, t, n, r, i) => this.actor.send("fetchTile", [], r, i, this.managerId, e, t, n), this.fetchAndParseTile = (e, t, n, r, i) => this.actor.send("fetchAndParseTile", [], r, i, this.managerId, e, t, n), this.fetchContourTile = (e, t, n, r, i, a) => this.actor.send("fetchContourTile", [], i, a, this.managerId, e, t, n, r);
			let t = this.managerId = ++r;
			this.actor = e.actor || a(), this.loaded = this.actor.send("init", [], new AbortController(), void 0, Object.assign(Object.assign({}, e), { managerId: t }));
		}
	}
	Blob.prototype.arrayBuffer || (Blob.prototype.arrayBuffer = function() {
		return new Promise((e, t) => {
			let n = new FileReader();
			n.onload = (t) => e(t.target?.result), n.onerror = t, n.readAsArrayBuffer(this);
		});
	});
	let s = (e) => (t, n) => {
		if (n instanceof AbortController) return e(t, n);
		{
			let r = new AbortController();
			return e(t, r).then((e) => n(void 0, e.data, e.cacheControl, e.expires), (e) => n(e)).catch((e) => n(e)), { cancel: () => r.abort() };
		}
	}, c = /* @__PURE__ */ new Set();
	class l {
		constructor({ url: t, cacheSize: n = 100, id: r = "dem", encoding: i = "terrarium", maxzoom: a = 12, worker: l = !0, timeoutMs: u = 1e4, actor: d }) {
			this.timingCallbacks = [], this.onTiming = (e) => {
				this.timingCallbacks.push(e);
			}, this.setupMaplibre = (e) => {
				e.addProtocol(this.sharedDemProtocolId, this.sharedDemProtocol), e.addProtocol(this.contourProtocolId, this.contourProtocol);
			}, this.sharedDemProtocolV4 = (t, n) => e._(this, void 0, void 0, function* () {
				let [r, i, a] = e.a(t.url), o = new e.T("main"), s;
				try {
					let e = yield this.manager.fetchTile(r, i, a, n, o);
					return s = o.finish(t.url), {
						data: yield e.data.arrayBuffer(),
						cacheControl: e.cacheControl,
						expires: e.expires
					};
				} catch (e) {
					throw s = o.error(t.url), e;
				} finally {
					this.timingCallbacks.forEach((e) => e(s));
				}
			}), this.contourProtocolV4 = (t, n) => e._(this, void 0, void 0, function* () {
				let r = new e.T("main"), i;
				try {
					let [a, o, s] = e.a(t.url), c = e.b(t.url), l = yield this.manager.fetchContourTile(a, o, s, e.g(c, a), n, r);
					return i = r.finish(t.url), { data: l.arrayBuffer };
				} catch (e) {
					throw i = r.error(t.url), e;
				} finally {
					this.timingCallbacks.forEach((e) => e(i));
				}
			}), this.contourProtocol = s(this.contourProtocolV4), this.sharedDemProtocol = s(this.sharedDemProtocolV4), this.contourProtocolUrl = (t) => `${this.contourProtocolUrlBase}?${e.e(t)}`;
			let f = r, p = 1;
			for (; c.has(f);) f = r + p++;
			c.add(f), this.sharedDemProtocolId = `${f}-shared`, this.contourProtocolId = `${f}-contour`, this.sharedDemProtocolUrl = `${this.sharedDemProtocolId}://{z}/{x}/{y}`, this.contourProtocolUrlBase = `${this.contourProtocolId}://{z}/{x}/{y}`;
			let m = l ? o : e.L;
			this.manager = new m({
				demUrlPattern: t,
				cacheSize: n,
				encoding: i,
				maxzoom: a,
				timeoutMs: u,
				actor: d
			});
		}
		getDemTile(e, t, n, r) {
			return this.manager.fetchAndParseTile(e, t, n, r || new AbortController());
		}
	}
	return {
		generateIsolines: e.f,
		DemSource: l,
		HeightTile: e.H,
		LocalDemManager: e.L,
		decodeParsedImage: e.c,
		set workerUrl(e) {
			t.workerUrl = e;
		},
		get workerUrl() {
			return t.workerUrl;
		}
	};
}));
var S = b;
function C(e, t) {
	if (e.length < 2) return [];
	let n = [], r = [e[0]], i = 0;
	for (let a = 1; a < e.length; a++) i += Math.hypot(e[a].x - e[a - 1].x, e[a].y - e[a - 1].y), r.push(e[a]), i >= t && a < e.length - 1 && (n.push(r), r = [e[a]], i = 0);
	return r.length > 1 && n.push(r), n;
}
function w(e, t, n, r, i) {
	let a = 2 ** t, o = (n + e.x / i) / a, s = (r + e.y / i) / a;
	return [o * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * s))) * 180 / Math.PI];
}
function T(e, t) {
	let n = Math.PI / 180, r = (t[1] - e[1]) * n, i = (t[0] - e[0]) * n, a = Math.sin(r / 2) ** 2 + Math.cos(e[1] * n) * Math.cos(t[1] * n) * Math.sin(i / 2) ** 2;
	return 12742017.6 * Math.asin(Math.min(1, Math.sqrt(a)));
}
var ee = (e, t, n) => {
	let r = Math.min(1, Math.max(0, e)), i = 1 - (1 - r) * (1 - r);
	return (t + n) * i;
}, E = (e) => Math.max(300, e * .2);
function D(e, t, n, r, i, a = 32) {
	let o = new p(new m(e instanceof Uint8Array ? e : new Uint8Array(e))), s = [];
	for (let e of Object.keys(o.layers)) {
		let c = o.layers[e], l = [];
		for (let e = 0; e < c.length; e++) {
			let o = c.feature(e), s = o.loadGeometry(), u = { ...o.properties };
			if (o.type !== 2) l.push({
				type: o.type,
				props: u,
				lines: s
			});
			else for (let e of s) for (let o of C(e, c.extent / a)) {
				let e = Infinity;
				for (let a of o) e = Math.min(e, T(w(a, t, n, r, c.extent), i));
				l.push({
					type: 2,
					props: {
						...u,
						r: Math.round(e)
					},
					lines: [o]
				});
			}
		}
		s.push({
			name: e,
			extent: c.extent,
			feats: l
		});
	}
	return O(s);
}
function O(e) {
	let t = new f();
	for (let n of e) t.writeMessage(3, k, n);
	return t.finish();
}
function k(e, t) {
	t.writeVarintField(15, 2), t.writeStringField(1, e.name);
	let n = [], r = [], i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
	for (let o of e.feats) t.writeMessage(2, A, {
		f: o,
		keys: n,
		values: r,
		keyIx: i,
		valIx: a
	});
	for (let e of n) t.writeStringField(3, e);
	for (let e of r) t.writeMessage(4, te, e);
	t.writeVarintField(5, e.extent);
}
function A(e, t) {
	let n = [];
	for (let [t, r] of Object.entries(e.f.props)) {
		let i = e.keyIx.get(t);
		i === void 0 && (i = e.keys.length, e.keys.push(t), e.keyIx.set(t, i));
		let a = `${typeof r}:${r}`, o = e.valIx.get(a);
		o === void 0 && (o = e.values.length, e.values.push(r), e.valIx.set(a, o)), n.push(i, o);
	}
	t.writePackedVarint(2, n), t.writeVarintField(3, e.f.type), t.writePackedVarint(4, M(e.f.lines));
}
var j = (e) => e << 1 ^ e >> 31;
function M(e) {
	let t = [], n = 0, r = 0;
	for (let i of e) if (i.length && (t.push(9, j(i[0].x - n), j(i[0].y - r)), n = i[0].x, r = i[0].y, i.length > 1)) {
		t.push(2 | i.length - 1 << 3);
		for (let e = 1; e < i.length; e++) t.push(j(i[e].x - n), j(i[e].y - r)), n = i[e].x, r = i[e].y;
	}
	return t;
}
function te(e, t) {
	typeof e == "string" ? t.writeStringField(1, e) : typeof e == "boolean" ? t.writeBooleanField(7, e) : Number.isInteger(e) ? e < 0 ? t.writeSVarintField(6, e) : t.writeVarintField(5, e) : t.writeDoubleField(3, e);
}
var N = (e) => typeof e == "number" && Number.isFinite(e) && e >= 0 && e <= 24;
function ne(t, n = 0) {
	if (n > 0) return { 9: [n, n * 5] };
	let r = t.steps ?? [];
	if (!r.length) return g();
	let i = {}, a = -1;
	for (let t of r) {
		let [n, r, o] = Array.isArray(t) ? t : [];
		if (!Array.isArray(t) || t.length !== 3 || !N(n) || !(r > 0) || !(o > 0) || o % r !== 0 || n <= a) throw new e(`fx.contourLines.steps row ${JSON.stringify(t)}: [zoom ascending 0..24, interval m > 0, index m a multiple of it] is needed`);
		i[n] = [r, o], a = n;
	}
	return i;
}
var P = (t, n) => {
	if (t == null || t === 0) return 0;
	if (!N(t)) throw new e(`fx.contourLines.${n} is ${JSON.stringify(t)}: a zoom 0..24 is needed`);
	return t;
}, F = (e) => Math.min(14, P(e.indexOnlyBelow, "indexOnlyBelow")), I = (e) => P(e.labelsFrom, "labelsFrom");
function L(e) {
	let t = e.opacity, n = Math.max(t, .75), r = [
		"match",
		["get", "level"],
		1,
		t,
		t * .55
	], i = [
		"match",
		["get", "level"],
		1,
		t,
		0
	], a = [
		"match",
		["get", "level"],
		1,
		n,
		n * .55
	], o = Array.isArray(e.fadeIn) && e.fadeIn.length === 2 && e.fadeIn[0] < e.fadeIn[1] && e.fadeIn[1] < 15 ? e.fadeIn : null, s = F(e), c = [];
	return o && c.push([o[0], 0], [o[1], s && o[1] < s ? i : r]), s && ((!o || o[1] < s) && c.push([s, i]), s + 1 < 15 && (!o || o[1] < s + 1) && c.push([s + 1, r])), c.push([15, r], [17, a]), [
		"interpolate",
		["linear"],
		["zoom"],
		...c.flat()
	];
}
var re = 480, R = "fx:contours", z = "fx:contour-lines", B = "fx:contour-labels", V = "fx:contour-glow", H = "fx:contour-minor", ie = "#c8dcea", ae = .7, oe = 1.5, se = .9, ce = .65, U = (e, t) => [
	"interpolate",
	["linear"],
	["zoom"],
	15,
	e,
	17,
	t
], W = "#f4fbff", G = .35, K = (e, t, n) => {
	if (!/^#[0-9a-f]{6}$/i.test(e)) return n > .5 ? t : e;
	let r = (e) => [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16)), i = r(e), a = r(t);
	return `#${i.map((e, t) => Math.round(e + (a[t] - e) * n).toString(16).padStart(2, "0")).join("")}`;
}, q = (e) => [
	"interpolate",
	["linear"],
	["zoom"],
	15,
	[
		"match",
		["get", "level"],
		1,
		1.1 * e,
		.5 * e
	],
	17,
	[
		"match",
		["get", "level"],
		1,
		2 * e,
		1 * e
	]
], J = null, Y = /* @__PURE__ */ new WeakMap(), X = !1;
function le() {
	X || (X = !0, s("od-radial", async (e, t) => {
		let n = /^od-radial:\/\/(\d+)\/(\d+)\/(\d+)\?(.*)$/.exec(e.url);
		if (!n || !J) throw Error(`od-radial: bad url ${e.url}`);
		let [r, i, a] = [
			+n[1],
			+n[2],
			+n[3]
		], o = new URLSearchParams(n[4]), s = (o.get("c") ?? "").split(",").map(Number), c = (o.get("src") ?? "").replace("{z}", `${r}`).replace("{x}", `${i}`).replace("{y}", `${a}`), l = D((await J.source.contourProtocolV4({ url: c }, t)).data, r, i, a, s);
		return { data: l.buffer.slice(l.byteOffset, l.byteOffset + l.byteLength) };
	}));
}
function Z(e, f, p, m) {
	let g = t(p).contourLines;
	Y.get(e)?.stop(), Y.delete(e), !(g.enabled && g.rise > 0) && e.getStyle() && d(e, 1, 1);
	for (let t of [
		B,
		z,
		V,
		H
	]) e.getLayer(t) && e.removeLayer(t);
	e.getSource(R) && e.removeSource(R);
	let v = f.sources.terrain;
	if (!g.enabled || !v || v.kind !== "raster-dem") {
		o(null);
		return;
	}
	if (J?.url !== v.url) {
		let e = new S.DemSource({
			url: v.url,
			encoding: "terrarium",
			maxzoom: Math.min(v.maxzoom ?? 14, 14),
			worker: !0,
			cacheSize: 100,
			timeoutMs: 1e4
		});
		e.setupMaplibre({ addProtocol: s }), J = {
			url: v.url,
			source: e
		};
	}
	let y = g.interval > 0 ? g.interval : 0, b = ne(g, y), x = J.source.contourProtocolUrl({
		thresholds: b,
		contourLayer: "contours",
		elevationKey: "ele",
		levelKey: "level"
	}), C = g.rise > 0 && g.to > g.from, w = C && g.radial > 0 ? g.radial : 0, T = g.centre?.length === 2 ? g.centre : f.center;
	w && le();
	let D = w ? `od-radial://{z}/{x}/{y}?c=${T[0]},${T[1]}&src=${encodeURIComponent(x)}` : x;
	e.addSource(R, {
		type: "vector",
		tiles: [D],
		maxzoom: 15
	});
	let O = g.color || p.palette.ink, k = e.getStyle().layers.find((e) => e.type === "fill-extrusion" || e.id.startsWith("od:"))?.id ?? m, A = [
		"match",
		["get", "level"],
		1,
		g.opacity,
		g.opacity * .55
	], j = L(g);
	e.addLayer({
		id: z,
		type: "line",
		source: R,
		"source-layer": "contours",
		paint: {
			"line-color": O,
			"line-opacity": j,
			"line-width": q(1)
		}
	}, k), g.rise > 0 && g.to > g.from && e.addLayer({
		id: V,
		type: "line",
		source: R,
		"source-layer": "contours",
		paint: {
			"line-color": W,
			"line-opacity": 0,
			"line-blur": 3,
			"line-width": q(4)
		}
	}, z);
	let M = I(g), te = g.labelColor || O;
	if (g.labels && e.addLayer({
		id: B,
		type: "symbol",
		source: R,
		"source-layer": "contours",
		filter: [
			">",
			["get", "level"],
			0
		],
		...M ? { minzoom: M } : {},
		layout: {
			"symbol-placement": "line",
			"symbol-spacing": re,
			"text-field": [
				"concat",
				[
					"number-format",
					["get", "ele"],
					{}
				],
				" m"
			],
			"text-font": p.fonts?.labels ?? ["Noto Sans Regular"],
			"text-size": 18,
			"text-pitch-alignment": "viewport",
			"text-max-angle": 30
		},
		paint: {
			"text-color": te,
			"text-opacity": Math.min(1, g.opacity + .3),
			"text-halo-color": p.palette.bg,
			"text-halo-width": 1.4
		}
	}, m), !C) {
		o(null);
		return;
	}
	let N = !!g.appear;
	N && (e.setFilter(z, [
		"==",
		["get", "level"],
		1
	]), e.setPaintProperty(z, "line-opacity", 0), e.addLayer({
		id: H,
		type: "line",
		source: R,
		"source-layer": "contours",
		filter: [
			"!=",
			["get", "level"],
			1
		],
		paint: {
			"line-color": O,
			"line-opacity": 0,
			"line-width": U(.5, 1)
		}
	}, z), e.getLayer(V) && e.setPaintProperty(V, "line-color", ie));
	let P = Math.max(5, (y || 10) * 1.5), F = E(w), X = (t) => {
		if (!e.getLayer(z)) return;
		let r = i(t, g);
		d(e, r.others, g.grow ? r.terrain : 1);
		{
			let n = document.documentElement.dataset.clip === "1";
			for (let i of [1.2, 4]) t >= i && t < i + 1 && h(e, `valley-u${i}-${n ? "play" : "story"}`, {
				u: t,
				valley: r,
				clip: n
			});
		}
		if (N) {
			let t = r.k * r.k * (3 - 2 * r.k), n = 1 - r.others, i = 1 + oe * n, a = K(O, ie, ae * n), o = t * (n * se + (1 - n) * g.opacity * r.self), s = t * (n * ce + (1 - n) * g.opacity * .55 * r.self);
			e.setPaintProperty(z, "line-opacity", o), e.setPaintProperty(z, "line-width", U(1.1 * i, 2 * i)), e.setPaintProperty(z, "line-color", a), e.getLayer(H) && (e.setPaintProperty(H, "line-opacity", s), e.setPaintProperty(H, "line-width", U(.5 * i, i)), e.setPaintProperty(H, "line-color", a)), e.getLayer(V) && e.setPaintProperty(V, "line-opacity", G * n * t), e.getLayer(B) && (e.setPaintProperty(B, "text-opacity", t * Math.min(1, g.opacity + .3)), e.setPaintProperty(B, "text-color", a));
			return;
		}
		let a = i(Math.floor(t * 10) / 10, g).k, o = Math.round((1 - r.others) * 10) / 10, s = Math.round(r.self * 10) / 10, c = [
			"min",
			1,
			[
				"*",
				1 + .9 * o,
				A
			]
		];
		e.setPaintProperty(z, "line-width", q(1 + 1.75 * o)), e.setPaintProperty(z, "line-color", K(O, W, o)), e.getLayer(B) && e.setPaintProperty(B, "text-color", K(O, W, o));
		let l = n(a, g.from, g.to + P), u = [
			"interpolate",
			["linear"],
			["get", "ele"],
			l - P,
			1,
			l,
			0
		];
		if (!w) {
			e.setFilter(z, [
				"<=",
				["get", "ele"],
				l
			]), e.setPaintProperty(z, "line-opacity", [
				"*",
				c,
				u,
				s
			]), e.getLayer(V) && (e.setFilter(V, [
				"<=",
				["get", "ele"],
				l
			]), e.setPaintProperty(V, "line-opacity", [
				"*",
				G * o,
				u
			])), e.getLayer(B) && e.setFilter(B, [
				"all",
				[
					">",
					["get", "level"],
					0
				],
				[
					"<=",
					["get", "ele"],
					l - P
				]
			]);
			return;
		}
		let f = ee(a, w, F), p = [
			"interpolate",
			["linear"],
			["get", "r"],
			f - F,
			1,
			f,
			0
		];
		e.setFilter(z, [
			"all",
			[
				"<=",
				["get", "ele"],
				l
			],
			[
				"<=",
				["get", "r"],
				f
			]
		]), e.setPaintProperty(z, "line-opacity", [
			"*",
			c,
			u,
			p,
			s
		]), e.getLayer(V) && (e.setFilter(V, [
			"all",
			[
				"<=",
				["get", "ele"],
				l
			],
			[
				"<=",
				["get", "r"],
				f
			]
		]), e.setPaintProperty(V, "line-opacity", [
			"*",
			G * o,
			u,
			p
		])), e.getLayer(B) && e.setFilter(B, [
			"all",
			[
				">",
				["get", "level"],
				0
			],
			[
				"<=",
				["get", "ele"],
				l - P
			],
			[
				"<=",
				["get", "r"],
				f - F
			]
		]);
	};
	o(X);
	let Z = a(g);
	if (l()) {
		X(r() ?? Z);
		return;
	}
	if (c()) {
		X(Z);
		return;
	}
	let ue = u(), de = 0, Q = !1, fe = NaN, pe = () => {
		let t = r() ?? u() - ue, n = t !== fe;
		n && (X(t), fe = t), r() !== null || t < Z ? (de = requestAnimationFrame(pe), n && _(e)) : Q = !0;
	};
	pe(), Y.set(e, { stop: () => {
		Q || cancelAnimationFrame(de), Q = !0;
	} });
}
export { Z as setContourLines };
