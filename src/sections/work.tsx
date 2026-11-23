import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { caseStudies, publicOutcome } from '../data/case-studies';
import { Eyebrow } from '../components/ui/eyebrow';
import { TONES, toneAt } from '../lib/palette';

function StackTags({ items }: { items: string[] }) {
    return (
        <ul className="flex flex-wrap gap-2">
            {items.map((item) => (
                <li
                    key={item}
                    className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground"
                >
                    {item}
                </li>
            ))}
        </ul>
    );
}

export default function Work() {
    const [featured, ...rest] = caseStudies;

    return (
        <section id="work" className="border-b border-border py-28 md:py-36">
            <div className="mx-auto max-w-6xl px-6">
                <Eyebrow tone="coral">Selected Case Studies</Eyebrow>
                <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="max-w-3xl text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-6xl">
                            Proven outcomes,
                            <br />
                            engineered for <span className={`marker ${TONES.coral.marker}`}>production.</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                        Production systems shaped by real constraints — public finance datasets,
                        hospital compliance, logistics operations, and business workflows.
                    </p>
                </div>

                {/* Featured Case Study — Sauti ya Bajeti */}
                <div className="group mt-16 rounded-3xl border border-coral/40 bg-coral/10 p-8 md:p-12 transition-all duration-300 hover:border-coral hover:shadow-[0_24px_48px_-28px_var(--coral)]">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-coral/30 pb-6">
                        <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-coral font-mono text-xs font-semibold text-primary">01</span>
                            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                                {featured.category}
                            </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            OGP Recognized &bull; Production System
                        </span>
                    </div>

                    <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-5 flex flex-col justify-between">
                            <div>
                                <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                                    {featured.title}
                                </h3>
                                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                                    {featured.summary}
                                </p>
                            </div>

                            <div className="mt-8">
                                <StackTags items={featured.stack} />
                                <Link
                                    to={`/work/${featured.slug}`}
                                    className="lift mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground"
                                >
                                    <span>Read Full Case Study</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>

                        {/* Problem / What We Built / Outcome Pillars */}
                        <div className="lg:col-span-7 flex flex-col gap-4">
                            <div className="rounded-xl border border-border bg-background p-5">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                    The Problem
                                </p>
                                <p className="mt-1.5 text-sm text-foreground/90 leading-relaxed">
                                    {featured.problem}
                                </p>
                            </div>

                            <div className="rounded-xl border border-border bg-background p-5">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                    What We Built
                                </p>
                                <p className="mt-1.5 text-sm text-foreground/90 leading-relaxed">
                                    {featured.whatWeBuilt}
                                </p>
                            </div>

                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                                <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 font-medium">
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    <span>Verified Outcome</span>
                                </div>
                                <p className="mt-1.5 text-sm text-foreground/90 leading-relaxed">
                                    {publicOutcome(featured)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Projects List */}
                <div className="mt-16 flex items-center justify-between border-b border-border pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Additional Production &amp; Client Work
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                        {rest.length} Systems Shipped
                    </span>
                </div>

                <div className="mt-8 grid gap-8 md:grid-cols-2">
                    {rest.map((project, i) => {
                        const tone = toneAt(i, 1);
                        return (
                        <div
                            key={project.slug}
                            className={`group flex flex-col justify-between rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${tone.hoverBorder} ${tone.hoverGlow}`}
                        >
                            <div>
                                <div className="flex items-center justify-between border-b border-border/70 pb-3">
                                    <span className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] font-semibold transition-transform duration-300 group-hover:scale-110 ${tone.fill}`}>
                                        {String(i + 2).padStart(2, '0')}
                                    </span>
                                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                        {project.category}
                                    </span>
                                </div>

                                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-foreground">
                                    {project.title}
                                </h3>

                                <div className="mt-4 space-y-3 text-xs leading-relaxed text-muted-foreground">
                                    <div>
                                        <strong className="text-foreground/90 font-medium">Problem:</strong>{' '}
                                        {project.problem.slice(0, 160)}...
                                    </div>
                                    <div>
                                        <strong className="text-foreground/90 font-medium">Built:</strong>{' '}
                                        {project.whatWeBuilt.slice(0, 160)}...
                                    </div>
                                    <div className={`rounded-lg p-2.5 ${tone.soft}`}>
                                        <strong className="text-foreground/90 font-medium">Outcome:</strong>{' '}
                                        {publicOutcome(project)}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-3">
                                <StackTags items={project.stack.slice(0, 4)} />
                                <Link
                                    to={`/work/${project.slug}`}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:opacity-80"
                                >
                                    <span>Details</span>
                                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
