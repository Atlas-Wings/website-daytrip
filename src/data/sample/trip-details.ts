import type { TripDetail } from '../types';
import { unsplash } from '../../lib/unsplash';

// SAMPLE: every text, price, time, rating and review here is a placeholder written for the
// layout. Real trip data from our current site replaces it before launch.

const photo = (id: string, alt: string) => ({ ...unsplash(id, 1600, 1067), alt, sample: true });
const square = (id: string, alt: string) => ({ ...unsplash(id, 400, 400), alt });

/** Labels the trip page uses around the trip's own data. */
export const tripPageCopy = {
	breadcrumbHome: 'Home',
	reviewsLink: (count: string) => `${count} reviews`,
	share: 'Share',
	shareCopied: 'Link copied',
	save: 'Save',
	saved: 'Saved',
	gallery: {
		allPhotos: (count: number) => `${count} photos`,
		open: (n: number, count: number, alt: string) => `Open photo ${n} of ${count}: ${alt}`,
		show: (n: number, count: number) => `Show photo ${n} of ${count}`,
		dialog: 'Photos',
		close: 'Close photos',
		prev: 'Previous photo',
		next: 'Next photo',
		counter: (n: number, count: number) => `${n} / ${count}`,
	},
	booking: {
		from: 'From',
		per: { person: 'per person', vehicle: 'per vehicle' },
		date: 'Date',
		dateError: 'Choose a date to check availability.',
		travellers: 'Travellers',
		adults: 'Adults',
		adultsHint: 'Age 12+',
		children: 'Children',
		childrenHint: 'Age 2–11',
		add: (what: string) => `Add one ${what}`,
		remove: (what: string) => `Remove one ${what}`,
		adult: 'adult',
		child: 'child',
		summary: (adults: number, children: number) =>
			[`${adults} ${adults === 1 ? 'adult' : 'adults'}`, children ? `${children} ${children === 1 ? 'child' : 'children'}` : ''].filter(Boolean).join(', '),
		done: 'Done',
		cta: 'Check availability',
		sheetTitle: 'Check availability',
		sheetClose: 'Close',
	},
	headings: {
		overview: 'Overview',
		included: "What's included",
		includedList: 'Included',
		excludedList: 'Not included',
		pickup: 'Pickup and meeting point',
		pickupAreas: 'Hotel and riad pickup in',
		pickupTime: 'Pickup time',
		itinerary: 'What to expect',
		optional: 'Optional',
		goodToKnow: 'Good to know',
		faq: 'Frequently asked questions',
		reviews: 'Reviews',
		guestPhotos: 'Photos from travellers',
		basedOn: (count: string) => `Based on ${count} reviews`,
		stars: (n: number) => `${n} ${n === 1 ? 'star' : 'stars'}`,
		moreReviews: 'Show more reviews',
		similar: 'You might also like',
	},
};

export const tripDetails: TripDetail[] = [
	{
		slug: 'ouzoud-waterfalls',
		category: 'day-trips',
		title: 'Ouzoud Waterfalls day trip from Marrakech',
		shortTitle: 'Ouzoud Waterfalls',
		seo: {
			title: 'Ouzoud Waterfalls Day Trip from Marrakech | DayTrip',
			description:
				'A full day at the Ouzoud falls with a local guide: hotel pickup in Marrakech, a walk down to the 110 m cascades, lunch by the water. Free cancellation.',
		},
		rating: 4.9,
		reviewCount: 1240,
		facts: [
			{ icon: 'clock', label: '10 hours' },
			{ icon: 'car', label: 'Hotel pickup included' },
			{ icon: 'check', label: 'Free cancellation' },
		],
		photos: [
			photo('1564437405456-84347cdd6288', 'The Ouzoud waterfalls dropping in several streams into a green pool'),
			photo('1697575198525-3ec834a85754', 'A tall waterfall with a footbridge crossing above it'),
			photo('1680990234995-84157c322b47', 'A small boat on the pool at the foot of the falls'),
			photo('1683028094236-7e5655c6607b', 'Two Barbary macaques sitting on a rock in front of the falls'),
			photo('1671804079626-4aaafa95184e', 'Tables set up for lunch beside a mountain river'),
			photo('1739464889767-b805389a5e3f', 'The road winding through the Atlas foothills on the way to Ouzoud'),
		],
		priceFrom: 35,
		priceUnit: 'person',
		bookingNotes: [
			{ keyword: 'Free cancellation', text: 'up to 24 hours before the experience starts' },
			{ keyword: 'Reserve now and pay later', text: 'to secure your spot without paying today' },
		],
		overview: [
			'Ouzoud is the highest waterfall in North Africa: the El Abid river drops about 110 metres in several streams into a pool framed by olive trees and red rock. It is a two and a half hour drive from Marrakech through the farmland and villages of the Atlas foothills.',
			'Your driver picks you up at your hotel or riad in the morning. At the falls a local guide walks you down the path past the old water mills to the viewpoints, where you will likely meet the Barbary macaques that live in the trees. Lunch is at a terrace by the water before the walk back up and the drive home.',
			'The group is small, the pace is easy and there is free time at the bottom of the falls. Wear shoes with a good grip: the path has steps and can be wet near the water.',
		],
		included: ['Hotel or riad pickup and drop-off in Marrakech', 'Air-conditioned vehicle with a local driver', 'Guided walk at the falls with a local guide', 'Bottled water'],
		excluded: ['Lunch (about €8–12, paid on the spot)', 'Boat ride at the foot of the falls (about €2)', 'Tips for the guide and driver'],
		pickup: {
			intro: 'We pick you up from your hotel or riad. Send us its name after booking; if your riad is deep in the medina, we meet you at the nearest square and tell you which one.',
			areas: ['Medina', 'Guéliz', 'Hivernage', 'Palmeraie'],
			window: 'Between 07:45 and 08:15',
			note: 'Your exact pickup time is confirmed the evening before.',
		},
		itinerary: [
			{ time: '08:00', title: 'Pickup in Marrakech', text: 'Your driver meets you at your hotel or riad and you set off north-east towards the Atlas foothills.' },
			{ time: '10:30', title: 'Arrival and guided walk to the falls', text: 'Meet your local guide at the top of the falls and walk down past the old mills to the best viewpoints, about an hour at an easy pace.' },
			{ time: '12:30', title: 'Lunch by the falls', text: 'Choose a terrace by the water for a tagine or grilled fish, with the falls in front of you.' },
			{ time: '14:00', title: 'Boat ride to the falls', text: 'A short ride in a painted wooden boat across the pool to the spray at the foot of the falls.', optional: true },
			{ time: '18:00', title: 'Back in Marrakech', text: 'Walk back up through the olive groves, then the drive home with a stop for a mint tea on the way.' },
		],
		goodToKnow: [
			'Not suitable for travellers with limited mobility: the path has many steps',
			'Wear walking shoes with a good grip',
			'Bring a little cash for lunch and the boat ride',
			'Please do not feed the monkeys',
			'Children must be with an adult',
			'The trip runs in all weather; we may adjust the walk after heavy rain',
		],
		cancellation: {
			title: 'Cancellation policy',
			text: 'Cancel up to 24 hours before the start for a full refund. Changes to your date are free, subject to availability.',
			cta: { label: 'Read the full policy', href: '/en/cancellation-policy' },
		},
		questions: {
			title: 'Questions?',
			text: 'Our team in Marrakech answers in English, French and Arabic, usually within the hour.',
			cta: { label: 'Contact us', href: '/en/contact' },
		},
		faq: [
			{ question: 'How long is the drive to Ouzoud?', answer: 'About two and a half hours each way on good roads, with a short stop on the way there.' },
			{ question: 'Is lunch included?', answer: 'No. Lunch is paid on the spot at a terrace of your choice by the falls, usually €8–12 per person.' },
			{ question: 'Is the walk difficult?', answer: 'It is an easy walk but there are many steps down to the bottom of the falls and back up. Allow about an hour each way at a gentle pace.' },
			{ question: 'Can I swim at the falls?', answer: 'Swimming is possible in a few calm spots in summer. Bring a towel and swimwear and ask your guide where it is safe.' },
			{ question: 'What if it rains?', answer: 'The trip runs in all weather and the falls are often at their best after rain. If the path is unsafe, your guide adjusts the walk.' },
		],
		reviews: {
			breakdown: [1090, 112, 26, 8, 4],
			guestPhotos: [
				square('1564437405456-84347cdd6288', 'The falls seen from the top path'),
				square('1683028094236-7e5655c6607b', 'Macaques near the falls'),
				square('1680990234995-84157c322b47', 'Boats on the pool below the falls'),
				square('1697575198525-3ec834a85754', 'The footbridge above the falls'),
				square('1671804079626-4aaafa95184e', 'Lunch tables by the river'),
				square('1739464889767-b805389a5e3f', 'The mountain road to Ouzoud'),
			],
			items: [
				{
					name: 'Hannah',
					country: 'United Kingdom',
					date: '2026-10-12',
					rating: 5,
					title: 'Worth the early start',
					text: 'Our guide Youssef knew every turn of the path and found us a quiet viewpoint away from the crowds. The monkeys were a highlight for the kids. Pickup was right on time at our riad.',
					photo: square('1683028094236-7e5655c6607b', 'Monkeys on a rock by the falls'),
					sample: true,
				},
				{
					name: 'Marco',
					country: 'Italy',
					date: '2026-09-28',
					rating: 5,
					text: 'Long day but very well organised. The falls are spectacular and lunch by the water was simple and good. The driver was careful on the mountain road.',
					sample: true,
				},
				{
					name: 'Claire',
					country: 'France',
					date: '2026-09-15',
					rating: 4,
					title: 'Beautiful falls, lots of steps',
					text: 'Beautiful place and a friendly guide. Be ready for the steps on the way back up, it is a real workout in the heat. Bring water.',
					photo: square('1564437405456-84347cdd6288', 'The waterfalls from below'),
					sample: true,
				},
				{
					name: 'Daniel',
					country: 'Canada',
					date: '2026-08-30',
					rating: 5,
					text: 'Small group, no rush, and plenty of time at the bottom of the falls. The boat ride is short but fun. Would book again.',
					sample: true,
				},
			],
		},
		similar: ['dt-ourika', 'dt-imlil', 'dt-essaouira', 'ac-agafay-dinner'],
		sample: true,
	},
];
