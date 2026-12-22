// FAQ page (/en/faq). Questions and facts come from the owner's existing sites (marrakechtaxi.com
// and marrakechgo.com FAQ pages), merged and rewritten in DayTrip's voice. Where the two sites
// differed, marrakechtaxi.com wins. Do not add policies here that the owner has not confirmed.

export interface FaqQuestion {
	/** Anchor id: /en/faq#<id> opens this question. Keep it stable once live. */
	id: string;
	question: string;
	answer: string;
}

export interface FaqTopic {
	/** Tab key and H2 id prefix. */
	slug: string;
	label: string;
	questions: FaqQuestion[];
}

/** Taken from the owner's sites. */
export const supportPhone = { display: '+212 6 00 31 66 81', tel: '+212600316681' };

export const faqPage = {
	label: 'FAQ',
	title: 'Frequently asked questions',
	intro: 'Quick answers about booking, paying, cancelling and riding with DayTrip. Search below or pick a topic.',
	seo: {
		title: 'FAQ: booking, payment, cancellation and transfers | DayTrip',
		description:
			'Answers to common DayTrip questions: how to book and pay, free cancellation up to 24 hours before pickup, flight delays, private transfers, drivers and vehicles.',
	},
	search: {
		label: 'Search the FAQ',
		placeholder: 'Search questions',
		empty: 'No questions match your search. Try another word or ask us directly.',
	},
	tabsLabel: 'FAQ topics',
	allLabel: 'All',
	help: {
		title: 'Still have questions?',
		text: 'Our team answers around the clock. Call us or send us a message.',
		contact: { label: 'Contact us', href: '/en/contact' },
		call: { label: 'Call us', href: `tel:${supportPhone.tel}` },
	},
};

export const faqTopics: FaqTopic[] = [
	{
		slug: 'booking-payment',
		label: 'Booking & payment',
		questions: [
			{
				id: 'how-do-i-book',
				question: 'How do I book a ride with DayTrip?',
				answer:
					'Book on our website: choose where we pick you up and where you are going, then the date and time, and pay. As soon as the payment goes through, we email you a booking confirmation.',
			},
			{
				id: 'how-can-i-pay',
				question: 'How can I pay?',
				answer:
					'Pay online when you book, by credit card, PayPal or one of the other secure payment methods shown at checkout.',
			},
			{
				id: 'can-i-pay-in-cash',
				question: 'Can I pay in cash?',
				answer:
					'Every booking is confirmed with an online prepayment. We can arrange a cash payment once a deposit has been made, or just get in touch and we will help you directly.',
			},
			{
				id: 'are-taxes-and-fees-included',
				question: 'Are taxes and fees included in the price?',
				answer: 'Yes. The price you see on our website already includes taxes and service fees.',
			},
			{
				id: 'booking-confirmation',
				question: 'Will I get a booking confirmation?',
				answer: 'Yes. Once your booking is complete, we send you a confirmation email with all the details of your trip.',
			},
		],
	},
	{
		slug: 'cancellation',
		label: 'Cancellation & refunds',
		questions: [
			{
				id: 'can-i-cancel',
				question: 'Can I cancel my booking?',
				answer:
					'The exact rules depend on the service you booked. In general, you can cancel for free up to 24 hours before your pickup time. Cancellations made less than 24 hours before pickup are not refunded, and neither are no-shows.',
			},
			{
				id: 'is-the-deposit-refundable',
				question: 'Is my deposit refundable?',
				answer: 'No. A deposit is only refunded if DayTrip or one of our partners cancels the service.',
			},
		],
	},
	{
		slug: 'pickup-transfers',
		label: 'Pickup & transfers',
		questions: [
			{
				id: 'are-transfers-private',
				question: 'Are your transfers private?',
				answer: 'Yes. Every transfer is private: the car is for you and your group only, so the ride is comfortable and just yours.',
			},
			{
				id: 'flight-delayed',
				question: 'What happens if my flight is delayed?',
				answer: 'Nothing to worry about. We follow your flight and move your pickup time to match, at no extra cost.',
			},
			{
				id: 'multiple-stops',
				question: 'Can I add several stops to one ride?',
				answer: 'Yes. You can build your trip with several stops along the way. Contact us and we will send you a personal quote.',
			},
		],
	},
	{
		slug: 'drivers-vehicles',
		label: 'Drivers & vehicles',
		questions: [
			{
				id: 'are-drivers-professional',
				question: 'Are your drivers professional?',
				answer: 'Yes. Our drivers are licensed and experienced, and trained to give you a high standard of service.',
			},
			{
				id: 'vehicle-types',
				question: 'What kinds of vehicles do you have?',
				answer: 'We have standard sedans, luxury cars, minivans and minibuses, so there is a vehicle for every group size and need.',
			},
		],
	},
	{
		slug: 'general',
		label: 'General',
		questions: [
			{
				id: 'what-is-daytrip',
				question: 'What is DayTrip?',
				answer: 'DayTrip is a professional transport service offering airport transfers, city tours and rides between cities all over Morocco.',
			},
			{
				id: 'contact-support',
				question: 'How can I reach customer support?',
				answer: `Call us on ${supportPhone.display}, send us an email, or write to us through our contact page.`,
			},
			{
				id: 'open-24-7',
				question: 'Are you open 24/7?',
				answer: 'Yes. Both our customer service and our rides run 24 hours a day, 7 days a week.',
			},
		],
	},
];

export const faqQuestions = faqTopics.flatMap((t) => t.questions);
