/** Every price on the site is in euros. There is one currency and no switcher. */
export const CURRENCY = 'EUR';

/** Formats an amount in euros: whole amounts show no cents ("€35"), others show two decimals ("€35.50"). */
export function formatPrice(amount: number, locale = 'en'): string {
	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency: CURRENCY,
		minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
		maximumFractionDigits: 2,
	}).format(amount);
}

/** Short count for small labels: 950 → "950", 1,234 → "1.2k", 12,730 → "12.7k", 2,400,000 → "2.4m". */
export function formatCount(value: number, locale = 'en'): string {
	return new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value).toLowerCase();
}

/** Full count for screen readers: 2400 → "2,400". */
export function formatNumber(value: number, locale = 'en'): string {
	return new Intl.NumberFormat(locale).format(value);
}
