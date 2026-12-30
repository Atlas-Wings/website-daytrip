// @ts-check
import { defineConfig, envField } from 'astro/config';
import fs from 'node:fs';
import { loadEnv } from 'vite';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';

// The back office's public catalog (src/lib/catalog.ts). Set on Vercel (and in a local .env, never committed):
// AW_API = the API's public address, AW_BRAND = this site's brand public id (brand_…).
const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const apiHost = (() => {
	try {
		return env.AW_API ? new URL(env.AW_API) : null;
	} catch {
		return null;
	}
})();

// The About photos that exist in public/images/about/, listed at build time: the About page renders on demand on
// Vercel, where public/ is not inside the function, so the page can't look on disk (components/about/imageReady.ts).
const aboutImages = (() => {
	try {
		return fs.readdirSync('public/images/about').filter((f) => /\.(webp|avif|jpe?g|png)$/i.test(f)).map((f) => `/images/about/${f}`);
	} catch {
		return [];
	}
})();

// https://astro.build/config
export default defineConfig({
	site: 'https://daytrip.ma',
	trailingSlash: 'never',
	// Static by default. The pages with catalog data (home, hubs, trip pages, transfers, guides) opt out with
	// `prerender = false`: Vercel renders them on demand and caches each one for 5 minutes (ISR), so a product
	// published in the back office shows up without a rebuild. The images go through Vercel's optimizer.
	output: 'static',
	// /en/booking (Manage booking) is never cached: it shows one client's booking, read in the browser.
	adapter: vercel({ isr: { expiration: 300, exclude: ['/en/booking'] }, imageService: true }),
	env: {
		schema: {
			AW_API: envField.string({ context: 'server', access: 'public', optional: true }),
			AW_BRAND: envField.string({ context: 'server', access: 'public', optional: true }),
		},
	},
	// React only for client islands (the Dome Gallery on the home page); pages stay static HTML.
	integrations: [react()],
	vite: { define: { __ABOUT_IMAGES__: JSON.stringify(aboutImages) } },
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
		// The old "Manage booking" address.
		'/en/account': { status: 301, destination: '/en/booking' },
	},
	build: {
		// One small stylesheet: inline it so it does not block the first render.
		inlineStylesheets: 'always',
	},
	image: {
		// Sample photos only. Replace with own photos before launch.
		remotePatterns: [
			{ protocol: 'https', hostname: 'images.unsplash.com' },
			// The catalog's photos (/api/public/catalog/images/{id}) come from the API host: the live one, and AW_API's.
			// The live API writes its photo links with the back office's address, so both hosts are allowed.
			{ protocol: 'https', hostname: 'api.atlaswings.ma' },
			{ protocol: 'https', hostname: 'hub.atlaswings.ma', pathname: '/api/public/**' },
			...(apiHost && apiHost.hostname !== 'api.atlaswings.ma' ? [{ protocol: /** @type {'http' | 'https'} */ (apiHost.protocol.replace(':', '')), hostname: apiHost.hostname, ...(apiHost.port ? { port: apiHost.port } : {}) }] : []),
		],
	},
});
