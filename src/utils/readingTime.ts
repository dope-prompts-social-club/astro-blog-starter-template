/** Average adult silent reading speed, in words per minute. */
const WORDS_PER_MINUTE = 200;

/** Estimates reading time in whole minutes (minimum 1) from raw body text. */
export function getReadingTime(body: string): number {
	const words = body.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
