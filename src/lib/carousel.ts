// The site's photo carousel, looping like an endless strip: trip cards, the trip page gallery on
// phones and its full-screen lightbox all use this one behaviour.
//
// The track is a scroll-snap strip (so touch swipe is native) holding one slide per photo. On
// start it becomes [clone of last, photo 1 … photo n, clone of first]. Moving past an end scrolls
// onto a clone (which looks exactly like the photo it copies), then, once the scroll has come to
// rest, jumps instantly to the real photo: no rewind, no visible jump. Swipes loop the same way.
// The scroll position is the only state: the dots are always read back from where the track
// actually is, mapped to the real photo.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export interface LoopCarouselOptions {
	track: HTMLElement;
	prev?: HTMLElement | null;
	next?: HTMLElement | null;
	dots?: HTMLElement[];
	/** Called with the real photo index (0 … n - 1) whenever the shown photo changes. */
	onChange?: (index: number) => void;
}

export interface LoopCarousel {
	/** One photo on (1) or back (-1), smoothly unless reduced motion. */
	go(dir: number): void;
	/** Show photo `index` (0 … n - 1) at once, e.g. when a lightbox opens on it. */
	show(index: number): void;
	/** Start fetching the photo at track position `pos` (1 = first real photo). */
	warm(pos: number): void;
	readonly count: number;
	/** The photo shown now (0 … n - 1). */
	readonly index: number;
}

export function loopCarousel({ track, prev, next, dots = [], onChange }: LoopCarouselOptions): LoopCarousel {
	const slides = [...track.children] as HTMLElement[];
	const images = slides.map((slide) => slide.querySelector('img'));
	const count = slides.length;

	// Clones: decorative copies, hidden from assistive tech, images lazy until needed.
	const clone = (slide: HTMLElement) => {
		const copy = slide.cloneNode(true) as HTMLElement;
		copy.setAttribute('aria-hidden', 'true');
		copy.dataset.clone = '';
		copy.removeAttribute('id');
		copy.querySelectorAll('img').forEach((img) => (img.loading = 'lazy'));
		copy.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
		return copy;
	};
	const headClone = clone(slides[count - 1]); // looks like the last photo
	const tailClone = clone(slides[0]); // looks like the first photo
	track.prepend(headClone);
	track.append(tailClone);
	const cloneImage = (pos: number) => (pos === 0 ? headClone : pos === count + 1 ? tailClone : null)?.querySelector('img');

	const strip = [...track.children] as HTMLElement[]; // clones included: positions 0 … count + 1
	const width = () => track.clientWidth || 1;
	// Each position's scroll target is that slide's real offset, never index × a rounded width.
	const slideLeft = (pos: number) => strip[pos].offsetLeft;
	// Track position (0 … count + 1) and the real photo it shows (0 … count - 1).
	const position = () => Math.round(track.scrollLeft / width());
	const real = (pos: number) => (((pos - 1) % count) + count) % count;
	const jump = (pos: number) => track.scrollTo({ left: slideLeft(pos), behavior: 'instant' });

	// Photos after the first are lazy; fetch the next one early so it is ready when it scrolls in.
	// A clone uses the same URL as the photo it copies, so it comes from the cache.
	const warm = (pos: number) => {
		const image = cloneImage(pos) ?? images[real(pos)];
		if (image) image.loading = 'eager';
	};

	let shown = -1;
	const update = () => {
		const index = real(position());
		if (index === shown) return;
		shown = index;
		dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
		const upcoming = images[(index + 1) % count];
		if (upcoming) upcoming.loading = 'eager';
		onChange?.(index);
	};

	// Heading onto a clone: shift the track by a whole strip, which looks identical (each clone
	// shows the same photo as the slide a strip away), so the next scroll carries on forward.
	// Returns false when the track is still too far back for the shift to fit; the step then
	// waits until the track reaches the clone.
	const unwrap = (towards: number) => {
		const span = slideLeft(count) - slideLeft(0);
		const left = track.scrollLeft + (towards > count ? -span : span);
		if (left < -0.5 || left > slideLeft(count + 1) + 0.5) return false;
		track.scrollTo({ left, behavior: 'instant' });
		return true;
	};

	// Very fast clicks can ask for a step past a clone before the track gets there.
	let waiting = 0;

	// Where a chevron scroll is heading (track position), so a quick second click steps on from
	// there instead of from the half-way position. Cleared once the scroll comes to rest.
	let heading: number | null = null;

	const settled = () => {
		// Shifting the strip interrupts a smooth scroll, and the browser reports that as the
		// scroll ending. Only settle once the track has actually reached where it is heading.
		if (heading !== null && Math.abs(track.scrollLeft - slideLeft(heading)) > 1) return;
		heading = null;
		const pos = position();
		if (pos === 0 || pos === count + 1) jump(real(pos) + 1);
		update();
		if (waiting) {
			const steps = waiting;
			waiting = 0;
			for (let k = 0; k < Math.abs(steps); k++) go(Math.sign(steps));
		}
	};

	const go = (dir: number) => {
		let from = heading ?? position();
		if (from <= 0 || from >= count + 1) {
			// Already heading onto a clone (fast clicks): continue from the matching real slide.
			if (!unwrap(from)) {
				waiting += dir;
				return;
			}
			from = real(from) + 1;
		}
		const target = from + dir; // 0 or count + 1 lands on a clone
		heading = target;
		warm(target);
		const left = slideLeft(target);
		if (reduceMotion.matches) {
			jump(target);
			settled();
			return;
		}
		track.scrollTo({ left, behavior: 'smooth' });
		// Safety net: if the smooth scroll has not started shortly after (a background or throttled
		// tab can stall it), jump straight there so the photo never stays behind.
		const startedAt = track.scrollLeft;
		window.setTimeout(() => {
			if (heading === target && track.scrollLeft === startedAt && startedAt !== left) {
				jump(target);
				settled();
			}
		}, 250);
	};

	for (const [button, dir] of [
		[prev, -1],
		[next, 1],
	] as const) {
		button?.addEventListener('click', (event) => {
			// Cards are links: a chevron click must never open the trip.
			event.preventDefault();
			event.stopPropagation();
			go(dir);
		});
	}

	let queued = false;
	let rest = 0;
	track.addEventListener(
		'scroll',
		() => {
			if (!queued) {
				queued = true;
				requestAnimationFrame(() => {
					queued = false;
					update();
				});
			}
			// Fallback for browsers without scrollend.
			clearTimeout(rest);
			rest = window.setTimeout(settled, 150);
		},
		{ passive: true },
	);
	track.addEventListener('scrollend', () => {
		clearTimeout(rest);
		settled();
	});

	// A finger or mouse on the strip takes over from any chevron scroll still under way.
	const takeOver = () => {
		heading = null;
		waiting = 0;
	};
	track.addEventListener('pointerdown', takeOver, { passive: true });
	track.addEventListener('touchstart', takeOver, { passive: true });

	// Start on the real first photo, and stay on the shown photo whenever the track is resized
	// (including its first real layout if it was skipped while off screen or hidden).
	jump(1);
	new ResizeObserver(() => {
		if (heading === null) jump((shown < 0 ? 0 : shown) + 1);
	}).observe(track);

	update();

	return {
		go,
		show(index: number) {
			heading = null;
			waiting = 0;
			const pos = (((index % count) + count) % count) + 1;
			warm(pos);
			jump(pos);
			update();
		},
		warm,
		count,
		get index() {
			return shown;
		},
	};
}
