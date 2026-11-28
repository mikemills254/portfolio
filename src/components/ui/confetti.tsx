import type { CSSProperties } from 'react';

const COLORS = ['var(--coral)', 'var(--ultramarine)', 'var(--sunflower)', 'var(--lime-deep)', 'var(--primary)'];
const PIECES = 70;

// Deterministic spread (no Math.random during render).
const pieces = Array.from({ length: PIECES }, (_, i) => {
    const left = (i * 37) % 100;
    const drift = ((i * 53) % 41) - 20; // -20vw..20vw
    const spin = 360 + ((i * 97) % 540);
    const delay = ((i * 29) % 40) / 100; // 0..0.4s
    const duration = 1.6 + ((i * 17) % 12) / 10; // 1.6..2.7s
    const w = 6 + (i % 3) * 3;
    const h = i % 4 === 0 ? w : w * 0.45;
    return { left, drift, spin, delay, duration, w, h, color: COLORS[i % COLORS.length], round: i % 5 === 0 };
});

/** One-shot confetti burst from the top of the screen. Mount it to play; hidden for reduced motion. */
export function Confetti() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[100] overflow-hidden motion-reduce:hidden"
        >
            {pieces.map((p, i) => (
                <span
                    key={i}
                    className="absolute -top-4 block"
                    style={
                        {
                            left: `${p.left}%`,
                            width: p.w,
                            height: p.h,
                            background: p.color,
                            borderRadius: p.round ? '9999px' : '2px',
                            '--drift': `${p.drift}vw`,
                            '--spin': `${p.spin}deg`,
                            animation: `confetti-fall ${p.duration}s cubic-bezier(.2,.6,.4,1) ${p.delay}s both`,
                        } as CSSProperties
                    }
                />
            ))}
        </div>
    );
}
