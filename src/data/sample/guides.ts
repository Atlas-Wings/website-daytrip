import type { Guide } from '../types';
import { unsplash } from '../../lib/unsplash';

// SAMPLE: titles, dates, reading times, excerpts and authors are placeholders; the guides are not written yet.
const guidePhoto = (id: string, alt: string) => ({ ...unsplash(id, 880, 800), alt });

export const guides: Guide[] = [
	{
		category: 'Arrival',
		title: 'Marrakech airport to the medina: taxi, bus or transfer?',
		excerpt:
			'What each option costs, how long it takes, and what to do the moment you land so your first hour in Marrakech is the easy part of the trip.',
		publishedAt: '2026-10-14',
		readingMinutes: 6,
		views: 2400,
		author: 'the DayTrip team',
		href: '/en/guides/marrakech-airport-to-medina',
		photo: guidePhoto('1653323792487-6ecc6217040b', 'The Koutoubia minaret behind a row of palm trees in Marrakech'),
		sample: true,
	},
	{
		category: 'Desert',
		title: 'Agafay desert: how to visit from Marrakech',
		excerpt: "Sunset, dinner, quad or camel: what's worth your evening, and how to pick a camp that matches the photos.",
		publishedAt: '2026-09-30',
		readingMinutes: 8,
		views: 1850,
		author: 'the DayTrip team',
		href: '/en/guides/agafay-desert',
		photo: guidePhoto('1617374128851-c84e37dc9f37', 'Sand dunes under a clear blue sky'),
		sample: true,
	},
	{
		category: 'Day trips',
		title: 'Ouzoud waterfalls: the complete day-trip guide',
		excerpt: 'Best time to go, the walk down to the falls, the boat ride, and where to eat with a view of the water.',
		publishedAt: '2026-09-12',
		readingMinutes: 10,
		views: 12730,
		author: 'the DayTrip team',
		href: '/en/guides/ouzoud-waterfalls',
		photo: guidePhoto('1550336181-ee6c5b096511', 'The Ouzoud waterfalls dropping into a green pool'),
		sample: true,
	},
];
