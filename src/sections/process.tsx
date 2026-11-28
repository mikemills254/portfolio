import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, Check, CheckCircle2, Clock, FileCode, Layers, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Eyebrow } from '../components/ui/eyebrow';
import { TONES, toneAt } from '../lib/palette';
import { usePrefersReducedMotion } from '../hooks/use-prefers-reduced-motion';

// Timelines come from existing site copy (contact page: feasibility within 48h;
// services FAQ: PoC in 2–4 weeks). Update here if those change.
const STEPS = [
    {
        num: '01',
        title: 'Discovery & Data Audit',
        short: 'Discovery',
        icon: Search,
        timeline: 'Feasibility within 48 hours',
        description:
            'We begin with a technical audit of your documents, workflows, APIs, or existing systems. We define exact safety boundaries, data schemas, and clarify feasibility before writing a single line of code.',
        gets: [
            'An audit of your documents, workflows and APIs',
            'Defined data schemas and safety boundaries',
            'A clear answer on feasibility before any build',
        ],
    },
    {
        num: '02',
        title: 'Proposal & Architecture Spec',
        short: 'Proposal',
        icon: Layers,
        timeline: 'Fixed scope, fixed price',
        description:
            'You receive a clear, fixed-scope proposal with architectural diagrams, milestones, timeline, and deliverables. No ambiguous hour-billing — fixed deliverables and transparent expectations.',
        gets: [
            'Architecture diagrams for the full system',
            'Milestones, timeline and deliverables',
            'One fixed price, with no hourly billing',
        ],
    },
    {
        num: '03',
        title: 'Iterative Build & Benchmarks',
        short: 'Build',
        icon: FileCode,
        timeline: 'Proof of concept in 2–4 weeks',
        description:
            'We build the pipelines and interfaces with frequent staging updates. Every AI system is benchmarked for retrieval latency, token cost, and strict zero-drift grounding evaluation.',
        gets: [
            'Frequent staging updates you can try yourself',
            'Retrieval latency and token-cost benchmarks',
            'Grounding evaluation on every release',
        ],
    },
    {
        num: '04',
        title: 'Production Handover & Support',
        short: 'Handover',
        icon: CheckCircle2,
        timeline: 'Retainer support as you grow',
        description:
            'We deploy to your private infrastructure or cloud, run smoke tests with your team, deliver complete architecture documentation, and provide ongoing retainer support as your volume grows.',
        gets: [
            'Deployment to your cloud or private infrastructure',
            'Smoke tests run together with your team',
            'Complete architecture documentation',
        ],
    },
];

const STEP_MS = 6500;

export function ProcessSection() {
    const [active, setActive] = useState(0);
    // No auto-advance for visitors who prefer reduced motion.
    const reducedMotion = usePrefersReducedMotion();
    const [stopped, setStopped] = useState(false);
    const autoplay = !reducedMotion && !stopped;
    const [hovered, setHovered] = useState(false);
    const [inView, setInView] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    // Only run the timer while the walkthrough is on screen.
    useEffect(() => {
        const el = rootRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
            threshold: 0.35,
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const running = autoplay && inView && !hovered;

    const select = (i: number, focus = false) => {
        setStopped(true);
        setActive(i);
        if (focus) tabRefs.current[i]?.focus();
    };

    const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
        const last = STEPS.length - 1;
        const next =
            e.key === 'ArrowRight' ? (active === last ? 0 : active + 1)
            : e.key === 'ArrowLeft' ? (active === 0 ? last : active - 1)
            : e.key === 'Home' ? 0
            : e.key === 'End' ? last
            : null;
        if (next === null) return;
        e.preventDefault();
        select(next, true);
    };

    return (
        <section id="process" className="border-b border-border bg-sunflower/12 py-28 md:py-36">
            <div className="mx-auto max-w-6xl px-6">
                <Eyebrow tone="sunflower">How We Work</Eyebrow>

                <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="max-w-2xl text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-6xl">
                            From discovery
                            <br />
                            to production <span className={`marker ${TONES.sunflower.marker}`}>handover.</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                        A structured, predictable 4-stage engineering process designed to eliminate
                        scope creep, protect private data, and deliver dependable software.
                    </p>
                </div>

                <div
                    ref={rootRef}
                    className="mt-16"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    onFocus={() => setHovered(true)}
                    onBlur={() => setHovered(false)}
                >
                    {/* Step track: story-style progress bars + numbered stops */}
                    <div role="tablist" aria-label="Engagement process steps" className="grid grid-cols-4 gap-2 sm:gap-4">
                        {STEPS.map((step, i) => {
                            const tone = toneAt(i, 2);
                            const isActive = i === active;
                            const isDone = i < active;
                            return (
                                <button
                                    key={step.num}
                                    ref={(el) => {
                                        tabRefs.current[i] = el;
                                    }}
                                    type="button"
                                    role="tab"
                                    id={`process-tab-${i}`}
                                    aria-selected={isActive}
                                    aria-controls={`process-panel-${i}`}
                                    tabIndex={isActive ? 0 : -1}
                                    onClick={() => select(i)}
                                    onKeyDown={onTabKeyDown}
                                    className="group flex cursor-pointer flex-col gap-3 rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-ultramarine focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                                >
                                    {/* progress bar */}
                                    <span className="relative block h-1.5 w-full overflow-hidden rounded-full bg-primary/10">
                                        {isActive ? (
                                            <span
                                                key={`${active}-${autoplay}`}
                                                className={`absolute inset-0 origin-left rounded-full ${tone.dot}`}
                                                style={
                                                    autoplay
                                                        ? {
                                                              animation: `step-progress ${STEP_MS}ms linear forwards`,
                                                              animationPlayState: running ? 'running' : 'paused',
                                                          }
                                                        : undefined
                                                }
                                                onAnimationEnd={() => setActive((a) => (a + 1) % STEPS.length)}
                                            />
                                        ) : (
                                            <span
                                                className={`absolute inset-0 origin-left rounded-full transition-transform duration-500 ${tone.dot} ${isDone ? 'scale-x-100' : 'scale-x-0'}`}
                                            />
                                        )}
                                    </span>

                                    <span className="flex items-center gap-3">
                                        <span
                                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-all duration-300 ${
                                                isActive
                                                    ? `${tone.fill} scale-110 shadow-[0_8px_20px_-8px_rgba(31,42,37,0.5)]`
                                                    : isDone
                                                      ? `${tone.fill} opacity-80`
                                                      : 'border border-primary/15 bg-background text-muted-foreground group-hover:border-primary/40 group-hover:text-foreground'
                                            }`}
                                        >
                                            {isDone ? <Check className="h-4 w-4" /> : step.num}
                                        </span>
                                        <span
                                            className={`hidden font-display text-base font-bold leading-tight tracking-tight transition-colors md:block ${
                                                isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'
                                            }`}
                                        >
                                            {step.short}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Panels: all rendered (for SEO and stable height), stacked in one grid cell */}
                    <div className="mt-8 grid">
                        {STEPS.map((step, i) => {
                            const tone = toneAt(i, 2);
                            const Icon = step.icon;
                            const isActive = i === active;
                            return (
                                <div
                                    key={step.num}
                                    role="tabpanel"
                                    id={`process-panel-${i}`}
                                    aria-labelledby={`process-tab-${i}`}
                                    inert={!isActive}
                                    className={`col-start-1 row-start-1 grid overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_48px_-32px_rgba(31,42,37,0.5)] transition-all duration-500 ease-out motion-reduce:transition-none md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${
                                        isActive ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'
                                    }`}
                                >
                                    {/* Colour side */}
                                    <div className={`relative flex flex-col justify-between gap-10 overflow-hidden p-8 md:p-10 ${tone.fill}`}>
                                        <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[11rem] font-extrabold leading-none tracking-[-0.06em] opacity-15"
                                        >
                                            {step.num}
                                        </span>
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono text-xs uppercase tracking-[0.2em]">
                                                Step {step.num} of 0{STEPS.length}
                                            </span>
                                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background/90 text-primary shadow-sm transition-transform duration-500 hover:-rotate-12 hover:scale-110">
                                                <Icon className="h-5 w-5" />
                                            </span>
                                        </div>
                                        <div className="relative">
                                            <h3 className="text-balance font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-4xl">
                                                {step.title}
                                            </h3>
                                            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-background/90 px-3.5 py-1.5 font-mono text-xs text-primary">
                                                <Clock className="h-3.5 w-3.5" />
                                                {step.timeline}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Detail side */}
                                    <div className="flex flex-col justify-between gap-8 p-8 md:p-10">
                                        <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                                            {step.description}
                                        </p>

                                        <div>
                                            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                                                What you get
                                            </p>
                                            <ul className="space-y-3">
                                                {step.gets.map((item) => (
                                                    <li key={item} className="flex items-start gap-3 text-sm text-foreground md:text-base">
                                                        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${tone.fill}`}>
                                                            <Check className="h-3 w-3" />
                                                        </span>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="flex items-center justify-between gap-4 border-t border-border pt-6">
                                            <button
                                                type="button"
                                                onClick={() => select(i === 0 ? STEPS.length - 1 : i - 1)}
                                                className="cursor-pointer font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                                            >
                                                &larr; Previous
                                            </button>
                                            {i < STEPS.length - 1 ? (
                                                <button
                                                    type="button"
                                                    onClick={() => select(i + 1)}
                                                    className={`lift inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${toneAt(i + 1, 2).fill}`}
                                                >
                                                    Next: {STEPS[i + 1].short}
                                                    <ArrowRight className="h-3.5 w-3.5" />
                                                </button>
                                            ) : (
                                                <Link
                                                    to="/contact"
                                                    className="lift inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground [--lift-glow:var(--sunflower)]"
                                                >
                                                    Start with step 01
                                                    <ArrowRight className="h-3.5 w-3.5" />
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-12 flex justify-center">
                    <Link
                        to="/contact"
                        className="lift inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground [--lift-glow:var(--sunflower)]"
                    >
                        <span>Schedule a Discovery Call</span>
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
