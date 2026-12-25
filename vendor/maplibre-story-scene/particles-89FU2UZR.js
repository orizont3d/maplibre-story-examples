var e = {
	exhaust: {
		kind: "exhaust",
		max: 1500,
		life: 1.6,
		size0: .25,
		size1: 1.1,
		rise: .5,
		drift: [.3, .1],
		spread: .25,
		opacity: .35,
		color: "#9a9690"
	},
	dust: {
		kind: "dust",
		max: 1200,
		life: 2.2,
		size0: .4,
		size1: 1.8,
		rise: .25,
		drift: [.6, .2],
		spread: .6,
		opacity: .28,
		color: "#c9bb9a"
	},
	leaf: {
		kind: "leaf",
		max: 2e3,
		life: 6,
		size0: .18,
		size1: .18,
		rise: -.9,
		drift: [.8, .3],
		spread: 1.5,
		opacity: .95,
		color: "#c47a2a"
	},
	rain: {
		kind: "rain",
		max: 4e3,
		life: .8,
		size0: .08,
		size1: .08,
		rise: -9,
		drift: [1.5, .5],
		spread: 6,
		opacity: .5,
		color: "#cfd8e0"
	}
}, t = (e, t) => Math.round(e * ([
	1,
	.6,
	.3,
	0
][Math.max(0, Math.min(3, t | 0))] ?? 0));
export { t as n, e as t };
