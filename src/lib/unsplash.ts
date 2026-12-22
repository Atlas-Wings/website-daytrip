/**
 * Sample photos from Unsplash, cropped to a known size so <Image> gets real width/height.
 * Replace with our own photos before launch.
 */
export interface RemotePhoto {
	src: string;
	width: number;
	height: number;
}

export function unsplash(id: string, width: number, height: number): RemotePhoto {
	return {
		src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`,
		width,
		height,
	};
}
