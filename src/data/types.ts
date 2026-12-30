import type { RemotePhoto } from '../lib/unsplash';

export type IconName =
	| 'pin'
	| 'cal'
	| 'user'
	| 'search'
	| 'heart'
	| 'star'
	| 'clock'
	| 'car'
	| 'group'
	| 'shield'
	| 'refund'
	| 'card'
	| 'chat'
	| 'check'
	| 'left'
	| 'right'
	| 'menu'
	| 'close'
	| 'globe'
	| 'down'
	| 'facebook'
	| 'instagram'
	| 'tiktok'
	| 'pinterest'
	| 'pause'
	| 'play'
	| 'eye'
	| 'share'
	| 'plus'
	| 'minus'
	| 'gallery'
	| 'question'
	| 'call'
	| 'sms';

export interface Photo extends RemotePhoto {
	alt: string;
}

export interface NavLink {
	label: string;
	href: string;
}

/** Every record that holds a price, rating, number or unconfirmed claim carries `sample`. Never ship `sample: true`. */
export interface Sampled {
	sample: boolean;
}

export type TripCategory = 'day-trips' | 'activities' | 'tours' | 'transfers';

export interface Trip extends Sampled {
	id: string;
	title: string;
	href: string;
	category: TripCategory;
	/** 1–5 photos; the first is the cover and the only one loaded up front. */
	images: (Photo & Sampled)[];
	badge?: string;
	meta: { icon: IconName; label: string }[];
	/** In euros (the only currency); display with formatPrice. */
	priceFrom: number;
	priceUnit: 'person' | 'vehicle';
	rating: number;
	reviewCount: number;
	freeCancellation: boolean;
	/** Hub sub-category (filter tab), e.g. "mountains". Optional until every trip has one. */
	theme?: string;
	/** Length in hours, for sorting by duration (3 days = 72). */
	durationHours?: number;
}

/** How long a trip takes; sets the destination's group and pin colour. */
/** A tab in "Where we go from Marrakech". */
export interface Destination extends Sampled {
	/** Tab label, e.g. "Ouzoud". */
	name: string;
	/** Trip name, used in the link, e.g. "Ouzoud Waterfalls day trip". */
	title: string;
	/** One short line about it. */
	line: string;
	/** Trip length, e.g. "10 hours". */
	duration: string;
	priceFrom: number; // EUR
	/** The shown trip's price unit (left out = per person). */
	priceUnit?: 'person' | 'vehicle';
	href: string;
	/** Front photo first, then the two behind it. */
	photos: [Photo, Photo, Photo];
}

export interface Guide extends Sampled {
	category: string;
	title: string;
	excerpt: string;
	/** ISO date, e.g. 2026-10-14. */
	publishedAt: string;
	readingMinutes: number;
	/** View count; sample numbers until the backend supplies real ones. */
	views: number;
	author: string;
	href: string;
	photo: Photo;
}

export interface Testimonial extends Sampled {
	initials: string;
	name: string;
	country: string;
	trip: string;
	rating: number;
	quote: string;
}

/** A "why us" reason. Its spot drawing is why-<n>.svg, in reason order. */
export interface Feature extends Sampled {
	title: string;
	text: string;
	/** Nudge for its background shape only, [x, y] px at the 56px size (SpotArt). */
	shapeOffset?: [number, number];
}

/** A trust-row point: a hand-drawn illustration instead of an icon. */
export interface TrustPoint extends Sampled {
	/** File name in src/assets/illustrations/, without ".svg". */
	art: string;
	title: string;
	text: string;
	/** Nudge for its background shape only, [x, y] px at the 56px size (SpotArt). */
	shapeOffset?: [number, number];
}

/** One review on a trip page. Sample reviews are never output as structured data. */
export interface Review extends Sampled {
	name: string;
	country: string;
	/** ISO date the trip was taken, e.g. 2026-10-14. */
	date: string;
	rating: number;
	title?: string;
	text: string;
	photo?: Photo;
}

/** A step of the day, shown on the "What to expect" timeline. */
export interface ItineraryStep {
	/** "08:00", or a short phrase like "Afternoon". */
	time: string;
	title: string;
	text: string;
	/** An optional extra (e.g. the boat ride): shown with a small "Optional" tag. */
	optional?: boolean;
}

/**
 * Everything a trip page shows. The backend replaces the sample module with real data later;
 * keep every visible string here, not in the components.
 */
export interface TripDetail extends Sampled {
	/** URL segment under its category, e.g. "ouzoud-waterfalls". */
	slug: string;
	category: TripCategory;
	/** H1. */
	title: string;
	/** Last breadcrumb, e.g. "Ouzoud Waterfalls". */
	shortTitle: string;
	seo: { title: string; description: string };
	rating: number;
	reviewCount: number;
	/** Meta row under the title: duration, pickup, cancellation. */
	facts: { icon: IconName; label: string }[];
	/** 4 to 8 photos; the first is the main photo and the page's LCP image. */
	photos: (Photo & Sampled)[];
	/** In euros; display with formatPrice. */
	priceFrom: number;
	priceUnit: 'person' | 'vehicle';
	/** Lines under the booking button: the keyword (bold, underlined), then the rest. */
	bookingNotes: { keyword: string; text: string }[];
	overview: string[];
	included: string[];
	excluded: string[];
	pickup: { intro: string; areas: string[]; window: string; note: string };
	itinerary: ItineraryStep[];
	goodToKnow: string[];
	cancellation: { title: string; text: string; cta: NavLink };
	questions: { title: string; text: string; cta: NavLink };
	faq: { question: string; answer: string }[];
	reviews: {
		/** Count per star rating, 5 stars first. */
		breakdown: [number, number, number, number, number];
		guestPhotos: Photo[];
		items: Review[];
	};
	/** Trip ids (data/sample/trips.ts) for "You might also like". */
	similar: string[];
}

/* ---------- Blog articles ----------
   Shaped so a headless CMS can fill it later: rich text is plain data (text runs and links),
   never HTML strings, so the page renders it safely and the CMS can map its own rich text onto it. */

/** A run of text inside a paragraph: plain text, or a link (internal links are root-relative). */
export type Inline = string | { text: string; href: string };

/** One paragraph of body text. */
export type Paragraph = Inline[];

export interface ArticleAuthor {
	name: string;
	/** Short line under the name in the author box, e.g. "Trip planner at DayTrip". */
	role: string;
	bio: string;
	/** Shown when there is no photo. */
	initials: string;
	photo?: Photo;
}

/** A numbered section ("1. For first-time visitors"), with the trip it recommends. */
export interface ArticleSection {
	/** Anchor id, e.g. "first-time-visitors". */
	id: string;
	/** Heading without its number; the page adds "1. ". */
	heading: string;
	body: Paragraph[];
	/** Optional "Tip" line under the text. */
	tip?: Paragraph;
	/** The recommended trip: its id in the trip list, and a short excerpt written for this article. */
	trip: { id: string; excerpt: string };
}

export interface Article extends Sampled {
	slug: string;
	category: NavLink;
	title: string;
	/** One-line intro under the H1. */
	dek: string;
	seo: { title: string; description: string };
	author: ArticleAuthor;
	/** ISO dates. */
	publishedAt: string;
	updatedAt?: string;
	readingMinutes: number;
	hero: Photo & { caption?: string; credit?: string };
	intro: Paragraph[];
	sections: ArticleSection[];
	outro?: Paragraph[];
	/** Full-width button after the body. */
	cta: NavLink;
	/** Sidebar "Continue exploring" links. */
	explore: (NavLink & { photo: Photo })[];
	/** "More ways to explore" carousel: trip ids. */
	moreTrips: string[];
}

/* ---------- Category hubs (/en/day-trips, /en/activities, /en/tours) ---------- */

/** One hub page. Shaped for a CMS: all copy is data, rich text is Paragraph[]. */
export interface Hub extends Sampled {
	category: TripCategory;
	/** H1. */
	title: string;
	/** Breadcrumb label, e.g. "Day trips". */
	label: string;
	/** Two-line intro under the H1. */
	intro: string;
	seo: { title: string; description: string };
	/** Filter tabs, in order. "All" is added by the page. */
	themes: { slug: string; label: string }[];
	/** "Top destinations" chips: links to trips (or destination pages later). */
	destinations: NavLink[];
	/** SEO text block below the grid. */
	text: { heading: string; paragraphs: Paragraph[] };
	faq: { question: string; answer: string }[];
}

/* ---------- Guides hub (/en/guides) ---------- */

/** A guide topic: a filter tab on the hub and the category of an article. */
export interface GuideTopic {
	/** Also the tab's URL hash, e.g. /en/guides#desert. */
	slug: string;
	label: string;
}

/** A guide in the hub grid: the card data (Guide) plus its topic slug, for the filter tabs. */
export interface GuideListing extends Guide {
	topic: string;
}

/** The guides hub page. Shaped for a CMS: all copy is data, rich text is Paragraph[]. */
export interface GuidesHub extends Sampled {
	/** H1. */
	title: string;
	/** Breadcrumb label. */
	label: string;
	/** Two-line intro under the H1. */
	intro: string;
	seo: { title: string; description: string };
	/** Tabs, in order. "All" is added by the page. */
	topics: GuideTopic[];
	/** Slug of the article shown as the large featured card. */
	featured: string;
	/** Heading above the tabs and grid. */
	gridTitle: string;
	/** Trip carousel band: heading and trip ids. */
	tripsBand: { title: string; trips: string[] };
	/** SEO text block below the band. */
	text: { heading: string; paragraphs: Paragraph[] };
}
