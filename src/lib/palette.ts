// Signal palette helpers. Each area of the site owns one tone:
// Work = coral, Services = ultramarine, Process = sunflower, FAQ / About = lime.
// Class strings are written out in full so Tailwind can see them.

export type Tone = 'coral' | 'ultramarine' | 'sunflower' | 'lime';

export const TONE_ORDER: Tone[] = ['coral', 'ultramarine', 'sunflower', 'lime'];

interface ToneClasses {
    /** Small dot or bar */
    dot: string;
    /** Solid fill with readable text on top */
    fill: string;
    /** Muted text on top of `fill` */
    fillMuted: string;
    /** Hairlines on top of `fill` */
    fillLine: string;
    /** Light tint for backgrounds */
    soft: string;
    /** Hover border on a neutral card */
    hoverBorder: string;
    /** Coloured shadow on hover */
    hoverGlow: string;
    /** Sets the colour of the `.marker` highlight */
    marker: string;
}

export const TONES: Record<Tone, ToneClasses> = {
    coral: {
        dot: 'bg-coral',
        fill: 'bg-coral text-primary',
        fillMuted: 'text-primary/75',
        fillLine: 'border-primary/20',
        soft: 'bg-coral/12',
        hoverBorder: 'hover:border-coral',
        hoverGlow: 'hover:shadow-[0_18px_36px_-18px_var(--coral)]',
        marker: '[--marker:var(--coral)]',
    },
    ultramarine: {
        dot: 'bg-ultramarine',
        fill: 'bg-ultramarine text-white',
        fillMuted: 'text-white/80',
        fillLine: 'border-white/25',
        soft: 'bg-ultramarine/8',
        hoverBorder: 'hover:border-ultramarine',
        hoverGlow: 'hover:shadow-[0_18px_36px_-18px_var(--ultramarine)]',
        marker: '[--marker:var(--ultramarine-soft)]',
    },
    sunflower: {
        dot: 'bg-sunflower',
        fill: 'bg-sunflower text-primary',
        fillMuted: 'text-primary/75',
        fillLine: 'border-primary/20',
        soft: 'bg-sunflower/18',
        hoverBorder: 'hover:border-sunflower',
        hoverGlow: 'hover:shadow-[0_18px_36px_-18px_var(--sunflower)]',
        marker: '[--marker:var(--sunflower)]',
    },
    lime: {
        dot: 'bg-lime-deep',
        fill: 'bg-lime text-primary',
        fillMuted: 'text-primary/75',
        fillLine: 'border-primary/20',
        soft: 'bg-lime/25',
        hoverBorder: 'hover:border-lime-deep',
        hoverGlow: 'hover:shadow-[0_18px_36px_-18px_var(--lime-deep)]',
        marker: '[--marker:var(--lime)]',
    },
};

/** Tone for the i-th item in a list, cycling through the palette. */
export function toneAt(i: number, offset = 0): ToneClasses {
    return TONES[TONE_ORDER[(i + offset) % TONE_ORDER.length]];
}
