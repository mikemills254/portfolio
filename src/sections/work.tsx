import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../data/case-studies';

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
                <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-foreground" />
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Selected Case Studies
                    </span>
                </div>
                <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="max-w-3xl text-balance text-4xl font-medium leading-[1.02] tracking-tight md:text-6xl">
                            Proven outcomes,
                            <br />
                            engineered for production.
                        </h2>
                    </div>
                    <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                        Production systems shaped by real constraints — public finance datasets,
                        hospital compliance, logistics operations, and business workflows.
                    </p>
                </div>

                {/* Featured Case Study — Sauti ya Bajeti */}
                <div className="group mt-16 rounded-3xl border border-border bg-card/40 p-8 md:p-12 transition-all hover:border-foreground/30 hover:bg-card">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-sm font-semibold text-foreground">01</span>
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
                                <h3 className="text-3xl font-medium tracking-tight md:text-4xl">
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
                                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
                                >
                                    <span>Read Full Case Study</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>

                        {/* Problem / What We Built / Outcome Pillars */}
                        <div className="lg:col-span-7 flex flex-col gap-4">
                            <div className="rounded-xl border border-border bg-background/80 p-5">
                                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                    The Problem
                                </p>
                                <p className="mt-1.5 text-sm text-foreground/90 leading-relaxed">
                                    {featured.problem}
                                </p>
                            </div>

                            <div className="rounded-xl border border-border bg-background/80 p-5">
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
                                    {featured.outcome}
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
                    {rest.map((project, i) => (
                        <div
                            key={project.slug}
                            className="group flex flex-col justify-between rounded-2xl border border-border bg-card/30 p-7 transition-all duration-300 hover:border-foreground/30 hover:bg-card"
                        >
                            <div>
                                <div className="flex items-center justify-between border-b border-border/70 pb-3">
                                    <span className="font-mono text-xs text-muted-foreground">
                                        {String(i + 2).padStart(2, '0')}
                                    </span>
                                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                        {project.category}
                                    </span>
                                </div>

                                <h3 className="mt-4 text-xl font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">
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
                                    <div className="rounded-lg bg-background/50 border border-border/60 p-2.5">
                                        <strong className="text-foreground/90 font-medium">Outcome:</strong>{' '}
                                        {project.outcome}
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
                    ))}
                </div>
            </div>
        </section>
    );
}
