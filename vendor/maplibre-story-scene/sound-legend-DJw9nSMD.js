import { i as e } from "./noise-volume-CUMoot2-.js";
var t = .4, n = (e) => {
	let t = e?.fx?.soundLegend;
	return t?.kind ? {
		kind: t.kind,
		mark: t.mark
	} : null;
};
function r(e, r, i = !1) {
	let a = 0;
	for (let o = 0; o < e.steps.length; o++) {
		let s = e.steps[o];
		if (r < a + s.duration || o === e.steps.length - 1) {
			let c = n(s);
			if (!c) return null;
			let l = Math.max(0, r - a), u = n(e.steps[o - 1]), d = n(e.steps[o + 1]), f = u?.kind === c.kind || i ? 1 : Math.min(1, l / t), p = d?.kind === c.kind || i ? 1 : Math.min(1, Math.max(0, (s.duration - l) / t));
			return {
				kind: c.kind,
				alpha: Math.min(f, p),
				mark: c.mark ?? null
			};
		}
		a += s.duration;
	}
	return null;
}
var i = {
	en: {
		estimate: "Estimated by road class (dB)",
		rail: "Railway: same scale, counted apart",
		cloud: "Cloud: color and height from the estimate (dB)",
		cloud2: "shapes decorative · illustrative night profile",
		quiet: "Streets below 53 dB (estimate)",
		ours: "Our estimate",
		official: "Official model, night (Ln)",
		splitNote: "Different indicators: compare by color band, not dB by dB",
		officialDay: "Official model, 24-hour indicator (Lzsn)",
		officialDayTag: "Official model (Lzsn, 24 h)",
		agree: "Is it quiet? Two maps, by category",
		agreeVs: "vs official Lzsn, 24 h",
		grid: "Power lines (OpenStreetMap)",
		kindLine: "line",
		kindCable: "cable",
		kindMinor: "minor line",
		pulses: "Pulses: direction, illustrative",
		roofs: "Large or flat roofs (0.05 ha or more, or flat)"
	},
	ro: {
		estimate: "Estimat după clasa drumului (dB)",
		rail: "Calea ferată: aceeași scară, numărată separat",
		cloud: "Norul: culoarea și înălțimea din estimare (dB)",
		cloud2: "forme decorative · profil de noapte ilustrativ",
		quiet: "Străzi sub 53 dB (estimare)",
		ours: "Estimarea noastră",
		official: "Model oficial, noapte (Ln)",
		splitNote: "Indicatori diferiți: se compară pe benzi de culoare, nu dB cu dB",
		officialDay: "Model oficial, indicator pe 24 de ore (Lzsn)",
		officialDayTag: "Model oficial (Lzsn, 24 h)",
		agree: "E liniște? Două hărți, pe categorii",
		agreeVs: "față de oficial Lzsn, 24 h",
		grid: "Linii electrice (OpenStreetMap)",
		kindLine: "linie",
		kindCable: "cablu",
		kindMinor: "linie minoră",
		pulses: "Pulsuri: direcție, ilustrativ",
		roofs: "Acoperișuri mari sau plate (0,05 ha sau mai mult, sau plate)"
	}
}, a = e, o = [53, 70], s = [
	[50, "#e8f3c6"],
	[55, "#c9d94a"],
	[60, "#f2b134"],
	[65, "#f26b3a"],
	[70, "#e5484d"],
	[75, "#b4186b"],
	[80, "#5e0b45"]
], c = [[45, "#4bd1a0"], ...s.slice(0, 6)];
export { i as a, s as i, o as n, r as o, a as r, c as t };
