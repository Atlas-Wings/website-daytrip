import type { Feature, TrustPoint } from '../types';
import { unsplash } from '../../lib/unsplash';

// SAMPLE: every number and every claim here is a placeholder until the owner confirms it.

/** One hero slide: a landscape crop for desktop and a portrait crop for phones. */
const heroSlide = (id: string, alt: string) => ({
	alt,
	desktop: unsplash(id, 2560, 1280),
	mobile: unsplash(id, 800, 1300),
	sample: true,
});

/** Hero slideshow. Slide 1 is the LCP image and loads first; slides 2 and 3 load after the page has loaded. */
export const heroSlides = [
	heroSlide('1597212618440-806262de4f6b', 'Koutoubia minaret in Marrakech with the snow-capped Atlas mountains behind'),
	heroSlide('1617374128851-c84e37dc9f37', 'Agafay desert at sunset'),
	heroSlide('1560789627-eed2d32f7326', 'High Atlas mountains near Imlil'),
];

export const trustPoints: TrustPoint[] = [
	{ art: 'trust-operator', title: 'Local licensed operator', text: 'Our own guides and drivers, office in Marrakech.', shapeOffset: [-4.5, 3], sample: true },
	{ art: 'trust-cancellation', title: 'Free cancellation', text: 'Full refund up to 24 hours before.', shapeOffset: [-3.5, 0], sample: true },
	{ art: 'trust-payment', title: 'Pay in full or a deposit', text: 'By card online. Final price, no booking fees.', sample: true },
	{ art: 'trust-support', title: 'Real people, fast replies', text: 'Before and during your trip.', sample: true },
];

export const whyUs: { points: Feature[] } = {
	points: [
		{ title: 'The people who run your trip', text: 'Named guides and drivers you can read about before you book.', shapeOffset: [-13, 0], sample: false },
		{ title: 'One clear price', text: 'What you see is what you pay. Lunch, entry fees and pickup are listed per trip.', sample: false },
		{ title: 'Pickup at your door', text: 'Hotel and riad pickup across the medina, Guéliz, Hivernage and the Palmeraie.', shapeOffset: [-5, 0], sample: true },
		{ title: "Plans change, that's fine", text: 'Cancel or change your date online.', sample: true },
	],
};

/** Shown only if deposits are offered. */
export const depositBand = {
	title: 'Lock in your date with a small deposit',
	text: 'Pay part now, the rest on the day. The amount is shown before you pay.',
	cta: { label: 'How payment works', href: '/en/faq' },
	sample: true,
};

export const airportTransfer = {
	title: 'Marrakech airport transfer',
	href: '/en/transfers/marrakech-airport',
	points: [
		{ label: 'Driver waiting with a DayTrip sign', sample: false },
		{ label: 'Flight tracked, delays covered', sample: true },
		{ label: 'Fixed price per car, by zone', sample: false },
	],
	priceFrom: 20, // EUR
	sample: true,
};

export const company = {
	tagline: 'Day trips, desert tours and transfers from Marrakech, run by our own local team.',
	legalLine: 'DayTrip is operated by Atlas Wings · Licence no. 00000',
	payments: ['VISA', 'Mastercard'], // owner, 30 Dec: card only for now (no PayPal, Apple Pay or Google Pay yet)
	sample: true,
};
