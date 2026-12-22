import type { IconName, NavLink, Sampled } from './types';

// Routes follow strategy/seo/site-architecture.md. Most of them 404 until their pages exist.

export const homeHref = '/en';

export const hubLinks = {
	dayTrips: { label: 'Day trips', href: '/en/day-trips' },
	activities: { label: 'Activities', href: '/en/activities' },
	tours: { label: 'Desert tours', href: '/en/tours' },
	transfers: { label: 'Transfers', href: '/en/transfers' },
	guides: { label: 'Guides', href: '/en/guides' },
} satisfies Record<string, NavLink>;

export const mainNav: NavLink[] = [
	hubLinks.dayTrips,
	hubLinks.activities,
	hubLinks.tours,
	hubLinks.transfers,
	hubLinks.guides,
];

export const manageBooking: NavLink = { label: 'Manage booking', href: '/en/account' };

/** Popular links block. `sample: true` links are placeholders until the pages exist. */
export const popularLinks: { title: string; links: (NavLink & { sample?: boolean })[] }[] = [
	{
		title: 'Day trips from Marrakech',
		links: [
			{ label: 'Ouzoud waterfalls day trip', href: '/en/day-trips/ouzoud-waterfalls' },
			{ label: 'Ourika valley day trip', href: '/en/day-trips/ourika-valley' },
			{ label: 'Essaouira day trip', href: '/en/day-trips/essaouira' },
			{ label: 'Imlil & Atlas mountains day trip', href: '/en/day-trips/imlil-atlas-mountains' },
			{ label: 'Agafay desert day trip', href: '/en/day-trips/agafay-desert' },
			{ label: 'Aït Ben Haddou & Ouarzazate day trip', href: '/en/day-trips/ait-ben-haddou-ouarzazate' },
		],
	},
	{
		title: 'Activities in Marrakech',
		links: [
			{ label: 'Hot air balloon ride in Marrakech', href: '/en/activities/hot-air-balloon' },
			{ label: 'Quad biking in Marrakech', href: '/en/activities/quad-biking' },
			{ label: 'Camel ride in Marrakech', href: '/en/activities/camel-ride' },
			{ label: 'Dinner in the Agafay desert', href: '/en/activities/agafay-dinner' },
			{ label: 'Moroccan cooking class in Marrakech', href: '/en/activities/cooking-class', sample: true },
			{ label: 'Traditional hammam in Marrakech', href: '/en/activities/hammam', sample: true },
			{ label: 'Guided walking tour of the medina', href: '/en/activities/medina-walking-tour', sample: true },
		],
	},
	{
		title: 'Desert tours from Marrakech',
		links: [
			{ label: '3-day Merzouga desert tour', href: '/en/tours/3-day-merzouga-desert-tour' },
			{ label: '2-day Zagora desert tour', href: '/en/tours/2-day-zagora-desert-tour' },
			{ label: '3-day desert tour Marrakech to Fes', href: '/en/tours/3-day-desert-tour-marrakech-to-fes' },
			{ label: '4-day Sahara desert tour from Marrakech', href: '/en/tours/4-day-sahara-desert-tour', sample: true },
			{ label: 'Overnight Agafay desert camp', href: '/en/tours/agafay-desert-camp', sample: true },
		],
	},
	{
		title: 'Transfers from Marrakech',
		links: [
			{ label: 'Marrakech airport transfer', href: '/en/transfers/marrakech-airport' },
			{ label: 'Private driver in Marrakech', href: '/en/transfers/private-driver' },
			{ label: 'Marrakech to Essaouira transfer', href: '/en/transfers/marrakech-to-essaouira' },
			{ label: 'Marrakech to Agadir transfer', href: '/en/transfers/marrakech-to-agadir', sample: true },
			{ label: 'Marrakech to Ouarzazate transfer', href: '/en/transfers/marrakech-to-ouarzazate', sample: true },
			{ label: 'Marrakech to Fes transfer', href: '/en/transfers/marrakech-to-fes', sample: true },
		],
	},
];

/** Footer link columns 1–3. Column 4 is `otherSites`. */
export const footerNav: { title: string; links: NavLink[] }[] = [
	{
		title: 'About DayTrip',
		links: [
			{ label: 'About us', href: '/en/about' },
			{ label: 'Contact', href: '/en/contact' },
			{ label: 'Reviews', href: '/en/reviews' },
			{ label: 'FAQ', href: '/en/faq' },
		],
	},
	{ title: 'Explore', links: mainNav },
	{
		title: 'Help',
		links: [
			manageBooking,
			{ label: 'Cancellation policy', href: '/en/cancellation-policy' },
			{ label: 'FAQ', href: '/en/faq' },
			{ label: 'Contact', href: '/en/contact' },
		],
	},
];

export type LegalItem = NavLink | { label: string; action: 'cookie-consent' };

/** Footer legal links, in two fixed rows (row 1 and row 2 on every desktop width). An item with `action` is a button. */
export const legalLinks: LegalItem[][] = [
	[
		{ label: 'Terms and Conditions', href: '/en/terms' },
		{ label: 'Privacy and Cookies Statement', href: '/en/privacy' },
		// Opens the consent banner once it exists; no action yet.
		{ label: 'Cookie Consent', action: 'cookie-consent' },
	],
	[
		{ label: 'Cancellation Policy', href: '/en/cancellation-policy' },
		{ label: 'Contact Us', href: '/en/contact' },
	],
];

/** Footer column 4: the owner's other sites. Linked with rel="nofollow" so the sites don't cross-link sitewide. */
export const otherSites: { before: string; label: string; href: string }[] = [
	{ before: 'Book airport transfers and private drivers on', label: 'Marrakech Taxi', href: 'https://www.marrakechtaxi.com' },
	{ before: 'Discover more day trips on', label: 'Marrakech GO', href: 'https://www.marrakechgo.com' },
];

/** `live: false` languages are hidden until their pages exist (French comes later). */
export const languages = [
	{ code: 'en', label: 'EN', name: 'English', href: '/en', live: true },
	{ code: 'fr', label: 'FR', name: 'Français', href: '/fr', live: false },
] as const;

/** Real account URLs are not set yet: every href is a placeholder. */
export const socialLinks: (Sampled & { label: string; href: string; icon: IconName })[] = [
	{ label: 'Facebook', href: '#', icon: 'facebook', sample: true },
	{ label: 'Instagram', href: '#', icon: 'instagram', sample: true },
	{ label: 'Pinterest', href: '#', icon: 'pinterest', sample: true },
	{ label: 'TikTok', href: '#', icon: 'tiktok', sample: true },
];
