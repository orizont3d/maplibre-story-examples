var e = [
	{
		id: "sarmale",
		photo: "day23/dishes/sarmale.jpg",
		ro: "Sarmale",
		hu: "Töltött káposzta",
		de: "Krautwickel",
		limit: "Already in the Kolozsvár cookbook of the 1690s; not exclusive to the city.",
		license: "CC0",
		fromCluj: !1
	},
	{
		id: "papanasi",
		photo: "day23/dishes/papanasi.jpg",
		ro: "Papanași",
		hu: null,
		de: null,
		limit: "On almost every Romanian menu; no claim that it is Cluj's own.",
		license: "CC0",
		fromCluj: !1
	},
	{
		id: "goulash",
		photo: "day23/dishes/goulash.jpg",
		ro: "Gulaș ardelenesc",
		hu: "Gulyásleves",
		de: "Gulasch",
		limit: "Listed on Romanian menus in Cluj-Napoca; its origin was not studied.",
		license: "CC0",
		fromCluj: !1
	},
	{
		id: "kurtoskalacs",
		photo: "day23/dishes/kurtoskalacs.jpg",
		ro: "Kürtőskalács",
		hu: "Kürtőskalács",
		de: "Baumstriezel",
		limit: "Street food of Hungarian influence, present in the city; no vendor verified.",
		license: "CC BY 2.0",
		fromCluj: !0
	},
	{
		id: "langos",
		photo: "day23/dishes/langos.jpg",
		ro: "Langoș",
		hu: "Lángos",
		de: "Langosch",
		limit: "Street food of Hungarian influence, present in the city; no vendor verified.",
		license: "CC0",
		fromCluj: !1
	},
	{
		id: "mici",
		photo: "day23/dishes/mici.jpg",
		ro: "Mici",
		hu: null,
		de: "Mititei",
		limit: "A grill staple across Romania; the claim is not local.",
		license: "CC0",
		fromCluj: !0
	},
	{
		id: "broscuta",
		photo: "day23/dishes/broscuta.jpg",
		ro: "Broscuța",
		hu: null,
		de: null,
		limit: "A pastry seen in Cluj bakeries; its origin was not researched.",
		license: "CC BY 4.0",
		fromCluj: !0
	},
	{
		id: "galuste",
		photo: "day23/dishes/galuste.jpg",
		ro: "Găluște cu prune",
		hu: "Szilvásgombóc",
		de: "Zwetschgenknödel",
		limit: "A dessert common in Transylvania; the photo is from Cluj-Napoca, the claim is not local.",
		license: "CC BY 4.0",
		fromCluj: !0
	}
];
e.filter((e) => e.license.includes("BY-SA")).map((e) => e.id);
var t = {
	plateR: 3900,
	wallBearing: -15,
	tableR: 2.2,
	ring: 1.58,
	saucerR: .19,
	halfArc: 78
};
function n(n = e.length, r = t) {
	let i = r.wallBearing + 180, a = [];
	for (let t = 0; t < n; t++) {
		let o = n === 1 ? .5 : t / (n - 1), s = i - r.halfArc + 2 * r.halfArc * o, c = s * Math.PI / 180, l = r.ring * Math.sin(c), u = r.ring * Math.cos(c);
		a.push({
			id: e[t]?.id ?? `dish${t}`,
			x: l * r.plateR,
			y: u * r.plateR,
			rx: l,
			ry: u,
			r: r.saucerR * r.plateR,
			bearing: s
		});
	}
	return a;
}
var r = {
	from: 0,
	stagger: .5,
	rise: .7,
	to: null,
	fade: .6
}, i = (e) => 1 - (1 - Math.min(1, Math.max(0, e))) ** 3;
function a(e, t, n = r) {
	let a = i((e - n.from - t * n.stagger) / n.rise), o = n.to === null ? 0 : i((e - n.to) / n.fade);
	return {
		k: a,
		alpha: Math.min(a * 1.6, 1) * (1 - o),
		lift: .9 * (1 - a)
	};
}
function o(e) {
	if (!e || typeof e != "object") return null;
	let n = e, i = (e, t, n, r) => typeof e == "number" && isFinite(e) ? Math.min(n, Math.max(t, e)) : r, a = r, o = t;
	return {
		timing: {
			from: i(n.from, 0, 1e4, a.from),
			stagger: i(n.stagger, .05, 5, a.stagger),
			rise: i(n.rise, .1, 5, a.rise),
			to: n.to == null ? null : i(n.to, 0, 1e4, 0),
			fade: i(n.fade, .1, 5, a.fade)
		},
		look: {
			plateR: i(n.plateR, 500, 2e4, o.plateR),
			wallBearing: i(n.wallBearing, -180, 360, o.wallBearing),
			tableR: i(n.tableR, 1.4, 6, o.tableR),
			ring: i(n.ring, 1.3, 3, o.ring),
			saucerR: i(n.saucerR, .08, .3, o.saucerR),
			halfArc: i(n.halfArc, 20, 120, o.halfArc)
		}
	};
}
export { a, n as i, t as n, o, r, e as t };
