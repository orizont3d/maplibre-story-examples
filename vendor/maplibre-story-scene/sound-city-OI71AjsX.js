import { o as e } from "./sound-city-CUbEQMAf.js";
var t = "three:sound-city", n = /* @__PURE__ */ new WeakMap();
function r(e) {
	return e && e.length >= 16 ? Number(e.slice(11, 13)) + Number(e.slice(14, 16)) / 60 : null;
}
async function i(i, a, o, s, c) {
	let l = e(o), u = n.get(i), d = l.enabled && !!a.sources?.noise;
	if (u && (!d || u.place !== a.id) && (i.getLayer("three:sound-city") && i.removeLayer(t), n.delete(i)), !d) return;
	let f = n.get(i);
	if (f) {
		f.layer.setLook(l), i.getLayer("three:sound-city") || i.addLayer(f.layer, c);
		return;
	}
	let [{ SoundCityLayer: p }, { loadNoiseGrid: m }] = await Promise.all([import("./sound-city-layer-DlpBcScg.js"), import("./noise-volume-data-4W5K54zb.js")]), h = await m(a.id);
	if (!h || n.get(i) || !i.getStyle()) return;
	let g = new p(h, l, () => r(s()) ?? 13, t);
	i.addLayer(g, c), n.set(i, {
		place: a.id,
		layer: g
	});
}
export { i as setSoundCity };
