import { t as e } from "./traffic-tracks-DJsRs229.js";
var t = "#f4f6fa", n = "#b8bec8", r = "#5b6472", i = "#0b0e14", a = () => (typeof document < "u" ? getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() : "") || "ui-monospace, monospace", o = (e, t) => {
	let n = document.createElement("canvas");
	return n.width = Math.ceil(e), n.height = Math.ceil(t), n.getContext("2d");
};
function s(e = 64) {
	let n = e * 2, r = n / 2, i = o(n, n);
	i.translate(r, r), i.strokeStyle = t, i.lineCap = "butt", i.lineWidth = 2, i.beginPath(), i.arc(0, 0, r - 4, 0, Math.PI * 2), i.stroke();
	for (let e = 0; e < 360; e += 30) {
		let t = e * Math.PI / 180, n = r - (e % 90 == 0 ? 9 : 6) * 2, a = r - 4;
		i.beginPath(), i.moveTo(Math.sin(t) * n, -Math.cos(t) * n), i.lineTo(Math.sin(t) * a, -Math.cos(t) * a), i.stroke();
	}
	i.lineWidth = 3;
	let a = .36 * n, s = .22 * n;
	for (let [e, t] of [
		[-1, -1],
		[1, -1],
		[1, 1],
		[-1, 1]
	]) i.beginPath(), i.moveTo(e * a, t * s), i.lineTo(e * a, t * a), i.lineTo(e * s, t * a), i.stroke();
	return i.getImageData(0, 0, n, n);
}
function c(e, s = "right", c = "#ff4fd8") {
	let l = o(4, 4);
	l.font = `600 24px ${a()}`;
	let u = l.measureText(e[0]).width;
	l.font = `500 22px ${a()}`;
	let d = l.measureText(e[1]).width;
	l.font = `600 24px ${a()}`;
	let f = e[2] ? l.measureText(e[2]).width : 0, p = 82 + (e[2] ? 32 : 0), m = Math.max(u, d, f) + 56, h = o(m + 52, p + 36), g = s === "right" ? 52 : 0;
	return h.strokeStyle = c, h.lineWidth = 3, h.lineCap = "round", h.beginPath(), s === "right" ? (h.moveTo(2, p + 36 - 2), h.lineTo(52, p * .6)) : (h.moveTo(m + 52 - 2, p + 36 - 2), h.lineTo(m, p * .6)), h.stroke(), h.beginPath(), h.roundRect(g + 1, 1, m - 2, p - 2, p / 2 - 2), h.fillStyle = i, h.fill(), h.strokeStyle = r, h.lineWidth = 2, h.stroke(), h.fillStyle = c, h.fillRect(s === "right" ? g + 12.6 : g + m - 12.6 - 6, 14, 6, p - 28), h.textBaseline = "top", h.fillStyle = t, h.font = `600 24px ${a()}`, h.fillText(e[0], g + 28, 14), h.fillStyle = n, h.font = `500 22px ${a()}`, h.fillText(e[1], g + 28, 46), e[2] && (h.fillStyle = t, h.font = `600 24px ${a()}`, h.fillText(e[2], g + 28, 76)), h.getImageData(0, 0, h.canvas.width, h.canvas.height);
}
function l(e, t, n) {
	let r = [], i = "";
	for (let a of t.split(" ")) {
		let t = i ? `${i} ${a}` : a;
		i && e.measureText(t).width > n ? (r.push(i), i = a) : i = t;
	}
	return i && r.push(i), r;
}
function u(e, s, c, u, d = 620) {
	let f = d * 2, p = o(4, 4), [m, h = ""] = s.dek.split("\n");
	p.font = `600 34px ${a()}`;
	let g = l(p, m, f - 64), _ = 82 + g.length * 42 + (h ? 33 : 0) + 20, v = _ + 600 + 26 + 28 + 32, y = o(f, v);
	y.fillStyle = i, y.fillRect(0, 0, f, v), y.strokeStyle = r, y.lineWidth = 2, y.strokeRect(1, 1, f - 2, v - 2), y.textBaseline = "top", y.fillStyle = t, y.font = `600 34px ${a()}`, y.fillText(s.title, 32, 32, f - 64), y.font = `600 34px ${a()}`, g.forEach((e, t) => y.fillText(e, 32, 82 + t * 42)), h && (y.fillStyle = n, y.font = `500 25px ${a()}`, y.fillText(h, 32, 82 + g.length * 42));
	let b = f - 32, x = _ + 600, S = _, C = (e) => 136 + e * (b - 136), w = (e) => x - e * (x - S);
	y.strokeStyle = r, y.lineWidth = 2, y.beginPath(), y.moveTo(136, S), y.lineTo(136, x), y.lineTo(b, x), y.stroke(), y.lineWidth = 4.4, y.lineJoin = "round", y.lineCap = "round", e.diagram.lines.forEach((t, n) => {
		for (let r = 1; r < t.points.length; r++) y.strokeStyle = e.legColors[n][r - 1], y.beginPath(), y.moveTo(C(t.points[r - 1].x), w(t.points[r - 1].y)), y.lineTo(C(t.points[r].x), w(t.points[r].y)), y.stroke();
	}), y.strokeStyle = t, y.lineWidth = 2.4, y.setLineDash([10, 8]), y.beginPath(), y.moveTo(136, w(e.nodeY)), y.lineTo(b, w(e.nodeY)), y.stroke(), y.setLineDash([]), y.font = `600 26px ${a()}`, y.textBaseline = "bottom";
	let T = c.toUpperCase(), E = y.measureText(T).width;
	y.fillStyle = i, y.fillRect(b - E - 16, w(e.nodeY) - 26 - 10, E + 16, 34), y.fillStyle = t, y.fillText(T, b - E - 8, w(e.nodeY) - 4), y.fillStyle = n, y.font = `500 26px ${a()}`, y.textBaseline = "middle", y.textAlign = "right";
	let D = e.before + e.after;
	for (let t of [
		-e.before,
		-Math.round(e.before / 2),
		0,
		e.after
	]) {
		let n = w((t + e.before) / D);
		y.fillText(t === 0 ? "0 m" : `${t > 0 ? "+" : ""}${t}`, 124, n);
	}
	y.textAlign = "center", y.textBaseline = "top";
	let O = e.diagram.t0, k = e.diagram.t1, A = Math.max(1, k - O), j = (e) => {
		let t = Math.floor(e / 3600), n = Math.floor(e % 3600 / 60), r = Math.round(e % 60);
		return `${t}:${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
	};
	for (let e = Math.ceil(O / 30) * 30; e <= k; e += 30) y.fillText(j(e), C((e - O) / A), x + 10);
	return y.textAlign = "left", y.getImageData(0, 0, f, v);
}
async function d(e) {
	let t = new Uint8Array(e);
	if (t.length < 2 || t[0] !== 31 || t[1] !== 139) return e;
	let n = new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));
	return new Response(n).arrayBuffer();
}
var f = (e) => new TextDecoder().decode(e);
async function p(t, n, r = (e) => fetch(e)) {
	let i = async (e) => {
		let t = await r(e);
		if (!t.ok) throw Error(`traffic scenario: ${e} answered ${t.status}`);
		return d(await t.arrayBuffer());
	}, a = JSON.parse(f(await i(n)));
	if (a.kind !== "scenario" || a.measured !== !1) throw Error(`traffic scenario: ${n} is not marked as a scenario`);
	if (!a.tracks?.file || !a.edge_flow?.file) throw Error(`traffic scenario: ${n} names no tracks or edge series`);
	let o = (e) => new URL(e, n).href, [s, c] = await Promise.all([i(o(a.tracks.file)), i(o(a.edge_flow.file))]), l = e(s), u = JSON.parse(f(c));
	if (!Array.isArray(u.edges) || !(u.n > 0) || !(u.step > 0)) throw Error(`traffic scenario: ${a.edge_flow.file} carries no edge series`);
	let p, m = /scenario-(\w+)\.json/.exec(n)?.[1];
	if (m) try {
		let e = await r(o(`nodes-${m}.json`));
		e.ok && (p = JSON.parse(f(await e.arrayBuffer())));
	} catch {
		p = void 0;
	}
	return {
		source: t,
		manifest: a,
		tracks: l,
		flow: u,
		label: a.label,
		level: a.label_level,
		nodes: p
	};
}
var m = /* @__PURE__ */ new Map();
function h(e, t, n) {
	let r = m.get(t);
	return r || (r = p(e, t, n), m.set(t, r), r.catch(() => {
		m.get(t) === r && m.delete(t);
	})), r;
}
export { s as i, u as n, c as r, h as t };
