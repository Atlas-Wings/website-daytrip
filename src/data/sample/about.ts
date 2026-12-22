import type { IconName, NavLink, Photo, Sampled, Testimonial } from '../types';
import { hubLinks } from '../navigation';
import { testimonials } from './testimonials';

// About page copy. Facts come from the owner's two live About pages, rewritten in DayTrip's voice
// so no sentence is a duplicate of the old sites.
// `sample: true` items need the owner's confirmation.
// Photos: new images the owner is generating, as .webp in public/images/about/. Until a file lands
// the page shows a labelled placeholder in its place (AboutImage.astro checks the file exists).

/** A photo in public/images/about/. width × height give the aspect ratio and the img attributes. */
const photo = (file: string, width: number, height: number, alt: string): Photo => ({ src: `/images/about/${file}`, width, height, alt });

export const aboutHref = '/en/about';

export const aboutSeo = {
	title: 'About DayTrip | Local Day Trips & Transfers in Marrakech',
	description:
		'Meet DayTrip: a licensed Marrakech transport operator with its own vehicles and vetted local drivers. Day trips, desert tours, transfers and private drivers.',
};

/** Hero: an inset photo card (21:9), a short promise line, the numbers overlapping its bottom edge. */
export const aboutIntro = {
	title: 'Morocco, in local hands.',
	lead: 'Private, pre-booked trips in and around Marrakech, run by a licensed local team with its own cars and drivers. From Menara Airport to the Atlas Mountains, we look after the details.',
	hero: photo('hero.webp', 2100, 900, 'Marrakech with the snow-capped Atlas mountains behind'),
};

/** Key numbers. Only figures stated on the owner's sites. */
export const aboutNumbers: ({ value: string; label: string } & Sampled)[] = [
	{ value: '24/7', label: 'Team on hand for questions and special requests', sample: false },
	{ value: '12', label: 'Cities and airports linked by our transfers', sample: false },
	// The 149 reviews are the owner's Google listing for the existing sites, not yet DayTrip's own.
	{ value: '149', label: 'Google reviews from past travellers', sample: true },
	{ value: '0', label: 'Extra charge when your flight lands late', sample: false },
];

/** Our story: text beside a Card Swap stack of four photos (4:5). */
export const aboutStory = {
	eyebrow: 'Our story',
	title: 'A Marrakech transport company, not a marketplace',
	paragraphs: [
		'DayTrip is how you book trips and transfers directly with a licensed transport company in Marrakech. The cars are ours, and the drivers work with us, not through an app.',
		'Two teams make it work. In Marrakech, our operations office runs the fleet, plans the routes and keeps every journey within local safety rules. Our administrative office in the United States runs the booking platform, payments and support, so paying online feels as safe as on any international booking site.',
	],
	quote: 'The first half hour of a trip sets the mood for the whole holiday. We want yours to start without a single worry.',
	// TODO(owner): alt text to match each generated image.
	photos: [
		photo('story-1.webp', 800, 1000, 'A DayTrip driver beside the car in Marrakech'),
		photo('story-2.webp', 800, 1000, 'The road through the Atlas foothills'),
		photo('story-3.webp', 800, 1000, 'Travellers on a day out from Marrakech'),
		photo('story-4.webp', 800, 1000, 'A village in the High Atlas'),
	],
	badge: 'Licensed transport operator in Marrakech',
};

/** What we do: one photo card (3:4) per hub. Each text fits in 3 lines on the narrowest card. */
export const aboutServices: {
	eyebrow: string;
	title: string;
	text: string;
	items: (NavLink & { text: string; photo: Photo })[];
} = {
	eyebrow: 'What we do',
	title: 'Four ways to see Marrakech and beyond',
	text: 'All driven by our own team, all booked online.',
	items: [
		{
			label: hubLinks.dayTrips.label,
			href: hubLinks.dayTrips.href,
			text: 'Private days out to Ourika, Imlil, Essaouira, Ouzoud and Aït Ben Haddou.',
			photo: photo('do-day-trips.webp', 600, 800, ''),
		},
		{
			label: hubLinks.activities.label,
			href: hubLinks.activities.href,
			text: 'Agafay evenings with dinner under the stars, camel rides and quad bikes.',
			photo: photo('do-activities.webp', 600, 800, ''),
		},
		{
			label: hubLinks.tours.label,
			href: hubLinks.tours.href,
			text: 'Multi-day desert tours from Marrakech, planned and driven by the same team.',
			photo: photo('do-desert.webp', 600, 800, ''),
		},
		{
			label: hubLinks.transfers.label,
			href: hubLinks.transfers.href,
			text: 'Airport pickups with flight tracking, intercity rides and private drivers.',
			photo: photo('do-transfers.webp', 600, 800, ''),
		},
	],
};

/**
 * Why travellers choose us: a bento grid on the soft green band. One large photo tile (meet at
 * arrivals), then four tiles that each carry a small UI vignette. The vignettes are illustrations,
 * not live data (the time and card digits are made up), so they are hidden from screen readers.
 */
export const aboutValues = {
	eyebrow: 'Why travellers choose us',
	title: 'We take care of the details',
	text: 'Getting from A to B is the easy part. We make sure you enjoy everything in between.',
	lead: {
		title: 'Met at arrivals',
		text: 'Your driver waits in the arrivals hall with a DayTrip sign and your name, and helps with the bags.',
		photo: photo('details-driver.webp', 1200, 900, 'A DayTrip driver meeting guests in the arrivals hall'),
	},
	flight: {
		title: 'We watch your flight',
		text: 'We follow your flight live. If it lands late, your driver waits, at no extra cost.',
		vignette: { status: 'Flight tracked', landed: 'Landed 14:05', driver: 'Driver waiting' },
	},
	payment: {
		title: 'Safe online payment',
		text: 'An SSL-encrypted checkout with trusted processors such as Stripe and Wise.',
		vignette: { card: '•••• 4242', secure: 'SSL secured' },
	},
	vehicle: {
		title: 'Clean, modern vehicles',
		text: 'A sedan for one or a roomy van for the whole family, air-conditioned and well kept.',
		vignette: ['A/C', 'Sedan or van', 'Room for bags'],
	},
	driver: {
		title: 'Drivers who know the way',
		text: 'Vetted and licensed, they grew up with the roads and towns you are about to see.',
		vignette: { role: 'Your driver', tags: ['Licensed', 'Multilingual'] },
	},
};

/** Team: portrait cards. TODO(owner): real portraits and first names for each card. */
export const aboutTeam: {
	eyebrow: string;
	title: string;
	text: string;
	members: { icon: IconName; title: string; text: string; portrait?: Photo; name?: string }[];
} = {
	eyebrow: 'Team',
	title: 'The people behind your trip',
	text: 'A small team across two offices, with one job: getting you there well.',
	members: [
		{
			icon: 'car',
			title: 'Our drivers',
			text: 'Local, licensed and fully vetted. They speak several languages and are your first guide to Morocco.',
			// TODO(owner): portrait photo and name.
		},
		{
			icon: 'pin',
			title: 'Marrakech operations',
			text: 'Runs the fleet, plans the routes and looks after the drivers every day.',
			// TODO(owner): portrait photo and name.
		},
		{
			icon: 'chat',
			title: 'Booking & support',
			text: 'Around the clock for questions, special requests and group bookings, before and during your trip.',
			// TODO(owner): portrait photo and name.
		},
	],
};

/** How a day with us works: pickup to drop-off. */
export const aboutDay: { eyebrow: string; title: string; steps: { icon: IconName; title: string; text: string }[] } = {
	eyebrow: 'How a day with us works',
	title: 'From your door and back again',
	steps: [
		{
			icon: 'pin',
			title: 'Pickup',
			text: 'Your driver meets you at your hotel or riad at the agreed time. Pickup is included.',
		},
		{
			icon: 'car',
			title: 'On the road',
			text: 'Sit back in an air-conditioned car while your driver points out the sights and stops for photos.',
		},
		{
			icon: 'eye',
			title: 'Your time there',
			text: 'Explore at your own pace. Your driver waits for you and is a phone call away.',
		},
		{
			icon: 'check',
			title: 'Drop-off',
			text: 'Back to your door when the day is done, with our support team on hand throughout.',
		},
	],
};

/** Reviews strip. TODO: review provider. Until then these are the invented home-page samples. */
export const aboutReviews: { eyebrow: string; title: string; items: Testimonial[] } & Sampled = {
	eyebrow: 'Reviews',
	title: 'What travellers say',
	items: testimonials.slice(0, 3),
	sample: true,
};

/** Legal line: the only place the company name appears. */
export const aboutOperator = {
	title: 'Who operates DayTrip',
	text: 'DayTrip is operated by Atlas Wings.',
	entities: [
		{
			name: 'Atlas Wings SARL AU',
			place: 'Marrakech, Morocco',
			role: 'Licensed transport company authorised by the Moroccan Ministry of Transport. Owns the vehicles and manages the drivers.',
			id: 'ICE 003856849000009',
		},
		{
			name: 'Atlas Wings LLC',
			place: 'Sheridan, Wyoming, USA',
			role: 'Administrative office: booking platform, payment processing and customer support.',
		},
	],
};

/** CTA band: the copy and buttons, with two overlapping photos (4:5) on the right. */
export const aboutCta = {
	title: 'Ready to see more of Morocco?',
	text: 'Browse our day trips from Marrakech, or ask us anything first.',
	primary: { label: 'Browse day trips', href: hubLinks.dayTrips.href },
	secondary: { label: 'Contact us', href: '/en/contact' },
	photos: [
		photo('cta-1.webp', 640, 800, ''),
		photo('cta-2.webp', 640, 800, ''),
	],
};
