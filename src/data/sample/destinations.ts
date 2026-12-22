import type { Destination, Photo } from '../types';
import { unsplash } from '../../lib/unsplash';

// SAMPLE: durations, prices and photos are placeholders until the owner confirms the product list.
// The tabs of "Where we go from Marrakech", in this order. Photos are portrait crops (4:5): the
// first is the front of the stack, the next two sit behind it.
const photo = (id: string, alt: string): Photo => ({ ...unsplash(id, 800, 1000), alt });

export const whereWeGo = {
	title: 'Where we go from Marrakech',
	text: 'From a few hours in the Agafay to three nights in the Sahara.',
	from: 'From',
	per: 'per person',
};

export const destinations: Destination[] = [
	{
		name: 'Agafay',
		title: 'Agafay desert dinner & sunset',
		line: 'A stone desert 45 minutes from the city: sunset over the hills, then dinner in a camp.',
		duration: '5 hours',
		priceFrom: 45,
		href: '/en/activities/agafay-dinner',
		photos: [
			photo('1617374128851-c84e37dc9f37', 'The Agafay stone desert at sunset'),
			photo('1641237855167-720e5a9a5d5e', 'A tent in the middle of a stony desert'),
			photo('1743890914366-2f74fda81698', 'Day beds looking out over a dry, stony landscape'),
		],
		sample: true,
	},
	{
		name: 'Ourika',
		title: 'Ourika Valley & Berber villages',
		line: 'A green valley an hour away, with Berber villages, small waterfalls and lunch by the river.',
		duration: '8 hours',
		priceFrom: 29,
		href: '/en/day-trips/ourika-valley',
		photos: [
			photo('1727860067787-94410790e3e5', 'Fields below the Atlas mountains in the Ourika valley'),
			photo('1671804079626-4aaafa95184e', 'Tables set up beside a mountain river'),
			photo('1638278958562-be34bf8946c3', 'A house below a mountain range'),
		],
		sample: true,
	},
	{
		name: 'Imlil',
		title: 'Imlil & Atlas Mountains',
		line: 'Walk between mountain villages at the foot of Toubkal, with mint tea in a Berber home.',
		duration: '9 hours',
		priceFrom: 55,
		href: '/en/day-trips/imlil-atlas-mountains',
		photos: [
			photo('1560789627-eed2d32f7326', 'The High Atlas mountains near Imlil'),
			photo('1537963772601-39f5889ecd04', 'Village houses on a green hillside'),
			photo('1714859665868-8a3b9c02b1c6', 'Hikers walking up a rocky mountain trail'),
		],
		sample: true,
	},
	{
		name: 'Ouzoud',
		title: 'Ouzoud Waterfalls day trip',
		line: 'The highest waterfall in North Africa, a guided walk down to the pool and lunch by the water.',
		duration: '10 hours',
		priceFrom: 35,
		href: '/en/day-trips/ouzoud-waterfalls',
		photos: [
			photo('1564437405456-84347cdd6288', 'The Ouzoud waterfalls falling into a green pool'),
			photo('1697575198525-3ec834a85754', 'A tall waterfall with a footbridge above it'),
			photo('1683028094236-7e5655c6607b', 'Two macaques sitting in front of a waterfall'),
		],
		sample: true,
	},
	{
		name: 'Essaouira',
		title: 'Essaouira day trip',
		line: 'The blue and white port on the Atlantic: ramparts, the fish market and a walk on the beach.',
		duration: '11 hours',
		priceFrom: 32,
		href: '/en/day-trips/essaouira',
		photos: [
			photo('1743963790208-07ce117cdfc6', 'The Essaouira ramparts above the ocean'),
			photo('1624802746702-60ca95bdb605', 'Old stone ramparts beside the sea'),
			photo('1613057157282-cc3cbe630b26', 'A man riding a camel along the beach'),
		],
		sample: true,
	},
	{
		name: 'Zagora',
		title: '2-day desert tour to Zagora',
		line: 'Over the Atlas to the Draa valley, a camel ride at sunset and a night in a desert camp.',
		duration: '2 days',
		priceFrom: 95,
		href: '/en/tours/2-day-zagora-desert-tour',
		photos: [
			photo('1697723831958-63bbdbe09962', 'A group riding camels across the dunes'),
			photo('1673283579119-d108cbd0ed7f', 'Desert landscape with mountains in the distance'),
			photo('1739464889767-b805389a5e3f', 'The road winding through the Atlas mountains'),
		],
		sample: true,
	},
	{
		name: 'Merzouga',
		title: '3-day Sahara tour to Merzouga',
		line: 'Kasbahs, the Dadès gorges and a night among the high dunes of Erg Chebbi.',
		duration: '3 days',
		priceFrom: 160,
		href: '/en/tours/3-day-merzouga-desert-tour',
		photos: [
			photo('1559586616-361e18714958', 'Camels in the Sahara dunes of Merzouga'),
			photo('1526994387180-9557a434b046', 'Two men sitting on the sand dunes'),
			photo('1592172578991-51bac865e437', 'A man in a robe sitting on the sand'),
		],
		sample: true,
	},
	{
		name: 'Marrakech to Fes',
		title: '3-day desert tour from Marrakech to Fes',
		line: 'Cross the Sahara and finish in Fes: the dunes of Merzouga, then the cedar forests of the Middle Atlas.',
		duration: '3 days',
		priceFrom: 180,
		href: '/en/tours/3-day-desert-tour-marrakech-to-fes',
		photos: [
			photo('1526994387180-9557a434b046', 'Two men sitting on sand dunes in the Sahara'),
			photo('1559586616-361e18714958', 'Camels in the Sahara dunes'),
			photo('1673283579119-d108cbd0ed7f', 'Desert landscape with mountains in the distance'),
		],
		sample: true,
	},
];
