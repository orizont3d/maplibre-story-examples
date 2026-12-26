import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { t } from "./react-B4u1yd7E.js";
import { t as n } from "./server.browser-DZjJvzji.js";
import { c as r, d as i, l as a, t as o } from "./ChartMore-BHo0eJiu.js";
var s = t(), c = a(), l = (0, s.lazy)(() => import("./ChartMore-BHo0eJiu.js").then((e) => e.n)), u = 300, d = 96, f = {
	l: 6,
	r: 6,
	t: 14,
	b: 18
}, p = (e, t, n) => e === null ? "-" : `${e.toLocaleString(n === "ro" ? "ro-RO" : "en-US", { maximumFractionDigits: 1 })}${t ? ` ${t}` : ""}`, m = {
	ro: "Săgețile trec prin valori, Home și End la capete.",
	en: "The arrow keys step through the values, Home and End to the ends."
};
function h({ series: e, lang: t, h: n, text: r, items: i, mark: a, children: o }) {
	let l = (0, s.useId)(), [d, f] = (0, s.useState)(null);
	return /* @__PURE__ */ (0, c.jsxs)("figure", {
		className: "chart",
		children: [
			/* @__PURE__ */ (0, c.jsxs)("figcaption", { children: [/* @__PURE__ */ (0, c.jsx)("span", {
				className: "eyebrow",
				children: e.label[t]
			}), e.note && /* @__PURE__ */ (0, c.jsxs)("small", {
				className: "mono muted",
				children: [" · ", e.note[t]]
			})] }),
			/* @__PURE__ */ (0, c.jsxs)("svg", {
				viewBox: `0 0 ${u} ${n}`,
				width: "100%",
				role: "img",
				"aria-labelledby": `${l}-t ${l}-d`,
				tabIndex: 0,
				onKeyDown: (e) => {
					let t = i.length - 1, n = {
						ArrowRight: (d ?? -1) + 1,
						ArrowDown: (d ?? -1) + 1,
						ArrowLeft: (d ?? 1) - 1,
						ArrowUp: (d ?? 1) - 1,
						Home: 0,
						End: t
					}[e.key];
					n === void 0 || t < 0 || (e.preventDefault(), f(Math.min(t, Math.max(0, n))));
				},
				onBlur: () => f(null),
				children: [
					/* @__PURE__ */ (0, c.jsx)("title", {
						id: `${l}-t`,
						children: e.label[t]
					}),
					/* @__PURE__ */ (0, c.jsx)("desc", {
						id: `${l}-d`,
						children: `${r}. ${m[t]}`
					}),
					o,
					d !== null && a(d)
				]
			}),
			/* @__PURE__ */ (0, c.jsx)("span", {
				className: "visually-hidden",
				"aria-live": "polite",
				children: d === null ? "" : i[d]
			})
		]
	});
}
function g(e, t) {
	let n = Math.floor(t), r = Math.min(e.length - 1, n + 1), i = e[n], a = e[r];
	return i == null || a == null ? null : Math.round((i + (a - i) * (t - n)) * 10) / 10;
}
function _({ series: e, lang: t, hour: n }) {
	if (e.form || e.kind === "ordered" || e.kind === "diverging" || e.kind === "slope") return /* @__PURE__ */ (0, c.jsx)(s.Suspense, {
		fallback: null,
		children: /* @__PURE__ */ (0, c.jsx)(l, {
			series: e,
			lang: t
		})
	});
	let a = e.values.map((e) => typeof e == "number" ? e : null), o = e.max ?? Math.max(1, e.ref?.value ?? 0, ...a.map((e) => e ?? 0)), m = a.length, _ = (e) => f.l + e / Math.max(1, m - 1) * (u - f.l - f.r), v = (e) => d - f.b - e / o * (d - f.t - f.b), y = e.x.map((n, r) => `${e.xl?.[t]?.[r] ?? n}: ${p(a[r], e.unit, t)}`), b = e.ref ? `; ${e.ref.label[t]}: ${p(e.ref.value, e.unit, t)}` : "", x = e.kind === "categories" && e.lit?.length ? e.x.flatMap((n, r) => e.lit.includes(n) ? [e.xl?.[t]?.[r] ?? String(n)] : []) : [], S = x.length ? `; ${i(t, "charts.highlighted")}: ${x.join(", ")}` : "", C = `${e.label[t]}: ${y.join(", ")}${b}${S}`, w = e.ref && e.kind !== "categories" ? /* @__PURE__ */ (0, c.jsxs)("g", { children: [/* @__PURE__ */ (0, c.jsx)("line", {
		x1: f.l,
		x2: u - f.r,
		y1: v(e.ref.value),
		y2: v(e.ref.value),
		className: "cursor"
	}), /* @__PURE__ */ (0, c.jsx)("text", {
		x: u - f.r,
		y: v(e.ref.value) - 3,
		className: "chart-text muted",
		textAnchor: "end",
		children: `${e.ref.label[t]} · ${p(e.ref.value, e.unit, t)}`
	})] }) : null, T = -1;
	a.forEach((e, t) => {
		e !== null && (T < 0 || e > (a[T] ?? -1)) && (T = t);
	});
	let E = T >= 0 ? a[T] : null;
	if (e.kind === "categories" && e.whole) {
		let n = a.reduce((e, t) => e + (t ?? 0), 0) || 1, r = 6;
		return /* @__PURE__ */ (0, c.jsx)(h, {
			series: e,
			lang: t,
			h: 44 + a.length * 13,
			text: C,
			items: y,
			mark: () => null,
			children: a.map((i, a) => {
				let o = (i ?? 0) / n * 288, s = r;
				r += o;
				let l = Math.round((i ?? 0) / n * 100);
				return /* @__PURE__ */ (0, c.jsxs)("g", { children: [/* @__PURE__ */ (0, c.jsx)("rect", {
					x: s,
					y: 6,
					width: Math.max(1, o - 1),
					height: 26,
					style: {
						fill: e.barColors?.[a] ?? void 0,
						fillOpacity: 1
					},
					className: e.barColors?.[a] ? void 0 : "bar"
				}), /* @__PURE__ */ (0, c.jsx)("text", {
					x: a === 0 ? s + 3 : s + o - 3,
					y: 46 + a * 13,
					className: "chart-text",
					textAnchor: a === 0 ? "start" : "end",
					children: `${e.xl?.[t]?.[a] ?? e.x[a]}: ${p(i, e.unit, t)} (${l}%)`
				})] }, String(e.x[a]));
			})
		});
	}
	if (e.kind === "categories") {
		let n = e.x.map((n, r) => e.xl?.[t]?.[r] ?? String(n)), r = 6.2, i = a.some((i, a) => f.l + (i ?? 0) / o * 180 + 6 + p(i, e.unit, t).length * r > u - f.r - n[a].length * r), s = i ? 28 : 16, l = i ? 12 : 0, d = f.t + m * s + 4;
		return /* @__PURE__ */ (0, c.jsx)(h, {
			series: e,
			lang: t,
			h: d,
			text: C,
			items: y,
			mark: (e) => /* @__PURE__ */ (0, c.jsx)("rect", {
				x: 1,
				y: f.t + e * s,
				width: 298,
				height: s - 2,
				className: "cursor",
				fill: "none"
			}),
			children: a.map((r, a) => /* @__PURE__ */ (0, c.jsxs)("g", {
				transform: `translate(0 ${f.t + a * s})`,
				children: [
					/* @__PURE__ */ (0, c.jsx)("rect", {
						x: f.l,
						y: 2 + l,
						width: Math.max(1, (r ?? 0) / o * 180),
						height: 10,
						className: e.lit?.includes(e.x[a]) ? "bar accent" : "bar",
						rx: "1",
						...e.barColors?.[a] ? { style: {
							fill: e.barColors[a],
							fillOpacity: e.lit?.length && !e.lit.includes(e.x[a]) ? .6 : 1,
							...e.lit?.includes(e.x[a]) ? {
								stroke: "#1f1d1a",
								strokeWidth: 1.6
							} : e.barStroke ? {
								stroke: e.barStroke,
								strokeWidth: .75
							} : {}
						} } : e.ink ? {
							style: {
								fill: e.ink,
								fillOpacity: 1
							},
							opacity: e.lit && !e.lit.includes(e.x[a]) ? .55 : void 0
						} : {}
					}),
					/* @__PURE__ */ (0, c.jsx)("text", {
						x: f.l + (r ?? 0) / o * 180 + 6,
						y: 11 + l,
						className: e.lit?.includes(e.x[a]) ? "chart-text strong" : "chart-text",
						children: p(r, e.unit, t)
					}),
					i ? /* @__PURE__ */ (0, c.jsx)("text", {
						x: f.l,
						y: 10,
						className: e.lit?.includes(e.x[a]) ? "chart-text strong" : "chart-text muted",
						children: n[a]
					}) : /* @__PURE__ */ (0, c.jsx)("text", {
						x: u - f.r,
						y: 11,
						className: e.lit?.includes(e.x[a]) ? "chart-text strong" : "chart-text muted",
						textAnchor: "end",
						children: n[a]
					})
				]
			}, String(e.x[a])))
		});
	}
	if (e.kind === "years") {
		let n = Math.max(4, (u - f.l - f.r) / m - 4), i = e.current ?? m - 1, o = new Map(r([.../* @__PURE__ */ new Set([
			0,
			Math.floor(m / 2),
			m - 1
		])].map((t) => ({
			i: t,
			text: String(e.x[t]),
			x: _(t)
		})), 2, 298).map((e) => [e.i, e]));
		return /* @__PURE__ */ (0, c.jsxs)(h, {
			series: e,
			lang: t,
			h: d,
			text: C,
			items: y,
			mark: (e) => /* @__PURE__ */ (0, c.jsx)("rect", {
				x: _(e) - n / 2 - 2,
				y: f.t - 6,
				width: n + 4,
				height: d - f.b - f.t + 6,
				className: "cursor",
				fill: "none"
			}),
			children: [
				a.map((t, r) => /* @__PURE__ */ (0, c.jsxs)("g", { children: [/* @__PURE__ */ (0, c.jsx)("rect", {
					x: _(r) - n / 2,
					y: v(t ?? 0),
					width: n,
					height: d - f.b - v(t ?? 0),
					className: r === i ? "bar accent" : "bar",
					opacity: r > i ? .35 : void 0,
					rx: "1"
				}), o.has(r) && /* @__PURE__ */ (0, c.jsx)("text", {
					x: o.get(r).x,
					y: 91,
					className: "chart-text muted",
					textAnchor: o.get(r).anchor,
					children: String(e.x[r])
				})] }, String(e.x[r]))),
				w,
				/* @__PURE__ */ (0, c.jsxs)("text", {
					x: _(i),
					y: v(a[i] ?? 0) - 4,
					className: "chart-text accent",
					textAnchor: i > m / 2 ? "end" : "start",
					children: [i === m - 1 ? "" : `${e.x[i]}: `, p(a[i], e.unit, t)]
				})
			]
		});
	}
	if (e.kind === "hours" && e.layers?.length) {
		let r = e.x.map(Number), i = e.max ?? 100, a = r[0], o = r[r.length - 1], s = (e) => 28 + (e - a) / Math.max(1, o - a) * (272 - f.r), l = (e) => d - f.b - e / i * (d - f.t - f.b), u = r.map(() => 0), p = e.layers.map((e) => {
			let n = [...u], i = u.map((t, n) => t + (e.values[n] ?? 0));
			i.forEach((e, t) => {
				u[t] = e;
			});
			let a = `M${r.map((e, t) => `${s(e).toFixed(1)} ${l(i[t]).toFixed(1)}`).join(" L")} L${[...r].reverse().map((e, t) => `${s(e).toFixed(1)} ${l(n[r.length - 1 - t]).toFixed(1)}`).join(" L")} Z`, o = i.reduce((e, t, r) => t - n[r] > i[e] - n[e] ? r : e, 0);
			return {
				d: a,
				color: e.color,
				label: e.label[t],
				lx: s(r[o]),
				ly: l((i[o] + n[o]) / 2),
				thick: i[o] - n[o]
			};
		}), m = n === void 0 ? null : s(Math.min(o, Math.max(a, n)));
		return /* @__PURE__ */ (0, c.jsxs)(h, {
			series: e,
			lang: t,
			h: d,
			text: C,
			items: y,
			mark: (e) => /* @__PURE__ */ (0, c.jsx)("line", {
				x1: s(r[e]),
				y1: f.t - 6,
				x2: s(r[e]),
				y2: d - f.b,
				className: "cursor"
			}),
			children: [
				p.map((e) => /* @__PURE__ */ (0, c.jsx)("path", {
					d: e.d,
					style: {
						fill: e.color,
						fillOpacity: .9
					}
				}, e.label)),
				p.map((e) => e.thick > 8 ? /* @__PURE__ */ (0, c.jsx)("text", {
					x: Math.min(270, Math.max(58, e.lx)),
					y: e.ly + 3,
					className: "chart-text",
					textAnchor: "middle",
					style: { fill: "#fff" },
					children: e.label
				}, `t${e.label}`) : /* @__PURE__ */ (0, c.jsxs)("g", { children: [/* @__PURE__ */ (0, c.jsx)("line", {
					x1: e.lx,
					y1: e.ly,
					x2: e.lx,
					y2: e.ly - 12,
					stroke: e.color,
					strokeWidth: "0.8"
				}), /* @__PURE__ */ (0, c.jsx)("text", {
					x: Math.min(280, Math.max(48, e.lx)),
					y: e.ly - 14,
					className: "chart-text",
					textAnchor: "middle",
					style: { fill: e.color },
					children: e.label
				})] }, `t${e.label}`)),
				[
					0,
					50,
					100
				].map((e) => /* @__PURE__ */ (0, c.jsx)("text", {
					x: 25,
					y: l(e) + 3,
					className: "chart-text muted",
					textAnchor: "end",
					children: `${e}%`
				}, `y${e}`)),
				[
					6,
					9,
					12,
					15,
					18,
					21
				].filter((e) => e >= a && e <= o).map((e) => /* @__PURE__ */ (0, c.jsx)("text", {
					x: s(e),
					y: 91,
					className: "chart-text muted",
					textAnchor: "middle",
					children: String(e).padStart(2, "0")
				}, e)),
				m !== null && /* @__PURE__ */ (0, c.jsx)("line", {
					x1: m,
					y1: f.t - 6,
					x2: m,
					y2: d - f.b,
					className: "cursor"
				})
			]
		});
	}
	let D = a.map((e, t) => e === null ? null : [_(t), v(e)]), O = D.map((e, t) => e ? `${t === 0 || !D[t - 1] ? "M" : "L"}${e[0].toFixed(1)} ${e[1].toFixed(1)}` : "").join(""), k = D.length ? `${O} L${_(m - 1).toFixed(1)} ${d - f.b} L${_(0).toFixed(1)} ${d - f.b} Z` : "", A = n === void 0 ? null : _(Math.min(m - 1, Math.max(0, n))), j = n === void 0 ? null : g(a, Math.min(m - 1, Math.max(0, n))), M = j === null ? null : {
		x: _(Math.min(m - 1, Math.max(0, n))),
		y: v(j),
		v: j
	};
	return /* @__PURE__ */ (0, c.jsxs)(h, {
		series: e,
		lang: t,
		h: d,
		text: C,
		items: y,
		mark: (e) => /* @__PURE__ */ (0, c.jsx)("line", {
			x1: _(e),
			y1: f.t - 6,
			x2: _(e),
			y2: d - f.b,
			className: "cursor"
		}),
		children: [
			/* @__PURE__ */ (0, c.jsx)("path", {
				d: k,
				className: "area"
			}),
			w,
			/* @__PURE__ */ (0, c.jsx)("path", {
				d: O,
				className: "line"
			}),
			[
				0,
				6,
				12,
				18,
				23
			].map((e) => /* @__PURE__ */ (0, c.jsx)("text", {
				x: _(e),
				y: 91,
				className: "chart-text muted",
				textAnchor: e === 0 ? "start" : e === 23 ? "end" : "middle",
				children: String(e).padStart(2, "0")
			}, e)),
			T >= 0 && E !== null && (M === null || Math.abs(M.x - _(T)) > 44) && /* @__PURE__ */ (0, c.jsx)("text", {
				x: Math.min(260, Math.max(30, _(T))),
				y: v(E) - 4,
				className: M ? "chart-text muted" : "chart-text accent",
				textAnchor: "middle",
				children: p(E, e.unit, t)
			}),
			A !== null && /* @__PURE__ */ (0, c.jsx)("line", {
				x1: A,
				y1: f.t - 6,
				x2: A,
				y2: d - f.b,
				className: "cursor"
			}),
			M && /* @__PURE__ */ (0, c.jsx)("circle", {
				cx: M.x,
				cy: M.y,
				r: "2.2",
				className: "dot-new"
			}),
			M && /* @__PURE__ */ (0, c.jsx)("text", {
				x: Math.min(294, Math.max(6, M.x + (M.x > u / 2 ? -5 : 5))),
				y: Math.max(f.t, M.y - 6),
				className: "chart-text accent",
				textAnchor: M.x > u / 2 ? "end" : "start",
				children: p(M.v, e.unit, t)
			})
		]
	});
}
var v = /* @__PURE__ */ e({
	chartImage: () => S,
	svgOf: () => b
}), y = n();
function b(e, t, n, r) {
	let i = !!e.form || e.kind === "ordered" || e.kind === "diverging" || e.kind === "slope", a = (0, y.renderToStaticMarkup)(i ? (0, s.createElement)(o, {
		series: e,
		lang: t,
		minFont: n
	}) : (0, s.createElement)(_, {
		series: e,
		lang: t,
		hour: r
	})).match(/<svg[\s\S]*<\/svg>/);
	return a ? a[0] : "";
}
var x = (e, t, n) => e.getPropertyValue(t).trim() || n;
async function S(e, t, n, r = 0, i, a, o = "") {
	let s = b(e, t, r > 0 ? Math.max(9, r * 300 / n) : void 0, a), c = s.match(/viewBox="([\d.\s-]+)"/)?.[1].split(/\s+/).map(Number);
	if (!s || !c || c.length !== 4) return null;
	let l = getComputedStyle(document.documentElement), u = i ? { getPropertyValue: (e) => i[e] ?? l.getPropertyValue(e) } : l, d = x(u, "--accent-graphic", "#43d9cd"), f = x(u, "--accent-primary", "#43d9cd"), p = x(u, "--text-muted", "#8aa0aa"), m = x(u, "--text-secondary", "#9fd3d6"), h = x(u, "--text-primary", "#e6ffff"), g = x(u, "--font-mono", "monospace"), _ = x(u, "--font-ui", "sans-serif"), v = document.documentElement.dataset.mode === "light", y = x(u, "--wave-p", v ? "#0b5fa5" : "#39a9ff"), S = x(u, "--wave-s", v ? "#a64500" : "#ff6a00"), C = `<style>.area{fill:${d};fill-opacity:.14}.line{fill:none;stroke:${d};stroke-width:1.5;stroke-linejoin:round}.bar{fill:${p};fill-opacity:.55}.bar.accent{fill:${d};fill-opacity:1}.cursor{stroke:${h};stroke-width:1;stroke-dasharray:2 2}.chart-text{font:500 9px ${g};fill:${m}}.chart-text.muted{fill:${p}}.chart-text.ui{font-family:${_}}.chart-text.accent{fill:${f};font-weight:600}.chart-text.strong{fill:${h};font-weight:600}.dot-old{fill:none;stroke:${p};stroke-width:1.5}.dot-new{fill:${h}}.dot-sec{fill:${m};fill-opacity:.7}.ring{fill:none;stroke:${d};stroke-width:1.6}.ring2{fill:none;stroke:${m};stroke-width:1.4}.whisker{stroke:${m};stroke-width:1.2}.grid{stroke:${x(u, "--border-strong", "#1f5a66")};stroke-width:.6}.pulse{fill:none;stroke:${d};stroke-width:1.4}.dot-mag{fill:${x(u, "--quake-chart", x(u, "--quake-magnitude", h))};fill-opacity:.55}.dot-today{fill:${x(u, "--quake-chart-today", x(u, "--quake-magnitude", d))};fill-opacity:.8}.pulse.today{stroke:${x(u, "--quake-chart-today", x(u, "--quake-magnitude", d))};stroke-opacity:0}.chart-text.today{fill:${x(u, "--label-name", h)};font-weight:500;filter:${x(u, "--red-glow-faint", "none")}}.chart-text{font-variant-numeric:tabular-nums;paint-order:stroke;stroke:${x(u, "--label-stroke", "none")};stroke-width:.7px;stroke-linejoin:round}.chart-text.plus{fill:${x(u, "--label-detail", p)};font-weight:400}.ring-today{fill:none;stroke:${x(u, "--label-name", h)};stroke-opacity:.7;stroke-width:.55;filter:${x(u, "--red-glow-faint", "none")}}.leader-today{stroke:${x(u, "--label-name", h)};stroke-opacity:.6;stroke-width:.6;filter:${x(u, "--red-glow-faint", "none")}}.dot-mag,.dot-today,.pulse.today,.wave-p,.wave-s,.tick-p,.tick-s,.ring-p,.ring-s,.dot-p,.dot-s,.chart-text.p,.chart-text.s,.bar.accent,.ring,.line,.chart-text.accent{filter:${x(u, "--red-glow", "none")}}.halo.dot-mag,.halo.dot-today{filter:none}.halo.dot-mag{fill-opacity:.08}.halo.dot-today{fill-opacity:.13}.dot-sec.dim{fill-opacity:.4}.wave-p{fill:none;stroke:${y};stroke-width:1.6;stroke-linejoin:round;stroke-dasharray:5 3}.wave-s{fill:none;stroke:${S};stroke-width:2.8;stroke-linejoin:round}.dot-p{fill:${y}}.dot-s{fill:${S}}.ring-p{fill:none;stroke:${y};stroke-width:1.6}.ring-s{fill:none;stroke:${S};stroke-width:1.6}.gap{stroke:${h};stroke-width:1.4}.chart-text.p{fill:${y}}.chart-text.s{fill:${S}}.trace{fill:none;stroke:${h};stroke-width:.7;stroke-linejoin:round}.tick-p{stroke:${y};stroke-width:1.4;stroke-dasharray:3 2}.tick-s{stroke:${S};stroke-width:1.4}.sight{fill:none;stroke:${h};stroke-width:1.2;stroke-dasharray:4 2}${o}</style>`, w = Math.round(n * c[3] / c[2]), T = s.replace(/^<svg([^>]*)>/, (e, t) => `<svg${t.replace(/\swidth="[^"]*"|\sheight="[^"]*"/g, "")} width="${n}" height="${w}" xmlns="http://www.w3.org/2000/svg">${C}`), E = new Image();
	E.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(T)}`;
	try {
		return await E.decode(), await createImageBitmap(E);
	} catch {
		return null;
	}
}
export { b as n, _ as r, v as t };
