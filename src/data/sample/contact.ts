import type { IconName } from '../types';

// Contact page (/en/contact). Facts come from the owner's live contact pages, checked 2026-11-24:
// https://www.marrakechtaxi.com/contact-marrakech-taxi/ and https://www.marrakechgo.com/contact/
// Both list the same phone, email, address and map pin. Where they differ only in spelling (email
// case), the marrakechtaxi.com version is used. The sentences are written for DayTrip, not copied.

// Owner's call (2026-11-25): keep the Atlas Wings address on DayTrip pages, including the error pages.
const email = 'contact@AtlasWings.ma';
// Same number on both sites. Owner's call (2026-11-25): phone and email only, no messaging apps.
const phoneDisplay = '+212 6 00 31 66 81';
const phoneE164 = '+212600316681';
// Map pin used by both sites' "open in Google Maps" link.
const geo = { latitude: 31.5838315, longitude: -8.0436868 };

export const contact = {
	email,
	phoneDisplay,
	phoneE164,
	phoneHref: `tel:${phoneE164}`,
	emailHref: `mailto:${email}`,
	geo,
	mapHref: `https://www.google.com/maps/search/?api=1&query=${geo.latitude},${geo.longitude}`,
	// The same embed both sites use; loaded only when the visitor asks for it.
	mapEmbed:
		'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3398.842852232392!2d-8.0434155!3d31.583357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xae76c536cdd8a291%3A0x2da671e3120c2ed4!2sAtlas%20Wings!5e0!3m2!1sen!2sma!4v1783180684691!5m2!1sen!2sma',
	address: {
		street: 'Mhamid, Ain Raha GH 14 C, Mag 10',
		city: 'Marrakech',
		country: 'Morocco',
		countryCode: 'MA',
	},
	/** Legal line only; the brand customers see is DayTrip. */
	legal: { name: 'Atlas Wings SARL AU', ice: '003856849000009' },
	// Real accounts (still named after the company). Icons only where the sprite has one.
	social: [
		{ label: 'Facebook', href: 'https://www.facebook.com/AtlasWings.ma', icon: 'facebook' },
		{ label: 'Instagram', href: 'https://www.instagram.com/atlaswings.ma/', icon: 'instagram' },
		{ label: 'Pinterest', href: 'https://www.pinterest.com/AtlasWingsma', icon: 'pinterest' },
		// TODO(owner): real TikTok profile link.
		{ label: 'TikTok', href: '#', icon: 'tiktok' },
	] satisfies { label: string; href: string; icon: IconName }[],
};

export const contactPage = {
	label: 'Contact',
	seo: {
		title: 'Contact DayTrip | Phone & email in Marrakech',
		description:
			'Questions about a day trip, desert tour or transfer from Marrakech? Reach the DayTrip team by phone or email, any day of the week, or visit our Marrakech office.',
	},
	title: 'Contact us',
	// TODO(owner): the live sites only say "24/7"; add a typical reply time (e.g. "within the hour")
	// once the owner confirms one.
	intro:
		'Planning a trip, changing a booking or just curious about something? Our Marrakech team is on hand 24/7. Calling is the quickest way to reach us.',
	methods: {
		heading: 'Ways to reach us',
		items: [
			{
				key: 'phone',
				icon: 'call',
				title: 'Phone',
				text: 'The fastest way to reach us. Call, day or night.',
				action: 'Call us',
				value: phoneDisplay,
			},
			{
				key: 'email',
				icon: 'sms',
				title: 'Email',
				text: 'Best for longer questions, group trips and documents.',
				action: 'Send an email',
				value: email,
			},
			{
				key: 'office',
				icon: 'pin',
				title: 'Office',
				text: 'Our team works from Marrakech.',
				action: 'Open in Google Maps',
				value: 'Mhamid, Marrakech',
			},
		] satisfies { key: 'phone' | 'email' | 'office'; icon: IconName; title: string; text: string; action: string; value: string }[],
	},
	form: {
		heading: 'Send us a message',
		text: 'Tell us what you have in mind and we will get back to you.',
		topicPlaceholder: 'Choose a topic',
		topics: ['Day trip', 'Activity', 'Desert tour', 'Airport transfer or private driver', 'A booking I already made', 'Something else'],
		// Shown on submit until the form has a backend. Keep it honest: nothing is sent.
		pendingNote: 'Form sending will be connected soon — please call us.',
		errors: {
			name: 'Please enter your name.',
			email: 'Please enter a valid email address, like name@example.com.',
			topic: 'Please choose a topic.',
			message: 'Please write a short message.',
		},
	},
	hours: {
		heading: 'Opening hours',
		// The live sites say "24/7" and publish no separate office hours.
		// TODO(owner): confirm office visiting hours, then list them here.
		rows: [
			{ label: 'Phone', value: 'Every day, 24/7' },
			{ label: 'Email', value: 'Every day' },
		],
		note: 'Coming to the office? Message us first so someone is there to welcome you.',
	},
	map: {
		heading: 'Find our office',
		show: 'Show the map',
		privacy: 'The map is loaded from Google only when you click.',
	},
	faq: {
		heading: 'Quick answers',
		text: 'Pickup times, what to bring, payment and cancellations: most questions are already answered in our FAQ.',
		action: 'Read the FAQ',
		href: '/en/faq',
	},
	social: { heading: 'Follow us' },
};
