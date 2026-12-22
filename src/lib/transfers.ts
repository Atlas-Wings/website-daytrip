import { transferPlaces, transferVehicles, type TransferRoute } from '../data/sample/transfers';

export const transfersHref = '/en/transfers';

const places = new Map(transferPlaces.map((p) => [p.id, p.name]));

/** Display name of a place id; falls back to the id so a missing place is visible, not blank. */
export function placeName(id: string): string {
	return places.get(id) ?? id;
}

/** "Marrakech airport → Marrakech Medina". */
export function routeLabel(route: TransferRoute, arrow = '→'): string {
	return `${placeName(route.from)} ${arrow} ${placeName(route.to)}`;
}

export function routeHref(route: TransferRoute): string {
	return `${transfersHref}/${route.slug}`;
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

/** Largest seat count in the fleet (passengers select). */
export const maxSeats = Math.max(...transferVehicles.map((v) => v.seats));
