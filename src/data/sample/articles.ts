import type { Article } from '../types';
import { unsplash } from '../../lib/unsplash';

// SAMPLE: the article, its author, dates and reading time are placeholders until the real guides are
// written. The shape (types.ts › Article) is the one a CMS will fill later.

export const guidesHref = '/en/guides';

const thumb = (id: string, alt: string) => ({ ...unsplash(id, 160, 160), alt });

export const articles: Article[] = [
	{
		slug: 'how-to-choose-a-day-trip-from-marrakech',
		category: { label: 'Day trips', href: `${guidesHref}#day-trips` },
		title: 'How to choose a day trip from Marrakech',
		dek: 'Seven kinds of traveller, seven easy picks: match the day out to the time, budget and energy you actually have.',
		seo: {
			title: 'How to Choose a Day Trip from Marrakech (2026 Guide) | DayTrip',
			description:
				'Waterfalls, mountains, desert or the coast? Our local team matches the best day trips from Marrakech to first-timers, families, budgets and last-minute plans.',
		},
		author: {
			name: 'Salma Benali',
			role: 'Trip planner at DayTrip',
			bio: 'Salma grew up between Marrakech and the Ourika valley and has planned day trips for our guests since 2019. She still takes the Imlil road at least once a month.',
			initials: 'SB',
		},
		publishedAt: '2026-10-20',
		updatedAt: '2026-11-12',
		readingMinutes: 9,
		hero: {
			...unsplash('1727860067787-94410790e3e5', 1440, 960),
			alt: 'Farmland on the plain south of Marrakech, with the Atlas foothills in the haze behind',
			caption: 'The plain south of Marrakech, on the road to the Atlas.',
			credit: 'Photo: Unsplash',
		},
		intro: [
			[
				'Marrakech sits in the middle of almost everything Morocco does well. In one direction the High Atlas rises within an hour of the medina; in another the stony Agafay plateau looks like desert long before the real dunes begin; and three hours west the Atlantic waits in ',
				{ text: 'Essaouira', href: '/en/day-trips/essaouira' },
				'. That choice is the hard part.',
			],
			[
				'We plan these days for our guests every week, so we have grouped the trips by the kind of traveller they suit best. Find yourself below, read the short why, and the trip card under each section takes you straight to dates and prices. Every trip on this page includes hotel or riad pickup and ',
				{ text: 'free cancellation', href: '/en/cancellation-policy' },
				' up to 24 hours before.',
			],
		],
		sections: [
			{
				id: 'first-time-visitors',
				heading: 'For first-time visitors',
				body: [
					[
						'If this is your first trip to Morocco, pick a day that shows you the country outside the city walls without asking much of you. The ',
						{ text: 'Ouzoud waterfalls', href: '/en/day-trips/ouzoud-waterfalls' },
						' do that well: a long but easy drive through olive country, a walk down to the tallest falls in North Africa, Barbary macaques in the trees and lunch on a terrace above the water.',
					],
					[
						'The guide handles the paths and the boat, so you spend the day looking around rather than planning. It is also the trip our guests most often call the highlight of their stay.',
					],
				],
				tip: ['Wear shoes with grip: the stone steps near the falls stay wet all year.'],
				trip: {
					id: 'dt-ouzoud',
					excerpt:
						'A small-group day to the Ouzoud falls with a local guide, an optional boat ride to the foot of the water, and time for lunch with a view.',
				},
			},
			{
				id: 'short-on-time',
				heading: 'For travellers short on time',
				body: [
					[
						'Only have a morning or a late afternoon? Stay close. A ',
						{ text: 'camel ride in the Palmeraie', href: '/en/activities/camel-ride' },
						' takes about two hours door to door, with mint tea in a Berber house halfway, and you are back in the medina in time for dinner.',
					],
					[
						'It is gentle enough for any age and works well on the day you arrive or the day you fly home, when a longer trip would feel rushed.',
					],
				],
				trip: {
					id: 'ac-camel',
					excerpt: 'A short camel ride through the palm groves north of the city, with pickup, tea with a local family and drop-off at your riad.',
				},
			},
			{
				id: 'budget',
				heading: 'For travellers on a budget',
				body: [
					[
						'The ',
						{ text: 'Ourika valley', href: '/en/day-trips/ourika-valley' },
						' gives you the most mountain for the money. It is the closest of the Atlas valleys, so less of your day (and your fare) goes on the road, and the small-group price includes transport and a guide.',
					],
					[
						'Walk up to the Setti Fatma cascades, stop at a women’s argan cooperative and eat by the river where tables stand almost in the water. Lunch is extra and cheap.',
					],
				],
				tip: ['Bring small change in dirhams for lunch and drinks; card machines are rare in the valley.'],
				trip: {
					id: 'dt-ourika',
					excerpt: 'Berber villages, an argan cooperative and the Setti Fatma cascades on a relaxed day in the closest Atlas valley to Marrakech.',
				},
			},
			{
				id: 'families',
				heading: 'For families with children',
				body: [
					[
						'With children, short drives and open space matter more than a long list of sights. The ',
						{ text: 'Agafay desert dinner', href: '/en/activities/agafay-dinner' },
						' is 45 minutes from the city, starts in the afternoon so nobody has to wake early, and ends with a sunset over the stony dunes and dinner under the tent.',
					],
					['Camel and quad add-ons are optional, so each family member can choose their own pace.'],
				],
				trip: {
					id: 'ac-agafay-dinner',
					excerpt: 'An afternoon in the Agafay desert with sunset, music and a Moroccan dinner at a camp, with pickup and drop-off at your hotel.',
				},
			},
			{
				id: 'adventure',
				heading: 'For adventure seekers',
				body: [
					[
						'If you came for the mountains, go to ',
						{ text: 'Imlil', href: '/en/day-trips/imlil-atlas-mountains' },
						', the village at the foot of Toubkal. A private guide walks you up through walnut groves and Berber hamlets to a pass with views across the High Atlas, at a pace set by you.',
					],
					['Expect three to five hours on foot and a proper lunch in a family guesthouse at the end of it.'],
				],
				tip: ['From December to March the higher paths can hold snow; the guide will adapt the route.'],
				trip: {
					id: 'dt-imlil',
					excerpt: 'A private day in the High Atlas: a guided walk from Imlil through Berber villages, with lunch in a local guesthouse.',
				},
			},
			{
				id: 'history-lovers',
				heading: 'For history lovers',
				body: [
					[
						'The old port of ',
						{ text: 'Essaouira', href: '/en/day-trips/essaouira' },
						' was laid out in the 18th century by a French engineer for a Moroccan sultan, and its walled medina is now a UNESCO World Heritage site. Walk the sea ramparts, the Jewish quarter of the Mellah and the woodworkers’ arcades under the walls.',
					],
					['The drive is long, so this trip suits travellers who enjoy a full day and a slower afternoon by the sea.'],
				],
				trip: {
					id: 'dt-essaouira',
					excerpt: 'A full day on the Atlantic coast: free time in Essaouira’s walled medina, the port and the ramparts, with a stop at an argan cooperative.',
				},
			},
			{
				id: 'last-minute',
				heading: 'For last-minute planners',
				body: [
					[
						'Decided tonight that you want the Sahara? Our ',
						{ text: '3-day Merzouga tour', href: '/en/tours/3-day-merzouga-desert-tour' },
						' leaves most mornings, and seats often open up the day before. You cross the Atlas, pass Aït Ben Haddou and spend a night in a camp among the dunes.',
					],
					[
						'Booking online confirms your seat straight away, and you can change the date later if your plans move. For anything closer, check the ',
						{ text: 'day trips page', href: '/en/day-trips' },
						' for tomorrow’s departures.',
					],
				],
				trip: {
					id: 'tr-merzouga-3d',
					excerpt: 'Three days to the Erg Chebbi dunes with a night in a desert camp, crossing the High Atlas and the kasbah of Aït Ben Haddou.',
				},
			},
		],
		outro: [
			[
				'Still not sure? Most of our guests combine one long day out with one short one. Tell us your dates and we will suggest a plan, or browse ',
				{ text: 'all day trips from Marrakech', href: '/en/day-trips' },
				'.',
			],
		],
		cta: { label: 'See all day trips from Marrakech', href: '/en/day-trips' },
		explore: [
			{ label: 'Ouzoud waterfalls day trip', href: '/en/day-trips/ouzoud-waterfalls', photo: thumb('1564437405456-84347cdd6288', '') },
			{ label: 'Agafay desert: how to visit from Marrakech', href: '/en/guides/agafay-desert', photo: thumb('1617374128851-c84e37dc9f37', '') },
			{ label: 'Imlil & the Atlas mountains', href: '/en/day-trips/imlil-atlas-mountains', photo: thumb('1638278958562-be34bf8946c3', '') },
			{ label: 'Marrakech airport to the medina', href: '/en/guides/marrakech-airport-to-medina', photo: thumb('1653323792487-6ecc6217040b', '') },
		],
		moreTrips: ['dt-ouzoud', 'dt-ourika', 'ac-agafay-dinner', 'dt-essaouira', 'dt-imlil', 'tr-merzouga-3d', 'ac-camel'],
		sample: true,
	},
	{
		slug: 'marrakech-airport-to-medina',
		category: { label: 'Getting around', href: `${guidesHref}#getting-around` },
		title: 'Marrakech airport to the medina: taxi, bus or transfer?',
		dek: 'The airport is close to the old city. What decides how easy your arrival feels is the last few hundred metres, not the drive.',
		seo: {
			title: 'Marrakech Airport to the Medina: Taxi, Bus or Transfer? | DayTrip',
			description:
				'How to get from Marrakech Menara airport to your riad in the medina: taxi, airport bus or private transfer compared, plus what happens at the medina gate.',
		},
		author: {
			name: 'Youssef Amrani',
			role: 'Transfers coordinator at DayTrip',
			bio: 'Youssef runs our airport and city transfers and has met more late-night flights than he can count. He knows which medina gate is closest to almost every riad.',
			initials: 'YA',
		},
		publishedAt: '2026-10-14',
		readingMinutes: 6,
		hero: {
			...unsplash('1653323792487-6ecc6217040b', 1440, 960),
			alt: 'The Koutoubia minaret behind a row of palm trees in Marrakech',
			caption: 'The Koutoubia minaret, a few minutes from most medina riads.',
			credit: 'Photo: Unsplash',
		},
		intro: [
			[
				'Menara airport sits just outside the city, and on a normal day the drive to the medina walls takes a quarter of an hour. The tricky part comes after: most riads stand in lanes too narrow for cars, so every arrival ends with a short walk.',
			],
			['Here is how the three usual options compare, and how to make that last stretch simple.'],
		],
		sections: [
			{
				id: 'compare-options',
				heading: 'Taxi, bus or transfer: the short version',
				body: [
					[
						'Taxis wait outside arrivals day and night. Agree the fare before you get in and keep some dirhams ready, as drivers rarely take cards. The airport bus is the cheapest way in and stops near Jemaa el-Fnaa, but it is slower and leaves you to find the riad on your own with your bags.',
					],
					[
						'A ',
						{ text: 'pre-booked transfer', href: '/en/transfers/marrakech-airport' },
						' costs more than a taxi but the price is fixed, the driver tracks your flight and waits if it is late, and someone walks you to the riad door.',
					],
				],
				tip: ['Download an offline map of the medina before you fly: the lanes confuse phone signal as much as visitors.'],
				trip: {
					id: 'tf-airport',
					excerpt: 'A private car from Menara airport to your hotel or the nearest medina gate, with a fixed price and a driver who waits for late flights.',
				},
			},
			{
				id: 'last-stretch',
				heading: 'The last stretch on foot',
				body: [
					[
						'Cars stop at the gate or square nearest your riad. From there, a porter with a hand cart usually carries the bags through the lanes; ask your riad in advance whether they send someone to meet you, and what a fair tip is.',
					],
					[
						'Arriving in the morning? Leave the bags, have a mint tea on the roof and keep the first afternoon light. An evening out of town, with pickup at your door, is an easy way to start.',
					],
				],
				trip: {
					id: 'ac-agafay-dinner',
					excerpt: 'Sunset and a Moroccan dinner in the Agafay desert, with pickup and drop-off at your riad: an easy first evening after a morning flight.',
				},
			},
			{
				id: 'first-day-out',
				heading: 'Your first day out of the city',
				body: [
					[
						'Once you have slept off the flight, the ',
						{ text: 'Ourika valley', href: '/en/day-trips/ourika-valley' },
						' is the gentlest first trip: about an hour away, with rivers, villages and a short walk to the cascades.',
					],
				],
				trip: {
					id: 'dt-ourika',
					excerpt: 'Berber villages, an argan cooperative and the Setti Fatma cascades on a relaxed day in the closest Atlas valley to Marrakech.',
				},
			},
		],
		cta: { label: 'Book your airport transfer', href: '/en/transfers/marrakech-airport' },
		explore: [
			{ label: 'Marrakech airport transfer', href: '/en/transfers/marrakech-airport', photo: thumb('1653323792487-6ecc6217040b', '') },
			{ label: 'How to choose a day trip from Marrakech', href: '/en/guides/how-to-choose-a-day-trip-from-marrakech', photo: thumb('1727860067787-94410790e3e5', '') },
			{ label: 'Agafay desert: how to visit from Marrakech', href: '/en/guides/agafay-desert', photo: thumb('1617374128851-c84e37dc9f37', '') },
			{ label: 'Ourika valley day trip', href: '/en/day-trips/ourika-valley', photo: thumb('1671804079626-4aaafa95184e', '') },
		],
		moreTrips: ['tf-airport', 'dt-ourika', 'ac-agafay-dinner', 'ac-camel', 'dt-ouzoud', 'dt-imlil'],
		sample: true,
	},
	{
		slug: 'agafay-desert',
		category: { label: 'Desert', href: `${guidesHref}#desert` },
		title: 'Agafay desert: how to visit from Marrakech',
		dek: 'A stone desert under an hour from the city: what to expect, which evening to choose, and when to travel further for real dunes.',
		seo: {
			title: 'Agafay Desert from Marrakech: How to Visit (2026 Guide) | DayTrip',
			description:
				'Sunset, dinner, camel or quad? How to visit the Agafay desert from Marrakech, what it really looks like, and how to choose a camp you will be happy with.',
		},
		author: {
			name: 'Salma Benali',
			role: 'Trip planner at DayTrip',
			bio: 'Salma grew up between Marrakech and the Ourika valley and has planned day trips for our guests since 2019. She still takes the Imlil road at least once a month.',
			initials: 'SB',
		},
		publishedAt: '2026-09-30',
		readingMinutes: 8,
		hero: {
			...unsplash('1617374128851-c84e37dc9f37', 1440, 960),
			alt: 'The Agafay stone desert at sunset',
			caption: 'Agafay in the last hour of light.',
			credit: 'Photo: Unsplash',
		},
		intro: [
			[
				'Agafay is not the Sahara, and it does not pretend to be. It is a plateau of bare, rolling hills south-west of Marrakech, pale and stony, with the High Atlas lined up along the horizon. On a clear evening it is one of the most beautiful places near the city.',
			],
			['Because it is close, it fits into a single afternoon. The question is how you want to spend it.'],
		],
		sections: [
			{
				id: 'sunset-and-dinner',
				heading: 'Sunset and dinner at a camp',
				body: [
					[
						'Most visitors come for the evening: pickup in the afternoon, the drive out, tea as the light turns gold, then dinner under a tent with music. It suits couples, families and anyone who wants the desert feeling without a night away.',
					],
					['Camps vary a lot. Look for recent photos from guests rather than the camp’s own, and ask whether the dinner is served at your table or as a buffet.'],
				],
				tip: ['Evenings get cold from November to March, even after a warm day. Bring a layer.'],
				trip: {
					id: 'ac-agafay-dinner',
					excerpt: 'An afternoon in the Agafay desert with sunset, music and a Moroccan dinner at a camp, with pickup and drop-off at your hotel.',
				},
			},
			{
				id: 'camel-or-quad',
				heading: 'Camel or quad?',
				body: [
					[
						'Both are offered as add-ons at most camps. A camel walk is slow and quiet and works for all ages; a quad covers more ground and is more fun for confident riders. If a camel ride is the main thing you want, the ',
						{ text: 'Palmeraie ride', href: '/en/activities/camel-ride' },
						' is closer to the city and greener.',
					],
				],
				trip: {
					id: 'ac-camel',
					excerpt: 'A short camel ride through the palm groves north of the city, with pickup, tea with a local family and drop-off at your riad.',
				},
			},
			{
				id: 'real-dunes',
				heading: 'When you want real dunes',
				body: [
					[
						'If golden sand is what you picture, you need two or three days. The ',
						{ text: '3-day Merzouga tour', href: '/en/tours/3-day-merzouga-desert-tour' },
						' crosses the Atlas to the Erg Chebbi dunes, with a night in a camp among them.',
					],
				],
				trip: {
					id: 'tr-merzouga-3d',
					excerpt: 'Three days to the Erg Chebbi dunes with a night in a desert camp, crossing the High Atlas and the kasbah of Aït Ben Haddou.',
				},
			},
		],
		cta: { label: 'See Agafay desert dinners', href: '/en/activities/agafay-dinner' },
		explore: [
			{ label: 'Dinner in the Agafay desert', href: '/en/activities/agafay-dinner', photo: thumb('1641237855167-720e5a9a5d5e', '') },
			{ label: '3-day Merzouga desert tour', href: '/en/tours/3-day-merzouga-desert-tour', photo: thumb('1559586616-361e18714958', '') },
			{ label: 'How to choose a day trip from Marrakech', href: '/en/guides/how-to-choose-a-day-trip-from-marrakech', photo: thumb('1727860067787-94410790e3e5', '') },
			{ label: 'Camel ride in Marrakech', href: '/en/activities/camel-ride', photo: thumb('1697723831958-63bbdbe09962', '') },
		],
		moreTrips: ['ac-agafay-dinner', 'ac-camel', 'tr-merzouga-3d', 'dt-ouzoud', 'dt-ourika', 'dt-imlil'],
		sample: true,
	},
	{
		slug: 'ouzoud-waterfalls',
		category: { label: 'Day trips', href: `${guidesHref}#day-trips` },
		title: 'Ouzoud waterfalls: the complete day-trip guide',
		dek: 'The long drive, the walk down, the boat and lunch by the water: how the day goes and how to make the most of it.',
		seo: {
			title: 'Ouzoud Waterfalls Day Trip from Marrakech: Complete Guide | DayTrip',
			description:
				'Planning a day trip to the Ouzoud waterfalls from Marrakech? Drive time, the walk to the falls, the boat ride, the macaques and the best time of year to go.',
		},
		author: {
			name: 'Salma Benali',
			role: 'Trip planner at DayTrip',
			bio: 'Salma grew up between Marrakech and the Ourika valley and has planned day trips for our guests since 2019. She still takes the Imlil road at least once a month.',
			initials: 'SB',
		},
		publishedAt: '2026-09-12',
		updatedAt: '2026-11-02',
		readingMinutes: 10,
		hero: {
			...unsplash('1564437405456-84347cdd6288', 1440, 960),
			alt: 'The Ouzoud waterfalls dropping in several streams into a green pool',
			caption: 'The main falls at Ouzoud, seen from the path down.',
			credit: 'Photo: Unsplash',
		},
		intro: [
			[
				'Ouzoud is the trip that surprises people. After a long drive through dry hills and olive groves, the land drops away and several streams of water fall more than a hundred metres into a green basin.',
			],
			['It is a full day, so it helps to know how it unfolds before you choose it.'],
		],
		sections: [
			{
				id: 'the-day',
				heading: 'How the day goes',
				body: [
					[
						'Expect around three hours on the road each way, with a coffee stop. At the top of the falls a local guide takes the group down a stepped path past viewpoints, mills and small cafés. At the bottom you can take a short boat ride towards the spray.',
					],
					['Barbary macaques live in the trees along the path. They are used to people; watch them, but do not feed them.'],
				],
				tip: ['Wear shoes with grip: the stone steps near the falls stay wet all year.'],
				trip: {
					id: 'dt-ouzoud',
					excerpt: 'A small-group day to the Ouzoud falls with a local guide, an optional boat ride to the foot of the water, and time for lunch with a view.',
				},
			},
			{
				id: 'when-to-go',
				heading: 'When to go',
				body: [
					[
						'Spring is the best season: the falls are at their fullest after the winter rains and the valley is green. Summer is busy and hot on the road but cool by the water. If you only have half a day, choose the ',
						{ text: 'Ourika valley', href: '/en/day-trips/ourika-valley' },
						' instead; it is much closer.',
					],
				],
				trip: {
					id: 'dt-ourika',
					excerpt: 'Berber villages, an argan cooperative and the Setti Fatma cascades on a relaxed day in the closest Atlas valley to Marrakech.',
				},
			},
			{
				id: 'another-full-day',
				heading: 'If you have another full day',
				body: [
					[
						'Loved the long day out? The coast is the natural next one. ',
						{ text: 'Essaouira', href: '/en/day-trips/essaouira' },
						' gives you sea air, ramparts and fresh fish in the port after a similar drive.',
					],
				],
				trip: {
					id: 'dt-essaouira',
					excerpt: 'A full day on the Atlantic coast: free time in Essaouira’s walled medina, the port and the ramparts, with a stop at an argan cooperative.',
				},
			},
		],
		cta: { label: 'See the Ouzoud waterfalls day trip', href: '/en/day-trips/ouzoud-waterfalls' },
		explore: [
			{ label: 'Ouzoud waterfalls day trip', href: '/en/day-trips/ouzoud-waterfalls', photo: thumb('1697575198525-3ec834a85754', '') },
			{ label: 'How to choose a day trip from Marrakech', href: '/en/guides/how-to-choose-a-day-trip-from-marrakech', photo: thumb('1727860067787-94410790e3e5', '') },
			{ label: 'Ourika valley day trip', href: '/en/day-trips/ourika-valley', photo: thumb('1671804079626-4aaafa95184e', '') },
			{ label: 'Essaouira day trip', href: '/en/day-trips/essaouira', photo: thumb('1743963790208-07ce117cdfc6', '') },
		],
		moreTrips: ['dt-ouzoud', 'dt-ourika', 'dt-essaouira', 'dt-imlil', 'ac-agafay-dinner', 'tr-merzouga-3d'],
		sample: true,
	},
];

/** Page copy for the article template. */
export const articlePageCopy = {
	guides: 'Guides',
	by: 'By',
	minRead: (n: number) => `${n} min read`,
	updated: 'Updated',
	published: 'Published',
	tip: 'Tip',
	from: 'From',
	perPerson: 'per person',
	perVehicle: 'per vehicle',
	freeCancellation: 'Free cancellation',
	ratedLabel: (rating: string, count: string) => `Rated ${rating} out of 5 from ${count} reviews`,
	explore: 'Continue exploring',
	share: 'Share this article',
	copyLink: 'Copy link',
	copied: 'Link copied',
	moreWays: 'More ways to explore Marrakech',
	keepReading: 'Keep reading',
	aboutAuthor: 'About the author',
	prev: 'Previous trips',
	next: 'Next trips',
};
