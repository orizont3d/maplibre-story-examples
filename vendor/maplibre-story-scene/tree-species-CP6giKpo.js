var e = {
	tei: {
		name: "tei",
		latin: "Tilia",
		en: "Linden",
		ro: "Tei",
		genus: "Tilia",
		species: ["Tilia cordata", "Tilia tomentosa"],
		seed: 16,
		bark: "#5d5246",
		summer: "#58803a",
		autumn: "#c2a83a",
		height: [12, 20],
		transl: .55,
		shape: {
			base: "oak_medium",
			branch: {
				angle: {
					1: 48,
					2: 50,
					3: 34
				},
				children: {
					0: 7,
					1: 4,
					2: 3
				},
				gnarliness: {
					0: .03,
					1: .05,
					2: .08,
					3: .08
				},
				start: {
					1: .32,
					2: .08,
					3: .12
				},
				force: { strength: .004 }
			},
			leaves: {
				count: 20,
				size: 2.1
			}
		}
	},
	artar: {
		name: "artar",
		latin: "Acer platanoides",
		en: "Maple",
		ro: "Arțar",
		genus: "Acer",
		species: ["Acer platanoides"],
		seed: 18,
		bark: "#3f3a34",
		summer: "#4f7a33",
		autumn: "#ecb72b",
		height: [10, 17],
		transl: .6,
		shape: {
			base: "ash_medium",
			branch: {
				angle: {
					1: 62,
					2: 48,
					3: 40
				},
				children: {
					0: 8,
					1: 4,
					2: 3
				},
				length: {
					0: 28,
					1: 32,
					2: 12
				},
				start: {
					1: .5,
					2: .25,
					3: 0
				},
				gnarliness: {
					0: .02,
					1: .08,
					2: .1,
					3: .08
				},
				force: { strength: .02 }
			},
			leaves: {
				count: 16,
				size: 3.4,
				start: .3
			}
		}
	},
	castan: {
		name: "castan",
		latin: "Aesculus hippocastanum",
		en: "Horse chestnut",
		ro: "Castan sălbatic",
		label: {
			en: "Horse chestnut",
			ro: "Castan"
		},
		genus: "Aesculus",
		species: ["Aesculus hippocastanum"],
		seed: 17,
		bark: "#3b322b",
		summer: "#4a6e2c",
		autumn: "#50321e",
		height: [12, 19],
		transl: .35,
		shape: {
			base: "oak_medium",
			branch: {
				angle: {
					1: 42,
					2: 45,
					3: 32
				},
				children: {
					0: 8,
					1: 4,
					2: 3
				},
				length: {
					0: 46,
					1: 15,
					2: 9
				},
				start: {
					1: .2,
					2: .08,
					3: .12
				},
				gnarliness: {
					0: .02,
					1: .03,
					2: .05,
					3: .08
				},
				force: { strength: .015 }
			},
			leaves: {
				count: 15,
				size: 3.6
			}
		}
	},
	mesteacan: {
		name: "mesteacan",
		latin: "Betula pendula",
		en: "Birch",
		ro: "Mesteacăn",
		genus: "Betula",
		species: ["Betula pendula"],
		seed: 16,
		bark: "#d9d4c8",
		summer: "#6b9440",
		autumn: "#d2b84a",
		height: [9, 16],
		transl: .7,
		shape: {
			base: "aspen_medium",
			branch: {
				angle: {
					1: 48,
					2: 40,
					3: 20
				},
				children: {
					0: 9,
					1: 4,
					2: 3
				},
				radius: {
					0: .55,
					1: .35,
					2: .6,
					3: .6
				},
				force: { strength: -.035 }
			},
			leaves: {
				count: 14,
				size: 1.6,
				start: .2
			}
		}
	},
	plop: {
		name: "plop",
		latin: "Populus nigra 'Italica'",
		en: "Poplar",
		ro: "Plop",
		genus: "Populus",
		species: ["Populus nigra"],
		seed: 16,
		bark: "#5a564d",
		summer: "#5a8538",
		autumn: "#b7ad45",
		height: [18, 26],
		transl: .6,
		shape: {
			base: "aspen_medium",
			branch: {
				angle: {
					1: 16,
					2: 18,
					3: 10
				},
				children: {
					0: 12,
					1: 3,
					2: 3
				},
				length: {
					0: 50,
					1: 9,
					2: 6,
					3: 1
				},
				start: {
					1: .12,
					2: .3,
					3: 0
				},
				force: { strength: .05 }
			},
			leaves: {
				count: 12,
				size: 1.9,
				angle: 20
			}
		}
	},
	carpen: {
		name: "carpen",
		latin: "Carpinus betulus",
		en: "Hornbeam",
		ro: "Carpen",
		genus: "Carpinus",
		species: ["Carpinus betulus"],
		seed: 19,
		bark: "#4a4640",
		summer: "#4f7d36",
		autumn: "#766337",
		height: [10, 15],
		transl: .5,
		shape: {
			base: "oak_medium",
			branch: {
				angle: {
					1: 24,
					2: 32,
					3: 26
				},
				children: {
					0: 9,
					1: 4,
					2: 3
				},
				length: {
					0: 50,
					1: 10,
					2: 7.5
				},
				start: {
					1: .28,
					2: .08,
					3: .12
				},
				gnarliness: {
					0: .02,
					1: .03,
					2: .05,
					3: .06
				},
				force: { strength: .06 }
			},
			leaves: {
				count: 22,
				size: 1.6
			}
		}
	},
	stejar: {
		name: "stejar",
		latin: "Quercus robur",
		en: "Oak",
		ro: "Stejar",
		genus: "Quercus",
		species: ["Quercus robur", "Quercus cerris"],
		seed: 16,
		bark: "#4a4036",
		summer: "#4c6f2e",
		autumn: "#8f7a3a",
		height: [16, 26],
		transl: .35,
		shape: {
			base: "oak_medium",
			branch: {
				angle: {
					1: 64,
					2: 58,
					3: 36
				},
				children: {
					0: 6,
					1: 4,
					2: 3
				},
				gnarliness: {
					0: .06,
					1: -.2,
					2: -.2,
					3: .12
				},
				start: {
					1: .3,
					2: .06,
					3: .12
				},
				radius: {
					0: 1.7,
					1: 1,
					2: .72,
					3: 1.2
				},
				force: { strength: -.02 }
			},
			leaves: {
				count: 16,
				size: 2.6
			}
		}
	},
	salcam: {
		name: "salcam",
		latin: "Robinia pseudoacacia",
		en: "Black locust",
		ro: "Salcâm",
		genus: "Robinia",
		species: ["Robinia pseudoacacia"],
		seed: 17,
		bark: "#453b33",
		summer: "#6e8f3e",
		autumn: "#858a08",
		height: [12, 20],
		transl: .65,
		shape: {
			base: "ash_medium",
			branch: {
				angle: {
					1: 52,
					2: 48,
					3: 38
				},
				children: {
					0: 6,
					1: 4,
					2: 3
				},
				gnarliness: {
					0: .07,
					1: .12,
					2: .14,
					3: .1
				},
				start: {
					1: .38,
					2: .1,
					3: .1
				},
				force: { strength: .006 }
			},
			leaves: {
				count: 24,
				size: 1.3
			}
		}
	}
}, t = Object.keys(e), n = {
	name: "generic",
	en: "Generic tree",
	ro: "Copac generic",
	seed: 18,
	bark: "#433d36",
	leaf: "#54605b",
	shape: {
		base: "ash_medium",
		branch: {
			angle: {
				1: 45,
				2: 45,
				3: 40
			},
			children: {
				0: 6,
				1: 4,
				2: 3
			},
			gnarliness: {
				0: 0,
				1: .04,
				2: .05,
				3: .05
			},
			start: {
				1: .4,
				2: .15,
				3: 0
			},
			force: { strength: .01 }
		},
		leaves: {
			count: 14,
			size: 2.8,
			sizeVariance: .3
		}
	}
};
function r(e, t) {
	let n = JSON.parse(JSON.stringify(t[e.base]));
	for (let [t, r] of Object.entries(e.branch ?? {})) t === "force" ? n.branch.force.strength = r.strength : n.branch[t] = {
		...n.branch[t],
		...r
	};
	return Object.assign(n.leaves, e.leaves ?? {}), n;
}
export { r as i, e as n, t as r, n as t };
