var e = {
	specular: {
		old: "art-globe/earthspec1k.jpg",
		nasa: "art-globe/earthspec-nasa-1k.jpg"
	},
	normal: {
		old: "art-globe/EarthNormal.png",
		nasa: "art-globe/EarthNormal-nasa.png"
	},
	clouds: {
		old: "textures/clouds.png",
		nasa: "textures/clouds-nasa.png"
	},
	"clouds-start": {
		old: "textures/clouds.png",
		nasa: "textures/clouds-nasa.png"
	}
};
function t(e = typeof location > "u" ? "" : location.search) {
	return "nasa";
}
Object.values(e).map((e) => e.old).filter((e, t, n) => n.indexOf(e) === t);
function n(n, r) {
	return e[n][t(r)];
}
export { n, t };
