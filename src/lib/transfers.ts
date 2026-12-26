import type { TransferPlace, TransferRoute } from '../data/sample/transfers';

export const transfersHref = '/en/transfers';

/** Place names by id, from the list the page has (the catalog's places). */
export function placeNames(places: TransferPlace[]): (id: string) => string {
	const names = new Map(places.map((p) => [p.id, p.name]));
	// Falls back to the id so a missing place is visible, not blank.
	return (id) => names.get(id) ?? id;
}

/** "Marrakech airport → Marrakech Medina". */
export function routeLabel(route: TransferRoute, name: (id: string) => string, arrow = '→'): string {
	return route.from === route.to ? `Within ${name(route.from)}` : `${name(route.from)} ${arrow} ${name(route.to)}`;
}

/** Where a route links: the transfer form for that route (there are no route pages yet). */
export function routeHref(route: TransferRoute & { bookingUrl?: string }): string {
	return route.bookingUrl ?? `${transfersHref}/${route.slug}`;
}

/** 20 → "20 min", 150 → "2 h 30 min", 240 → "4 h". */
export function formatDuration(minutes: number): string {
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	if (!h) return `${m} min`;
	return m ? `${h} h ${m} min` : `${h} h`;
}

export function formatDistance(km: number): string {
	return `${km} km`;
}
