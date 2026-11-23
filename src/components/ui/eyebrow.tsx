import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { TONES, type Tone } from '../../lib/palette';

interface EyebrowProps {
    children: ReactNode;
    tone?: Tone;
    /** Center the label (bars on both sides) */
    center?: boolean;
    /** Use on dark sections */
    onDark?: boolean;
    /** Render as a heading when the label is the section's heading */
    as?: 'div' | 'h2' | 'p';
    className?: string;
}

/** Section label: a short colour bar plus a mono caption. */
export function Eyebrow({ children, tone = 'coral', center, onDark, as: Tag = 'div', className }: EyebrowProps) {
    const bar = <span className={cn('h-1.5 w-8 rounded-full', TONES[tone].dot)} aria-hidden="true" />;
    return (
        <Tag className={cn('flex items-center gap-3 font-normal', center && 'justify-center', className)}>
            {bar}
            <span
                className={cn(
                    'font-mono text-xs uppercase tracking-[0.2em]',
                    onDark ? 'text-dark-muted' : 'text-muted-foreground',
                )}
            >
                {children}
            </span>
            {center && bar}
        </Tag>
    );
}

/** Thin four-colour band used at the top of footers. */
export function SignalStripe({ className }: { className?: string }) {
    return (
        <div className={cn('grid h-1.5 grid-cols-4', className)} aria-hidden="true">
            <span className="bg-coral" />
            <span className="bg-ultramarine" />
            <span className="bg-sunflower" />
            <span className="bg-lime" />
        </div>
    );
}
