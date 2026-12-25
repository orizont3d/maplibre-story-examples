import { t as e } from "./react-B4u1yd7E.js";
var t = e(), n = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
function r(e, t, r = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: n(e),
		size: 24,
		node: t,
		...r.length > 0 ? { aliases: r } : {}
	};
}
var i = (e) => {
	let t = "", n = !1;
	for (let r of e) r === "-" || r === "_" || r <= " " ? n = t.length > 0 : (t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1);
	return t;
}, a = (e) => {
	let t = i(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, o = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), s = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
function c(e) {
	return e != null;
}
function l(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? s.width, a = e.size ?? e.height ?? s.height, l = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...l], d = t.className?.split(" ").filter(Boolean) ?? [], f = t.includeDefaultClasses === !1 ? o(...d) : o("lucide", ...u, ...d), p = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? s["stroke-width"]) * Number(e.size ?? e.width ?? s.width) / Number(t.size ?? t.width ?? s.width) : t.strokeWidth ?? s["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(s).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && c(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && c(t.width) && { [r("width")]: t.width },
			..."height" in t && c(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: p,
			...f && { [r("class")]: f },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
function u(e, t = {}) {
	return l(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
var d = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, f = (0, t.createContext)({}), p = () => (0, t.useContext)(f), m = (0, t.forwardRef)(({ color: e, size: n, width: r, height: i, strokeWidth: a, absoluteStrokeWidth: s, nonScalingStroke: c, className: l = "", children: f, iconNode: m = [], icon: h = {
	node: m,
	aliases: [],
	size: 24
}, ...g }, _) => {
	let { size: v = 24, strokeWidth: y = 2, absoluteStrokeWidth: b = !1, nonScalingStroke: x = !1, color: S = "currentColor", className: C = "" } = p() ?? {}, w = !!f || d(g), [T, E, D = []] = u(h, {
		color: e ?? S,
		width: r ?? n ?? v,
		height: i ?? n ?? v,
		strokeWidth: a ?? y,
		absoluteStrokeWidth: s ?? b,
		nonScalingStroke: c ?? x,
		className: o(C, l),
		hasA11yProp: w,
		attributes: g
	});
	return (0, t.createElement)(T, {
		ref: _,
		...E
	}, [...D.map(([e, n]) => (0, t.createElement)(e, n)), ...Array.isArray(f) ? f : [f]]);
});
function h(e, n = [], i = []) {
	let o = typeof e == "string" ? r(e, n, i) : e, s = (0, t.forwardRef)(({ className: e, ...n }, r) => (0, t.createElement)(m, {
		ref: r,
		icon: o,
		className: e,
		...n
	}));
	return o.name && (s.displayName = a(o.name)), s;
}
var g = {
	name: "castle",
	size: 24,
	node: [
		["path", {
			d: "M10 5V3",
			key: "1y54qe"
		}],
		["path", {
			d: "M14 5V3",
			key: "m6isi"
		}],
		["path", {
			d: "M15 21v-3a3 3 0 0 0-6 0v3",
			key: "lbp5hj"
		}],
		["path", {
			d: "M18 3v8",
			key: "2ollhf"
		}],
		["path", {
			d: "M18 5H6",
			key: "98imr9"
		}],
		["path", {
			d: "M22 11H2",
			key: "1lmjae"
		}],
		["path", {
			d: "M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9",
			key: "1rly83"
		}],
		["path", {
			d: "M6 3v8",
			key: "csox7g"
		}]
	]
};
g.node;
var _ = h(g), v = {
	name: "flag",
	size: 24,
	node: [["path", {
		d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
		key: "1jaruq"
	}]]
};
v.node;
var y = h(v), b = {
	name: "landmark",
	size: 24,
	node: [
		["path", {
			d: "M10 18v-7",
			key: "wt116b"
		}],
		["path", {
			d: "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",
			key: "yxxwt6"
		}],
		["path", {
			d: "M14 18v-7",
			key: "vav6t3"
		}],
		["path", {
			d: "M18 18v-7",
			key: "aexdmj"
		}],
		["path", {
			d: "M3 22h18",
			key: "8prr45"
		}],
		["path", {
			d: "M6 18v-7",
			key: "1ivflk"
		}]
	]
};
b.node;
var x = h(b), S = {
	name: "trees",
	size: 24,
	node: [
		["path", {
			d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z",
			key: "1l6gj6"
		}],
		["path", {
			d: "M7 16v6",
			key: "1a82de"
		}],
		["path", {
			d: "M13 19v3",
			key: "13sx9i"
		}],
		["path", {
			d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",
			key: "1sj9kv"
		}]
	]
};
S.node;
var C = h(S);
export { h as a, _ as i, x as n, y as r, C as t };
