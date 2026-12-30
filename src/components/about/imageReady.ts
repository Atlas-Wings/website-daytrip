/** The About photos found in public/images/about/ at build time (astro.config.mjs). */
declare const __ABOUT_IMAGES__: string[];
const ready = new Set<string>(typeof __ABOUT_IMAGES__ === 'undefined' ? [] : __ABOUT_IMAGES__);

/**
 * True when the photo was in public/ at build time. The About photos are wired to public/images/about/ before the
 * owner's files arrive; until then each slot shows an empty frame of the same shape. Not a disk check: the page
 * renders on demand on Vercel, where public/ is not inside the function. A new photo shows after the next build.
 */
export function imageReady(publicPath: string): boolean {
	return ready.has(publicPath);
}

/** The file a placeholder waits for: shown only in development, never to visitors. */
export const placeholderLabel = (publicPath: string): string | null => (import.meta.env.DEV ? (publicPath.split('/').pop() ?? null) : null);
