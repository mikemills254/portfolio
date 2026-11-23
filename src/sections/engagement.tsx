import { Check } from 'lucide-react'
import { Eyebrow } from '../components/ui/eyebrow'

const models = [
    {
        name: 'Project',
        marker: 'I',
        tagline: 'Fixed scope, fixed price.',
        badge: 'Scoped Deliverable',
        description:
            'A bounded RAG pipeline build, an agentic AI integration, custom backend infrastructure, or a pre-launch reliability audit.',
        items: [
            'RAG pipeline architecture & build',
            'Agentic tool-calling & workflow integration',
            'Production backend & vector database setup',
            'Pre-launch latency & hallucination audit',
        ],
        cta: 'Discuss a project',
        featured: false,
        chip: 'bg-coral text-primary',
        glow: 'hover:shadow-[0_24px_60px_-30px_var(--coral)]',
    },
    {
        name: 'Retainer',
        marker: 'II',
        tagline: 'Ongoing engineering partnership.',
        badge: 'Ongoing Scale',
        description:
            'Dedicated technical leadership, continuous feature delivery, architecture reviews, and mentorship for your internal team.',
        items: [
            'Continuous feature shipping & optimization',
            'Architecture & system reviews',
            'Engineering mentorship & best practices',
            'Priority turnaround & dedicated capacity',
        ],
        cta: 'Book ongoing capacity',
        featured: true,
        chip: 'bg-sunflower text-primary',
        glow: 'hover:shadow-[0_24px_60px_-30px_var(--sunflower)]',
    },
]

export default function Engagement() {
    return (
        <section
            id="engagement"
            className="relative overflow-hidden bg-dark py-28 text-dark-foreground md:py-36 border-b border-dark-border"
        >
            {/* Subtle ambient gradient & depth */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage: [
                        'radial-gradient(ellipse 45% 40% at 10% 0%, rgba(255, 107, 74, 0.22), transparent 70%)',
                        'radial-gradient(ellipse 40% 45% at 95% 15%, rgba(61, 90, 254, 0.28), transparent 70%)',
                        'radial-gradient(ellipse 50% 40% at 70% 110%, rgba(255, 201, 60, 0.14), transparent 70%)',
                    ].join(', '),
                }}
            />

            <div className="relative mx-auto max-w-6xl px-6">
                <Eyebrow tone="sunflower" onDark>How We Work With Clients</Eyebrow>

                <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <h2 className="text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-6xl">
                        Two ways
                        <br />
                        to <span className="marker">engage.</span>
                    </h2>
                    <p className="max-w-md text-pretty leading-relaxed text-dark-muted">
                        Pick the shape that fits your roadmap — a bounded build with a clear
                        deliverable, or a dedicated engineering partnership for teams shipping
                        continuously.
                    </p>
                </div>

                <div className="mt-16 grid gap-6 md:grid-cols-2">
                    {models.map((model) => (
                        <div
                            key={model.name}
                            className={`relative flex flex-col rounded-3xl border p-8 md:p-10 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${model.glow} ${
                                model.featured
                                    ? 'border-dark-foreground/35 bg-white/[0.06] shadow-xl hover:border-dark-foreground/50 hover:bg-white/[0.08]'
                                    : 'border-dark-border bg-white/[0.02] hover:border-dark-foreground/25 hover:bg-white/[0.04]'
                            }`}
                        >
                            {/* Subtle luminous highlight for featured card */}
                            {model.featured && (
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-sunflower to-transparent"
                                />
                            )}

                            <div className="flex items-center justify-between">
                                <div className="flex items-baseline gap-3">
                                    <span className={`flex h-8 min-w-8 items-center justify-center rounded-full px-2 font-mono text-xs font-semibold ${model.chip}`}>
                                        {model.marker}
                                    </span>
                                    <h3 className="font-display text-2xl font-bold tracking-tight text-dark-foreground md:text-3xl">
                                        {model.name}
                                    </h3>
                                </div>
                                <span
                                    className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
                                        model.featured
                                            ? 'bg-sunflower font-medium text-primary'
                                            : 'border border-dark-border bg-dark/60 text-dark-muted'
                                    }`}
                                >
                                    {model.badge}
                                </span>
                            </div>

                            <p className="mt-5 font-mono text-xs uppercase tracking-wider text-dark-foreground/90">
                                {model.tagline}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-dark-muted">
                                {model.description}
                            </p>

                            <ul className="mt-8 flex flex-1 flex-col gap-3.5 border-t border-dark-border pt-8">
                                {model.items.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-3 text-sm text-dark-foreground/90"
                                    >
                                        <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${model.chip}`}>
                                            <Check className="h-2.5 w-2.5" />
                                        </span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contact"
                                className={`mt-10 rounded-full px-6 py-3.5 text-center text-sm font-medium transition-all ${
                                    model.featured
                                        ? 'bg-sunflower text-primary hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_var(--sunflower)]'
                                        : 'border border-dark-border text-dark-foreground hover:-translate-y-0.5 hover:border-coral hover:bg-coral hover:text-primary'
                                }`}
                            >
                                {model.cta}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}