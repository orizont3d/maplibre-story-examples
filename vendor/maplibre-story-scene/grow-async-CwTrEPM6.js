import { r as e, t } from "./ez-trees-layer-qRQZj4Mk.js";
var n = /* @__PURE__ */ new Map(), r = (e) => `${e.name}|${e.seed}|${e.detail ?? "lite"}`;
async function i(i, a = 4e3) {
	let o = i.filter((t) => !e(t.name, t.seed, t.detail) && n.has(r(t))).map((e) => n.get(r(e))), s = i.filter((t) => !e(t.name, t.seed, t.detail) && !n.has(r(t)));
	if (!s.length || typeof Worker > "u") return o.length && await Promise.race([Promise.all(o), new Promise((e) => setTimeout(e, a))]), 0;
	let c, l = () => {}, u = new Promise((e) => {
		l = e;
	});
	for (let e of s) n.set(r(e), u);
	try {
		c = new Worker(new URL(/* @vite-ignore */
			"./assets/grow-worker-CnfOBprb.js",
			"" + import.meta.url
		), { type: "module" });
		let e = await new Promise((e, t) => {
			let n = setTimeout(() => t(/* @__PURE__ */ Error("timeout")), a);
			c.onmessage = (r) => {
				clearTimeout(n), r.data.out ? e(r.data.out) : t(Error(r.data.error));
			}, c.onerror = (e) => {
				clearTimeout(n), t(Error(e.message));
			}, c.postMessage(s);
		});
		return s.forEach((n, r) => t(n.name, n.seed, e[r], n.detail)), o.length && await Promise.race([Promise.all(o), new Promise((e) => setTimeout(e, a))]), s.length;
	} catch {
		return 0;
	} finally {
		c?.terminate();
		for (let e of s) n.delete(r(e));
		l();
	}
}
export { i as growVariants };
