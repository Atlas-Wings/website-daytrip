import type { Trip, TripCategory } from '../types';
import { unsplash } from '../../lib/unsplash';
import { topTrips } from './trips';

// SAMPLE: the full trip list used by the category hubs. The home page's `topTrips` stay as they are;
// they are repeated here with a theme (filter tab) and a duration in hours, followed by more sample
// trips so each hub has 8–12 cards. Prices, ratings, review counts and durations are placeholders,
// and photos are reused from the shared sample set.

const photo = (id: string, alt: string) => ({ ...unsplash(id, 900, 900), alt, sample: true });

/** Theme and duration for the trips already in `topTrips`. */
const topExtras: Record<string, Pick<Trip, 'theme' | 'durationHours'>> = {
	'dt-ouzoud': { theme: 'waterfalls', durationHours: 10 },
	'dt-ourika': { theme: 'mountains', durationHours: 8 },
	'ac-agafay-dinner': { theme: 'food', durationHours: 5 },
	'dt-essaouira': { theme: 'coast', durationHours: 11 },
	'dt-imlil': { theme: 'mountains', durationHours: 9 },
	'tr-merzouga-3d': { theme: '3-days', durationHours: 72 },
	'ac-camel': { theme: 'camels', durationHours: 2 },
};

interface Spec {
	id: string;
	title: string;
	href: string;
	category: TripCategory;
	theme: string;
	photos: [string, string][];
	duration: string;
	durationHours: number;
	group?: string;
	pickup?: boolean;
	priceFrom: number;
	rating: number;
	reviewCount: number;
	badge?: string;
}

const make = (s: Spec): Trip => ({
	id: s.id,
	title: s.title,
	href: s.href,
	category: s.category,
	images: s.photos.map(([id, alt]) => photo(id, alt)),
	badge: s.badge,
	meta: [
		{ icon: 'clock', label: s.duration },
		...(s.group ? [{ icon: 'group' as const, label: s.group }] : []),
		...(s.pickup === false ? [] : [{ icon: 'car' as const, label: 'Pickup' }]),
	],
	priceFrom: s.priceFrom,
	priceUnit: 'person',
	rating: s.rating,
	reviewCount: s.reviewCount,
	freeCancellation: true,
	theme: s.theme,
	durationHours: s.durationHours,
	sample: true,
});

const P = {
	agafay: ['1617374128851-c84e37dc9f37', 'The Agafay stone desert at sunset'],
	agafayTent: ['1641237855167-720e5a9a5d5e', 'A tent in the middle of a stony desert'],
	agafayBeds: ['1743890914366-2f74fda81698', 'Day beds looking out over a dry, stony landscape'],
	desertHills: ['1673283579119-d108cbd0ed7f', 'Desert landscape with mountains in the distance'],
	ourika: ['1727860067787-94410790e3e5', 'Fields below the Atlas mountains'],
	river: ['1671804079626-4aaafa95184e', 'Tables set up beside a mountain river'],
	house: ['1638278958562-be34bf8946c3', 'A house below a mountain range'],
	imlil: ['1560789627-eed2d32f7326', 'The High Atlas mountains'],
	village: ['1537963772601-39f5889ecd04', 'Village houses on a green hillside'],
	hikers: ['1714859665868-8a3b9c02b1c6', 'Hikers walking up a rocky mountain trail'],
	tea: ['1729684748599-2961c2bf01a5', 'Mint tea served on a tray with two glasses'],
	ouzoud: ['1564437405456-84347cdd6288', 'A waterfall falling into a green pool'],
	falls: ['1697575198525-3ec834a85754', 'A tall waterfall with a footbridge above it'],
	boat: ['1680990234995-84157c322b47', 'A boat on the pool at the foot of a waterfall'],
	monkeys: ['1683028094236-7e5655c6607b', 'Two macaques sitting in front of a waterfall'],
	ramparts: ['1743963790208-07ce117cdfc6', 'Old ramparts above the ocean'],
	seaWall: ['1624802746702-60ca95bdb605', 'Old stone ramparts beside the sea'],
	beachCamel: ['1613057157282-cc3cbe630b26', 'A man riding a camel along the beach'],
	street: ['1760726744987-aded7e6b084b', 'People walking down a narrow street in an old town'],
	road: ['1739464889767-b805389a5e3f', 'A road winding through the Atlas mountains'],
	dunes: ['1559586616-361e18714958', 'Camels in the Sahara dunes'],
	caravan: ['1697723831958-63bbdbe09962', 'A group riding camels across the dunes'],
	dunesPair: ['1526994387180-9557a434b046', 'Two men sitting on the sand dunes'],
	robe: ['1592172578991-51bac865e437', 'A man in a robe sitting on the sand'],
	camels: ['1535191059345-c16453b851b2', 'A group riding camels'],
	palmCamel: ['1701188333157-a7a792eb755b', 'A camel standing by a palm tree'],
	rider: ['1668735431773-7cd27fddbd17', 'A person riding a camel'],
	saddle: ['1756837657096-ff50bc9237c9', 'A saddled camel with a green rope'],
	minaret: ['1653323792487-6ecc6217040b', 'A minaret behind palm trees in Marrakech'],
} satisfies Record<string, [string, string]>;

const more: Trip[] = [
	// Day trips
	make({ id: 'dt-agafay', title: 'Agafay desert day trip with camel ride', href: '/en/day-trips/agafay-desert', category: 'day-trips', theme: 'desert', photos: [P.agafay, P.agafayTent, P.palmCamel], duration: '6 h', durationHours: 6, group: 'Small group', priceFrom: 39, rating: 4.8, reviewCount: 540 }),
	make({ id: 'dt-ait-ben-haddou', title: 'Aït Ben Haddou & Ouarzazate day trip', href: '/en/day-trips/ait-ben-haddou-ouarzazate', category: 'day-trips', theme: 'desert', photos: [P.road, P.desertHills, P.robe], duration: '12 h', durationHours: 12, group: 'Small group', priceFrom: 42, rating: 4.7, reviewCount: 930 }),
	make({ id: 'dt-three-valleys', title: 'Atlas mountains & three valleys', href: '/en/day-trips/atlas-three-valleys', category: 'day-trips', theme: 'mountains', photos: [P.house, P.village, P.tea], duration: '9 h', durationHours: 9, group: 'Small group', priceFrom: 34, rating: 4.8, reviewCount: 410 }),
	make({ id: 'dt-ouzoud-private', title: 'Private Ouzoud waterfalls trip', href: '/en/day-trips/ouzoud-waterfalls-private', category: 'day-trips', theme: 'waterfalls', photos: [P.falls, P.boat, P.monkeys], duration: '10 h', durationHours: 10, group: 'Private', priceFrom: 79, rating: 5.0, reviewCount: 120, badge: 'Private' }),
	make({ id: 'dt-takerkoust', title: 'Lalla Takerkoust lake & Atlas foothills', href: '/en/day-trips/lalla-takerkoust', category: 'day-trips', theme: 'waterfalls', photos: [P.river, P.ourika, P.tea], duration: '7 h', durationHours: 7, group: 'Small group', priceFrom: 36, rating: 4.6, reviewCount: 180 }),
	make({ id: 'dt-oualidia', title: 'Oualidia lagoon & oysters day trip', href: '/en/day-trips/oualidia', category: 'day-trips', theme: 'coast', photos: [P.seaWall, P.beachCamel, P.ramparts], duration: '12 h', durationHours: 12, group: 'Small group', priceFrom: 45, rating: 4.7, reviewCount: 95 }),
	// Activities
	make({ id: 'ac-balloon', title: 'Hot air balloon ride at sunrise', href: '/en/activities/hot-air-balloon', category: 'activities', theme: 'adventure', photos: [P.desertHills, P.agafay, P.tea], duration: '4 h', durationHours: 4, priceFrom: 159, rating: 4.9, reviewCount: 1310, badge: 'Sunrise' }),
	make({ id: 'ac-quad', title: 'Quad biking in the Palmeraie', href: '/en/activities/quad-biking', category: 'activities', theme: 'adventure', photos: [P.palmCamel, P.agafayBeds, P.tea], duration: '3 h', durationHours: 3, priceFrom: 39, rating: 4.7, reviewCount: 780 }),
	make({ id: 'ac-buggy', title: 'Buggy ride in the Agafay desert', href: '/en/activities/agafay-buggy', category: 'activities', theme: 'adventure', photos: [P.agafayBeds, P.agafay, P.agafayTent], duration: '4 h', durationHours: 4, priceFrom: 89, rating: 4.8, reviewCount: 260 }),
	make({ id: 'ac-agafay-camel', title: 'Sunset camel ride in Agafay', href: '/en/activities/agafay-camel-ride', category: 'activities', theme: 'camels', photos: [P.camels, P.agafay, P.saddle], duration: '4 h', durationHours: 4, priceFrom: 35, rating: 4.8, reviewCount: 450, badge: 'Sunset' }),
	make({ id: 'ac-cooking', title: 'Moroccan cooking class with market visit', href: '/en/activities/cooking-class', category: 'activities', theme: 'food', photos: [P.tea, P.street, P.minaret], duration: '4 h', durationHours: 4, pickup: false, priceFrom: 49, rating: 4.9, reviewCount: 340 }),
	make({ id: 'ac-hammam', title: 'Traditional hammam & massage', href: '/en/activities/hammam', category: 'activities', theme: 'culture', photos: [P.minaret, P.street, P.tea], duration: '2 h', durationHours: 2, pickup: false, priceFrom: 45, rating: 4.7, reviewCount: 220 }),
	make({ id: 'ac-medina', title: 'Guided walking tour of the medina', href: '/en/activities/medina-walking-tour', category: 'activities', theme: 'culture', photos: [P.street, P.minaret, P.tea], duration: '3 h', durationHours: 3, pickup: false, group: 'Small group', priceFrom: 25, rating: 4.8, reviewCount: 610 }),
	// Desert tours
	make({ id: 'tr-zagora-2d', title: '2-day Zagora desert tour', href: '/en/tours/2-day-zagora-desert-tour', category: 'tours', theme: '2-days', photos: [P.caravan, P.road, P.desertHills], duration: '2 days', durationHours: 48, group: 'Shared or private', priceFrom: 95, rating: 4.7, reviewCount: 520, badge: '2 days' }),
	make({ id: 'tr-agafay-camp', title: 'Overnight Agafay desert camp', href: '/en/tours/agafay-desert-camp', category: 'tours', theme: '2-days', photos: [P.agafayTent, P.agafayBeds, P.agafay], duration: '2 days', durationHours: 24, group: 'Shared or private', priceFrom: 120, rating: 4.8, reviewCount: 190, badge: '1 night' }),
	make({ id: 'tr-fes-3d', title: '3-day desert tour Marrakech to Fes', href: '/en/tours/3-day-desert-tour-marrakech-to-fes', category: 'tours', theme: '3-days', photos: [P.dunesPair, P.dunes, P.road], duration: '3 days', durationHours: 72, group: 'Shared or private', priceFrom: 175, rating: 4.8, reviewCount: 640, badge: '3 days' }),
	make({ id: 'tr-merzouga-3d-private', title: 'Private 3-day Merzouga tour', href: '/en/tours/3-day-merzouga-private', category: 'tours', theme: '3-days', photos: [P.robe, P.dunes, P.caravan], duration: '3 days', durationHours: 72, group: 'Private', priceFrom: 390, rating: 5.0, reviewCount: 85, badge: 'Private' }),
	make({ id: 'tr-sahara-4d', title: '4-day Sahara desert tour from Marrakech', href: '/en/tours/4-day-sahara-desert-tour', category: 'tours', theme: '4-days', photos: [P.dunes, P.dunesPair, P.road], duration: '4 days', durationHours: 96, group: 'Shared or private', priceFrom: 260, rating: 4.9, reviewCount: 310, badge: '4 days' }),
	make({ id: 'tr-chegaga-4d', title: '4-day Erg Chegaga desert tour', href: '/en/tours/4-day-erg-chegaga', category: 'tours', theme: '4-days', photos: [P.caravan, P.desertHills, P.robe], duration: '4 days', durationHours: 96, group: 'Small group', priceFrom: 290, rating: 4.8, reviewCount: 70, badge: '4 days' }),
	make({ id: 'tr-sahara-5d', title: '5-day Sahara & Dadès gorges tour', href: '/en/tours/5-day-sahara-dades', category: 'tours', theme: '4-days', photos: [P.road, P.dunes, P.village], duration: '5 days', durationHours: 120, group: 'Shared or private', priceFrom: 340, rating: 4.9, reviewCount: 140, badge: '5 days' }),
];

export const catalog: Trip[] = [...topTrips.map((t) => ({ ...t, ...topExtras[t.id] })), ...more];

/** Trips of one hub, in the "Recommended" order. */
export const tripsIn = (category: TripCategory) => catalog.filter((t) => t.category === category);
