import { CheckCircle2, FileCode, Layers, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
    {
        num: '01',
        title: 'Discovery & Data Audit',
        icon: Search,
        description:
            'We begin with a technical audit of your documents, workflows, APIs, or existing systems. We define exact safety boundaries, data schemas, and clarify feasibility before writing a single line of code.',
    },
    {
        num: '02',
        title: 'Proposal & Architecture Spec',
        icon: Layers,
        description:
            'You receive a clear, fixed-scope proposal with architectural diagrams, milestones, timeline, and deliverables. No ambiguous hour-billing — fixed deliverables and transparent expectations.',
    },
    {
        num: '03',
        title: 'Iterative Build & Benchmarks',
        icon: FileCode,
        description:
            'We build the pipelines and interfaces with frequent staging updates. Every AI system is benchmarked for retrieval latency, token cost, and strict zero-drift grounding evaluation.',
    },
    {
        num: '04',
        title: 'Production Handover & Support',
        icon: CheckCircle2,
        description:
            'We deploy to your private infrastructure or cloud, run smoke tests with your team, deliver complete architecture documentation, and provide ongoing retainer support as your volume grows.',
    },
];

export function ProcessSection() {
    return (
        <section id="process" className="border-b border-border py-28 md:py-36 bg-card/20">
            <div className="mx-auto max-w-6xl px-6">
                <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-foreground" />
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        How We Work
                    </span>
                </div>

                <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="max-w-2xl text-balance text-4xl font-medium leading-[1.02] tracking-tight md:text-6xl">
                            From discovery
                            <br />
                            to production handover.
                        </h2>
                    </div>
                    <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                        A structured, predictable 4-stage engineering process designed to eliminate
                        scope creep, protect private data, and deliver dependable software.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-4">
                    {STEPS.map((step) => {
                        const Icon = step.icon;
                        return (
                            <div
                                key={step.title}
                                className="relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6 md:p-7 transition-all duration-300 hover:border-foreground/30 hover:shadow-sm"
                            >
                                <div>
                                    <div className="flex items-center justify-between border-b border-border pb-4">
                                        <span className="font-mono text-sm font-semibold text-foreground">
                                            {step.num}
                                        </span>
                                        <div className="rounded-lg bg-primary/5 p-2 text-foreground">
                                            <Icon className="h-4 w-4" />
                                        </div>
                                    </div>

                                    <h3 className="mt-5 text-xl font-medium tracking-tight text-foreground">
                                        {step.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-12 flex justify-center">
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                        <span>Schedule a Discovery Call</span>
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
