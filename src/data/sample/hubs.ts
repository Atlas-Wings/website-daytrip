import type { Hub } from '../types';
import { hubLinks } from '../navigation';

// SAMPLE: hub copy (intros, SEO text, FAQ) is placeholder text until the owner writes the real pages.
// Titles and descriptions follow the pattern in strategy/seo (keyword first, brand last).

export const hubs: Hub[] = [
	{
		category: 'day-trips',
		label: hubLinks.dayTrips.label,
		title: 'Day trips from Marrakech',
		intro:
			'Waterfalls, Atlas valleys, the Agafay desert and the Atlantic coast, all back by evening. Hotel pickup, local guides and free cancellation on every trip.',
		seo: {
			title: 'Day Trips from Marrakech: Ouzoud, Ourika, Essaouira & More | DayTrip',
			description:
				'Compare the best day trips from Marrakech: Ouzoud waterfalls, Ourika valley, Imlil, Agafay and Essaouira. Small group or private, hotel pickup, free cancellation.',
		},
		themes: [
			{ slug: 'mountains', label: 'Mountains' },
			{ slug: 'waterfalls', label: 'Waterfalls & lakes' },
			{ slug: 'desert', label: 'Desert' },
			{ slug: 'coast', label: 'Coast' },
		],
		destinations: [
			{ label: 'Ouzoud', href: '/en/day-trips/ouzoud-waterfalls' },
			{ label: 'Ourika valley', href: '/en/day-trips/ourika-valley' },
			{ label: 'Imlil', href: '/en/day-trips/imlil-atlas-mountains' },
			{ label: 'Agafay', href: '/en/day-trips/agafay-desert' },
			{ label: 'Essaouira', href: '/en/day-trips/essaouira' },
			{ label: 'Aït Ben Haddou', href: '/en/day-trips/ait-ben-haddou-ouarzazate' },
		],
		text: {
			heading: 'Choosing a day trip from Marrakech',
			paragraphs: [
				[
					'Most day trips from Marrakech leave between 7 and 9 in the morning and are back for dinner. The closest, like the ',
					{ text: 'Ourika valley', href: '/en/day-trips/ourika-valley' },
					' or the Agafay desert, take under an hour each way; the coast and the Ouzoud falls take closer to three.',
				],
				[
					'Small-group trips are the easiest on the budget, while a private trip lets you set the pace and the stops. Every trip on this page includes pickup from your hotel or riad, and you can cancel for free up to 24 hours before.',
				],
				[
					'Not sure where to start? Read our guide on ',
					{ text: 'how to choose a day trip from Marrakech', href: '/en/guides/how-to-choose-a-day-trip-from-marrakech' },
					'.',
				],
			],
		},
		faq: [
			{ question: 'What time do day trips from Marrakech start?', answer: 'Most pick you up between 7:00 and 9:00 from your hotel or riad and drop you back between 17:00 and 20:00, depending on the distance.' },
			{ question: 'Is lunch included?', answer: 'Lunch is not included on most small-group trips, so you can choose where and what to eat. Private trips list what is included on each trip page.' },
			{ question: 'Can I cancel a day trip?', answer: 'Yes. Every day trip can be cancelled for free up to 24 hours before the start time, and you get a full refund.' },
			{ question: 'Which day trip is best with children?', answer: 'The Ourika valley and the Agafay desert are the shortest drives and the easiest for families. The guide can adapt walks to younger children.' },
		],
		sample: true,
	},
	{
		category: 'activities',
		label: hubLinks.activities.label,
		title: 'Activities in Marrakech',
		intro:
			'Balloon flights at sunrise, quad and buggy rides, camel treks, cooking classes and hammams, in and around the city. Book online, pickup included where listed.',
		seo: {
			title: 'Things to Do in Marrakech: Balloon, Quad, Camel & Cooking | DayTrip',
			description:
				'Book activities in Marrakech: hot air balloon at sunrise, quad biking, camel rides, Agafay dinner, cooking classes and hammams. Local operator, free cancellation.',
		},
		themes: [
			{ slug: 'adventure', label: 'Adventure' },
			{ slug: 'camels', label: 'Camel rides' },
			{ slug: 'food', label: 'Food & dinner' },
			{ slug: 'culture', label: 'Culture & wellness' },
		],
		destinations: [
			{ label: 'Palmeraie', href: '/en/activities/camel-ride' },
			{ label: 'Agafay', href: '/en/activities/agafay-dinner' },
			{ label: 'Medina', href: '/en/activities/medina-walking-tour' },
			{ label: 'Balloon flights', href: '/en/activities/hot-air-balloon' },
		],
		text: {
			heading: 'Things to do in and around Marrakech',
			paragraphs: [
				[
					'Half-day activities are the easy way to fill a free morning or evening. The Palmeraie, just north of the medina, is where most camel and quad rides start; the ',
					{ text: 'Agafay desert', href: '/en/activities/agafay-dinner' },
					' is 45 minutes away and best at sunset.',
				],
				[
					'For something calmer, a cooking class or a traditional hammam fits around the rest of your plans. Balloon flights leave before dawn, so book them for a morning with nothing else on.',
				],
			],
		},
		faq: [
			{ question: 'How early does the balloon ride start?', answer: 'Pickup is around 5:00 to 6:00 depending on the season, so the flight can start at sunrise. You are back in Marrakech by late morning.' },
			{ question: 'Do I need a licence for quad biking?', answer: 'No licence is needed. The guide gives a short briefing and rides with the group; children can ride as passengers.' },
			{ question: 'Can I cancel an activity?', answer: 'Yes. Activities can be cancelled for free up to 24 hours before the start time.' },
		],
		sample: true,
	},
	{
		category: 'tours',
		label: hubLinks.tours.label,
		title: 'Desert tours from Marrakech',
		intro:
			'Two to five days to the Sahara dunes of Merzouga, Zagora and Erg Chegaga, crossing the High Atlas and the kasbahs. A night in a desert camp on every tour.',
		seo: {
			title: 'Desert Tours from Marrakech: Merzouga, Zagora & Sahara | DayTrip',
			description:
				'Compare desert tours from Marrakech: 2-day Zagora, 3-day Merzouga, Marrakech to Fes and 4-day Sahara. Desert camp, camel ride, shared or private, free cancellation.',
		},
		themes: [
			{ slug: '2-days', label: '1–2 days' },
			{ slug: '3-days', label: '3 days' },
			{ slug: '4-days', label: '4+ days' },
		],
		destinations: [
			{ label: 'Merzouga', href: '/en/tours/3-day-merzouga-desert-tour' },
			{ label: 'Zagora', href: '/en/tours/2-day-zagora-desert-tour' },
			{ label: 'Erg Chegaga', href: '/en/tours/4-day-erg-chegaga' },
			{ label: 'Marrakech to Fes', href: '/en/tours/3-day-desert-tour-marrakech-to-fes' },
		],
		text: {
			heading: 'Which desert tour should you choose?',
			paragraphs: [
				[
					'The tall orange dunes of Erg Chebbi at Merzouga are about nine hours from Marrakech, which is why the ',
					{ text: '3-day Merzouga tour', href: '/en/tours/3-day-merzouga-desert-tour' },
					' is the most popular. With only two days, Zagora gives you a camel ride and a night in a camp on smaller dunes.',
				],
				[
					'Travelling on to Fes? The Marrakech to Fes tour ends there instead of driving back, which saves a day. Longer tours add the Dadès and Todra gorges at a slower pace.',
				],
			],
		},
		faq: [
			{ question: 'How far is the Sahara from Marrakech?', answer: 'Merzouga is about 560 km away, around nine hours of driving with stops, so tours split the drive over two days. Zagora is about seven hours.' },
			{ question: 'What is the desert camp like?', answer: 'Camps have private tents with beds and blankets; most have shared or private bathrooms. Dinner and breakfast are included.' },
			{ question: 'Can I cancel a desert tour?', answer: 'Yes. Desert tours can be cancelled for free up to 24 hours before departure.' },
		],
		sample: true,
	},
];

/** Page copy for the hub template. */
export const hubPageCopy = {
	all: 'All',
	filterLabel: 'Filter by type',
	sortLabel: 'Sort by',
	sort: [
		{ value: 'recommended', label: 'Recommended' },
		{ value: 'price', label: 'Price: low to high' },
		{ value: 'duration', label: 'Duration: short to long' },
	],
	results: (n: number) => `${n} ${n === 1 ? 'result' : 'results'}`,
	destinations: 'Top destinations',
	showMore: 'Show more',
	faq: 'Frequently asked questions',
	/** Cards per page; more than this and a "Show more" link (?page=2) appears. */
	pageSize: 12,
};
