var e = {
	enabled: !1,
	color: "",
	speed: 1,
	clearance: 12
}, t = {
	gondola: {
		spacing: 70,
		speed: 5,
		size: 2.4
	},
	mixed_lift: {
		spacing: 45,
		speed: 4,
		size: 2
	},
	chair_lift: {
		spacing: 28,
		speed: 2.3,
		size: 1.4
	},
	cable_car: {
		spacing: 0,
		speed: 8,
		size: 4.5
	}
};
function n(e, n, r, i = 1) {
	let a = t[e], o = a.speed * i;
	if (n <= 0 || o <= 0) return [];
	if (e === "cable_car") {
		let e = n / o, t = 2 * (e + 20), i = (r % t + t) % t, a = i < e ? i / e : i < e + 20 ? 1 : i < 2 * e + 20 ? 1 - (i - e - 20) / e : 0;
		return [{
			s: a * n,
			side: 1
		}, {
			s: (1 - a) * n,
			side: -1
		}];
	}
	let s = 2 * n, c = Math.max(2, Math.round(s / a.spacing)), l = s / c, u = [];
	for (let e = 0; e < c; e++) {
		let t = ((r * o + e * l) % s + s) % s;
		u.push(t < n ? {
			s: t,
			side: 1
		} : {
			s: s - t,
			side: -1
		});
	}
	return u;
}
export { t as n, n as r, e as t };
