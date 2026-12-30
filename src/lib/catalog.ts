/**
 * The back office's public catalog (design/website-catalog/contract.md in the back-office repo), turned into the
 * site's own types (data/types.ts), so the components stay as they are.
 *
 * - Read on the server only: on Vercel, the pages that use it render on demand and are cached (ISR, about
 *   5 minutes, astro.config.mjs). A new or changed product shows up without a rebuild.
 * - API down or not set up: every reader returns null (the API answer, never sample data). The page then hides
 *   that block and answers 503, so Vercel keeps serving the last good copy instead of caching the empty one.
 * - Book buttons go to the forms with the bookingUrl the API gives (?p={slug}&aw_brand={brand}).
 */
import { AW_API, AW_BRAND } from 'astro:env/server';
import type { Destination, IconName, Photo, Trip, TripCategory, TripDetail } from '../data/types';
import type { TransferPlace, TransferRoute, TransferVehicle } from '../data/sample/transfers';

// ---------------------------------------------------------------- API shapes (CatalogService records)

interface ApiPhoto {
	url: string;
	alt: string | null;
	width: number | null;
	height: number | null;
}
interface ApiTag {
	id: string;
	name: string;
	slug: string;
	photos?: ApiPhoto[];
	productSlugs?: string[];
}
interface ApiDayTrip {
	id: string;
	slug: string;
	name: string;
	shortText: string | null;
	hub: string | null;
	tags: { slug: string; name: string }[];
	images: ApiPhoto[];
	priceFrom: number | null;
	oldPriceFrom: number | null;
	priceUnit: 'person' | 'vehicle';
	durationMinutes: number | null;
	groupType: 'private' | 'shared' | 'both' | null;
	pickup: boolean;
	badge: string | null;
	freeCancellationHours: number | null;
	rating: number | null;
	reviewCount: number | null;
	featured: boolean | null;
	bookingUrl: string;
}
interface ApiCar {
	vehicleId: string;
	name: string;
	seats: number | null;
	luggage: number | null;
	oneWay: number | null;
	roundTrip: number | null;
}
interface ApiTransfer {
	slug: string;
	name: string;
	shortText: string | null;
	roundTripOn: boolean;
	roundTripOnly: boolean;
	kind: string;
	type: string;
	route: { airport: { code: string; name: string } | null; from: string | null; to: string | null; golfCourse: string | null };
	priceFrom: number | null;
	fixedPrice: number | null;
	cars: ApiCar[];
	durationMinutes: number | null;
	distanceKm: number | null;
	popular: boolean | null;
	bookingUrl: string;
}
interface ApiCatalog {
	brand: { publicId: string; name: string; contact?: { whatsapp: string | null } | null };
	destinations: ApiTag[];
	labels: ApiTag[];
	dayTrips: ApiDayTrip[];
	transfers: ApiTransfer[];
}
interface ApiOption {
	id: string;
	name: string;
	description: string | null;
	priceFrom: number | null;
	priceUnit: 'person' | 'vehicle';
	durationMinutes: number | null;
	privacy: 'shared' | 'private' | null;
	ribbon: string | null;
}
interface ApiDayTripPage {
	card: ApiDayTrip;
	/** The product's active options (owner, 30 Dec: chosen on the trip page, sent to the form as option=<id>). */
	options?: ApiOption[];
	seo: { title: string; description: string | null };
	overview: string[];
	included: string[];
	excluded: string[];
	pickup: { available: boolean; intro: string | null; areas: string[]; window: string | null; note: string | null };
	itinerary: { timeLabel: string | null; title: string; text: string | null; optional: boolean | null }[];
	goodToKnow: string[];
	cancellation: string | null;
	faq: { question: string; answer: string }[];
	similar: string[];
}
interface ApiTransfers {
	vehicles: { id: string; name: string; seats: number | null; luggage: number | null; imageUrl: string | null }[];
	routes: ApiTransfer[];
}

// ---------------------------------------------------------------- reading

const TIMEOUT_MS = 8000;

/** True when the site is set up to read the catalog (AW_API and AW_BRAND). */
export const catalogConfigured = (): boolean => !!(AW_API && AW_BRAND);

async function get<T>(path: string): Promise<T | null | 'not_found'> {
	if (!catalogConfigured()) return null;
	const url = `${AW_API!.replace(/\/+$/, '')}/api/public/catalog${path}${path.includes('?') ? '&' : '?'}brand=${encodeURIComponent(AW_BRAND!)}`;
	try {
		const res = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(TIMEOUT_MS) });
		if (res.status === 404 && path.startsWith('/products/')) return 'not_found';
		if (!res.ok) {
			console.warn(`[catalog] ${res.status} for ${path}`);
			return null;
		}
		return (await res.json()) as T;
	} catch (error) {
		console.warn(`[catalog] ${path}: ${(error as Error).message}`);
		return null;
	}
}

// One read per request, even when several components ask (Astro renders a page in one go).
let pending: { at: number; value: Promise<ApiCatalog | null> } | null = null;
function catalogOnce(): Promise<ApiCatalog | null> {
	if (!pending || Date.now() - pending.at > 30_000) {
		pending = { at: Date.now(), value: get<ApiCatalog>('').then((r) => (r === 'not_found' ? null : r)) };
	}
	return pending.value;
}

// ---------------------------------------------------------------- mapping

const HUBS: TripCategory[] = ['day-trips', 'activities', 'tours'];
const hubOf = (hub: string | null): TripCategory => (HUBS.includes(hub as TripCategory) ? (hub as TripCategory) : 'day-trips');

/** The API has no image sizes in v1: a nominal size gives <Picture> its aspect ratio (the CSS crops with cover). */
const photo = (p: ApiPhoto, w: number, h: number, alt: string): Photo & { sample: false } => ({
	src: p.url,
	width: p.width ?? w,
	height: p.height ?? h,
	alt: p.alt || alt,
	sample: false,
});

/** 600 → "10 h", 90 → "1 h 30", 45 → "45 min". */
export function durationLabel(minutes: number | null, long = false): string | null {
	if (!minutes) return null;
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	if (long) return h ? `${h} ${h === 1 ? 'hour' : 'hours'}${m ? ` ${m} min` : ''}` : `${m} minutes`;
	return h ? `${h} h${m ? ` ${m}` : ''}` : `${m} min`;
}

const groupLabel = (g: ApiDayTrip['groupType']): string | null => (g === 'private' ? 'Private' : g === 'shared' ? 'Small group' : g === 'both' ? 'Private or group' : null);

export interface CatalogTrip extends Trip {
	slug: string;
	bookingUrl: string;
	/** Tag slugs (labels and destinations): the hub's filter tabs. */
	themes: string[];
	tags: { slug: string; name: string }[];
	featured: boolean;
	shortText: string | null;
}

function toTrip(t: ApiDayTrip): CatalogTrip {
	const hub = hubOf(t.hub);
	const meta: { icon: IconName; label: string }[] = [];
	const dur = durationLabel(t.durationMinutes);
	if (dur) meta.push({ icon: 'clock', label: dur });
	const group = groupLabel(t.groupType);
	if (group) meta.push({ icon: 'group', label: group });
	if (t.pickup) meta.push({ icon: 'car', label: 'Pickup' });
	return {
		id: t.slug,
		slug: t.slug,
		title: t.name,
		href: `/en/${hub}/${t.slug}`,
		category: hub,
		images: t.images.slice(0, 5).map((p) => photo(p, 900, 900, t.name)),
		badge: t.badge ?? undefined,
		meta,
		priceFrom: t.priceFrom ?? 0,
		priceUnit: t.priceUnit === 'vehicle' ? 'vehicle' : 'person',
		// No reviews in the back office yet: 0 hides the stars everywhere.
		rating: t.rating ?? 0,
		reviewCount: t.reviewCount ?? 0,
		freeCancellation: t.freeCancellationHours != null,
		theme: t.tags[0]?.slug,
		durationHours: t.durationMinutes ? t.durationMinutes / 60 : undefined,
		bookingUrl: t.bookingUrl,
		themes: t.tags.map((x) => x.slug),
		tags: t.tags,
		featured: !!t.featured,
		shortText: t.shortText,
		sample: false,
	};
}

export interface SiteCatalog {
	brand: { publicId: string; name: string; whatsapp: string | null };
	trips: CatalogTrip[];
	/** Destination tag slugs (to tell them from labels in a trip's tags). */
	destinationSlugs: Set<string>;
	destinations: Destination[];
	/** The transfer routes that have a page (a price and two ends), for the popular links. */
	routes: { name: string; href: string }[];
	/** The home promo: the first airport transfer (a "Featured" one first). */
	airportPromo: { title: string; href: string; priceFrom: number } | null;
}

/** Every trip of the brand, mapped; null when the API can't be read. */
export async function getCatalog(): Promise<SiteCatalog | null> {
	const c = await catalogOnce();
	if (!c) return null;
	const trips = c.dayTrips.filter((t) => t.priceFrom != null).map(toTrip);
	const bySlug = new Map(trips.map((t) => [t.slug, t]));
	const destinations: Destination[] = c.destinations
		.map((d) => {
			const products = (d.productSlugs ?? []).map((s) => bySlug.get(s)).filter((t): t is CatalogTrip => !!t);
			const first = products[0];
			const photos = (d.photos ?? []).map((p) => photo(p, 800, 1000, d.name));
			if (!first || !photos.length) return null;
			while (photos.length < 3) photos.push(photos[photos.length % Math.max(1, photos.length)]);
			return {
				name: d.name,
				title: first.title,
				line: oneLine(first.shortText) ?? '',
				duration: durationLabel(first.durationHours ? Math.round(first.durationHours * 60) : null, true) ?? '',
				// The shown trip's own price and unit (not the cheapest of the destination's other trips).
				priceFrom: first.priceFrom,
				priceUnit: first.priceUnit,
				href: products.length === 1 ? first.href : `${hubHref(first.category)}?theme=${d.slug}`,
				photos: [photos[0], photos[1], photos[2]] as [Photo, Photo, Photo],
				sample: false,
			};
		})
		.filter((d): d is Destination => !!d);
	const airports = c.transfers.filter((t) => t.kind === 'AIRPORT' && t.priceFrom != null);
	const promo = airports.find((t) => t.popular) ?? airports[0];
	return {
		brand: { publicId: c.brand.publicId, name: c.brand.name, whatsapp: c.brand.contact?.whatsapp ?? null },
		trips,
		destinationSlugs: new Set(c.destinations.map((d) => d.slug)),
		destinations,
		routes: c.transfers.flatMap((r) => (toRoute(r, (n) => (n ? placeId(n) : null)) ? [{ name: r.name, href: `/en/transfers/${r.slug}` }] : [])),
		airportPromo: promo ? { title: promo.name, href: `/en/transfers/${promo.slug}`, priceFrom: promo.priceFrom! } : null,
	};
}

export const hubHref = (hub: TripCategory) => `/en/${hub}`;

/** The first sentence (or 140 characters) of a text, for one-line blurbs. */
function oneLine(text: string | null): string | null {
	if (!text) return null;
	const first = text.split(/(?<=[.!?])\s/)[0];
	return first.length > 160 ? `${first.slice(0, 157).trimEnd()}…` : first;
}

/** The home grid: the trips with the "Featured" label, else the first 8. */
export function homeTrips(c: SiteCatalog): CatalogTrip[] {
	const featured = c.trips.filter((t) => t.featured);
	return (featured.length ? featured : c.trips).slice(0, 8);
}

export const tripsIn = (c: SiteCatalog, hub: TripCategory) => c.trips.filter((t) => t.category === hub);

// ---------------------------------------------------------------- one product page

/** One option of a trip, as the trip page shows it. */
export interface TripOption {
	id: string;
	name: string;
	description: string | null;
	priceFrom: number;
	priceUnit: 'person' | 'vehicle';
	durationMinutes: number | null;
	privacy: 'shared' | 'private' | null;
	ribbon: string | null;
}

export interface CatalogTripPage {
	trip: TripDetail & { bookingUrl: string; options: TripOption[] };
	similar: CatalogTrip[];
}

/** A day-trip page for a hub; 'not_found' (404) when it doesn't exist or sits in another hub; null when the API is down. */
export async function getTripPage(slug: string, hub: TripCategory): Promise<CatalogTripPage | 'not_found' | null> {
	if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(slug)) return 'not_found';
	const [page, catalog] = await Promise.all([get<ApiDayTripPage>(`/products/${encodeURIComponent(slug)}`), getCatalog()]);
	if (page === 'not_found') return 'not_found';
	if (!page || !('card' in page) || !page.card || !('hub' in page.card)) return page ? 'not_found' : null;
	const card = toTrip(page.card);
	if (card.category !== hub) return 'not_found';
	const p = page;
	const facts: { icon: IconName; label: string }[] = [];
	const dur = durationLabel(p.card.durationMinutes, true);
	if (dur) facts.push({ icon: 'clock', label: dur });
	const group = groupLabel(p.card.groupType);
	if (group) facts.push({ icon: 'group', label: group });
	if (p.card.pickup) facts.push({ icon: 'car', label: 'Hotel pickup' });
	if (p.card.freeCancellationHours != null) facts.push({ icon: 'refund', label: 'Free cancellation' });
	const notes: { keyword: string; text: string }[] = [];
	if (p.card.freeCancellationHours != null) notes.push({ keyword: 'Free cancellation', text: `up to ${p.card.freeCancellationHours} hours before` });
	notes.push({ keyword: 'Reserve now', text: 'and confirm with the local team' });
	const trip: TripDetail & { bookingUrl: string; options: TripOption[] } = {
		slug: card.slug,
		category: card.category,
		title: card.title,
		shortTitle: card.title,
		seo: { title: `${p.seo.title} | DayTrip`, description: p.seo.description ?? card.shortText ?? card.title },
		rating: card.rating,
		reviewCount: card.reviewCount,
		facts,
		photos: p.card.images.slice(0, 8).map((x) => photo(x, 1600, 1067, card.title)),
		priceFrom: card.priceFrom,
		priceUnit: card.priceUnit,
		bookingNotes: notes,
		overview: p.overview,
		included: p.included,
		excluded: p.excluded,
		pickup: { intro: p.pickup.intro ?? '', areas: p.pickup.areas, window: p.pickup.window ?? '', note: p.pickup.note ?? '' },
		itinerary: p.itinerary.map((s) => ({ time: s.timeLabel ?? '', title: s.title, text: s.text ?? '', optional: !!s.optional })),
		goodToKnow: p.goodToKnow,
		cancellation: { title: 'Cancellation policy', text: p.cancellation ?? '', cta: { label: 'Book this trip', href: card.bookingUrl } },
		questions: { title: 'Questions?', text: 'Our team in Marrakech answers on WhatsApp, usually within minutes.', cta: { label: 'Contact us', href: '/en/contact' } },
		faq: p.faq,
		reviews: { breakdown: [0, 0, 0, 0, 0], guestPhotos: [], items: [] },
		similar: p.similar,
		bookingUrl: card.bookingUrl,
		options: (p.options ?? [])
			.filter((o) => o.id && o.priceFrom != null)
			.map((o) => ({
				id: o.id,
				name: o.name,
				description: o.description?.trim() || null,
				priceFrom: o.priceFrom!,
				priceUnit: o.priceUnit === 'vehicle' ? 'vehicle' : 'person',
				durationMinutes: o.durationMinutes,
				privacy: o.privacy === 'shared' || o.privacy === 'private' ? o.privacy : null,
				ribbon: o.ribbon?.trim() || null,
			})),
		sample: false,
	};
	const bySlug = new Map((catalog?.trips ?? []).map((t) => [t.slug, t]));
	const similar = p.similar.map((s) => bySlug.get(s)).filter((t): t is CatalogTrip => !!t);
	return { trip, similar };
}

// ---------------------------------------------------------------- transfers

export interface CatalogRoute extends TransferRoute {
	name: string;
	bookingUrl: string;
}
export interface CatalogTransfers {
	places: TransferPlace[];
	vehicles: TransferVehicle[];
	routes: CatalogRoute[];
}

const placeId = (name: string) =>
	name
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

/** A transfer product as the site's route; null when it has no price or no two ends. `add` names the places. */
function toRoute(r: ApiTransfer, add: (name: string | null | undefined) => string | null): CatalogRoute | null {
	if (r.priceFrom == null) return null;
	// The route's two ends, in the order a traveller reads them.
	const ends: [string | null, string | null] =
		r.kind === 'AIRPORT' ? [add(r.route.airport?.name), add(r.route.from)]
			: r.kind === 'GOLF' ? [add(r.route.from), add(r.route.golfCourse)]
				: [add(r.route.from), add(r.route.to ?? r.route.from)];
	if (!ends[0] || !ends[1]) return null;
	return {
		slug: r.slug,
		name: r.name,
		from: ends[0],
		to: ends[1],
		type: r.kind === 'AIRPORT' ? 'airport' : r.kind === 'GOLF' ? 'golf' : 'city',
		durationMinutes: r.durationMinutes,
		distanceKm: r.distanceKm,
		priceFrom: r.priceFrom,
		vehicles: r.cars.filter((c) => c.oneWay != null).map((c) => ({ vehicle: c.vehicleId, price: c.oneWay! })),
		popular: !!r.popular,
		bookingUrl: r.bookingUrl,
		sample: false,
	};
}

/** The transfer routes, places and cars; null when the API is down. */
export async function getTransfers(): Promise<CatalogTransfers | null> {
	const t = await get<ApiTransfers>('/transfers');
	if (!t || t === 'not_found') return null;
	const places = new Map<string, string>();
	const add = (name: string | null | undefined) => {
		if (!name) return null;
		const id = placeId(name);
		if (!places.has(id)) places.set(id, name);
		return id;
	};
	const routes = t.routes.map((r) => toRoute(r, add)).filter((r): r is CatalogRoute => !!r);
	const vehicles: TransferVehicle[] = t.vehicles
		.filter((v) => v.seats)
		.map((v) => ({ id: v.id, name: v.name, model: '', seats: v.seats!, luggage: v.luggage ?? 0, text: '', sample: false }));
	return { places: [...places].map(([id, name]) => ({ id, name })), vehicles, routes };
}

// ---------------------------------------------------------------- guides

/**
 * The guides name their trips by the sample ids (data/sample/trips.ts). A sample trip's page slug (the end of
 * its href) is matched to the catalog's slug, so a guide shows the real trip and price once a product with that
 * slug exists in the back office, and leaves the card out until then (never a sample price).
 */
export async function tripsForGuide(ids: string[]): Promise<Map<string, CatalogTrip>> {
	const [{ topTrips }, catalog] = await Promise.all([import('../data/sample/trips'), getCatalog()]);
	const out = new Map<string, CatalogTrip>();
	if (!catalog) return out;
	const bySlug = new Map(catalog.trips.map((t) => [t.slug, t]));
	for (const id of ids) {
		const sample = topTrips.find((t) => t.id === id);
		const slug = sample?.href.split('/').pop();
		const real = slug ? bySlug.get(slug) : undefined;
		if (real) out.set(id, real);
	}
	return out;
}

// ---------------------------------------------------------------- one transfer route page

export interface CatalogRoutePage {
	route: CatalogRoute;
	/** "Marrakech Menara Airport", "Marrakech": the two ends' names. */
	fromName: string;
	toName: string;
	shortText: string | null;
	roundTrip: 'on' | 'only' | 'off';
	/** One line per car: seats, bags, one-way and round-trip price. */
	cars: { name: string; seats: number | null; luggage: number | null; oneWay: number | null; roundTrip: number | null }[];
	freeCancellationHours: number | null;
	flightRequired: boolean;
	seo: { title: string; description: string };
}

interface ApiTransferPage {
	card: ApiTransfer & { cars: ApiCar[] };
	seo: { title: string; description: string | null };
	rules: { freeCancellationHours?: number | null; flightRequired?: boolean | null } | null;
}

/** A transfer route page; 'not_found' (404) for an unknown slug or a day trip; null when the API is down. */
export async function getRoutePage(slug: string): Promise<CatalogRoutePage | 'not_found' | null> {
	if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(slug)) return 'not_found';
	const page = await get<ApiTransferPage>(`/products/${encodeURIComponent(slug)}`);
	if (page === 'not_found') return 'not_found';
	if (!page) return null;
	if (!page.card || !('kind' in page.card) || !page.card.kind) return 'not_found';
	const names = new Map<string, string>();
	const add = (name: string | null | undefined) => {
		if (!name) return null;
		const id = placeId(name);
		names.set(id, name);
		return id;
	};
	const route = toRoute(page.card, add);
	if (!route) return 'not_found';
	const fromName = names.get(route.from) ?? route.from;
	const toName = names.get(route.to) ?? route.to;
	const label = route.from === route.to ? `Transfers within ${fromName}` : `${fromName} to ${toName} transfer`;
	return {
		route,
		fromName,
		toName,
		shortText: page.card.shortText,
		roundTrip: page.card.roundTripOnly ? 'only' : page.card.roundTripOn ? 'on' : 'off',
		cars: page.card.cars.map((c) => ({ name: c.name, seats: c.seats, luggage: c.luggage, oneWay: c.oneWay, roundTrip: c.roundTrip })),
		freeCancellationHours: page.rules?.freeCancellationHours ?? null,
		flightRequired: !!page.rules?.flightRequired,
		seo: { title: `${label} | DayTrip`, description: page.seo.description ?? page.card.shortText ?? `${label}: a fixed price per car, your driver waits for you.` },
	};
}
