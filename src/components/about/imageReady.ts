import fs from 'node:fs';
import path from 'node:path';

/**
 * True when a public/ file exists. The About photos are wired to public/images/about/ before the
 * owner's files arrive; until then the page shows a labelled placeholder in each slot.
 * Runs at build/render time only (static site).
 */
export function imageReady(publicPath: string): boolean {
	return fs.existsSync(path.join(process.cwd(), 'public', publicPath));
}
