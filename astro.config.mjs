// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
	site: 'https://daytrip.ma',
	trailingSlash: 'never',
	// Static by default; pages can opt in to on-demand rendering later.
	output: 'static',
	adapter: vercel(),
	// React only for client islands (the Dome Gallery on the home page); pages stay static HTML.
	integrations: [react()],
	// TODO(launch): vercel.json sends 'X-Robots-Tag: noindex' on every route (JSON has no comments,
	// so the note lives here). Remove that header before launch.
	i18n: {
		locales: ['en', 'fr'],
		defaultLocale: 'en',
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
	// Simple redirect for now. Later: pick /en or /fr from Accept-Language (site-architecture.md §4).
	redirects: {
		'/': { status: 302, destination: '/en' },
	},
	build: {
		// One small stylesheet: inline it so it does not block the first render.
		inlineStylesheets: 'always',
	},
	image: {
		// Sample photos only. Replace with own photos before launch.
		remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
	},
});
