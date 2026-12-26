var e = /* @__PURE__ */ new Set(), t = ({ url: e, reason: t }) => `data unavailable: ${e} (${t})`;
function n(n, r, { optional: i, background: a }) {
	let o = a ? {
		url: n,
		reason: r,
		background: a
	} : {
		url: n,
		reason: r
	};
	return i ? (console.warn(t(o)), null) : (console.error(t(o)), e.forEach((e) => {
		try {
			e(o);
		} catch {}
	}), null);
}
async function r(e, { timeoutMs: t = 2e4, fetcher: r = fetch, optional: i = !1, background: a = !1 } = {}) {
	let o = {
		optional: i,
		background: a
	}, s;
	try {
		s = await r(e, { signal: AbortSignal.timeout(t) });
	} catch (r) {
		let i = r?.name;
		return n(e, i === "TimeoutError" || i === "AbortError" ? `no answer in ${Math.round(t / 1e3)} s` : "network error", o);
	}
	if (!s.ok) return n(e, String(s.status), o);
	if ((s.headers.get("content-type") ?? "").startsWith("text/html")) return n(e, `${s.status}, an HTML page`, o);
	try {
		return await s.json();
	} catch (r) {
		let i = r?.name;
		return n(e, i === "TimeoutError" || i === "AbortError" ? `no answer in ${Math.round(t / 1e3)} s` : "not JSON", o);
	}
}
export { r as t };
