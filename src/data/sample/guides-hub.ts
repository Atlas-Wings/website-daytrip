import type { GuideListing, GuidesHub } from '../types';
import { unsplash } from '../../lib/unsplash';
import { guides } from './guides';
import { guidesHref } from './articles';

// SAMPLE: the guides hub copy and its list of guides. Only the guides that have an article in
// articles.ts open a page today; the others are listed with their future URL and 404 until written.

export const guidesHub: GuidesHub = {
	title: 'Marrakech travel guides',
	label: 'Guides',
	intro:
		'Practical advice from our local team: when to go, how to get around, what to eat and which trips from Marrakech suit you. Written by the people who plan the days, and kept up to date.',
	seo: {
		title: 'Marrakech Travel Guides: Day Trips, Desert & Tips | DayTrip',
		description:
			'Local guides to Marrakech and beyond: choosing a day trip, visiting the desert, airport arrivals, food, culture and getting around, from the DayTrip team.',
	},
	topics: [
		{ slug: 'planning', label: 'Planning' },
		{ slug: 'day-trips', label: 'Day trips' },
		{ slug: 'desert', label: 'Desert' },
		{ slug: 'food-culture', label: 'Food & culture' },
		{ slug: 'getting-around', label: 'Getting around' },
	],
	featured: 'how-to-choose-a-day-trip-from-marrakech',
	gridTitle: 'Browse all guides',
	tripsBand: {
		title: 'Top trips from Marrakech',
		trips: ['dt-ouzoud', 'ac-agafay-dinner', 'dt-ourika', 'tr-merzouga-3d', 'dt-imlil', 'dt-essaouira', 'ac-camel'],
	},
	text: {
		heading: 'Plan your Marrakech trip with local help',
		paragraphs: [
			[
				'Marrakech is an easy base for exploring southern Morocco. Within a day you can reach the High Atlas valleys, the Ouzoud waterfalls, the Agafay desert or the Atlantic coast, and with two or three days the Sahara dunes are in reach. These guides help you choose: start with ',
				{ text: 'how to choose a day trip from Marrakech', href: `${guidesHref}/how-to-choose-a-day-trip-from-marrakech` },
				', then browse ',
				{ text: 'all day trips', href: '/en/day-trips' },
				' or our ',
				{ text: 'desert tours', href: '/en/tours' },
				'.',
			],
			[
				'Every guide is written by our planners in Marrakech, who run these trips each week, and updated when roads, seasons or prices change. Arriving soon? Read ',
				{ text: 'how to get from the airport to the medina', href: `${guidesHref}/marrakech-airport-to-medina` },
				' before you fly.',
			],
		],
	},
	sample: true,
};

const guidePhoto = (id: string, alt: string) => ({ ...unsplash(id, 880, 800), alt });
const byHref = (href: string) => guides.find((g) => g.href === href)!;
const team = 'the DayTrip team';

/** The hub grid, newest first. Card data (Guide) plus the topic for the tabs. */
export const guideListings: GuideListing[] = [
	{ ...byHref(`${guidesHref}/marrakech-airport-to-medina`), category: 'Getting around', topic: 'getting-around' },
	{
		category: 'Planning',
		title: 'When to visit Marrakech: a season-by-season guide',
		excerpt: 'Heat, rain, crowds and festivals through the year, and which trips are at their best in each season.',
		publishedAt: '2026-10-06',
		readingMinutes: 7,
		views: 3120,
		author: team,
		href: `${guidesHref}/best-time-to-visit-marrakech`,
		photo: guidePhoto('1727860067787-94410790e3e5', 'Fields below the Atlas mountains in the Ourika valley'),
		topic: 'planning',
		sample: true,
	},
	{ ...byHref(`${guidesHref}/agafay-desert`), category: 'Desert', topic: 'desert' },
	{
		category: 'Food & culture',
		title: 'What to eat in Marrakech: dishes worth seeking out',
		excerpt: 'Tagine is only the start. Slow-cooked tanjia, harira, msemen at breakfast and where locals actually eat them.',
		publishedAt: '2026-09-24',
		readingMinutes: 9,
		views: 4580,
		author: team,
		href: `${guidesHref}/what-to-eat-in-marrakech`,
		photo: guidePhoto('1671804079626-4aaafa95184e', 'Tables set up for lunch beside a mountain river'),
		topic: 'food-culture',
		sample: true,
	},
	{
		category: 'Desert',
		title: 'Merzouga or Zagora: which Sahara trip is right for you?',
		excerpt: 'Two desert routes from Marrakech compared: driving time, the dunes you will see, camps and who each one suits.',
		publishedAt: '2026-09-18',
		readingMinutes: 8,
		views: 5240,
		author: team,
		href: `${guidesHref}/merzouga-or-zagora`,
		photo: guidePhoto('1559586616-361e18714958', 'Camels in the Sahara dunes of Merzouga'),
		topic: 'desert',
		sample: true,
	},
	{ ...byHref(`${guidesHref}/ouzoud-waterfalls`), category: 'Day trips', topic: 'day-trips' },
	{
		category: 'Getting around',
		title: 'Getting around Marrakech: taxis, walking and private drivers',
		excerpt: 'How the medina works on foot, how to take a petit taxi without fuss, and when a driver for the day is worth it.',
		publishedAt: '2026-09-05',
		readingMinutes: 6,
		views: 2080,
		author: team,
		href: `${guidesHref}/getting-around-marrakech`,
		photo: guidePhoto('1739464889767-b805389a5e3f', 'The road winding through the Atlas foothills'),
		topic: 'getting-around',
		sample: true,
	},
	{
		category: 'Day trips',
		title: 'Ourika valley or Imlil: which Atlas day trip?',
		excerpt: 'Both are close to the city and full of Berber villages. One is gentle, one is for walkers: here is how to choose.',
		publishedAt: '2026-08-28',
		readingMinutes: 7,
		views: 3870,
		author: team,
		href: `${guidesHref}/ourika-or-imlil`,
		photo: guidePhoto('1560789627-eed2d32f7326', 'The High Atlas mountains near Imlil'),
		topic: 'day-trips',
		sample: true,
	},
	{
		category: 'Food & culture',
		title: 'Your first hammam in Marrakech: what happens and what to bring',
		excerpt: 'Public or spa, what to wear, how the scrub works and how long to allow, so the first visit feels relaxed.',
		publishedAt: '2026-08-19',
		readingMinutes: 5,
		views: 1960,
		author: team,
		href: `${guidesHref}/first-hammam-in-marrakech`,
		photo: guidePhoto('1743890914366-2f74fda81698', 'Day beds looking out over a dry, stony landscape'),
		topic: 'food-culture',
		sample: true,
	},
	{
		category: 'Planning',
		title: 'Three days in Marrakech: an easy plan for first-timers',
		excerpt: 'One day in the medina, one in the mountains, one evening in the desert: a simple shape that leaves room to rest.',
		publishedAt: '2026-08-08',
		readingMinutes: 8,
		views: 6410,
		author: team,
		href: `${guidesHref}/three-days-in-marrakech`,
		photo: guidePhoto('1638278958562-be34bf8946c3', 'A house below a mountain range'),
		topic: 'planning',
		sample: true,
	},
	{
		category: 'Food & culture',
		title: 'Shopping in the souks: a calm guide to bargaining',
		excerpt: 'Where each craft is sold, how to talk about price without stress, and how to know when you have a fair deal.',
		publishedAt: '2026-07-30',
		readingMinutes: 6,
		views: 2750,
		author: team,
		href: `${guidesHref}/souk-shopping-guide`,
		photo: guidePhoto('1624802746702-60ca95bdb605', 'Old stone ramparts beside the sea'),
		topic: 'food-culture',
		sample: true,
	},
	{
		category: 'Planning',
		title: 'Marrakech with children: what works and what to skip',
		excerpt: 'Short drives, open spaces and gentle trips that keep the whole family happy, plus a few things to leave for later.',
		publishedAt: '2026-07-21',
		readingMinutes: 7,
		views: 1630,
		author: team,
		href: `${guidesHref}/marrakech-with-children`,
		photo: guidePhoto('1683028094236-7e5655c6607b', 'Two Barbary macaques sitting on a rock in front of the falls'),
		topic: 'planning',
		sample: true,
	},
];
