/**
 * Owner, 30 Dec: no link to a page that doesn't exist. A text link, a chip or a button that points inside the
 * site is kept only when its page is there: a built page, a written guide, or a trip / transfer route that is in
 * the back office's catalog right now (so a new product's links come to life by themselves). External links are
 * kept. API down: product links are left out (the page answers 503 anyway).
 */
import { getCatalog } from './catalog';
import { articles, guidesHref } from '../data/sample/articles';
import { accountPageLive, hubLinks, homeHref, manageBooking } from '../data/navigation';

const PAGES = [homeHref, ...Object.values(hubLinks).map((l) => l.href), '/en/about', '/en/contact', '/en/faq'];

/** A check for internal links: true when the page exists. */
export async function pageCheck(): Promise<(href: string) => boolean> {
	const catalog = await getCatalog();
	const live = new Set<string>([
		...PAGES,
		...(accountPageLive ? [manageBooking.href] : []),
		...articles.map((a) => `${guidesHref}/${a.slug}`),
		...(catalog?.trips.map((t) => t.href) ?? []),
		...(catalog?.routes.map((r) => r.href) ?? []),
	]);
	return (href: string) => {
		if (!href.startsWith('/') || href.startsWith('//')) return true;
		const path = href.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
		return path === '' || live.has(path);
	};
}
