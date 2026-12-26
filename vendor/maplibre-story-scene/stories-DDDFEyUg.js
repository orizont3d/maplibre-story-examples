var e = [];
function t(e) {
	let t = e.clip?.everyStep;
	if (!t?.length) return e;
	let n = (e) => [.../* @__PURE__ */ new Set([...e, ...t])];
	return {
		...e,
		modules: n(e.modules ?? []),
		steps: e.steps.map((e) => e.clip === !1 || !e.modules ? e : {
			...e,
			modules: n(e.modules)
		})
	};
}
function n(n) {
	e.splice(0, e.length, ...Object.values(n).map(t).sort((e, t) => e.day - t.day));
}
function r(t) {
	let n = e.filter((e) => e.place === t && e.day > 0);
	if (!n.length) return;
	let r = n[0];
	return {
		id: `tour-${t}`,
		day: 0,
		challenge: "Tour",
		place: t,
		title: {
			ro: "Treizeci de zile în trei minute",
			en: "Thirty days in three minutes"
		},
		objective: {
			ro: "Toate poveștile locului, pe scurt",
			en: "Every story of the place, in short"
		},
		theme: r.theme,
		modules: r.modules,
		projection: r.projection,
		steps: n.map((e) => ({
			cam: e.steps[0].cam,
			duration: 6,
			modules: e.modules,
			theme: e.theme,
			t: e.steps[0].t ?? e.t,
			epoch: e.steps[0].epoch,
			title: {
				ro: `Ziua ${e.day} · ${e.title.ro}`,
				en: `Day ${e.day} · ${e.title.en}`
			},
			text: {
				ro: `Ziua ${e.day}, ${e.challenge}: ${e.title.ro}. ${e.objective.ro}.`,
				en: `Day ${e.day}, ${e.challenge}: ${e.title.en}. ${e.objective.en}.`
			}
		}))
	};
}
function i() {
	let e = (e, t, n, r, i, a, o, s, c = "mercator") => ({
		place: e,
		cam: t,
		duration: n,
		modules: r,
		theme: i,
		projection: c,
		title: {
			ro: s[0],
			en: s[1]
		},
		text: {
			ro: a,
			en: o
		}
	});
	return {
		id: "scales-cluj",
		day: 0,
		challenge: "Tour",
		place: "cluj-napoca",
		title: {
			ro: "Clujul pe trei scări",
			en: "Cluj in three scales"
		},
		objective: {
			ro: "De la Pământ la strada ta",
			en: "From the Earth to your street"
		},
		theme: "noapte",
		modules: [],
		projection: "globe",
		steps: [
			e("cluj-napoca", [
				12,
				32,
				1.6,
				0,
				0
			], 6, [], "noapte", "Pământul noaptea: luminile orașelor se văd din spațiu.", "The Earth at night: the lights of the cities show from space.", ["Pământul", "The Earth"], "globe"),
			e("cluj-napoca", [
				24.9,
				45.9,
				5.3,
				0,
				20
			], 6, [], "noapte", "România. În inima Transilvaniei, Clujul.", "Romania. In the heart of Transylvania, Cluj.", ["România", "Romania"], "globe"),
			e("imprejurimi-cluj", [
				23.59,
				46.77,
				8.2,
				-10,
				45
			], 7, ["relief", "excursii"], "civic", "Împrejurimile: unde ajungi într-o excursie de 3, 6 sau 9 ore.", "The surroundings: where a trip of 3, 6 or 9 hours takes you.", ["Împrejurimile", "The surroundings"]),
			e("imprejurimi-cluj", [
				23.3,
				46.6,
				8.4,
				20,
				50
			], 6, ["liniste-stele"], "noapte", "Departe de drumuri și de lumini: unde e liniște și se văd stelele.", "Far from roads and lights: where it is quiet and the stars show.", ["Liniște și stele", "Quiet and stars"]),
			e("cluj-napoca", [
				23.5899,
				46.7697,
				13.2,
				-20,
				60
			], 7, ["cladiri-3d"], "noapte", "Orașul: zeci de mii de clădiri, fiecare cu înălțimea ei (când o știm).", "The city: tens of thousands of buildings, each at its height (when we know it).", ["Orașul", "The city"]),
			e("cluj-napoca", [
				23.58,
				46.765,
				12.6,
				0,
				40
			], 7, ["terenuri"], "noapte", "Strada ta: cine are un teren gratuit, un loc de joacă sau un parc la 10 minute de mers.", "Your street: who has a free pitch, a playground or a park within a 10-minute walk.", ["Strada ta", "Your street"]),
			e("floresti", [
				23.524,
				46.753,
				13.2,
				0,
				55
			], 7, ["coridor"], "noapte", "Și comuna de alături: Floreștiul intră în oraș aproape doar pe DN1.", "And the commune next door: Floresti enters the city almost only on the DN1.", ["Floreștiul", "Floresti"])
		]
	};
}
var a = (t) => e.find((e) => e.id === t) ?? (t === "scales-cluj" ? i() : t?.startsWith("tour-") ? r(t.slice(5)) : void 0);
function o(e, t) {
	let n = e.text[t], r = e.title?.[t];
	if (!r) return n;
	let i = RegExp(`^${r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[:.\\-]\\s*`, "i"), a = n.replace(i, "");
	return a === n ? n : a.charAt(0).toUpperCase() + a.slice(1);
}
function s(e, t) {
	if (e.title) return e.title[t];
	let n = e.text[t].replace(/\{[^}]*\}/g, "").replace(/\s?\[\d\]/g, "").trim();
	return n.length > 42 ? n.slice(0, 42).replace(/\s+\S*$/, "") + "…" : n;
}
function c(e, t) {
	let n = new Set((t ?? []).filter((e) => e.startsWith("!")).map((e) => e.slice(1)));
	return !n.size || !e.effects?.some((e) => n.has(e)) ? e : {
		...e,
		effects: e.effects.filter((e) => !n.has(e))
	};
}
export { a, e as i, o as n, c as o, s as r, n as t };
