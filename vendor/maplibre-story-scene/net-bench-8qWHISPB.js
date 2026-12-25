import { t as e } from "./maplibre-gl-DSJk2B9l.js";
import { t } from "./esm-BUcuXUhx.js";
import { t as n } from "./perf-BRiEd4e3.js";
var r = () => ({
	requests: 0,
	bytes: 0,
	ms: 0,
	lat: [],
	errors: 0,
	aborted: 0
}), i = "odnet", a = (e) => `${i}://${e}`, o = (e) => e.startsWith("odnet://") ? e.slice(8) : e, s = (e, t) => t === "Tile" && /^(https?|pmtiles):\/\//.test(e);
function c(e, t = "") {
	let n = [], r = (e) => {
		try {
			return /^[a-z]+:\/\//.test(e) ? e : new URL(e, t || "http://localhost/").href;
		} catch {
			return e;
		}
	};
	for (let [t, i] of Object.entries(e)) {
		for (let e of i.tiles ?? []) n.push([e.split("{")[0], t]);
		i.url && (n.push([i.url, t]), i.url.startsWith("pmtiles://") && n.push([`pmtiles://${r(i.url.slice(10))}`, t]));
	}
	return n.filter(([e]) => e.length > 0).sort((e, t) => t[0].length - e[0].length);
}
function l(e, t) {
	for (let [n, r] of t) if (e.startsWith(n)) return r;
	let n = /^pmtiles:\/\/(?:.*\/)?([^/]+\.pmtiles)/.exec(e);
	if (n) return n[1];
	try {
		return new URL(e).host || e;
	} catch {
		return e;
	}
}
function u(e, t) {
	e.requests++, t.aborted ? e.aborted++ : t.error ? e.errors++ : (e.bytes += t.bytes ?? 0, e.ms += t.ms, e.lat.push(t.ms));
}
var d = (e) => {
	if (!e.length) return 0;
	let t = [...e].sort((e, t) => e - t);
	return t[Math.min(t.length - 1, Math.floor(.95 * t.length))];
};
function f(e, t) {
	let n = t.lat.length;
	return {
		id: e,
		requests: t.requests,
		mb: t.bytes / 1048576,
		mean: n ? t.ms / n : 0,
		p95: d(t.lat),
		errors: t.errors,
		aborted: t.aborted
	};
}
function p(e) {
	let t = 0, n = 0, r = 0;
	for (let i of e.values()) t += i.requests, n += i.bytes, r += i.errors;
	return {
		requests: t,
		mb: n / 1048576,
		errors: r
	};
}
function m(e) {
	let t = e.filter((e) => e < 1e3);
	if (!t.length) return {
		fps: 0,
		p95: 0,
		max: 0,
		slow: 0,
		frames: 0
	};
	let r = [...t].sort((e, t) => e - t), i = n(t);
	return {
		fps: 1e3 / r[Math.floor(r.length / 2)],
		p95: i.p95,
		max: i.max,
		slow: t.filter((e) => e > 1e3 / 30).length / t.length * 100,
		frames: t.length
	};
}
function h(e) {
	let [t, n] = e.center, [r, i, a, o] = e.bbox, s = e.camera.zoom, c = e.camera.bearing, l = (e, r) => [t + (e - t) * .25, n + (r - n) * .25], u = (e) => Math.min(18, s + e), d = 6e3, f = (e) => (c + e) % 360;
	return [
		{
			center: [t, n],
			zoom: u(1),
			pitch: 60,
			bearing: f(60),
			duration: d
		},
		{
			center: l(a, o),
			zoom: u(1.5),
			pitch: 65,
			bearing: f(150),
			duration: d
		},
		{
			center: l(r, i),
			zoom: u(1),
			pitch: 55,
			bearing: f(240),
			duration: d,
			fly: !0
		},
		{
			center: [t, n],
			zoom: u(2),
			pitch: 65,
			bearing: f(330),
			duration: d
		},
		{
			center: [t, n],
			zoom: s,
			pitch: Math.min(65, e.camera.pitch),
			bearing: c,
			duration: d
		}
	];
}
var g = (e) => e.toFixed(0), _ = (e) => e.toFixed(1);
function v(e, t) {
	let n = [
		`Device: ${e}`,
		"",
		"| Run | Place | Cache | FPS median | P95 ms | Max ms | <30 fps | Requests | MB | Errors | Idle s |",
		"|---|---|---|---|---|---|---|---|---|---|---|",
		...t.map((e) => `| ${e.n} | ${e.place} | ${e.cold ? "cold" : "warm"} | ${g(e.fps)} | ${g(e.p95)} | ${g(e.max)} | ${g(e.slow)}% | ${e.requests} | ${_(e.mb)} | ${e.errors} | ${_(e.idle)} |`)
	], r = t[t.length - 1];
	if (r?.sources.length) {
		n.push("", `Run ${r.n} per source:`, "", "| Source | Requests | MB | Latency mean ms | Latency P95 ms | Errors | Aborted |", "|---|---|---|---|---|---|---|");
		for (let e of r.sources) n.push(`| ${e.id} | ${e.requests} | ${e.mb.toFixed(2)} | ${g(e.mean)} | ${g(e.p95)} | ${e.errors} | ${e.aborted} |`);
	}
	return n.join("\n");
}
function y(e, t, n, r, i) {
	let a = /\(([^)]+)\)/.exec(e)?.[1] ?? e, o = /(Firefox|Edg|Chrome|Safari)\/[\d.]+/.exec(e)?.[0] ?? "";
	return `${a}${o ? `, ${o}` : ""}, ${t.toFixed(2)}x, ${n}x${r} CSS px${i ? `, GPU ${i}` : ""}`;
}
var b = /* @__PURE__ */ new Map(), x = [], S = !0, C = !1, w = new t();
function T(e, t) {
	return S &&= (x = c(e.getStyle()?.sources ?? {}, location.href), !1), l(t, x);
}
function E(t) {
	e(i, async (e, n) => {
		let i = o(e.url), a = T(t, i), s = b.get(a) ?? r();
		b.set(a, s);
		let c = performance.now();
		try {
			if (i.startsWith("pmtiles://")) {
				let t = await w.tile({
					...e,
					url: i
				}, n), r = t.data;
				return u(s, {
					bytes: r?.byteLength ?? 0,
					ms: performance.now() - c
				}), t;
			}
			let t = await fetch(i, {
				signal: n.signal,
				cache: C ? "no-store" : "default",
				headers: e.headers,
				credentials: e.credentials
			});
			if (!t.ok) throw Error(`${t.status} ${a}`);
			let r = await t.arrayBuffer();
			return u(s, {
				bytes: r.byteLength,
				ms: performance.now() - c
			}), {
				data: r,
				cacheControl: t.headers.get("Cache-Control"),
				expires: t.headers.get("Expires")
			};
		} catch (e) {
			throw u(s, {
				ms: performance.now() - c,
				aborted: e.name === "AbortError",
				error: e.name !== "AbortError"
			}), e;
		}
	}), t.on("styledata", () => {
		S = !0;
	}), t.on("sourcedata", (e) => {
		e.sourceDataType === "metadata" && (S = !0);
	}), t.setTransformRequest((e, t) => s(e, String(t)) ? { url: a(e) } : void 0);
}
var D = (e) => new Promise((t) => e.once("moveend", () => t()));
function O(e, t, n = !1) {
	let r = performance.now();
	return new Promise((i) => {
		let a = setTimeout(() => {
			e.off("idle", o), i(t / 1e3);
		}, t);
		function o() {
			clearTimeout(a), i((performance.now() - r) / 1e3);
		}
		!n && e.loaded() && e.areTilesLoaded() ? o() : e.once("idle", o);
	});
}
function k(e) {
	try {
		let t = e.getCanvas().getContext("webgl2"), n = t?.getExtension("WEBGL_debug_renderer_info");
		return t && n ? String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)) : null;
	} catch {
		return null;
	}
}
var A = "\n.od-bench { position: fixed; right: 12px; bottom: 12px; z-index: 9999; max-width: min(560px, calc(100vw - 24px)); max-height: 70vh; overflow: auto;\n  background: #15171b; color: #f2f2f2; font: 13px/1.4 system-ui, sans-serif; border: 1px solid #3a3f47; border-radius: 6px; padding: 10px 12px; }\n.od-bench h2 { font-size: 14px; margin: 0 0 6px; } .od-bench table { border-collapse: collapse; width: 100%; margin: 6px 0; }\n.od-bench th, .od-bench td { text-align: right; padding: 2px 6px; border-bottom: 1px solid #2b2f36; } .od-bench th[scope=row], .od-bench thead th:first-child { text-align: left; }\n.od-bench button { font: inherit; background: #ffd479; color: #15171b; border: 0; border-radius: 4px; padding: 4px 10px; margin-right: 6px; cursor: pointer; }\n.od-bench button:disabled { opacity: 0.55; cursor: default; } .od-bench :focus-visible { outline: 3px solid #ffd479; outline-offset: 2px; }\n.od-bench .od-muted { color: #b9c0c8; } .od-bench[data-folded=\"1\"] .od-body { display: none; }";
function j(e, t, n) {
	E(e);
	let r = document.createElement("style");
	r.textContent = A, document.head.append(r);
	let i = document.createElement("section");
	i.className = "od-bench", i.setAttribute("aria-label", "Network bench"), i.innerHTML = "<h2><button type=\"button\" class=\"od-fold\" aria-expanded=\"true\">Network bench</button></h2>\n  <div class=\"od-body\">\n    <p class=\"od-muted\">Every tile through one hook, per source. The flight: 30 s, fixed per place, tiles reloaded first.</p>\n    <table class=\"od-live\"><caption class=\"od-muted\" style=\"text-align:left\">Live, since the last reset</caption><thead><tr><th scope=\"col\">Source</th><th scope=\"col\">Req</th><th scope=\"col\">MB</th><th scope=\"col\">ms mean</th><th scope=\"col\">ms P95</th><th scope=\"col\">Err</th></tr></thead><tbody></tbody></table>\n    <p><label><input type=\"checkbox\" class=\"od-cold\"> Cold cache (the browser's HTTP cache bypassed)</label></p>\n    <p><button type=\"button\" class=\"od-run\">Run the 30 s flight</button><button type=\"button\" class=\"od-reset\">Reset counts</button><button type=\"button\" class=\"od-copy\" disabled>Copy results</button></p>\n    <p class=\"od-status\" aria-live=\"polite\"></p>\n    <table class=\"od-runs\"><caption class=\"od-muted\" style=\"text-align:left\">Runs</caption><thead><tr><th scope=\"col\">Run</th><th scope=\"col\">FPS</th><th scope=\"col\">P95 ms</th><th scope=\"col\">&lt;30 fps</th><th scope=\"col\">Req</th><th scope=\"col\">MB</th><th scope=\"col\">Idle s</th></tr></thead><tbody></tbody></table>\n  </div>", document.body.append(i);
	let a = (e) => i.querySelector(e), o = a(".od-live tbody"), s = a(".od-runs tbody"), c = a(".od-status"), l = a(".od-run"), u = a(".od-copy"), d = a(".od-fold");
	d.addEventListener("click", () => {
		let e = i.dataset.folded === "1";
		i.dataset.folded = e ? "0" : "1", d.setAttribute("aria-expanded", String(e));
	}), a(".od-reset").addEventListener("click", () => b.clear());
	let g = (e) => `<td>${e}</td>`, _ = (e) => e.replace(/[&<>"]/g, (e) => `&#${e.charCodeAt(0)};`), x = window.setInterval(() => {
		if (i.dataset.folded === "1") return;
		let e = [...b].map(([e, t]) => f(e, t)).sort((e, t) => t.mb - e.mb), t = p(b);
		o.innerHTML = e.map((e) => `<tr><th scope="row">${_(e.id)}</th>${g(e.requests)}${g(e.mb.toFixed(2))}${g(e.mean.toFixed(0))}${g(e.p95.toFixed(0))}${g(e.errors)}</tr>`).join("") + `<tr><th scope="row">all</th>${g(t.requests)}${g(t.mb.toFixed(2))}${g("")}${g("")}${g(t.errors)}</tr>`;
	}, 1e3);
	e.once("remove", () => {
		window.clearInterval(x), i.remove(), r.remove();
	});
	let S = [], w = !1;
	l.addEventListener("click", async () => {
		let r = t();
		if (!w && r) {
			w = !0, l.disabled = !0, C = a(".od-cold").checked;
			try {
				n();
				let t = h(r), i = t[t.length - 1];
				c.textContent = "Loading the start view (the tiles reloaded)...", e.jumpTo({
					center: i.center,
					zoom: i.zoom,
					pitch: i.pitch,
					bearing: i.bearing
				});
				for (let [t, n] of Object.entries(e.getStyle()?.sources ?? {})) if ([
					"vector",
					"raster",
					"raster-dem"
				].includes(n.type)) try {
					e.refreshTiles(t);
				} catch {}
				await O(e, 3e4, !0), b.clear(), c.textContent = "Flying, please do not touch the map...";
				let a = [], o = performance.now(), l = 0, d = (e) => {
					a.push(e - o), o = e, l = requestAnimationFrame(d);
				};
				l = requestAnimationFrame((e) => {
					o = e, l = requestAnimationFrame(d);
				});
				for (let n of t) {
					let t = D(e), r = {
						center: n.center,
						zoom: n.zoom,
						pitch: n.pitch,
						bearing: n.bearing,
						duration: n.duration,
						essential: !0
					};
					n.fly ? e.flyTo(r) : e.easeTo({
						...r,
						easing: (e) => e * (2 - e)
					}), await t;
				}
				c.textContent = "Waiting for the last tiles...";
				let v = await O(e, 2e4);
				cancelAnimationFrame(l);
				let y = m(a), x = p(b), w = {
					n: S.length + 1,
					place: r.id,
					cold: C,
					...y,
					requests: x.requests,
					mb: x.mb,
					errors: x.errors,
					idle: v,
					sources: [...b].map(([e, t]) => f(e, t)).sort((e, t) => t.mb - e.mb)
				};
				S.push(w);
				let T = document.createElement("tr");
				T.innerHTML = `<th scope="row">${w.n}. ${_(w.place)}${C ? " (cold)" : ""}</th>${g(y.fps.toFixed(0))}${g(y.p95.toFixed(0))}${g(`${y.slow.toFixed(0)}%`)}${g(x.requests)}${g(x.mb.toFixed(1))}${g(v.toFixed(1))}`, s.append(T), u.disabled = !1, c.textContent = `Run ${w.n} done: ${y.fps.toFixed(0)} fps median, P95 ${y.p95.toFixed(0)} ms, ${x.requests} requests, ${x.mb.toFixed(1)} MB.`;
			} catch (e) {
				c.textContent = `Run failed: ${e.message}`;
			} finally {
				C = !1, w = !1, l.disabled = !1;
			}
		}
	}), u.addEventListener("click", async () => {
		let t = v(y(navigator.userAgent, devicePixelRatio, innerWidth, innerHeight, k(e)), S);
		try {
			await navigator.clipboard.writeText(t), c.textContent = "Results copied (Markdown).";
		} catch {
			c.textContent = "Copy is not available here; the table is in the console.", console.info(t);
		}
	});
}
export { j as startBench };
