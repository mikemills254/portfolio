import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FileCheck2, Handshake, MapPin, ShieldCheck, Smartphone } from 'lucide-react';
import { Seo } from '../components/seo';
import { routeMeta } from '../lib/route-meta';
import { AgencyNavbar } from '../components/layout/agency-navbar';
import { AgencyFooter } from '../components/layout/agency-footer';
import { Eyebrow } from '../components/ui/eyebrow';
import { ParticleSpiral } from '../components/ui/particle-spiral';
import { caseStudies } from '../data/case-studies';
import { personalProfile } from '../data/personal-profile';
import { products } from '../data/products';
import { TONES, toneAt } from '../lib/palette';

// Every fact on this page is drawn from the profile, the case studies or existing site copy.
const FOUNDED = '2023';

const STATS = [
    { value: FOUNDED, label: 'Founded in Nairobi, Kenya' },
    { value: String(caseStudies.length), label: 'Production systems shipped' },
    { value: '~50%', label: 'Faster builds with our reusable RAG pipeline' },
    { value: 'OGP', label: 'Sauti ya Bajeti, featured by the Open Government Partnership' },
];

const PRINCIPLES = [
    {
        icon: ShieldCheck,
        title: 'Grounded by default',
        description:
            "Every answer our AI systems give traces back to a retrieved source, not a model's guess. Guardrails and grounding checks are part of the build, not an add-on.",
    },
    {
        icon: FileCheck2,
        title: 'Fixed scope, fixed price',
        description:
            'You get a clear proposal with architecture diagrams, milestones and deliverables before we start. No open-ended hourly billing.',
    },
    {
        icon: Smartphone,
        title: 'Built for real conditions',
        description:
            'We ship for the networks and devices people actually use, including offline-capable PWAs and fast loads on Kenyan mobile networks.',
    },
    {
        icon: Handshake,
        title: 'Handover, not lock-in',
        description:
            'We deploy to your cloud or private infrastructure and hand over full architecture documentation, with retainer support if you want it.',
    },
];

// Sectors from case-study categories ("Civic AI & Public Finance · PWA" -> "Civic AI & Public Finance")
const SECTORS = Array.from(new Set(caseStudies.map((c) => c.category.split('·')[0].trim())));

const FEATURED_SLUGS = ['sauti-ya-bajeti', 'civic-rag-assistant', 'pharmacy-inventory-system'];
const featured = FEATURED_SLUGS.map((slug) => caseStudies.find((c) => c.slug === slug)).filter(
    (c): c is (typeof caseStudies)[number] => Boolean(c),
);

const founderRole = 'Founder, Mills';
const firstName = personalProfile.name.split(' ')[0];
const degree = personalProfile.education[0];

export default function About() {
    return (
        <>
            <Seo {...routeMeta['/about']}>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'AboutPage',
                        name: 'About Mills',
                        url: 'https://mills.co.ke/about',
                        mainEntity: {
                            '@type': 'Organization',
                            name: 'Mills',
                            url: 'https://mills.co.ke',
                            logo: 'https://mills.co.ke/logo.svg',
                            foundingDate: FOUNDED,
                            foundingLocation: { '@type': 'Place', name: 'Nairobi, Kenya' },
                            address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
                            areaServed: ['KE', 'Global'],
                            knowsAbout: [
                                'Retrieval-Augmented Generation',
                                'Agentic AI workflows',
                                'Vector search',
                                'Full-stack web applications',
                            ],
                            sameAs: [personalProfile.socials.linkedin, personalProfile.socials.github],
                        },
                    })}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mills.co.ke/' },
                            { '@type': 'ListItem', position: 2, name: 'About', item: 'https://mills.co.ke/about' },
                        ],
                    })}
                </script>
            </Seo>

            <main className="min-h-dvh w-full flex flex-col relative bg-background" data-testid="page-about">
                <AgencyNavbar />

                <div className="grow">
                    {/* Hero */}
                    <section className="relative overflow-hidden border-b border-border">
                        <ParticleSpiral className="pointer-events-none absolute -right-64 -top-40 h-[56rem] w-[56rem] opacity-80 md:-right-40" />
                        <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-20 md:pt-44 md:pb-28">
                            <Eyebrow tone="lime">About Mills</Eyebrow>
                            <h1 className="mt-6 max-w-4xl text-balance font-display text-5xl font-extrabold leading-[0.96] tracking-[-0.035em] sm:text-6xl md:text-7xl">
                                A Nairobi studio for AI that has to <span className={`marker ${TONES.lime.marker}`}>work.</span>
                            </h1>
                            <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                                Mills is an AI &amp; RAG systems engineering studio in Nairobi, Kenya. Since {FOUNDED}{' '}
                                we have built retrieval pipelines, agentic workflows and full-stack web applications
                                for Kenyan SMEs, civic organizations and international teams who need their software
                                to hold up in production, not just in a demo.
                            </p>

                            <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
                                {STATS.map((stat, i) => {
                                    const tone = toneAt(i, 3);
                                    return (
                                        <div
                                            key={stat.label}
                                            className={`flex flex-col justify-between gap-6 rounded-3xl p-6 transition-transform duration-300 ease-[cubic-bezier(.2,.9,.3,1.3)] hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 ${i % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1'} ${tone.fill}`}
                                        >
                                            <span className="font-display text-4xl font-extrabold tracking-[-0.04em] tabular-nums md:text-5xl">
                                                {stat.value}
                                            </span>
                                            <span className={`text-sm leading-snug ${tone.fillMuted}`}>{stat.label}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Story */}
                    <section className="border-b border-border py-24 md:py-32">
                        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
                            <div className="lg:col-span-5">
                                <Eyebrow tone="coral">Why we exist</Eyebrow>
                                <h2 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                                    Plenty of AI demos. Not enough AI in <span className="marker">production.</span>
                                </h2>
                            </div>
                            <div className="flex flex-col gap-6 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-7">
                                <p>
                                    Many AI projects stall between the demo and the real world. Answers drift away
                                    from the source documents, costs are unclear, and nobody plans for the people
                                    who will actually use the system every day.
                                </p>
                                <p>
                                    We started Mills to close that gap. Our flagship build, Sauti ya Bajeti,
                                    turned hundreds of pages of Kenyan county and national budget documents into
                                    plain-language answers that citizens, journalists and advocates can check
                                    against the source. The Open Government Partnership featured it in its Open Gov Challenge.
                                </p>
                                <p>
                                    The retrieval pipeline behind it became a reusable foundation that made later
                                    builds about 50% faster. That is how we like to work: solve a hard problem
                                    properly once, then reuse what we learned for every client after.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Principles */}
                    <section className="border-b border-border bg-sunflower/12 py-24 md:py-32">
                        <div className="mx-auto max-w-6xl px-6">
                            <Eyebrow tone="sunflower">How we think</Eyebrow>
                            <h2 className="mt-6 max-w-3xl text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                                Four promises we build <span className={`marker ${TONES.sunflower.marker}`}>around.</span>
                            </h2>

                            <div className="mt-14 grid gap-6 md:grid-cols-2">
                                {PRINCIPLES.map((principle, i) => {
                                    const tone = toneAt(i);
                                    const Icon = principle.icon;
                                    return (
                                        <div
                                            key={principle.title}
                                            className={`group flex gap-5 rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${tone.hoverBorder} ${tone.hoverGlow}`}
                                        >
                                            <span
                                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${tone.fill}`}
                                            >
                                                <Icon className="h-5 w-5" />
                                            </span>
                                            <div>
                                                <h3 className="font-display text-xl font-bold tracking-tight">{principle.title}</h3>
                                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                                                    {principle.description}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Founder */}
                    <section className="border-b border-border py-24 md:py-32">
                        <div className="mx-auto max-w-6xl px-6">
                            <Eyebrow tone="ultramarine">Who builds it</Eyebrow>
                            <div className="mt-10 grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                                <div className="relative flex flex-col justify-between gap-10 overflow-hidden bg-ultramarine p-8 text-white md:p-10">
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute -bottom-12 -right-6 select-none font-display text-[12rem] font-extrabold leading-none tracking-[-0.06em] opacity-15"
                                    >
                                        M.
                                    </span>
                                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/80">{founderRole}</span>
                                    <div className="relative">
                                        <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-4xl">
                                            {personalProfile.name}
                                        </h2>
                                        <p className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-white/80">
                                            <MapPin className="h-3.5 w-3.5" />
                                            {personalProfile.location}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex flex-col justify-between gap-8 p-8 md:p-10">
                                    <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                                        Mills is led by {firstName}, a software engineer who builds production RAG
                                        pipelines, agentic workflows, backend systems, web platforms and mobile apps.
                                        {' '}{firstName} engineered the
                                        grounded query engine behind Sauti ya Bajeti and leads every Mills build from
                                        discovery to handover.
                                    </p>
                                    <dl className="grid gap-4 sm:grid-cols-2">
                                        {degree && (
                                            <div className="rounded-2xl bg-ultramarine/8 p-4">
                                                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Education</dt>
                                                <dd className="mt-1 text-sm font-medium text-foreground">
                                                    {degree.degree}, {degree.institution}
                                                </dd>
                                            </div>
                                        )}
                                        <div className="rounded-2xl bg-ultramarine/8 p-4">
                                            <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Core stack</dt>
                                            <dd className="mt-1 text-sm font-medium text-foreground">
                                                {personalProfile.coreStack.slice(0, 5).join(', ')}
                                            </dd>
                                        </div>
                                    </dl>
                                    <Link
                                        to="/portfolio"
                                        className="lift inline-flex w-fit items-center gap-2 rounded-full border border-primary/80 bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-sunflower [--lift-glow:var(--ultramarine)]"
                                    >
                                        Full engineering profile
                                        <ArrowUpRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Who we work with */}
                    <section className="border-b border-border py-24 md:py-32">
                        <div className="mx-auto max-w-6xl px-6">
                            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <Eyebrow tone="coral">Who we work with</Eyebrow>
                                    <h2 className="mt-6 max-w-2xl text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                                        From county budgets to hospital pharmacies.
                                    </h2>
                                </div>
                                <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                                    Kenyan SMEs, civic organizations and international teams across these sectors.
                                </p>
                            </div>

                            <ul className="mt-10 flex flex-wrap gap-3">
                                {SECTORS.map((sector, i) => (
                                    <li
                                        key={sector}
                                        className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-transform hover:-translate-y-0.5"
                                    >
                                        <span className={`h-2 w-2 rounded-full ${toneAt(i).dot}`} />
                                        {sector}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-14 grid gap-6 md:grid-cols-3">
                                {featured.map((study, i) => {
                                    const tone = toneAt(i);
                                    return (
                                        <Link
                                            key={study.slug}
                                            to={`/work/${study.slug}`}
                                            className={`group flex flex-col justify-between gap-8 rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${tone.hoverBorder} ${tone.hoverGlow}`}
                                        >
                                            <div>
                                                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                                                    <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                                                    {study.category}
                                                </span>
                                                <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{study.title}</h3>
                                            </div>
                                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                                                Read the case study
                                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                            </span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Our products: listed and explained, no outbound links */}
                    <section id="products" className="scroll-mt-24 border-b border-border bg-ultramarine/5 py-24 md:py-32">
                        <div className="mx-auto max-w-6xl px-6">
                            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                                <div>
                                    <Eyebrow tone="ultramarine">Beyond client work</Eyebrow>
                                    <h2 className="mt-6 max-w-3xl text-balance font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                                        Products we build and <span className={`marker ${TONES.ultramarine.marker}`}>run.</span>
                                    </h2>
                                </div>
                                <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                                    We use our own products to test the ideas we bring to clients. Here is what each one
                                    does and how it works.
                                </p>
                            </div>

                            <div className="mt-14 flex flex-col gap-8">
                                {products.map((product) => {
                                    const tone = TONES[product.tone];
                                    return (
                                        <article
                                            key={product.name}
                                            className="grid overflow-hidden rounded-[2rem] border border-border bg-card lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
                                        >
                                            {/* Identity */}
                                            <div className={`relative flex flex-col justify-between gap-10 overflow-hidden p-8 md:p-10 ${tone.fill}`}>
                                                <span
                                                    aria-hidden="true"
                                                    className="pointer-events-none absolute -bottom-10 -right-4 select-none font-display text-[9rem] font-extrabold leading-none tracking-[-0.06em] opacity-15"
                                                >
                                                    {product.name.slice(0, 2)}
                                                </span>
                                                <span className={`inline-flex w-fit items-center gap-2 rounded-full bg-background/90 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary`}>
                                                    <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${tone.dot}`} />
                                                    {product.status}
                                                </span>
                                                <div className="relative">
                                                    <h3 className="font-display text-5xl font-extrabold tracking-[-0.04em]">{product.name}</h3>
                                                    <p className="mt-3 text-balance font-display text-xl font-bold leading-snug">
                                                        {product.tagline}
                                                    </p>
                                                    <p className={`mt-4 text-sm leading-relaxed ${tone.fillMuted}`}>{product.summary}</p>
                                                </div>
                                            </div>

                                            {/* How it works */}
                                            <div className="flex flex-col gap-8 p-8 md:p-10">
                                                <div>
                                                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                                                        How it works
                                                    </p>
                                                    <ol className="mt-5 grid gap-5 sm:grid-cols-2">
                                                        {product.steps.map((step, i) => (
                                                            <li key={step.title} className="flex gap-3">
                                                                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${tone.fill}`}>
                                                                    {i + 1}
                                                                </span>
                                                                <div>
                                                                    <h4 className="font-display text-base font-bold tracking-tight">{step.title}</h4>
                                                                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                                                                </div>
                                                            </li>
                                                        ))}
                                                    </ol>
                                                </div>

                                                <dl className="mt-auto grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
                                                    <div>
                                                        <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Built for</dt>
                                                        <dd className="mt-1 text-sm text-foreground">{product.audience}</dd>
                                                    </div>
                                                    <div>
                                                        <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Built with</dt>
                                                        <dd className="mt-2 flex flex-wrap gap-1.5">
                                                            {product.builtWith.map((tech) => (
                                                                <span key={tech} className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                                                                    {tech}
                                                                </span>
                                                            ))}
                                                        </dd>
                                                    </div>
                                                </dl>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* CTA */}
                    <section className="bg-lime py-24 text-primary md:py-28">
                        <div className="mx-auto max-w-4xl px-6 text-center">
                            <h2 className="text-balance font-display text-4xl font-extrabold tracking-[-0.035em] md:text-6xl">
                                Have a system to <span className="marker">build?</span>
                            </h2>
                            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-primary/75 md:text-lg">
                                Tell us about your data and your users. We reply to every qualified inquiry within
                                24 hours.
                            </p>
                            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                                <Link
                                    to="/contact"
                                    className="lift inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground [--lift-glow:var(--primary)]"
                                >
                                    Request a Proposal
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                                <Link
                                    to="/services"
                                    className="lift inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-medium text-foreground hover:bg-sunflower [--lift-glow:var(--primary)]"
                                >
                                    Explore our services
                                </Link>
                            </div>
                        </div>
                    </section>
                </div>

                <AgencyFooter />
            </main>
        </>
    );
}
