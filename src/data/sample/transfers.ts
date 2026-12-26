/**
 * Private transfers: places, vehicles, routes and the hub page copy (/en/transfers).
 * Shaped for a CMS: every record is plain data with ids, every visible string lives here.
 * All prices, times and distances are samples (`sample: true`); never ship them as they are.
 */
import type { Sampled } from '../types';

/** A pickup or drop-off point; `id` is used in route slugs and the route finder. */
export interface TransferPlace {
	id: string;
	name: string;
}

/** 'sedan' | 'van' | 'minibus' in the samples; the back office's car class id with real data. */
export type VehicleId = string;

export interface TransferVehicle extends Sampled {
	id: VehicleId;
	name: string;
	/** Example model, e.g. "Mercedes Vito or similar". */
	model: string;
	seats: number;
	/** Medium suitcases, plus hand luggage. */
	luggage: number;
	text: string;
}

/** Grouping in "All transfer routes". */
export type TransferType = 'airport' | 'city' | 'desert' | 'golf';

export interface TransferRoute extends Sampled {
	/** URL segment under /en/transfers, e.g. "marrakech-airport-to-medina". */
	slug: string;
	/** Place ids (transferPlaces). */
	from: string;
	to: string;
	type: TransferType;
	/** Typical driving time in minutes, without stops (null: not known, hidden). */
	durationMinutes: number | null;
	distanceKm: number | null;
	/** In euros, per vehicle: the lowest of `vehicles`. Display with formatPrice. */
	priceFrom: number;
	/** Vehicles offered on this route, each with its price per vehicle (euros). */
	vehicles: { vehicle: VehicleId; price: number }[];
	/** Shown in "Popular routes", in list order. */
	popular?: boolean;
}

export const transferPlaces: TransferPlace[] = [
	{ id: 'marrakech-airport', name: 'Marrakech airport' },
	{ id: 'marrakech', name: 'Marrakech' },
	{ id: 'medina', name: 'Marrakech Medina' },
	{ id: 'palmeraie', name: 'Palmeraie' },
	{ id: 'hivernage', name: 'Hivernage' },
	{ id: 'casablanca-airport', name: 'Casablanca airport' },
	{ id: 'agadir-airport', name: 'Agadir airport' },
	{ id: 'essaouira', name: 'Essaouira' },
	{ id: 'casablanca', name: 'Casablanca' },
	{ id: 'rabat', name: 'Rabat' },
	{ id: 'fes', name: 'Fes' },
	{ id: 'agadir', name: 'Agadir' },
	{ id: 'taghazout', name: 'Taghazout' },
	{ id: 'imlil', name: 'Imlil' },
	{ id: 'ourika', name: 'Ourika Valley' },
	{ id: 'ouzoud', name: 'Ouzoud Waterfalls' },
	{ id: 'agafay', name: 'Agafay Desert' },
	{ id: 'ouarzazate', name: 'Ouarzazate' },
	{ id: 'ait-ben-haddou', name: 'Aït Ben Haddou' },
	{ id: 'zagora', name: 'Zagora' },
	{ id: 'merzouga', name: 'Merzouga' },
];

export const transferVehicles: TransferVehicle[] = [
	{
		id: 'sedan',
		name: 'Sedan',
		model: 'Skoda Octavia or similar',
		seats: 3,
		luggage: 3,
		text: 'For couples and small families with a suitcase each. Air-conditioned, quiet on the motorway.',
		sample: true,
	},
	{
		id: 'van',
		name: 'Van',
		model: 'Mercedes Vito or similar',
		seats: 7,
		luggage: 7,
		text: 'Room for a group of friends or a family with golf bags, prams or surf boards.',
		sample: true,
	},
	{
		id: 'minibus',
		name: 'Minibus',
		model: 'Mercedes Sprinter or similar',
		seats: 16,
		luggage: 16,
		text: 'For larger groups, weddings and teams travelling together with all their luggage.',
		sample: true,
	},
];

/** Sample fleet prices from the sedan price: van about 1.4×, minibus about 2.2× (rounded to €5). */
function fleet(sedan: number, minibus = true): TransferRoute['vehicles'] {
	const round = (n: number) => Math.round(n / 5) * 5;
	const list: TransferRoute['vehicles'] = [
		{ vehicle: 'sedan', price: sedan },
		{ vehicle: 'van', price: round(sedan * 1.4) },
	];
	if (minibus) list.push({ vehicle: 'minibus', price: round(sedan * 2.2) });
	return list;
}

function route(
	slug: string,
	from: string,
	to: string,
	type: TransferType,
	durationMinutes: number,
	distanceKm: number,
	sedan: number,
	popular = false,
): TransferRoute {
	const vehicles = fleet(sedan);
	return { slug, from, to, type, durationMinutes, distanceKm, priceFrom: sedan, vehicles, popular, sample: true };
}

// Popular routes first, in the order "Popular routes" shows them.
export const transferRoutes: TransferRoute[] = [
	route('marrakech-airport-to-medina', 'marrakech-airport', 'medina', 'airport', 20, 7, 15, true),
	route('marrakech-airport-to-palmeraie', 'marrakech-airport', 'palmeraie', 'airport', 25, 16, 20, true),
	route('marrakech-to-essaouira', 'marrakech', 'essaouira', 'city', 150, 190, 90, true),
	route('marrakech-to-agafay', 'marrakech', 'agafay', 'desert', 45, 35, 40, true),
	route('marrakech-to-ouarzazate', 'marrakech', 'ouarzazate', 'desert', 240, 200, 130, true),
	route('marrakech-to-fes', 'marrakech', 'fes', 'city', 450, 530, 300, true),
	route('marrakech-to-casablanca', 'marrakech', 'casablanca', 'city', 165, 240, 150, true),
	route('marrakech-to-imlil', 'marrakech', 'imlil', 'city', 90, 65, 55, true),
	route('marrakech-to-ourika', 'marrakech', 'ourika', 'city', 60, 45, 45, true),
	route('marrakech-to-agadir', 'marrakech', 'agadir', 'city', 180, 250, 140, true),
	route('marrakech-to-merzouga', 'marrakech', 'merzouga', 'desert', 570, 560, 380, true),
	route('casablanca-airport-to-marrakech', 'casablanca-airport', 'marrakech', 'airport', 165, 230, 160, true),
	route('marrakech-airport-to-hivernage', 'marrakech-airport', 'hivernage', 'airport', 15, 6, 15),
	route('marrakech-airport-to-agafay', 'marrakech-airport', 'agafay', 'airport', 45, 35, 45),
	route('marrakech-airport-to-essaouira', 'marrakech-airport', 'essaouira', 'airport', 160, 190, 95),
	route('agadir-airport-to-marrakech', 'agadir-airport', 'marrakech', 'airport', 195, 250, 150),
	route('marrakech-to-taghazout', 'marrakech', 'taghazout', 'city', 195, 270, 150),
	route('marrakech-to-rabat', 'marrakech', 'rabat', 'city', 210, 320, 210),
	route('marrakech-to-ouzoud', 'marrakech', 'ouzoud', 'city', 165, 150, 95),
	route('marrakech-to-ait-ben-haddou', 'marrakech', 'ait-ben-haddou', 'desert', 210, 185, 120),
	route('marrakech-to-zagora', 'marrakech', 'zagora', 'desert', 420, 360, 230),
	route('fes-to-merzouga', 'fes', 'merzouga', 'desert', 450, 470, 320),
];

/** Hub page copy. Original sample text; rewrite with the content team before launch. */
export const transfersHub = {
	title: 'Private transfers from Marrakech',
	label: 'Transfers',
	intro:
		'A private car and a local driver, from the airport to your riad or across Morocco. Fixed price per vehicle, agreed before you travel, with no meter and no haggling.',
	seo: {
		title: 'Private Transfers from Marrakech: Airport & City to City | DayTrip',
		description:
			'Book a private transfer from Marrakech airport or between Moroccan cities. Fixed price per vehicle, local drivers, sedan, van or minibus. Pay the rest on arrival.',
	},
	finder: {
		heading: 'Find your transfer',
		from: 'From',
		to: 'To',
		passengers: 'Passengers',
		button: 'See price',
		placeholderFrom: 'Pick-up point',
		placeholderTo: 'Destination',
	},
	popular: { heading: 'Popular routes', text: 'Prices are per vehicle, not per person, and include fuel, tolls and the driver.' },
	vehicles: { heading: 'Choose your vehicle', text: 'Every car is air-conditioned and driven by a licensed local driver.' },
	steps: {
		heading: 'How it works',
		items: [
			{ title: 'Book online', text: 'Pick your route, date and vehicle, then confirm with a small deposit. You get your booking by email straight away.' },
			{
				title: 'Meet your driver',
				text: 'Your driver waits at arrivals or at your door with a DayTrip sign. Flights are tracked, so a late landing costs you nothing.',
			},
			{ title: 'Pay the rest on arrival', text: 'Settle the balance with your driver in cash, in euros or dirhams, once you reach your destination.' },
		],
	},
	allRoutes: {
		heading: 'All transfer routes',
		groups: [
			{ type: 'airport', title: 'Airport transfers' },
			{ type: 'city', title: 'City to city' },
			{ type: 'desert', title: 'To the desert' },
			{ type: 'golf', title: 'Golf transfers' },
		] as { type: TransferType; title: string }[],
	},
	text: {
		heading: 'Getting around Morocco with a private driver',
		paragraphs: [
			'Trains link Marrakech with Casablanca, Rabat and Fes, but most of the places travellers want to reach, from the Atlas villages to the Atlantic coast and the Sahara, are only served by buses or shared taxis. A private transfer takes you door to door, on your own schedule, with room for your luggage and a stop for photos or lunch whenever you like.',
			'Our drivers live in Marrakech and know the roads well, including the mountain pass to Ouarzazate and the long desert stretch to Merzouga. The price is fixed when you book and covers the vehicle, fuel, tolls and the driver, so a group of six pays the same as a couple in the same van.',
		],
	},
	faq: [
		{
			question: 'Is the price per person or per vehicle?',
			answer: 'Per vehicle. The price covers the car, the driver, fuel and motorway tolls, whatever the number of passengers up to the vehicle’s seats.',
		},
		{
			question: 'What happens if my flight is delayed?',
			answer: 'We follow your flight number, so your driver adjusts to the real landing time. Waiting time caused by a delayed flight is never charged.',
		},
		{
			question: 'Where will the driver meet me at Marrakech airport?',
			answer: 'In the arrivals hall, just after customs, holding a DayTrip sign with your name. You also get the driver’s phone number the day before.',
		},
		{
			question: 'Can we stop on the way?',
			answer: 'Yes. On longer routes the driver stops for a coffee or lunch, and short photo stops are always fine. Tell us in advance if you want a longer visit on the way.',
		},
		{
			question: 'Are child seats available?',
			answer: 'Yes, child and booster seats are free on request. Add the age of each child when you book so the right seat is fitted.',
		},
		{
			question: 'Can I cancel my transfer?',
			answer: 'Free cancellation up to 24 hours before pick-up, with the deposit refunded in full. Later cancellations keep the deposit.',
		},
	],
};
