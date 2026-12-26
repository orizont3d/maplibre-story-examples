import { r as e } from "./fx-C6A3OkC5.js";
import { r as t } from "./balloons-DI2TqY6W.js";
var n = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakSet();
function i(e) {
	let t = n.get(e);
	if (!t) return;
	e.off("click", t.click);
	let r = t.box.contains(document.activeElement);
	t.box.remove(), r && e.getCanvas().focus(), e.getLayer("three:balloons") && e.removeLayer("three:balloons"), n.delete(e);
}
function a(e, n) {
	let r = document.documentElement.lang === "ro" ? "ro" : "en", i = t(r), a = document.createElement("div");
	a.className = "od-balloons", a.style.cssText = "position: absolute; left: 12px; bottom: 44px; z-index: 3;";
	let o = document.createElement("button");
	o.type = "button", o.textContent = i.button, o.title = i.hint, o.setAttribute("aria-label", i.hint), o.style.cssText = "min-height: 44px; padding: 8px 14px; border: 1px solid #0f2a3a; border-radius: 999px; background: #ffffff; color: #0f2a3a; font: 600 14px system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif; cursor: pointer;", o.onclick = n;
	let s = document.createElement("span");
	return s.className = "visually-hidden", s.setAttribute("role", "status"), s.setAttribute("aria-live", "polite"), a.append(o, s), e.getContainer().append(a), {
		box: a,
		button: o,
		said: s,
		tx: i
	};
}
async function o(t, o, s) {
	let c = e(o).balloons;
	if (!c.enabled) {
		i(t);
		return;
	}
	let l = n.get(t);
	if (l) l.layer.setLook(c), t.getLayer("three:balloons") || t.addLayer(l.layer, s);
	else if (!r.has(t)) {
		r.add(t);
		try {
			let { BalloonsLayer: e } = await import("./balloons-layer-BSAtoXDR.js");
			if (n.get(t) || !t.getStyle()) return;
			let r = new e(c);
			t.addLayer(r, s);
			let i = (e) => r.launch(e.lngLat);
			t.on("click", i);
			let o = a(t, () => {
				r.launch(t.getCenter()), o.said.textContent = o.tx.said(r.count);
			});
			n.set(t, {
				layer: r,
				click: i,
				box: o.box,
				button: o.button,
				said: o.said
			});
		} catch (e) {
			console.warn("balloons unavailable", e);
		} finally {
			r.delete(t);
		}
	}
}
export { o as setBalloons };
