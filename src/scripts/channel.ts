// Channels (owner, 26 Dec; contract BackOffice/design/channels/visits-contract.md).
// - On landing: the channel is the link's utm_* / aw_ch; untagged, it is the referring site (a search engine, a social
//   network...), sent on as utm_source=<host>&utm_medium=referral. A typed address has none (Direct).
//   It is kept for 30 days, as the forms keep theirs (lib/arrival.ts there): a new tagged link replaces it; a referring
//   site replaces only an older referring site, never a tag. The tracking params leave the address once read.
// - One visit per browsing session to POST /api/public/visits: fire and forget (sendBeacon), no personal data,
//   never from localhost or a preview (*.vercel.app). A session ends after 30 idle minutes (shared by the tabs);
//   a new tagged link starts a new one.
// - Every link to the forms gets the channel at click time, in the browser: the pages are cached (ISR), so the
//   cached HTML never carries one visitor's channel.

const KEY = 'aw_channel';
const VISIT_KEY = 'aw_visit_at'; // last page seen (ms); a visit ends after 30 idle minutes, as in web analytics
const VISIT_IDLE_MS = 30 * 60 * 1000;
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // as the forms' arrivalTtlDays
const TAG_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'aw_ch'] as const;
type Tags = Partial<Record<(typeof TAG_KEYS)[number], string>>;
interface Saved { tags: Tags; kind: 'tag' | 'referrer'; expires: number }

const isFormsHost = (host: string) => /(^|\.)atlaswings\.ma$/i.test(host) && !/^api\./i.test(host);

function read(): Saved | null {
	try {
		const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null;
		return s && s.expires > Date.now() && s.tags ? s : null;
	} catch {
		return null;
	}
}
function save(s: Saved) {
	try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked: this page still works */ }
}

/** The host of an outside referring site (not this site, not the forms), else null. */
function referrerHost(): string | null {
	try {
		if (!document.referrer) return null;
		const h = new URL(document.referrer).hostname.toLowerCase();
		if (!h || h === location.hostname.toLowerCase() || isFormsHost(h)) return null;
		return h;
	} catch {
		return null;
	}
}

let current: Tags = {};

/** Adds the visitor's channel to a link to the forms (never replaces a channel the link already has). */
export function withChannel(href: string): string {
	try {
		const u = new URL(href, location.href);
		if (!isFormsHost(u.hostname) && !u.searchParams.has('aw_brand')) return href;
		if (TAG_KEYS.some((k) => u.searchParams.has(k))) return href;
		const entries = Object.entries(current).filter(([, v]) => v);
		if (!entries.length) return href;
		for (const [k, v] of entries) u.searchParams.set(k, v!);
		return u.toString();
	} catch {
		return href;
	}
}

function capture(landing: URL) {
	const p = landing.searchParams;
	const tags: Tags = {};
	for (const k of TAG_KEYS) {
		const v = p.get(k)?.trim();
		if (v) tags[k] = v.slice(0, 200);
	}
	const saved = read();
	const ref = referrerHost();
	if (Object.keys(tags).length) {
		save({ tags, kind: 'tag', expires: Date.now() + TTL_MS });
		current = tags;
	} else if (ref && saved?.kind !== 'tag') {
		const t: Tags = { utm_source: ref, utm_medium: 'referral' };
		save({ tags: t, kind: 'referrer', expires: Date.now() + TTL_MS });
		current = t;
	} else {
		current = saved?.tags ?? {};
	}
	// Clean the address (the channel is kept above).
	let changed = false;
	for (const k of TAG_KEYS) if (p.has(k)) { p.delete(k); changed = true; }
	if (changed) history.replaceState(history.state, '', landing.pathname + (p.toString() ? `?${p}` : '') + landing.hash);
	return { tags, ref };
}

function sendVisit(api: string, brand: string, landing: URL, tags: Tags, ref: string | null) {
	try {
		const h = location.hostname;
		const test = localStorage.getItem('aw_visit_test') === '1'; // dev check only
		if (!test && (h === 'localhost' || h === '[::1]' || /^127\./.test(h) || h.endsWith('.vercel.app'))) return;
		const last = Number(localStorage.getItem(VISIT_KEY) || 0);
		localStorage.setItem(VISIT_KEY, String(Date.now()));
		if (Date.now() - last < VISIT_IDLE_MS && !Object.keys(tags).length) return; // same visit
		const body = JSON.stringify({
			brand,
			...(tags.aw_ch || tags.utm_source ? { channel: tags.aw_ch || tags.utm_source } : {}),
			...(ref ? { referrerHost: ref } : {}),
			landingPath: landing.pathname.slice(0, 200),
		});
		const url = `${api.replace(/\/+$/, '')}/api/public/visits`;
		// text/plain JSON (accepted by the server): no CORS preflight, and the beacon survives leaving the page.
		if (!(navigator.sendBeacon && navigator.sendBeacon(url, new Blob([body], { type: 'text/plain' })))) {
			fetch(url, { method: 'POST', body, headers: { 'Content-Type': 'text/plain' }, keepalive: true, mode: 'cors' }).catch(() => {});
		}
	} catch {
		/* never breaks the page */
	}
}

export function initChannel() {
	try {
		const landing = new URL(location.href);
		const { tags, ref } = capture(landing);
		const root = document.documentElement;
		const api = root.dataset.awApi, brand = root.dataset.awBrand;
		if (api && brand) sendVisit(api, brand, landing, tags, ref);
		// Links to the forms: add the channel as the visitor follows them (mouse, keyboard, middle click).
		const decorate = (e: Event) => {
			const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
			if (!a) return;
			const next = withChannel(a.href);
			if (next !== a.href) a.href = next;
		};
		document.addEventListener('click', decorate, true);
		document.addEventListener('auxclick', decorate, true);
		document.addEventListener('contextmenu', decorate, true);
	} catch {
		/* never breaks the page */
	}
}
