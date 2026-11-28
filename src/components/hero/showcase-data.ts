import type { Tone } from '../../lib/palette';

// The hero cycles through our own products. `word` feeds the rotating headline.
export const SHOWCASE: { key: string; word: string; tab: string; file: string; status: string; tone: Tone }[] = [
    { key: 'stadio', word: 'AI systems', tab: 'stadio', file: 'stadio · ask your documents', status: 'Cited answers', tone: 'ultramarine' },
    { key: 'tunu-app', word: 'Mobile apps', tab: 'Tunu app', file: 'tunu · customer PWA', status: 'PWA', tone: 'sunflower' },
    { key: 'tunu-dashboard', word: 'Web platforms', tab: 'Tunu dashboard', file: 'tunu · merchant dashboard', status: 'Win-back', tone: 'coral' },
];

/** How long each example shows before the next one. */
export const SHOWCASE_MS = 8000;
