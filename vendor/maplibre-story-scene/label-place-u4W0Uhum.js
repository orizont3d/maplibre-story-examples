var e = [
	"ne",
	"se",
	"nw",
	"sw",
	"e",
	"w",
	"n",
	"s"
], t = (e, t, n = 0) => e.x < t.x + t.w + n && t.x < e.x + e.w + n && e.y < t.y + t.h + n && t.y < e.y + e.h + n;
export { t as n, e as t };
