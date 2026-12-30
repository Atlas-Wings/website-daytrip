import type { IconName, NavLink, Sampled } from './types';

// Routes follow strategy/seo/site-architecture.md. Owner, 30 Dec: menus and footers show only pages that exist.
// The trip and transfer links (PopularLinks) come from the back office's catalog.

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

export const manageBooking: NavLink = { label: 'Manage booking', href: '/en/booking' };
/** The one switch for "Manage booking" (header, phone menu, footer): the page exists (/en/booking), but stays
 *  hidden until the server part (POST /api/public/my-booking) is live. */
export const accountPageLive = false;

/** A link whose page is not built yet: left out of the footer until it exists. */
type FooterLink = NavLink & { soon?: boolean };

/** Footer link columns 1–3. Column 4 is `otherSites`. */
export const footerNav: { title: string; links: FooterLink[] }[] = [
	{
		title: 'About DayTrip',
		links: [
			{ label: 'About us', href: '/en/about' },
			{ label: 'Contact', href: '/en/contact' },
			{ label: 'Reviews', href: '/en/reviews', soon: true },
			{ label: 'FAQ', href: '/en/faq' },
		],
	},
	{ title: 'Explore', links: mainNav },
	{
		title: 'Help',
		links: [
			{ ...manageBooking, soon: !accountPageLive },
			{ label: 'Cancellation policy', href: '/en/cancellation-policy', soon: true },
			{ label: 'FAQ', href: '/en/faq' },
			{ label: 'Contact', href: '/en/contact' },
		],
	},
];

export type LegalItem = FooterLink | { label: string; action: 'cookie-consent' };

/** Footer legal links, in two fixed rows (row 1 and row 2 on every desktop width). An item with `action` is a button. */
export const legalLinks: LegalItem[][] = [
	[
		{ label: 'Terms and Conditions', href: '/en/terms', soon: true },
		{ label: 'Privacy and Cookies Statement', href: '/en/privacy', soon: true },
		// Opens the consent banner once it exists; no action yet.
		{ label: 'Cookie Consent', action: 'cookie-consent' },
	],
	[
		{ label: 'Cancellation Policy', href: '/en/cancellation-policy', soon: true },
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
