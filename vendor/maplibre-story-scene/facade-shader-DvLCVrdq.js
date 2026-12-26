var e = {
	enabled: !1,
	colour: 1,
	brick: 1,
	soot: 1,
	beltEvery: 6,
	sash: 1,
	ac: .12,
	grime: 1,
	party: 1,
	roof: 1,
	mechEvery: 16,
	towers: 0
}, t = [
	{
		id: "limestone",
		glass: !1,
		wall: "#d8cdb8",
		trim: "#9e937f",
		pane: "#1a2836",
		bay: 2.6,
		storey: 3.7,
		lit: .54,
		warmth: .8,
		reflectivity: 0
	},
	{
		id: "red-brick",
		glass: !1,
		wall: "#a45a45",
		trim: "#cab9a0",
		pane: "#16222e",
		bay: 2.4,
		storey: 3.5,
		lit: .56,
		warmth: .86,
		reflectivity: 0
	},
	{
		id: "blue-glass",
		glass: !0,
		wall: "#1a3a52",
		trim: "#3b4c5b",
		pane: "#1a3a52",
		bay: 2.7,
		storey: 3.9,
		lit: .6,
		warmth: .52,
		reflectivity: .92
	},
	{
		id: "bronze-glass",
		glass: !0,
		wall: "#242220",
		trim: "#3c3631",
		pane: "#242220",
		bay: 2.5,
		storey: 3.8,
		lit: .64,
		warmth: .72,
		reflectivity: .88
	},
	{
		id: "silver-glass",
		glass: !0,
		wall: "#264664",
		trim: "#b0bcc8",
		pane: "#264664",
		bay: 2.9,
		storey: 4.1,
		lit: .58,
		warmth: .48,
		reflectivity: .95
	}
], n = {
	brickH: .24,
	brickL: .56,
	mortar: .016,
	mortarDark: .62,
	brickTone: .14,
	brickWarm: .12,
	sootGone: 180,
	soot: .36,
	sootColour: "#4a4236",
	belt: [.86, 1],
	beltTrim: .62,
	fasciaTrim: .28,
	copingTrim: .8,
	coping: .32,
	beltShadow: .32,
	sashY: .52,
	sashX: .5,
	sashYHalf: .012,
	sashXHalf: .009,
	sashXGain: .55,
	acHalf: .19,
	acHeight: .22,
	acShadow: .42,
	lintel: .14,
	lintelShade: .58,
	jamb: .08,
	jambShade: .42,
	sillOut: .045,
	sillTop: .032,
	sillUnder: .075,
	sillLit: .24,
	sillShade: .42,
	grime: .52,
	grimeSoot: .35,
	grimePool: .36,
	grimeMax: .9,
	frame: .46,
	windowRatio: [.5, .58],
	mullion: .075,
	spandrel: .2,
	curtainGrime: .56,
	curtainPool: .32,
	curtainGrimeMax: .92
};
function r(e) {
	let t = typeof e.year == "number" && e.year > 0 ? e.year : null;
	return e.glass ? t !== null && t < 1980 ? 3 : e.tone < .6 ? 2 : 4 : e.brick ? 1 : e.tone < .8 ? 0 : 1;
}
var i = (e) => {
	let t = e * 91.37 + .137;
	return t - Math.floor(t);
};
function a(e, n) {
	return !n.enabled || !(n.colour >= .5) || e.worship ? null : t[r({
		glass: !1,
		brick: e.material === 1,
		year: e.year,
		tone: i(e.seed)
	})].wall;
}
var o = (e, t) => e + (t === null ? 0 : 16 * (t + 1));
function s(e) {
	return `vec3(${[
		1,
		3,
		5
	].map((t) => (parseInt(e.slice(t, t + 2), 16) / 255).toFixed(4)).join(", ")})`;
}
export { r as a, s as c, o as i, e as n, i as o, t as r, a as s, n as t };
