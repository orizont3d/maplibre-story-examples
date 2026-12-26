import { t as e } from "./data-12-ixFeH.js";
import { u as t } from "./noise-volume-CUMoot2-.js";
var n = /* @__PURE__ */ new Map();
function r(r) {
	if (!n.has(r)) {
		let i = Promise.all([fetch(e(`data/${r}/noise-grid.json`)), fetch(e(`data/${r}/noise-grid.bin`))]).then(async ([e, n]) => e.ok && n.ok ? t(await e.json(), await n.arrayBuffer()) : null).catch(() => null);
		n.set(r, i), i.then((e) => {
			!e && n.get(r) === i && n.delete(r);
		});
	}
	return n.get(r);
}
var i = [50, 95], a = /* @__PURE__ */ new Set(), o = () => i;
function s(e) {
	i = e, a.forEach((t) => t(e));
}
function c(e) {
	return a.add(e), () => {
		a.delete(e);
	};
}
export { r as loadNoiseGrid, c as onVolumeRange, s as setVolumeRange, o as volumeRange };
