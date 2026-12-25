import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { d as t } from "./volumes-DH5cxlYH.js";
import { c as n, i as r, o as i, p as a } from "./realism-light-DzWUVCP8.js";
import { d as o } from "./atmosphere-DsO45wM7.js";
import { n as s } from "./realism-light-uniforms-BOvoujtH.js";
import { n as c, w as l } from "./volumes-BjjabKIt.js";
import { t as u } from "./road-effects-rvFU1T7k.js";
var d = /* @__PURE__ */ e({
	applyRealismLight: () => m,
	realismLightNow: () => p,
	realismLightOf: () => f,
	setRealismLight: () => h
}), f = /* @__PURE__ */ new WeakMap(), p = /* @__PURE__ */ new WeakMap();
function m(e, o, u, d, m) {
	let h = n(u);
	if (!h.enabled) return s(e, (e) => {
		e.uRl.value = 0, e.uRlGlow.value = 1, e.uRlCsmOn.value = 0, e.uRlEnvOn.value = 0;
	}), p.get(e) && (p.set(e, null), c.get(e)?.setRealismLight(null, h)), null;
	let g = i(d.altitude, h), _ = t(d.azimuth, d.altitude), v = r(d.altitude), y = a(g), b = h.exposure;
	s(e, (e) => {
		e.uRl.value = 1, e.uRlSun.value.set(_[0], _[1], _[2]).normalize(), e.uRlSunColor.value.set(g.sunColor).multiplyScalar(g.sunDirect / Math.PI), e.uRlHemiSky.value.set(g.hemiSky).multiplyScalar(g.hemiIntensity / Math.PI), e.uRlHemiGround.value.set(g.hemiGround).multiplyScalar(g.hemiIntensity / Math.PI), e.uRlEnvK.value = g.envIntensity, e.uRlEnvMix.value = v, e.uRlExposure.value = b, e.uRlTop.value.set(g.skyTop), e.uRlHorizon.value.set(g.skyHorizon), e.uRlGlow.value = y;
	}), p.set(e, g), c.get(e)?.setRealismLight(g, h);
	let x = l(u, o, m).coverage;
	return f.get(e)?.setMoment(g, t(d.azimuth, d.altitude), Number.isFinite(x) ? x : null, h), e.triggerRepaint(), g;
}
async function h(e, t, r, i, a) {
	let s = n(r), c = f.get(e);
	if (!s.enabled) {
		c && e.getLayer("three:realism-light") && e.removeLayer("three:realism-light"), f.delete(e), m(e, t, r, o(t, i()), i());
		return;
	}
	if (c) !e.getLayer("three:realism-light") && e.getStyle() && e.addLayer(c, a);
	else {
		let { RealismLightLayer: t } = await import("./realism-light-layer-B2baFlFD.js");
		if (f.get(e) || !e.getStyle()) return;
		let n = new t(s);
		e.addLayer(n, a), f.set(e, n);
	}
	let l = i() ?? u(e).time;
	m(e, t, r, o(t, l), l);
}
export { d as n, h as r, m as t };
