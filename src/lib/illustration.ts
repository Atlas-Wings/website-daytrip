// Hand-drawn illustrations in src/assets/illustrations/. Width and height come from the file's
// viewBox, so <img> attributes and the slot's aspect ratio always match the drawing. Until a file
// lands, `src` is undefined and the slot keeps the fallback ratio, so nothing shifts when it does.
const urls = import.meta.glob<string>('/src/assets/illustrations/*.svg', { eager: true, query: '?url', import: 'default' });
const raws = import.meta.glob<string>('/src/assets/illustrations/*.svg', { eager: true, query: '?raw', import: 'default' });

export interface Illustration {
	src: string | undefined;
	width: number;
	height: number;
	/** CSS aspect-ratio value, e.g. "586 / 697". */
	ratio: string;
}

/** `name` without ".svg"; `width` is the rendered width used for the img attributes. */
export function illustration(name: string, width: number, fallback: [number, number] = [4, 3]): Illustration {
	const key = `/src/assets/illustrations/${name}.svg`;
	const viewBox = raws[key]?.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/);
	const [w, h] = viewBox ? [Number(viewBox[1]), Number(viewBox[2])] : fallback;
	return { src: urls[key], width, height: Math.round((width * h) / w), ratio: `${w} / ${h}` };
}
