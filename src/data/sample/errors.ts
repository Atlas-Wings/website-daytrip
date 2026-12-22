import { homeHref } from '../navigation';
import { contact } from './contact';

// Error pages: 404 (any unknown URL), 500 (once a route renders on demand) and the maintenance
// page (/en/maintenance, routed to during a deploy freeze). All noindex, no canonical, no JSON-LD.
// All three share one shell (components/errors/ErrorShell.astro).

/** Phone and email. Same details as the contact page. */
export const errorContact = {
	phone: { label: 'Call us', href: contact.phoneHref },
	email: { label: 'Email', href: contact.emailHref },
};

/** "Go back" (404, 500): a link home that goes back a page instead when the visitor came from this site. */
export const errorBack = { label: 'Go back', short: 'Back', href: homeHref };

export const notFound = {
	title: 'Page not found | DayTrip',
	description: 'This page does not exist. Search our help pages or head back to day trips, activities, desert tours and transfers from Marrakech.',
	eyebrow: 'Error 404',
	heading: "This road doesn't go anywhere",
	text: "The page you're after has moved, or it never existed. Let's get you back on the map.",
	search: {
		// FAQ search for now. TODO: faq.astro does not read ?q= yet (see the pilot note).
		action: '/en/faq',
		label: 'Search our help pages',
		placeholder: 'Try "airport pickup"',
		button: 'Search',
	},
};

export const serverError = {
	title: 'Something went wrong | DayTrip',
	description: 'Something went wrong on our side. Try again, or reach the DayTrip team by phone or email.',
	eyebrow: 'Error 500',
	heading: 'Something went wrong on our side',
	text: "Sorry, that's our fault, not yours. Please try again in a moment.",
	retry: 'Try again',
	helpLead: 'In the middle of a booking?',
};

export const maintenance = {
	title: 'Back shortly | DayTrip',
	description: 'We are upgrading DayTrip and will be back shortly. Booked trips and transfers run as planned.',
	eyebrow: 'Scheduled upgrade',
	heading: "We're upgrading DayTrip, back shortly",
	text: 'The website is paused for a short upgrade. Please check back in a little while.',
	booked: { title: 'Already booked? Nothing changes.', text: 'Your driver will be there as booked.' },
	urgentLabel: 'Urgent pickups',
};
