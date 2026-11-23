import { useEffect, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Check, CheckCheck, FileText, Loader2, QrCode, Search, ShieldCheck, Terminal } from 'lucide-react';
import { TONES } from '../../lib/palette';
import { SHOWCASE, SHOWCASE_MS } from './showcase-data';

const rise: Variants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

/** Steps 0..n on a timeline (ms from mount). Pass a module-level array so it stays stable. */
function useTimeline(times: readonly number[]) {
    const [step, setStep] = useState(0);
    useEffect(() => {
        const timers = times.map((t, i) => window.setTimeout(() => setStep(i + 1), t));
        return () => timers.forEach(window.clearTimeout);
    }, [times]);
    return step;
}

const TUNU_APP_TIMELINE = [1500, 3400] as const;
const TUNU_DASHBOARD_TIMELINE = [2200, 3400] as const;

// ---------------------------------------------------------------------------
// stadio: ask a question, get a streamed answer with numbered citations.
// Example content is stadio's own demo set.
// ---------------------------------------------------------------------------
const STADIO_ANSWER =
    'At least six months’ written notice [1], served at the landlord’s registered address [2]. It can’t expire before the first break date of 1 March 2027 [1].';
const STADIO_TOKENS = STADIO_ANSWER.split(' ');
const STADIO_SOURCES = ['Lease Agreement — Harbour Lane.pdf', 'Deed of Variation 2024.pdf'];

function Cite({ n }: { n: string }) {
    return (
        <span className="mx-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded bg-ultramarine/15 px-1 align-[1px] font-mono text-[10px] font-semibold text-ultramarine">
            {n}
        </span>
    );
}

function StadioPanel() {
    const [words, setWords] = useState(0);
    useEffect(() => {
        let count = 0;
        let interval = 0;
        const start = window.setTimeout(() => {
            interval = window.setInterval(() => {
                count += 1;
                setWords(count);
                if (count >= STADIO_TOKENS.length) window.clearInterval(interval);
            }, 65);
        }, 1300);
        return () => {
            window.clearTimeout(start);
            window.clearInterval(interval);
        };
    }, []);
    const done = words >= STADIO_TOKENS.length;

    return (
        <div className="flex h-full flex-col gap-3 p-4 sm:p-5">
            <motion.p
                variants={rise}
                initial="hidden"
                animate="show"
                className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-ultramarine px-3.5 py-2.5 text-sm leading-snug text-white"
            >
                What notice does the tenant have to give before terminating?
            </motion.p>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground"
            >
                {words === 0 ? <Loader2 className="h-3.5 w-3.5 animate-spin text-ultramarine" /> : <Search className="h-3.5 w-3.5 text-ultramarine" />}
                {words === 0 ? 'Searching the project’s documents…' : 'Found 2 relevant passages'}
            </motion.div>

            <div className="min-h-[6.5rem] rounded-2xl rounded-bl-md border border-border bg-background p-3.5 text-sm leading-relaxed text-foreground">
                {STADIO_TOKENS.slice(0, words).map((token, i) => {
                    const m = token.match(/^\[(\d)\](.*)$/);
                    return (
                        <span key={i}>
                            {m ? (
                                <>
                                    <Cite n={m[1]} />
                                    {m[2]}
                                </>
                            ) : (
                                token
                            )}{' '}
                        </span>
                    );
                })}
                {!done && words > 0 && <span className="inline-block h-3.5 w-1.5 animate-pulse rounded-sm bg-ultramarine align-middle" />}
            </div>

            <AnimatePresence>
                {done && (
                    <motion.ul
                        initial="hidden"
                        animate="show"
                        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
                        className="grid gap-2"
                    >
                        {STADIO_SOURCES.map((title, i) => (
                            <motion.li
                                key={title}
                                variants={rise}
                                className="flex items-center gap-2.5 rounded-xl border border-border bg-secondary/30 px-3 py-2 text-xs"
                            >
                                <Cite n={String(i + 1)} />
                                <FileText className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                                <span className="min-w-0 flex-1 truncate font-medium">{title}</span>
                                <span className="shrink-0 font-mono text-[10px] text-ultramarine">Open page →</span>
                            </motion.li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>

            <div className="mt-auto flex items-center gap-2 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                If the answer isn’t in your files, stadio says so.
            </div>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Tunu customer card: claim a visit, staff confirm, stamp added
// ---------------------------------------------------------------------------
const STAMPS_REQUIRED = 10;
const STAMPS_BEFORE = 6;

function TunuAppPanel() {
    // 0 = ready to claim, 1 = waiting for staff, 2 = confirmed
    const step = useTimeline(TUNU_APP_TIMELINE);
    const stamps = step === 2 ? STAMPS_BEFORE + 1 : STAMPS_BEFORE;

    return (
        <div className="flex h-full items-center justify-center gap-6 p-4 sm:p-5">
            <motion.div
                initial={{ opacity: 0, y: 16, rotate: -3 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                className="relative flex h-[19.5rem] w-[11.5rem] shrink-0 flex-col rounded-[2rem] border-[5px] border-primary bg-background p-3 pt-6 shadow-[0_24px_40px_-20px_rgba(31,42,37,0.6)]"
            >
                <span className="absolute left-1/2 top-1.5 h-3.5 w-14 -translate-x-1/2 rounded-full bg-primary" />

                <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sunflower font-display text-[11px] font-extrabold">
                        MC
                    </span>
                    <div className="leading-tight">
                        <p className="font-display text-sm font-extrabold">Mji Café</p>
                        <p className="font-mono text-[8px] uppercase tracking-wider text-muted-foreground">Your loyalty card</p>
                    </div>
                </div>

                <div className="mt-3 rounded-2xl bg-sunflower/25 p-2.5">
                    <div className="grid grid-cols-5 gap-1.5">
                        {Array.from({ length: STAMPS_REQUIRED }, (_, i) => {
                            const filled = i < stamps;
                            const isNew = step === 2 && i === STAMPS_BEFORE;
                            return (
                                <motion.span
                                    key={i}
                                    initial={false}
                                    animate={isNew ? { scale: [0.4, 1.25, 1] } : { scale: 1 }}
                                    transition={{ duration: 0.5 }}
                                    className={`flex aspect-square items-center justify-center rounded-full ${
                                        filled ? 'bg-sunflower text-primary' : 'border border-dashed border-primary/25'
                                    }`}
                                >
                                    {filled && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                                </motion.span>
                            );
                        })}
                    </div>
                    <p className="mt-2 text-center text-[10px] font-medium">
                        {STAMPS_REQUIRED - stamps} more visits to a free coffee
                    </p>
                </div>

                <div className="mt-3 h-9">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.25 }}
                            className={`flex h-9 items-center justify-center gap-1.5 rounded-xl text-[10.5px] font-semibold ${
                                step === 0
                                    ? 'bg-primary text-primary-foreground'
                                    : step === 1
                                      ? 'bg-secondary text-muted-foreground'
                                      : 'bg-lime text-primary'
                            }`}
                        >
                            {step === 0 && 'Claim today’s visit'}
                            {step === 1 && (
                                <>
                                    <Loader2 className="h-3 w-3 animate-spin" />
                                    Waiting for staff…
                                </>
                            )}
                            {step === 2 && (
                                <>
                                    <Check className="h-3 w-3" strokeWidth={3} />
                                    Confirmed. Stamp added
                                </>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="mt-auto flex items-center justify-between rounded-xl border border-border px-2.5 py-1.5 text-[9.5px]">
                    <span className="text-muted-foreground">Offers on WhatsApp</span>
                    <span className="relative h-3.5 w-6 rounded-full bg-lime-deep">
                        <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-white" />
                    </span>
                </div>
            </motion.div>

            <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.35, delayChildren: 0.2 } } }}
                className="hidden flex-col gap-2 sm:flex"
            >
                {['Scan the shop’s QR', 'Installable PWA', 'No app store needed', 'Staff confirm in one tap'].map((chip, i) => (
                    <motion.li
                        key={chip}
                        variants={rise}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[11px]"
                    >
                        {i === 0 ? <QrCode className="h-3 w-3" /> : <span className="h-1.5 w-1.5 rounded-full bg-sunflower" />}
                        {chip}
                    </motion.li>
                ))}
            </motion.ul>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Tunu merchant dashboard: slipping-away list and a WhatsApp win-back.
// Names and figures are Tunu's own example data.
// ---------------------------------------------------------------------------
const SLIPPING = [
    { name: 'Brian Otieno', usual: 'Usually every 5 days', last: '19 days ago' },
    { name: 'Wanjiru Kamau', usual: 'Usually every week', last: '24 days ago' },
    { name: 'Kevin Mwangi', usual: 'Usually every 4 days', last: '15 days ago' },
];

function TunuDashboardPanel() {
    // 0 = list, 1 = sending, 2 = message delivered
    const step = useTimeline(TUNU_DASHBOARD_TIMELINE);

    return (
        <div className="flex h-full flex-col gap-3 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="font-display text-base font-bold">Slipping away</p>
                    <p className="text-[11px] text-muted-foreground">Visiting less often than usual</p>
                </div>
                <span className="shrink-0 rounded-full bg-coral/20 px-2.5 py-1 font-display text-xs font-bold">14 customers</span>
            </div>

            <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } } }}
                className="divide-y divide-border rounded-xl border border-border bg-background/60 px-3"
            >
                {SLIPPING.map((c) => (
                    <motion.li key={c.name} variants={rise} className="flex items-center gap-2.5 py-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-[10px] font-bold">
                            {c.name
                                .split(' ')
                                .map((w) => w[0])
                                .join('')}
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold">{c.name}</p>
                            <p className="truncate text-[10px] text-muted-foreground">{c.usual}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[9px] text-muted-foreground">Last visit</p>
                            <p className="inline-flex items-center gap-1 text-[11px] font-bold">
                                <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                                {c.last}
                            </p>
                        </div>
                    </motion.li>
                ))}
            </motion.ul>

            <div className="relative flex-1">
                <AnimatePresence mode="wait" initial={false}>
                    {step < 2 ? (
                        <motion.div
                            key="send"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, y: -6 }}
                            className={`flex h-10 items-center justify-center gap-2 rounded-full text-xs font-semibold transition-colors ${
                                step === 0 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
                            }`}
                        >
                            {step === 0 ? (
                                'Send “we miss you” on WhatsApp'
                            ) : (
                                <>
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    Sending to customers who opted in…
                                </>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="sent"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                            className="rounded-2xl rounded-tl-md bg-lime/35 p-3"
                        >
                            <p className="text-xs leading-snug">
                                We’ve missed you at Mji Café! Here’s <strong>15% off</strong> your next visit.
                            </p>
                            <div className="mt-2 grid grid-cols-2 gap-1.5">
                                <span className="rounded-lg bg-background py-1 text-center text-[10px] font-semibold">See my card</span>
                                <span className="rounded-lg bg-background py-1 text-center text-[10px] font-semibold">Stop promotions</span>
                            </div>
                            <p className="mt-1.5 flex items-center justify-end gap-1 text-[9.5px] text-muted-foreground">
                                Delivered <CheckCheck className="h-3 w-3 text-ultramarine" />
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

const PANELS = [StadioPanel, TunuAppPanel, TunuDashboardPanel];

interface BuildShowcaseProps {
    active: number;
    autoplay: boolean;
    running: boolean;
    onSelect: (i: number) => void;
    onAdvance: () => void;
}

export function BuildShowcase({ active, autoplay, running, onSelect, onAdvance }: BuildShowcaseProps) {
    const item = SHOWCASE[active];
    const tone = TONES[item.tone];
    const Panel = PANELS[active];

    const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = (active + (e.key === 'ArrowRight' ? 1 : SHOWCASE.length - 1)) % SHOWCASE.length;
        onSelect(next);
        (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
    };

    return (
        <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_18px_40px_-24px_rgba(31,42,37,0.45)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-22px_rgba(61,90,254,0.4)]">
            {/* Window header */}
            <div className="flex items-center justify-between gap-3 border-b border-border bg-secondary/40 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2">
                    <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                        <span className="h-2.5 w-2.5 rounded-full bg-sunflower" />
                        <span className="h-2.5 w-2.5 rounded-full bg-lime-deep" />
                    </div>
                    <span className="mx-1 h-3 w-px bg-border" />
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-muted-foreground">
                        <Terminal className="h-3.5 w-3.5 shrink-0 text-foreground" />
                        <span className="truncate">{item.file}</span>
                    </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${tone.dot}`} />
                    {item.status}
                </span>
            </div>

            {/* Tabs */}
            <div className="border-b border-border px-3 pt-3">
                <div role="tablist" aria-label="Products we have built" className="grid grid-cols-3 gap-1.5">
                    {SHOWCASE.map((s, i) => {
                        const isActive = i === active;
                        return (
                            <button
                                key={s.key}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                tabIndex={isActive ? 0 : -1}
                                onClick={() => onSelect(i)}
                                onKeyDown={onKeyDown}
                                className={`cursor-pointer truncate rounded-full px-2 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-ultramarine ${
                                    isActive ? TONES[s.tone].fill : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                                }`}
                            >
                                {s.tab}
                            </button>
                        );
                    })}
                </div>
                {/* Progress until the next example */}
                <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full">
                    {autoplay && (
                        <span
                            key={active}
                            className={`block h-full origin-left rounded-full ${tone.dot}`}
                            style={{
                                animation: `step-progress ${SHOWCASE_MS}ms linear forwards`,
                                animationPlayState: running ? 'running' : 'paused',
                            }}
                            onAnimationEnd={onAdvance}
                        />
                    )}
                </div>
            </div>

            {/* Panel */}
            <div className="relative h-[23.5rem] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={item.key}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0"
                    >
                        <Panel />
                    </motion.div>
                </AnimatePresence>
            </div>

            <p className="border-t border-border bg-secondary/30 px-4 py-2 text-center font-mono text-[10px] text-muted-foreground">
                Products built and run by Mills · example data
            </p>
        </div>
    );
}
