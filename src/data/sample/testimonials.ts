import type { Testimonial } from '../types';

// SAMPLE: invented reviews. This section must render only with real, verified first-party reviews.
export const testimonials: Testimonial[] = [
	{
		initials: 'SC',
		name: 'Sarah C.',
		country: 'United Kingdom',
		trip: 'Ouzoud Waterfalls',
		rating: 5,
		quote: 'Our guide picked us up at the riad right on time and knew everyone in the villages. The waterfalls were the highlight of our week.',
		sample: true,
	},
	{
		initials: 'AK',
		name: 'Anna K.',
		country: 'Germany',
		trip: 'Agafay desert dinner',
		rating: 5,
		quote: 'The sunset over the stone desert was unreal, and dinner at the camp was the best meal of our trip.',
		sample: true,
	},
	{
		initials: 'MR',
		name: 'Marc R.',
		country: 'France',
		trip: '3-day Sahara tour',
		rating: 5,
		quote: 'Three days, one driver who became a friend, and a night under more stars than we have ever seen.',
		sample: true,
	},
	{
		initials: 'LM',
		name: 'Laura M.',
		country: 'Spain',
		trip: 'Essaouira day trip',
		rating: 5,
		quote: 'Easy booking, a clear price and a relaxed day by the ocean. Exactly what we wanted after the medina.',
		sample: true,
	},
	{
		initials: 'JT',
		name: 'James T.',
		country: 'United States',
		trip: 'Airport transfer',
		rating: 5,
		quote: 'Our flight was late and the driver was still there with a sign and a smile. Stress-free start to the holiday.',
		sample: true,
	},
];
